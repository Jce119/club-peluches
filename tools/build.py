#!/usr/bin/env python3
"""Monta la app publicable a partir del código fuente.

Uso:  python3 tools/build.py

- Une src/top.html + src/data.js + src/plush.js + src/app.js en index.html
- Copia voz/a-XX.json a la raíz con un nombre ligado a su contenido (a-XX.<huella>.json),
  para que una versión nueva solo descargue las voces que hayan cambiado.
- Genera sw.js desde src/sw.js con la versión y la lista de archivos de voz.
- Deja una copia del JavaScript en tools/.out/game.js para las pruebas.
"""
import glob, hashlib, json, os

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def rd(p): return open(os.path.join(R, p), encoding="utf-8").read()
def wr(p, s): open(os.path.join(R, p), "w", encoding="utf-8").write(s)

top, data, plush, app = (rd("src/" + f) for f in ("top.html", "data.js", "plush.js", "app.js"))
plush = plush.replace('if(typeof module!=="undefined")module.exports={plush,ITEMS,itemSVG,CH,STATIC_DEFS,GQ,GQX,DRAW};\n', "")

for f in glob.glob(os.path.join(R, "a-*.*.json")):
    os.remove(f)
vfile = {}
for l in ("es", "ca", "en"):
    b = open(os.path.join(R, "voz", f"a-{l}.json"), "rb").read()
    name = f"a-{l}.{hashlib.sha1(b).hexdigest()[:10]}.json"
    open(os.path.join(R, name), "wb").write(b)
    # copia con el nombre antiguo: la versión anterior guardada en las tablets la pide al abrirse por última vez
    open(os.path.join(R, f"a-{l}.json"), "wb").write(b)
    vfile[l] = name

marker = "const VFILE=/*VFILE*/{};"
assert marker in app, "falta el marcador VFILE en src/app.js"
app = app.replace(marker, "const VFILE=" + json.dumps(vfile) + ";")
cut = data.index("/* ---------- estado ---------- */")
js = data[:cut] + "/* ---------- peluches y ropa (SVG) ---------- */\n" + plush + data[cut:] + app
html = top + "<script>\n" + js + "\n</script>\n</body>\n</html>\n"
wr("index.html", html)
os.makedirs(os.path.join(R, "tools", ".out"), exist_ok=True)
wr("tools/.out/game.js", js)

ver = hashlib.sha1((html + json.dumps(vfile)).encode()).hexdigest()[:10]
wr("sw.js", rd("src/sw.js").replace("__VER__", ver).replace("__VOICES__", json.dumps(list(vfile.values()))))
print("index.html", len(html) // 1024, "KB · versión", ver, "· voces", ", ".join(vfile.values()))
