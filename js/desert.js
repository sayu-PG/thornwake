// The desert circuit: one closed 4.2 km lap (arena, spires, two canyons, dunes), its stadium, crowd and horizon.
import * as THREE from 'three';
import {A} from './assets.js';
import {U} from './mat.js';
import {rng,noise2,smooth,clamp,lerp,TAU,pick} from './util.js';
export const LAP=4200,NC=LAP/60,CREST=[545,790,1985,2170,2480,2600,3660,3820],ARCH=[1010,1290,1560,1880,2850,3130,3400];
const w=TAU/LAP,N=LAP+2,C=new Float32Array(N),B=new Float32Array(N),K=new Float32Array(N),WL=new Float32Array(N),WR=new Float32Array(N),AR=new Float32Array(N);
const cx=s=>80*(Math.cos(w*s)-1)+14*(Math.cos(3*w*s)-1)-4*(Math.cos(7*w*s)-1)+30*(Math.sin(2*w*s)/2-Math.sin(5*w*s)/5);
const box=(u,a,b,e)=>smooth(a-e,a+e,u)*(1-smooth(b-e,b+e,u));
for(let i=0;i<N;i++){const u=i%LAP,t=w*u,k=box(u,960,1700,70)+box(u,2780,3480,70),ar=1-smooth(190,330,Math.min(u,LAP-u));C[i]=cx(i);K[i]=k;AR[i]=ar;
  let b=3*Math.sin(3*t+1)+2*Math.sin(8*t)+1*Math.sin(21*t);const flat=3*Math.sin(1);b=lerp(b,flat,ar);for(const c of CREST){const q=u-c;if(q>-34&&q<0)b+=3.3*smooth(-34,0,q);else if(q>=0&&q<8)b+=3.3*(1-smooth(0,8,q))}B[i]=b;
  const wb=3*Math.sin(37*t)+2*Math.sin(61*t+2),wc=2.4*Math.sin(41*t+1)+2*Math.sin(53*t);WL[i]=lerp(lerp(46,17+wb,k),24,ar);WR[i]=lerp(lerp(46,17+wc,k),24,ar)}
const at=(T,s)=>{let u=s%LAP;if(u<0)u+=LAP;const i=u|0;return T[i]+(T[i+1]-T[i])*(u-i)};
export const dCenter=s=>at(C,s),dCenterD=s=>at(C,s+1)-at(C,s),canyon=s=>at(K,s),arena=s=>at(AR,s),wall=(s,side)=>at(side<0?WL:WR,s);
export function dHeight(x,s){let u=s%LAP;if(u<0)u+=LAP;const i=u|0,f=u-i,g=T=>T[i]+(T[i+1]-T[i])*f,d0=x-g(C),d=Math.abs(d0),k=g(K),ar=g(AR),o=Math.max(0,d-g(d0<0?WL:WR));let h=g(B);
  if(ar<1){h+=(1-ar)*(noise2(x*.055+7,u*.055)-.5)*(.9+Math.min(3.5,o*.12));if(k<1)h+=(1-ar)*(1-k)*Math.min(18,Math.max(0,d-26)*.15)*(.3+1.15*noise2(x*.018+3,u*.018));
    if(k>0&&o>0){const r=noise2(x*.05,u*.05)*1.5*smooth(0,7,o),q=o*.30+r,fl=Math.floor(q),tq=Math.min(6.1,fl+smooth(.22,.80,q-fl));h+=k*tq*9.2*(.8+.4*noise2(x*.02+40,u*.02))}}
  if(d>84){const e=smooth(84,117,d);h=h*(1-e)-14*e}return h}
// Terrain for the whole lap, with long-range sun shadow baked per vertex. Built once, in slices.
export const lap={ready:false,c:[]};const NX=105,NS=25;
export async function bakeLap(D,pause,prog){if(lap.ready)return;for(let k=0;k<NC;k++){const s0=k*60,mx=Math.round(dCenter(s0+30)/2.5)*2.5,hs=new Float32Array((NX+2)*(NS+2)),n=NX*NS,P=new Float32Array(n*3),Nn=new Float32Array(n*3),T=new Float32Array(n),S=new Float32Array(n);
    for(let j=-1;j<=NS;j++)for(let q=-1;q<=NX;q++)hs[(j+1)*(NX+2)+q+1]=dHeight(mx+(q-52)*2.5,s0+j*2.5);
    for(let j=0;j<NS;j++)for(let q=0;q<NX;q++){const a=j*NX+q,x=mx+(q-52)*2.5,s=s0+j*2.5,h=(dj,dk)=>hs[(j+1+dj)*(NX+2)+q+1+dk],y=h(0,0);P[a*3]=x;P[a*3+1]=y;P[a*3+2]=-j*2.5;const dx=(h(0,1)-h(0,-1))/5,dz=-(h(1,0)-h(-1,0))/5,l=1/Math.hypot(dx,1,dz);Nn[a*3]=-dx*l;Nn[a*3+1]=l;Nn[a*3+2]=-dz*l;T[a]=1-smooth(5,15,Math.abs(x-dCenter(s)));
      let sh=1;for(let t=3;t<95&&sh>0;t*=1.38){const e=dHeight(x+D.x*t,s-D.z*t)-(y+.3+D.y*t);if(e>-.06*t-.4)sh=Math.min(sh,clamp(.5-e/(.12*t+.8),0,1))}S[a]=sh}
    lap.c.push({cx:mx,P,N:Nn,T,S});if(k%4===3){prog?.(k/NC);await pause()}}lap.ready=true}
const e=new THREE.Euler(),q=new THREE.Quaternion(),m4=new THREE.Matrix4(),v=new THREE.Vector3(),sc=new THREE.Vector3(),col=new THREE.Color();
const mtx=(x,y,z,ry,k,rx=0,rz=0,ky=k)=>{e.set(rx,ry,rz,'YXZ');return m4.compose(v.set(x,y,z),q.setFromEuler(e),sc.set(k,ky,k))};
const CAPD={P0:9,P1:9,P2:9,dRockA:26,dRockB:90,dCliff:7,dQuiver:5,rockArch:1,marker:4};
export function makeD(world){const root=new THREE.Group(),c={root,kind:'desert',im:{},trees:[],blocks:[],arches:[],soft:[]},n=NX*NS,g=new THREE.BufferGeometry();for(const[k,z]of[['position',3],['normal',3],['trail',1],['shade',1]])g.setAttribute(k,new THREE.BufferAttribute(new Float32Array(n*z),z));
  const ix=[];for(let j=0;j<NS-1;j++)for(let i=0;i<NX-1;i++){const a=j*NX+i;ix.push(a,a+1,a+NX,a+1,a+NX+1,a+NX)}g.setIndex(ix);c.ter=new THREE.Mesh(g,A.mat.desert);c.ter.receiveShadow=c.ter.castShadow=true;c.ter.frustumCulled=false;root.add(c.ter);
  const add=(k,geo,mat,cap,sh=true)=>{const m=new THREE.InstancedMesh(geo,mat,cap);m.count=0;m.castShadow=sh;m.receiveShadow=true;m.visible=false;root.add(m);(c.im[k]??=[]).push(m)};
  for(let i=0;i<3;i++)add('tP'+i,A.geo[`spire${i}_0`][0].g,A.mat.cliff,CAPD['P'+i]);
  for(const k of['dRockA','dRockB','dCliff','dQuiver'])add(k,A.geo[k][0].g,A.mat[A.geo[k][0].m],CAPD[k]);add('pebble',A.geo.dRockB[0].g,A.mat[A.geo.dRockB[0].m],80,false);
  for(const p of A.geo.rockArch)add('rockArch',p.g,A.mat[p.m],1);for(const p of A.geo.marker)add('marker',p.g,A.mat[p.m],4,false);world.scene.add(root);return c}
export function genD(world,i){const c=world.pools.desert.pop()||makeD(world),k=((i%NC)+NC)%NC,R=rng(world.seed*7919+k*104729+3),s0=i*60,L=lap.c[k];Object.assign(c,{i,s0,trees:[],blocks:[],arches:[],soft:[],biome:'desert'});c.root.visible=true;c.root.position.set(0,0,-s0);for(const n in c.im)for(const m of c.im[n])m.count=0;
  const G=c.ter.geometry.attributes;G.position.array.set(L.P);G.normal.array.set(L.N);G.trail.array.set(L.T);G.shade.array.set(L.S);for(const n in G)G[n].needsUpdate=true;
  const put=(n,x,y,s,ry,kk,rx=0,rz=0,ky=kk,t=1)=>{mtx(x,y,-(s-s0),ry,kk,rx,rz,ky);let id=-1;for(const m of c.im[n]){if(m.count>=m.instanceMatrix.count)return-1;id=m.count++;m.setMatrixAt(id,m4);if(n!=='marker')m.setColorAt(id,col.setRGB(t,t,t))}return id};
  const H=dHeight,u0=k*60,K=canyon(s0+30),Ar=arena(s0+30),far=(s,l)=>{const u=((s%LAP)+LAP)%LAP;return l.every(z=>Math.abs(z-u)>24)};
  // stone spires
  for(let gs=0;gs<3;gs++)for(let gx=-5;gx<=5;gx++){const s=s0+(gs+.15+.7*R())*20,x=dCenter(s)+(gx+(R()-.5)*.8)*15,d=Math.abs(x-dCenter(s)),r0=R(),ty='P'+Math.floor(R()*3),kk=.62+R()*.62,ry=R()*TAU,ti=.85+R()*.3,ky=kk*(.8+R()*.5);if(Ar>.02||!far(s,ARCH)||!far(s,CREST))continue;const p=K>.5?(d<8?0:d<13?.10:0):d<7?.03:d<20?.13:.19;if(r0>p)continue;const y=H(x,s)-.4,idx=put('t'+ty,x,y,s,ry,kk*(K>.5?.7:1),0,0,ky,ti);if(idx<0)continue;const k2=kk*(K>.5?.7:1);c.trees.push({x,s,y,r:[2.0,2.35,1.75][+ty[1]]*k2*1.05,ty,k:k2,ry,idx,ti,alive:true,near:false,c})}
  const clear=(x,s,r)=>c.trees.every(t=>Math.hypot(t.x-x,t.s-s)>t.r+r);
  const ground=(x,s,r)=>Math.min(H(x,s),H(x+r,s),H(x-r,s),H(x,s+r),H(x,s-r));
  for(const A0 of ARCH)if(A0>=u0&&A0<u0+60){const s=s0+A0-u0,x=dCenter(s);put('rockArch',x,H(x,s)-.5,s,-Math.atan(dCenterD(s)),1.06);c.arches.push({x:x-16.2,s,r:3.1},{x:x+16.2,s,r:3.1})}
  if(Ar<.02)for(const sd of[-1,1]){ // scanned cliff faces along the foot of the canyon, outcrops in the open
    for(let a=0;a<(K>.5?3:1);a++){const s=s0+10+a*20+R()*12;if(K<=.5&&R()<.45)continue;const kk=K>.5?.75+R()*.6:.9+R()*1.1,o=K>.5?wall(s,sd)+4.4*kk:38+R()*40,x=dCenter(s)+sd*o;put('dCliff',x,H(dCenter(s)+sd*(K>.5?wall(s,sd)-1:o-4),s)-1.0,s,-sd*(Math.PI/2-(K>.5?.0:.5))+(R()-.5)*.5,kk,0,0,kk*(.8+R()*.5),.9+R()*.3)}
    for(let a=0;a<12;a++){const s=s0+R()*60,wl=wall(s,sd),o=K>.5?wl-1.6+R()*3:Math.min(9+R()*R()*60,80),x=dCenter(s)+sd*o,kk=K>.5?.35+R()*.9:.4+R()*1.5;if(o<14&&K<=.5&&kk>.8)continue;put('dRockA',x,ground(x,s,kk)-.1*kk,s,R()*TAU,kk,(R()-.5)*.3,0,kk,.8+R()*.4)}
    for(let a=0;a<34;a++){const s=s0+R()*60,o=2.5+R()*R()*(K>.5?wall(s,sd):55),x=dCenter(s)+sd*o,kk=.05+R()*R()*(o<10?.16:.55);put(kk<.2?'pebble':'dRockB',x,H(x,s)-.12*kk,s,R()*TAU,kk,0,0,kk,.8+R()*.5)}
    if(K<.5&&R()<.6){const s=s0+R()*60,x=dCenter(s)+sd*(19+R()*40);if(clear(x,s,3))put('dQuiver',x,H(x,s)-.1,s,R()*TAU,.9+R()*.8,0,0,undefined,.9+R()*.3)}
    const s=s0+30,o=Math.min(wall(s,sd)-1.4,21),x=dCenter(s)+sd*o;if(clear(x,s,.6))put('marker',x,H(x,s),s,0,1)}
  if(Ar<.02&&far(s0+34,ARCH)&&far(s0+34,CREST)&&R()<.26){const s=s0+34,x=dCenter(s)+(R()-.5)*14,y=H(x,s);for(let a=-2;a<=2;a++)put('dRockA',x+a*2.9,y-.15,s+(R()-.5)*.8,R()*TAU,1.25+R()*.3);c.blocks.push({x,s,ry:0,hl:7.4,r:1.15,top:y+1.35});for(const t of c.trees)if(Math.abs(t.s-s)<9&&Math.abs(t.x-x)<12)world.hide(t)}
  for(const n in c.im)for(const m of c.im[n]){m.visible=m.count>0;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;if(m.count)m.computeBoundingSphere()}
  c.lod=-1;c.dist=null;return c}
// Stadium, start gantry, far mesas and the plain that runs to the horizon
export class Circuit{
  constructor(scene){const g=this.g=new THREE.Group();scene.add(g);this.arena=new THREE.Group();g.add(this.arena);const M=A.model,Q=A.mat;
    for(const sd of[1,-1]){const h=new THREE.Group();h.rotation.y=sd>0?0:Math.PI;h.position.x=sd*20;for(const n of['stand','sailA','sailB'])h.add(M[n].clone());this.arena.add(h)}
    const T=this.tower=new THREE.Group();for(const n of['gantry','board'])T.add(M[n].clone());this.lamps=[0,1,2,3,4].map(i=>{const l=M['lamp'+i].clone();l.traverse(o=>{if(o.isMesh)o.material=Q.lamps[i]});T.add(l);return Q.lamps[i]});this.arena.add(T);
    const cv=this.cv=document.createElement('canvas');cv.width=1408;cv.height=256;this.cx=cv.getContext('2d');this.tex=new THREE.CanvasTexture(cv);this.tex.colorSpace=THREE.SRGBColorSpace;this.tex.flipY=false;this.tex.anisotropy=8;T.traverse(o=>{if(o.isMesh&&o.parent.name==='board'||o.isMesh&&o.name==='board'){o.material=new THREE.MeshBasicMaterial({map:this.tex});o.castShadow=false}});
    const R=rng(4),pal=[[.75,.68,.55],[.55,.16,.07],[.10,.22,.30],[.62,.42,.12],[.22,.20,.18],[.80,.76,.70],[.28,.10,.12],[.16,.26,.14]],pts=[];for(const sd of[1,-1])for(let i=0;i<10;i++)for(let y=-81;y<81;y+=1.15)if(R()<.80)pts.push([sd*(20+5+3.4*i+1.2+R()*1.6),3.2+1.9*i-1,y+R()*.6,sd,R()]);
    this.fans=A.geo.fan.map(p=>{const m=new THREE.InstancedMesh(p.g,p.m==='leather'?Q.skin:Q.crowd,pts.length);pts.forEach(([x,y,z,sd,r],i)=>{m.setMatrixAt(i,mtx(x,y,z,-sd*Math.PI/2+(r-.5)*.8,.88+r*.26));const c=pal[Math.floor(r*97)%8],k=p.m==='leather'?[.45+.4*r,.32+.3*r,.24+.22*r]:c;m.setColorAt(i,col.setRGB(...k))});m.castShadow=false;m.receiveShadow=true;m.frustumCulled=false;this.arena.add(m);return m});
    this.plain=new THREE.Mesh(new THREE.PlaneGeometry(9000,9000).rotateX(-Math.PI/2),Q.desert);const n=this.plain.geometry.attributes.position.count;this.plain.geometry.setAttribute('trail',new THREE.BufferAttribute(new Float32Array(n),1));this.plain.geometry.setAttribute('shade',new THREE.BufferAttribute(new Float32Array(n).fill(1),1));this.plain.position.y=-12;this.plain.renderOrder=50;this.plain.frustumCulled=false;g.add(this.plain);
    const cl=A.geo.dCliff[0];this.ms=[];for(let i=0;i<46;i++){const sd=i%2?1:-1,near=i%3===0;this.ms.push([sd*(near?190+R()*160:420+R()*1300),i/46*LAP+R()*60,-sd*(Math.PI/4)+(R()-.5)*.7,(near?5:11)+R()*(near?5:16),.8+R()*.8])}
    this.mesa=new THREE.InstancedMesh(cl.g,A.mat.mesa,this.ms.length);this.mesa.frustumCulled=false;this.mesa.castShadow=false;g.add(this.mesa);this.last=1e9}
  update(s,force){const n=Math.round(s/LAP),z=n*LAP,on=Math.abs(s-z)<1000;this.arena.visible=on;if(on)this.arena.position.set(0,3*Math.sin(1),-z);const mz=Math.round(s/500)*500;this.plain.position.set(0,-12,-mz);
    if(force||Math.abs(s-this.last)>120){this.last=s;this.ms.forEach((m,i)=>{let ds=((m[1]-s)%LAP+LAP)%LAP;if(ds>LAP*.72)ds-=LAP;const S=s+ds;this.mesa.setMatrixAt(i,mtx(dCenter(S)+m[0],-14-m[3]*.3,-S,m[2],m[3],0,0,m[3]*m[4]))});this.mesa.instanceMatrix.needsUpdate=true}}
  lights(n,go){this.lamps.forEach((l,i)=>{l.emissive.setRGB(go?.1:1,go?1:.06,go?.35:.10);l.emissiveIntensity=go||i<n?1:.015})}
  board(rows,l,r){const x=this.cx;x.fillStyle='#07090a';x.fillRect(0,0,1408,256);x.fillStyle='#f58a2b';x.fillRect(0,0,1408,58);x.fillStyle='#1b0d02';x.font='900 50px "Big Shoulders Display","Barlow Condensed",sans-serif';x.textAlign='left';x.fillText(l,24,46);x.textAlign='right';x.fillText(r,1384,46);rows.slice(0,8).forEach((o,i)=>{const X=24+(i>>2)*700,Y=100+(i%4)*47;x.textAlign='left';x.font='700 42px "Barlow Condensed",sans-serif';x.fillStyle=o.me?'#ffb65e':'#f1e8d6';x.fillText(`${i+1}  ${o.name}`,X,Y);x.textAlign='right';x.fillStyle='#9fb9bd';x.fillText(o.gap,X+650,Y)});this.tex.needsUpdate=true}
}
