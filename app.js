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