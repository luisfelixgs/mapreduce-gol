// Guion: "GOL: la final del Portal Deportivo" — MapReduce en 3 actores
window.CAST = {
  Luis:       { rol: "Narrador · Nodo Maestro", color: "#7DDB8A" },
  David:      { rol: "Nodo Map 1",              color: "#6EC6FF" },
  Estrellita: { rol: "Nodo Map 2 → Nodo Reduce", color: "#FFC857" }
};
window.PAGES = {
  1: "Al minuto diez llegó el primer GOL del local, y antes del descanso cayó otro GOL de cabeza.",
  2: "En el segundo tiempo hubo un GOL de penal, un GOL de tiro libre y un GOL en el último minuto.",
  3: "El delantero celebró su GOL con la hinchada, y después metió un golazo desde media cancha.",
  4: "Los hinchas gritaron GOL, GOL, GOL."
};
window.SCRIPT = [
  { esc: "1 · El problema", who: "Luis", dir: "A cámara, tono de noticiero.",
    txt: "Son las once de la noche. Acaba de terminar la gran final y nuestro portal deportivo tiene miles de páginas de noticias. El jefe quiere saber, antes de medianoche, cuántas veces aparece la palabra GOL. ¿El problema? Una sola computadora tardaría días en leerlo todo." },
  { esc: "1 · El problema", who: "Luis", dir: "Con decisión.",
    txt: "Pero tenemos un plan: MapReduce, el modelo de Google para procesar datos masivos. Divide y vencerás." },
  { esc: "2 · División", who: "Luis", dir: "Le habla a David.",
    txt: "Soy el nodo maestro. Primero divido el trabajo. Nodo Map uno: te tocan las páginas uno y dos." },
  { esc: "2 · División", who: "David", dir: "Responde al maestro.",
    txt: "¡Entendido, maestro! Nodo Map uno, procesando páginas uno y dos." },
  { esc: "2 · División", who: "Luis", dir: "Le habla a Estrellita.",
    txt: "Nodo Map dos: tú procesas las páginas tres y cuatro. ¡Trabajen en paralelo!" },
  { esc: "2 · División", who: "Estrellita", dir: "Responde al maestro.",
    txt: "¡Recibido! Nodo Map dos, procesando páginas tres y cuatro." },
  { esc: "3 · Map", who: "David", dir: "Lee la página 1; cada GOL con energía.", page: 1,
    txt: "Página uno: «Al minuto diez llegó el primer GOL del local, y antes del descanso cayó otro GOL de cabeza.» ¡GOL! Par: GOL, uno. ¡GOL! Par: GOL, uno." },
  { esc: "3 · Map", who: "David", dir: "Lee la página 2.", page: 2,
    txt: "Página dos: «En el segundo tiempo hubo un GOL de penal, un GOL de tiro libre y un GOL en el último minuto.» ¡Tres pares más: GOL, uno; GOL, uno; GOL, uno!" },
  { esc: "3 · Map", who: "David", dir: "A cámara, satisfecho.",
    txt: "Mapeo terminado: tengo cinco pares GOL, uno. Se los envío al maestro." },
  { esc: "3 · Map", who: "Estrellita", dir: "Lee la página 3.", page: 3,
    txt: "Página tres: «El delantero celebró su GOL con la hinchada…» ¡GOL! Par: GOL, uno. «…y después metió un golazo desde media cancha.»" },
  { esc: "3 · Map", who: "Estrellita", dir: "Dudando, a cámara.",
    txt: "Mmm… ¿golazo cuenta como GOL?" },
  { esc: "3 · Map", who: "Luis", dir: "Con autoridad, levantando la mano.",
    txt: "¡Alto! La función Map es personalizable. En este programa solo contamos la palabra exacta: GOL. Golazo no cuenta." },
  { esc: "3 · Map", who: "Estrellita", dir: "Convencida, lee la página 4.", page: 4,
    txt: "¡Entendido, solo GOL exacto! Página cuatro: «Los hinchas gritaron GOL, GOL, GOL.» ¡Tres pares más! Mapeo terminado: cuatro pares GOL, uno." },
  { esc: "4 · Shuffle", who: "Luis", dir: "Explicando.",
    txt: "Terminó el mapeo. Ahora viene el Shuffle: junto todos los pares que tienen la misma clave, GOL, y los envío a un solo nodo para que los sume." },
  { esc: "4 · Shuffle", who: "Luis", dir: "Le habla a Estrellita.",
    txt: "Nodo dos: terminaste tu Map, así que ahora eres el nodo Reduce. ¡Todos los pares GOL son tuyos!" },
  { esc: "5 · Reduce", who: "Estrellita", dir: "Contando con los dedos.",
    txt: "¡Ahora soy el nodo Reduce! Recibí todos los pares GOL. Sumo: uno, dos, tres, cuatro, cinco, seis, siete, ocho… ¡nueve!" },
  { esc: "5 · Reduce", who: "Estrellita", dir: "A cámara, con emoción.",
    txt: "Resultado final: la palabra GOL aparece nueve veces en el portal. Par final: GOL, nueve." },
  { esc: "6 · Cierre", who: "Luis", dir: "A cámara.",
    txt: "Una sola computadora habría tardado días. Con varios nodos trabajando en paralelo, lo resolvimos en minutos. ¿Y si mañana fueran un millón de páginas?" },
  { esc: "6 · Cierre", who: "Todos", dir: "Los tres juntos.",
    txt: "¡Solo agregamos más nodos! Eso es MapReduce. Eso es Big Data." }
];
