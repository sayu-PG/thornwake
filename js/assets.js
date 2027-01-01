// Loads every model, scan and sky, with real byte progress.
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {U,patch,o_tex,d_tex,tri_c,tri_s} from './mat.js';
export const A={geo:{},mat:{},tex:{},model:{},env:{},all:[]};
const base=new URL('../assets/',import.meta.url).href;
export async function load(renderer,onP){
  const sizes={'kestrel.json':1.68,'swarm.json':2.63,'forest.json':.94,'scans.json':.30,'foliage.webp':.96,'barkA.webp':.85,'barkA_n.webp':1.12,'barkB.webp':.76,'barkB_n.webp':1.11,'gLitter.webp':1.07,'gLitter_n.webp':1.63,'gMoss.webp':1.45,'gMoss_n.webp':2.13,'gMud.webp':.9,'gMud_n.webp':2.04,'s_*':4.81};
  const small=matchMedia('(pointer:coarse)').matches; // phones and tablets get half-size textures to protect memory
  const tot=Object.values(sizes).reduce((a,b)=>a+b,0),got={};
  let rep=(f,b)=>{got[f]=b/1e6;onP(Math.min(1,Object.values(got).reduce((a,b)=>a+b,0)/tot))};
  const get=async f=>{for(let k=0;;k++)try{const r=await fetch(base+f);if(!r.ok)throw Error(f+' '+r.status);const rd=r.body.getReader(),ch=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);n+=value.length;rep(f,n)}return new Blob(ch)}catch(e){if(k>2)throw e;await new Promise(r=>setTimeout(r,500*(k+1)))}};
  const an=Math.min(16,renderer.capabilities.getMaxAnisotropy());
  const tex=async(f,srgb,flip=false)=>{const b=await get(f);const url=URL.createObjectURL(b);const img=new Image();img.src=url;await img.decode();let src=img;if(small&&img.width>1024&&!/foliage|fern/.test(f)){src=document.createElement('canvas');src.width=src.height=1024;src.getContext('2d').drawImage(img,0,0,1024,1024)}const t=new THREE.Texture(src);t.flipY=flip;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.anisotropy=an;t.needsUpdate=true;A.all.push(t);return t};
  // models travel as base64 inside JSON, which every viewer of a shared link can load
  const gl=new GLTFLoader(),glb=async f=>{const j=JSON.parse(await(await get(f)).text()),b=Uint8Array.from(atob(j.glb),c=>c.charCodeAt(0));const g=await gl.parseAsync(b.buffer,'');g.maps={};await Promise.all(Object.entries(j.maps||{}).map(async([m,t])=>{g.maps[m]={map:t.map&&await tex(t.map,true),nor:t.nor&&await tex(t.nor,false)}}));return g};
  const T=['barkA','barkB','gLitter','gMoss','gMud'];
  const [k,s,f,sc,fol,...tx]=await Promise.all([glb('kestrel.json'),glb('swarm.json'),glb('forest.json'),glb('scans.json'),tex('foliage.webp',true),...T.flatMap(n=>[tex(n+'.webp',true),tex(n+'_n.webp',false)])]);
  T.forEach((n,i)=>{A.tex[n]=tx[i*2];A.tex[n+'_n']=tx[i*2+1]});
  U.uMoss.value=A.tex.gMoss;o_tex.tA.value=A.tex.gLitter;o_tex.nA.value=A.tex.gLitter_n;o_tex.tB.value=A.tex.gMoss;o_tex.nB.value=A.tex.gMoss_n;o_tex.tC.value=A.tex.gMud;o_tex.nC.value=A.tex.gMud_n;
  // ── materials
  const grunge=makeGrunge();
  const M=A.mat,std=(o,p)=>patch(new THREE.MeshStandardMaterial(o),p);
  const phys=(o,p)=>patch(new THREE.MeshPhysicalMaterial(o),p);
  const worn={roughnessMap:grunge.r,normalMap:grunge.n,normalScale:new THREE.Vector2(.35,.35),vertexColors:true};
  M.paintA=phys({color:0xd05010,metalness:.35,roughness:.62,clearcoat:.75,clearcoatRoughness:.16,...worn},{wetMat:1});
  M.paintB=phys({color:0xd8ccb0,metalness:.2,roughness:.7,clearcoat:.6,clearcoatRoughness:.2,...worn},{wetMat:1});
  M.dark=std({color:0x15171a,metalness:.75,roughness:.72,...worn},{wetMat:1});M.steel=std({color:0x9a9a96,metalness:1,roughness:.52,...worn},{wetMat:1});M.brass=std({color:0xb87a34,metalness:1,roughness:.5,...worn},{wetMat:1});
  M.rubber=std({color:0x0a0a0a,roughness:.9,vertexColors:true},{});M.leather=std({color:0x3a1e10,...worn,roughnessMap:null,roughness:.82,normalScale:new THREE.Vector2(.9,.9)},{});M.cloth=std({color:0x2c3430,...worn,roughnessMap:null,roughness:.98,normalScale:new THREE.Vector2(1.3,1.3)},{});
  M.glowP=std({color:0x001010,emissive:0x22e6ff,emissiveIntensity:1},{hot:4});M.glowE=std({color:0x100004,emissive:0xff1030,emissiveIntensity:1},{hot:6});M.glowA=std({color:0x140a00,emissive:0xff8a14,emissiveIntensity:1},{hot:3.4});
  M.chitin=phys({color:0x120b10,metalness:.5,roughness:.55,clearcoat:.8,clearcoatRoughness:.25,...worn},{wetMat:1});M.chitin2=std({color:0x40222a,metalness:.55,roughness:.7,...worn},{wetMat:1});M.bone=std({color:0x7d6d60,roughness:.8,...worn},{wetMat:1});
  M.glyph=std({color:0x02100e,emissive:0x3affc8,emissiveIntensity:1},{hot:1.6});M.glass=new THREE.MeshPhysicalMaterial({color:0xcfe8ee,roughness:.04,metalness:0,transparent:true,opacity:.13,side:THREE.DoubleSide,envMapIntensity:1.6,depthWrite:false});
  M.screen=new THREE.MeshBasicMaterial({color:0xffffff});M.visor=std({color:0x060809,metalness:1,roughness:.12},{});
  M.stone=std({color:0x8d8b80,roughness:.95,map:null,vertexColors:true,normalMap:A.tex.gMud_n,normalScale:new THREE.Vector2(1,1)},{wetMat:1});
  M.cap=phys({color:0x2a5870,roughness:.5,clearcoat:.4,emissive:0x0a5a70,emissiveIntensity:1,vertexColors:true},{hot:1.4});M.stem=std({color:0xa89c84,roughness:.85,emissive:0x04222c,emissiveIntensity:1,vertexColors:true},{hot:1.5});
  M.barkA=std({map:A.tex.barkA,normalMap:A.tex.barkA_n,normalScale:new THREE.Vector2(1.7,1.7),roughness:.94,vertexColors:true},{bark:1,gain:1.0,wetMat:1});
  M.barkB=std({map:A.tex.barkB,normalMap:A.tex.barkB_n,normalScale:new THREE.Vector2(1.7,1.7),roughness:.94,vertexColors:true},{bark:1,gain:1.15,wetMat:1});
  const leaf=(p,o={})=>std({map:fol,alphaTest:.42,side:THREE.DoubleSide,roughness:.95,vertexColors:true,envMapIntensity:.75,...o},{leaf:1,...p});
  M.crown=leaf({wind:.16,windH:9,up:9,gain:1.05});M.brush=leaf({wind:.07,windH:1.6,up:1.6,gain:1.0});
  M.shadowLeaf=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:fol,alphaTest:.42,side:THREE.DoubleSide});
  A.leafTex=fol;
  M.terrain=std({color:0xffffff,roughness:1},{terrain:1});
  // ── geometry
  const collect=(g,store)=>g.scene.traverse(o=>{if(o.isMesh)(store[o.parent.isGroup&&o.parent!==g.scene?o.parent.name:o.name]??=[]).push(o)});
  const F={};collect(f,F);for(const n in F)A.geo[n]=F[n].map(m=>({g:m.geometry,m:m.material.name}));
  const S={};collect(sc,S);for(const n in S)A.geo[n]=S[n].map(m=>{const t=m.material;const fern=n.startsWith('fern');
    const mm=(M['scan_'+t.name]??=std({map:sc.maps[t.name].map,normalMap:sc.maps[t.name].nor||null,roughness:.92,...(fern?{side:THREE.DoubleSide,alphaTest:.45,envMapIntensity:.7}:{})},fern?{leaf:1,wind:.05,windH:1,up:1.1,gain:.80}:{wetMat:1}));return{g:m.geometry,m:'scan_'+t.name}});
  const white=g=>{if(!g.attributes.color)g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));return g};
  const prep=g=>{const o={};for(const c of [...g.scene.children]){c.traverse(m=>{if(m.isMesh){white(m.geometry);const n=m.material.name;m.material=M[n]||m.material;m.castShadow=n!=='glass'&&n!=='screen';m.receiveShadow=true;if(n==='glass')m.renderOrder=5}});o[c.name]=c}return o};
  A.model.kestrel=prep(k);Object.assign(A.model,prep(s));
  M.gem=phys({color:0xff9a1f,metalness:0,roughness:.06,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:2.2,emissive:0xff7a08,emissiveIntensity:.6,flatShading:true},{});A.model.amber.traverse(o=>{if(o.isMesh)o.material=M.gem});
  // ── desert pack: racer, rivals, bear, stadium, scanned rock. Loads in the background once the menu is up.
  A.loadDesert=()=>A._d??=(async()=>{const G={},TT=18.8;rep=(f,b)=>{G[f]=b/1e6;A.dProg=Math.min(1,Object.values(G).reduce((a,b)=>a+b,0)/TT)};A.dNew=A.all.length;
    const D=['dSand','dDune','dCliffT','dRock'],[ra,ri,be,ar,dr,...t]=await Promise.all([glb('racer.json'),glb('rivals.json'),glb('bear.json'),glb('arena.json'),glb('drocks.json'),...D.flatMap(n=>[tex(n+'.webp',true),tex(n+'_n.webp',false)])]);
    d_tex.tA.value=t[0];d_tex.nA.value=t[1];d_tex.tB.value=t[2];d_tex.nB.value=t[3];d_tex.tC.value=tri_c.tM.value=t[4];d_tex.nC.value=tri_c.tN.value=t[5];tri_s.tM.value=t[6];tri_s.tN.value=t[7];
    M.desert=std({color:0xffffff,roughness:1},{terrain:2});M.cliff=std({color:0xffffff,roughness:.95,vertexColors:true},{tri:1});M.sandstone=std({color:0xffffff,roughness:.95,vertexColors:true},{tri:2});
    M.hot=std({color:0x140400,metalness:.6,roughness:.6,emissive:0xff4a0c,emissiveIntensity:1,vertexColors:true},{hot:2.2});M.denim=std({color:0x1b3350,...worn,roughnessMap:null,roughness:.95,normalScale:new THREE.Vector2(1.2,1.2)},{});M.knitN=std({color:0x131d38,...worn,roughnessMap:null,roughness:1,normalScale:new THREE.Vector2(1.6,1.6)},{});M.knitR=std({color:0xa01622,...worn,roughnessMap:null,roughness:1,normalScale:new THREE.Vector2(1.6,1.6)},{});M.eye=phys({color:0x120603,roughness:.12,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6},{});M.tooth=phys({color:0xf4ead2,roughness:.3,clearcoat:.6},{});M.nose=phys({color:0x060505,roughness:.35,clearcoat:.8,clearcoatRoughness:.2},{});M.tongue=phys({color:0x8c2226,roughness:.4,clearcoat:.5},{});
    M.sailA=std({color:0x9c2c10,roughness:.95,side:THREE.DoubleSide},{flap:1});M.sailB=std({color:0xc9a866,roughness:.95,side:THREE.DoubleSide},{flap:1});M.crowd=std({color:0xffffff,roughness:.95},{crowd:1});M.skin=M.crowd;M.board=new THREE.MeshBasicMaterial();
    M.lamps=[0,1,2,3,4].map(()=>std({color:0x0a0202,emissive:0xff1020,emissiveIntensity:.02},{hot:9}));M.fur=std({color:0xffffff,vertexColors:true,envMapIntensity:.8},{fur:20});M.furBase=std({color:0x555555,roughness:1,vertexColors:true},{});
    M.rPaint=M.paintA;M.rPaint2=M.paintB;A.paint=(c,m=.35)=>phys({color:new THREE.Color(...c),metalness:m,roughness:.62,clearcoat:.75,clearcoatRoughness:.16,...worn},{wetMat:1});
    const E={};collect(dr,E);for(const n in E)A.geo[n]=E[n].map(m=>{const t=m.material;M['scan_'+t.name]??=std({map:dr.maps[t.name].map,normalMap:dr.maps[t.name].nor||null,roughness:.93,side:THREE.DoubleSide,color:/drone/.test(t.name)?0xffb48c:/boulder/.test(t.name)?0xffc8a0:0xffffff},{});return{g:m.geometry,m:'scan_'+t.name}});M.mesa=M.scan_drone_rock_02;
    const F2={};collect(ar,F2);for(const n of['fan','marker','rockArch','spire0_0','spire0_1','spire1_0','spire1_1','spire2_0','spire2_1'])A.geo[n]=F2[n].map(m=>({g:white(m.geometry),m:m.material.name}));
    A.model.racer=prep(ra);Object.assign(A.model,prep(ri),prep(be));const P=prep(ar);for(const n of['stand','sailA','sailB','gantry','board','lamp0','lamp1','lamp2','lamp3','lamp4'])A.model[n]=P[n];A.dReady=true;return A})();
  return A}
function makeGrunge(){ // procedural scratches, smudges and pitting for painted metal
  const n=512,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.fillStyle='#a8a8a8';x.fillRect(0,0,n,n);
  for(let i=0;i<260;i++){const r=20+Math.random()*90,X=Math.random()*n,Y=Math.random()*n;for(const[dx,dy]of[[0,0],[n,0],[-n,0],[0,n],[0,-n]]){const g=x.createRadialGradient(X+dx,Y+dy,0,X+dx,Y+dy,r),v=Math.random()<.5?255:60;g.addColorStop(0,`rgba(${v},${v},${v},.10)`);g.addColorStop(1,`rgba(${v},${v},${v},0)`);x.fillStyle=g;x.fillRect(0,0,n,n)}}
  const h=document.createElement('canvas');h.width=h.height=n;const y=h.getContext('2d');y.fillStyle='#808080';y.fillRect(0,0,n,n);
  for(let i=0;i<420;i++){const X=Math.random()*n,Y=Math.random()*n,a=Math.random()*6.28,L=Math.random()**2*90+4,al=Math.random()*.35;for(const q of[x,y]){q.strokeStyle=q===x?`rgba(255,255,255,${al})`:`rgba(0,0,0,${al})`;q.lineWidth=.6+Math.random();q.beginPath();q.moveTo(X,Y);q.lineTo(X+Math.cos(a)*L,Y+Math.sin(a)*L);q.stroke()}}
  for(let i=0;i<1600;i++){y.fillStyle=`rgba(${Math.random()<.5?0:255},0,0,.12)`.replace(',0,0',Math.random()<.5?',0,0':',255,255');y.fillRect(Math.random()*n,Math.random()*n,1.5,1.5)}
  const d=y.getImageData(0,0,n,n).data,o=y.createImageData(n,n),H=(i,j)=>d[(((j+n)%n)*n+(i+n)%n)*4]/255;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=(j*n+i)*4;o.data[k]=128+(H(i-1,j)-H(i+1,j))*220;o.data[k+1]=128+(H(i,j-1)-H(i,j+1))*220;o.data[k+2]=255;o.data[k+3]=255}
  y.putImageData(o,0,0);const t=c=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1.4,1.4);t.anisotropy=4;return t};return{r:t(c),n:t(h)}}
export async function sky(name,uT){ // rolls the panorama so its real sun sits where the game's sun is
  if(A.env[name])return A.env[name];
  const j=await(await fetch(base+`env_${name}.json`)).json();const b=Uint8Array.from(atob(j.data),c=>c.charCodeAt(0)),{w,h}=j,d=new Float32Array(w*h*4),sh=Math.round((j.u-uT)*w);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const s=(y*w+(x+sh+2*w)%w)*4,e=2**(b[s+3]-128)/255,t=((h-1-y)*w+x)*4;d[t]=Math.min(9,b[s]*e);d[t+1]=Math.min(9,b[s+1]*e);d[t+2]=Math.min(9,b[s+2]*e);d[t+3]=1}
  const q=new THREE.DataTexture(d,w,h,THREE.RGBAFormat,THREE.FloatType);q.mapping=THREE.EquirectangularReflectionMapping;q.minFilter=q.magFilter=THREE.LinearFilter;q.needsUpdate=true;
  const img=new Image();img.src=base+`sky_${name}.webp`;img.crossOrigin='';await img.decode();const bg=new THREE.Texture(img);bg.colorSpace=THREE.SRGBColorSpace;bg.wrapS=THREE.RepeatWrapping;bg.minFilter=THREE.LinearFilter;bg.generateMipmaps=false;bg.needsUpdate=true;
  return A.env[name]={bg,eq:q,roll:j.u-uT}}
