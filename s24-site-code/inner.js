// skm-extras-js
try{(function(){var d=document,P=[['wagner-machine-company','WMC Lathe Parts Catcher'],['big-hero-6-microbots','Big Hero 6 Microbots'],['couch-car','Couch Car'],['uiuc-mechathon','UIUC Mechathon'],['terratrek','TerraTrek'],['automatic-smores-machine','Automatic S’mores Machine'],['ironing-board-pegboard','Ironing Board Pegboard'],['ftc-robot-clark','FTC Robot: Clark'],['business-beacon','Business Beacon'],['ftc-robot-arlo','FTC Robot: Arlo'],['participro','ParticiPro']];
function link(p,c,t){var a=d.createElement('a');a.href='/'+p[0]+'/';a.className=c;if(t){var s=d.createElement('small');s.textContent=t;a.appendChild(s)}a.appendChild(d.createTextNode(p[1]));return a}
function nav(root){var here=location.pathname.split('/').filter(Boolean).pop(),i=P.findIndex(function(p){return p[0]===here});if(i===-1)return;var n=d.createElement('nav');n.className='skm-pn';n.setAttribute('aria-label','More projects');if(P[i-1])n.appendChild(link(P[i-1],'skm-prev','← Previous'));n.appendChild(link(['projects','All projects'],'skm-all',''));if(P[i+1])n.appendChild(link(P[i+1],'skm-next','Next →'));root.appendChild(n)}
function zoom(root){if(!window.HTMLDialogElement)return;var box=d.createElement('dialog'),im=d.createElement('img'),L=[],at=0,sx=null,sy=0;box.className='skm-box';box.setAttribute('aria-label','Enlarged image');
function btn(c,t,l,f){var b=d.createElement('button');b.type='button';b.className='skm-x '+c;b.textContent=t;b.setAttribute('aria-label',l);b.addEventListener('click',f);box.appendChild(b);return b}
btn('skm-close','×','Close',function(){box.close()});var pv=btn('skm-pv','‹','Previous image',function(){show(at-1)}),nx=btn('skm-nx','›','Next image',function(){show(at+1)});var ct=d.createElement('p');ct.className='skm-ct';ct.setAttribute('aria-live','polite');box.appendChild(ct);box.appendChild(im);d.body.appendChild(box);
function big(){return Math.max(im.naturalWidth-im.clientWidth,0)}
function show(i){at=(i+L.length)%L.length;box.classList.remove('skm-full');im.classList.remove('skm-fit');im.onload=function(){im.classList.toggle('skm-fit',big()===0)};im.src=L[at].src;im.alt=L[at].alt;ct.textContent=(at+1)+' / '+L.length;if(L.length>1)[1,L.length-1].forEach(function(k){(new Image()).src=L[(at+k)%L.length].src})}
box.addEventListener('close',function(){d.documentElement.style.overflow='';im.removeAttribute('src')});
box.addEventListener('keydown',function(e){if(L.length===1)return;if(e.key==='ArrowLeft'){e.preventDefault();show(at-1)}if(e.key==='ArrowRight'){e.preventDefault();show(at+1)}});
box.addEventListener('touchstart',function(e){sx=e.touches.length===1?e.touches[0].clientX:null;sy=e.touches[0].clientY},{passive:true});
box.addEventListener('touchend',function(e){if(sx===null||L.length===1||box.classList.contains('skm-full'))return;var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;sx=null;if(Math.abs(dx)>50){if(Math.abs(dx)>Math.abs(dy)*1.5)show(dx>0?at-1:at+1)}},{passive:true});
box.addEventListener('click',function(e){if(e.target===box){box.close();return}if(e.target!==im)return;if(box.classList.contains('skm-full')){box.classList.remove('skm-full');return}if(big()===0){box.close();return}box.classList.add('skm-full');box.scrollTo((box.scrollWidth-box.clientWidth)/2,(box.scrollHeight-box.clientHeight)/2)});
root.querySelectorAll('.wp-block-image img').forEach(function(g){var a=g.closest('a');if(a){if(!/\.(png|jpe?g|webp|gif)$/i.test(a.getAttribute('href')||''))return}var t=a||g,n=L.length;L.push({src:a?a.href:g.src,alt:g.alt});g.classList.add('skm-zoom');function go(e){e.preventDefault();pv.hidden=nx.hidden=ct.hidden=L.length===1;show(n);d.documentElement.style.overflow='hidden';box.showModal()}t.addEventListener('click',go);t.setAttribute('aria-label','Enlarge image: '+g.alt);if(!a){g.tabIndex=0;g.setAttribute('role','button');g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')go(e)})}})}
function init(){var root=d.querySelector('.entry-content');if(!root)return;zoom(root);nav(root)}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init);else init()})();}catch(e){console.error(e)}

// skm-wire-js
/* couch car control wiring: draws itself on scroll, then sends commands from the controller to the outputs */
try{(function(){var d=document,r=d.documentElement,NS='http://www.w3.org/2000/svg';
var N={pad:['Xbox','controller'],ard:['Arduino Uno','USB host shield'],bat:['12 V battery'],buck:['7.5 V converter'],dac:['MCP4728 DAC','motor throttle'],pwm:['PCA9685 PWM','brake servo'],rel:['4-channel','relay'],ml:['Left motor'],mr:['Right motor'],ser:['Brake servo'],t1:['Left signal'],t2:['Right signal'],t3:['Tail/brake lights'],t4:['Headlights']};
var M={t1:'Left turn',t2:'Right turn',t3:'Tail/brake'};
var LW={v:'0 0 680 400',b:{pad:[20,140,95,50],ard:[165,90,120,160],bat:[20,310,95,35],buck:[165,310,120,35],dac:[345,30,105,50],pwm:[345,115,105,50],rel:[345,210,105,140],ml:[520,22,140,28],mr:[520,60,140,28],ser:[520,126,140,28],t1:[520,205,140,28],t2:[520,243,140,28],t3:[520,281,140,28],t4:[520,319,140,28]},
w:{usb:'M115,165H165',pr:'M115,323H165',pg:'M115,332H165',br:'M221,310V250',bg:'M231,310V250',rr:'M67,345V380H401V350',rg:'M76,345V371H392V350',sda:'M285,104H309V44H345',scl:'M285,111H315V52H345',v5:'M285,118H321V60H345',g:'M285,125H327V68H345',i1:'M385,80V115',i2:'M393,80V115',i3:'M401,80V115',i4:'M409,80V115',d7:'M285,200H333V240H345',d6:'M285,207H327V247H345',d5:'M285,214H321V254H345',d4:'M285,221H315V261H345',dg:'M285,228H309V268H345',va:'M450,45H485V36H520',vb:'M450,62H485V74H520',sv:'M450,140H520',l1:'M450,219H520',l2:'M450,257H520',l3:'M450,295H520',l4:'M450,333H520'}},
LS={v:'0 0 374 430',b:{pad:[6,14,94,46],ard:[140,10,204,54],bat:[14,370,96,34],buck:[130,370,100,34],dac:[12,110,104,48],pwm:[130,110,100,48],rel:[250,110,94,48],ml:[12,200,104,28],mr:[12,236,104,28],ser:[130,200,100,28],t1:[250,200,94,28],t2:[250,236,94,28],t3:[250,272,94,28],t4:[250,308,94,28]},
w:{usb:'M100,37H140',pr:'M110,382H130',pg:'M110,392H130',br:'M230,382H237V64',bg:'M230,392H243V64',rr:'M50,404V421H368V117H344',rg:'M62,404V413H362V124H344',sda:'M150,64V78H50V110',scl:'M157,64V84H57V110',v5:'M164,64V90H64V110',g:'M171,64V96H71V110',i1:'M116,122H130',i2:'M116,129H130',i3:'M116,136H130',i4:'M116,143H130',d7:'M275,64V110',d6:'M285,64V110',d5:'M295,64V110',d4:'M305,64V110',dg:'M315,64V110',va:'M64,158V200',vb:'M12,134H6V250H12',sv:'M180,158V200',l1:'M297,158V200',l2:'M344,146H349V250H344',l3:'M344,139H353V286H344',l4:'M344,132H357V322H344'}};
var K={usb:'a',pr:'r',pg:'g',br:'r',bg:'g',rr:'r',rg:'g',sda:'b',scl:'y',v5:'r',g:'g',i1:'b',i2:'y',i3:'r',i4:'g',d7:'p',d6:'y',d5:'o',d4:'b',dg:'g',va:'b',vb:'b',sv:'p',l1:'r',l2:'r',l3:'r',l4:'r'},
WT={usb:300,pr:900,pg:900,br:1300,bg:1300,rr:1000,rg:1000,sda:1700,scl:1770,v5:1840,g:1910,d7:2000,d6:2070,d5:2140,d4:2210,dg:2280,i1:2400,i2:2450,i3:2500,i4:2550,va:2700,vb:2800,sv:3000,l1:3100,l2:3200,l3:3300,l4:3400},BT={pad:0,ard:500,bat:600,buck:1200,dac:1900,rel:2500,pwm:2700,ml:3000,mr:3100,ser:3300,t1:3400,t2:3500,t3:3600,t4:3700};
var C=[['Throttle','Throttle: the DAC sends a voltage to both motor controllers.',4200],['Steering','Turning left: the left motor slows down while the right one keeps its speed.',7600],['Brake','Brake: the servo pulls the drum brakes and the brake lights shine bright.',4200],['Turn signals','Left turn signal: the relay switches it on and off.',10200],['Headlights','Headlights: they come on together with the taillights, which glow dimly.',10000]];
function calm(){return r.classList.contains('skm-simple')||(window.skmMotion||matchMedia)('(prefers-reduced-motion:reduce)').matches}
function mk(p,t,a){var e=d.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e}
function init(){var host=d.getElementById('skm-wire');if(!host||host.firstChild)return;
var P={},X={},dots,small=null,run=0,spin={},ang={ml:0,mr:0},blink=[],seen=false,vis=false,auto=0,ai=0,raf=0,hand=false,dr=[];
var pic=d.createElement('div'),bar=d.createElement('div'),say=d.createElement('p');bar.className='cmd';host.append(pic,bar,say);
function lay(){var s=host.clientWidth<600;if(s===small)return false;small=s;var L=s?LS:LW;pic.textContent='';P={};X={};var v=mk(pic,'svg',{viewBox:L.v,role:'img','aria-label':'Animated wiring of the couch car controls. The Xbox controller connects through a USB host shield to an Arduino Uno, which talks to a DAC for the two motors, a PWM board for the brake servo and a relay for the lights.'}),gw=mk(v,'g',{}),gb=mk(v,'g',{});dots=mk(v,'g',{});
for(var k in L.w)P[k]=mk(gw,'path',{d:L.w[k],'class':'w '+K[k],pathLength:1});
for(k in L.b){var b=L.b[k],n=N[k],out=/^(m|s|t)/.test(k),e=mk(gb,'g',{'class':out?'b o':'b'}),x=b[0]+b[2]/2,y=b[1]+b[3]/2,ix=b[0]+(s?12:20);if(s)n=[M[k]||n[0]].concat(n.slice(1));mk(e,'rect',{x:b[0],y:b[1],width:b[2],height:b[3],rx:6});
mk(e,'text',{x:out?ix+(s?11:16):x,y:n[1]?y-3:y+4,'text-anchor':out?'start':'middle'}).textContent=n[0];if(n[1])mk(e,'text',{x:x,y:y+13,'text-anchor':'middle','class':k==='pad'||k==='rel'?'':'s'}).textContent=n[1];
if(out){if(k[0]==='m'){e.w=mk(e,'g',{'class':'whl'});mk(e.w,'circle',{cx:ix,cy:y,r:7.5});mk(e.w,'path',{d:'M'+(ix-7.5)+','+y+'h15'});e.w.style.transformOrigin=ix+'px '+y+'px'}else if(k==='ser'){mk(e,'rect',{x:ix-9,y:y-5,width:12,height:10,rx:2,'class':'act'});e.w=mk(e,'rect',{x:ix-2,y:y-2,width:9,height:4,'class':'rod'})}else e.w=mk(e,'circle',{cx:ix,cy:y,r:6.5,'class':'lamp'})}X[k]=e}
return true}
function clear(){run++;spin={ml:0,mr:0};blink=[];dots.textContent='';for(var k in X){X[k].classList.remove('on','lit','dim')}}
function on(){[].forEach.call(arguments,function(k){X[k].classList.add('on')})}
function send(ids,done){var i=0,me=run;(function step(){if(me!==run)return;if(i>=ids.length){done();return}var p=P[ids[i++]];if(calm()){step();return}var L=p.getTotalLength(),T=Math.max(260,L*3.2),c=mk(dots,'circle',{r:5,cx:-20}),a=0;(function f(t){if(me!==run){c.remove();return}if(t){a=a||t;var k=Math.min(1,(t-a)/T),q=p.getPointAtLength(L*k);c.setAttribute('cx',q.x);c.setAttribute('cy',q.y);if(k===1){c.remove();step();return}}requestAnimationFrame(f)})(0)})()}
function motors(l,m){send(['sda'],function(){on('dac');[['va','ml',l],['vb','mr',m]].forEach(function(z){send([z[0]],function(){on(z[1]);spin[z[1]]=z[2]})})})}
function lamp(p,w,t,bl){send([p,w],function(){on('rel',t);X[t].classList.add('lit');if(bl)blink.push(t)})}
function later(ms,f){var me=run;setTimeout(function(){if(me===run)f()},ms)}
function off(k){X[k].classList.remove('on','lit');blink=blink.filter(function(b){return b!==k})}
var A=[function(){motors(7,7)},function(){motors(1,7);later(3400,function(){say.textContent='Turning right: the right motor slows down while the left one keeps its speed.';send(['usb'],function(){motors(7,1)})})},function(){send(['sda','i1'],function(){on('dac','pwm');send(['sv'],function(){on('ser');X.ser.classList.add('lit')})});lamp('d6','l3','t3')},function(){lamp('d4','l1','t1',1);later(3200,function(){off('t1');say.textContent='Right turn signal: the relay switches it on and off.';send(['usb'],function(){lamp('d5','l2','t2',1)});tick()});later(6400,function(){off('t2');say.textContent='Hazard lights: both turn signals blink together.';send(['usb'],function(){lamp('d4','l1','t1',1);lamp('d5','l2','t2',1)});tick()})},function(){lamp('d7','l4','t4');send(['d7','l3'],function(){on('t3');X.t3.classList.add('dim')});later(3400,function(){say.textContent='Braking with the headlights on: the taillights get brighter.';send(['usb'],A[2])});later(7000,function(){say.textContent='Brakes released: the taillights go back to dim.';off('ser');X.t3.classList.remove('lit');X.dac.classList.remove('on');X.pwm.classList.remove('on')})}];
function go(i){clear();dr.forEach(function(a){a.finish()});dr=[];on('pad');say.textContent=C[i][1];[].forEach.call(bar.children,function(b,j){b.classList.toggle('sel',j===i)});send(['usb'],function(){on('ard');A[i]()});tick()}
function next(){clearTimeout(auto);if(hand||calm()||!vis||d.hidden)return;var i=ai++%C.length;go(i);auto=setTimeout(next,C[i][2])}
function tick(){if(!raf)raf=requestAnimationFrame(frame)}
function frame(t){raf=0;if(!vis||d.hidden||calm())return;var m,go=false;for(m in spin)if(spin[m]){go=true;ang[m]+=spin[m];X[m].w.style.transform='rotate('+ang[m]+'deg)'}if(blink.length){go=true;blink.forEach(function(b){X[b].classList.toggle('lit',Math.floor(t/420)%2===0)})}if(go||dots.firstChild||bar.querySelector('.sel'))tick()}
function draw(){clear();hand=false;clearTimeout(auto);say.textContent='';say.setAttribute('aria-live','off');[].forEach.call(bar.children,function(b){b.classList.remove('sel')});host.classList.remove('wait');if(calm()||!host.animate)return;dr=[];for(var k in P)dr.push(P[k].animate([{strokeDasharray:'1 1',strokeDashoffset:1},{strokeDasharray:'1 1',strokeDashoffset:0}],{duration:650,delay:WT[k],easing:'ease-in-out',fill:'backwards'}));
for(k in X)dr.push(X[k].animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:400,delay:BT[k],easing:'ease-out',fill:'backwards'}));auto=setTimeout(next,4600)}
C.forEach(function(c,i){var b=d.createElement('button');b.type='button';b.textContent=c[0];b.addEventListener('click',function(){hand=true;clearTimeout(auto);say.setAttribute('aria-live','polite');go(i)});bar.appendChild(b)});
var again=d.createElement('button');again.type='button';again.textContent='Draw again';again.addEventListener('click',draw);bar.appendChild(again);
lay();if(!calm())host.classList.add('wait');
if(!window.IntersectionObserver){host.classList.remove('wait');return}
new IntersectionObserver(function(e){vis=e[e.length-1].isIntersecting;if(!vis){clearTimeout(auto);return}if(!seen){seen=true;draw()}else if(!hand){clearTimeout(auto);auto=setTimeout(next,900)}tick()},{threshold:.3}).observe(pic);
if(window.ResizeObserver)new ResizeObserver(function(){if(lay()){clear();if(seen)host.classList.remove('wait')}}).observe(host);
d.addEventListener('visibilitychange',function(){if(!d.hidden){tick();if(seen)next()}});
d.addEventListener('skm-simple',function(){setTimeout(function(){if(calm()){clearTimeout(auto);clear();host.classList.remove('wait')}else if(vis)draw()},0)});
addEventListener('beforeprint',function(){host.classList.remove('wait')})}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init);else init()})();}catch(e){console.error(e)}

// skm-explode-js
/* s'mores dispenser, drawn from the CAD model: comes apart as the page scrolls, and runs on a button */
try{(function(){var d=document,r=d.documentElement,O=[238,408];
function calm(){return r.classList.contains('skm-simple')||(window.skmMotion||matchMedia)('(prefers-reduced-motion:reduce)').matches}
function pr(x,y,z){return [O[0]+x*.87-y*.55,O[1]-x*.36-y*.52-z]}
function ez(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
var SV=[272,48],AL=Math.hypot(77,24),LL=Math.hypot(84,52);
function joint(x,z){var a=SV[0]-x,b=SV[1]-z,D=Math.hypot(a,b),k=(LL*LL-AL*AL+D*D)/(2*D),h=Math.sqrt(Math.max(0,LL*LL-k*k));return [x+a*k/D-b*h/D,z+b*k/D+a*h/D]}
var T=[['Hopper frame','holds the stack upright'],['Ingredients','one hopper for each kind'],['Pusher','slides one piece at a time'],['Body','the piece slides out here'],['Base plate','the slot guides the slider'],['Linkage','turns rotation into a push'],['Servo','swings the arm']],
AT=[[24,96,152,106],[24,206,166,217],[24,478,74,462],[228,478,246,462],[440,478,474,462],[470,66,494,90],[540,292,558,276]],WH=[.35,.45,.2,.55,.5,.7,.65];
function scene(t,q,small){var out='',s=function(k){return ez((t-k)/.45)};
function poly(p,c){out+='<polygon class="'+c+'" points="'+p.map(function(a){return a[0].toFixed(1)+','+a[1].toFixed(1)}).join(' ')+'"/>'}
function box(x0,x1,y0,y1,z0,z1,c){poly([pr(x0,y0,z1),pr(x1,y0,z1),pr(x1,y1,z1),pr(x0,y1,z1)],c+' f0');poly([pr(x0,y0,z0),pr(x1,y0,z0),pr(x1,y0,z1),pr(x0,y0,z1)],c+' f1');poly([pr(x0,y0,z0),pr(x0,y1,z0),pr(x0,y1,z1),pr(x0,y0,z1)],c+' f2')}
function line(p,q,w,c){return '<path class="'+c+'" stroke-width="'+w+'" d="M'+p[0].toFixed(1)+','+p[1].toFixed(1)+'L'+q[0].toFixed(1)+','+q[1].toFixed(1)+'"/>'}
function pin(p){return '<circle class="ink" cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="3"/>'}
function bar(a,b,w,c){out+=line(a,b,w+3,'edge')+line(a,b,w,c)+pin(a)+pin(b)}
var fr=s(.1)*92,fo=s(.2)*46,pu=s(0)*104,pl=s(.3)*66,sv=s(.4),lk=s(.45),m=q*46,sx=sv*46,sz=sv*34;
box(96,330,0,100,-pl-2,5-pl,'pla');out+=line(pr(122,50,5-pl),pr(214,50,5-pl),9,'edge');box(226+sx,292+sx,28,72,5+sz,62+sz,'ser');
var fx=111-m,J=joint(fx,20),kz=lk*78,kx=lk*22,j=pr(J[0]+kx,24,J[1]+kz);box(fx-12+kx,fx+12+kx,40,60,6+kz*.55,26+kz*.55,'pus');
bar(j,pr(SV[0]+kx+lk*8,24,SV[1]+kz),15,'arm');bar(pr(fx+kx,24,20+kz),j,13,'lnk');
box(0,100,0,100,0,80,'bod');poly([pr(14,14,80),pr(86,14,80),pr(86,86,80),pr(14,86,80)],'hole');poly([pr(0,10,6),pr(0,90,6),pr(0,90,48),pr(0,10,48)],'hole');
box(-14-pu-m,Math.min(0,44-pu-m),13,87,9,44,'pus');
var a=80+fr,b=196+fr,F='fra';box(82,100,82,100,a,b,F);[[a,a+13],[b-11,b]].forEach(function(z){box(18,82,86,100,z[0],z[1],F);box(86,100,18,82,z[0],z[1],F)});
for(var i=0;i<5;i++){var z=84+fo+i*(13+s(.2)*7);box(20,80,20,80,z,z+10,'foo')}
box(0,18,82,100,a,b,F);box(82,100,0,18,a,b,F);[[a,a+13],[b-11,b]].forEach(function(z){box(0,14,18,82,z[0],z[1],F);box(18,82,0,14,z[0],z[1],F)});box(0,18,0,18,a,b,F);
var A=[pr(0,100,b-50),pr(20,80,89+fo),pr(-4-pu,13,9),pr(60,0,24),pr(280,0,-pl),pr(J[0]+kx,24,J[1]+kz+8),pr(292+sx,30,8+sz)];
if(small){A[2]=pr(15-pu,13,26);A[4]=pr(250,30,5-pl);A[5]=[j[0],j[1]-4];A[6]=pr(262+sx,28,34+sz)}
A.forEach(function(p,i){var o=ez((t-WH[i])/.2);if(!o)return;var x=p[0].toFixed(1),y=p[1].toFixed(1),L=AT[i];out+='<g opacity="'+o.toFixed(2)+'">'+(small?'<circle class="num" cx="'+x+'" cy="'+y+'" r="13"/><text class="no" x="'+x+'" y="'+(p[1]+5.5).toFixed(1)+'">'+(i+1)+'</text>':'<path class="lead" d="M'+x+','+y+'L'+L[2]+','+L[3]+'"/><circle class="dot" cx="'+x+'" cy="'+y+'" r="3"/><text x="'+L[0]+'" y="'+L[1]+'">'+T[i][0]+'</text><text class="s" x="'+L[0]+'" y="'+(L[1]+17)+'">'+T[i][1]+'</text>')+'</g>'});
return out}
function init(){var host=d.getElementById('skm-explode');if(!host||host.firstChild)return;
host.innerHTML='<svg role="img" aria-label="Exploded view of the s’mores dispenser. A servo swings an arm, the linkage turns that into a push, and the pusher slides one piece out of the body under the hopper frame."></svg><ol></ol><button type="button">Run the servo</button>';
var v=host.children[0],ol=host.children[1],bt=host.children[2],t=0,q=0,small=null,run=0,raf=0,vis=true,last=0;
T.forEach(function(x){var l=d.createElement('li'),b=d.createElement('strong');b.textContent=x[0];l.append(b,' '+x[1]);ol.appendChild(l)});
function paint(){v.innerHTML=scene(t,q,small)}
function goal(){if(calm())return 1;var b=v.getBoundingClientRect(),h=innerHeight;return Math.max(0,Math.min(1,(h*1.02-b.top-b.height/2)/(h*.52)))}
function tick(){if(!raf)raf=requestAnimationFrame(frame)}
function frame(n){raf=0;var dt=Math.min(.05,(n-last)/1000);last=n;
if(run){if(t>.002&&run<2){t=Math.max(0,t-dt*1.6);if(t<.002){t=0;run=2;q=0;frame.at=n}}else{if(run<2){run=2;frame.at=n}var k=(n-frame.at)/3200;if(k<1)q=(1-Math.cos(k*Math.PI*4))/2;else{q=0;run=0;bt.disabled=false}}paint();tick();return}
var g=goal(),e=g-t;if(Math.abs(e)<.002){if(t!==g){t=g;paint()}return}t+=e*(1-Math.exp(-dt*9));paint();if(vis)tick()}
function kick(){if(calm()){run=0;q=0;t=1;bt.disabled=false;paint();return}if(vis){last=performance.now();tick()}}
function lay(){var s=host.clientWidth<600;if(s===small)return;small=s;v.setAttribute('viewBox',s?'72 18 468 432':'0 0 680 510');host.classList.toggle('small',s);paint()}
bt.addEventListener('click',function(){if(run)return;run=1;bt.disabled=true;last=performance.now();tick()});
lay();t=calm()?1:0;paint();kick();
addEventListener('scroll',function(){if(!raf)kick()},{passive:true});addEventListener('resize',function(){lay();kick()});
if(window.IntersectionObserver)new IntersectionObserver(function(e){vis=e[e.length-1].isIntersecting;if(vis)kick()}).observe(host);
d.addEventListener('skm-simple',function(){setTimeout(kick,0)});addEventListener('beforeprint',function(){run=0;q=0;t=1;paint()})}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init);else init()})();}catch(e){console.error(e)}
