// JOYA v13 - desde 0, con memoria y logica
var chat = document.getElementById('chat');
var textoEl = document.getElementById('texto');
var paso = 0, datos = [];
var miLat = 0, miLon = 0, gps = false;
var ultimoTipo = '', ultimaZona = '', ultimoLugar = '';

// TODOS LOS LUGARES EN UNA SOLA LISTA
// nombre, tipo, zona, lat, lon, dato corto
var L = [
['Dique Potrerillos','dique','lujan',-32.95,-69.18,'1350 msnm. Rio Mendoza.'],
['Dique El Carrizal','dique','rivadavia',-33.30,-68.72,'800 msnm. Rio Tunuyan. Pesca.'],
['Dique Valle Grande','dique','san rafael',-34.78,-68.48,'1000 msnm. Rio Atuel.'],
['Dique El Nihuil','dique','san rafael',-35.00,-68.65,'1250 msnm. Rio Atuel.'],
['Dique Valle de Uco','dique','tunuyan',-33.55,-69.05,'Rio Tunuyan.'],
['Dique Cipolletti','dique','lujan',-32.97,-68.98,'Rio Mendoza.'],
['Dique Medrano','dique','junin',-33.12,-68.72,'Rio Tunuyan.'],
['Dique Los Reyunos','dique','san rafael',-34.60,-68.65,'Rio Diamante.'],
['Lago Potrerillos','lago','lujan',-32.95,-69.18,'Lago del Dique Potrerillos.'],
['Lago El Carrizal','lago','junin',-33.30,-68.72,'Lago del Dique El Carrizal.'],
['Lago Valle Grande','lago','san rafael',-34.78,-68.48,'Verde esmeralda.'],
['Laguna del Diamante','lago','san carlos',-34.15,-69.70,'La mas hermosa.'],
['Laguna Llancanelo','lago','malargue',-35.55,-69.10,'Reserva natural.'],
['Arroyo Tunuyan','arroyo','junin',-33.12,-68.72,'Cruza Valle de Uco y Este.'],
['Arroyo Mendoza','arroyo','lujan',-32.95,-69.18,'Nace en Alta Montana.'],
['Arroyo Atuel','arroyo','san rafael',-34.78,-68.48,'Rafting.'],
['Arroyo Diamante','arroyo','san carlos',-34.15,-69.70,'Nace en Laguna del Diamante.'],
['Camping El Carrizal','camping','rivadavia',-33.30,-68.72,'Asado, pileta, pesca.'],
['Camping Potrerillos','camping','lujan',-32.95,-69.18,'Al lado del dique.'],
['Camping Valle Grande','camping','san rafael',-34.78,-68.48,'Rio Atuel.'],
['Camping Manzano Historico','camping','tunuyan',-33.60,-69.10,'Valle de Uco.'],
['Camping Junin','camping','junin',-33.15,-68.75,'Zona Este, tranqui.'],
['Bares Aristides','bar','ciudad',-32.90,-68.85,'La calle de los bares.'],
['Bares Paseo Sarmiento','bar','ciudad',-32.89,-68.84,'Peatonal.'],
['Bares Chacras','bar','lujan',-33.02,-68.87,'Vino y cerveza.'],
['Bares San Rafael','bar','san rafael',-34.61,-68.33,'Av. Yrigoyen.'],
['Bares Rivadavia','bar','rivadavia',-33.18,-68.46,'Centro, Av. San Martin.'],
['Boliches Ciudad','boliche','ciudad',-32.90,-68.85,'Aristides y Parque Central.'],
['Boliches Chacras Park','boliche','lujan',-33.00,-68.89,'Boliches grandes.'],
['Boliches San Rafael','boliche','san rafael',-34.61,-68.33,'Av. Yrigoyen.'],
['Bodegas Lujan','bodega','lujan',-33.02,-68.87,'Catena, Chandon. Malbec.'],
['Bodegas Maipu','bodega','maipu',-32.98,-68.78,'Lopez, Trapiche. Bicis.'],
['Bodegas Valle de Uco','bodega','tunuyan',-33.55,-69.05,'Salentein. Altura.'],
['Bodegas Rivadavia','bodega','rivadavia',-33.18,-68.46,'Patero, vino dulce.']
];

function mostrar(t,q){var d=document.createElement('div');d.className='msg '+q;d.innerHTML=t;chat.appendChild(d);window.scrollTo(0,document.body.scrollHeight);}
function limpiar(t){var s=t.toLowerCase();s=s.split('á').join('a');s=s.split('é').join('e');s=s.split('í').join('i');s=s.split('ó').join('o');s=s.split('ú').join('u');s=s.split('ñ').join('n');return s;}
function km(a,b,c,d){var R=6371;var x=(c-a)*3.14159/180;var y=(d-b)*3.14159/180;var e=Math.sin(x/2)*Math.sin(x/2)+Math.cos(a*3.14159/180)*Math.cos(c*3.14159/180)*Math.sin(y/2)*Math.sin(y/2);return Math.round(R*2*Math.atan2(Math.sqrt(e),Math.sqrt(1-e)));}
function link(lat,lon,nombre){return '<br><a href="https://www.google.com/maps/search/?api=1&query='+lat+','+lon+'" target="_blank">📍 Ver ubicación de '+nombre+' en Maps</a>';}
function dist(lat,lon,nombre){if(!gps) return '<br>Activá el GPS para saber a cuántos km estás.';return '<br>Estás a <b>'+km(miLat,miLon,lat,lon)+' km</b> de '+nombre+'.';}
function chips(){var h='<br><div class="chips">';h+='<button class="chip" data-t="Activar GPS">Activar GPS</button>';h+='<button class="chip" data-t="Diques">Diques</button>';h+='<button class="chip" data-t="Lagos">Lagos</button>';h+='<button class="chip" data-t="Bares">Bares</button>';h+='<button class="chip" data-t="Boliches">Boliches</button>';h+='<button class="chip" data-t="Campings">Campings</button>';h+='</div>';mostrar(h,'ia');var b=document.querySelectorAll('.chip');for(var i=0;i<b.length;i++){b[i].addEventListener('click',function(){var t=this.getAttribute('data-t');if(t==='Activar GPS'){gpsOn();return;}textoEl.value=t;enviar();});}}
function gpsOn(){if(!navigator.geolocation){mostrar('No puedo usar GPS acá.','ia');return;}mostrar('Activando GPS...','ia');navigator.geolocation.getCurrentPosition(function(p){miLat=p.coords.latitude;miLon=p.coords.longitude;gps=true;mostrar('Listo, GPS activo. Ahora preguntame cualquier cosa y te digo a cuántos km estás.','ia');},function(){mostrar('Activa el GPS del celu y dale permiso.','ia');});}
function tipoDe(m){if(m.indexOf('dique')!==-1)return 'dique';if(m.indexOf('lago')!==-1||m.indexOf('laguna')!==-1)return 'lago';if(m.indexOf('arroyo')!==-1)return 'arroyo';if(m.indexOf('camping')!==-1||m.indexOf('acampar')!==-1)return 'camping';if(m.indexOf('boliche')!==-1||m.indexOf('bailar')!==-1||m.indexOf('fiesta')!==-1)return 'boliche';if(m.indexOf('bodega')!==-1||m.indexOf('vino')!==-1)return 'bodega';if(m.indexOf('bar')!==-1)return 'bar';return '';}
function zonaDe(m){if(m.indexOf('ciudad')!==-1||m.indexOf('centro')!==-1)return 'ciudad';if(m.indexOf('lujan')!==-1)return 'lujan';if(m.indexOf('rivadavia')!==-1)return 'rivadavia';if(m.indexOf('san rafael')!==-1)return 'san rafael';if(m.indexOf('tunuyan')!==-1)return 'tunuyan';if(m.indexOf('junin')!==-1)return 'junin';if(m.indexOf('maipu')!==-1)return 'maipu';if(m.indexOf('san carlos')!==-1)return 'san carlos';if(m.indexOf('malargue')!==-1)return 'malargue';if(m.indexOf('mendoza')!==-1)return 'ciudad';return '';}
function buscar(tipo,zona){
var r='';
for(var i=0;i<L.length;i++){
var x=L[i];
if(tipo!==''&&x[1]!==tipo)continue;
if(zona!==''&&x[2]!==zona)continue;
r+='<b>'+x[0]+'</b><br>'+x[5]+dist(x[3],x[4],x[0])+link(x[3],x[4],x[0])+'<br><br>';
}
return r;
}
function responder(m){
if(m.indexOf('gps')!==-1){gpsOn();return;}
if(m.indexOf('topa')!==-1){mostrar('Si topa, es la T. Doblá a la izquierda o a la derecha.','ia');return;}
// Si pide ubicacion / link / mapa / distancia SIN decir lugar nuevo, usa lo ultimo que hablaron
if(m.indexOf('ubicacion')!==-1||m.indexOf('link')!==-1||m.indexOf('mapa')!==-1||m.indexOf('donde queda')!==-1||m.indexOf('cuantos km')!==-1||m.indexOf('pasas la ubicacion')!==-1||m.indexOf('darias la ubicacion')!==-1){
var t2=tipoDe(m);if(t2!=='')ultimoTipo=t2;
var z2=zonaDe(m);if(z2!=='')ultimaZona=z2;
var r2=buscar(ultimoTipo,ultimaZona);
if(r2!==''){mostrar('Acá va, con link y distancia:<br><br>'+r2,'ia');return;}
mostrar('Decime de qué querés la ubicación. Por ejemplo: Dique en Rivadavia, o Lagos en Junín.','ia');return;
}
var t=tipoDe(m);
var z=zonaDe(m);
if(t!=='')ultimoTipo=t;
if(z!=='')ultimaZona=z;
// Si nombra un lugar exacto, lo guarda
for(var i=0;i<L.length;i++){if(m.indexOf(limpiar(L[i][0]))!==-1){ultimoLugar=L[i][0];ultimoTipo=L[i][1];ultimaZona=L[i][2];}}
if(t!==''||z!==''){
var r=buscar(ultimoTipo,ultimaZona);
if(r!==''){mostrar(r,'ia');return;}
}
if(m.indexOf('cerca')!==-1){if(!gps){mostrar('Activá el GPS para decirte qué hay cerca de vos.','ia');return;}mostrar('Con GPS activo, preguntame: bar, boliche, camping, dique, y te digo a cuántos km estás.','ia');return;}
if(m.indexOf('sorprendeme')!==-1){mostrar('Te sorprendo: Vino en Luján, Montaña en Potrerillos, Nieve en Penitentes, Sur en San Rafael. ¿Cuál te tienta?','ia');return;}
if(m.indexOf('hospedaje')!==-1){paso=1;mostrar('Dale. Paso 1 de 4. ¿Dónde querés alquilar?','ia');return;}
if(paso===1){datos[0]=m;paso=2;mostrar('Paso 2 de 4. ¿Para cuándo?','ia');return;}
if(paso===2){datos[1]=m;paso=3;mostrar('Paso 3 de 4. ¿Cuántas personas?','ia');return;}
if(paso===3){datos[2]=m;paso=4;mostrar('Paso 4 de 4. ¿Presupuesto? Poco o tengo plata','ia');return;}
if(paso===4){paso=0;mostrar('Listo. Lugar: '+datos[0]+'. Fecha: '+datos[1]+'. Personas: '+datos[2]+'. Presupuesto: '+m+'.','ia');return;}
if(m.indexOf('hola')!==-1||m.indexOf('buenas')!==-1){mostrar('Hablame y te recomiendo la inmensidad de Mendoza. ¿Qué te gusta?','ia');chips();return;}
mostrar('Hablame y te recomiendo la inmensidad de Mendoza. Podés preguntarme: Dique, Lago, Arroyo, Camping, Bar, Boliche, Bodega.','ia');chips();
}
function enviar(){var t=textoEl.value.trim();if(t==='')return;mostrar(t,'yo');textoEl.value='';responder(limpiar(t));}
document.getElementById('btn').addEventListener('click',enviar);
textoEl.addEventListener('keydown',function(e){if(e.key==='Enter')enviar();});
mostrar('Buenas y santas persona bella. Hablame y te recomiendo la inmensidad de Mendoza. Si activás el GPS, te digo a cuántos km estás de cada lugar.','ia');
chips();
