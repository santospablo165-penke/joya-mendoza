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
html += '<button class="chip" data-t="Me gusta el rio">Rio</button>';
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

function responder(m) {
if (m.indexOf('sorprendeme') !== -1) {
mostrar('Dale, te sorprendo. Si te gusta el vino, anda a Lujan. Si te gusta la montana, anda a Potrerillos. Si te gusta la nieve, anda a Penitentes. Cual te tienta mas?', 'ia');
return;
}
if (m.indexOf('vino') !== -1) {
mostrar('Si te gusta el vino, no hace falta que sepas donde. Te recomiendo Lujan, Maipu o Junin para Patero. Donde estas parando ahora? Y te digo cual tenes mas cerca.', 'ia');
return;
}
if (m.indexOf('montana') !== -1 || m.indexOf('montaña') !== -1) {
mostrar('Si te gusta la montana, Potrerillos y Cacheuta son hermosos. Donde estas parando ahora?', 'ia');
return;
}
if (m.indexOf('nieve') !== -1) {
mostrar('Si te gusta la nieve, Penitentes y Las Lenas. Donde estas parando ahora?', 'ia');
return;
}
if (m.indexOf('rio') !== -1 || m.indexOf('río') !== -1) {
mostrar('Si te gusta el rio, Valle Grande y Potrerillos. Donde estas parando ahora?', 'ia');
return;
}
if (m.indexOf('potrerillos') !== -1) {
mostrar('<b>Potrerillos es hermoso.</b><br>Montana, rio y dique.<br>Rafting nivel 2-3, ideal familias.<br>Vino de montana cerca.<br>Cuantos dias te quedas ahi?', 'ia');
return;
}
if (m.indexOf('topa') !== -1) {
mostrar('Si topa, es porque termina el camino. Es una T. Tenes que doblar para la izquierda o para la derecha, derecho ya no hay.', 'ia');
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
mostrar('Hablame y te recomiendo la inmensidad de Mendoza. Que te gusta?', 'ia');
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