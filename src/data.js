"use strict";
/* ---------- textos (los que empiezan por q_ y los de VOZ tambien se locutan) ---------- */
const T={
pick:{es:"Elige tu peluche",ca:"Tria el teu peluix",en:"Choose your plushie"},
play:{es:"¡A jugar!",ca:"A jugar!",en:"Let's play!"},
bear:{es:"Oso",ca:"Os",en:"Bear"},dog:{es:"Perro",ca:"Gos",en:"Dog"},cat:{es:"Gato",ca:"Gat",en:"Cat"},bunny:{es:"Conejo",ca:"Conill",en:"Bunny"},doll:{es:"Muñeca",ca:"Nina",en:"Doll"},me:{es:"Yo",ca:"Jo",en:"Me"},girlP:{es:"Lúa en pijama",ca:"Lúa en pijama",en:"Lúa in pyjamas"},dogP:{es:"Kiwi en pijama",ca:"Kiwi en pijama",en:"Kiwi in pyjamas"},duoP:{es:"Lúa y Kiwi en pijama",ca:"Lúa i Kiwi en pijama",en:"Lúa and Kiwi in pyjamas"},girlL:{es:"Lúa de paseo",ca:"Lúa de passeig",en:"Lúa out and about"},dogL:{es:"Kiwi de paseo",ca:"Kiwi de passeig",en:"Kiwi out and about"},catP:{es:"Mishi en pijama",ca:"Mishi en pijama",en:"Mishi in pyjamas"},bunnyP:{es:"Lila en pijama",ca:"Lila en pijama",en:"Lila in pyjamas"},bearP:{es:"Bruno en pijama",ca:"Bruno en pijama",en:"Bruno in pyjamas"},catL:{es:"Mishi de paseo",ca:"Mishi de passeig",en:"Mishi out and about"},bunnyL:{es:"Lila de paseo",ca:"Lila de passeig",en:"Lila out and about"},bearL:{es:"Bruno de paseo",ca:"Bruno de passeig",en:"Bruno out and about"},duoL:{es:"Lúa y Kiwi de paseo",ca:"Lúa i Kiwi de passeig",en:"Lúa and Kiwi out and about"},duo:{es:"Lúa y Kiwi",ca:"Lúa i Kiwi",en:"Lúa and Kiwi"},
skin:{es:"Piel",ca:"Pell",en:"Skin"},hair:{es:"Pelo",ca:"Cabell",en:"Hair"},style:{es:"Peinado",ca:"Pentinat",en:"Hairstyle"},dress:{es:"Vestido",ca:"Vestit",en:"Dress"},
math:{es:"Números",ca:"Nombres",en:"Numbers"},read:{es:"Leer",ca:"Llegir",en:"Reading"},write:{es:"Escribir",ca:"Escriure",en:"Writing"},eng:{es:"Inglés",ca:"Anglès",en:"English"},logic:{es:"Lógica",ca:"Lògica",en:"Logic"},sudo:{es:"Sudoku",ca:"Sudoku",en:"Sudoku"},odd:{es:"¿Cuál sobra?",ca:"Quin sobra?",en:"Odd one out"},bal:{es:"Balanzas",ca:"Balances",en:"Scales"},
album:{es:"Pegatinas",ca:"Adhesius",en:"Stickers"},ward:{es:"Armario",ca:"Armari",en:"Wardrobe"},
s_head:{es:"Cabeza",ca:"Cap",en:"Head"},s_eyes:{es:"Gafas",ca:"Ulleres",en:"Glasses"},s_neck:{es:"Cuello",ca:"Coll",en:"Neck"},s_body:{es:"Ropa",ca:"Roba",en:"Tops"},s_back:{es:"Espalda",ca:"Esquena",en:"Back"},s_hand:{es:"Mano",ca:"Mà",en:"Hand"},s_bottom:{es:"Faldas",ca:"Faldilles",en:"Skirts"},s_feet:{es:"Zapatos",ca:"Sabates",en:"Shoes"},s_pet:{es:"Mi perro",ca:"El meu gos",en:"My dog"},
color:{es:"Color",ca:"Color",en:"Colour"},pattern:{es:"Estampado",ca:"Estampat",en:"Pattern"},outfits:{es:"Mis conjuntos",ca:"Els meus conjunts",en:"My outfits"},savehere:{es:"Guardar",ca:"Desar",en:"Save"},wearit:{es:"Ponerme",ca:"Posar-me",en:"Wear"},takeall:{es:"Quitar todo",ca:"Treure-ho tot",en:"Take all off"},wardempty:{es:"Tu armario está vacío: compra algo en la tienda.",ca:"El teu armari és buit: compra alguna cosa a la botiga.",en:"Your wardrobe is empty: buy something in the shop."},inward:{es:"¡{n} ya está en tu armario!",ca:"{n} ja és al teu armari!",en:"{n} is now in your wardrobe!"},s_hair:{es:"Pelo",ca:"Cabells",en:"Hair"},s_face:{es:"Cara",ca:"Cara",en:"Face"},s_wrist:{es:"Pulseras",ca:"Polseres",en:"Bracelets"},s_bag:{es:"Bolsos",ca:"Bosses",en:"Bags"},closet:{es:"Tienda y armario",ca:"Botiga i armari",en:"Shop and wardrobe"},takeoff:{es:"Quitar",ca:"Treure",en:"Take off"},puton:{es:"Poner",ca:"Posar",en:"Put on"},
hello:{es:"¡Hola! ¡Qué ganas de jugar contigo!",ca:"Hola! Quines ganes de jugar amb tu!",en:"Hi! I am so happy to play with you!"},hello_n:{es:"¡Hola, {n}! ¡Qué ganas de jugar contigo!",ca:"Hola, {n}! Quines ganes de jugar amb tu!",en:"Hi, {n}! I am so happy to play with you!"},
count:{es:"Contar",ca:"Comptar",en:"Count"},add:{es:"Sumar",ca:"Sumar",en:"Add"},sub:{es:"Restar",ca:"Restar",en:"Take away"},cmp:{es:"Más o menos",ca:"Més o menys",en:"More or fewer"},ten:{es:"¿Cuántos faltan?",ca:"Quants en falten?",en:"How many more?"},
pat:{es:"Series",ca:"Sèries",en:"Patterns"},line:{es:"La rana",ca:"La granota",en:"Frog line"},money:{es:"Monedas",ca:"Monedes",en:"Money"},clock:{es:"El reloj",ca:"El rellotge",en:"The clock"},
first:{es:"Letras",ca:"Lletres",en:"Letters"},readw:{es:"Leo palabras",ca:"Llegeixo paraules",en:"I read words"},syl:{es:"Sílabas",ca:"Síl·labes",en:"Word pieces"},
trace:{es:"Escribir números",ca:"Escriure nombres",en:"Writing numbers"},lig:{es:"Letra ligada",ca:"Lletra lligada",en:"Joined letters"},ligp:{es:"Palabras en ligada",ca:"Paraules en lligada",en:"Joined words"},may:{es:"Mayúsculas",ca:"Majúscules",en:"Capital letters"},spell:{es:"Escribo palabras",ca:"Escric paraules",en:"I write words"},
listen:{es:"Escucha",ca:"Escolta",en:"Listen"},
q_count:{es:"¿Cuántos hay?",ca:"Quants n'hi ha?",en:"How many are there?"},
q_series:{es:"¿Qué número falta?",ca:"Quin nombre falta?",en:"Which number is missing?"},
q_add:{es:"¿Cuántos hay en total?",ca:"Quants n'hi ha en total?",en:"How many altogether?"},
q_calc:{es:"¿Cuánto es?",ca:"Quant fa?",en:"What is the answer?"},
q_sub:{es:"¿Cuántos quedan?",ca:"Quants en queden?",en:"How many are left?"},
q_more:{es:"¿Dónde hay más?",ca:"On n'hi ha més?",en:"Which has more?"},
q_less:{es:"¿Dónde hay menos?",ca:"On n'hi ha menys?",en:"Which has fewer?"},
q_max:{es:"¿Cuál es el número más grande?",ca:"Quin és el nombre més gran?",en:"Which is the biggest number?"},
q_min:{es:"¿Cuál es el número más pequeño?",ca:"Quin és el nombre més petit?",en:"Which is the smallest number?"},
q_pat:{es:"¿Qué viene ahora?",ca:"Què ve ara?",en:"What comes next?"},
q_line:{es:"¿En qué número está la rana?",ca:"A quin nombre és la granota?",en:"What number is the frog on?"},
q_money:{es:"¿Cuánto dinero hay?",ca:"Quants diners hi ha?",en:"How much money is there?"},
q_clock:{es:"¿Qué hora es?",ca:"Quina hora és?",en:"What time is it?"},
q_first:{es:"¿Con qué letra empieza?",ca:"Amb quina lletra comença?",en:"What letter does it start with?"},
q_last:{es:"¿Con qué letra acaba?",ca:"Amb quina lletra acaba?",en:"What letter does it end with?"},
q_read:{es:"Lee la palabra y toca el dibujo.",ca:"Llegeix la paraula i toca el dibuix.",en:"Read the word and tap the picture."},
q_pick:{es:"¿Qué palabra es?",ca:"Quina paraula és?",en:"Which word is it?"},
q_syl:{es:"Ordena los trozos para formar la palabra.",ca:"Ordena els trossos per formar la paraula.",en:"Put the letters in order to make the word."},
q_spell:{es:"Escribe la palabra.",ca:"Escriu la paraula.",en:"Spell the word."},
q_sudo:{es:"¿Qué dibujo va en el interrogante? No se puede repetir en su fila ni en su columna.",ca:"Quin dibuix va a l'interrogant? No es pot repetir a la seva fila ni a la seva columna.",en:"Which picture goes in the question mark? It can't repeat in its row or its column."},
q_odd:{es:"¿Cuál sobra? Busca el que no es del mismo grupo.",ca:"Quin sobra? Busca el que no és del mateix grup.",en:"Which one doesn't belong? Find the one from a different group."},
q_heavy:{es:"Mira la balanza. ¿Qué pesa más?",ca:"Mira la balança. Què pesa més?",en:"Look at the scale. Which is heavier?"},q_light:{es:"Mira la balanza. ¿Qué pesa menos?",ca:"Mira la balança. Què pesa menys?",en:"Look at the scale. Which is lighter?"},
q_heavy3:{es:"Mira las dos balanzas. ¿Cuál pesa más de todos?",ca:"Mira les dues balances. Quin pesa més de tots?",en:"Look at both scales. Which is the heaviest of all?"},q_light3:{es:"Mira las dos balanzas. ¿Cuál pesa menos de todos?",ca:"Mira les dues balances. Quin pesa menys de tots?",en:"Look at both scales. Which is the lightest of all?"},
q_num:{es:"Escribe el número. Empieza en el punto verde y sigue las flechas.",ca:"Escriu el nombre. Comença al punt verd i segueix les fletxes.",en:"Write the number. Start at the green dot and follow the arrows."},
q_numf:{es:"Escribe el número sin flechas. Empieza en el punto verde.",ca:"Escriu el nombre sense fletxes. Comença al punt verd.",en:"Write the number without arrows. Start at the green dot."},
help_look:{es:"Mira la ayuda y cuenta conmigo.",ca:"Mira l'ajuda i compta amb mi.",en:"Look at the help and count with me."},
help_less:{es:"Te ayudo un poco. Piensa otra vez.",ca:"T'ajudo una mica. Pensa-hi una altra vegada.",en:"Here's a little help. Think again."},
help_show:{es:"Mira, es esta. Tócala y seguimos.",ca:"Mira, és aquesta. Toca-la i seguim.",en:"Look, it's this one. Tap it and let's go on."},
q_lig:{es:"Escribe la letra ligada. Empieza en el punto verde y sigue las flechas.",ca:"Escriu la lletra lligada. Comença al punt verd i segueix les fletxes.",en:"Write the joined letter. Start at the green dot and follow the arrows."},
q_ligf:{es:"Ahora sin flechas. Empieza en el punto verde.",ca:"Ara sense fletxes. Comença al punt verd.",en:"Now without arrows. Start at the green dot."},
q_ligs:{es:"Escribe la sílaba en letra ligada, sin levantar el lápiz.",ca:"Escriu la síl·laba en lletra lligada, sense aixecar el llapis.",en:"Write the syllable in joined letters without lifting your pencil."},
q_ligw:{es:"Escribe la palabra en letra ligada.",ca:"Escriu la paraula en lletra lligada.",en:"Write the word in joined letters."},
q_may:{es:"Escribe la mayúscula. Empieza en el punto verde y sigue las flechas.",ca:"Escriu la majúscula. Comença al punt verd i segueix les fletxes.",en:"Write the capital letter. Start at the green dot and follow the arrows."},
q_mayf:{es:"Escribe la mayúscula sin flechas. Empieza en el punto verde.",ca:"Escriu la majúscula sense fletxes. Comença al punt verd.",en:"Write the capital letter without arrows. Start at the green dot."},
q_mayw:{es:"Escribe la palabra en mayúsculas.",ca:"Escriu la paraula en majúscules.",en:"Write the word in capital letters."},
tr_start:{es:"Empieza en el punto verde.",ca:"Comença al punt verd.",en:"Start at the green dot."},tr_path:{es:"Sigue el camino, sin salirte.",ca:"Segueix el camí, sense sortir-te'n.",en:"Follow the path and stay inside."},tr_demo:{es:"Ver cómo se hace",ca:"Veure com es fa",en:"Show me how"},
q_trace:{es:"Repasa la letra con el dedo.",ca:"Ressegueix la lletra amb el dit.",en:"Trace the letter with your finger."},
q_traceN:{es:"Repasa el número con el dedo.",ca:"Ressegueix el nombre amb el dit.",en:"Trace the number with your finger."},
q_traceW:{es:"Repasa la palabra con el dedo.",ca:"Ressegueix la paraula amb el dit.",en:"Trace the word with your finger."},
q_listen:{es:"Escucha y toca el dibujo.",ca:"Escolta i toca el dibuix.",en:"Listen and tap the picture."},
q_listen2:{es:"Escucha y toca.",ca:"Escolta i toca.",en:"Listen and tap."},
q_en:{es:"¿Cómo se dice en inglés?",ca:"Com es diu en anglès?",en:"What is it called in English?"},
oops:{es:"¡Casi! Tú puedes.",ca:"Gairebé! Tu pots.",en:"So close! You can do it."},
hintc:{es:"Vamos a contarlos juntos.",ca:"Comptem-los junts.",en:"Let's count them together."},
inside:{es:"Despacito, por dentro de la línea.",ca:"A poc a poc, per dins de la línia.",en:"Nice and slow, stay inside the line."},
more:{es:"Sigue, falta un poquito.",ca:"Continua, falta una miqueta.",en:"Keep going, a little more."},
lvl_pass:{es:"¡Nivel superado! ¡Eres increíble!",ca:"Nivell superat! Ets increïble!",en:"Level complete! You are amazing!"},
gift:{es:"¡Has ganado monedas para la tienda!",ca:"Has guanyat monedes per a la botiga!",en:"You earned coins for the shop!"},
lvl_fail:{es:"¡Casi lo tienes! Una vez más y es tuyo.",ca:"Gairebé ho tens! Una vegada més i és teu.",en:"You are so close! One more try and it is yours."},
rest:{es:"¡Has trabajado muy bien! Ahora toca descansar.",ca:"Has treballat molt bé! Ara toca descansar.",en:"You worked really well! Time for a break."},
shop:{es:"Tienda",ca:"Botiga",en:"Shop"},buy:{es:"Comprar",ca:"Comprar",en:"Buy"},
have:{es:"Tienes {n}",ca:"Tens {n}",en:"You have {n}"},left:{es:"Te quedarán {n}",ca:"Te'n quedaran {n}",en:"You will have {n} left"},need:{es:"Te faltan {n}",ca:"Te'n falten {n}",en:"You need {n} more"},
sold:{es:"¡Ya lo tienes todo!",ca:"Ja ho tens tot!",en:"You have everything!"},choose:{es:"Toca lo que te guste",ca:"Toca el que t'agradi",en:"Tap what you like"},
shop_v:{es:"¡Mira cuántas cosas! ¿Qué te gusta?",ca:"Mira quantes coses! Què t'agrada?",en:"Look at all these things! What do you like?"},
need_v:{es:"Todavía te faltan monedas. ¡Sigue jugando y será tuyo!",ca:"Encara et falten monedes. Continua jugant i serà teu!",en:"You need more coins. Keep playing and it will be yours!"},
bought_v:{es:"¡Es tuyo! ¡Te queda genial!",ca:"És teu! Et queda genial!",en:"It is yours! It looks great on you!"},
p_per:{es:"Ejercicios",ca:"Exercicis",en:"Exercises"},
level:{es:"Nivel",ca:"Nivell",en:"Level"},combo:{es:"¡{n} seguidas! ¡Imparable!",ca:"{n} seguides! Imparable!",en:"{n} in a row! Unstoppable!"},
next:{es:"Siguiente nivel",ca:"Nivell següent",en:"Next level"},again:{es:"Repetir",ca:"Repetir",en:"Play again"},tomap:{es:"Mapa",ca:"Mapa",en:"Map"},
clear:{es:"Borrar",ca:"Esborrar",en:"Clear"},home:{es:"Inicio",ca:"Inici",en:"Home"},close:{es:"Cerrar",ca:"Tancar",en:"Close"},
hold:{es:"Mantén pulsado el engranaje para abrir la zona de familia",ca:"Mantén premut l'engranatge per obrir la zona de família",en:"Press and hold the gear to open the family area"},
p_title:{es:"Zona de familia",ca:"Zona de família",en:"Family area"},p_lang:{es:"Idioma",ca:"Idioma",en:"Language"},p_case:{es:"Letras",ca:"Lletres",en:"Letters"},p_voice:{es:"Voz",ca:"Veu",en:"Voice"},p_snd:{es:"Sonido",ca:"So",en:"Sound"},p_name:{es:"Nombre",ca:"Nom",en:"Name"},
p_limit:{es:"Descanso",ca:"Descans",en:"Break"},p_unlock:{es:"Niveles",ca:"Nivells",en:"Levels"},p_un0:{es:"Por orden",ca:"Per ordre",en:"In order"},p_un1:{es:"Todos abiertos",ca:"Tots oberts",en:"All open"},
p_prog:{es:"Progreso",ca:"Progrés",en:"Progress"},p_lvl:{es:"Niveles",ca:"Nivells",en:"Levels"},p_first:{es:"A la primera",ca:"A la primera",en:"First try"},
p_bk:{es:"Copia de seguridad",ca:"Còpia de seguretat",en:"Backup"},p_exp:{es:"Mostrar código",ca:"Mostrar codi",en:"Show code"},p_imp:{es:"Cargar código",ca:"Carregar codi",en:"Load code"},p_bad:{es:"Código no válido",ca:"Codi no vàlid",en:"Invalid code"},
p_bkh:{es:"Para pasar el progreso a otro dispositivo: muestra el código aquí, cópialo y cárgalo allí.",ca:"Per passar el progrés a un altre dispositiu: mostra el codi aquí, copia'l i carrega'l allà.",en:"To move progress to another device: show the code here, copy it and load it there."},
p_reset:{es:"Borrar todo",ca:"Esborrar-ho tot",en:"Erase everything"},p_resetxp:{es:"Reiniciar niveles y estrellas",ca:"Reiniciar nivells i estrelles",en:"Restart levels and stars"},rec_title:{es:"Grabar nuestra voz",ca:"Gravar la nostra veu",en:"Record our voice"},
rec_intro:{es:"Grabad las frases con vuestra voz y el juego las usará en lugar de la voz artificial. Lo que no grabéis seguirá con la voz artificial.",ca:"Graveu les frases amb la vostra veu i el joc les farà servir en lloc de la veu artificial. El que no graveu seguirà amb la veu artificial.",en:"Record the phrases in your own voice and the game will use them instead of the artificial voice. Anything not recorded keeps the artificial voice."},
rec_hint:{es:"Toca Grabar, lee la frase con voz tranquila y alegre, y toca Parar. Empieza por las primeras: son las que más se oyen.",ca:"Toca Gravar, llegeix la frase amb veu tranquil·la i alegre, i toca Aturar. Comença per les primeres: són les que més se senten.",en:"Tap Record, read the phrase in a calm, happy voice, and tap Stop. Start with the first ones: they are heard most often."},
rec_count:{es:"Grabadas {n} de {m}",ca:"Gravades {n} de {m}",en:"Recorded {n} of {m}"},rec_go:{es:"Grabar",ca:"Gravar",en:"Record"},rec_stop:{es:"Parar",ca:"Aturar",en:"Stop"},rec_play:{es:"Escuchar",ca:"Escoltar",en:"Play"},rec_del:{es:"Borrar",ca:"Esborrar",en:"Delete"},
rec_prev:{es:"Anterior",ca:"Anterior",en:"Previous"},rec_next:{es:"Siguiente",ca:"Següent",en:"Next"},rec_pend:{es:"Siguiente sin grabar",ca:"Següent sense gravar",en:"Next not recorded"},
rec_ok:{es:"Guardada. Escúchala y, si te gusta, pasa a la siguiente.",ca:"Desada. Escolta-la i, si t'agrada, passa a la següent.",en:"Saved. Listen and, if you like it, go to the next one."},
rec_fail:{es:"No se ha podido guardar. Prueba otra vez.",ca:"No s'ha pogut desar. Torna-ho a provar.",en:"Could not save it. Try again."},
rec_mic:{es:"No se puede usar el micrófono. Revisa: 1) abre el juego en Safari o Chrome desde jce119.github.io/club-peluches; 2) cuando aparezca el aviso, toca Permitir; 3) si dijiste que no, en el iPad ve a Ajustes, Safari, Micrófono y elige Permitir (en Chrome: toca el candado junto a la dirección, Micrófono, Permitir) y vuelve a abrir el juego.",ca:"No es pot fer servir el micròfon. Revisa: 1) obre el joc a Safari o Chrome des de jce119.github.io/club-peluches; 2) quan surti l'avís, toca Permetre; 3) si vas dir que no, a l'iPad ves a Configuració, Safari, Micròfon i tria Permetre (a Chrome: toca el cadenat al costat de l'adreça, Micròfon, Permetre) i torna a obrir el joc.",en:"The microphone can't be used. Check: 1) open the game in Safari or Chrome at jce119.github.io/club-peluches; 2) when asked, tap Allow; 3) if you said no, on the iPad go to Settings, Safari, Microphone and choose Allow (in Chrome: tap the padlock next to the address, Microphone, Allow) and reopen the game."},
rec_local:{es:"Las grabaciones se guardan solo en este aparato: grabadlas en la tablet donde juega ella.",ca:"Les gravacions es desen només en aquest aparell: graveu-les a la tauleta on juga ella.",en:"Recordings are saved on this device only: record them on the tablet she plays on."},
corner:{es:"Mi rincón",ca:"El meu racó",en:"My corner"},coloring:{es:"Colorear",ca:"Pintar",en:"Colouring"},
corner_info:{es:"Cada 4 niveles llegas a un destino 🎁: te da un sobre de pegatinas y abre paisajes y dibujos nuevos.",ca:"Cada 4 nivells arribes a una destinació 🎁: et dona un sobre d'adhesius i obre paisatges i dibuixos nous.",en:"Every 4 levels you reach a destination 🎁: it gives you a sticker pack and opens new scenes and drawings."},
dest_lock:{es:"Llega a un destino",ca:"Arriba a una destinació",en:"Reach a destination"},dest_title:{es:"¡Destino alcanzado!",ca:"Destinació assolida!",en:"Destination reached!"},
dest_scene:{es:"Has abierto una página del álbum: {n}",ca:"Has obert una pàgina de l'àlbum: {n}",en:"You opened an album page: {n}"},dest_color:{es:"Has abierto un dibujo para colorear: {n}",ca:"Has obert un dibuix per pintar: {n}",en:"You opened a colouring page: {n}"},dest_go:{es:"¡Vamos a verlo!",ca:"Anem a veure-ho!",en:"Let's see it!"},
dest_v:{es:"¡Has llegado a un destino! Tienes un regalo.",ca:"Has arribat a una destinació! Tens un regal.",en:"You reached a destination! You have a present."},
scene_info:{es:"Toca una pegatina para ponerla y arrástrala donde quieras. Tócala otra vez para quitarla.",ca:"Toca un adhesiu per posar-lo i arrossega'l on vulguis. Toca'l una altra vegada per treure'l.",en:"Tap a sticker to add it and drag it where you like. Tap it again to remove it."},
scene_none:{es:"Aún no tienes pegatinas: las ganas en los destinos y con 3 estrellas.",ca:"Encara no tens adhesius: els guanyes a les destinacions i amb 3 estrelles.",en:"No stickers yet: you win them at destinations and with 3 stars."},
rec_export:{es:"Guardar copia de la voz",ca:"Desar còpia de la veu",en:"Save voice copy"},rec_import:{es:"Cargar copia de la voz",ca:"Carregar còpia de la veu",en:"Load voice copy"},
rec_imported:{es:"Cargadas {n} grabaciones.",ca:"Carregades {n} gravacions.",en:"Loaded {n} recordings."},
rec_share:{es:"La copia sirve para pasar la voz a otra tablet o para enviármela y ponerla como voz del juego para todos.",ca:"La còpia serveix per passar la veu a una altra tauleta o per enviar-me-la i posar-la com a veu del joc per a tothom.",en:"The copy lets you move the voice to another tablet, or send it to make it the game's voice for everyone."},
restart:{es:"Empezar de nuevo",ca:"Tornar a començar",en:"Start again"},xpdone:{es:"Niveles y estrellas a cero. Las monedas y la ropa se mantienen.",ca:"Nivells i estrelles a zero. Les monedes i la roba es mantenen.",en:"Levels and stars reset. Coins and clothes are kept."},p_sure:{es:"¿Seguro? Toca otra vez",ca:"Segur? Toca una altra vegada",en:"Sure? Tap again"},
p_local:{es:"El progreso se guarda solo en este dispositivo.",ca:"El progrés es desa només en aquest dispositiu.",en:"Progress is saved on this device only."},
e_num:{es:"Números",ca:"Nombres",en:"Numbers"},e_col:{es:"Colores",ca:"Colors",en:"Colours"},e_anim:{es:"Animales",ca:"Animals",en:"Animals"},e_house:{es:"Mi casa",ca:"La meva casa",en:"My house"},e_food:{es:"Comida",ca:"Menjar",en:"Food"},e_clo:{es:"Ropa",ca:"Roba",en:"Clothes"},e_body:{es:"Mi cuerpo",ca:"El meu cos",en:"My body"},
q_isit:{es:"¿Es esto…?",ca:"És això…?",en:"Is it…?"},
q_colobj:{es:"Escucha el color y toca lo que es de ese color.",ca:"Escolta el color i toca el que és d'aquest color.",en:"Listen to the colour and tap the thing that is that colour."},
q_counten:{es:"Escucha el número y toca el grupo que tiene esos.",ca:"Escolta el nombre i toca el grup que en té tants.",en:"Listen to the number and tap the group with that many."},
coll:{es:"Colecciones",ca:"Col·leccions",en:"Collections"},
coll_info:{es:"Las pegatinas sirven para tres cosas: decorar los paisajes de tu álbum, completar colecciones (cada colección completa te regala algo exclusivo que no está en la tienda) y las repetidas se cambian por monedas.",ca:"Els adhesius serveixen per a tres coses: decorar els paisatges del teu àlbum, completar col·leccions (cada col·lecció completa et regala una cosa exclusiva que no és a la botiga) i els repetits es canvien per monedes.",en:"Stickers are for three things: decorating the scenes in your album, completing collections (each full collection gives you something exclusive that is not in the shop) and swapping repeats for coins."},
coll_done:{es:"¡Colección completa! Premio exclusivo: {n}",ca:"Col·lecció completa! Premi exclusiu: {n}",en:"Collection complete! Exclusive prize: {n}"},
coll_done_v:{es:"¡Has completado una colección! Tienes un premio exclusivo en tu armario.",ca:"Has completat una col·lecció! Tens un premi exclusiu al teu armari.",en:"You completed a collection! There is an exclusive prize in your wardrobe."},
excl:{es:"Exclusivo",ca:"Exclusiu",en:"Exclusive"},prize:{es:"Premio",ca:"Premi",en:"Prize"},
sobre:{es:"Sobre de pegatinas",ca:"Sobre d'adhesius",en:"Sticker pack"},sobre_tap:{es:"Toca el sobre para abrirlo",ca:"Toca el sobre per obrir-lo",en:"Tap the pack to open it"},
sobre_v:{es:"¡Un sobre de pegatinas! Tócalo para abrirlo.",ca:"Un sobre d'adhesius! Toca'l per obrir-lo.",en:"A sticker pack! Tap it to open it."},
newst:{es:"¡Nueva!",ca:"Nou!",en:"New!"},repe:{es:"Repe",ca:"Repe",en:"Repeat"},
trophies:{es:"Mis trofeos",ca:"Els meus trofeus",en:"My trophies"},tro_info:{es:"Cada juego tiene 4 trofeos: bronce, plata, oro y diamante. Se ganan completando sus niveles y nunca se pierden.",ca:"Cada joc té 4 trofeus: bronze, plata, or i diamant. Es guanyen completant els nivells i no es perden mai.",en:"Each game has 4 trophies: bronze, silver, gold and diamond. You win them by completing its levels and you never lose them."},
tro_new:{es:"¡Nuevo trofeo de {n}!",ca:"Nou trofeu de {n}!",en:"New {n} trophy!"},tro_v:{es:"¡Has ganado un trofeo nuevo!",ca:"Has guanyat un trofeu nou!",en:"You won a new trophy!"},
tro1:{es:"bronce",ca:"bronze",en:"bronze"},tro2:{es:"plata",ca:"plata",en:"silver"},tro3:{es:"oro",ca:"or",en:"gold"},tro4:{es:"diamante",ca:"diamant",en:"diamond"},
daily:{es:"Regalo de hoy",ca:"Regal d'avui",en:"Today's present"},daily_v:{es:"¡Aquí tienes tu regalo de hoy!",ca:"Aquí tens el teu regal d'avui!",en:"Here is your present for today!"},
streak:{es:"{n} días seguidos",ca:"{n} dies seguits",en:"{n} days in a row"},cont:{es:"Seguir",ca:"Continuar",en:"Continue"},
gate_q:{es:"Solo para adultos: ¿cuánto es {a} × {b}?",ca:"Només per a adults: quant fa {a} × {b}?",en:"Grown-ups only: what is {a} × {b}?"},gate_bad:{es:"No es correcto. Prueba con esta.",ca:"No és correcte. Prova amb aquesta.",en:"Not right. Try this one."},ok:{es:"Entrar",ca:"Entrar",en:"Enter"},
p_expf:{es:"Guardar copia en un archivo",ca:"Desar còpia en un fitxer",en:"Save a copy to a file"},p_impf:{es:"Cargar copia desde un archivo",ca:"Carregar còpia des d'un fitxer",en:"Load a copy from a file"},
p_bkh2:{es:"Guarda una copia de vez en cuando. Sirve para no perder nada si se borra el navegador y para pasar el progreso a otro aparato.",ca:"Desa una còpia de tant en tant. Serveix per no perdre res si s'esborra el navegador i per passar el progrés a un altre aparell.",en:"Save a copy now and then. It keeps everything safe if the browser is cleared and lets you move progress to another device."},
p_pers1:{es:"Este aparato ha protegido los datos del juego.",ca:"Aquest aparell ha protegit les dades del joc.",en:"This device has protected the game data."},p_pers0:{es:"Este aparato podría borrar los datos si se queda sin espacio: guarda una copia.",ca:"Aquest aparell podria esborrar les dades si es queda sense espai: desa una còpia.",en:"This device might clear the data if it runs out of space: save a copy."},
p_iframe:{es:"Para guardar archivos, abre el juego desde jce119.github.io/club-peluches.",ca:"Per desar fitxers, obre el joc des de jce119.github.io/club-peluches.",en:"To save files, open the game from jce119.github.io/club-peluches."},
p_code:{es:"Copia en texto (alternativa)",ca:"Còpia en text (alternativa)",en:"Text copy (alternative)"},p_loaded:{es:"Copia cargada.",ca:"Còpia carregada.",en:"Copy loaded."},
p_resetg:{es:"Reiniciar un juego: toca ↻ en su fila. Solo se vuelven a empezar sus niveles; monedas, ropa, pegatinas, trofeos y premios se mantienen.",ca:"Reiniciar un joc: toca ↻ a la seva fila. Només es tornen a començar els seus nivells; monedes, roba, adhesius, trofeus i premis es mantenen.",en:"Restart a game: tap ↻ on its row. Only its levels start again; coins, clothes, stickers, trophies and prizes are kept."},
gdone:{es:"Juego reiniciado. Tus premios siguen contigo.",ca:"Joc reiniciat. Els teus premis continuen amb tu.",en:"Game restarted. Your prizes are still yours."},
rec_how:{es:"Cómo grabar",ca:"Com gravar",en:"How to record"},
rec_s1:{es:"Busca un sitio tranquilo y pon la tablet cerca, a un palmo de la boca.",ca:"Busca un lloc tranquil i posa la tauleta a prop, a un pam de la boca.",en:"Find a quiet place and hold the tablet close, about a hand away from your mouth."},
rec_s2:{es:"Toca ● Grabar. La primera vez, el aparato pide permiso para el micrófono: toca Permitir.",ca:"Toca ● Gravar. La primera vegada, l'aparell demana permís per al micròfon: toca Permetre.",en:"Tap ● Record. The first time, the device asks for microphone permission: tap Allow."},
rec_s3:{es:"Cuando veas el punto rojo y la barra moverse, lee la frase con voz tranquila y alegre.",ca:"Quan vegis el punt vermell i la barra moure's, llegeix la frase amb veu tranquil·la i alegre.",en:"When you see the red dot and the bar moving, read the phrase in a calm, happy voice."},
rec_s4:{es:"Toca ■ Parar. La grabación suena sola: si te gusta, toca Siguiente; si no, vuelve a grabar.",ca:"Toca ■ Aturar. La gravació sona sola: si t'agrada, toca Següent; si no, torna a gravar.",en:"Tap ■ Stop. The recording plays back: if you like it, tap Next; if not, record it again."},
rec_frame:{es:"Aquí, dentro de Claude, el navegador no deja usar el micrófono. Para grabar, abre el juego en Safari o Chrome:",ca:"Aquí, dins de Claude, el navegador no deixa fer servir el micròfon. Per gravar, obre el joc a Safari o Chrome:",en:"Here, inside Claude, the browser does not allow the microphone. To record, open the game in Safari or Chrome:"},
rec_open:{es:"Abrir el juego para grabar",ca:"Obrir el joc per gravar",en:"Open the game to record"},
rec_wait:{es:"Pidiendo permiso para el micrófono… Si aparece un aviso, toca Permitir.",ca:"Demanant permís per al micròfon… Si surt un avís, toca Permetre.",en:"Asking for microphone permission… If a message appears, tap Allow."},
rec_live:{es:"Grabando",ca:"Gravant",en:"Recording"},
rec_quiet:{es:"No se ha oído nada. Acerca la tablet, habla un poco más alto y vuelve a grabar.",ca:"No s'ha sentit res. Acosta la tauleta, parla una mica més fort i torna a gravar.",en:"Nothing was heard. Hold the tablet closer, speak a little louder and record again."},
t_fill:{es:"Rellenar",ca:"Omplir",en:"Fill"},t_pencil:{es:"Lápiz",ca:"Llapis",en:"Pencil"},t_marker:{es:"Rotulador",ca:"Retolador",en:"Marker"},t_eraser:{es:"Goma",ca:"Goma",en:"Eraser"},undo:{es:"Deshacer",ca:"Desfer",en:"Undo"},allcol:{es:"Todos los colores",ca:"Tots els colors",en:"All colours"},recent:{es:"Usados",ca:"Fets servir",en:"Used"},
paint:{es:"Pintar",ca:"Pintar",en:"Painting"},paint_info:{es:"Elige un dibujo y píntalo rellenando o con el lápiz. Cada nivel que superes por primera vez abre un dibujo nuevo.",ca:"Tria un dibuix i pinta'l omplint o amb el llapis. Cada nivell que superis per primera vegada obre un dibuix nou.",en:"Choose a drawing and paint it by filling or with the pencil. Every level you pass for the first time opens a new drawing."},
save_fail:{es:"Este dispositivo no deja guardar los dibujos (¿navegación privada?). Avisa a un adulto.",ca:"Aquest dispositiu no deixa desar els dibuixos (navegació privada?). Avisa un adult.",en:"This device won't let drawings be saved (private browsing?). Tell a grown-up."},glitter:{es:"Brillantina",ca:"Purpurina",en:"Glitter"},t_clip:{es:"Sin salirse",ca:"Sense sortir-se",en:"Stay inside"},t_zoom:{es:"Lupa",ca:"Lupa",en:"Zoom"},t_zoomout:{es:"Ver todo",ca:"Veure-ho tot",en:"See it all"},t_move:{es:"Mover",ca:"Moure",en:"Move"},t_size:{es:"Tamaño",ca:"Mida",en:"Size"},
h_clipp:{es:"Sin salirse: solo pinta dentro de la zona donde empiezas el trazo.",ca:"Sense sortir-se: només pinta dins de la zona on comences el traç.",en:"Stay inside: you only paint inside the area where the stroke starts."},
h_clipe:{es:"Goma sin salirse: empieza a borrar justo en la parte que se ha salido; solo se borra esa zona y lo de dentro de la línea queda intacto.",ca:"Goma sense sortir-se: comença a esborrar just a la part que ha sortit; només s'esborra aquella zona i el de dins de la línia queda intacte.",en:"Stay-inside eraser: start rubbing on the bit that went over the line; only that area is erased and the inside stays as it is."},
h_zoom:{es:"Toca la parte del dibujo que quieres ver de cerca.",ca:"Toca la part del dibuix que vols veure de prop.",en:"Tap the part of the drawing you want to see up close."},
h_move:{es:"Arrastra el dibujo para moverte. Luego elige otra vez lápiz, rotulador o rellenar.",ca:"Arrossega el dibuix per moure't. Després tria un altre cop llapis, retolador o omplir.",en:"Drag the drawing to move around. Then pick the pencil, marker or fill again."},
dib_old:{es:"Tus dibujos de antes",ca:"Els teus dibuixos d'abans",en:"Your earlier drawings"},more_rew:{es:"premios más",ca:"premis més",en:"more prizes"},
credit:{es:"Dibujos de Openclipart.org (dominio público).",ca:"Dibuixos d'Openclipart.org (domini públic).",en:"Drawings from Openclipart.org (public domain)."},
dib_lock:{es:"Supera un nivel",ca:"Supera un nivell",en:"Pass a level"},dib_new:{es:"¡Dibujo nuevo para pintar: {n}!",ca:"Dibuix nou per pintar: {n}!",en:"New drawing to paint: {n}!"},
dib_v:{es:"¡Tienes un dibujo nuevo para pintar!",ca:"Tens un dibuix nou per pintar!",en:"You have a new drawing to paint!"},paint_v:{es:"¿Qué quieres pintar hoy?",ca:"Què vols pintar avui?",en:"What do you want to paint today?"},
more_v:{es:"¡Y además, monedas!",ca:"I a més, monedes!",en:"And coins too!"}
};
for(const n of [3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,100])T["q_ten"+n]={es:`¿Cuántos faltan para llegar a ${n}?`,ca:`Quants en falten per arribar a ${n}?`,en:`How many more to make ${n}?`};
const VOZ=["help_look","help_less","help_show","tr_start","tr_path","dib_v","paint_v","coll_done_v","sobre_v","tro_v","daily_v","dest_v","hello","girlP","dogP","duoP","girlL","dogL","duoL","catP","bunnyP","bearP","catL","bunnyL","bearL","bear","dog","cat","bunny","doll","me","duo","math","read","write","eng","logic","album","ward","oops","hintc","inside","lvl_pass","gift","lvl_fail","rest","shop_v","need_v","bought_v"];
const PRAISE={es:["¡Genial!","¡Toma ya!","¡Eres crack!","¡Súper!","¡Así se hace!","¡Brutal!","¡Qué máquina!","¡Bravo!","¡Lo has clavado!","¡Chócala!","¡Fantástico!","¡Qué bien lo haces!","¡Eres una estrella!","¡Perfecto!","¡Sigue así!","¡Increíble!"],ca:["Genial!","Molt bé!","Ets crac!","Súper!","Així es fa!","Brutal!","Quina màquina!","Bravo!","L'has clavat!","Xoca-la!","Fantàstic!","Que bé que ho fas!","Ets una estrella!","Perfecte!","Continua així!","Increïble!"],en:["Awesome!","Yes!","You rock!","Super!","Way to go!","Amazing!","Brilliant!","Bravo!","Nailed it!","High five!","Fantastic!","You are so good at this!","You are a star!","Perfect!","Keep it up!","Incredible!"]};
const W=[["🌞","sol","sol","sun"],["🌙","lu-na","llu-na","moon"],["🏠","ca-sa","ca-sa","house"],["🐱","ga-to","gat","cat"],["🐶","pe-rro","gos","dog"],["🐻","o-so","os","bear"],["🐟","pez","peix","fish"],["🦆","pa-to","à-nec","duck"],["🍎","man-za-na","po-ma","apple"],["🍌","plá-ta-no","plà-tan","banana"],["🥛","le-che","llet","milk"],["🍞","pan","pa","bread"],["🌳","ár-bol","ar-bre","tree"],["🌸","flor","flor","flower"],["⭐","es-tre-lla","es-tre-lla","star"],["🚗","co-che","cot-xe","car"],["🚂","tren","tren","train"],["⚽","pe-lo-ta","pi-lo-ta","ball"],["📕","li-bro","lli-bre","book"],["🪑","si-lla","ca-di-ra","chair"],["🛏️","ca-ma","llit","bed"],["👟","za-pa-to","sa-ba-ta","shoe"],["🐮","va-ca","va-ca","cow"],["🐴","ca-ba-llo","ca-vall","horse"],["🐭","ra-tón","ra-to-lí","mouse"],["🐸","ra-na","gra-no-ta","frog"],["🦋","ma-ri-po-sa","pa-pa-llo-na","butterfly"],["🐝","a-be-ja","a-be-lla","bee"],["☂️","pa-ra-guas","pa-rai-gua","umbrella"],["🎈","glo-bo","glo-bus","balloon"],["🍓","fre-sa","ma-dui-xa","strawberry"],["🧀","que-so","for-mat-ge","cheese"],["🥚","hue-vo","ou","egg"],["✋","ma-no","mà","hand"],["👁️","o-jo","ull","eye"],["🦷","dien-te","dent","tooth"],["🔑","lla-ve","clau","key"],["🚪","puer-ta","por-ta","door"],["🕐","re-loj","re-llot-ge","clock"],["🎁","re-ga-lo","re-gal","present"],["🐘","e-le-fan-te","e-le-fant","elephant"],["🦁","le-ón","lle-ó","lion"],["🐵","mo-no","mi-co","monkey"],["🍐","pe-ra","pe-ra","pear"],["🍇","u-va","ra-ïm","grapes"],["🚲","bi-ci","bi-ci","bike"],["⛵","bar-co","vai-xell","boat"],["✈️","a-vión","a-vi-ó","plane"],["🌧️","llu-via","plu-ja","rain"]].map(a=>({e:a[0],es:a[1],ca:a[2],en:a[3]}));
const COL=[["red","#E5484D"],["blue","#3B82F6"],["green","#30A46C"],["yellow","#FFD23F"],["orange","#F76B15"],["pink","#FF7EB6"],["purple","#8E4EC6"],["black","#1F1F1F"],["white","#FFFFFF"],["brown","#8B5E3C"]];
const EV={
e_anim:[["🐱","cat"],["🐶","dog"],["🐮","cow"],["🐷","pig"],["🐴","horse"],["🐑","sheep"],["🐔","hen"],["🦆","duck"],["🐰","rabbit"],["🐭","mouse"],["🐸","frog"],["🐟","fish"],["🐦","bird"],["🐻","bear"],["🦁","lion"],["🐯","tiger"],["🐘","elephant"],["🐵","monkey"],["🦒","giraffe"],["🐍","snake"],["🐢","turtle"],["🦓","zebra"],["🐧","penguin"],["🦉","owl"]],
e_house:[["🛏️","bed"],["🪑","chair"],["🚪","door"],["🪟","window"],["🛁","bath"],["🚿","shower"],["🚽","toilet"],["🛋️","sofa"],["📺","TV"],["💡","light"],["🕰️","clock"],["🔑","key"],["🍽️","plate"],["🥄","spoon"],["☕","cup"],["🧸","teddy"],["📕","book"],["🪥","toothbrush"],["🧼","soap"],["🪞","mirror"],["🧹","broom"]],
e_food:[["🍎","apple"],["🍌","banana"],["🍓","strawberry"],["🍇","grapes"],["🍊","orange"],["🍐","pear"],["🍉","watermelon"],["🥕","carrot"],["🍅","tomato"],["🥔","potato"],["🍞","bread"],["🧀","cheese"],["🥚","egg"],["🥛","milk"],["🍕","pizza"],["🍪","cookie"],["🍦","ice cream"],["🍰","cake"],["🍫","chocolate"],["🥪","sandwich"]],
e_clo:[["👕","T-shirt"],["👖","trousers"],["👗","dress"],["👟","shoes"],["🧦","socks"],["🧢","cap"],["👒","hat"],["🧥","coat"],["🧤","gloves"],["🧣","scarf"],["👓","glasses"],["👜","bag"],["🩳","shorts"],["🥾","boots"],["🩱","swimsuit"],["🎒","backpack"]],
e_body:[["✋","hand"],["🦶","foot"],["🦵","leg"],["💪","arm"],["👁️","eye"],["👂","ear"],["👃","nose"],["👄","mouth"],["🦷","tooth"],["👅","tongue"]]
};
const COLOBJ={red:["🍎","🍓","🚒","🍅"],yellow:["🍌","🌻","🐥","🧀"],green:["🐸","🥦","🍀","🌲"],blue:["🐳","💧","🫐","💙"],orange:["🍊","🥕","🎃"],pink:["🌸","🐷","🦩"],purple:["🍇","🍆","🔮"],brown:["🐻","🍫","🌰"],white:["☁️","⛄","🥚"]};
const FRUIT=["🍎","🍓","🍊","🌸","⭐","🐞","🧁","🎈"];
const COLL=[
 {n:{es:"Animales salvajes",ca:"Animals salvatges",en:"Wild animals"},s:["🦊","🐼","🐧","🦉","🐢","🦒","🦓","🐘","🦁","🐯"],x:"xwild"},
 {n:{es:"Animalitos",ca:"Animalons",en:"Little animals"},s:["🐨","🐻","🐰","🐱","🐶","🐥","🦔","🐿️","🦜","🦩"],x:"xpets"},
 {n:{es:"El mar",ca:"El mar",en:"The sea"},s:["🐬","🐙","🐳","🐠","🐚","🦀","🦈","🐡","🦞","🪼"],x:"xsea"},
 {n:{es:"El jardín",ca:"El jardí",en:"The garden"},s:["🦋","🐝","🐌","🐞","🌻","🌷","🌸","🌼","🍄","🌵"],x:"xgarden"},
 {n:{es:"Frutas",ca:"Fruites",en:"Fruit"},s:["🍉","🍓","🍒","🍑","🍋","🥕","🍍","🥝","🍇","🍌"],x:"xfruit"},
 {n:{es:"Dulces",ca:"Llaminadures",en:"Sweets"},s:["🍦","🧁","🍪","🎂","🍭","🍩","🧃","🍬","🍫","🥞"],x:"xsweet"},
 {n:{es:"Juguetes y fiesta",ca:"Joguines i festa",en:"Toys and parties"},s:["🎠","🪁","🎨","🎸","🥁","🧸","🎈","🎀","🎁","🪀"],x:"xtoys"},
 {n:{es:"De viaje",ca:"De viatge",en:"Travel"},s:["🚀","🚲","🚂","⛵","✈️","🚁","🚗","🚌","🚒","🛴"],x:"xtravel"},
 {n:{es:"El cielo",ca:"El cel",en:"The sky"},s:["🌈","🌙","⭐","☀️","☁️","❄️","🔥","⛄","🪐","⚡"],x:"xsky"},
 {n:{es:"Fantasía",ca:"Fantasia",en:"Fantasy"},s:["🦄","🏰","👑","🎡","🦕","🐉","🧚","🔮","🪄","💎"],x:"xfantasy"},
 {n:{es:"Deportes",ca:"Esports",en:"Sports"},s:["⚽","🛼","🏀","🎾","🏐","🥇","🏆","⛸️","🛹","🏓"],x:"xsport"},
 {n:{es:"Comida rica",ca:"Menjar bo",en:"Yummy food"},s:["🍕","🍔","🌭","🥨","🧇","🍿","🥐","🥯","🌮","🍝"],x:"xfood"}
];
const STICK=COLL.flatMap(c=>c.s);
const WORLDS={math:{c:"var(--violet)",gl:"1 2 3",g:["count","add","sub","cmp","ten","pat","line","money","clock"]},read:{c:"var(--pink)",gl:"A b c",g:["first","readw","syl"]},write:{c:"var(--teal)",gl:"a ✎",g:["lig","ligp","may","trace","spell"]},logic:{c:"#3B82C4",gl:"🧩",g:["sudo","odd","bal"]},eng:{c:"var(--amber)",gl:"Hi!",g:["listen","e_num","e_col","e_anim","e_house","e_food","e_clo","e_body"]}};
const GL={count:"1 2 3",add:"2 + 1",sub:"5 − 2",cmp:"< >",ten:"7 + ?",pat:"● ■ ●",line:"0 — 10",money:"2 €",clock:"3:00",first:"S__",readw:"sol",syl:"ca·sa",trace:"1 2",spell:"_ _ _",lig:"ℓ a",ligp:"sol",may:"A B",sudo:"🍎 ?",odd:"🍎 🚗",bal:"⚖️",listen:"♪",e_num:"one 1",e_col:"red",e_anim:"🐱 cat",e_house:"🏠",e_food:"🍎",e_clo:"👕",e_body:"✋"};
const TIERS={count:11,add:20,sub:16,cmp:7,ten:11,pat:5,line:5,money:5,clock:3,first:4,readw:5,syl:4,trace:4,spell:5,lig:6,ligp:4,may:6,sudo:4,odd:3,bal:4,listen:4,e_num:6,e_col:4,e_anim:5,e_house:5,e_food:5,e_clo:5,e_body:5};
const LDEP=new Set(["first","readw","syl","spell","ligp"]);
const PER=id=>TIERS[id]>=10?2:3;const MAXL={};for(const k in TIERS)MAXL[k]=TIERS[k]*PER(k);
const tierOf=(id,l)=>Math.min(TIERS[id],Math.ceil(l/PER(id)));
const LEN={count:20,add:20,sub:20,cmp:20,ten:20,pat:20,line:20,money:20,clock:20,first:15,readw:15,syl:12,spell:12,trace:10,lig:10,ligp:8,may:10,sudo:15,odd:15,bal:15,listen:15,e_num:15,e_col:15,e_anim:15,e_house:15,e_food:15,e_clo:15,e_body:15};
const lenOf=id=>Math.max(5,Math.round(LEN[id]*S.per/20));
const CHARS=["girlP","duoP","dogP","catP","bunnyP","bearP","girlL","duoL","dogL","catL","bunnyL","bearL"];

/* ---------- estado ---------- */
const KEY="clubpeluches.v1";
const DEF=()=>({lang:"es",up:true,voice:true,snd:true,name:"",limit:0,unlockAll:false,coins:500,gift500:true,per:10,v7:true,r11:true,r14:true,dest:{},unl:0,place:{},colr:{},pat:{},outfits:[null,null,null,null],v4:true,ch:{type:"girlP"},wearBy:{g:{},p:{}},col:{},own:[],g:{},st:[],tro:{},day:"",streak:0,cdone:[],v17:true,rcol:[],dun:0,ru:[],v18:true,v19:true,seen:false});
const isObj=o=>!!o&&typeof o==="object"&&!Array.isArray(o);
const STSET=new Set(STICK),HEX=/^#[0-9a-fA-F]{6}$/;
function cleanWear(m){const o={};if(isObj(m))for(const k of SLOTS)if(typeof m[k]==="string"&&ITEM[m[k]]&&ITEM[m[k]].slot===k)o[k]=m[k];return o}
/* Carga segura: solo se copian las claves conocidas y cada valor se valida (copias importadas incluidas). */
function norm(r){
  if(!isObj(r))r={};const s=DEF();
  for(const k in s)if(Object.prototype.hasOwnProperty.call(r,k))s[k]=r[k];
  ["up","voice","snd","unlockAll"].forEach(k=>{s[k]=s[k]!==false&&s[k]!==0&&s[k]!=="false";if(k==="unlockAll")s[k]=r.unlockAll===true});
  if(!["es","ca","en"].includes(s.lang))s.lang="es";
  s.name=typeof s.name==="string"?s.name.slice(0,14):"";
  s.limit=[0,10,15,20,30].includes(+s.limit)?+s.limit:0;
  s.coins=Math.max(0,Math.floor(+s.coins)||0);
  s.ch={type:isObj(r.ch)&&typeof r.ch.type==="string"?r.ch.type:"girlP"};
  if(!CHARS.includes(s.ch.type))s.ch.type={duo:"duoP",dog:"dogP",cat:"catP",bunny:"bunnyP",bear:"bearP"}[s.ch.type]||"girlP";
  s.own=[...new Set((Array.isArray(s.own)?s.own:[]).filter(id=>typeof id==="string"&&ITEM[id]))];
  const old=isObj(r.ch)?[null,"bow","party","flower","crown"][r.ch.acc|0]:null;if(old&&!s.own.includes(old))s.own.push(old);
  if(isObj(r.wearBy)&&isObj(r.wearBy.g)&&isObj(r.wearBy.p))s.wearBy={g:cleanWear(r.wearBy.g),p:cleanWear(r.wearBy.p)};
  else{const o=isObj(r.wear)?r.wear:{};s.wearBy={g:{},p:{}};for(const k in o){const it=ITEM[o[k]];if(it){if(it.who!=="p")s.wearBy.g[k]=o[k];if(it.who!=="g")s.wearBy.p[k]=o[k]}}s.wearBy={g:cleanWear(s.wearBy.g),p:cleanWear(s.wearBy.p)}}
  s.outfits=[0,1,2,3].map(i=>{const o=Array.isArray(r.outfits)?r.outfits[i]:null;return isObj(o)?{g:cleanWear(o.g),p:cleanWear(o.p)}:null});
  const nmap=(m,ok)=>{const o={};if(isObj(m))for(const k in m)if(ITEM[k]&&ok(m[k]))o[k]=+m[k];return o};
  s.col=nmap(s.col,v=>Number.isInteger(+v)&&+v>=0&&+v<PAL.length);s.pat=nmap(s.pat,v=>Number.isInteger(+v)&&+v>=0&&+v<6);
  s.st=[...new Set((Array.isArray(s.st)?s.st:[]).filter(e=>STSET.has(e)))];
  const place={};if(isObj(s.place))for(const k in s.place){if(!/^\d+$/.test(k)||!Array.isArray(s.place[k]))continue;place[k]=s.place[k].filter(p=>isObj(p)&&STSET.has(p.e)).slice(0,60).map(p=>({e:p.e,x:Math.max(0,Math.min(100,+p.x||50)),y:Math.max(0,Math.min(100,+p.y||50))}))}s.place=place;
  const colr={};if(isObj(s.colr))for(const k in s.colr){if(!/^\d+$/.test(k)||!isObj(s.colr[k]))continue;colr[k]={};for(const r2 in s.colr[k])if(/^\d+$/.test(r2)&&HEX.test(s.colr[k][r2]))colr[k][r2]=s.colr[k][r2]}s.colr=colr;
  /* progreso: clave "juego" o, en lectura y escritura, "juego@idioma" (cada idioma avanza por separado) */
  const okKey=k=>{const [id,lg]=k.split("@");return !!TIERS[id]&&(lg===undefined||(LDEP.has(id)&&["es","ca","en"].includes(lg)))};
  const gm={};if(isObj(s.g))for(const k in s.g){if(!okKey(k)||!isObj(s.g[k]))continue;const id=k.split("@")[0],g=s.g[k];gm[k]={done:(Array.isArray(g.done)?g.done:[]).slice(0,MAXL[id]).map(v=>Math.max(0,Math.min(3,v|0))),ok:Math.max(0,+g.ok||0),tot:Math.max(0,+g.tot||0),cur:isObj(g.cur)&&Number.isInteger(g.cur.l)&&Number.isInteger(g.cur.i)?{l:g.cur.l,i:g.cur.i,f:g.cur.f|0,nf:g.cur.nf|0,nn:g.cur.nn|0}:null}}s.g=gm;
  const dest={};if(isObj(s.dest))for(const k in s.dest)if(okKey(k)&&Array.isArray(s.dest[k]))dest[k]=[...new Set(s.dest[k].map(v=>v|0).filter(v=>v>0))];s.dest=dest;
  const tro={};if(isObj(s.tro))for(const id in s.tro)if(TIERS[id])tro[id]=Math.max(0,Math.min(4,s.tro[id]|0));s.tro=tro;
  s.cdone=[...new Set((Array.isArray(s.cdone)?s.cdone:[]).map(v=>v|0).filter(v=>v>=0&&v<COLL.length))];
  s.rcol=(Array.isArray(s.rcol)?s.rcol:[]).filter(c=>typeof c==="string"&&(HEX.test(c)||/^G[1-8]$/.test(c))).map(c=>c.toUpperCase()).slice(0,8);
  s.dun=Math.max(0,Math.min(999,s.dun|0));
  s.day=typeof s.day==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s.day)?s.day:"";s.streak=Math.max(0,s.streak|0);
  s.unl=Math.max(0,Math.floor(+s.unl)||0);
  if(![10,15,20].includes(+s.per))s.per=10;else s.per=+s.per;
  /* migraciones antiguas (se mantienen para copias viejas) */
  if(!r.r11){s.g={};s.r11=true}if(!r.r14){s.g={};s.r14=true}
  if(!r.gift500){s.coins+=500;s.gift500=true}
  if(!r.v7){s.per=10;s.v7=true;for(const k in s.g)if(s.g[k])s.g[k].cur=null}
  if(!r.v17)s._m17=true;s.v17=true;
  s.ru=[...new Set((Array.isArray(s.ru)?s.ru:[]).filter(k=>typeof k==="string"&&/^[scp]\d{1,7}$/.test(k)))].slice(0,300);if(!r.v18)s._m18=true;s.v18=true;
  /* v19: el progreso que había en lectura y escritura pasa al idioma en el que estaba jugando */
  if(!r.v19){for(const id of LDEP){if(s.g[id]&&!s.g[id+"@"+s.lang]){s.g[id+"@"+s.lang]=s.g[id]}delete s.g[id];if(s.dest[id]&&!s.dest[id+"@"+s.lang])s.dest[id+"@"+s.lang]=s.dest[id];delete s.dest[id]}}s.v19=true;
  s.seen=r.seen===true||Object.keys(s.g).length>0;
  return s}
let S=DEF();
try{const r=JSON.parse(localStorage.getItem(KEY)||"null");if(r&&typeof r==="object")S=norm(r)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const gk=id=>LDEP.has(id)?id+"@"+S.lang:id;
const gs=id=>{const k=gk(id),g=S.g[k]||(S.g[k]={});if(!Array.isArray(g.done))g.done=[];g.ok=+g.ok||0;g.tot=+g.tot||0;return g};
const gStars=id=>gs(id).done.reduce((a,b)=>a+(b||0),0),gDone=id=>gs(id).done.filter(x=>x>0).length;
const totalStars=()=>Object.keys(MAXL).reduce((a,id)=>a+gStars(id),0);
const app=document.getElementById("app");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const t=(k,v)=>{let s=T[k][S.lang];if(v)for(const a in v)s=s.replace("{"+a+"}",v[a]);return s};
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[R(0,a.length-1)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const cs=s=>S.up?s.toUpperCase():s.toLowerCase();
const txt=(w,l)=>w[l||S.lang].replace(/-/g,"");
const parts=(w,l)=>l==="en"?[...w.en]:w[l].split("-");
const base=ch=>ch.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function fnv(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)}
function allSpeech(){const out=[];for(const l of ["es","ca","en"]){const add=x=>out.push([String(x),l]);for(const k in T)if(k.startsWith("q_")||VOZ.includes(k))add(T[k][l]);PRAISE[l].forEach(add);W.forEach(w=>add(txt(w,l)));for(let n=0;n<10;n++)add(n);if(l!=="en")for(const c of "mpslntdbr")for(const v of "aeiou")add(c+v);if(l==="en"){for(let n=1;n<=100;n++)add(n);COL.forEach(c=>add(c[0]));for(const k in EV)EV[k].forEach(a=>add(a[1]))}}return out}
