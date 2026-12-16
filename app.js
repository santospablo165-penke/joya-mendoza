// JOYA - Mendoza - v12 desde 0, mas rapido
var chat = document.getElementById('chat');
var textoEl = document.getElementById('texto');
var paso = 0;
var datos = [];
var miLat = 0;
var miLon = 0;
var gps = false;

// LISTA DE LUGARES - Todo Mendoza
// nombre, tipo, zona, lat, lon, info
var LUGARES = [
['Dique Potrerillos', 'dique', 'lujan', -32.95, -69.18, 'Rio Mendoza. 55 km de Ciudad. 1350 msnm.'],
['Dique El Carrizal', 'dique', 'rivadavia', -33.30, -68.72, 'Rio Tunuyan. 65 km de Ciudad. 25 km de Rivadavia. Pesca y camping.'],
['Dique Valle Grande', 'dique', 'san rafael', -34.78, -68.48, 'Rio Atuel. 230 km de Ciudad. 35 km de San Rafael.'],
['Dique El Nihuil', 'dique', 'san rafael', -35.00, -68.65, 'Rio Atuel. 270 km de Ciudad. 75 km de San Rafael.'],
['Dique Valle de Uco', 'dique', 'tunuyan', -33.55, -69.05, 'Rio Tunuyan. 100 km de Ciudad. 15 km de Tunuyan.'],
['Dique Cipolletti', 'dique', 'lujan', -32.97, -68.98, 'Rio Mendoza. 20 km de Ciudad.'],
['Dique Medrano', 'dique', 'junin', -33.12, -68.72, 'Rio Tunuyan. 55 km de Ciudad. 15 km de Junin.'],
['Dique Los Reyunos', 'dique', 'san rafael', -34.60, -68.65, 'Rio Diamante. 220 km de Ciudad.'],
['Camping El Carrizal', 'camping', 'rivadavia', -33.30, -68.72, 'Pesca, asado, pileta. Ideal familias.'],
['Camping Potrerillos', 'camping', 'lujan', -32.95, -69.18, 'Al lado del dique. Montana y rio.'],
['Camping Valle Grande', 'camping', 'san rafael', -34.78, -68.48, 'Rio Atuel. Rafting cerca.'],
['Camping Manzano Historico', 'camping', 'tunuyan', -33.60, -69.10, 'Valle de Uco. Manzanos y rio.'],
['Bares Aristides', 'bar', 'ciudad', -32.90, -68.85, 'La calle de los bares en Ciudad.'],
['Bares Paseo Sarmiento', 'bar', 'ciudad', -32.89, -68.84, 'Peatonal, cafes y bares.'],
['Bares Chacras de Coria', 'bar', 'lujan', -33.02, -68.87, 'Bares de vino y cerveza.'],
['Bares San Rafael', 'bar', 'san rafael', -34.61, -68.33, 'Av. Yrigoyen, centro.'],
['Bares Rivadavia', 'bar', 'rivadavia', -33.18, -68.46, 'Centro, Av. San Martin. Tranqui, ideal Patero.'],
['Boliches Ciudad', 'boliche', 'ciudad', -32.90, -68.85, 'Aristides y Parque Central.'],
['Boliches Chacras Park', 'boliche', 'lujan', -33.00, -68.89, 'Boliches grandes en Lujan.'],
['Boliches San Rafael', 'boliche', 'san rafael', -34.61, -68.33, 'Av. Yrigoyen.'],
['Boliches Rivadavia', 'boliche', 'rivadavia', -33.18, -68.46, 'Zona Este, centro y Junin.'],
['Bodegas Lujan', 'bodega', 'lujan', -33.02, -68.87, 'Catena, Chandon. Tierra del Malbec.'],
['Bodegas Maipu', 'bodega', 'maipu', -32.98, -68.78, 'Lopez, Trapiche. Ideal bicis.'],
['Bodegas Valle de Uco', 'bodega', 'tunuyan', -33.55, -69.05, 'Salentein, Andina. Vino de altura.'],
['Bodegas Rivadavia', 'bodega', 'rivadavia', -33.18, -68.46, 'Patero, vino dulce, familiar.']
];

function mostrar(t, quien) {
var d = document.createElement('div');
d.className = 'msg ' + quien;
d.innerHTML = t;
chat.appendChild(d);
window.scrollTo(0, document.body.scrollHeight);
}

function limpiar(t) {
var s = t.toLowerCase();
s = s.split('á').join('a');
s = s.split('é').join('e');
s = s.split('í').join('i');
s = s.split('ó').join('o');
s = s.split('ú').join('u');
s = s.split('ñ').join('n');
return s;
}

function km(lat1, lon1, lat2, lon2) {
var R = 6371;
var dLa = (lat2 - lat1) * 3.14159 / 180;
var dLo = (lon2 - lon1) * 3.14159 / 180;
var a = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(lat1 * 3.14159 / 180) * Math.cos(lat2 * 3.14159 / 180) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function distTxt(lat, lon, nombre) {
if (gps === false) return '<br>Activa el GPS para saber a cuantos km estas de ' + nombre + '.';
return '<br>Vos estas a <b>' + km(miLat, miLon, lat, lon) + ' km</b> de ' + nombre + '.';
}

function buscar(tipo, zona) {
var r = '';
for (var i = 0; i < LUGARES.length; i++) {
var L = LUGARES[i];
if (tipo !== '' && L[1] !== tipo) continue;
if (zona !== '' && L[2] !== zona) continue;
r += '<b>' + L[0] + '</b><br>' + L[5] + distTxt(L[3], L[4], L[0]) + '<br><br>';
}
return r;
}

function chips() {
var h = '<br><div class="chips">';
h += '<button class="chip" data-t="Activar GPS">Activar GPS</button>';
h += '<button class="chip" data-t="Diques">Diques</button>';
h += '<button class="chip" data-t="Bares">Bares</button>';
h += '<button class="chip" data-t="Boliches">Boliches</button>';
h += '<button class="chip" data-t="Campings">Campings</button>';
h += '<button class="chip" data-t="Bodegas">Bodegas</button>';
h += '</div>';
mostrar(h, 'ia');
var b = document.querySelectorAll('.chip');
for (var i = 0; i < b.length; i++) {
b[i].addEventListener('click', function() {
var t = this.getAttribute('data-t');
if (t === 'Activar GPS') { activarGPS(); return; }
textoEl.value = t;
enviar();
});
}
}

function activarGPS() {
if (!navigator.geolocation) { mostrar('Tu celu no deja usar GPS.', 'ia'); return; }
mostrar('Activando GPS...', 'ia');
navigator.geolocation.getCurrentPosition(function(p) {
miLat = p.coords.latitude;
miLon = p.coords.longitude;
gps = true;
mostrar('Listo, GPS activo. Ahora preguntame: bar, boliche, camping, dique, bodega, y te digo a cuantos km estas vos.', 'ia');
}, function() {
mostrar('No pude activar el GPS. Activa el GPS del celu y dale permiso.', 'ia');
});
}

function zonaDe(m) {
if (m.indexOf('ciudad') !== -1 || m.indexOf('centro') !== -1) return 'ciudad';
if (m.indexOf('lujan') !== -1) return 'lujan';
if (m.indexOf('rivadavia') !== -1) return 'rivadavia';
if (m.indexOf('san rafael') !== -1) return 'san rafael';
if (m.indexOf('tunuyan') !== -1) return 'tunuyan';
if (m.indexOf('junin') !== -1) return 'junin';
if (m.indexOf('maipu') !== -1) return 'maipu';
if (m.indexOf('mendoza') !== -1) return 'ciudad';
return '';
}

function responder(m) {
if (m.indexOf('gps') !== -1) { activarGPS(); return; }
if (m.indexOf('topa') !== -1) { mostrar('Si topa, es la T. Dobla a la izquierda o a la derecha.', 'ia'); return; }

var tipo = '';
if (m.indexOf('dique') !== -1) tipo = 'dique';
if (m.indexOf('camping') !== -1 || m.indexOf('acampar') !== -1) tipo = 'camping';
if (m.indexOf('bar') !== -1) tipo = 'bar';
if (m.indexOf('boliche') !== -1 || m.indexOf('bailar') !== -1 || m.indexOf('fiesta') !== -1) tipo = 'boliche';
if (m.indexOf('bodega') !== -1 || m.indexOf('vino') !== -1) tipo = 'bodega';
if (m.indexOf('ubicacion') !== -1 || m.indexOf('distancia') !== -1 || m.indexOf('cuantos km') !== -1 || m.indexOf('donde queda') !== -1) {
var z1 = zonaDe(m);
var r1 = buscar(tipo, z1);
if (r1 !== '') { mostrar(r1, 'ia'); return; }
mostrar('Decime que buscas y donde: Dique en Rivadavia, Bar en Ciudad, Boliche en San Rafael, Camping en Potrerillos.', 'ia');
return;
}
if (tipo !== '') {
var z = zonaDe(m);
var r = buscar(tipo, z);
if (r !== '') { mostrar(r, 'ia'); return; }
mostrar('Decime donde: ' + tipo + ' en que zona? Ciudad, Lujan, Rivadavia, San Rafael, Tunuyan, Junin, Maipu.', 'ia');
return;
}
if (m.indexOf('cerca') !== -1) {
if (gps === false) { mostrar('Activa el GPS para decirte que hay cerca de vos.', 'ia'); return; }
mostrar('Con GPS activo, preguntame: bar, boliche, camping, dique, bodega, y te digo a cuantos km estas.', 'ia');
return;
}
if (m.indexOf('sorprendeme') !== -1) { mostrar('Te sorprendo: Vino en Lujan, Montana en Potrerillos, Nieve en Penitentes, Sur en San Rafael. Cual te tienta?', 'ia'); return; }
if (m.indexOf('hospedaje') !== -1) { paso = 1; mostrar('Dale. Paso 1 de 4. Donde queres alquilar?', 'ia'); return; }
if (paso === 1) { datos[0] = m; paso = 2; mostrar('Paso 2 de 4. Para cuando? Cuantos dias?', 'ia'); return; }
if (paso === 2) { datos[1] = m; paso = 3; mostrar('Paso 3 de 4. Cuantas personas?', 'ia'); return; }
if (paso === 3) { datos[2] = m; paso = 4; mostrar('Paso 4 de 4. Presupuesto? Poco o tengo plata', 'ia'); return; }
if (paso === 4) { paso = 0; mostrar('Listo. Lugar: ' + datos[0] + '. Fecha: ' + datos[1] + '. Personas: ' + datos[2] + '. Presupuesto: ' + m + '.', 'ia'); return; }
if (m.indexOf('hola') !== -1 || m.indexOf('buenas') !== -1) { mostrar('Hablame y te recomiendo la inmensidad de Mendoza. Que te gusta?', 'ia'); chips(); return; }
mostrar('Hablame y te recomiendo la inmensidad de Mendoza. Podes preguntarme: Dique, Bar, Boliche, Camping, Bodega.', 'ia');
chips();
}

function enviar() {
var t = textoEl.value.trim();
if (t === '') return;
mostrar(t, 'yo');
textoEl.value = '';
responder(limpiar(t));
}

document.getElementById('btn').addEventListener('click', enviar);
textoEl.addEventListener('keydown', function(e) { if (e.key === 'Enter') enviar(); });
mostrar('Buenas y santas persona bella. Hablame y te recomiendo la inmensidad de Mendoza. Si activas el GPS, te digo a cuantos km estas de cada lugar.', 'ia');
chips();
