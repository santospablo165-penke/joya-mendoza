const chat = document.getElementById("chat");
const entrada = document.getElementById("entrada");
const enviar = document.getElementById("enviar");
let ultimoTema = "";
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
    // CORRECCIÓN 2: si ya lo mostró, no repite lo mismo
    if (yaMostroDondeIr) {
      agregar("Ya te mostré Donde ir arriba 👆. Tocá una opción: ¿En Ciudad o En Montaña?", "ia");
      agregar(`<div class="hojas"><span class="hoja" onclick="responderHoja('En Ciudad')">En Ciudad</span><span class="hoja" onclick="responderHoja('En Montaña')">En Montaña</span></div>`, "ia");
    } else {
      yaMostroDondeIr = true;
      agregar("¿Dónde estás? Tocá una y te digo a dónde ir:", "ia");
      agregar(`<div class="hojas"><span class="hoja" onclick="responderHoja('En Ciudad')">En Ciudad</span><span class="hoja" onclick="responderHoja('En Montaña')">En Montaña</span></div>`, "ia");
    }
  }
  mostrarVoto();
}

function responderHoja(lugar) {
  agregar(lugar, "yo");
  responder(lugar);
}

function responder(texto) {
  const t = texto.toLowerCase().trim();

  if ((t === "si" || t === "sí" || t === "si quiero" || t === "dale") && ultimoTema === "penitentes") {
    agregar("¡Dale! Para <b>llegar a Los Penitentes</b>: desde Ciudad de Mendoza agarrás Ruta 7 para el lado de Chile, pasás Potrerillos, Uspallata y Puente del Inca. Son unas 2 hs en auto, 165 km aprox.<br><br>Para <b>alquilar cerca</b>: lo mejor es quedarte en Uspallata o en Potrerillos, que tienen cabañas y hospedaje, y de ahí subís a Penitentes en el día. En Penitentes mismo hay pocos alojamientos y en invierno se llena.<br><br>¿Querés que te pase opciones de hospedaje en Uspallata?", "ia");
    mostrarVoto();
    return;
  }

  if (t.includes("estoy en")) {
    agregar("¡Buenísimo! Si estás en " + texto + ", desde ahí tenés que llegar primero a Ciudad de Mendoza. De ahí, para ir a Los Penitentes, agarrás Ruta 7 para el lado de Chile, pasando Potrerillos y Uspallata. Son 2 hs desde Ciudad.<br><br>¿Querés que te diga cómo llegar y dónde alquilar en Penitentes?", "ia");
    mostrarVoto();
    return;
  }

  if (t.includes("en ciudad")) {
    agregar("En Ciudad andá a: Peatonal Sarmiento, Parque San Martín, Cerro de la Gloria y Plaza Independencia. Todo cerca y se hace caminando.", "ia");
    mostrarVoto();
    return;
  }

  if (t.includes("en montaña")) {
    agregar("En Montaña andá a: Potrerillos, Cacheuta, Los Penitentes y Puente del Inca, todo por Ruta 7. Es el paseo de alta montaña.", "ia");
    mostrarVoto();
    return;
  }

  if (t.includes("penitente")) {
    ultimoTema = "penitentes";
    if (t.includes("llegar") && t.includes("alquilar")) {
      agregar("¡Dale, te digo las dos! 🏔️<br><br><b>Cómo llegar a Los Penitentes:</b> desde Ciudad de Mendoza por Ruta 7, pasando Potrerillos y Uspallata, hasta Puente del Inca. Son 2 hs, 165 km.<br><br><b>Dónde alquilar:</b> te conviene Uspallata o Potrerillos, tienen cabañas y es más barato que arriba. De ahí subís en el día a Penitentes.<br><br>¿Cuántas personas son y cuándo viajan?", "ia");
    } else if (t.includes("llegar") || t.includes("como voy") || t.includes("cómo voy")) {
      agregar("Para llegar a Los Penitentes: desde Ciudad de Mendoza por Ruta 7 hacia Chile, pasando Potrerillos, Uspallata y Puente del Inca. Son 2 hs en auto. También salen excursiones desde Ciudad.", "ia");
    } else if (t.includes("alquilar") || t.includes("hospedaje") || t.includes("dormir") || t.includes("quedarme")) {
      agregar("Para alquilar en Penitentes te conviene Uspallata o Potrerillos, que tienen cabañas. En Penitentes mismo hay poco alojamiento. Decime cuántas personas y fechas y te ayudo.", "ia");
    } else {
      agregar("🏔️ <b>Los Penitentes</b> es un centro de esquí y montaña en Las Heras, sobre Ruta 7, camino a Chile, cerca de Puente del Inca.<br><br>En invierno tiene nieve y esquí, en verano tiene trekking y paisajes de alta montaña. Queda a unas 2 hs de Ciudad de Mendoza.<br><br>¿Querés que te diga cómo llegar o dónde hospedarte cerca?", "ia");
    }
    mostrarVoto();
    return;
  }

  if (t.includes("potrerillos")) {
    ultimoTema = "potrerillos";
    agregar("Potrerillos es un dique hermoso a 1 hora de Ciudad, ideal para rafting, kayak y asado con vista. Por Ruta 7.", "ia");
  } else if (t.includes("cacheuta")) {
    agregar("Cacheuta tiene termas y rafting en el Río Mendoza. Ideal para pasar el día.", "ia");
  } else if (t.includes("puente del inca")) {
    agregar("Puente del Inca es un puente natural de color ocre sobre el Río Cuevas, en alta montaña. Se ve desde la ruta, no se puede pisar.", "ia");
  } else if (t.includes("vino") || t.includes("bodega")) {
    ultimoTema = "vinos";
    agregar("Para vinos te recomiendo Maipú y Luján de Cuyo. Hay visitas guiadas y degustaciones.", "ia");
  } else if (t.includes("hospedaje") || t.includes("alquiler")) {
    ultimoTema = "hospedaje";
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
