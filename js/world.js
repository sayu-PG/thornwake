// Streams the forest: terrain, instanced scans, collision data, and trees that can be felled.
import * as THREE from 'three';
import {A,sky} from './assets.js';
import {U,FOGF,patch} from './mat.js';
import {rng,noise2,smooth,clamp,lerp,TAU,pick} from './util.js';
import {BIOMES} from './config.js';
import {dCenter,dCenterD,dHeight,genD,lap} from './desert.js';
export const CL=60,AHEAD=7,BEHIND=2;
let DES=false;export const isDesert=()=>DES;
export const center=s=>DES?dCenter(s):38*Math.sin(s*.0021)+22*Math.sin(s*.0053+1.3)+9*Math.sin(s*.0117+.5)-22*Math.sin(1.3)-9*Math.sin(.5);
export const centerD=s=>DES?dCenterD(s):38*.0021*Math.cos(s*.0021)+22*.0053*Math.cos(s*.0053+1.3)+9*.0117*Math.cos(s*.0117+.5);
export function height(x,s){if(DES)return dHeight(x,s);const d=Math.abs(x-center(s)),o=Math.max(0,d-13);
  return 3*Math.sin(s*.011+x*.01)+1.6*Math.sin(s*.027+2)+Math.min(11,o*.13)*(0.75+.5*noise2(x*.02+9,s*.02))+(noise2(x*.07,s*.07)-.5)*(1+Math.min(2.6,o*.1))+(noise2(x*.31+40,s*.31)-.5)*.3}
const TT={A:{r:2.5,h:64,b:'barkA'},B:{r:1.75,h:58,b:'barkB'},C:{r:3.5,h:70,b:'barkA'}};
const parts=t=>t[0]==='P'?[[`spire${t[1]}_0`,'cliff']]:[[`trunk${t}_0`,TT[t].b],['crown'+t,'crown'],[`crown${t}_limbs`,TT[t].b]];
TT.P0={r:2,h:25,mid:14};TT.P1={r:2.3,h:20,mid:11};TT.P2={r:1.7,h:29,mid:16};const FT='ABC';
const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),sc=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0),ZERO=new THREE.Matrix4().makeScale(0,0,0),col=new THREE.Color();
const CAP={trunk:46,brush:70,grass:230,fern:64,rock:16,stump:4,log:4,arch:1,shroom:26,ruin:1};
export class World{
  constructor(scene,renderer){this.scene=scene;this.r=renderer;this.chunks=new Map();this.pools={forest:[],desert:[]};this.kind='forest';this.rg=62;this.falling=[];this.seed=1;this.q=1;this.biome=BIOMES.dawn;this.opt={width:16,logs:.4};
    this.sun=new THREE.DirectionalLight(0xffffff,5);this.sun.castShadow=true;const c=this.sun.shadow.camera;c.left=-62;c.right=62;c.top=62;c.bottom=-62;c.near=1;c.far=260;this.sun.shadow.bias=-.0006;this.sun.shadow.normalBias=.06;this.sun.shadow.mapSize.set(2048,2048);scene.add(this.sun,this.sun.target);
    this.dome=new THREE.Mesh(new THREE.SphereGeometry(850,48,32),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{...U,tex:{value:null},roll:{value:0},ex:{value:1}},vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
      fragmentShader:FOGF+`varying vec3 d;uniform sampler2D tex;uniform float roll,ex;void main(){vec3 n=normalize(d);vec2 uv=vec2(atan(n.z,n.x)/6.2831853+.5+roll,asin(clamp(n.y,-1.,1.))/3.14159265+.5);
        vec3 c=textureLod(tex,uv,0.).rgb;c=c*c*1.15+c*.55;c*=ex;float s=max(dot(n,uSun),0.);vec3 fc=mix(uFog,uFogS,pow(s,7.)*.85+.1*s);float f=1.-smoothstep(.03,.42,n.y);c=mix(c,fc,f*.97);c+=uFogS*(pow(s,900.)*14.+pow(s,60.)*.6);gl_FragColor=vec4(c,1.);}`}));
    this.dome.frustumCulled=false;this.dome.renderOrder=60;scene.add(this.dome);
    this.pm=new THREE.PMREMGenerator(renderer);this.envs={};this.dyn=new THREE.Group();scene.add(this.dyn);this.onFell=()=>{};this.onLand=()=>{}}
  dir(b){return new THREE.Vector3(Math.sin(b.az)*Math.cos(b.el),Math.sin(b.el),-Math.cos(b.az)*Math.cos(b.el))}
  async prepare(id){const b=BIOMES[id],D=this.dir(b),k=await sky(b.sky,Math.atan2(D.z,D.x)/TAU+.5);if(!this.envs[id]){this.envs[id]=this.pm.fromEquirectangular(k.eq).texture;this.r.initTexture(k.bg)}return k}
  async setBiome(id){this.want=id;const k=await this.prepare(id);if(this.want!==id)return;this.tr=null;this.apply(id,k)}
  apply(id,k){const b=BIOMES[id],D=this.dir(b);this.biome=b;this.biomeId=id;this.sunDir=D;this.scene.environment=this.envs[id];this.scene.environmentIntensity=b.env;
    this.dome.material.uniforms.tex.value=k.bg;this.dome.material.uniforms.roll.value=k.roll;this.dome.material.uniforms.ex.value=id==='desert'?1.0:id==='glow'?.035:id==='ember'?.8:id==='storm'?.42:id==='dawn'?.62:.85;
    U.uSun.value.copy(D);U.uFog.value.setRGB(...b.fog);U.uFogS.value.setRGB(...b.fogSun);U.uDen.value=b.dens;U.uLow.value=b.low;U.uWet.value=b.wet;U.uTint.value.setRGB(...b.tint);
    this.sun.color.setRGB(...b.sun);this.sun.intensity=b.sunI;const rg=id==='desert'?112:62;if(rg!==this.rg){this.rg=rg;const c=this.sun.shadow.camera;c.left=c.bottom=-rg;c.right=c.top=rg;c.far=id==='desert'?420:260;c.updateProjectionMatrix();this.sun.shadow.normalBias=id==='desert'?.12:.06}}
  async cross(id){this.want=id;const k=await this.prepare(id);if(this.want===id)this.tr={t:0,id,k,from:this.biome,den:U.uDen.value}}
  blend(dt){const T=this.tr;if(!T)return;T.t+=dt;const b=BIOMES[T.id],pk=.0165;if(T.t<1.1){const u=smooth(0,1.1,T.t),f=T.from;U.uDen.value=lerp(T.den,pk,u);U.uFog.value.setRGB(...f.fog.map((x,i)=>lerp(x,b.fog[i],u)));U.uFogS.value.setRGB(...f.fogSun.map((x,i)=>lerp(x,b.fogSun[i],u)))}
    else{if(!T.done){T.done=true;this.apply(T.id,T.k)}const u=smooth(1.1,3.2,T.t);U.uDen.value=lerp(pk,b.dens,u);if(u>=1)this.tr=null}}
  reset(seed,opt){this.seed=seed;const o=opt.desert?'desert':'forest';this.opt=opt;for(const c of this.chunks.values())this.free(c);this.chunks.clear();for(const f of this.falling)this.dyn.remove(f.obj);this.falling=[];this.kind=o;DES=o==='desert';if(this.circuit)this.circuit.g.visible=DES}
  free(c){c.root.visible=false;this.pools[c.kind].push(c)}
  make(){ // one reusable chunk with an InstancedMesh per part
    const root=new THREE.Group(),c={root,kind:'forest',im:{},trees:[],blocks:[],arches:[],soft:[]};
    const nx=105,ns=25,g=new THREE.BufferGeometry(),n=nx*ns;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('trail',new THREE.BufferAttribute(new Float32Array(n),1));
    const ix=[];for(let j=0;j<ns-1;j++)for(let i=0;i<nx-1;i++){const a=j*nx+i;ix.push(a,a+1,a+nx,a+1,a+nx+1,a+nx)}g.setIndex(ix);
    c.ter=new THREE.Mesh(g,A.mat.terrain);c.ter.receiveShadow=true;c.ter.frustumCulled=false;root.add(c.ter);
    const add=(k,geo,mat,cap,sh=true,rc=true)=>{const m=new THREE.InstancedMesh(geo,mat,cap);m.count=0;m.castShadow=sh;m.receiveShadow=rc;m.visible=false;if(mat===A.mat.crown||mat===A.mat.brush)m.customDepthMaterial=A.mat.shadowLeaf;root.add(m);(c.im[k]??=[]).push(m);return m};
    for(const t of FT){const b=A.mat[TT[t].b],tm=add('t'+t,A.geo[`trunk${t}_0`][0].g,b,CAP.trunk),px=add('t'+t,A.geo[`trunk${t}_1`][0].g,A.mat.ghost??=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false}),CAP.trunk,true,false);px.instanceMatrix=tm.instanceMatrix;px.ghost=true;add('c'+t,A.geo['crown'+t][0].g,A.mat.crown,CAP.trunk);add('l'+t,A.geo[`crown${t}_limbs`][0].g,b,CAP.trunk,false)}
    for(const p of A.geo.sapling)add('sap',p.g,p.m==='foliage'?A.mat.brush:A.mat.barkB,CAP.brush);
    add('bush',A.geo.bush[0].g,A.mat.brush,CAP.brush);add('grass',A.geo.grass[0].g,A.mat.brush,CAP.grass,false);
    for(const f of['fernA','fernB'])add(f,A.geo[f][0].g,A.mat[A.geo[f][0].m],CAP.fern,false);
    for(const f of['rockA','rockB','rockC'])add(f,A.geo[f][0].g,A.mat[A.geo[f][0].m],CAP.rock);
    add('stump',A.geo.stump[0].g,A.mat[A.geo.stump[0].m],CAP.stump);add('log',A.geo.log[0].g,A.mat[A.geo.log[0].m],CAP.log);add('arch',A.geo.rootArch[0].g,A.mat.barkA,1);
    for(const p of A.geo.shroom)add('shroom',p.g,p.m==='glowP'?A.mat.gill??=patch(new THREE.MeshStandardMaterial({color:0x04181c,emissive:0x1ad4ff,side:THREE.DoubleSide,vertexColors:true}),{hot:1.5}):A.mat[p.m],CAP.shroom);
    for(const p of A.geo.ruin)add('ruin',p.g,p.m==='glowP'?A.mat.glyph:A.mat[p.m],1);
    this.scene.add(root);return c}
  put(c,k,x,y,s,ry,sx,sy=sx,rx=0,rz=0,tint){e.set(rx,ry,rz,'YXZ');q.setFromEuler(e);m4.compose(v.set(x,y,-(s-c.s0)),q,sc.set(sx,sy,sx));let i=-1;for(const m of c.im[k]){if(m.count>=m.instanceMatrix.count)return-1;i=m.count++;m.setMatrixAt(i,m4);if(tint!==undefined&&!m.ghost){m.setColorAt(i,col.setRGB(tint*(1+.10*Math.sin(x*3)),tint,tint*(1-.08*Math.sin(x*5))))}}return i}
  gen(i){if(DES)return genD(this,i);const c=this.pools.forest.pop()||this.make(),R=rng(this.seed*7919+i*104729),s0=i*CL,b=this.biome;c.i=i;c.s0=s0;c.biome=this.biomeId;c.trees=[];c.blocks=[];c.arches=[];c.soft=[];c.root.visible=true;c.root.position.set(0,0,-s0);
    for(const k in c.im)for(const m of c.im[k])m.count=0;
    const cx=Math.round(center(s0+CL/2)/2.5)*2.5;c.cx=cx;
    // terrain
    const P=c.ter.geometry.attributes.position,N=c.ter.geometry.attributes.normal,T=c.ter.geometry.attributes.trail,nx=105,ns=25,hs=new Float32Array((nx+2)*(ns+2));
    for(let j=-1;j<=ns;j++)for(let k=-1;k<=nx;k++)hs[(j+1)*(nx+2)+k+1]=height(cx+(k-52)*2.5,s0+j*2.5);
    for(let j=0;j<ns;j++)for(let k=0;k<nx;k++){const a=j*nx+k,x=cx+(k-52)*2.5,s=s0+j*2.5,h=(dj,dk)=>hs[(j+1+dj)*(nx+2)+k+1+dk];P.setXYZ(a,x,h(0,0),-j*2.5);const dx=(h(0,1)-h(0,-1))/5,dz=-(h(1,0)-h(-1,0))/5,l=1/Math.hypot(dx,1,dz);N.setXYZ(a,-dx*l,l,-dz*l);T.setX(a,1-smooth(2,9.5,Math.abs(x-center(s))))}
    P.needsUpdate=N.needsUpdate=T.needsUpdate=true;
    // big trees on a jittered grid, thinned along the road
    const W=this.opt.width,thin=this.opt.thin??1,safe=s0<160||(s0>this.opt.safe-90&&s0<this.opt.safe+130),G=14.5,open=this.opt.clear||0;
    for(let gs=0;gs<4;gs++)for(let gx=-8;gx<=8;gx++){const s=s0+(gs+.15+.7*R())*CL/4,x=center(s)+(gx+(R()-.5)*.85)*G,d=Math.abs(x-center(s)),r0=R(),ty=pick(R,'AABBBC'),k=.72+R()*.5,ry=R()*TAU,ti=.75+R()*.45;
      let p=d<W*.62?(safe?0:.085*thin):d<W?(safe?0:.24*thin):b.density;if(d<9&&safe)continue;const gate=this.opt.gate;if(gate&&s>gate-120&&s<gate+60&&d<(Math.abs(s-gate)<14?21:13))continue;if(r0>p)continue;const tt=d<W&&ty==='C'?'B':ty;
      const y=height(x,s)-.3,idx=this.put(c,'t'+tt,x,y,s,ry,k,k*(.9+R()*.25),0,0,ti);if(idx<0)continue;this.put(c,'c'+tt,x,y,s,ry,k,k,0,0,.8+R()*.4);this.put(c,'l'+tt,x,y,s,ry,k,k,0,0,ti);
      c.trees.push({x,s,y,r:TT[tt].r*k*1.12,ty:tt,k,ry,idx,ti,alive:true,near:false,c})}
    const scatter=(n,sp,f)=>{for(let a=0;a<n;a++){const s=s0+R()*CL,side=R()<.5?-1:1,o=sp[0]+(sp[1]-sp[0])*R()**1.5,x=center(s)+side*o;f(x,height(x,s),s,o)}};
    const D=this.q>1?1:this.q>0?.8:.45;
    scatter(CAP.grass*D|0,[2.5,40],(x,y,s,o)=>this.put(c,'grass',x,y-.04,s,R()*TAU,.7+R()*.9+(o<9?0:.4),undefined,0,0,.6+R()*.6));
    scatter(CAP.fern*2*D|0,[5,44],(x,y,s,o)=>this.put(c,R()<.5?'fernA':'fernB',x,y-.05,s,R()*TAU,.9+R()*1.1,undefined,(R()-.5)*.2,0,.65+R()*.5));
    scatter(CAP.brush*D|0,[8,60],(x,y,s)=>this.put(c,'bush',x,y-.1,s,R()*TAU,.8+R()*1.3,undefined,0,0,.55+R()*.6));
    scatter(26*D|0,[7,62],(x,y,s)=>{const k=.7+R()*1.0;this.put(c,'sap',x,y,s,R()*TAU,k,undefined,0,0,.6+R()*.5);if(Math.abs(x-center(s))<24)c.soft.push({x,s,k})});
    scatter(20,[5,46],(x,y,s,o)=>{const k=(o<11?.45:.9)+R()*(o<11?.35:1.7);this.put(c,pick(R,['rockA','rockB','rockC']),x,Math.min(y,height(x+k,s),height(x-k,s),height(x,s+k),height(x,s-k))-.12*k,s,R()*TAU,k,undefined,0,0,.7+R()*.4)});
    scatter(3,[8,40],(x,y,s)=>this.put(c,'stump',x,y-.1,s,R()*TAU,.8+R()*.9,undefined,0,0,.8+R()*.3));
    // set pieces
    const gz=this.opt.gate&&Math.abs(s0+30-this.opt.gate)<100;if(i===7||(!safe&&!gz&&R()<this.opt.logs*.75)){const s=s0+(i===7?20:12+R()*36),x=center(s)+(i===7?0:(R()-.5)*16),ry=(R()-.5)*.5,k=.95+R()*.2;this.put(c,'log',x,height(x,s)-.05,s,ry,k,k,0,0,1);c.blocks.push({x,s,ry,hl:8.1*k,r:.75*k,top:height(x,s)+1.42*k})}
    if(!safe&&!gz&&i%3===0&&R()<.34){const s=s0+30,x=center(s)+(R()-.5)*6,ry=(R()-.5)*.4,k=1.02+R()*.15;this.put(c,'arch',x,height(x,s)-.8,s,ry,k,k,0,0,.9);c.arches.push({x:x-11*k,s,r:1.6*k},{x:x+11*k,s,r:1.6*k})}
    else if(!safe&&!gz&&R()<b.ruin){const s=s0+26,x=center(s)+(R()-.5)*5;this.put(c,'ruin',x,height(x,s)-.6,s,(R()-.5)*.3,1.12);c.arches.push({x:x-8.4,s,r:1.5},{x:x+8.4,s,r:1.5})}
    if(b.shroom)scatter(22,[8,52],(x,y,s,o)=>{const k=(.35+R()*1.0)*(o<14?.6:1);this.put(c,'shroom',x,y,s,R()*TAU,k,k*(.8+R()*.5),(R()-.5)*.2,(R()-.5)*.2)});
    // trees must not sit inside set pieces
    for(const a of c.arches.concat(c.blocks.map(b=>({x:b.x,s:b.s,r:4}))))for(const t of c.trees)if(Math.abs(t.s-a.s)<9&&Math.abs(t.x-c.arches.reduce((m,z)=>z===a?a.x:m,a.x))<a.r+t.r+3)this.hide(t);
    for(const k in c.im)for(const m of c.im[k]){m.visible=m.count>0;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;if(m.count)m.computeBoundingSphere()}
    c.lod=-1;c.dist=null;return c}
  hide(t){t.alive=false;for(const k of['t','c','l'])for(const m of t.c.im[k+t.ty]||[]){m.setMatrixAt(t.idx,ZERO);m.instanceMatrix.needsUpdate=true}}
  update(s,dt,force){const i0=Math.floor(s/CL),AH=DES?13:AHEAD;this.blend(dt);if(DES&&this.circuit&&!this.headless)this.circuit.update(s,force);
    for(const[i,c]of this.chunks)if(i<i0-BEHIND||i>i0+AH+1){this.free(c);this.chunks.delete(i)}
    let made=0;for(let i=Math.max(-2,i0-BEHIND);i<=i0+AH;i++)if(!this.chunks.has(i)){if(made&&!force&&i>i0+3)break;this.chunks.set(i,this.gen(i));made++}
    if(!this.headless&&DES){for(const[i,c]of this.chunks){const d=i-i0;if(d===c.dist)continue;c.dist=d;for(const k in c.im)for(const m of c.im[k])m.renderOrder=Math.max(0,d)*2;c.ter.renderOrder=Math.max(0,d)*2+1;c.ter.castShadow=d<4;const l=d<=(this.q>1?3:2)&&d>=-1?0:1;if(l!==c.lod){c.lod=l;for(let t=0;t<3;t++)c.im['tP'+t][0].geometry=A.geo[`spire${t}_${l}`][0].g}for(const k in c.im)for(const m of c.im[k])m.castShadow=k!=='pebble'&&k!=='marker'&&d<4;c.im.pebble[0].visible=d<2&&d>=-1&&c.im.pebble[0].count>0;c.im.dRockB[0].visible=d<5&&c.im.dRockB[0].count>0}}
    else if(!this.headless)for(const[i,c]of this.chunks){const d=i-i0,l=d<=(this.q>1?2:1)&&d>=-1?0:d<=3?1:2;if(d!==c.dist){c.dist=d;for(const k in c.im)for(const m of c.im[k])m.renderOrder=Math.max(0,d)*2+(k[0]==='c'||k==='grass'||k==='bush'?1:0);c.ter.renderOrder=Math.max(0,d)*2+1}if(l!==c.lod){c.lod=l;for(const t of FT){const T=c.im['t'+t];T[0].castShadow=l>0;T[1].visible=l===0&&T[1].count>0;c.im['t'+t][0].geometry=A.geo[`trunk${t}_${l?1:0}`][0].g;c.im['l'+t][0].visible=(l<1||l<2&&this.q>1)&&c.im['l'+t][0].count>0}
        const f=l<1||(l===1&&d<3&&d>0&&this.q>0);for(const k of['fernA','fernB'])c.im[k][0].visible=f&&c.im[k][0].count>0;c.im.grass[0].visible=l<2&&c.im.grass[0].count>0}}
    // falling trees
    for(let k=this.falling.length-1;k>=0;k--){const f=this.falling[k];if(f.s<s-170){this.dyn.remove(f.obj);this.falling.splice(k,1);continue}
      if(!f.down){f.w+=(1.05*Math.sin(f.a+.03)+.10)*dt*f.g;f.a+=f.w*dt;if(f.a>=f.end){f.a=f.end;if(f.w>.35){f.w*=-.16;if(!f.hit){f.hit=true;this.onLand(f)}}else f.down=true}
        f.obj.quaternion.setFromAxisAngle(f.ax,f.a).multiply(f.q0)}}}
  // direction dx,ds is where the crown goes; g scales fall speed
  fell(t,dx,ds,g=1){if(!t.alive)return null;this.hide(t);const l=Math.hypot(dx,ds)||1;dx/=l;ds/=l;const T=TT[t.ty],o=new THREE.Group();
    for(const[n,mn]of parts(t.ty)){const m=A.mat[mn],me=new THREE.Mesh(A.geo[n][0].g,m);me.castShadow=me.receiveShadow=true;if(m===A.mat.crown)me.customDepthMaterial=A.mat.shadowLeaf;me.frustumCulled=false;o.add(me)}
    o.scale.setScalar(t.k);o.position.set(t.x,t.y,-t.s);const f={t,x:t.x,s:t.s,y:t.y,r:T.r*t.k*.9,len:T.h*t.k,dx,ds,a:.02,w:.16*g,g:2.4*g,ax:new THREE.Vector3(-ds,0,-dx).normalize(),q0:new THREE.Quaternion().setFromAxisAngle(Y,t.ry),obj:o,end:0};
    // axis = up x fall direction (world fall dir = dx,0,-ds)
    f.ax.set(0,1,0).cross(new THREE.Vector3(dx,0,-ds)).normalize();const mid=t.k*(T.mid||26),gx=t.x+dx*mid,gs=t.s+ds*mid;f.end=Math.PI/2-Math.atan2(height(gx,gs)+f.r*.55-t.y,mid)*1;f.end=clamp(f.end,1.2,1.75);
    this.dyn.add(o);if(this.falling.length>13){const z=this.falling.shift();this.dyn.remove(z.obj)}this.falling.push(f);this.onFell(f);return f}
  // distance-style test of a sphere against a falling or fallen trunk; returns penetration > 0 on hit
  fallHit(f,x,y,s,r){const h=y-f.y,ux=f.dx*Math.sin(f.a),us=f.ds*Math.sin(f.a),uy=Math.cos(f.a),px=x-f.x,ps=s-f.s;let t=px*ux+ps*us+h*uy;if(t<0||t>f.len*.9)return 0;const R=f.r*(1-.62*t/f.len)*.86;const d=Math.hypot(px-ux*t,ps-us*t,h-uy*t);return R+r-d}
  near(s,f,ra=1){const i=Math.floor(s/CL);for(let k=i-ra;k<=i+ra;k++){const c=this.chunks.get(k);if(c)f(c)}}
  light(px,py,ps){const d=this.sunDir,R=this._r??=new THREE.Vector3(),Q=this._u??=new THREE.Vector3(),T=this._t??=new THREE.Vector3(),rg=this.rg,st=rg*2/this.sun.shadow.mapSize.x; // snap to shadow texels so shadows do not shimmer
    R.set(0,1,0).cross(d).normalize();Q.copy(d).cross(R);T.set(px,py,-(ps+(DES?78:36)));const a=Math.round(T.dot(R)/st)*st,b=Math.round(T.dot(Q)/st)*st,c=T.dot(d);T.set(0,0,0).addScaledVector(R,a).addScaledVector(Q,b).addScaledVector(d,c);
    this.sun.target.position.copy(T);this.sun.position.copy(T).addScaledVector(d,DES?230:130)}
}
