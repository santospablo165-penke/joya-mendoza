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

function mostrarChips() {
var html = '<br><div class="chips">';
html += '<button class="chip" data-t="Me gusta el vino">Vino</button>';
html += '<button class="chip" data-t="Me gusta la montana">Montana</button>';
html += '<button class="chip" data-t="Me gusta la nieve">Nieve</button>';
html += '<button class="chip" data-t="Diques">Diques</button>';
html += '<button class="chip" data-t="Nivel del mar">Nivel del mar</button>';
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

function infoDepto(m) {
if (m.indexOf('ciudad') !== -1 || m.indexOf('mendoza capital') !== -1) { return '<b>Ciudad de Mendoza - 746 msnm.</b><br>Plaza Independencia, Parque San Martin, Cerro de la Gloria. Dique mas cerca: Cipolletti, Rio Mendoza.'; }
if (m.indexOf('godoy cruz') !== -1) { return '<b>Godoy Cruz - 750 msnm.</b><br>Bares, bodegas urbanas, Palmares. Rio: Mendoza. Dique mas cerca: Cipolletti.'; }
if (m.indexOf('guaymallen') !== -1) { return '<b>Guaymallen - 690 msnm.</b><br>Bodegas, olivos. Rio: Mendoza. Dique mas cerca: Cipolletti.'; }
if (m.indexOf('las heras') !== -1) { return '<b>Las Heras - 750 msnm.</b><br>Villavicencio, Uspallata, Cerro Arco. Rio: Mendoza. Dique: Villavicencio no tiene dique, tiene arroyo y reserva.'; }
if (m.indexOf('lujan') !== -1) { return '<b>Lujan de Cuyo - 800 msnm.</b><br>Tierra del Malbec, Chacras, Cacheuta. Rio: Mendoza. Diques: Potrerillos, Cipolletti, El Carrizal.'; }
if (m.indexOf('maipu') !== -1) { return '<b>Maipu - 715 msnm.</b><br>Bodegas, olivos, bicis. Rio: Mendoza. Dique mas cerca: Cipolletti y El Carrizal.'; }
if (m.indexOf('lavalle') !== -1) { return '<b>Lavalle - 650 msnm.</b><br>Desierto, algarrobo, Nacuñan cerca. Rio: Mendoza. No tiene dique grande, tiene lagunas y medanales.'; }
if (m.indexOf('junin') !== -1) { return '<b>Junin - 660 msnm.</b><br>Capital del Patero. Rio: Tunuyan. Dique mas cerca: El Carrizal y Medrano.'; }
if (m.indexOf('rivadavia') !== -1) { return '<b>Rivadavia - 659 msnm.</b><br>Patero, asado. Rio: Tunuyan. Dique mas cerca: El Carrizal, a 20 min. Ideal pesca y camping.'; }
if (m.indexOf('san martin') !== -1) { return '<b>San Martin - 650 msnm.</b><br>Las Bovedas, olivos. Rio: Mendoza y Tunuyan. Dique mas cerca: El Carrizal.'; }
if (m.indexOf('santa rosa') !== -1) { return '<b>Santa Rosa - 620 msnm.</b><br>Nacuñan. Rio: Tunuyan. No tiene dique grande, tiene puestos y lagunas.'; }
if (m.indexOf('la paz') !== -1) { return '<b>La Paz - 500 msnm.</b><br>Limite con San Luis. Rio: Tunuyan. No tiene dique grande.'; }
if (m.indexOf('tupungato') !== -1) { return '<b>Tupungato - 1070 msnm.</b><br>Valle de Uco, Cerro Tupungato 6570 msnm. Rio: Tunuyan. Dique: Arroyo Tupungato, sin dique grande.'; }
if (m.indexOf('tunuyan') !== -1) { return '<b>Tunuyan - 935 msnm.</b><br>Manzano Historico, manzanas. Rio: Tunuyan. Dique: Valle de Uco, ideal para pescar.'; }
if (m.indexOf('san carlos') !== -1) { return '<b>San Carlos - 940 msnm.</b><br>Laguna del Diamante. Rio: Tunuyan. Dique: Valle de Uco y Laguna del Diamante.'; }
if (m.indexOf('san rafael') !== -1) { return '<b>San Rafael - 750 msnm.</b><br>Valle Grande, Canon del Atuel. Rio: Atuel y Diamante. Diques: Valle Grande, Nihuil, Agua del Toro. Es el que mas diques tiene.'; }
if (m.indexOf('general alvear') !== -1 || m.indexOf('alvear') !== -1) { return '<b>General Alvear - 465 msnm.</b><br>Sur, campo. Rio: Atuel. Dique: Nihuil queda cerca, pero no tiene dique propio grande.'; }
if (m.indexOf('malargue') !== -1) { return '<b>Malargue - 1400 msnm.</b><br>Las Lenas, Payunia. Rio: Malargue, Grande y Atuel. Diques: Nihuil cerca, Laguna Llancanelo, no tiene dique grande propio.'; }
if (m.indexOf('potrerillos') !== -1) { return '<b>Potrerillos - 1350 msnm.</b><br>Dique Potrerillos, Rio Mendoza, rafting nivel 2-3. El dique mas famoso.'; }
if (m.indexOf('cacheuta') !== -1) { return '<b>Cacheuta - 1250 msnm.</b><br>Termas, Rio Mendoza. Dique mas cerca: Potrerillos.'; }
if (m.indexOf('uspallata') !== -1) { return '<b>Uspallata - 1750 msnm.</b><br>Puente del Inca cerca. Rio: Mendoza. No tiene dique, tiene arroyos de montana.'; }
if (m.indexOf('penitentes') !== -1) { return '<b>Penitentes - 2600 msnm.</b><br>Esqui. Rio: Mendoza, nace ahi cerca. No tiene dique.'; }
if (m.indexOf('aconcagua') !== -1) { return '<b>Aconcagua - 6962 msnm.</b><br>Techo de America. Rio: Horcones y Mendoza. No tiene dique, tiene laguna Horcones.'; }
if (m.indexOf('valle grande') !== -1) { return '<b>Valle Grande - 1000 msnm.</b><br>En San Rafael. Rio Atuel. Dique: Valle Grande, verde esmeralda.'; }
if (m.indexOf('villavicencio') !== -1) { return '<b>Villavicencio - 1750 msnm.</b><br>Reserva Natural. No tiene dique, tiene arroyos y el agua mineral famosa.'; }
if (m.indexOf('las lenas') !== -1 || m.indexOf('leñas') !== -1) { return '<b>Las Lenas - 2250 msnm.</b><br>En Malargue. Rio: Malargue. No tiene dique, tiene nieve.'; }
return '';
}

function responder(m) {
if (m.indexOf('dique') !== -1 || m.indexOf('diques') !== -1 || m.indexOf('embalse') !== -1) {
var info = infoDepto(m);
if (info !== '') { mostrar(info, 'ia'); return; }
mostrar('<b>Todos los diques de Mendoza:</b><br><br><b>Norte y Centro:</b> Potrerillos, Cipolletti, El Carrizal, Medrano.<br><b>Valle de Uco:</b> Valle de Uco.<br><b>Sur:</b> Valle Grande, Nihuil, Agua del Toro.<br><br>Decime el lugar y te digo cual te queda mas cerca. Por ejemplo: Dique en Rivadavia, o Dique en San Rafael.', 'ia');
return;
}
if (m.indexOf('nivel del mar') !== -1 || m.indexOf('altura') !== -1 || m.indexOf('msnm') !== -1) {
var info2 = infoDepto(m);
if (info2 !== '') { mostrar(info2, 'ia'); return; }
mostrar('Decime de que lugar queres el nivel del mar. Tengo los 18 departamentos.', 'ia');
return;
}
var depto = infoDepto(m);
if (depto !== '') { mostrar(depto, 'ia'); return; }
if (m.indexOf('rafting') !== -1) {
mostrar('<b>Rafting:</b><br><b>Potrerillos:</b> Rio Mendoza, nivel 2-3, ideal familias.<br><b>Valle Grande:</b> Rio Atuel, nivel 3-4, mas fuerte.', 'ia');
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
if (m.indexOf('montana') !== -1 || m.indexOf('montaña') !== -1) {
mostrar('Si te gusta la montana: Potrerillos 1350 msnm, Cacheuta, Uspallata 1750 msnm, Villavicencio, Aconcagua. Donde estas parando?', 'ia');
return;
}
if (m.indexOf('nieve') !== -1) {
mostrar('Si te gusta la nieve: Penitentes 2600 msnm y Las Lenas 2250 msnm.', 'ia');
return;
}
if (m.indexOf('rio') !== -1 || m.indexOf('río') !== -1) {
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
mostrar('Listo. Lugar: ' + datosLugar + '. Fecha: ' + datosFecha + '. Personas: ' + datosPersonas + '. Presupuesto: ' + m + '. Te busco hospedaje cerca, sin hacerte viajar de mas.', 'ia');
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
mostrar('Hablame y te recomiendo la inmensidad de Mendoza. Podes preguntarme por cualquier departamento: Rivadavia, San Rafael, Malargue, Valle de Uco, etc.', 'ia');
mostrarChips();
}

function enviar() {
var i = document.getElementById('texto');
var t = i.value.trim();
if (t === '') { return; }
mostrar(t, 'yo');
i.value = '';
var m = t.toLowerCase();
responder(m);
}

document.getElementById('btn').addEventListener('click', enviar);
document.getElementById('texto').addEventListener('keydown', function(e) {
if (e.key === 'Enter') { enviar(); }
});

mostrar('Buenas y santas persona bella. Hablame y te recomiendo la inmensidad de Mendoza. No hace falta que sepas donde ir, yo te descubro el lugar. Que te gusta?', 'ia');
mostrarChips();
