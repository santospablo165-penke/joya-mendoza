// JOYA v16 FINAL - Todo Mendoza, con memoria, GPS, links y 5 idiomas
var chat = document.getElementById('chat');
var textoEl = document.getElementById('texto');
var paso = 0, datos = [];
var miLat = 0, miLon = 0, gps = false;
var ultimoTipo = '', ultimaZona = '';

// nombre, tipo, zona, lat, lon, dato corto
var L = [
['Dique Potrerillos','dique','lujan',-32.95,-69.18,'1350 msnm. Rio Mendoza. 55 km de Ciudad.'],
['Dique El Carrizal','dique','rivadavia',-33.30,-68.72,'800 msnm. Rio Tunuyan. 65 km de Ciudad. Pesca.'],
['Dique Valle Grande','dique','san rafael',-34.78,-68.48,'1000 msnm. Rio Atuel. 230 km de Ciudad.'],
['Dique El Nihuil','dique','san rafael',-35.00,-68.65,'1250 msnm. Rio Atuel. 270 km de Ciudad.'],
['Dique Valle de Uco','dique','tunuyan',-33.55,-69.05,'Rio Tunuyan. 100 km de Ciudad.'],
['Dique Cipolletti','dique','lujan',-32.97,-68.98,'Rio Mendoza. 20 km de Ciudad.'],
['Dique Medrano','dique','junin',-33.12,-68.72,'Rio Tunuyan. 55 km de Ciudad.'],
['Dique Los Reyunos','dique','san rafael',-34.60,-68.65,'Rio Diamante. 220 km de Ciudad.'],
['Dique Agua del Toro','dique','san rafael',-34.55,-69.05,'Rio Diamante. 300 km de Ciudad.'],
['Lago Potrerillos','lago','lujan',-32.95,-69.18,'Lago del Dique Potrerillos.'],
['Lago El Carrizal','lago','junin',-33.30,-68.72,'Lago del Dique El Carrizal.'],
['Lago Valle Grande','lago','san rafael',-34.78,-68.48,'Verde esmeralda.'],
['Laguna del Diamante','lago','san carlos',-34.15,-69.70,'La mas hermosa de Mendoza.'],
['Laguna Llancanelo','lago','malargue',-35.55,-69.10,'Reserva natural.'],
['Laguna Horcones','lago','las heras',-32.65,-69.95,'Al pie del Aconcagua.'],
['Arroyo Tunuyan','arroyo','junin',-33.12,-68.72,'Cruza Valle de Uco y Este.'],
['Arroyo Mendoza','arroyo','lujan',-32.95,-69.18,'Nace en Alta Montana.'],
['Arroyo Atuel','arroyo','san rafael',-34.78,-68.48,'Rafting.'],
['Arroyo Diamante','arroyo','san carlos',-34.15,-69.70,'Nace en Laguna del Diamante.'],
['Arroyo Cacheuta','arroyo','lujan',-33.02,-68.87,'Termas cerca.'],
['Arroyo Villavicencio','arroyo','las heras',-32.55,-68.95,'Reserva natural.'],
['Camping El Carrizal','camping','rivadavia',-33.30,-68.72,'Asado, pileta, pesca. Ideal familias.'],
['Camping Potrerillos','camping','lujan',-32.95,-69.18,'Al lado del dique. Montana y rio.'],
['Camping Valle Grande','camping','san rafael',-34.78,-68.48,'Rio Atuel. Rafting cerca.'],
['Camping Manzano Historico','camping','tunuyan',-33.60,-69.10,'Valle de Uco.'],
['Camping Junin','camping','junin',-33.15,-68.75,'Zona Este, tranqui.'],
['Camping Cacheuta','camping','lujan',-33.02,-68.87,'Termas cerca.'],
['Camping Villavicencio','camping','las heras',-32.55,-68.95,'Reserva y rio.'],
['Camping Tupungato','camping','tupungato',-33.35,-69.15,'Montana y rio.'],
['Bares Aristides','bar','ciudad',-32.90,-68.85,'La calle de los bares en Ciudad.'],
['Bares Paseo Sarmiento','bar','ciudad',-32.89,-68.84,'Peatonal, cafes y bares.'],
['Bares Chacras','bar','lujan',-33.02,-68.87,'Vino y cerveza artesanal.'],
['Bares San Rafael','bar','san rafael',-34.61,-68.33,'Av. Yrigoyen, centro.'],
['Bares Rivadavia','bar','rivadavia',-33.18,-68.46,'Centro, Av. San Martin. Tranqui.'],
['Bares Maipu','bar','maipu',-32.98,-68.78,'Centro, cervecerias.'],
['Boliches Ciudad','boliche','ciudad',-32.90,-68.85,'Aristides y Parque Central.'],
['Boliches Chacras Park','boliche','lujan',-33.00,-68.89,'Boliches grandes.'],
['Boliches San Rafael','boliche','san rafael',-34.61,-68.33,'Av. Yrigoyen.'],
['Boliches Rivadavia','boliche','rivadavia',-33.18,-68.46,'Zona Este.'],
['Bodegas Lujan','bodega','lujan',-33.02,-68.87,'Catena, Chandon. Tierra del Malbec.'],
['Bodegas Maipu','bodega','maipu',-32.98,-68.78,'Lopez, Trapiche. Ideal bicis.'],
['Bodegas Valle de Uco','bodega','tunuyan',-33.55,-69.05,'Salentein. Vino de altura.'],
['Bodegas Rivadavia','bodega','rivadavia',-33.18,-68.46,'Patero, vino dulce, familiar.'],
['Bodegas San Martin','bodega','san martin',-33.07,-68.47,'Zona Este, historicas.']
];

function mostrar(t,q){var d=document.createElement('div');d.className='msg '+q;d.innerHTML=t;chat.appendChild(d);window.scrollTo(0,document.body.scrollHeight);}
function limpiar(t){var s=t.toLowerCase();s=s.split('á').join('a');s=s.split('é').join('e');s=s.split('í').join('i');s=s.split('ó').join('o');s=s.split('ú').join('u');s=s.split('ñ').join('n');return s;}
function km(a,b,c,d){var R=6371;var x=(c-a)*3.14159/180;var y=(d-b)*3.14159/180;var e=Math.sin(x/2)*Math.sin(x/2)+Math.cos(a*3.14159/180)*Math.cos(c*3.14159/180)*Math.sin(y/2)*Math.sin(y/2);return Math.round(R*2*Math.atan2(Math.sqrt(e),Math.sqrt(1-e)));}
function link(lat,lon,nombre){return '<br><a href="https://www.google.com/maps/search/?api=1&query='+lat+','+lon+'" target="_blank">📍 Ver ubicación de '+nombre+' en Maps</a>';}
function dist(lat,lon,nombre){if(!gps) return '<br>Activá el GPS para saber a cuántos km estás de '+nombre+'.';return '<br>Estás a <b>'+km(miLat,miLon,lat,lon)+' km</b> de '+nombre+'.';}
function chips(){var h='<br><div class="chips">';h+='<button class="chip" data-t="Activar GPS">Activar GPS</button>';h+='<button class="chip" data-t="Diques">Diques</button>';h+='<button class="chip" data-t="Lagos">Lagos</button>';h+='<button class="chip" data-t="Arroyos">Arroyos</button>';h+='<button class="chip" data-t="Campings">Campings</button>';h+='<button class="chip" data-t="Bares">Bares</button>';h+='<button class="chip" data-t="Boliches">Boliches</button>';h+='<button class="chip" data-t="Bodegas">Bodegas</button>';h+='<button class="chip" data-t="Hospedaje">Hospedaje</button>';h+='</div>';mostrar(h,'ia');var b=document.querySelectorAll('.chip');for(var i=0;i<b.length;i++){b[i].addEventListener('click',function(){var t=this.getAttribute('data-t');if(t==='Activar GPS'){gpsOn();return;}textoEl.value=t;enviar();});}}
function gpsOn(){if(!navigator.geolocation){mostrar('No puedo usar GPS acá.','ia');return;}mostrar('Activando GPS...','ia');navigator.geolocation.getCurrentPosition(function(p){miLat=p.coords.latitude;miLon=p.coords.longitude;gps=true;mostrar('Listo, GPS activo. Ahora preguntame cualquier cosa y te digo a cuántos km estás vos.','ia');},function(){mostrar('Activa el GPS del celu y dale permiso al navegador.','ia');});}
function tipoDe(m){if(m.indexOf('dique')!==-1||m.indexOf('dam')!==-1||m.indexOf('barragem')!==-1||m.indexOf('barrage')!==-1||m.indexOf('diga')!==-1)return 'dique';if(m.indexOf('lago')!==-1||m.indexOf('laguna')!==-1||m.indexOf('lake')!==-1||m.indexOf('lac')!==-1)return 'lago';if(m.indexOf('arroyo')!==-1||m.indexOf('river')!==-1||m.indexOf('riacho')!==-1||m.indexOf('riviere')!==-1)return 'arroyo';if(m.indexOf('camping')!==-1||m.indexOf('acampar')!==-1||m.indexOf('acampamento')!==-1||m.indexOf('campeggio')!==-1)return 'camping';if(m.indexOf('boliche')!==-1||m.indexOf('bailar')!==-1||m.indexOf('fiesta')!==-1||m.indexOf('nightclub')!==-1||m.indexOf('balada')!==-1||m.indexOf('discoteca')!==-1||m.indexOf('boite')!==-1)return 'boliche';if(m.indexOf('bodega')!==-1||m.indexOf('vino')!==-1||m.indexOf('wine')!==-1)return 'bodega';if(m.indexOf('bar')!==-1)return 'bar';return '';}
function zonaDe(m){if(m.indexOf('ciudad')!==-1||m.indexOf('centro')!==-1||m.indexOf('capital')!==-1)return 'ciudad';if(m.indexOf('lujan')!==-1)return 'lujan';if(m.indexOf('rivadavia')!==-1)return 'rivadavia';if(m.indexOf('san rafael')!==-1)return 'san rafael';if(m.indexOf('tunuyan')!==-1)return 'tunuyan';if(m.indexOf('junin')!==-1)return 'junin';if(m.indexOf('maipu')!==-1)return 'maipu';if(m.indexOf('san carlos')!==-1)return 'san carlos';if(m.indexOf('malargue')!==-1)return 'malargue';if(m.indexOf('las heras')!==-1)return 'las heras';if(m.indexOf('tupungato')!==-1)return 'tupungato';if(m.indexOf('san martin')!==-1)return 'san martin';if(m.indexOf('guaymallen')!==-1)return 'guaymallen';if(m.indexOf('godoy cruz')!==-1)return 'godoy cruz';if(m.indexOf('lavalle')!==-1)return 'lavalle';if(m.indexOf('santa rosa')!==-1)return 'santa rosa';if(m.indexOf('la paz')!==-1)return 'la paz';if(m.indexOf('general alvear')!==-1||m.indexOf('alvear')!==-1)return 'general alvear';if(m.indexOf('mendoza')!==-1)return 'ciudad';return '';}
function idiomaDe(m){if(m.indexOf('dam')!==-1||m.indexOf('lake')!==-1||m.indexOf('where')!==-1||m.indexOf('how far')!==-1)return 'en';if(m.indexOf('barragem')!==-1||m.indexOf('onde')!==-1||m.indexOf('balada')!==-1)return 'pt';if(m.indexOf('barrage')!==-1||m.indexOf('ou est')!==-1)return 'fr';if(m.indexOf('diga')!==-1||m.indexOf('dove')!==-1)return 'it';return 'es';}
function sinLugar(tipo,idioma){if(idioma==='en') return 'In these central areas there are many ways to enjoy the outdoors, but unfortunately there are no '+tipo+' here because it is an urban area. Let us try another district or place.';if(idioma==='pt') return 'Nestas zonas centrais há muitas formas de aproveitar ao ar livre, mas infelizmente não há '+tipo+' aqui porque é uma zona urbana. Vamos tentar outro distrito ou lugar.';if(idioma==='fr') return 'Dans ces zones centrales, il y a beaucoup de façons de profiter du plein air, mais malheureusement il n y a pas de '+tipo+' ici car c est une zone urbaine. Essayons un autre district ou lieu.';if(idioma==='it') return 'In queste zone centrali ci sono molti modi per godersi l aria aperta, ma purtroppo non ci sono '+tipo+' qui perché è una zona urbana. Proviamo con un altro distretto o luogo.';return 'En estas zonas céntricas hay muchas formas de disfrutar al aire libre, pero lamentablemente no hay '+tipo+' ya que es una zona urbana. Probemos con otro distrito o lugar.';}
function buscar(tipo,zona){var r='';for(var i=0;i<L.length;i++){var x=L[i];if(tipo!==''&&x[1]!==tipo)continue;if(zona!==''&&x[2]!==zona)continue;r+='<b>'+x[0]+'</b><br>'+x[5]+dist(x[3],x[4],x[0])+link(x[3],x[4],x[0])+'<br><br>';}return r;}
function responder(m){
if(m.indexOf('gps')!==-1){gpsOn();return;}
if(m.indexOf('topa')!==-1){mostrar('Si topa, es porque termina el camino. Es una T. Tenes que doblar para la izquierda o para la derecha.','ia');return;}
if(m.indexOf('ubicacion')!==-1||m.indexOf('link')!==-1||m.indexOf('mapa')!==-1||m.indexOf('donde queda')!==-1||m.indexOf('cuantos km')!==-1||m.indexOf('pasas la ubicacion')!==-1||m.indexOf('darias la ubicacion')!==-1||m.indexOf('where is')!==-1){
var t2=tipoDe(m);if(t2!=='')ultimoTipo=t2;var z2=zonaDe(m);if(z2!=='')ultimaZona=z2;var r2=buscar(ultimoTipo,ultimaZona);if(r2!==''){mostrar('Acá va, con link y distancia:<br><br>'+r2,'ia');return;}mostrar('Decime de qué querés la ubicación. Por ejemplo: Dique en Rivadavia, o Lagos en Junín.','ia');return;}
var t=tipoDe(m);var z=zonaDe(m);if(t!=='')ultimoTipo=t;if(z!=='')ultimaZona=z;
if(t!==''||z!==''){
var r=buscar(ultimoTipo,ultimaZona);
if(r!==''){mostrar(r,'ia');return;}
var id=idiomaDe(m);mostrar(sinLugar(ultimoTipo,id)+'<br><br>¿Probamos con Potrerillos, El Carrizal o Valle Grande?','ia');return;
}
if(m.indexOf('cerca')!==-1||m.indexOf('near')!==-1){if(!gps){mostrar('Activá el GPS para decirte qué hay cerca de vos.','ia');return;}mostrar('Con GPS activo, preguntame: bar, boliche, camping, dique, bodega, y te digo a cuántos km estás.','ia');return;}
if(m.indexOf('sorprendeme')!==-1){mostrar('Te sorprendo: Vino en Luján, Montaña en Potrerillos, Nieve en Penitentes, Sur en San Rafael. ¿Cuál te tienta más?','ia');return;}
if(m.indexOf('hospedaje')!==-1){paso=1;mostrar('Dale. Paso 1 de 4. ¿Dónde querés alquilar?','ia');return;}
if(paso===1){datos[0]=m;paso=2;mostrar('Perfecto. Paso 2 de 4. ¿Para cuándo? ¿Cuántos días te quedás?','ia');return;}
if(paso===2){datos[1]=m;paso=3;mostrar('Genial. Paso 3 de 4. ¿Cuántas personas?','ia');return;}
if(paso===3){datos[2]=m;paso=4;mostrar('Perfecto. Paso 4 de 4. ¿Qué presupuesto tenés? Podés decir poco presupuesto o tengo plata','ia');return;}
if(paso===4){paso=0;mostrar('Listo. Lugar: '+datos[0]+'. Fecha: '+datos[1]+'. Personas: '+datos[2]+'. Presupuesto: '+m+'.','ia');return;}
if(m.indexOf('hola')!==-1||m.indexOf('buenas')!==-1){mostrar('Hablame y te recomiendo la inmensidad de Mendoza. ¿Qué te gusta?','ia');chips();return;}
mostrar('Hablame y te recomiendo la inmensidad de Mendoza. Podés preguntarme: Dique, Lago, Arroyo, Camping, Bar, Boliche, Bodega.','ia');chips();
}
function enviar(){var t=textoEl.value.trim();if(t==='')return;mostrar(t,'yo');textoEl.value='';responder(limpiar(t));}
document.getElementById('btn').addEventListener('click',enviar);
textoEl.addEventListener('keydown',function(e){if(e.key==='Enter')enviar();});
mostrar('Buenas y santas persona bella. Hablame y te recomiendo la inmensidad de Mendoza. No hace falta que sepas donde ir, yo te descubro el lugar. Que te gusta?','ia');
chips();
