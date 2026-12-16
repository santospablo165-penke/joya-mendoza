// JOYA MENDOZA - VERSION FINAL FOTO + TODAS LAS CORRECCIONES
let paso=0, datos={}, ultimoLugar="Mendoza";
let memoriaIntento="", memoriaDatos={};
function norm(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
function distKm(a,b){let R=6371;let d1=(b[2]-a[2])*Math.PI/180;let d2=(b[3]-a[3])*Math.PI/180;let h=Math.sin(d1/2)**2+Math.cos(a[2]*Math.PI/180)*Math.cos(b[2]*Math.PI/180)*Math.sin(d2/2)**2;return R*2*Math.asin(Math.sqrt(h));}
const L=[
["mendoza","Ciudad de Mendoza",-32.8894,-68.8458],["maipu","Maipú",-32.9806,-68.7856],["lujan","Luján de Cuyo",-33.0395,-68.8819],["godoy cruz","Godoy Cruz",-32.9285,-68.8434],["guaymallen","Guaymallén",-32.9021,-68.8275],["las heras","Las Heras",-32.8511,-68.8428],["lavalle","Lavalle",-32.7261,-68.5947],["san martin","San Martín",-33.0814,-68.4686],["junin","Junín",-33.1471,-68.7211],["rivadavia","Rivadavia",-33.1917,-68.4661],["san rafael","San Rafael",-34.6177,-68.3361],["malargue","Malargüe",-35.4747,-69.5849],["tunuyan","Tunuyán",-33.5772,-69.0146],["tupungato","Tupungato",-33.3721,-69.1478],["san carlos","San Carlos",-33.7769,-69.0456],["general alvear","General Alvear",-34.9741,-67.6874],["la paz","La Paz",-33.4611,-67.5478],["santa rosa","Santa Rosa",-33.2536,-68.1661],
["potrerillos","Dique Potrerillos",-32.9508,-69.2161],["cacheuta","Cacheuta",-33.0158,-69.1161],["uspallata","Uspallata",-32.5911,-69.3461],["valle grande","Dique Valle Grande",-34.7661,-68.4331],["el carrizal","Dique El Carrizal",-33.3111,-68.7361],["nihil","Dique El Nihuil",-35.0331,-68.6831],["agua del toro","Dique Agua del Toro",-34.5831,-69.0331],["los reyunos","Dique Los Reyunos",-34.6161,-68.5161],["penitentes","Penitentes",-32.8411,-69.8431],["las lenas","Las Leñas",-35.1431,-70.0811]
];
const VINOS={
"malbec":["Malbec - Tinto","Frutal, ciruela, mora. El más famoso del mundo.","HOJA: Hoja mediana, 3-5 lóbulos.","TIEMPO: Cosecha feb-marzo. Se toma de 3 a 5 años.","ORIGEN: Mendoza. Mejor: Luján, Maipú."],
"sauvignon":["Sauvignon Blanc - Blanco","Fresco, cítrico, pasto cortado.","HOJA: Hoja chica, 3 lóbulos.","TIEMPO: Cosecha ene-feb. Se toma joven.","ORIGEN: Tupungato, Valle de Uco."],
"chardonnay":["Chardonnay - Blanco","Manzana, pera, manteca.","HOJA: Hoja mediana, 5 lóbulos.","TIEMPO: Cosecha feb. Se toma joven o con madera.","ORIGEN: Tupungato, Tunuyán."],
"torrontes":["Torrontes - Blanco","Jazmín, rosas, durazno. Floral, único de Argentina.","HOJA: Hoja mediana, 5 lóbulos.","TIEMPO: Cosecha feb-marzo. Se toma joven.","ORIGEN: Argentina. Mejor: Cafayate, Salta."],
"cabernet":["Cabernet Sauvignon - Tinto","Intenso, pimiento, cassis.","HOJA: Hoja mediana, 5 lóbulos profundos.","TIEMPO: Cosecha mar-abr. 5 a 10 años.","ORIGEN: San Rafael, Valle de Uco."],
"merlot":["Merlot - Tinto","Suave, ciruela, chocolate.","HOJA: Hoja mediana, 3 lóbulos.","TIEMPO: Cosecha feb-mar. 3 a 5 años.","ORIGEN: Maipú, Luján."],
"pinot noir":["Pinot Noir - Tinto","Delicado, frutilla, cereza.","HOJA: Hoja chica, 3 lóbulos.","TIEMPO: Cosecha feb. Se toma joven.","ORIGEN: Valle de Uco, Patagonia."],
"blend":["Blend - Tinto","Mezcla de Malbec + Cabernet. Complejo.","HOJA: Mezcla de hojas.","TIEMPO: Cosecha feb-abr. 5 años.","ORIGEN: Mendoza, Valle de Uco."]
};
function lug(m){return L.find(x=>norm(m).includes(x[0]))||L[0];}
function cercanos(l){return L.filter(x=>distKm(l,x)<=50 && x[0]!==l[0]).sort((a,b)=>distKm(l,a)-distKm(l,b));}
function voto(){return `<div class="voto"><b onclick="alert('¡Gracias!')">👍 Me sirvió</b> &nbsp; <b onclick="alert('Gracias, lo mejoramos')">👎 No me sirvió</b></div>`;}
function circulos(){return `<div class="circulos"><div class="circulo" onclick="poner('Vinos')"><span>🍷</span>Vinos</div><div class="circulo" onclick="poner('Hospedaje')"><span>🏠</span>Hospedaje</div><div class="circulo" onclick="poner('Paisajes')"><span>🏔️</span>Paisajes</div><div class="circulo" onclick="poner('Donde ir')"><span>📍</span>Donde ir</div></div>`;}
function hojas(){return `<div class="hojas">`+Object.keys(VINOS).map(k=>`<div class="hoja" onclick="poner('Que vino es el ${k}?')"><span>🍇</span>${k.charAt(0).toUpperCase()+k.slice(1)}</div>`).join("")+`</div><div style="text-align:center;margin-top:8px;font-size:13px">Tocá una hojita para ver su vino 🍃</div>`;}
function mapa(l){let q=encodeURIComponent(l[1]+", Mendoza");return `<br><br>📍 <b>GPS / Mapa:</b> <a href="https://maps.google.com/?q=${q}" target="_blank">Ver ${l[1]} en Google Maps 🗺️</a> - Está a ${Math.round(distKm(l,L[0]))} km de Ciudad.`;}
function cercaTxt(l){let c=cercanos(l);if(!c.length) return "";return `<br><br>📍 <b>Cerca de ${l[1]} (menos de 50 km):</b><br>`+c.map(x=>`• <b>${x[1]}</b> a ${Math.round(distKm(l,x))} km`).join("<br>");}
function links(l){let q=encodeURIComponent(l[1]+", Mendoza");return `<br><br><a href="https://www.airbnb.com.ar/s/${encodeURIComponent(l[1])}/homes" target="_blank">🏠 Airbnb en ${l[1]}</a><br><a href="https://www.booking.com/searchresults.es.html?ss=${q}" target="_blank">🏨 Booking en ${l[1]}</a>`;}
function vinoCerca(l){return `Bodegas cerca de <b>${l[1]}</b>: Malbec, Cabernet y Torrontes. Probá tocar una hojita 👇`+hojas();}
function A(t,q){let c=document.getElementById("chat");let d=document.createElement("div");d.className="msg "+(q==="yo"?"yo":"ia");d.innerHTML=t+voto();if(q==="yo") d.innerHTML=t;c.appendChild(d);window.scrollTo(0,document.body.scrollHeight);}
function poner(t){document.getElementById("texto").value=t;enviar();}
function enviar(){let i=document.getElementById("texto");let t=i.value.trim();if(!t)return;A(t,"yo");i.value="";setTimeout(()=>responder(t),200);}
function responder(o){
let m=norm(o);
// MEMORIA - SI DICE "Y EN X?" NO PREGUNTA DE NUEVO
if(m.startsWith("y en ")||m.startsWith("y ")||m.startsWith("y en")){
  let l=lug(m); ultimoLugar=l[1];
  if(memoriaIntento==="hospedaje"){
    A(`Dale, lo mismo pero en <b>${l[1]}</b>.<br>📍 <b>Lugar:</b> ${l[1]}<br>📅 <b>Fecha:</b> ${memoriaDatos.fecha||datos.fecha||"la misma que me dijiste"}<br>👥 <b>Personas:</b> ${memoriaDatos.personas||datos.personas||"las mismas"}<br>💰 <b>Presupuesto:</b> ${memoriaDatos.presupuesto||datos.presupuesto||"el mismo"}${links(l)}${mapa(l)}${cercaTxt(l)}<br><br>¿Te lo dejo así o querés cambiar fecha o personas?`, "ia"); return;
  }
  if(memoriaIntento==="vinos"){A(`En <b>${l[1]}</b> también: ${vinoCerca(l)}${mapa(l)}${cercaTxt(l)}`, "ia"); return;}
  if(memoriaIntento==="dique"||memoriaIntento==="rafting"){A(`En <b>${l[1]}</b>: ${mapa(l)}${cercaTxt(l)}${links(l)}`, "ia"); return;}
  A(`¿En <b>${l[1]}</b> querés lo mismo que antes? Decime: Hospedaje, Vinos o Rafting`, "ia"); return;
}
// RAFTING - ENTIENDE ORIGEN Y DESTINO
if(m.includes("rafting")){
  memoriaIntento="rafting";
  let destino=m.includes("potrerillos")?lug("potrerillos"):m.includes("san rafael")?lug("valle grande"):lug("potrerillos");
  let origen=lug(m); let mo=m.match(/soy de ([a-z ]+)/); if(mo) origen=lug(mo[1]);
  let km=Math.round(distKm(origen,destino));
  A(`<b>🛶 Rafting en ${destino[1]}</b><br>Río Mendoza. Nivel 2-3, ideal familias.<br><br>📍 <b>Vos estás en ${origen[1]}:</b> te quedan ${km} km hasta ${destino[1]}. En auto aprox ${Math.max(1,Math.round(km/60))} hs.<br>🚌 Micro desde Terminal Ciudad a Potrerillos.<br>🚗 En auto: Ruta 82.${mapa(destino)}${cercaTxt(destino)}`, "ia"); return;
}
if(m.includes("dique")||m.includes("potrerillos")||m.includes("valle grande")||m.includes("carrizal")||m.includes("nihil")||m.includes("reyunos")){
  memoriaIntento="dique"; let l=lug(m); ultimoLugar=l[1];
  A(`<b>🏞️ ${l[1]}</b><br>Ideal para pasar el día, mate, foto y kayak.${mapa(l)}${cercaTxt(l)}${links(l)}`, "ia"); return;
}
if(m.includes("vino")||m.includes("malbec")||m.includes("torrontes")||m.includes("cabernet")||m.includes("sauvignon")||m.includes("chardonnay")||m.includes("merlot")||m.includes("pinot")||m.includes("blend")){
  memoriaIntento="vinos";
  if(m.includes("que vino es")||m.includes("que es")){
    let k=Object.keys(VINOS).find(k=>m.includes(k))||"torrontes"; let v=VINOS[k];
    A(`<b>${v[0]}</b><br>${v[1]}<br><br><b>${v[2]}</b><br><b>${v[3]}</b><br><b>${v[4]}</b><br><br>¿Querés probar este vino en Mendoza? Escribí: 'Hospedaje en Luján de Cuyo'`, "ia"); return;
  }
  A(`<b>🍷 Vinos de Mendoza</b><br>Tocá una hojita de cada variedad para ver su sabor, su hoja y su tiempo 👇`+hojas(), "ia"); return;
}
if(m.includes("paisaje")||m.includes("paisajes")){A(`<b>🏔️ Paisajes</b><br>• Dique Potrerillos - Montaña y agua<br>• Valle Grande - Cañón en San Rafael<br>• Penitentes - Nieve<br>• Cacheuta - Termas<br>Escribí el nombre y te doy GPS y distancia. Ej: 'Dique Valle Grande'`, "ia"); return;}
if(m.includes("donde ir")){A(`<b>📍 Donde ir?</b><br>🍷 Vino: Luján, Maipú<br>⛷️ Nieve: Penitentes, Las Leñas<br>🏞️ Río: San Rafael<br>🛶 Rafting: Potrerillos`+circulos(), "ia"); return;}
if(paso===1){datos.lugar=o;ultimoLugar=o;paso=2;A(`Perfecto! <b>${o}</b><br><b>Paso 2 de 4:</b> ¿Para cuándo? ¿Cuántos días?`, "ia"); return;}
if(paso===2){datos.fecha=o;paso=3;A(`Genial <b>${o}</b><br><b>Paso 3 de 4:</b> ¿Cuántas personas?`, "ia"); return;}
if(paso===3){datos.personas=o;paso=4;A(`Perfecto <b>${o}</b><br><b>Paso 4 de 4:</b> ¿Qué presupuesto tenés? Decí 'poco presupuesto' o 'tengo plata'`, "ia"); return;}
if(paso===4){datos.presupuesto=o;memoriaIntento="hospedaje";memoriaDatos={...datos, presupuesto:o};paso=0;let l=lug(datos.lugar);ultimoLugar=l[1];A(`Listo!<br>📍 <b>Lugar:</b> ${datos.lugar}<br>📅 <b>Fecha:</b> ${datos.fecha}<br>👥 <b>Personas:</b> ${datos.personas}<br>💰 <b>Presupuesto:</b> ${o}${links(l)}${mapa(l)}${cercaTxt(l)}<br><br>📍 <b>Seguís en ${l[1]}?</b> Tenés esto cerca tuyo.`, "ia"); return;}
if(m.includes("hospedaje")||m.includes("alquiler")){
  if(m.length<14){A(`<b>🏠 Hospedaje</b><br><b>Paso 1 de 4:</b> ¿Dónde querés alquilar?`, "ia");paso=1;return;}
  let l=lug(m);A(`Buena elección! <b>${l[1]}</b><br><b>Paso 2 de 4:</b> ¿Para cuándo?`, "ia");paso=2;return;
}
if(m.includes("hola")||m.includes("buenas")){A(`Buenas y santas persona bella, bienvenido/a a Joya, la página que te brinda toda la info de Mendoza!!!<br><br>¿Qué querés conocer hoy? Tocá un circulito 👇`+circulos(), "ia"); return;}
A(`No entendí bien, ¿podrías escribirme de nuevo? Gracias.<br>Ej: 'Hospedaje en Penitentes' o 'Vinos' o 'Donde ir'`+circulos(), "ia");
}
A(`Buenas y santas persona bella, bienvenido/a a Joya, la página que te brinda toda la info de Mendoza!!!<br><br>¿Qué querés conocer hoy? Tocá un circulito 👇`+circulos(), "ia");
document.getElementById("texto").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();enviar();}});
