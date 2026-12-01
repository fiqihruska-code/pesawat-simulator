import * as THREE from 'three';
import './style.css';

const $ = (id) => document.getElementById(id);
const canvas = $('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#8ab8d8');
scene.fog = new THREE.FogExp2('#a8c9dc', 0.00042);
const camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, 0.1, 50000);
camera.position.set(0, 8, 24);
const hemi = new THREE.HemisphereLight(0xcce7ff, 0x53616a, 2.0); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffedcf, 3.0); sun.position.set(-500, 900, 400); sun.castShadow = true; sun.shadow.mapSize.set(2048,2048); sun.shadow.camera.left=-700; sun.shadow.camera.right=700; sun.shadow.camera.top=700; sun.shadow.camera.bottom=-700; scene.add(sun);

const mat = (color, roughness=0.8, metalness=0) => new THREE.MeshStandardMaterial({color,roughness,metalness});
const groundMat=mat('#657e58'), runwayMat=mat('#303a43'), concreteMat=mat('#92999a'), whiteMat=mat('#f0f1e9'), yellowMat=mat('#f0c64e'), darkMat=mat('#182a39',0.35,0.4);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(14000,14000), groundMat); ground.rotation.x=-Math.PI/2; ground.position.y=-1; ground.receiveShadow=true; scene.add(ground);
const airport = new THREE.Group(); scene.add(airport);
const runway = new THREE.Mesh(new THREE.BoxGeometry(72,0.5,2600), runwayMat); runway.position.set(0,-0.55,0); runway.receiveShadow=true; airport.add(runway);
const runwayEdge = new THREE.Mesh(new THREE.BoxGeometry(78,0.12,2600), whiteMat); runwayEdge.position.set(0,-0.25,0); airport.add(runwayEdge);
const runwaySurface = new THREE.Mesh(new THREE.BoxGeometry(72,0.16,2594), runwayMat); runwaySurface.position.set(0,-0.17,0); airport.add(runwaySurface);
for(let z=-1220;z<1230;z+=90){const mark=new THREE.Mesh(new THREE.BoxGeometry(2,0.12,38),whiteMat);mark.position.set(0,-0.06,z);airport.add(mark);}
for(let x of [-34,34]){const edge=new THREE.Mesh(new THREE.BoxGeometry(1,0.1,2550),whiteMat);edge.position.set(x,-0.06,0);airport.add(edge);}
const taxi=new THREE.Mesh(new THREE.BoxGeometry(34,0.25,1250),concreteMat); taxi.position.set(100,-0.65,650); airport.add(taxi);
const apron=new THREE.Mesh(new THREE.BoxGeometry(500,0.25,360),concreteMat);apron.position.set(260,-0.65,900);airport.add(apron);
function building(x,y,z,sx,sy,sz,color='#9ba9b2'){const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),mat(color));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;airport.add(m);return m;}
building(350,24,1050,430,48,140,'#8d9da7');building(350,58,1050,360,20,90,'#b5c3c9');building(-240,22,900,100,44,150,'#697b87');
const tower=building(-360,85,650,26,170,26,'#c7d0d3');const cab=building(-360,176,650,65,24,65,'#263d4b');

// Destination airfield: a visible runway and terminal placed along the training route.
const destinationAirport = new THREE.Group(); scene.add(destinationAirport);
destinationAirport.position.set(0, 0, -5000);
const destRunway = new THREE.Mesh(new THREE.BoxGeometry(82,.45,1900), runwayMat);
destRunway.position.set(0,-.55,0); destinationAirport.add(destRunway);
for(let z=-900;z<930;z+=90){const mark=new THREE.Mesh(new THREE.BoxGeometry(2,.13,38),whiteMat);mark.position.set(0,-.25,z);destinationAirport.add(mark);}
for(const x of [-40,40]){const edge=new THREE.Mesh(new THREE.BoxGeometry(1,.12,1850),whiteMat);edge.position.set(x,-.23,0);destinationAirport.add(edge);}
const destTerminal=new THREE.Mesh(new THREE.BoxGeometry(280,35,90),mat('#a9bac4'));destTerminal.position.set(240,17,-650);destinationAirport.add(destTerminal);
const destTower=new THREE.Mesh(new THREE.BoxGeometry(18,105,18),mat('#c6d0d5'));destTower.position.set(-190,52,-620);destinationAirport.add(destTower);

// Five green rectangular learning gates. Their center heights form a gentle climb profile.
const gateData = [
  {z:-420,y:45,x:0},{z:-1120,y:100,x:35},{z:-1900,y:160,x:-30},
  {z:-2750,y:225,x:25},{z:-3650,y:290,x:0}
];
const gates = [];
const gateMaterial = new THREE.MeshStandardMaterial({color:'#35ff75',emissive:'#08a83d',emissiveIntensity:1.5,roughness:.25});
const gateGlow = new THREE.MeshBasicMaterial({color:'#48ff83',transparent:true,opacity:.12,side:THREE.DoubleSide});
for(let i=0;i<gateData.length;i++){
  const d=gateData[i], g=new THREE.Group();g.position.set(d.x,d.y,d.z);
  const left=new THREE.Mesh(new THREE.BoxGeometry(5,120,5),gateMaterial);left.position.set(-75,0,0);g.add(left);
  const right=new THREE.Mesh(new THREE.BoxGeometry(5,120,5),gateMaterial);right.position.set(75,0,0);g.add(right);
  const top=new THREE.Mesh(new THREE.BoxGeometry(155,5,5),gateMaterial);top.position.y=60;g.add(top);
  const bottom=new THREE.Mesh(new THREE.BoxGeometry(155,5,5),gateMaterial);bottom.position.y=-60;g.add(bottom);
  const panel=new THREE.Mesh(new THREE.PlaneGeometry(145,110),gateGlow);g.add(panel);
  const lamp=new THREE.PointLight('#39ff75',2,260);lamp.position.set(0,0,12);g.add(lamp);
  g.userData.index=i;scene.add(g);gates.push(g);
}
for(let i=0;i<50;i++){const x=(Math.random()-.5)*4200,z=(Math.random()-.5)*4200;if(Math.abs(x)<500&&Math.abs(z)<1400)continue;const h=8+Math.random()*50;const b=new THREE.Mesh(new THREE.BoxGeometry(20+Math.random()*50,h,20+Math.random()*50),mat(i%3?'#687f68':'#788c70'));b.position.set(x,h/2-1,z);scene.add(b);}
for(let i=0;i<22;i++){const hill=new THREE.Mesh(new THREE.ConeGeometry(80+Math.random()*130,150+Math.random()*250,7),mat('#536d59'));hill.position.set((Math.random()-.5)*6000,50,(Math.random()-.5)*6000);scene.add(hill);}

const clouds=new THREE.Group();scene.add(clouds);
for(let i=0;i<42;i++){const g=new THREE.Group();const n=4+Math.floor(Math.random()*5);for(let j=0;j<n;j++){const puff=new THREE.Mesh(new THREE.SphereGeometry(35+Math.random()*40,12,9),new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,transparent:true,opacity:0.86}));puff.position.set((Math.random()-.5)*120,Math.random()*28,(Math.random()-.5)*90);puff.scale.y=.48;g.add(puff);}g.position.set((Math.random()-.5)*6500,450+Math.random()*1200,(Math.random()-.5)*6500);clouds.add(g);}

const aircraftRoot=new THREE.Group();scene.add(aircraftRoot);
const aircraftVisual=new THREE.Group();aircraftRoot.add(aircraftVisual);
const fuselageMat=mat('#e9edf0',0.34,0.22), wingMat=mat('#d5dce0',0.42,0.25), engineMat=mat('#64717a',0.34,0.55), glassMat=new THREE.MeshStandardMaterial({color:'#173247',metalness:.65,roughness:.18});
function makePlane(type){
  aircraftVisual.clear();
  const scale=type==='777'?1.2:type==='a350'?1.14:1;
  const body=new THREE.Mesh(new THREE.CylinderGeometry(3.2*scale,3.2*scale,42*scale,24),fuselageMat);body.rotation.x=Math.PI/2;body.castShadow=true;aircraftVisual.add(body);
  const nose=new THREE.Mesh(new THREE.SphereGeometry(3.2*scale,20,14),fuselageMat);nose.scale.set(1,1,1.6);nose.position.z=-22*scale;aircraftVisual.add(nose);
  const tailCone=new THREE.Mesh(new THREE.ConeGeometry(3.2*scale,12*scale,20),fuselageMat);tailCone.rotation.x=-Math.PI/2;tailCone.position.z=26*scale;aircraftVisual.add(tailCone);
  const wing=new THREE.Mesh(new THREE.BoxGeometry(65*scale,0.75*scale,11*scale),wingMat);wing.position.set(0,0,1);wing.rotation.x=-0.06;wing.castShadow=true;aircraftVisual.add(wing);
  const tail=new THREE.Mesh(new THREE.BoxGeometry(25*scale,.5*scale,6*scale),wingMat);tail.position.set(0,3*scale,22*scale);aircraftVisual.add(tail);
  const fin=new THREE.Mesh(new THREE.BoxGeometry(.8*scale,11*scale,9*scale),wingMat);fin.position.set(0,7*scale,23*scale);aircraftVisual.add(fin);
  for(const x of [-20,20]){const engine=new THREE.Mesh(new THREE.CylinderGeometry(3.2*scale,3.2*scale,9*scale,20),engineMat);engine.rotation.x=Math.PI/2;engine.position.set(x,-3.2*scale,0);aircraftVisual.add(engine);const inlet=new THREE.Mesh(new THREE.CircleGeometry(2.7*scale,20),darkMat);inlet.position.set(x,-3.2*scale,-4.6*scale);aircraftVisual.add(inlet);}
  const cockpit=new THREE.Mesh(new THREE.SphereGeometry(2.5*scale,16,12),glassMat);cockpit.scale.set(1.15,.55,1.2);cockpit.position.set(0,2.3*scale,-19*scale);aircraftVisual.add(cockpit);
  const gearGroup=new THREE.Group();aircraftVisual.add(gearGroup);
  for(const x of [-7,7]){const strut=new THREE.Mesh(new THREE.CylinderGeometry(.18,.22,4*scale,8),engineMat);strut.position.set(x,-4*scale,3*scale);gearGroup.add(strut);const wheel=new THREE.Mesh(new THREE.CylinderGeometry(1.15*scale,1.15*scale,.65*scale,14),darkMat);wheel.rotation.z=Math.PI/2;wheel.position.set(x,-6*scale,3*scale);gearGroup.add(wheel);}
  const noseStrut=new THREE.Mesh(new THREE.CylinderGeometry(.16,.2,3*scale,8),engineMat);noseStrut.position.set(0,-4*scale,-18*scale);gearGroup.add(noseStrut);
  const noseWheel=new THREE.Mesh(new THREE.CylinderGeometry(.8*scale,.8*scale,.55*scale,12),darkMat);noseWheel.rotation.z=Math.PI/2;noseWheel.position.set(0,-5.5*scale,-18*scale);gearGroup.add(noseWheel);
  aircraftVisual.userData.gear=gearGroup;
}
makePlane('737');

const state={started:false,paused:false,throttle:.45,speed:0,alt:0,vs:0,heading:0,pitch:0,roll:0,rudder:0,flaps:0,gear:true,brake:true,fuel:92,phase:'PREFLIGHT',camera:'chase',distance:28,elapsed:0,grounded:true,landed:false,gateIndex:0,quizPaused:false,previousZ:950,destinationReached:false};
const keys={};let last=performance.now(),toastTimer;
function toast(s){$('toast').textContent=s;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2200);}
function setCamera(mode){state.camera=mode;document.querySelectorAll('.cam').forEach(b=>b.classList.toggle('active',b.dataset.camera===mode));}
function startFlight(){state.started=true;state.paused=false;state.throttle=.45;state.speed=0;state.alt=0;state.vs=0;state.heading=0;state.pitch=0;state.roll=0;state.fuel=92;state.phase='TAXI';state.grounded=true;state.landed=false;state.elapsed=0;state.brake=false;state.gear=true;state.flaps=0;state.gateIndex=0;state.quizPaused=false;state.previousZ=950;state.destinationReached=false;gates.forEach(g=>g.visible=true);aircraftRoot.position.set(0,1.8,950);aircraftRoot.rotation.set(0,0,0);makePlane($('aircraft').value);$('welcome').classList.add('hidden');$('hud').classList.remove('hidden');$('pauseOverlay').classList.add('hidden');$('resultOverlay').classList.add('hidden');const from=$('departure').value,to=$('destination').value;$('routeName').textContent=from+' → '+to;$('fromName').textContent=from;$('toName').textContent=to;toast('Preflight complete · taxi clearance granted');}
$('startBtn').onclick=startFlight;
$('pauseBtn').onclick=()=>{if(!state.started)return;state.paused=!state.paused;$('pauseOverlay').classList.toggle('hidden',!state.paused);};
$('resumeBtn').onclick=()=>{state.paused=false;$('pauseOverlay').classList.add('hidden');};
$('restartBtn').onclick=startFlight;$('againBtn').onclick=()=>{$('resultOverlay').classList.add('hidden');$('welcome').classList.remove('hidden');$('hud').classList.add('hidden');state.started=false;};
document.querySelectorAll('.cam').forEach(b=>b.onclick=()=>setCamera(b.dataset.camera));
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(e.key.toLowerCase()))e.preventDefault();if(e.repeat)return;const k=e.key.toLowerCase();if(k==='p'&&state.started){$('pauseBtn').click();}if(k==='c')setCamera(state.camera==='chase'?'cockpit':state.camera==='cockpit'?'side':state.camera==='side'?'top':'chase');if(k==='g'&&state.started){state.gear=!state.gear;toast('Landing gear '+(state.gear?'DOWN':'UP'));}if(k==='f'&&state.started){state.flaps=state.flaps===0?15:state.flaps===15?30:0;toast('Flaps '+state.flaps+'°');}if(k===' '&&state.started){state.brake=!state.brake;toast('Parking brake '+(state.brake?'SET':'RELEASED'));}});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
document.querySelectorAll('[data-key]').forEach(b=>{const k=b.dataset.key;b.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true;});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>keys[k]=false));});
document.querySelectorAll('[data-yoke]').forEach(b=>{const k=b.dataset.yoke;b.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true;b.classList.add('pressed');});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>{keys[k]=false;b.classList.remove('pressed');}));});
const throttleLever=$('throttleLever');
throttleLever.addEventListener('input',()=>{state.throttle=Number(throttleLever.value)/100;$('leverValue').textContent=throttleLever.value+'%';});
document.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>{const a=b.dataset.action;if(a==='throttle')state.throttle=Math.min(1,state.throttle+.08);if(a==='flaps')state.flaps=state.flaps===0?15:state.flaps===15?30:0;if(a==='gear')state.gear=!state.gear;if(a==='brake')state.brake=!state.brake;});

const arabicQuestions = [
 {q:'اقرأ الفقرة ثم أجب: يَسْتَيْقِظُ أَحْمَدُ مُبَكِّرًا، وَيَذْهَبُ إِلَى الْمَدْرَسَةِ فِي السَّاعَةِ السَّابِعَةِ. مَتَى يَذْهَبُ أَحْمَدُ إِلَى الْمَدْرَسَةِ؟',o:['فِي السَّاعَةِ السَّادِسَةِ','فِي السَّاعَةِ السَّابِعَةِ','فِي السَّاعَةِ الثَّامِنَةِ','فِي السَّاعَةِ التَّاسِعَةِ'],a:1,why:'لِأَنَّ النَّصَّ يَقُولُ: فِي السَّاعَةِ السَّابِعَةِ.'},
 {q:'اقرأ الجملتين: تُحِبُّ فَاطِمَةُ الْقِرَاءَةَ، وَتَقْرَأُ كُلَّ يَوْمٍ فِي الْمَكْتَبَةِ. أَيْنَ تَقْرَأُ فَاطِمَةُ؟',o:['فِي الْمَطْعَمِ','فِي الْمَلْعَبِ','فِي الْمَكْتَبَةِ','فِي الْمُسْتَشْفَى'],a:2,why:'الْمَكَانُ الْمَذْكُورُ فِي النَّصِّ هُوَ الْمَكْتَبَةُ.'},
 {q:'أَكْمِلِ الْجُمْلَةَ: الطَّائِرُ ______ فِي السَّمَاءِ.',o:['يَسْبَحُ','يَطِيرُ','يَكْتُبُ','يَقْرَأُ'],a:1,why:'الْفِعْلُ الْمُنَاسِبُ لِلطَّائِرِ هُوَ يَطِيرُ.'},
 {q:'اقرأ الفقرة: ذَهَبَ خَالِدٌ إِلَى السُّوقِ لِيَشْتَرِيَ التُّفَّاحَ وَالْمَوْزَ. لِمَاذَا ذَهَبَ خَالِدٌ إِلَى السُّوقِ؟',o:['لِيَلْعَبَ كُرَةَ الْقَدَمِ','لِيَزُورَ صَدِيقَهُ','لِيَشْتَرِيَ الْفَوَاكِهَ','لِيَنَامَ'],a:2,why:'ذَهَبَ خَالِدٌ لِيَشْتَرِيَ التُّفَّاحَ وَالْمَوْزَ.'},
 {q:'اقرأ النص: الْجَوُّ الْيَوْمَ مُمْطِرٌ، لِذَلِكَ يَحْمِلُ عَلِيٌّ مِظَلَّتَهُ عِنْدَمَا يَخْرُجُ مِنَ الْبَيْتِ. مَاذَا يَحْمِلُ عَلِيٌّ؟',o:['حَقِيبَةً','مِظَلَّةً','كِتَابًا','كُرَةً'],a:1,why:'يَحْمِلُ عَلِيٌّ مِظَلَّتَهُ لِأَنَّ الْجَوَّ مُمْطِرٌ.'}
];
let activeQuestion=0;
function showGateQuestion(index){
 state.quizPaused=true;activeQuestion=index;
 const q=arabicQuestions[index];
 $('quizCount').textContent=String(index+1).padStart(2,'0')+' / '+String(arabicQuestions.length).padStart(2,'0');
 $('quizTitle').textContent='أَجِبْ عَنِ السُّؤَالِ لِمُتَابَعَةِ الرِّحْلَةِ';
 $('quizQuestion').textContent=q.q;
 $('quizFeedback').textContent='';
 $('quizContinue').classList.add('hidden');
 $('quizOptions').innerHTML='';
 q.o.forEach((option,i)=>{
   const b=document.createElement('button');b.className='quiz-option';b.type='button';b.textContent=String.fromCharCode(0x0623+i)+'. '+option;
   b.onclick=()=>{
     if(i===q.a){$('quizFeedback').textContent='إِجَابَةٌ صَحِيحَةٌ! '+q.why;$('quizFeedback').className='quiz-feedback correct';$('quizOptions').querySelectorAll('button').forEach(x=>x.disabled=true);$('quizContinue').classList.remove('hidden');}
     else{$('quizFeedback').textContent='إِجَابَةٌ غَيْرُ صَحِيحَةٍ. حَاوِلْ مَرَّةً أُخْرَى.';$('quizFeedback').className='quiz-feedback wrong';b.classList.add('wrong-option');}
   };
   $('quizOptions').appendChild(b);
 });
 $('quizOverlay').classList.remove('hidden');
}
$('quizContinue').onclick=()=>{
 $('quizOverlay').classList.add('hidden');state.quizPaused=false;gates[activeQuestion].visible=false;state.gateIndex=activeQuestion+1;
 toast(state.gateIndex===gates.length?'جَيِّدٌ! تَوَجَّهْ إِلَى مَطَارِ الْوُصُولِ':'إِجَابَةٌ صَحِيحَةٌ · مُتَابَعَةُ الطَّيَرَانِ');
};
function update(dt){
 if(!state.started||state.paused||state.quizPaused)return;
 state.elapsed+=dt;
 const pitchInput=(keys.w?1:0)-(keys.s?1:0),rollInput=(keys.d?1:0)-(keys.a?1:0),rudderInput=(keys.e?1:0)-(keys.q?1:0);
 if(keys.shift)state.throttle=Math.min(1,state.throttle+dt*.25);if(keys.control)state.throttle=Math.max(0,state.throttle-dt*.25);
 state.pitch=THREE.MathUtils.damp(state.pitch,pitchInput*.42,1.7,dt);
 state.roll=THREE.MathUtils.damp(state.roll,rollInput*.68,2.0,dt);
 state.rudder=THREE.MathUtils.damp(state.rudder,rudderInput*.4,2,dt);
 const wind=$('weather').value==='crosswind'?0.12:0;
 state.heading=(state.heading+state.roll*0.15+state.rudder*0.1+wind*dt*8+360)%360;
 const targetSpeed=state.throttle*360;
 const drag=.00065*state.speed*state.speed+(state.gear?.8:0)+(state.flaps*.035);
 const accel=(state.throttle*28-drag-(state.brake?28:0))*dt;
 state.speed=Math.max(0,Math.min(390,state.speed+accel));
 const lift=Math.max(0,(state.speed-65)/150)*(state.speed>65?1:0);
 const climb=(lift-0.35)*state.pitch*2.2 + (lift-0.58)*12;
 if(state.grounded&&state.speed>145&&!state.brake){state.grounded=false;state.phase='TAKEOFF';toast('Rotation · positive rate of climb');}
 if(!state.grounded){state.vs=THREE.MathUtils.damp(state.vs,climb*55,1.1,dt);state.alt=Math.max(0,state.alt+state.vs*dt/60);if(state.alt<1&&state.speed<85){state.grounded=true;state.phase='LANDING';state.landed=true;state.vs=0;setTimeout(()=>{if(state.landed){$('resultText').textContent='Touchdown recorded at '+Math.round(state.speed)+' knots. Flight duration '+Math.floor(state.elapsed/60)+' min.';$('score').innerHTML=Math.max(35,Math.round(100-Math.abs(state.speed-135)*.5-Math.abs(state.roll)*18))+'<span>/100</span>';$('resultOverlay').classList.remove('hidden');}},900);}}
 else {state.vs=0;state.alt=0;}
 state.fuel=Math.max(0,state.fuel-state.throttle*0.003*dt);
 state.phase=state.grounded?(state.speed<20?'TAXI':'TAKEOFF'):state.alt<1200?'CLIMB':state.vs< -5?'DESCENT':'CRUISE';
 const hd=state.heading*Math.PI/180;
 aircraftRoot.position.x+=Math.sin(hd)*state.speed*dt*.32;
 aircraftRoot.position.z-=Math.cos(hd)*state.speed*dt*.32;
 aircraftRoot.position.y=state.alt+1.8;
 // Gate checks: cross the green frame opening while centered inside its safe window.
 if(state.gateIndex<gates.length){
   const gate=gates[state.gateIndex], localX=Math.abs(aircraftRoot.position.x-gate.position.x), localY=Math.abs(aircraftRoot.position.y-gate.position.y);
   if(state.previousZ>gate.position.z && aircraftRoot.position.z<=gate.position.z){
     if(localX<62 && localY<47 && state.speed>85){showGateQuestion(state.gateIndex);}
     else{toast('SEJAJARKAN PESAWAT DENGAN GERBANG HIJAU · ALIGN WITH GATE');}
   }
 }
 state.previousZ=aircraftRoot.position.z;
 // Destination reached: arrive near the destination runway after completing all learning gates.
 if(state.gateIndex===gates.length && aircraftRoot.position.z<=-4550 && !state.destinationReached){
   state.destinationReached=true;state.phase='APPROACH';toast('DESTINATION IN SIGHT · PREPARE TO LAND');
 }
 aircraftRoot.position.y=state.alt+1.8;
 aircraftRoot.rotation.order='YXZ';aircraftRoot.rotation.y=hd;aircraftRoot.rotation.x=state.pitch;aircraftRoot.rotation.z=-state.roll;
 aircraftVisual.userData.gear.visible=state.gear;
 clouds.position.x-=dt*2;
 const target=aircraftRoot.position.clone();
 let offset;
 if(state.camera==='cockpit')offset=new THREE.Vector3(0,3,-5).applyEuler(aircraftRoot.rotation);
 else if(state.camera==='side')offset=new THREE.Vector3(32,8,0).applyEuler(new THREE.Euler(0,hd,0));
 else if(state.camera==='top')offset=new THREE.Vector3(0,75,5).applyEuler(new THREE.Euler(0,hd,0));
 else offset=new THREE.Vector3(0,10,34).applyEuler(new THREE.Euler(0,hd,0));
 const camPos=target.clone().add(offset);camera.position.lerp(camPos,1-Math.exp(-3*dt));camera.lookAt(target.clone().add(new THREE.Vector3(0,2,0)));
 $('phase').textContent=state.phase;$('speed').textContent=String(Math.round(state.speed)).padStart(3,'0');$('altitude').textContent=String(Math.round(state.alt*3.28084)).padStart(5,'0');$('vspeed').textContent=(state.vs>=0?'+':'')+Math.round(state.vs*3.28084).toString();$('heading').textContent=String(Math.round(state.heading)).padStart(3,'0')+'°';
 $('throttleText').textContent=Math.round(state.throttle*100)+'%';$('throttleBar').style.width=(state.throttle*100)+'%';if(document.activeElement!==throttleLever)throttleLever.value=Math.round(state.throttle*100);$('leverValue').textContent=Math.round(state.throttle*100)+'%';$('flapsText').textContent=state.flaps+'°';$('flapsBar').style.width=(state.flaps/30*100)+'%';$('fuelText').textContent=Math.round(state.fuel)+'%';$('fuelBar').style.width=state.fuel+'%';$('gearText').textContent=state.gear?'DOWN':'UP';$('routeProgress').style.width=Math.min(100,state.elapsed/240*100)+'%';
 const alert=state.speed>340?'OVERSPEED WARNING':state.speed>0&&state.speed<70&&!state.grounded?'STALL WARNING':state.alt>0&&state.gear?'GEAR DOWN':'';
 $('alerts').textContent=alert;
}
function animate(now){requestAnimationFrame(animate);const dt=Math.min(.05,(now-last)/1000);last=now;update(dt);renderer.render(scene,camera);$('clock').textContent='LOCAL '+new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});}
requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));});
