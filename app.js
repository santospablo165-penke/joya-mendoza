// V101 - TODOS LOS 18 DEPARTAMENTOS
let chat = document.getElementById("chat");
let input = document.getElementById("texto");
function agregar(t, c) {
  let d = document.createElement("div");
  d.className = "msg " + c; d.innerHTML = t;
  chat.appendChild(d); chat.scrollTop = chat.scrollHeight;
}
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    let s = input.selectionStart; let e2 = input.selectionEnd;
    input.value = input.value.substring(0, s) + "\n" + input.value.substring(e2);
    input.selectionStart = input.selectionEnd = s + 1;
    input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 120) + "px";
  }
});
document.getElementById("btnEnviar").addEventListener("click", enviar);
function enviar() {
  let t = input.value.trim(); if (!t) return;
  agregar(t.replace(/\n/g, "<br>"), "yo");
  input.value = ""; input.style.height = "46px"; input.focus();
  setTimeout(() => responder(t), 300);
}
function tiene(m, ...p) { return p.some(x => m.includes(x)); }
const LUGARES = {
  "capital": "Centro, Plaza Independencia, peatonal.",
  "godoy cruz": "Bodegas urbanas, Palmares.",
  "guaymallen": "Bodegas, ferias, cerca del centro.",
  "las heras": "El Challao, Villavicencio, Uspallata.",
  "el challao": "Zona residencial, verde.",
  "villavicencio": "Reserva natural, hotel historico.",
  "uspallata": "Valle de Uspallata, a 100 km, montana, cabanas, trekking.",
  "puente del inca": "Monumento natural, puente de roca.",
  "aconcagua": "La montana mas alta de America, 6962m.",
  "penitentes": "Centro de esqui Los Penitentes, nieve.",
  "las cuevas": "Limite con Chile, Cristo Redentor.",
  "lujan de cuyo": "Tierra del Malbec, bodegas top.",
  "lujan": "Tierra del Malbec, bodegas top.",
  "chacras de coria": "Plaza, restaurantes, bodegas.",
  "vistalba": "Vinedos, bodegas boutique.",
  "agrelo": "Bodegas famosas, Catena Zapata.",
  "perdriel": "Bodegas, olivares.",
  "cacheuta": "Termas de Cacheuta, rio, montana.",
  "potrerillos": "Dique Potrerillos, a 70 km, cabanas, kayak.",
  "las compuertas": "Rio Mendoza, verde, casas de campo.",
  "el carrizal": "Dique El Carrizal, pesca, camping.",
  "maipu": "Bodegas, olivares, museos del vino.",
  "russell": "Bodegas historicas.",
  "lunlunta": "Bodegas, rio Mendoza.",
  "coquimbito": "Bodegas, centro de Maipu.",
  "lavalle": "Desierto, campo, tranquilidad.",
  "costa de araujo": "Zona rural, campo.",
  "san martin": "Ciudad del Este, bodegas, historia.",
  "palmira": "Ciudad, bodegas.",
  "junin": "Bodegas, olivares, zona este.",
  "rivadavia": "Bodegas, rio Tunuyan, ciudad del Este.",
  "santa rosa": "Campo, zona este, tranquilidad.",
  "la dormida": "Zona rural este.",
  "la paz": "Limite con San Luis, campo.",
  "tunuyan": "Centro del Valle de Uco, Manzano Historico.",
  "vista flores": "Vinedos, bodegas, montana.",
  "tupungato": "Volcan Tupungato, vinedos a 1200m.",
  "gualtallary": "Los vinedos mas altos y famosos del mundo.",
  "san carlos": "La Consulta, Eugenio Bustos, campo y vinedos.",
  "la consulta": "Pueblo historico, bodegas.",
  "eugenio bustos": "Pueblo, vinedos, tranquilidad.",
  "valle de uco": "Tupungato, Tunuyan, San Carlos. Vinedos de altura.",
  "san rafael": "Canon del Atuel, Valle Grande, Los Reyunos, aventura.",
  "valle grande": "Rio Atuel, rafting, cabanas, canon.",
  "canon del atuel": "Canon, rafting, paisaje increible.",
  "los reyunos": "Dique Los Reyunos, lago, pesca.",
  "el nihuil": "Dique El Nihuil, lago.",
  "general alvear": "Sur, campo, bodegas, tranquilidad.",
  "alvear": "Sur, campo, bodegas.",
  "malargue": "Las Lenas, Payunia, volcanes, aventura.",
  "las lenas": "Centro de esqui Las Lenas, nieve.",
  "payunia": "Reserva La Payunia, volcanes, guanacos."
};
function limpiarLugar(texto) {
  let s = texto.toLowerCase().replace("necesito","").replace("quiero","").replace("alquiler","").replace("alquilar","").replace("para","").replace("en el","").replace("en la","").replace("en","").replace("hotel","").replace("de","").replace("un","").replace("una","").replace("hola","").replace("por favor","").replace(".","").replace(",","").trim();
  return s.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}
function linksPara(lugar) {
  let q = encodeURIComponent(lugar + " Mendoza");
  return "<br><br>🏠 <a href='https://www.airbnb.com.ar/s/" + q + "/homes' target='_blank'>Airbnb " + lugar + "</a><br>🏠 <a href='https://www.booking.com/searchresults.es.html?ss=" + q + "' target='_blank'>Booking " + lugar + "</a><br>📍 <a href='https://maps.google.com/?q=" + q + "' target='_blank'>Mapa " + lugar + "</a>";
}
function responder(orig) {
  let m = orig.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (tiene(m, "blanco", "sauvignon", "chardonnay", "torront")) { agregar("Blancos: Sauvignon = fresco a limon. Chardonnay = cremoso. Torrontes = a flores.", "ia"); return; }
  if (tiene(m, "malbec")) { agregar("Malbec: rey de Mendoza. Ciruela, mora y chocolate.", "ia"); return; }
  if (tiene(m, "todas") && tiene(m, "localidad", "lugares", "departamento", "distrito")) {
    agregar("Los 18 departamentos son:<br><b>1</b> Capital<br><b>2</b> Godoy Cruz<br><b>3</b> Guaymallen<br><b>4</b> Las Heras<br><b>5</b> Lujan de Cuyo<br><b>6</b> Maipu<br><b>7</b> Lavalle<br><b>8</b> San Martin<br><b>9</b> Junin<br><b>10</b> Rivadavia<br><b>11</b> Santa Rosa<br><b>12</b> La Paz<br><b>13</b> Tunuyan<br><b>14</b> Tupungato<br><b>15</b> San Carlos<br><b>16</b> San Rafael<br><b>17</b> General Alvear<br><b>18</b> Malargue<br><br>Decime cualquiera y te doy alquiler.", "ia"); return;
  }
  for (let clave in LUGARES) {
    let claveNorm = clave.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (m.includes(claveNorm)) {
      let bonito = clave.charAt(0).toUpperCase() + clave.slice(1);
      if (m.includes("lujan de cuyo")) bonito = "Lujan de Cuyo";
      if (m.includes("san martin")) bonito = "San Martin";
      if (m.includes("valle de uco")) bonito = "Valle de Uco";
      if (m.includes("general alvear")) bonito = "General Alvear";
      agregar("<b>" + bonito + "</b> - Mendoza<br>" + LUGARES[clave] +
