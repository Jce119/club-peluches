#!/usr/bin/env python3
"""Genera los clips de voz que falten en voz/a-es.json, voz/a-ca.json y voz/a-en.json.

Uso:  python3 tools/build.py && python3 tools/voces.py && python3 tools/build.py

Solo genera las frases nuevas; las existentes (y su voz) no se tocan.
Voces:
- Castellano: Kokoro, mezcla 88 % ef_dora + 12 % em_alex, velocidad 0,85 (cálida, de España)
- Inglés:     Kokoro, af_heart, velocidad 0,85
- Catalán:    Piper, ca_ES-upc_ona-medium, length_scale 1,15
Modelos (variables de entorno o rutas por defecto):
  KOKORO_DIR=/home/claude/kokoro   (model.onnx, voices.bin y ef_dora.bin, em_alex.bin, af_heart.bin)
  PIPER_DIR=/home/claude/voices    (ca_ES-upc_ona-medium.onnx y .json)
Requiere: pip install kokoro-onnx piper-tts soundfile; ffmpeg; node.
"""
import base64, json, os, subprocess, sys, tempfile
import numpy as np, soundfile as sf

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KD = os.environ.get("KOKORO_DIR", "/home/claude/kokoro")
PD = os.environ.get("PIPER_DIR", "/home/claude/voices")

lst = json.loads(subprocess.check_output(["node", os.path.join(R, "tools", "speech-list.js")]))
banks = {l: json.load(open(os.path.join(R, "voz", f"a-{l}.json"))) for l in ("es", "ca", "en")}
todo = [c for c in lst if c["k"] not in banks[c["l"]]]
print("frases totales", len(lst), "· por generar", len(todo))
if not todo:
    sys.exit(0)

kok = None
def kokoro():
    global kok
    if kok is None:
        from kokoro_onnx import Kokoro
        k = Kokoro(os.path.join(KD, "model.onnx"), os.path.join(KD, "voices.bin"))
        def style(name):  # cada voz en su archivo KOKORO_DIR/<nombre>.bin (float32, 510×1×256)
            f = os.path.join(KD, name + ".bin")
            return np.fromfile(f, dtype=np.float32).reshape(-1, 1, 256) if os.path.exists(f) else k.get_voice_style(name)
        es = 0.88 * style("ef_dora") + 0.12 * style("em_alex")
        kok = (k, es, style("af_heart"))
    return kok

def to_mp3(wav):
    out = wav + ".mp3"
    af = ("silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
          "silenceremove=start_periods=1:start_threshold=-45dB,areverse,apad=pad_dur=0.06")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-af", af, "-ar", "24000", "-ac", "1",
                    "-b:a", "48k", out], check=True)
    return base64.b64encode(open(out, "rb").read()).decode()

tmp = tempfile.mkdtemp()
for n, c in enumerate(todo, 1):
    wav = os.path.join(tmp, f"c{n}.wav")
    if c["l"] == "ca":
        subprocess.run(["piper", "--model", os.path.join(PD, "ca_ES-upc_ona-medium.onnx"), "--length_scale", "1.15",
                        "--output_file", wav], input=c["t"].encode(), check=True, capture_output=True)
    else:
        k, es, en = kokoro()
        samples, sr = k.create(c["t"], voice=es if c["l"] == "es" else en, speed=0.85,
                               lang="es" if c["l"] == "es" else "en-us")
        sf.write(wav, np.asarray(samples), sr)
    banks[c["l"]][c["k"]] = to_mp3(wav)
    print(f"{n}/{len(todo)} {c['l']}: {c['t']}")
for l, b in banks.items():
    json.dump(b, open(os.path.join(R, "voz", f"a-{l}.json"), "w"), separators=(",", ":"))
print("listo")
