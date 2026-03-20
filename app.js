let contas=JSON.parse(localStorage.getItem("contas"))||[];
let investimentos=JSON.parse(localStorage.getItem("invest"))||[];

let nome=localStorage.getItem("nome")||"";
let salario=localStorage.getItem("salario")||0;
let numero=localStorage.getItem("numero")||"";
let meta=localStorage.getItem("meta")||0;

const elNome=document.getElementById("nome");
const elSalario=document.getElementById("salario");
const elNumero=document.getElementById("numero");
const elMeta=document.getElementById("meta");

elNome.value=nome;
elSalario.value=salario;
elNumero.value=numero;
elMeta.value=meta;

// SALVAR AUTOMÁTICO
elNome.oninput=e=>{nome=e.target.value;localStorage.setItem("nome",nome);}
elSalario.oninput=e=>{salario=Number(e.target.value)||0;localStorage.setItem("salario",salario);update();}
elNumero.oninput=e=>{numero=e.target.value;localStorage.setItem("numero",numero);}
elMeta.oninput=e=>{meta=Number(e.target.value)||0;localStorage.setItem("meta",meta);update();}

function vibrar(){
if(navigator.vibrate)navigator.vibrate(30);
}

function salvar(){
localStorage.setItem("contas",JSON.stringify(contas));
localStorage.setItem("invest",JSON.stringify(investimentos));
}

function addConta(){
vibrar();
contas.push({nome:"Nova conta",valor:0,pago:false});
salvar();
render();

setTimeout(()=>{
document.getElementById("contas").lastChild.scrollIntoView({behavior:"smooth"});
},200);
}

function addInvest(){
vibrar();
investimentos.push({nome:"Investimento",valor:0});
salvar();
renderInvest();

setTimeout(()=>{
document.getElementById("invest").lastChild.scrollIntoView({behavior:"smooth"});
},200);
}

function render(){
let div=document.getElementById("contas");
div.innerHTML="";

contas.forEach((c,i)=>{
let d=document.createElement("div");
d.className="item";

d.innerHTML=`
<input value="${c.nome}" oninput="contas[${i}].nome=this.value;salvar()">
<input type="number" value="${c.valor}" oninput="contas[${i}].valor=this.value;salvar();update()">
<button onclick="contas[${i}].pago=!contas[${i}].pago;salvar();render()">
${c.pago?"Desmarcar":"Pagar"}
</button>
<button class="remover" onclick="contas.splice(${i},1);salvar();render()">Remover</button>
`;

div.appendChild(d);
});

update();
}

function renderInvest(){
let div=document.getElementById("invest");
div.innerHTML="";

investimentos.forEach((inv,i)=>{
let d=document.createElement("div");
d.className="item";

d.innerHTML=`
<input value="${inv.nome}" oninput="investimentos[${i}].nome=this.value;salvar()">
<input type="number" value="${inv.valor}" oninput="investimentos[${i}].valor=this.value;salvar();update()">
<button class="remover" onclick="investimentos.splice(${i},1);salvar();renderInvest()">Remover</button>
`;

div.appendChild(d);
});

update();
}

let chart;

function update(){
let gasto=0,invTotal=0;

contas.forEach(c=>{if(!c.pago)gasto+=Number(c.valor)||0;});
investimentos.forEach(i=>invTotal+=Number(i.valor)||0);

let saldo=salario-gasto;
let livre=salario-gasto-invTotal;

document.getElementById("gasto").innerText=gasto;
document.getElementById("investido").innerText=invTotal;
document.getElementById("livre").innerText=livre;
document.getElementById("saldo").innerText="R$ "+saldo;

let alerta=document.getElementById("alerta");

if(saldo<0){
alerta.innerText="⚠️ Negativo!";
alerta.style.background="red";
}else{
alerta.innerText="✅ OK";
alerta.style.background="green";
}

document.getElementById("metaInfo").innerText=
livre>=meta?"Meta batida 🎉":`Faltam R$ ${meta-livre}`;

let ctx=document.getElementById("grafico");

if(chart)chart.destroy();

chart=new Chart(ctx,{
type:"doughnut",
data:{
labels:["Gastos","Investimentos"],
datasets:[{data:[gasto,invTotal]}]
}
});
}

function extrato(){
vibrar();

let txt=`📊 EXTRATO\n👤 ${nome}\n💰 ${salario}\n\n`;

contas.forEach(c=>txt+=`${c.nome} - ${c.valor}\n`);
investimentos.forEach(i=>txt+=`${i.nome} - ${i.valor}\n`);

window.open("https://wa.me/55"+numero+"?text="+encodeURIComponent(txt));
}

function gerarPDF(){
vibrar();

const {jsPDF}=window.jspdf;
let doc=new jsPDF();

doc.text("SaldoZen Premium",10,10);
doc.text(`Nome: ${nome}`,10,20);

doc.save("extrato.pdf");
}

function toggleTema(){
document.body.classList.toggle("light");
}

// SPLASH
window.onload=()=>{
setTimeout(()=>{
document.getElementById("splash").classList.add("fade");
},1200);
}

render();
renderInvest();