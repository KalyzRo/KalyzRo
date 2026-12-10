// Cartas de ejemplo. Sustituye o añade frases entre comillas, separadas por comas.
// {P1} y {P2} se cambian por nombres de jugadores al azar.
const CARTAS = {
  yonunca: [
    "Yo nunca he enviado un mensaje al grupo equivocado.",
    "Yo nunca me he quedado dormido en una fiesta.",
    "Yo nunca he fingido que me gustaba un regalo.",
    "Yo nunca he cotilleado el perfil de un ex a las tantas.",
    "Yo nunca he perdido las llaves volviendo a casa.",
    "Yo nunca he cantado en un karaoke sin saberme la canción."
  ],
  verdad: [
    "{P1}, ¿cuál es tu anécdota más vergonzosa?",
    "{P1}, ¿qué es lo primero que pensaste de {P2}?",
    "{P1}, ¿cuál ha sido tu peor cita?",
    "{P1}, ¿qué mentira repites más?"
  ],
  reto: [
    "{P1}, imita a {P2} hasta que alguien lo adivine.",
    "{P1}, cuenta un chiste. Si nadie se ríe, cuenta como negarse.",
    "{P1}, habla con acento extranjero durante una ronda.",
    "{P1}, haz tu mejor baile durante 20 segundos."
  ],
  camarero: [
    "Reparte 2 tragos quien haya llegado más tarde hoy.",
    "Reparte 3 tragos quien cumpla años antes.",
    "Reparte 1 trago quien lleve más colores en la ropa.",
    "Reparte 4 tragos quien viva más lejos de aquí.",
    "Reparte 2 tragos quien haya besado a alguien por última vez."
  ],
  // Genio y Borracho: ["pregunta", "respuesta"]
  genio: [
    ["¿Cuál es la capital de Australia?", "Canberra"],
    ["¿Cuánto es 15 × 12?", "180"],
    ["¿En qué año llegó el ser humano a la Luna?", "1969"],
    ["¿Quién dirigió la película Titanic?", "James Cameron"],
    ["¿Cuál es el océano más grande?", "El Pacífico"],
    ["¿Quién pintó el Guernica?", "Pablo Picasso"]
  ],
  popular: [
    "¿Quién es más probable que llegue tarde a su propia boda?",
    "¿Quién es más probable que se haga famoso?",
    "¿Quién es más probable que pierda el móvil esta noche?",
    "¿Quién es más probable que adopte cinco gatos?",
    "¿Quién es más probable que se quede dormido primero?"
  ],
  // La Bomba: categorías
  bomba: ["Marcas de coches","Excusas para llegar tarde","Cosas que encuentras en un baño","Capitales del mundo","Palabras que empiezan por R","Animales con cuatro patas","Películas de dibujos","Comidas que se comen con las manos"]
};

// Versus
CARTAS.duelos=["Imitad a alguien del grupo. Gana quien más risas consiga.","Pulso. Gana quien tumbe el brazo del otro.","El primero que se ría pierde.","Decid marcas de coches por turnos. Pierde quien se quede en blanco.","Aguantad sobre un pie. Pierde quien apoye el otro."];
CARTAS.peliculas=["Titanic","El Rey León","Tiburón","Jurassic Park","Rocky","Buscando a Nemo","Matrix","Harry Potter","Piratas del Caribe","Frozen"];
// Alcohol y Romance: niveles 1 (33%), 2 (66%) y 3 (99,999%)
CARTAS.romance={
 verdad:{1:["{P1}, ¿qué fue lo primero que te llamó la atención de {P2}?","{P1}, describe tu cita ideal.","{P1}, ¿qué gesto te parece irresistible?"],
  2:["{P1}, ¿dónde ha sido tu beso más atrevido?","{P1}, ¿qué te pone nervioso o nerviosa de {P2}?","{P1}, ¿has fantaseado con alguien presente?"],
  3:["{P1}, cuenta una fantasía que te atreverías a confesar hoy.","{P1}, ¿qué es lo que más te enciende?","{P1}, ¿cuál ha sido tu momento más subido de tono sin entrar en detalles?"]},
 reto:{1:["{P1}, mira a los ojos a {P2} durante 20 segundos sin reírte.","{P1}, dile a {P2} tu mejor piropo.","{P1}, saca a bailar a {P2}."],
  2:["{P1}, susurra a {P2} algo atrevido al oído.","{P1}, da un masaje de hombros a {P2} durante 30 segundos.","{P1}, baila pegado a {P2} media canción."],
  3:["{P1}, dale a {P2} un beso donde {P2} elija, de cuello para arriba.","{P1}, seduce a {P2} durante 30 segundos sin usar las manos.","{P1}, recrea con {P2} el inicio de una escena de película romántica."]},
 yonunca:{1:["Yo nunca he mandado un mensaje para ligar y me he arrepentido.","Yo nunca he fingido casualidad para ver a alguien."],
  2:["Yo nunca he besado a alguien la misma noche de conocerlo.","Yo nunca he tonteado con dos personas a la vez."],
  3:["Yo nunca he enviado una foto subida de tono.","Yo nunca me he liado en un sitio donde nos podían pillar."]},
 camarero:{1:["Reparte 2 tragos quien haya ligado más recientemente."],2:["Reparte 3 tragos quien lleve menos tiempo desde su último beso."],3:["Reparte 4 tragos quien se atreva a decir quién de aquí le atrae."]},
 popular:{1:["¿Quién es más probable que ligue esta noche?"],2:["¿Quién es más probable que bese mejor?"],3:["¿Quién es más probable que acabe la noche acompañado?"]}
};
CARTAS.picante={2:["{P1}, ¿qué opinas de la forma de besar que imaginas que tiene {P2}?","{P1}, di quién de aquí tiene la mirada más peligrosa."],3:["{P1}, cuenta tu peor y tu mejor beso.","{P1}, di sin rodeos qué te atrae de {P2}."]};

CARTAS.prefieres=["¿Qué prefieres: viajar al pasado o al futuro?","¿Qué prefieres: un mes sin música o un mes sin redes sociales?","¿Qué prefieres: poder volar o ser invisible?","¿Qué prefieres: comer pizza todos los días o tacos todos los días?","¿Qué prefieres: vivir en la playa o en la montaña?","¿Qué prefieres: hablar todos los idiomas o tocar todos los instrumentos?","¿Qué prefieres: ganar la lotería o encontrar el amor de tu vida?","¿Qué prefieres: cantar en público o bailar en público?","¿Qué prefieres: no dormir nunca o no comer nunca?","¿Qué prefieres: perder el móvil o perder la cartera?"];
CARTAS.solos_verdad=["{P1}, ¿cuál fue el momento en que supiste que {P2} te gustaba?","{P1}, ¿qué es lo que más te gusta de {P2}?","{P1}, cuéntale a {P2} cuál fue tu primera impresión de él/ella.","{P1}, ¿cuál es tu recuerdo favorito con {P2}?","{P1}, ¿qué te pone nervioso/a cuando estás cerca de {P2}?"];
CARTAS.solos_reto=["{P1}, mira a {P2} a los ojos durante 20 segundos sin reírte.","{P1}, dile a {P2} un cumplido sincero.","{P1}, dale un abrazo largo a {P2}.","{P1}, susurra al oído de {P2} algo que te guste de él/ella.","{P1}, baila 30 segundos con {P2}."];
CARTAS.solos_yonunca=["Yo nunca he escrito una carta de amor.","Yo nunca he mandado un mensaje a las tantas pensando en alguien.","Yo nunca me he enamorado a primera vista.","Yo nunca he preparado una cita sorpresa.","Yo nunca he fingido una casualidad para ver a alguien."];
