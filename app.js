var chat = document.getElementById('chat');
var paso = 0;
var datosLugar = '';
var datosFecha = '';
var datosPersonas = '';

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
s = s.split('ü').join('u');
return s;
}

function mostrarChips() {
var html = '<br><div class="chips">';
html += '<button class="chip" data-t="Diques">Diques</button>';
html += '<button class="chip" data-t="Lagos">Lagos</button>';
html += '<button class="chip" data-t="Arroyos">Arroyos</button>';
html += '<button class="chip" data-t="Campings">Campings</button>';
html += '<button class="chip" data-t="Me gusta el vino">Vino</button>';
html += '<button class="chip" data-t="Sorprendeme">Sorprendeme</button>';
html += '<button class="chip" data-t="Hospedaje">Hospedaje</button>';
html += '</div>';
mostrar(html, 'ia');
var botones = document.querySelectorAll('.chip');
for (var i = 0; i < botones.length; i++) {
botones[i].addEventListener('click', function() {
document.getElementById('texto').value = this.getAttribute('data-t');
enviar();
});
}
}

function ficha(m) {
if (m.indexOf('capital') !== -1 || m.indexOf('ciudad de mendoza') !== -1) { return '<b>Ciudad de Mendoza - 746 msnm.</b><br>Dique: Cipolletti, cerca.<br>Lago: Lago del Parque San Martin.<br>Arroyo: Arroyo Maure, canalizado.<br>Camping: No tiene camping grande, tiene Parque San Martin para pasar el dia.'; }
if (m.indexOf('godoy cruz') !== -1) { return '<b>Godoy Cruz - 750 msnm.</b><br>Dique: Cipolletti, cerca.<br>Lago: No tiene lago grande, tiene Parque Benegas con espejo de agua.<br>Arroyo: Arroyo Maure.<br>Camping: Camping Municipal Godoy Cruz, Parque Benegas.'; }
if (m.indexOf('guaymallen') !== -1) { return '<b>Guaymallen - 690 msnm.</b><br>Dique: Cipolletti, cerca.<br>Lago: No tiene lago grande.<br>Arroyo: Arroyo Guaymallen y canal Pescara.<br>Camping: Camping Municipal Guaymallen, Parque del Acceso Este.'; }
if (m.indexOf('las heras') !== -1) { return '<b>Las Heras - 750 msnm.</b><br>Dique: No tiene dique grande.<br>Lago: No tiene lago grande.<br>Arroyo: Arroyo Villavicencio, Arroyo Uspallata.<br>Camping: Camping Villavicencio, Camping Cerro Arco, Camping El Challao.'; }
if (m.indexOf('lujan') !== -1) { return '<b>Lujan de Cuyo - 800 msnm.</b><br>Dique: Potrerillos, Cipolletti y El Carrizal. Es el que mas diques tiene cerca.<br>Lago: Lago del Dique Potrerillos.<br>Arroyo: Arroyo Cacheuta, Arroyo Chacras.<br>Camping: Camping Potrerillos, Camping Cacheuta, Camping El Carrizal, Camping Municipal Lujan.'; }
if (m.indexOf('maipu') !== -1) { return '<b>Maipu - 715 msnm.</b><br>Dique: Cipolletti y El Carrizal, cerca.<br>Lago: Lago del Parque Metropolitano Maipu.<br>Arroyo: Arroyo Maipu, canal Pescara.<br>Camping: Camping Municipal Maipu, Camping Parque Metropolitano.'; }
if (m.indexOf('lavalle') !== -1) { return '<b>Lavalle - 650 msnm.</b><br>Dique: No tiene dique grande.<br>Lago: Laguna de Guanacache, casi seca, y lagunas del desierto.<br>Arroyo: Arroyo Tulumaya, Arroyo Jocolí.<br>Camping: Camping Costa de Araujo, Camping Jocolí, Camping El Vergel.'; }
if (m.indexOf('junin') !== -1) { return '<b>Junin - 660 msnm.</b><br>Dique: El Carrizal y Medrano, cerca.<br>Lago: Lago del Dique El Carrizal, cerca.<br>Arroyo: Arroyo Tunuyan, Arroyo Chapanay.<br>Camping: Camping Junin, Camping Los Barriales, Camping El Carrizal cerca.'; }
if (m.indexOf('rivadavia') !== -1) { return '<b>Rivadavia - 659 msnm.</b><br>Dique: El Carrizal, a 20 min. Es su dique.<br>Lago: Lago del Dique El Carrizal.<br>Arroyo: Arroyo Tunuyan, Arroyo San Isidro.<br>Camping: Camping El Carrizal, Camping Municipal Rivadavia, Camping Los Arboles.'; }
if (m.indexOf('san martin') !== -1) { return '<b>San Martin - 650 msnm.</b><br>Dique: El Carrizal, cerca.<br>Lago: Lago del Dique El Carrizal, cerca.<br>Arroyo: Arroyo Tunuyan, Arroyo Chapanay.<br>Camping: Camping San Martin, Camping Palmira, Camping Tres Porteñas.'; }
if (m.indexOf('santa rosa') !== -1) { return '<b>Santa Rosa - 620 msnm.</b><br>Dique: No tiene dique grande.<br>Lago: Laguna de Nacuñan, salada.<br>Arroyo: Arroyo Tunuyan, Arroyo La Dormida.<br>Camping: Camping Nacuñan, Camping La Dormida.'; }
if (m.indexOf('la paz') !== -1) { return '<b>La Paz - 500 msnm.</b><br>Dique: No tiene dique grande.<br>Lago: No tiene lago grande, tiene represas chicas.<br>Arroyo: Arroyo Tunuyan, Arroyo Desaguadero.<br>Camping: Camping Municipal La Paz, Camping Desaguadero.'; }
if (m.indexOf('tupungato') !== -1) { return '<b>Tupungato - 1070 msnm.</b><br>Dique: No tiene dique grande.<br>Lago: No tiene lago grande.<br>Arroyo: Arroyo Tupungato, Arroyo Anchayuyo, Arroyo Las Tunas.<br>Camping: Camping Tupungato, Camping Valle de Tupungato, Camping Anchayuyo.'; }
if (m.indexOf('tunuyan') !== -1) { return '<b>Tunuyan - 935 msnm.</b><br>Dique: Dique Valle de Uco.<br>Lago: Lago del Dique Valle de Uco.<br>Arroyo: Arroyo Tunuyan, Arroyo Las Pintadas, Arroyo Vista Flores.<br>Camping: Camping Tunuyan, Camping Manzano Historico, Camping Vista Flores.'; }
if (m.indexOf('san carlos') !== -1) { return '<b>San Carlos - 940 msnm.</b><br>Dique: Dique Valle de Uco, cerca.<br>Lago: Laguna del Diamante, la mas hermosa de Mendoza.<br>Arroyo: Arroyo Diamante, Arroyo Yaucha.<br>Camping: Camping San Carlos, Camping La Consulta, Camping Laguna del Diamante.'; }
if (m.indexOf('san rafael') !== -1) { return '<b>San Rafael - 750 msnm.</b><br>Dique: Valle Grande, Nihuil, Agua del Toro. Es el que mas diques tiene.<br>Lago: Lago de Valle Grande, Lago de Nihuil.<br>Arroyo: Arroyo Atuel, Arroyo Diamante, Arroyo El Sosneado.<br>Camping: Camping Valle Grande, Camping Nihuil, Camping El Sosneado, Camping Municipal San Rafael.'; }
if (m.indexOf('general alvear') !== -1 || m.indexOf('alvear') !== -1) { return '<b>General Alvear - 465 msnm.</b><br>Dique: Nihuil, cerca, pero no propio.<br>Lago: No tiene lago grande, tiene lagunas del Atuel.<br>Arroyo: Arroyo Atuel, Arroyo Malargue.<br>Camping: Camping Municipal Alvear, Camping Bowen, Camping Carmensa.'; }
if (m.indexOf('malargue') !== -1) { return '<b>Malargue - 1400 msnm.</b><br>Dique: Nihuil, cerca, pero no propio.<br>Lago: Laguna Llancanelo, Laguna de la Nina Encantada, Pozo de las Animas.<br>Arroyo: Arroyo Malargue, Arroyo Grande, Arroyo El Manzano.<br>Camping: Camping Municipal Malargue, Camping Las Lenas, Camping Laguna Llancanelo.'; }
if (m.indexOf('potrerillos') !== -1) { return '<b>Potrerillos - 1350 msnm.</b><br>Dique: Dique Potrerillos, el mas famoso.<br>Lago: Lago del Dique Potrerillos.<br>Arroyo: Arroyo Potrerillos, Arroyo El Salto.<br>Camping: Camping Potrerillos, Camping El Salto.'; }
if (m.indexOf('cacheuta') !== -1) { return '<b>Cacheuta - 1250 msnm.</b><br>Dique: Potrerillos, cerca.<br>Lago: Lago del Dique Potrerillos, cerca.<br>Arroyo: Arroyo Cacheuta, Arroyo Mendoza.<br>Camping: Camping Cacheuta, Camping Termas Cacheuta.'; }
if (m.indexOf('uspallata') !== -1) { return '<b>Uspallata - 1750 msnm.</b><br>Dique: No tiene dique.<br>Lago: No tiene lago grande.<br>Arroyo: Arroyo Uspallata, Arroyo San Alberto.<br>Camping: Camping Uspallata, Camping Rancho Las Cortaderas.'; }
if (m.indexOf('penitentes') !== -1) { return '<b>Penitentes - 2600 msnm.</b><br>Dique: No tiene dique.<br>Lago: Laguna Horcones, cerca.<br>Arroyo: Arroyo Horcones, Arroyo Mendoza.<br>Camping: No tiene camping, tiene refugios y hosterias.'; }
if (m.indexOf('aconcagua') !== -1) { return '<b>Aconcagua - 6962 msnm.</b><br>Dique: No tiene dique.<br>Lago: Laguna Horcones.<br>Arroyo: Arroyo Horcones.<br>Camping: Camping Confluencia y Plaza de Mulas, solo para montañistas.'; }
if (m.indexOf('valle grande') !== -1) { return '<b>Valle Grande - 1000 msnm.</b><br>Dique: Dique Valle Grande.<br>Lago: Lago de Valle Grande.<br>Arroyo: Arroyo Atuel.<br>Camping: Camping Valle Grande, Camping El Nihuil.'; }
if (m.indexOf('villavicencio') !== -1) { return '<b>Villavicencio - 1750 msnm.</b><br>Dique: No tiene dique.<br>Lago: No tiene lago grande.<br>Arroyo: Arroyo Villavicencio.<br>Camping: Camping Villavicencio.'; }
if (m.indexOf('las lenas') !== -1 || m.indexOf('lenas') !== -1) { return '<b>Las Lenas - 2250 msnm.</b><br>Dique: No tiene dique.<br>Lago: Laguna de Las Lenas, chica.<br>Arroyo: Arroyo Las Lenas.<br>Camping: No tiene camping, tiene hoteles y departamentos.'; }
return '';
}

function responder(m) {
var f = ficha(m);
if (m.indexOf('dique') !== -1 || m.indexOf('diques') !== -1) {
if (f !== '') { mostrar(f, 'ia'); return; }
mostrar('Decime en que departamento queres el dique. Por ejemplo: Que dique hay en Lujan, o Que dique hay en San Rafael. Tengo los 18 departamentos.', 'ia');
return;
}
if (m.indexOf('lago') !== -1 || m.indexOf('lagos') !== -1 || m.indexOf('laguna') !== -1) {
if (f !== '') { mostrar(f, 'ia'); return; }
mostrar('Decime en que departamento queres el lago. Por ejemplo: Que lago hay en San Carlos.', 'ia');
return;
}
if (m.indexOf('arroyo') !== -1 || m.indexOf('arroyos') !== -1) {
if (f !== '') { mostrar(f, 'ia'); return; }
mostrar('Decime en que departamento queres el arroyo. Por ejemplo: Que arroyo hay en Tunuyan.', 'ia');
return;
}
if (m.indexOf('camping') !== -1 || m.indexOf('campings') !== -1 || m.indexOf('acampar') !== -1) {
if (f !== '') { mostrar(f, 'ia'); return; }
mostrar('Decime en que departamento queres acampar. Por ejemplo: Camping en Rivadavia.', 'ia');
return;
}
if (m.indexOf('nivel del mar') !== -1 || m.indexOf('altura') !== -1 || m.indexOf('msnm') !== -1) {
if (f !== '') { mostrar(f, 'ia'); return; }
mostrar('Decime de que lugar queres el nivel del mar. Tengo los 18 departamentos.', 'ia');
return;
}
if (f !== '') { mostrar(f, 'ia'); return; }
if (m.indexOf('rafting') !== -1) {
mostrar('Rafting: Potrerillos, Rio Mendoza, nivel 2-3. Valle Grande, Rio Atuel, nivel 3-4.', 'ia');
return;
}
if (m.indexOf('sorprendeme') !== -1) {
mostrar('Dale, te sorprendo. Vino: Lujan. Montana: Potrerillos. Nieve: Penitentes. Sur: San Rafael. Cual te tienta mas?', 'ia');
return;
}
if (m.indexOf('vino') !== -1) {
mostrar('Si te gusta el vino: Lujan para Malbec, Maipu para bicis, Junin y Rivadavia para Patero, Valle de Uco para altura. Donde estas parando?', 'ia');
return;
}
if (m.indexOf('montana') !== -1) {
mostrar('Si te gusta la montana: Potrerillos, Cacheuta, Uspallata, Villavicencio, Aconcagua. Donde estas parando?', 'ia');
return;
}
if (m.indexOf('nieve') !== -1) {
mostrar('Si te gusta la nieve: Penitentes 2600 msnm y Las Lenas 2250 msnm.', 'ia');
return;
}
if (m.indexOf('rio') !== -1) {
mostrar('Rios de Mendoza: Mendoza, Tunuyan, Atuel, Diamante, Malargue, Grande. Decime donde estas y te digo cual tenes cerca.', 'ia');
return;
}
if (m.indexOf('topa') !== -1) {
mostrar('Si topa, es porque termina el camino. Es una T. Tenes que doblar para la izquierda o para la derecha.', 'ia');
return;
}
if (paso === 1) {
datosLugar = m;
paso = 2;
mostrar('Perfecto. Paso 2 de 4. Para cuando? Cuantos dias te quedas?', 'ia');
return;
}
if (paso === 2) {
datosFecha = m;
paso = 3;
mostrar('Genial. Paso 3 de 4. Cuantas personas?', 'ia');
return;
}
if (paso === 3) {
datosPersonas = m;
paso = 4;
mostrar('Perfecto. Paso 4 de 4. Que presupuesto tenes? Podes decir poco presupuesto o tengo plata', 'ia');
return;
}
if (paso === 4) {
paso = 0;
mostrar('Listo. Lugar: ' + datosLugar + '. Fecha: ' + datosFecha + '. Personas: ' + datosPersonas + '. Presupuesto: ' + m + '.', 'ia');
return;
}
if (m.indexOf('hospedaje') !== -1) {
paso = 1;
mostrar('Dale. Paso 1 de 4. Donde queres alquilar?', 'ia');
return;
}
if (m.indexOf('hola') !== -1 || m.indexOf('buenas') !== -1) {
mostrar('Hablame y te recomiendo la inmensidad de Mendoza. Que te gusta?', 'ia');
mostrarChips();
return;
}
mostrar('Hablame y te recomiendo la inmensidad de Mendoza. Podes preguntarme por cualquier departamento.', 'ia');
mostrarChips();
}

function enviar() {
var i = document.getElementById('texto');
var t = i.value.trim();
if (t === '') { return; }
mostrar(t, 'yo');
i.value = '';
var m = limpiar(t);
responder(m);
}

document.getElementById('btn').addEventListener('click', enviar);
document.getElementById('texto').addEventListener('keydown', function(e) {
if (e.key === 'Enter') { enviar(); }
});

mostrar('Buenas y santas persona bella. Hablame y te recomiendo la inmensidad de Mendoza. No hace falta que sepas donde ir, yo te descubro el lugar. Que te gusta?', 'ia');
mostrarChips();