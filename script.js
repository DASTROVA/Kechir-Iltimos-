(function(){
var CODE="0716",NAME="Marjona";
var R=new THREE.WebGLRenderer({canvas:document.getElementById("c"),antialias:true,alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));
var S=new THREE.Scene(),C=new THREE.PerspectiveCamera(45,1,.1,100),dist=9;
function size(){var w=innerWidth,h=innerHeight,a=w/h;R.setSize(w,h,false);C.aspect=a;C.updateProjectionMatrix();dist=Math.max(8.5,1.9/(0.414*a))}
size();addEventListener("resize",size);
S.add(new THREE.HemisphereLight(0xffd6e4,0x30203a,.95));
var dl=new THREE.DirectionalLight(0xffffff,.8);dl.position.set(3,6,6);S.add(dl);
var rim=new THREE.PointLight(0xff7aa8,1.1,30);rim.position.set(-4,3,-3);S.add(rim);

var cat=new THREE.Group();cat.position.y=.2;S.add(cat);
var sph=new THREE.SphereGeometry(1,32,24);
var fur=new THREE.MeshStandardMaterial({color:0x2c2832,roughness:.85});
var furL=new THREE.MeshStandardMaterial({color:0x4a4452,roughness:.9});
var pinkM=new THREE.MeshStandardMaterial({color:0xe8809a,roughness:.6});
var eyeM=new THREE.MeshStandardMaterial({color:0xf0e08a,emissive:0x554400,roughness:.3});
var blk=new THREE.MeshBasicMaterial({color:0x000000}),wht=new THREE.MeshBasicMaterial({color:0xffffff});
function mk(p,g,m,x,y,z,sx,sy,sz){var o=new THREE.Mesh(g,m);o.position.set(x,y,z);if(sx)o.scale.set(sx,sy,sz);p.add(o);return o}
var body=mk(cat,sph,fur,0,.95,0,1,1.15,.95);
mk(cat,sph,fur,-.75,.35,.15,.5,.5,.7);mk(cat,sph,fur,.75,.35,.15,.5,.5,.7);
mk(cat,sph,fur,-.35,.1,.8,.28,.2,.35);mk(cat,sph,fur,.35,.1,.8,.28,.2,.35);
var head=new THREE.Group();head.position.set(0,2.35,0);cat.add(head);
mk(head,sph,fur,0,0,0,.95,.82,.88);
var cone=new THREE.ConeGeometry(.32,.62,4),cone2=new THREE.ConeGeometry(.19,.4,4);
var earL=new THREE.Group(),earR=new THREE.Group();
earL.position.set(-.58,.68,0);earR.position.set(.58,.68,0);head.add(earL);head.add(earR);
[earL,earR].forEach(function(g){mk(g,cone,fur,0,0,0);mk(g,cone2,pinkM,0,-.04,.08)});
function eye(x){var g=new THREE.Group();g.position.set(x,.12,.78);head.add(g);
 mk(g,sph,eyeM,0,0,0,.2,.26,.12);mk(g,sph,blk,0,0,.07,.075,.18,.06);mk(g,sph,wht,.05,.07,.11,.035,.035,.03);return g}
var eL=eye(-.36),eR=eye(.36);
var bg=new THREE.BoxGeometry(.3,.05,.05);
var brL=mk(head,bg,furL,-.36,.44,.76),brR=mk(head,bg,furL,.36,.44,.76);
mk(head,sph,pinkM,0,-.08,.86,.07,.05,.05);
var wg=new THREE.CylinderGeometry(.008,.008,.6);
[-1,1].forEach(function(s){[-.05,.07].forEach(function(dy){var w=mk(head,wg,wht,s*.62,-.14+dy,.7);w.rotation.z=Math.PI/2+s*(.12+dy);w.rotation.y=s*.35})});
var tear=mk(head,sph,new THREE.MeshStandardMaterial({color:0x7cc4f0,transparent:true,opacity:.85}),-.42,-.1,.8,.05,.07,.04);
var tail=[],N=14;for(var i=0;i<N;i++){tail.push(mk(cat,sph,fur,0,0,0,.2-i*.006,.2-i*.006,.2-i*.006))}
var sh=new THREE.Mesh(new THREE.CircleGeometry(1.6,32),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.22}));
sh.rotation.x=-Math.PI/2;sh.position.y=.02;sh.scale.set(1.1,.8,1);S.add(sh);

var sp=new THREE.Shape();sp.moveTo(0,.25);sp.bezierCurveTo(0,.25,0,0,-.25,0);sp.bezierCurveTo(-.55,0,-.55,.35,-.55,.35);
sp.bezierCurveTo(-.55,.55,-.35,.77,0,.95);sp.bezierCurveTo(.35,.77,.55,.55,.55,.35);sp.bezierCurveTo(.55,.35,.55,0,.25,0);sp.bezierCurveTo(.1,0,0,.25,0,.25);
var hg=new THREE.ExtrudeGeometry(sp,{depth:.25,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:2});hg.center();
var cols=[0xff5c8a,0xff86a8,0xe8387a,0xffb3c7],hearts=[];
function heart(x,y,z){var c=cols[Math.random()*4|0];
 var m=new THREE.Mesh(hg,new THREE.MeshStandardMaterial({color:c,roughness:.4,emissive:c,emissiveIntensity:.25}));
 var s=.22+Math.random()*.22;m.position.set(x,y,z);m.scale.setScalar(s);
 m.userData={vy:.025+Math.random()*.03,vx:(Math.random()-.5)*.02,r:(Math.random()-.5)*.07,s:s};S.add(m);hearts.push(m)}
var N2=140,pa=new Float32Array(N2*3);for(i=0;i<N2;i++){pa[i*3]=(Math.random()-.5)*26;pa[i*3+1]=Math.random()*12-2;pa[i*3+2]=-3-Math.random()*8}
var pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(pa,3));
var pm=new THREE.PointsMaterial({color:0xffffff,size:.09,transparent:true,opacity:.7});var pts=new THREE.Points(pg,pm);S.add(pts);

var forgiven=false,happy=0,pq=0,petT=0,blinkT=3,ty=0,ry=0,drag=null,hsT=0;
var rc=new THREE.Raycaster(),mv=new THREE.Vector2();
var cv=document.getElementById("c");
cv.addEventListener("pointerdown",function(e){drag={x:e.clientX,m:0}});
addEventListener("pointermove",function(e){if(!drag)return;var dx=e.clientX-drag.x;drag.x=e.clientX;drag.m+=Math.abs(dx);ty=Math.max(-1.1,Math.min(1.1,ty+dx*.01))});
addEventListener("pointerup",function(e){if(drag&&drag.m<6)tap(e);drag=null});
function tap(e){mv.x=e.clientX/innerWidth*2-1;mv.y=-(e.clientY/innerHeight)*2+1;rc.setFromCamera(mv,C);
 if(rc.intersectObject(cat,true).length){petT=1;pq=1;for(var k=0;k<4;k++)heart((Math.random()-.5)*1.6,3+Math.random()*.6,.9)}}
var clock=new THREE.Clock();
function loop(){requestAnimationFrame(loop);
 var dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
 pq=Math.max(0,pq-dt*.7);var tg=forgiven?1:pq;happy+=(tg-happy)*Math.min(1,dt*6);
 blinkT-=dt;var bl=1;if(blinkT<0){bl=Math.max(.05,1-Math.sin(Math.PI*(-blinkT)/.18));if(-blinkT>.18)blinkT=2+Math.random()*3}
 var ey=bl*(1-.8*happy);eL.scale.y=ey;eR.scale.y=ey;
 var br=.4*(1-happy);brL.rotation.z=br;brR.rotation.z=-br;
 var ed=.3+.25*(1-happy);earL.rotation.z=ed;earR.rotation.z=-ed;
 body.scale.y=1.15*(1+.02*Math.sin(t*1.8));
 head.rotation.z=.07*Math.sin(t*.8)+.12*(1-happy);head.position.y=2.35+.02*Math.sin(t*1.8);
 var sp2=forgiven?7:2.2;
 for(var i=0;i<N;i++){var u=i/(N-1);tail[i].position.set(.7+u*.5+Math.sin(t*sp2-u*3)*.22*u,.3+u*1.8,-.35)}
 tear.visible=!forgiven;if(!forgiven){var f=(t*.6)%1;tear.position.y=-.1-f*.45;tear.material.opacity=.85*(1-f)}
 petT=Math.max(0,petT-dt*1.6);
 cat.position.y=.2+Math.sin(petT*Math.PI)*.4+(forgiven?Math.abs(Math.sin(t*4))*.35:0);
 if(!drag)ty*=.985;ry+=(ty-ry)*Math.min(1,dt*8);cat.rotation.y=ry+Math.sin(t*.5)*.08;
 if(forgiven){hsT-=dt;if(hsT<0){hsT=.09;heart((Math.random()-.5)*6,-1.5,(Math.random()-.5)*3)}}
 for(i=hearts.length-1;i>=0;i--){var h=hearts[i],d=h.userData;h.position.y+=d.vy;h.position.x+=d.vx;h.rotation.y+=d.r;
  if(h.position.y>4.6){h.scale.multiplyScalar(.9);if(h.scale.x<.02){S.remove(h);h.material.dispose();hearts.splice(i,1)}}}
 pts.rotation.y=t*.02;pm.opacity=.55+.25*Math.sin(t*1.3);
 C.position.set(Math.sin(t*.3)*.3,1.9,dist);C.lookAt(0,.45,0);
 R.render(S,C)}
loop();

/* kod ekrani */
var pin="",pad=document.getElementById("pad"),dots=document.querySelectorAll(".dots i"),lm=document.getElementById("lm");
["1","2","3","4","5","6","7","8","9","","0","⌫"].forEach(function(k){var b=document.createElement("button");b.textContent=k;if(!k)b.style.visibility="hidden";
 b.addEventListener("click",function(){key(k)});pad.appendChild(b)});
function paint(){for(var i=0;i<4;i++)dots[i].className=i<pin.length?"on":""}
function key(k){if(k==="⌫"){pin=pin.slice(0,-1);paint();return}
 if(pin.length>=4)return;pin+=k;paint();if(pin.length<4)return;
 if(pin===CODE){document.getElementById("lock").className="off";setTimeout(say,900)}
 else{lm.textContent="Kod notoʻgʻri";var lk=document.getElementById("lk");lk.classList.remove("shake");void lk.offsetWidth;lk.classList.add("shake");
  setTimeout(function(){pin="";paint();lm.textContent="Kodni kiriting"},700)}}

/* matn */
var lines=[NAME+", seni xafa qilib qoʻydim, buni tushunib turibman.",
"Oʻzimni oqlamoqchi emasman: xato menda edi, shuning uchun kechirim soʻrayman.",
"Sen xafa boʻlsang, menga ham oson emas. Tinchib olgach, gaplashib olsak xursand boʻlaman.",
"Kechirasanmi?"],li=0,msg=document.getElementById("msg");
function say(){var s=lines[li++],n=0;msg.textContent="";
 (function ty(){msg.textContent=s.slice(0,++n);
  if(n<s.length)setTimeout(ty,35);
  else if(li<lines.length)setTimeout(say,1300);
  else document.getElementById("btns").style.display="block"})()}
var no=document.getElementById("no"),yes=document.getElementById("yes"),box=document.getElementById("btns");
var nl=["Yoʻq","Bosolmaysan 😼","Iltimos 🥺","Bir marta!"];
function run(e){e.preventDefault();var w=box.clientWidth-no.offsetWidth,h=box.clientHeight-no.offsetHeight;
 no.style.left=Math.max(0,Math.random()*w)+"px";no.style.top=Math.max(0,Math.random()*h)+"px";no.textContent=nl[Math.random()*4|0]}
no.addEventListener("mouseover",run);no.addEventListener("touchstart",run);no.addEventListener("click",run);
yes.addEventListener("click",function(){forgiven=true;box.style.display="none";document.getElementById("hint").style.display="none";
 document.getElementById("t").textContent="Rahmat, "+NAME+" 💗";
 msg.textContent="Kechirganing uchun rahmat. Seni yaxshi koʻraman."});
})();
