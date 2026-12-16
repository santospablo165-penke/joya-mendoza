// JOYA - GENERICO PARA CUALQUIER LUGAR
let paso=0;
let datos={};
let ultimoLugar="Mendoza";
let memoriaLugar="";
let memoriaDias=0;
let memoriaPresupuesto="";

function norm(s){
return s.toLowerCase()
.normalize("NFD")
.replace(/[\u0300-\u036f]/g,"");
}
function distKm(a,b){
let R=6371;
let d1=(b[2]-a[2])*Math.PI/180;
let d2=(b[3]-a[3])*Math.PI/180;
let h=Math.sin(d1/2)*Math.sin(d1/2)
+Math.cos(a[2]*Math.PI/180)
*Math.cos(b[2]*Math.PI/180)
*Math.sin(d2/2)*Math.sin(d2/2);
return R*2*Math.asin(Math.sqrt(h));
}
const L=[
["mendoza","Ciudad de Mendoza",-32.8894,-68.8458,746],
["maipu","Maipu",-32.9806,-68.7856,787],
["lujan","Lujan de Cuyo",-33.0395,-68.8819,918],
["godoy cruz","Godoy Cruz",-32.9285,-68.8434,792],
["guaymallen","Guaymallen",-32.9021,-68.8275,705],
["las heras","Las Heras",-32.8511,-68.8428,705],
["lavalle","Lavalle",-32.7261,-68.5947,647],
["san martin","San Martin",-33.0814,-68.4686,650],
["junin","Junin",-33.1471,-68.7211,672],
["rivadavia","Rivadavia",-33.1917,-68.4661,657],
["san rafael","San Rafael",-34.6177,-68.3361,666],
["malargue","Malargue",-35.4747,-69.5849,1412],
["tunuyan","Tunuyan",-33.5772,-69.0146,874],
["tupungato","Tupungato",-33.3721,-69.1478,1053],
["san carlos","San Carlos",-33.7769,-69.0456,920],
["general alvear","General Alvear",-34.9741,-67.6874,465],
["la paz","La Paz",-33.4611,-67.5478,508],
["santa rosa","Santa Rosa",-33.2536,-68.1661,590],
["potrerillos","Potrerillos",-32.9508,-69.2161,1350],
["cacheuta","Cacheuta",-33.0158,-69.1161,1230],
["uspallata","Uspallata",-32.5911,-69.3461,1891],
["penitentes","Penitentes",-32.8411,-69.8431,2580],
["las lenas","Las Lenas",-35.1431,-70.0811,2240],
["valle grande","Valle Grande",-34.7661,-68.4331,800]
];
const TOP={
mendoza:["Malbec","El mas famoso"],
maipu:["Malbec","Bodegas centenarias"],
lujan:["Malbec","La cuna del Malbec"],
junin:["Patero","Vino casero en damajuana"],
san martin:["Bonarda","Fuerte y frutal"],
rivadavia:["Bonarda","Suave y facil"],
san rafael:["Cabernet","Intenso"],
malargue:["Malbec de altura","Fresco"],
tunuyan:["Malbec de altura","Elegante"],
tupungato:["Chardonnay","Blanco de altura"],
potrerillos:["Malbec","De montana"],
penitentes:["Vino caliente","Para la nieve"]
};
const DONDE={
mendoza:"Vinotecas del centro, calle Aristides.",
junin:"Fincas Patero en Junin, productores locales.",
san martin:"Vinotecas de San Martin centro.",
san rafael:"Bodegas de San Rafael centro.",
malargue:"Vinotecas de Malargue centro."
};
function A(t,q){
let c=document.getElementById("chat");
let d=document.createElement("div");
d.className="msg "+(q==="yo"?"yo":"ia");
d.innerHTML=t;
c.appendChild(d);
c.scrollTop=c.scrollHeight;
}
function menu(){
return "<br><br>¿Que te gusta?"
+"<br><button class='chip' onclick=\"poner('Me gusta el vino')\">🍷 Vino</button>"
+"<button class='chip' onclick=\"poner('Me gusta la montana')\">🏔️ Montaña</button>"
+"<button class='chip' onclick=\"poner('Me gusta la nieve')\">⛷️ Nieve</button>"
+"<button class='chip' onclick=\"poner('Me gusta el rio')\">🛶 Rio</button>"
+"<br><button class='chip' onclick=\"poner('Sorprendeme')\">✨ Sorprendeme</button>"
+"<br><button class='chip' onclick=\"poner('Hospedaje')\">🏠 Hospedaje</button>";
}
function poner(t){
document.getElementById("texto").value=t;
enviar();
}
function lug(m){
return L.find(x=>norm(m).includes(x[0]))||L[0];
}
function cercanos(l){
return L.filter(x=>distKm(l,x)<=50
&&x[0]!==l[0])
.sort((a,b)=>distKm(l,a)-distKm(l,b));
}
function dondeEn(c){
return DONDE[c]
||"Vinotecas y fincas locales en "
+ultimoLugar
+". Pregunta por Patero.";
}
function vinoCerca(l){
let cer=cercanos(l);
let t=TOP[l[0]]||TOP["mendoza"];
let txt="<br><br>🍷 <b>QUE PROBAR ACA CERCA?</b>"
+"<br>En <b>"+l[1]+"</b> el que mas se produce es "
+"<b>"+t[0]+"</b>. "+t[1]
+"<br>"+dondeEn(l[0]);
if(cer.length>0){
txt+="<br><br>📍 <b>A MENOS DE 50 KM:</b><br>"
+cer.map(c=>"• <b>"+c[1]+"</b> a "
+Math.round(distKm(l,c))+" km - "
+(TOP[c[0]]||TOP["mendoza"])[0]).join("<br>");
}
return txt;
}
function transporteDe(l){
let dC=Math.round(distKm(l,L[0]));
let dSR=Math.round(distKm(l,L[15]));
let aero="Aeropuerto El Plumerillo a "+dC+" km";
if(dSR<dC){
aero="Aeropuerto San Rafael a "+dSR+" km";
}
return "<br><br>🚍 <b>COMO LLEGAR A "
+l[1].toUpperCase()+"?</b>"
+"<br>🚌 Micro desde Terminal Ciudad, cada 1-2 hs."
+"<br>✈️ Avion: "+aero
+"<br>🚗 Auto: "+dC+" km desde Ciudad.";
}
function ahorroDe(l){
let dC=Math.round(distKm(l,L[0]));
if(dC<10){
return "<br><br>💰 Ya estas en Ciudad, no gastas en viajar.";
}
let remis=dC*2*900;
let micro=dC*2*90;
let nafta=Math.round(dC*2/12*1200);
return "<br><br>💰 <b>CUANTO TE AHORRAS EN "
+l[1].toUpperCase()+"?</b>"
+"<br>Si fueras a Ciudad ("+dC+" km):"
+"<br>Remis $"+remis.toLocaleString("es-AR")
+" - Micro $"+micro.toLocaleString("es-AR")
+" - Nafta $"+nafta.toLocaleString("es-AR")
+"<br>✅ Quedandote aca te ahorras eso."
+"<br>Hospedaje + vino + comida mas baratos.";
}
function horariosDe(l){
let dia=new Date().getDay();
let hoy="Hoy es Lunes a Viernes";
if(dia===6){hoy="Hoy es Sabado";}
if(dia===0){hoy="Hoy es Domingo";}
return "<br><br>🕐 <b>HORARIOS EN "
+l[1].toUpperCase()+" - "+hoy+"</b>"
+"<br>🏪 <b>Lun a Vie:</b> Vinotecas 9-13 y 17-21 hs."
+" Bodegas 10-18 hs con reserva."
+"<br>🛍️ <b>Sabado:</b> Vinotecas 9-13 y 17-21 hs."
+" Bodegas 10-18 hs. Fincas 9-19 hs."
+"<br>⛪ <b>Domingo:</b> Vinotecas centro 10-13 hs."
+" Bodegas muchas cerradas."
+" Fincas Patero 10-18 hs.";
}
function links(l){
let q=encodeURIComponent(l[1]+", Mendoza");
let a=encodeURIComponent(l[1]);
return "<br><br><a href='https://www.airbnb.com.ar/s/"
+a+"/homes' target='_blank'>🏠 Airbnb en "
+l[1]+"</a>"
+"<br><a href='https://www.booking.com/searchresults.es.html?ss="
+q+"' target='_blank'>🏨 Booking en "
+l[1]+"</a>"
+"<br><a href='https://maps.google.com/?q="
+q+"' target='_blank'>🗺️ Mapa de "
+l[1]+"</a>";
}
function enviar(){
let i=document.getElementById("texto");
let t=i.value.trim();
if(!t)return;
A(t,"yo");
i.value="";
setTimeout(()=>responder(t),200);
}
async function responder(o){
let m=norm(o);
if(m.includes("sorprendeme")){
A("Dale, te sorprendo ✨"
+"<br>Si te gusta el vino, anda a Lujan."
+"<br>Si te gusta la montana, anda a Potrerillos."
+"<br>Si te gusta la nieve, anda a Penitentes."
+"<br>¿Cual te tienta mas?", "ia");
return;
}
if(m.includes("me gusta el vino")){
A("Si te gusta el vino, no hace falta que sepas donde."
+"<br>Te recomiendo Lujan, Maipu o Junin para Patero."
+"<br>¿Donde estas parando ahora?"
+" Y te digo cual tenes mas cerca, sin viajar 70 km.", "ia");
return;
}
if(m.includes("me gusta la montana")){
A("Si te gusta la montana, Potrerillos y Cacheuta son hermosos."
+"<br>¿Donde estas parando ahora?", "ia");
return;
}
if(m.includes("me gusta la nieve")){
A("Si te gusta la nieve, Penitentes y Las Lenas."
+"<br>¿Donde estas parando ahora?", "ia");
return;
}
if(m.includes("me gusta el rio")){
A("Si te gusta el rio, Valle Grande y Potrerillos."
+"<br>¿Donde estas parando ahora?", "ia");
return;
}
if(m.includes("me quedo")){
let n=parseInt(m.replace(/[^0-9]/g,""))||3;
if(m.includes("finde")){n=3;}
memoriaDias=n;
let l=lug(memoriaLugar||ultimoLugar);
let txt="Perfecto, te quedas "+n+" dias en "+l[1]+".";
if(n<=2){
txt+="<br>✅ Como te quedas poco, solo te muestro a menos de 50 km."
+" No vale la pena viajar 70 km por un vino.";
}else{
txt+="<br>🎉 Como te quedas "+n+" dias, primero disfruta lo de aca,"
+" y el dia 3 si queres te armo excursion mas lejos.";
}
A(txt+vinoCerca(l)+horariosDe(l),"ia");
return;
}
if(m.includes("tengo plata")||m.includes("mucho presupuesto")){
memoriaPresupuesto="alto";
let l=lug(memoriaLugar||ultimoLugar);
A("Buenisimo, si tenes disponibilidad te armo algo mejor aca cerca primero."
+vinoCerca(l)+horariosDe(l),"ia");
return;
}
if(m.includes("poco presupuesto")||m.includes("poco dinero")||m.includes("barato")||m.includes("tenemos muy poco")){
memoriaPresupuesto="bajo";
let l=lug(memoriaLugar||ultimoLugar);
A("Tranquilo, te cuido el bolsillo."
+" Solo lugares cerca, baratos, Patero en finca."
+vinoCerca(l)+horariosDe(l),"ia");
return;
}
if(paso===1){
datos.lugar=o;
ultimoLugar=o;
memoriaLugar=o;
paso=2;
A("Perfecto! <b>"+o+"</b>"
+"<br><b>Paso 2 de 4:</b> ¿Para cuando? ¿Cuantos dias te quedas?","ia");
return;
}
if(paso===2){
datos.fecha=o;
paso=3;
A("Genial <b>"+o+"</b>"
+"<br><b>Paso 3 de 4:</b> ¿Cuantas personas?","ia");
return;
}
if(paso===3){
datos.personas=o;
paso=4;
A("Perfecto <b>"+o+"</b>"
+"<br><b>Paso 4 de 4:</b> ¿Que presupuesto tenes?"
+" Podes decir 'poco presupuesto' o 'tengo plata'","ia");
return;
}
if(paso===4){
datos.presupuesto=o;
paso=0;
let l=lug(datos.lugar);
ultimoLugar=l[1];
memoriaLugar=l[1];
let cer=cercanos(l);
let cerTxt="";
if(cer.length>0){
cerTxt="<br><br>📍 <b>Cerca de "+l[1]
+" (menos de 50 km):</b> "
+cer.map(c=>c[1]+" ("+Math.round(distKm(l,c))+" km)").join(", ");
}
A("Listo!"
+"<br>📍 <b>Lugar:</b> "+datos.lugar
+"<br>📅 <b>Fecha:</b> "+datos.fecha
+"<br>👥 <b>Personas:</b> "+datos.personas
+"<br>💰 <b>Presupuesto:</b> "+o
+links(l)+cerTxt+vinoCerca(l)
+transporteDe(l)+ahorroDe(l)+horariosDe(l)
+"<br><br>📍 <b>Seguis en "+l[1]+"?</b>"
+" Si seguis ahi, tenes estos lugares cerca."
+menu(),"ia");
return;
}
if(m.includes("rafting")){
A("<b>🛶 Rafting en Potrerillos</b>"
+"<br>Rio Mendoza. Nivel 2-3, ideal familias."
+" 1 hora desde Ciudad.","ia");
return;
}
if(m.includes("vino")||m.includes("patero")||m.includes("malbec")||m.includes("bonarda")){
let l=lug(m);
if(m.includes("en ")){
ultimoLugar=l[1];
memoriaLugar=l[1];
}
A(vinoCerca(l)+horariosDe(l),"ia");
return;
}
if(m.includes("hospedaje")||m.includes("alquiler")){
if(m.length<12){
A("<b>🏠 Hospedaje</b>"
+"<br><b>Paso 1 de 4:</b> ¿Donde queres alquilar?","ia");
paso=1;
return;
}
let l=lug(m);
datos.lugar=l[1];
ultimoLugar=l[1];
memoriaLugar=l[1];
A("Buena eleccion! <b>"+l[1]+"</b>"
+"<br><b>Paso 2 de 4:</b> ¿Para cuando?","ia");
paso=2;
return;
}
if(m.includes("donde ir")){
A("<b>📍 Donde ir?</b>"
+"<br>🍷 Vino: Lujan, Maipu"
+"<br>⛷️ Nieve: Penitentes, Las Lenas"
+"<br>🏞️ Rio: San Rafael"
+"<br>🛶 Rafting: Potrerillos","ia");
return;
}
if(m.includes("hora")){
let h=new Date().toLocaleTimeString("es-AR",
{timeZone:"America/Argentina/Mendoza",
hour:"2-digit",minute:"2-digit",hour12:false});
A("En Mendoza ahora son las <b>"+h+"</b>.","ia");
return;
}
if(m.includes("hola")||m.includes("buenas")){
A("Hablame y te recomiendo la inmensidad de Mendoza ✨"
+"<br>No hace falta que sepas donde ir, yo te descubro el lugar."
+"<br>¿Que te gusta? Toca un circulito 👇"
+menu(),"ia");
return;
}
A("No entendi, escribime de nuevo."
+"<br>Ej: 'Me gusta el vino' o 'Sorprendeme'"
+menu(),"ia");
}
A("Buenas y santas persona bella ✨"
+"<br><br>Hablame y te recomiendo la inmensidad de Mendoza."
+"<br>No hace falta que sepas donde ir, yo te descubro el lugar."
+menu(),"ia");
document.getElementById("texto")
.addEventListener("keydown",e=>{
if(e.key==="Enter"){
e.preventDefault();
enviar();
}
});
// ARRANQUE SEGURO
window.enviar=enviar;
window.poner=poner;
document.addEventListener("DOMContentLoaded",()=>{
let inp=document.getElementById("texto");
if(inp){
inp.addEventListener("keydown",e=>{
if(e.key==="Enter"){
e.preventDefault();
enviar();
}
});
}
A("Buenas y santas persona bella ✨"
+"<br><br>Hablame y te recomiendo la inmensidad de Mendoza."
+"<br>No hace falta que sepas donde ir, yo te descubro el lugar."
+menu(),"ia");
});