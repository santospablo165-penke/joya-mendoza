// JOYA v19 - nuevo, renglones cortos
var chat = document.getElementById('chat');
var textoEl = document.getElementById('texto');
var paso = 0;
var datos = [];
var miLat = 0;
var miLon = 0;
var gps = false;
var ultimoTipo = '';
var ultimaZona = '';

// nombre, tipo, zona, lat, lon, dato
var L = [
['Potrerillos','dique','lujan',
-32.95,-69.18,
'Rio Mendoza. 55 km de Ciudad.'],
['El Carrizal','dique','rivadavia',
-33.30,-68.72,
'Rio Tunuyan. 65 km de Ciudad.'],
['Valle Grande','dique','san rafael',
-34.78,-68.48,
'Rio Atuel. 230 km de Ciudad.'],
['El Nihuil','dique','san rafael',
-35.00,-68.65,
'Rio Atuel. 270 km de Ciudad.'],
['Valle de Uco','dique','tunuyan',
-33.55,-69.05,
'Rio Tunuyan. 100 km de Ciudad.'],
['Cipolletti','dique','lujan',
-32.97,-68.98,
'Rio Mendoza. 20 km de Ciudad.'],
['Medrano','dique','junin',
-33.12,-68.72,
'Rio Tunuyan. 55 km de Ciudad.'],
['Los Reyunos','dique','san rafael',
-34.60,-68.65,
'Rio Diamante. 220 km de Ciudad.'],
['Lago Potrerillos','lago','lujan',
-32.95,-69.18,
'Lago del Dique Potrerillos.'],
['Lago El Carrizal','lago','junin',
-33.30,-68.72,
'Lago del Dique El Carrizal.'],
['Lago Valle Grande','lago','san rafael',
-34.78,-68.48,
'Verde esmeralda.'],
['Laguna del Diamante','lago','san carlos',
-34.15,-69.70,
'La mas hermosa.'],
['Arroyo Tunuyan','arroyo','junin',
-33.12,-68.72,
'Cruza Valle de Uco y Este.'],
['Arroyo Mendoza','arroyo','lujan',
-32.95,-69.18,
'Nace en Alta Montana.'],
['Arroyo Atuel','arroyo','san rafael',
-34.78,-68.48,
'Rafting.'],
['Camping El Carrizal','camping',
'rivadavia',-33.30,-68.72,
'Asado, pileta, pesca.'],
['Camping Potrerillos','camping',
'lujan',-32.95,-69.18,
'Al lado del dique.'],
['Camping Valle Grande','camping',
'san rafael',-34.78,-68.48,
'Rio Atuel.'],
['Camping Junin','camping',
'junin',-33.15,-68.75,
'Zona Este, tranqui.'],
['Bares Aristides','bar','ciudad',
-32.90,-68.85,
'La calle de los bares.'],
['Bares Sarmiento','bar','ciudad',
-32.89,-68.84,
'Peatonal.'],
['Bares Chacras','bar','lujan',
-33.02,-68.87,
'Vino y cerveza.'],
['Bares San Rafael','bar','san rafael',
-34.61,-68.33,
'Av. Yrigoyen.'],
['Bares Rivadavia','bar','rivadavia',
-33.18,-68.46,
'Centro, Av. San Martin.'],
['Boliches Ciudad','boliche','ciudad',
-32.90,-68.85,
'Aristides y Parque Central.'],
['Boliches Chacras','boliche','lujan',
-33.00,-68.89,
'Boliches grandes.'],
['Boliches San Rafael','boliche',
'san rafael',-34.61,-68.33,
'Av. Yrigoyen.'],
['Bodegas Lujan','bodega','lujan',
-33.02,-68.87,
'Catena, Chandon. Malbec.'],
['Bodegas Maipu','bodega','maipu',
-32.98,-68.78,
'Lopez, Trapiche. Bicis.'],
['Bodegas Valle de Uco','bodega',
'tunuyan',-33.55,-69.05,
'Salentein. Altura.'],
['Bodegas Rivadavia','bodega',
'rivadavia',-33.18,-68.46,
'Patero, vino dulce.']
];

function mostrar(t,q){
var d = document.createElement('div');
d.className = 'msg ' + q;
d.innerHTML = t;
chat.appendChild(d);
window.scrollTo(0,document.body.scrollHeight);
}

function limpiar(t){
var s = t.toLowerCase();
s = s.split('á').join('a');
s = s.split('é').join('e');
s = s.split('í').join('i');
s = s.split('ó').join('o');
s = s.split('ú').join('u');
s = s.split('ñ').join('n');
return s;
}

function km(a,b,c,d){
var R = 6371;
var x = (c-a)*3.14159/180;
var y = (d-b)*3.14159/180;
var s1 = Math.sin(x/2)*Math.sin(x/2);
var s2 = Math.cos(a*3.14159/180);
s2 = s2 * Math.cos(c*3.14159/180);
s2 = s2 * Math.sin(y/2)*Math.sin(y/2);
var e = s1 + s2;
var r = R*2*Math.atan2(
Math.sqrt(e),Math.sqrt(1-e));
return Math.round(r);
}

function link(lat,lon,nombre){
var u = 'https://www.google.com/maps/';
u = u + 'search/?api=1&query=';
u = u + lat + ',' + lon;
var h = '<br><a href="' + u;
h = h + '" target="_blank">';
h = h + '📍 Ver ubicación de ';
h = h + nombre + ' en Maps</a>';
return h;
}

function dist(lat,lon,nombre){
if(gps===false){
var t = '<br>Activá el GPS';
t = t + ' para saber a cuántos km';
t = t + ' estás de ' + nombre + '.';
return t;
}
var k = km(miLat,miLon,lat,lon);
var t2 = '<br>Estás a <b>' + k;
t2 = t2 + ' km</b> de ' + nombre + '.';
return t2;
}

function chips(){
var h = '<br><div class="chips">';
h = h + '<button class="chip"';
h = h + ' data-t="Activar GPS">';
h = h + 'Activar GPS</button>';
h = h + '<button class="chip"';
h = h + ' data-t="Diques">Diques</button>';
h = h + '<button class="chip"';
h = h + ' data-t="Lagos">Lagos</button>';
h = h + '<button class="chip"';
h = h + ' data-t="Bares">Bares</button>';
h = h + '<button class="chip"';
h = h + ' data-t="Boliches">';
h = h + 'Boliches</button>';
h = h + '<button class="chip"';
h = h + ' data-t="Campings">';
h = h + 'Campings</button>';
h = h + '<button class="chip"';
h = h + ' data-t="Hospedaje">';
h = h + 'Hospedaje</button>';
h = h + '</div>';
mostrar(h,'ia');
var b = document.querySelectorAll('.chip');
for(var i=0;i<b.length;i++){
b[i].addEventListener('click',function(){
var t = this.getAttribute('data-t');
if(t==='Activar GPS'){
gpsOn();
return;
}
textoEl.value = t;
enviar();
});
}
}

function gpsOn(){
if(!navigator.geolocation){
mostrar('No puedo usar GPS acá.','ia');
return;
}
mostrar('Activando GPS...','ia');
navigator.geolocation.getCurrentPosition(
function(p){
miLat = p.coords.latitude;
miLon = p.coords.longitude;
gps = true;
mostrar('Listo, GPS activo.','ia');
},
function(){
mostrar('Activa el GPS del celu.','ia');
});
}

function tipoDe(m){
if(m.indexOf('dique')!==-1) return 'dique';
if(m.indexOf('dam')!==-1) return 'dique';
if(m.indexOf('barragem')!==-1) return 'dique';
if(m.indexOf('barrage')!==-1) return 'dique';
if(m.indexOf('diga')!==-1) return 'dique';
if(m.indexOf('lago')!==-1) return 'lago';
if(m.indexOf('laguna')!==-1) return 'lago';
if(m.indexOf('lake')!==-1) return 'lago';
if(m.indexOf('lac')!==-1) return 'lago';
if(m.indexOf('arroyo')!==-1) return 'arroyo';
if(m.indexOf('river')!==-1) return 'arroyo';
if(m.indexOf('camping')!==-1) return 'camping';
if(m.indexOf('acampar')!==-1) return 'camping';
if(m.indexOf('boliche')!==-1) return 'boliche';
if(m.indexOf('bailar')!==-1) return 'boliche';
if(m.indexOf('fiesta')!==-1) return 'boliche';
if(m.indexOf('nightclub')!==-1) return 'boliche';
if(m.indexOf('balada')!==-1) return 'boliche';
if(m.indexOf('discoteca')!==-1) return 'boliche';
if(m.indexOf('bodega')!==-1) return 'bodega';
if(m.indexOf('vino')!==-1) return 'bodega';
if(m.indexOf('bar')!==-1) return 'bar';
return '';
}

function zonaDe(m){
if(m.indexOf('ciudad')!==-1) return 'ciudad';
if(m.indexOf('centro')!==-1) return 'ciudad';
if(m.indexOf('lujan')!==-1) return 'lujan';
if(m.indexOf('rivadavia')!==-1) return 'rivadavia';
if(m.indexOf('san rafael')!==-1) return 'san rafael';
if(m.indexOf('tunuyan')!==-1) return 'tunuyan';
if(m.indexOf('junin')!==-1) return 'junin';
if(m.indexOf('maipu')!==-1) return 'maipu';
if(m.indexOf('san carlos')!==-1) return 'san carlos';
if(m.indexOf('guaymallen')!==-1) return 'guaymallen';
if(m.indexOf('godoy cruz')!==-1) return 'godoy cruz';
if(m.indexOf('mendoza')!==-1) return 'ciudad';
return '';
}

function idiomaDe(m){
if(m.indexOf('dam')!==-1) return 'en';
if(m.indexOf('where')!==-1) return 'en';
if(m.indexOf('barragem')!==-1) return 'pt';
if(m.indexOf('onde')!==-1) return 'pt';
if(m.indexOf('barrage')!==-1) return 'fr';
if(m.indexOf('diga')!==-1) return 'it';
if(m.indexOf('dove')!==-1) return 'it';
return 'es';
}

function sinLugar(tipo,idioma){
var t = '';
if(idioma==='en'){
t = 'In these central areas there';
t = t + ' are many ways to enjoy';
t = t + ' the outdoors, but there';
t = t + ' are no ' + tipo;
t = t + ' here, it is urban.';
t = t + ' Try another district.';
return t;
}
if(idioma==='pt'){
t = 'Nestas zonas centrais há';
t = t + ' muitas formas de aproveitar';
t = t + ' ao ar livre, mas não há ';
t = t + tipo + ' aqui, é zona urbana.';
t = t + ' Tente outro distrito.';
return t;
}
if(idioma==='fr'){
t = 'Dans ces zones centrales,';
t = t + ' il y a beaucoup de façons';
t = t + ' de profiter du plein air,';
t = t + ' mais il n y a pas de ';
t = t + tipo + ' ici, zone urbaine.';
t = t + ' Essayons un autre lieu.';
return t;
}
if(idioma==='it'){
t = 'In queste zone centrali';
t = t + ' ci sono molti modi per';
t = t + ' godersi l aria aperta,';
t = t + ' ma non ci sono ' + tipo;
t = t + ' qui, è zona urbana.';
t = t + ' Proviamo altro luogo.';
return t;
}
t = 'En estas zonas céntricas';
t = t + ' hay muchas formas de';
t = t + ' disfrutar al aire libre,';
t = t + ' pero lamentablemente';
t = t + ' no hay ' + tipo;
t = t + ' ya que es una zona urbana.';
t = t + ' Probemos con otro';
t = t + ' distrito o lugar.';
return t;
}

function buscar(tipo,zona){
var r = '';
for(var i=0;i<L.length;i++){
var x = L[i];
if(tipo!=='' && x[1]!==tipo) continue;
if(zona!=='' && x[2]!==zona) continue;
r = r + '<b>' + x[0] + '</b><br>';
r = r + x[5];
r = r + dist(x[3],x[4],x[0]);
r = r + link(x[3],x[4],x[0]);
r = r + '<br><br>';
}
return r;
}

function ubicacion(m){
var t2 = tipoDe(m);
if(t2!=='') ultimoTipo = t2;
var z2 = zonaDe(m);
if(z2!=='') ultimaZona = z2;
var r2 = buscar(ultimoTipo,ultimaZona);
if(r2!==''){
mostrar('Acá va, con link:','ia');
mostrar(r2,'ia');
return;
}
mostrar('Decime de qué querés','ia');
mostrar('la ubicación.','ia');
}

function responder(m){
if(m.indexOf('gps')!==-1){
gpsOn();
return;
}
if(m.indexOf('topa')!==-1){
mostrar('Si topa, es la T.','ia');
mostrar('Doblá a la izquierda','ia');
mostrar('o a la derecha.','ia');
return;
}
if(m.indexOf('ubicacion')!==-1){
ubicacion(m);
return;
}
if(m.indexOf('link')!==-1){
ubicacion(m);
return;
}
if(m.indexOf('mapa')!==-1){
ubicacion(m);
return;
}
if(m.indexOf('donde queda')!==-1){
ubicacion(m);
return;
}
var t = tipoDe(m);
var z = zonaDe(m);
if(t!=='') ultimoTipo = t;
if(z!=='') ultimaZona = z;
if(t!=='' || z!==''){
var r = buscar(ultimoTipo,ultimaZona);
if(r!==''){
mostrar(r,'ia');
return;
}
var id = idiomaDe(m);
var s = sinLugar(ultimoTipo,id);
mostrar(s,'ia');
return;
}
if(m.indexOf('cerca')!==-1){
if(gps===false){
mostrar('Activá el GPS.','ia');
return;
}
mostrar('Con GPS activo, preguntame.','ia');
return;
}
if(m.indexOf('sorprendeme')!==-1){
mostrar('Te sorprendo: Vino en Luján.','ia');
mostrar('Montaña en Potrerillos.','ia');
return;
}
if(m.indexOf('hospedaje')!==-1){
paso = 1;
mostrar('Paso 1 de 4.','ia');
mostrar('¿Dónde querés alquilar?','ia');
return;
}
if(paso===1){
datos[0] = m;
paso = 2;
mostrar('Paso 2 de 4.','ia');
mostrar('¿Para cuándo?','ia');
return;
}
if(paso===2){
datos[1] = m;
paso = 3;
mostrar('Paso 3 de 4.','ia');
mostrar('¿Cuántas personas?','ia');
return;
}
if(paso===3){
datos[2] = m;
paso = 4;
mostrar('Paso 4 de 4.','ia');
mostrar('¿Presupuesto?','ia');
return;
}
if(paso===4){
paso = 0;
mostrar('Listo.','ia');
mostrar('Lugar: ' + datos[0],'ia');
return;
}
if(m.indexOf('hola')!==-1){
mostrar('Hablame y te recomiendo.','ia');
chips();
return;
}
if(m.indexOf('buenas')!==-1){
mostrar('Hablame y te recomiendo.','ia');
chips();
return;
}
mostrar('Podés preguntarme: Dique,','ia');
mostrar('Lago, Arroyo, Camping,','ia');
mostrar('Bar, Boliche, Bodega.','ia');
chips();
}

function enviar(){
var t = textoEl.value.trim();
if(t==='') return;
mostrar(t,'yo');
textoEl.value = '';
responder(limpiar(t));
}

document.getElementById('btn').addEventListener(
'click',enviar);
textoEl.addEventListener('keydown',
function(e){
if(e.key==='Enter') enviar();
});

var saludo = 'Buenas y santas';
saludo = saludo + ' persona bella. ';
saludo = saludo + 'Hablame y te recomiendo';
saludo = saludo + ' la inmensidad de Mendoza. ';
saludo = saludo + 'No hace falta que sepas';
saludo = saludo + ' donde ir, yo te descubro';
saludo = saludo + ' el lugar. Que te gusta?';
mostrar(saludo,'ia');
mostrar(saludo,'ia');
chips();
