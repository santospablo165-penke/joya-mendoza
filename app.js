const L=[
["capital","Ciudad de Mendoza",-32.89,-68.84,746],
["godoy","Godoy Cruz",-32.92,-68.84,750],
["guaymallen","Guaymallen",-32.9,-68.79,660],
["las heras","Las Heras",-32.85,-68.83,720],
["lujan","Lujan de Cuyo",-33.04,-68.88,918],
["maipu","Maipu",-32.98,-68.79,715],
["lavalle","Lavalle",-32.72,-68.59,650],
["san martin","San Martin",-33.07,-68.47,653],
["junin","Junin",-33.13,-68.72,658],
["rivadavia","Rivadavia",-33.19,-68.46,658],
["santa rosa","Santa Rosa",-33.44,-68.16,609],
["la paz","La Paz",-33.46,-67.55,504],
["tunuyan","Tunuyan",-33.57,-69.01,874],
["tupungato","Tupungato",-33.37,-69.15,1072],
["san carlos","San Carlos",-33.77,-69.04,928],
["san rafael","San Rafael",-34.61,-68.33,666],
["alvear","General Alvear",-35,-67.7,465],
["malargue","Malargue",-35.47,-69.58,1416],
["penitentes","Penitentes",-32.84,-69.84,2580],
["uspallata","Uspallata",-32.59,-69.34,1891],
["potrerillos","Potrerillos",-32.95,-69.21,1350],
["cacheuta","Cacheuta",-33.02,-69.11,1238],
["las lenas","Las Lenas",-35.14,-70.08,2240],
["aconcagua","Aconcagua",-32.65,-70.01,6962]
];
const TOP={
malargue:["Malbec de altura",
"En Malargue por el frio y altura el que mas se produce es Malbec de altura."],
"san rafael":["Bonarda",
"En San Rafael el que mas se produce es Bonarda. Despues Malbec y Patero."],
lujan:["Malbec",
"En Lujan el que mas se produce es Malbec. Cuna del Malbec."],
maipu:["Malbec",
"En Maipu el que mas se produce es Malbec, luego Bonarda y Patero."],
tunuyan:["Malbec de altura",
"En Tunuyan el que mas se produce es Malbec de altura."],
tupungato:["Malbec de altura",
"En Tupungato el que mas se produce es Malbec de altura."],
"san martin":["Vino Patero",
"En San Martin el que mas se consume es Vino Patero, en damajuana."],
rivadavia:["Vino Patero",
"En Rivadavia el que mas se consume es Vino Patero."],
junin:["Vino Patero",
"En Junin el que mas se consume es Vino Patero."],
capital:["Malbec",
"En Ciudad lo que mas se consume es Malbec en bares."],
godoy:["Malbec",
"En Godoy Cruz lo que mas se consume es Malbec."],
"las heras":["Malbec",
"En Las Heras lo que mas se consume es Malbec."],
guaymallen:["Malbec",
"En Guaymallen lo que mas se consume es Malbec."],
"san carlos":["Malbec de altura",
"En San Carlos el que mas se produce es Malbec de altura."],
alvear:["Vino Patero",
"En Alvear el que mas se consume es Vino Patero."],
"la paz":["Vino Patero",
"En La Paz el que mas se consume es Vino Patero."],
"santa rosa":["Vino Patero",
"En Santa Rosa el que mas se consume es Vino Patero."],
penitentes:["Malbec",
"En Penitentes lo que mas se toma es Malbec."],
uspallata:["Malbec",
"En Uspallata lo que mas se toma es Malbec."],
potrerillos:["Malbec",
"En Potrerillos lo que mas se toma es Malbec."],
cacheuta:["Malbec",
"En Cacheuta lo que mas se toma es Malbec."],
"las lenas":["Malbec",
"En Las Lenas lo que mas se toma es Malbec."],
aconcagua:["Malbec",
"En Aconcagua lo que mas se toma es Malbec."]
};
const DONDE={
malargue:"Donde en Malargue? Vinoteca Malargue Av. San Martin. Bares Av. San Martin. Patero en puestos ruta a Las Lenas.",
"san rafael":"Donde en San Rafael? Bianchi Ruta 143. La Abeja Av. Yrigoyen. Patero en Cuadro Nacional.",
lujan:"Donde en Lujan? Catena Zapata. Achaval Ferrer. Bares Chacras de Coria.",
maipu:"Donde en Maipu? Trapiche. Zuccardi. Bares centro Maipu.",
"san martin":"Donde en San Martin? Vinotecas Av. Espana. Patero en Palmira y Buen Orden.",
capital:"Donde en Ciudad? Mr Wines Av. Sarmiento. Bares Av. Aristides. Patero en Mercado Central."
};
const V={
malbec:["Malbec - Tinto",
"Ciruela, mora, violeta y chocolate.",
"Hoja grande, 5 lobulos.",
"Cosecha marzo-abril.",
"Francia. Mejor: Lujan y Valle de Uco."],
sauvignon:["Sauvignon Blanc - Blanco",
"Pomelo, maracuya, pasto cortado.",
"Hoja mediana, 5 lobulos.",
"Cosecha feb-marzo.",
"Loira, Francia."],
chardonnay:["Chardonnay - Blanco",
"Manzana verde, limon, manteca.",
"Hoja mediana, redonda.",
"Cosecha feb-marzo.",
"Borgona, Francia."],
torrontes:["Torrontes - Blanco",
"Jazmin, rosas, durazno.",
"Hoja mediana, 5 lobulos.",
"Cosecha feb-marzo.",
"Argentina."],
"cabernet sauvignon":["Cabernet Sauvignon - Tinto",
"Cassis, pimiento, cedro.",
"Hoja mediana, 5 lobulos.",
"Cosecha abril-mayo.",
"Burdeos, Francia."],
merlot:["Merlot - Tinto",
"Cereza, ciruela, chocolate.",
"Hoja mediana, redonda.",
"Cosecha marzo.",
"Burdeos, Francia."],
"pinot noir":["Pinot Noir - Tinto",
"Frutilla, cereza, rosas.",
"Hoja pequena, 3 lobulos.",
"Cosecha feb-marzo.",
"Borgona, Francia."],
blend:["Blend - Mezcla",
"Mezcla de 2 o mas cepas.",
"Varias hojas.",
"3-5 anios.",
"Burdeos, Francia."],
patero:["Vino Patero - Casero",
"Vino hecho en casa, pisado a pie.",
"Hoja de uva criolla, grande.",
"Se hace en vendimia feb-marzo.",
"Mendoza, tradicion de abuelos."]
};
const RAFTING="Rafting en Potrerillos. Rio Mendoza. Empresas: Argentina Rafting Ruta 82, Potrerillos Rafting al lado del dique, Andes Rafting frente al lago. Desde $35.000 por persona, 1 hora y media. Desde 6 anios. Mejor horario 10 a 17 hs.";
let paso=0;
let datos={lugar:"",fecha:"",personas:"",presupuesto:""};
let ultimoLugar="Mendoza";
let ultimaClave="malargue";
function A(t,c,f){
let ch=document.getElementById("chat");
let d=document.createElement("div");
d.className="msg "+c;
d.innerHTML=t;
if(c==="ia"&&f!==false){
let fe=document.createElement("div");
fe.className="feed";
fe.innerHTML="<span onclick='feedback(this,1)'>👍 Me sirvio</span><span onclick='feedback(this,0)'>👎 No me sirvio</span>";
d.appendChild(fe);
}
ch.appendChild(d);
d.scrollIntoView();
}
function feedback(e,ok){
e.parentNode.innerHTML=ok?"Gracias ❤️":"Gracias, voy a mejorar 🙏";
}
function enviarTexto(t){
document.getElementById("texto").value=t;
enviar();
}
function menu(){
return "<div class='menu'>"
+"<div class='circulo' onclick='enviarTexto(\"Vinos\")'>🍷<span>Vinos</span></div>"
+"<div class='circulo' onclick='enviarTexto(\"Hospedaje\")'>🏠<span>Hospedaje</span></div>"
+"<div class='circulo' onclick='enviarTexto(\"Paisajes\")'>🏔️<span>Paisajes</span></div>"
+"<div class='circulo' onclick='enviarTexto(\"Donde ir\")'>📍<span>Donde ir</span></div>"
+"</div>";
}
function hojas(){
return "<div class='hojas'>"
+"<div class='hoja' onclick='enviarTexto(\"Que vino es el Malbec?\")'>🍇<span>Malbec</span></div>"
+"<div class='hoja' onclick='enviarTexto(\"Que vino es el Sauvignon Blanc?\")'>🍃<span>Sauvignon</span></div>"
+"<div class='hoja' onclick='enviarTexto(\"Que vino es el Chardonnay?\")'>🍃<span>Chardonnay</span></div>"
+"<div class='hoja' onclick='enviarTexto(\"Que vino es el Torrontes?\")'>🌸<span>Torrontes</span></div>"
+"<div class='hoja' onclick='enviarTexto(\"Que vino es el Cabernet Sauvignon?\")'>🍇<span>Cabernet</span></div>"
+"<div class='hoja' onclick='enviarTexto(\"Que vino es el Merlot?\")'>🍒<span>Merlot</span></div>"
+"<div class='hoja' onclick='enviarTexto(\"Que vino es el Pinot Noir?\")'>🌹<span>Pinot Noir</span></div>"
+"<div class='hoja' onclick='enviarTexto(\"Que es un Blend?\")'>🍷<span>Blend</span></div>"
+"<div class='hoja' onclick='enviarTexto(\"Que vino es el Patero?\")'>🏠<span>Patero</span></div>"
+"</div>";
}
function chips(){
return "<div class='chips'>"
+"<span class='chip' onclick='enviarTexto(\"Hospedaje en Penitentes\")'>🏔️ Penitentes</span>"
+"<span class='chip' onclick='enviarTexto(\"Hospedaje en San Rafael\")'>🏞️ San Rafael</span>"
+"<span class='chip' onclick='enviarTexto(\"Hospedaje en Malargue\")'>⛷️ Malargue</span>"
+"<span class='chip' onclick='enviarTexto(\"Rafting en Potrerillos\")'>🛶 Rafting</span>"
+"</div>";
}
function enviar(){
let i=document.getElementById("texto");
let t=i.value.trim();
if(!t) return;
A(t,"yo",false);
i.value="";
setTimeout(()=>responder(t),200);
}
function lug(m){
return L.find(x=>m.includes(x[0]))||L[0];
}
function vin(m){
let k=Object.keys(V).find(k=>m.includes(k));
return k?V[k]:null;
}
function links(l){
let q=encodeURIComponent(l[1]+", Mendoza, Argentina");
let a=encodeURIComponent(l[1]);
return "<br><br><a href='https://www.airbnb.com.ar/s/"+a+"/homes' target='_blank'>🏠 Ver Airbnb en "+l[1]+"</a>"
+"<br><a href='https://www.booking.com/searchresults.es.html?ss="+q+"' target='_blank'>🏨 Ver Booking en "+l[1]+"</a>"
+"<br><a href='https://maps.google.com/?q="+q+"' target='_blank'>🗺️ Ver Mapa de "+l[1]+"</a>";
}
function dondeEn(c){
return DONDE[c]||"Vinotecas del centro de "+ultimoLugar+". Patero en productores locales en damajuana.";
}
function topVinoDe(c,n){
let t=TOP[c]||TOP["malargue"];
return "<br><br>🍷 <b>Que vino probar en "+n+"?</b><br>En <b>"+n+"</b> el que mas se produce es <b>"+t[0]+"</b>.<br>"+t[1]+"<br><br>"+dondeEn(c);
}
async function clima(l){
A("Buscando grados en vivo en "+l[1]+"...","ia");
try{
let r=await fetch("https://api.open-meteo.com/v1/forecast?latitude="+l[2]+"&longitude="+l[3]+"&current=temperature_2m");
let j=await r.json();
let c=j.current.temperature_2m;
let f=(c*9/5+32).toFixed(1);
A("En <b>"+l[1]+"</b> ahora hace:<br><b>"+c+"°C</b><br><b>"+f+"°F</b>","ia");
}catch(e){
A("No pude traer los grados.","ia");
}
}
async function responder(o){
let m=o.toLowerCase();
m=m.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
if(paso===1){
datos.lugar=o;
ultimoLugar=o;
ultimaClave=lug(o.toLowerCase())[0];
paso=2;
A("Perfecto! <b>"+o+"</b><br><br><b>Paso 2 de 4:</b> Para cuando?","ia");
return;
}
if(paso===2){
datos.fecha=o;
paso=3;
A("Genial <b>"+o+"</b><br><br><b>Paso 3 de 4:</b> Cuantas personas?","ia");
return;
}
if(paso===3){
datos.personas=o;
paso=4;
A("Perfecto <b>"+o+"</b><br><br><b>Paso 4 de 4:</b> Que presupuesto tenes?","ia");
return;
}
if(paso===4){
datos.presupuesto=o;
paso=0;
let l=lug(datos.lugar.toLowerCase());
ultimoLugar=l[1];
ultimaClave=l[0];
A("Listo!<br>📍 <b>Lugar:</b> "+datos.lugar+"<br>📅 <b>Fecha:</b> "+datos.fecha+"<br>👥 <b>Personas:</b> "+datos.personas+"<br>💰 <b>Presupuesto:</b> "+o+links(l)+topVinoDe(l[0],l[1])+"<br><br>✅ <b>Buscar en otro lugar?</b>"+chips(),"ia");
return;
}
let l=lug(m);
let v=vin(m);
if(m.includes("rafting")||m.includes("balsa")||m.includes("kayak")){
A("<b>🛶 Rafting en Potrerillos</b><br>"+RAFTING+"<br><br><a href='https://maps.google.com/?q=Rafting+Potrerillos' target='_blank'>Ver rafting en Potrerillos</a>","ia");
return;
}
if(m.includes("produce mas")||m.includes("se produce")||m.includes("mas consumido")||m.includes("que vino se")||m.includes("donde conseguir")){
let c=l[0];
ultimoLugar=l[1];
ultimaClave=c;
let t=TOP[c];
A("🍷 <b>Que vino probar en "+l[1]+"?</b><br>El que mas se produce es <b>"+t[0]+"</b>.<br>"+t[1]+"<br><br>"+dondeEn(c),"ia");
return;
}
if((m.includes("vino")||m.includes("vinos"))&&m.includes(" en ")){
ultimoLugar=l[1];
ultimaClave=l[0];
let t=TOP[l[0]];
A("<b>🍷 Vinos en "+l[1]+"</b><br>El que mas se produce es <b>"+t[0]+"</b>.<br>"+t[1]+"<br><br>"+dondeEn(l[0])+hojas(),"ia");
return;
}
let es=/(clima|grados|temperatura|frio|calor|llueve)/.test(m);
let al=/(altura|altitud|msnm|nivel del mar)/.test(m);
let vi=/(vino|wine|blend|organico|hoja|cepa|tintos|blancos|patero)/.test(m)||v;
if(m==="vinos"){
A("<b>🍷 Vinos</b><br>Toca una hojita 👇"+hojas(),"ia");
return;
}
if(m.includes("hospedaje")&&m.length<12){
A("<b>🏠 Hospedaje</b><br><b>Paso 1 de 4:</b> Donde queres alquilar?"+chips(),"ia");
paso=1;
return;
}
if(m.includes("paisaje")){
A("<b>🏔️ Paisajes</b><br>Penitentes, Potrerillos, Valle Grande, Las Lenas, Puente del Inca, Aconcagua","ia");
return;
}
if(m.includes("donde ir")){
A("<b>📍 Donde ir?</b><br>🍷 Vino: Lujan, Maipu<br>⛷️ Nieve: Penitentes, Las Lenas<br>🏞️ Rio: San Rafael<br>🛶 Rafting: Potrerillos","ia");
return;
}
if(m.includes("reservar")){
A("Dale! <b>Paso 1 de 4:</b> Donde queres hospedarte?","ia");
paso=1;
return;
}
if(al){
if(/(todas|18|lista)/.test(m)){
let s=L.slice(0,18).sort((a,b)=>b[4]-a[4]).map(x=>"🏔️ <b>"+x[1]+":</b> "+x[4]+" msnm").join("<br>");
A("<b>ALTURA - 18 DEPARTAMENTOS</b><br>"+s,"ia");
}else{
A("<b>"+l[1]+"</b><br>Altura: <b>"+l[4]+" metros</b>","ia");
}
return;
}
if(vi){
if(v){
A("<b>"+v[0]+"</b><br>"+v[1]+"<br><br><b>HOJA:</b> "+v[2]+"<br><b>TIEMPO:</b> "+v[3]+"<br><b>ORIGEN:</b> "+v[4]+"<br><br><b>Donde probarlo en "+ultimoLugar+"?</b><br>"+dondeEn(ultimaClave),"ia");
return;
}
A("<b>🍷 Vinos</b><br>Toca una hojita 👇"+hojas(),"ia");
return;
}
if(es){
await clima(l);
return;
}
if(/(hospedaje|alquiler|alquilar)/.test(m)){
let ld=lug(m);
ultimoLugar=ld[1];
ultimaClave=ld[0];
if(m.includes("penitentes")||m.includes("san rafael")||m.includes("malargue")||m.includes("lujan")||m.includes("tunuyan")||m.includes("tupungato")||m.includes("maipu")||m.includes("san martin")||m.includes("rivadavia")||m.includes("uspallata")||m.includes("potrerillos")||m.includes("cacheuta")||m.includes("junin")||m.includes("capital")){
A("Buena eleccion! <b>"+ld[1]+"</b><br><br><b>Paso 2 de 4:</b> Para cuando?","ia");
datos.lugar=ld[1];
paso=2;
return;
}
A("Dale! <b>Paso 1 de 4:</b> Donde queres hospedarte?"+chips(),"ia");
paso=1;
return;
}
if(m.includes("hora")){
let h=new Date().toLocaleTimeString("es-AR",{timeZone:"America/Argentina/Mendoza",hour:"2-digit",minute:"2-digit",hour12:false});
A("En Mendoza ahora son las <b>"+h+"</b>.","ia");
return;
}
if(m.includes("chiste")){
A("Que le dice una uva a otra? No me pises que me haces vino!","ia");
return;
}
if(/(hola|hello|buenas)/.test(m)){
A("Buenas y santas persona bella, bienvenido/a a la página que te brinda toda la información de Mendoza!!!<br><br>Que queres conocer hoy? Toca un circulito 👇"+menu(),"ia");
return;
}
A("No entendi, escribime de nuevo.<br>Ej: 'Hospedaje en Penitentes' o 'Vinos' o 'Rafting'"+menu(),"ia");
}
A("Buenas y santas persona bella, bienvenido/a a la página que te brinda toda la información de Mendoza!!!<br><br>Que queres conocer hoy? Toca un circulito 👇"+menu(),"ia");
document.getElementById("texto").addEventListener("keydown",e=>{
if(e.key==="Enter"){e.preventDefault();enviar();}
});