(function(){
"use strict";
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
document.documentElement.classList.add("js");
/* Menu */
var M=$("#menu");$(".abre").onclick=function(){M.showModal()};$(".fecha").onclick=function(){M.close()};
M.addEventListener("click",function(e){if(e.target.closest("a"))M.close()});
/* Dúvidas */
$$(".q button").forEach(function(b){b.onclick=function(){var a=b.getAttribute("aria-expanded")==="true";$$(".q button").forEach(function(o){o.setAttribute("aria-expanded","false")});b.setAttribute("aria-expanded",String(!a))}});
/* Abas de procedimentos */
var T=$$("[role=tab]");
function aba(i,f){T.forEach(function(t,k){var s=k===i;t.setAttribute("aria-selected",String(s));t.tabIndex=s?0:-1;$("#"+t.getAttribute("aria-controls")).hidden=!s});if(f)T[i].focus()}
T.forEach(function(t,i){t.onclick=function(){aba(i)};t.onkeydown=function(e){var d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();aba((i+d+T.length)%T.length,1)}}});
if(T.length)aba(0);
/* Ficha do Google: hoje ou cuidada */
$$(".alt button").forEach(function(b){b.onclick=function(){$$(".alt button").forEach(function(o){o.setAttribute("aria-pressed",String(o===b))});$$(".g-alt .fi").forEach(function(f){f.classList.toggle("on",f.id===b.getAttribute("data-f"))})}});
/* Botão flutuante: some quando já há um botão igual na tela */
var fl=$("#flu"),al=$$("[data-cta]"),v=[];
if("IntersectionObserver" in window){var o=new IntersectionObserver(function(x){x.forEach(function(e){v[al.indexOf(e.target)]=e.isIntersecting});fl.classList.toggle("on",!v.some(Boolean))});al.forEach(function(a){o.observe(a)})}else fl.classList.add("on");
/* Atalho para as aberturas: troca o texto de uma mensagem do WhatsApp */
window.NC={$:$,$$:$$,calmo:matchMedia("(prefers-reduced-motion: reduce)").matches,zap:function(a,t){a.href=a.href.split("?")[0]+"?text="+encodeURIComponent(t)}};
})();

/* Abertura desta clínica */
(function(){var S=NC.$("#movel");if(!S)return;var P=NC.$$(".pc"),q=NC.$("#eq"),w=[1,3,2],R=[0,42,54,66,78],N=["olhos","pele","lábios"],a=0,b=0,va=0,vb=0,ta,tb,rod=false,X=300,Y=70,L=165,l=112;
function M(id,x1,y1,x2,y2){NC.$("#"+id).setAttribute("d","M"+x1.toFixed(1)+" "+y1.toFixed(1)+"L"+x2.toFixed(1)+" "+y2.toFixed(1))}
function por(i,x,y){P[i].setAttribute("transform","translate("+x.toFixed(1)+" "+y.toFixed(1)+")")}
function des(){var c=Math.cos(a),s=Math.sin(a),lx=X-L*c,ly=Y-L*s,rx=X+L*c,ry=Y+L*s;M("fz",X,innerWidth<900?4:-60,X,Y);M("b1",lx,ly,rx,ry);
 var ay=ly+170;M("f1",lx,ly,lx,ay);por(0,lx,ay+R[w[0]]);var py=ry+110,c2=Math.cos(b),s2=Math.sin(b),mx=rx-l*c2,my=py-l*s2,nx=rx+l*c2,ny=py+l*s2;M("f2",rx,ry,rx,py);M("b2",mx,my,nx,ny);M("f3",mx,my,mx,my+120);por(1,mx,my+120+R[w[1]]);M("f4",nx,ny,nx,ny+60);por(2,nx,ny+60+R[w[2]])}
function alvo(){ta=Math.max(-.36,Math.min(.36,(w[1]+w[2]-w[0])*.13));tb=Math.max(-.32,Math.min(.32,(w[2]-w[1])*.16))}
function anda(){va+=(ta-a)*.028;va*=.945;a+=va;vb+=(tb-b)*.036;vb*=.94;b+=vb;des();if(Math.abs(va)+Math.abs(vb)+Math.abs(ta-a)+Math.abs(tb-b)>.0008)requestAnimationFrame(anda);else{a=ta;b=tb;des();rod=false}}
function atual(ini){P.forEach(function(p,i){p.querySelector("circle").setAttribute("r",R[w[i]]);p.setAttribute("aria-label",N[i]+", tamanho "+w[i]+" de 4. Toque para mudar.")});alvo();if(!ini)q.textContent=ta===0&&tb===0?"Equilíbrio. Nada a mais, nada a menos.":w[1]!==w[2]?"Quase: pele e lábios precisam do mesmo peso.":w[0]>w[1]+w[2]?"Olhos demais. Tire um pouco dali.":"Agora falta peso nos olhos.";if(NC.calmo){a=ta;b=tb;des()}else if(!rod){rod=true;requestAnimationFrame(anda)}}
P.forEach(function(p,i){function t(){w[i]=w[i]%4+1;va+=.012*(i?1:-1);atual()}p.addEventListener("click",t);p.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();t()}})});des();atual(1)})();