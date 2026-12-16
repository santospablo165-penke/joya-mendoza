const chat = document.getElementById("chat");
const entrada = document.getElementById("entrada");
const enviar = document.getElementById("enviar");

function agregar(texto, quien) {
  const div = document.createElement("div");
  div.className = "msg " + quien;
  div.innerHTML = texto;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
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
}

function mostrarVoto() {
  const div = document.createElement("div");
  div.className = "voto";
  div.innerHTML = `👍 <b onclick="this.parentElement.innerHTML='¡Gracias! ❤️'">Me sirvió</b> &nbsp; 👎 <b onclick="this.parentElement.innerHTML='Gracias por avisar, lo mejoramos 🙏'">No me sirvió</b>`;
  chat.appendChild(div);
}

function inicio() {
  chat.innerHTML = "";
  agregar("Buenas y santas persona bella, bienvenido/a a Joya, la página que te brinda toda la info de Mendoza!!!", "ia");
  agregar("¿Qué querés conocer hoy? Tocá un circuito 👇", "ia");
  mostrarCirculos();
  mostrarVoto();
}

function elegir(opcion) {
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
    agregar("Si estás en Ciudad: Peatonal, Parque San Martín y Cerro de la Gloria. Si estás en montaña: Potrerillos, Los Penitentes y Puente del Inca por Ruta 7.", "ia");
  }
  mostrarVoto();
}

function responderHoja(lugar) {
  agregar(lugar, "yo");
  responder(lugar);
}

function responder(texto) {
  const t = texto.toLowerCase();

  // CORRECCIÓN PENITENTES - va en Paisajes / Montaña, no en Vinos
  if (t.includes("penitente")) {
    agregar("🏔️ <b>Los Penitentes</b> es un centro de esquí y montaña en Las Heras, sobre Ruta 7, camino a Chile, cerca de Puente del Inca.<br><br>En invierno tiene nieve y esquí, en verano tiene trekking y paisajes de alta montaña. Queda a unas 2 hs de Ciudad de Mendoza.<br><br>¿Querés que te diga cómo llegar o dónde hospedarte cerca?", "ia");
    mostrarVoto();
    return;
  }
  if (t.includes("potrerillos")) {
    agregar("Potrerillos es un dique hermoso a 1 hora de Ciudad, ideal para rafting, kayak y asado con vista. Por Ruta 7.", "ia");
  } else if (t.includes("cacheuta")) {
    agregar("Cacheuta tiene termas y rafting en el Río Mendoza. Ideal para pasar el día.", "ia");
  } else if (t.includes("puente del inca")) {
    agregar("Puente del Inca es un puente natural de color ocre sobre el Río Cuevas, en alta montaña. Se ve desde la ruta, no se puede pisar.", "ia");
  } else if (t.includes("vino") || t.includes("bodega")) {
    agregar("Para vinos te recomiendo Maipú y Luján de Cuyo. Hay visitas guiadas y degustaciones.", "ia");
  } else if (t.includes("hospedaje") || t.includes("alquiler") || t.includes("dormir")) {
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
