const chat = document.getElementById("chat");
const entrada = document.getElementById("entrada");
const enviar = document.getElementById("enviar");
let ultimoTema = "";
let ultimoLugar = "";
let yaMostroDondeIr = false;

function bajar() {
  setTimeout(() => {
    chat.scrollTop = chat.scrollHeight;
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  }, 50);
}

function agregar(texto, quien) {
  const div = document.createElement("div");
  div.className = "msg " + quien;
  div.innerHTML = texto;
  chat.appendChild(div);
  bajar();
  return div;
}

function mostrarCirculos() {
  const div = document.createElement("div");
  div.className = "circulos";
  div.innerHTML = `
    <div class="circulo" onclick="elegir('vinos')"><span>🍷</span>Vinos</div>
    <div class="circulo" onclick="elegir('hospedaje')"><span>🏠</span>Hospedaje</div>
    <div class="circulo" onclick="elegir('paisajes')"><span>🏔️</span>Paisajes</div>
    <div class="circulo" onclick="elegir('donde ir')"><span>📍</span>Donde ir</div>
  `;
  chat.appendChild(div);
  bajar();
}

function mostrarVoto() {
  const div = document.createElement("div");
  div.className = "voto";
  div.innerHTML = `👍 <b onclick="this.parentElement.innerHTML='¡Gracias! ❤️'">Me sirvió</b> &nbsp; 👎 <b onclick="this.parentElement.innerHTML='Gracias por avisar, lo mejoramos 🙏'">No me sirvió</b>`;
  chat.appendChild(div);
  bajar();
}

function inicio() {
  chat.innerHTML = "";
  yaMostroDondeIr = false;
  agregar("Buenas y santas persona bella, bienvenido/a a Joya, la página que te brinda toda la info de Mendoza!!!", "ia");
  agregar("¿Qué querés conocer hoy? Tocá un circuito 👇", "ia");
  mostrarCirculos();
  mostrarVoto();
}

function elegir(opcion) {
  ultimoTema = opcion;
  if (opcion === "vinos") {
    agregar("Vinos", "yo");
    agregar("Tenemos bodegas en Luján de Cuyo y Maipú. ¿Querés que te recomiende una bodega para visitar hoy? Tocá una:", "ia");
    agregar(`<div class="hojas"><span class="hoja" onclick="responderHoja('Bodega López')">Bodega López</span><span class="hoja" onclick="responderHoja('Bodega Trapiche')">Trapiche</span><span class="hoja" onclick="responderHoja('Bodega Trivento')">Trivento</span></div>`, "ia");
  }
  if (opcion === "hospedaje") {
    agregar("Hospedaje", "yo");
    agregar("Tenemos alquileres en Ciudad, Chacras de Coria y Maipú. Decime cuántas personas son y por cuántos días.", "ia");
  }
  if (opcion === "paisajes") {
    agregar("Paisajes", "yo");
    agregar("Los paisajes más lindos: Potrerillos, Cacheuta, Los Penitentes y Puente del Inca. Tocá uno:", "ia");
    agregar(`<div class="hojas"><span class="hoja" onclick="responderHoja('Potrerillos')">Potrerillos</span><span class="hoja" onclick="responderHoja('Cacheuta')">Cacheuta</span><span class="hoja" onclick="responderHoja('Los Penitentes')">Los Penitentes</span><span class="hoja" onclick="responderHoja('Puente del Inca')">Puente del Inca</span></div>`, "ia");
  }
  if (opcion === "donde ir") {
    agregar("Donde ir", "yo");
    // CORRECCIÓN: ya no supone que estás en Mendoza
    agregar("¿Dónde estás? Comentame y te brindo lo que necesites. No importa si estás en Mendoza o en otro lugar, como Pekín, Jujuy o donde sea.", "ia");
    agregar(`<div class="hojas"><span class="hoja" onclick="responderHoja('Estoy en Mendoza')">Estoy en Mendoza</span><span class="hoja" onclick="responderHoja('Estoy en otra provincia')">Estoy en otra provincia</span><span class="hoja" onclick="responderHoja('Estoy en otro país')">Estoy en otro país</span></div>`, "ia");
    agregar("O escribilo acá abajo, por ejemplo: Estoy en Pekín, China.", "ia");
  }
  mostrarVoto();
}

function responderHoja(lugar) {
  agregar(lugar, "yo");
  responder(lugar);
}

function limpiarTexto(t) {
  return t.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/puente de el inca/g, "puente del inca")
    .replace(/puente de inca/g, "puente del inca")
    .replace(/los penitente/g, "los penitentes")
    .replace(/\s+/g, " ").trim();
}

function sacarLugar(textoOriginal) {
  let s = textoOriginal.trim().replace(/\?/g, "").replace(/!/g, "");
  let partes = s.split(/estoy en|soy de|vivo en|vengo de|donde es|donde queda|donde esta|donde está|que es|en /i);
  let lugar = partes[partes.length - 1].trim();
  lugar = lugar.replace(/^(estoy en|soy de|vivo en|vengo de|donde es|donde queda|en)\s+/i, "").trim();
  if (lugar === "" || lugar.toLowerCase() === "donde") lugar = "ahí";
  return lugar.charAt(0).toUpperCase() + lugar.slice(1);
}

function detectarLugar(t) {
  if (t.includes("penitente")) return "Los Penitentes";
  if (t.includes("puente del inca")) return "Puente del Inca";
  if (t.includes("potrerillos")) return "Potrerillos";
  if (t.includes("cacheuta")) return "Cacheuta";
  if (t.includes("uspallata")) return "Uspallata";
  if (t.includes("maipu")) return "Maipú";
  if (t.includes("lujan")) return "Luján de Cuyo";
  return "";
}

function infoLugar(nombre) {
  const datos = {
    "Los Penitentes": "centro de esquí y montaña en Las Heras, sobre Ruta 7, camino a Chile, cerca de Puente del Inca. En invierno nieve y esquí, en verano trekking. A 2 hs de Ciudad, 165 km.",
    "Puente del Inca": "puente natural de color ocre sobre el Río Cuevas, en alta montaña. Se ve desde la ruta, no se puede pisar. A 2 hs de Ciudad por Ruta 7, antes de Penitentes.",
    "Potrerillos": "dique hermoso a 1 hora de Ciudad, ideal para rafting, kayak y asado con vista. Por Ruta 7.",
    "Cacheuta": "termas y rafting en el Río Mendoza. Ideal para pasar el día.",
    "Uspallata": "pueblo de montaña a 1 h 30 de Ciudad, por Ruta 7. Ideal para dormir y salir a Penitentes y Puente del Inca.",
    "Maipú": "zona de bodegas y olivícolas, a 15 min de Ciudad. Ideal para tour de vinos y bici.",
    "Luján de Cuyo": "zona de bodegas premium, a 20 min de Ciudad. Ideal para vinos y gastronomía."
  };
  return datos[nombre] || "lugar hermoso de Mendoza.";
}

function responder(textoOriginal) {
  const t = limpiarTexto(textoOriginal);
  const lugarDetectado = detectarLugar(t);
  if (lugarDetectado) ultimoLugar = lugarDetectado;

  const quiereManejar = t.includes("manejando") || t.includes("manejar") || t.includes("en auto") || t.includes("en coche") || t.includes("como llego") || t.includes("como llegar") || t.includes("llegar");
  const quiereAlquilar = t.includes("alquilar") || t.includes("alquiler") || t.includes("hospedaje") || t.includes("dormir") || t.includes("quedarme") || t.includes("donde dormir");
  const quiereDisponibilidad = t.includes("disponibilidad") || t.includes("disponible") || t.includes("hay lugar") || t.includes("precio") || t.includes("cuanto sale") || t.includes("cuanto cuesta");
  const preguntaDonde = t.includes("donde es") || t.includes("donde queda") || t.includes("donde esta") || t.includes("que es");
  const diceDondeEsta = t.includes("estoy en") || t.includes("soy de") || t.includes("vivo en") || t.includes("vengo de") || (t.startsWith("en ") && t.split(" ").length <= 4);

  if ((t === "si" || t === "si quiero" || t === "dale" || t === "dale si") && ultimoLugar) {
    agregar("¡Dale! Para <b>llegar a " + ultimoLugar + "</b>: desde Ciudad de Mendoza por Ruta 7, pasando Potrerillos y Uspallata. Son 2 hs aprox.<br><br>Para <b>alquilar cerca</b>: te conviene Uspallata o Potrerillos, tienen cabañas. Decime cuántas personas y fechas y te digo disponibilidad.", "ia");
    mostrarVoto();
    return;
  }

  // NUEVO DONDE IR
  if (t.includes("estoy en mendoza")) {
    agregar("¡Buenísimo, ya estás acá! ¿Estás en Ciudad o en Montaña? Tocá una:", "ia");
    agregar(`<div class="hojas"><span class="hoja" onclick="responderHoja('En Ciudad')">En Ciudad</span><span class="hoja" onclick="responderHoja('En Montaña')">En Montaña</span></div>`, "ia");
    mostrarVoto();
    return;
  }
  if (t.includes("estoy en otra provincia")) {
    agregar("¡Buenísimo! Decime en qué provincia estás, por ejemplo: Estoy en Jujuy, y te digo cómo llegar a Mendoza y a dónde ir. Podés venir en avión a Mendoza o en micro.", "ia");
    mostrarVoto();
    return;
  }
  if (t.includes("estoy en otro pais") || t.includes("estoy en otro país")) {
    agregar("¡Buenísimo, bienvenido/a desde afuera! Decime en qué país y ciudad estás, por ejemplo: Estoy en Pekín, China, y te digo cómo llegar a Mendoza: avión a Buenos Aires y después avión a Mendoza, o directo si hay vuelo. Y después te armo a dónde ir.", "ia");
    mostrarVoto();
    return;
  }

  if (diceDondeEsta && !lugarDetectado) {
    const lugar = sacarLugar(textoOriginal);
    agregar("¡Buenísimo, gracias por avisarme! Si estás en <b>" + lugar + "</b>, no hay problema, podés abrir la página desde ahí.<br><br>Primero tenés que llegar a Ciudad de Mendoza, en avión o micro. De ahí, para ir a Los Penitentes y Puente del Inca, agarrás Ruta 7 para el lado de Chile, pasando Potrerillos y Uspallata. Son 2 hs desde Ciudad.<br><br>¿Querés que te diga cómo ir manejando y dónde alquilar? Decime cuántas personas y cuándo viajan.", "ia");
    mostrarVoto();
    return;
  }

  if (preguntaDonde && lugarDetectado) {
    agregar("<b>" + lugarDetectado + "</b> es " + infoLugar(lugarDetectado) + "<br><br>¿Querés que te diga cómo llegar manejando y dónde alquilar cerca?", "ia");
    mostrarVoto();
    return;
  }
  if (preguntaDonde && !lugarDetectado) {
    const lugar = sacarLugar(textoOriginal);
    agregar("<b>" + lugar + "</b> queda fuera de Mendoza. Si venís a Mendoza, desde Ciudad agarrás Ruta 7 para la montaña. Decime a qué lugar de Mendoza querés ir y te digo cómo llegar.", "ia");
    mostrarVoto();
    return;
  }

  if (lugarDetectado && (quiereManejar || quiereAlquilar || quiereDisponibilidad)) {
    let resp = "¡Dale, te armo todo para <b>" + lugarDetectado + "</b>! 🏔️<br><br>";
    if (quiereManejar) resp += "<b>Cómo llegar manejando:</b> Ciudad de Mendoza → Potrerillos (1 h) → Uspallata (1 h 30) → " + lugarDetectado + " (2 hs). Todo por Ruta 7, asfaltada. Si es Puente del Inca, parás 20 min para fotos.<br><br>";
    if (quiereAlquilar) resp += "<b>Dónde alquilar:</b> te conviene dormir en Uspallata o Potrerillos, tienen cabañas y es más barato que arriba. En Penitentes mismo hay poco alojamiento.<br><br>";
    if (quiereDisponibilidad) resp += "<b>Disponibilidad:</b> depende de fechas y cuántas personas. En invierno se llena rápido.<br><br>";
    resp += "Decime cuántas personas son y cuándo viajan, y te digo qué hay disponible.";
    agregar(resp, "ia");
    mostrarVoto();
    return;
  }

  if (lugarDetectado) {
    agregar("🏔️ <b>" + lugarDetectado + "</b> es " + infoLugar(lugarDetectado) + "<br><br>¿Querés que te diga cómo llegar manejando o dónde alquilar cerca?", "ia");
    mostrarVoto();
    return;
  }

  if (t.includes("en ciudad")) {
    agregar("En Ciudad andá a: Peatonal Sarmiento, Parque San Martín, Cerro de la Gloria y Plaza Independencia. Todo cerca y se hace caminando.", "ia");
    mostrarVoto();
    return;
  }
  if (t.includes("en montana")) {
    agregar("En Montaña andá a: Potrerillos, Cacheuta, Los Penitentes y Puente del Inca, todo por Ruta 7. Es el paseo de alta montaña.", "ia");
    mostrarVoto();
    return;
  }
  if (t.includes("vino") || t.includes("bodega")) {
    agregar("Para vinos te recomiendo Maipú y Luján de Cuyo. Hay visitas guiadas y degustaciones.", "ia");
  } else if (t.includes("hospedaje") || t.includes("alquiler")) {
    agregar("Tenemos alquileres en Ciudad, Chacras y Maipú. Decime cuántas personas y fechas.", "ia");
  } else {
    agregar("Te entiendo. Tocá un circuito arriba 👆 o escribime qué querés: vinos, hospedaje, paisajes o donde ir. Si es Los Penitentes, escribilo así y te cuento todo.", "ia");
  }
  mostrarVoto();
}

enviar.addEventListener("click", () => {
  const texto = entrada.value.trim();
  if (!texto) return;
  agregar(texto, "yo");
  entrada.value = "";
  responder(texto);
});

entrada.addEventListener("keydown", (e) => {
  if (e.key === "Enter") enviar.click();
});

inicio();
