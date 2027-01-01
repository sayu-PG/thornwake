// One draw call for every particle: fire, smoke, sparks, leaves, dust, rain, embers. Plus tracer bolts and blast lights.
import * as THREE from 'three';
import {U,FOGF} from './mat.js';
import {clamp,lerp} from './util.js';
const N=3200;
export class FX{
  constructor(scene){this.scene=scene;const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);
    this.a=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4);this.b=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4);this.c=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4);
    this.a.usage=this.b.usage=this.c.usage=THREE.DynamicDrawUsage;g.setAttribute('ia',this.a);g.setAttribute('ib',this.b);g.setAttribute('ic',this.c);g.instanceCount=0;this.g=g;
    this.mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:{...U,uAmb:{value:new THREE.Color(1,1,1)}},
      vertexShader:`attribute vec4 ia,ib,ic;varying vec2 q;varying vec4 vC;varying vec3 vP;varying vec3 vWP;
      void main(){q=position.xy;vC=ib;vP=ic.xyz;vec4 mv=viewMatrix*vec4(ia.xyz,1.);float c=cos(ic.w),s=sin(ic.w);vec2 p=position.xy;
       if(ic.x>2.5&&ic.x<3.5){vec2 d=vec2(cos(ic.w),sin(ic.w));p=d*p.x*ic.y+vec2(-d.y,d.x)*p.y;}else p=mat2(c,s,-s,c)*p;if(ic.x>1.5&&ic.x<2.5)p.y*=.25+.75*abs(sin(ic.y*9.+ic.w*3.));
       float nf=smoothstep(1.5,9.,-mv.z);if(ic.x<2.5||ic.x>3.5)vC.a*=mix(nf,1.,step(ia.w,.35));mv.xy+=p*ia.w;vWP=ia.xyz;gl_Position=projectionMatrix*mv;}`,
      fragmentShader:FOGF+`uniform float uT;uniform vec3 uAmb;varying vec2 q;varying vec4 vC;varying vec3 vP;varying vec3 vWP;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      float fb(vec2 p){return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3+7.)*.15+n(p*8.7)*.08;}
      void main(){float r=length(q);if(r>1.)discard;vec4 o;float a=vC.a,age=vP.z;
       if(vP.x<.5){float g=pow(1.-r,2.2);o=vec4(vC.rgb*g*a,0.);}
       else if(vP.x<1.5){float d=fb(q*1.6+vP.y*17.)+.25-r*.78;float k=smoothstep(.12,.55,d)*a;vec3 nn=normalize(vec3(q*.9+vec2(fb(q*3.+vP.y)-.5)*1.6,1.-r*.7));float l=.55+.55*max(0.,dot(nn,normalize(vec3(.3,.8,.4))));vec3 c=vC.rgb*l*uAmb;c=tFog(c,vWP);o=vec4(c*k,k);}
       else if(vP.x<2.5){float k=step(abs(q.y)*1.6,(1.-q.x*q.x)*.8);if(k<.5)discard;vec3 c=tFog(vC.rgb*uAmb*(.7+.5*q.y),vWP);o=vec4(c*a,a);}
       else if(vP.x<3.5){float g=(1.-abs(q.y))*(1.-abs(q.x));o=vec4(vC.rgb*g*a*2.,0.);}
       else if(vP.x<4.5){float d=fb(q*2.1+vec2(vP.y*13.,vP.y*7.-uT*.6))*1.25+.30-r*.95-age*.62;float k=smoothstep(.05,.32,d);float t=clamp(d*1.9+.25-age*.55,0.,1.);vec3 c=mix(vec3(.10,.012,.002),mix(vec3(1.7,.30,.03),vec3(3.6,1.55,.42),smoothstep(.45,.95,t)),smoothstep(.10,.6,t));c=tFog(c*vC.rgb,vWP);o=vec4(c*k*a,k*a*.85);}
       else{float w=smoothstep(.55,.95,r)*smoothstep(1.,.95,r);o=vec4(vC.rgb*w*a,w*a*.2);}
       gl_FragColor=o;}`});
    this.mesh=new THREE.Mesh(g,this.mat);this.mesh.frustumCulled=false;this.mesh.renderOrder=10;scene.add(this.mesh);this.p=[];
    this.lights=[0,1,2].map(()=>({position:new THREE.Vector3(),color:new THREE.Color(),distance:60,intensity:0,userData:{t:0,d:1,i:0}}));this.li=0;
    // bolts
    const bg=new THREE.CylinderGeometry(.055,.055,1,6,1);bg.rotateX(Math.PI/2);this.boltP=this.bolt(bg,new THREE.Color(1.2,9,10));this.boltE=this.bolt(new THREE.CylinderGeometry(.09,.09,1,6,1).rotateX(Math.PI/2),new THREE.Color(16,1.0,2.4))}
  bolt(g,c){const m=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({color:c,toneMapped:false}),90);m.material.fog=false;m.frustumCulled=false;m.count=0;this.scene.add(m);return m}
  // types: 0 glow 1 smoke 2 leaf 3 streak 4 fire 5 ring
  add(t,x,y,z,vx,vy,vz,size,life,r,g,b,a=1,o={}){if(this.p.length>=N)this.p.shift();this.p.push({t,x,y,z,vx,vy,vz,s0:size,s1:o.s1??size,life,age:0,r,g,b,a,rot:o.rot??Math.random()*6.28,vr:o.vr??(Math.random()-.5)*2,gr:o.gr??0,dr:o.dr??0,seed:Math.random(),len:o.len??6,fl:o.fl??0})}
  flash(x,y,z,r,g,b,i,d=.35,rad=60){const l=this.lights[this.li=(this.li+1)%3];l.position.set(x,y,z);l.color.setRGB(r,g,b);l.distance=rad;l.userData={t:0,d,i}}
  explode(x,y,z,R=8,vz=0,big=false){const k=R/8,rn=Math.random;this.flash(x,y+1,z,1,.55,.2,420*k,.45+.2*k,R*6);this.add(0,x,y,z,0,0,vz,R*1.25,.12,4,2,.7,1);
    for(let i=0;i<14+8*k;i++){const a=rn()*6.28,u=rn(),sp=R*(.5+rn()*1.3);this.add(4,x+Math.cos(a)*R*.12,y+rn()*R*.15,z+Math.sin(a)*R*.12,Math.cos(a)*sp*.7,sp*u*.8+2,Math.sin(a)*sp*.7+vz*.5,R*(.22+rn()*.2),.55+rn()*.55,1,1,1,1,{s1:R*(.5+rn()*.35),dr:2.6})}
    for(let i=0;i<9+5*k;i++){const a=rn()*6.28;this.add(1,x,y+1,z,Math.cos(a)*R*.55,2+rn()*R*.5,Math.sin(a)*R*.55+vz*.3,R*.35,1.6+rn()*1.6,.10,.09,.085,.75,{s1:R*(.9+rn()*.6),dr:1.4})}
    for(let i=0;i<26*k;i++){const a=rn()*6.28,u=rn()*1.2,sp=R*(1.5+rn()*4);this.add(3,x,y,z,Math.cos(a)*sp,sp*u,Math.sin(a)*sp+vz,.05+rn()*.05,.4+rn()*.7,14,6,1.6,1,{gr:22,dr:.8,len:9})}
    if(big)for(let i=0;i<30;i++){const a=i/30*6.28;this.add(1,x+Math.cos(a)*3,y-.5,z+Math.sin(a)*3,Math.cos(a)*R*2.1,1+rn()*2,Math.sin(a)*R*2.1+vz*.3,2,1.8+rn(),.30,.26,.21,.5,{s1:7,dr:2.2})}}
  splinter(x,y,z,n,vz=0){const rn=Math.random;for(let i=0;i<n;i++){this.add(2,x,y,z,(rn()-.5)*14,rn()*9,(rn()-.5)*14+vz,.05+rn()*.13,.7+rn()*.8,.26,.16,.09,1,{gr:16,dr:.6,vr:14*(rn()-.5)})}for(let i=0;i<n*.3;i++)this.add(1,x,y,z,(rn()-.5)*5,rn()*3,(rn()-.5)*5+vz,.4,.8+rn()*.6,.24,.19,.14,.5,{s1:2.2,dr:2})}
  leaves(x,y,z,n,sp=5,vz=0,c=[.13,.20,.05]){const rn=Math.random;for(let i=0;i<n;i++)this.add(2,x+(rn()-.5)*sp,y+(rn()-.5)*sp,z+(rn()-.5)*sp,(rn()-.5)*sp*2,rn()*sp,(rn()-.5)*sp*2+vz,.06+rn()*.09,1.4+rn()*2.2,c[0]*(.7+rn()*.8),c[1]*(.7+rn()*.6),c[2],1,{gr:3.2,dr:1.6,vr:9*(rn()-.5)})}
  dust(x,y,z,n,R,vz=0){const rn=Math.random;for(let i=0;i<n;i++){const a=rn()*6.28;this.add(1,x+(rn()-.5)*R,y+.3,z+(rn()-.5)*R,Math.cos(a)*R*.9,1+rn()*3,Math.sin(a)*R*.9+vz,1.2,1.4+rn()*1.4,.34,.29,.22,.45,{s1:4+rn()*3,dr:2})}}
  sparks(x,y,z,n,vz=0,c=[14,7,2]){const rn=Math.random;for(let i=0;i<n;i++)this.add(3,x,y,z,(rn()-.5)*22,(rn()-.2)*14,(rn()-.5)*22+vz,.03+rn()*.03,.25+rn()*.4,...c,1,{gr:18,len:8})}
  update(dt,cam){const P=this.p,a=this.a.array,b=this.b.array,c=this.c.array;let n=0,w=0;const vm=cam.matrixWorldInverse.elements;
    for(let i=0;i<P.length;i++){const p=P[i];p.age+=dt;if(p.age>=p.life)continue;P[w++]=p;const k=Math.exp(-p.dr*dt);p.vx*=k;p.vy=p.vy*k-p.gr*dt;p.vz*=k;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.rot+=p.vr*dt;
      if(p.z>cam.position.z+190||p.z<cam.position.z-420)continue;const u=p.age/p.life,j=n*4;let al=p.a;if(p.t===0||p.t===3||p.t===5)al*=1-u;else if(p.t===1)al*=Math.min(1,u*8)*(1-u);else if(p.t===4)al*=1-u*u*u;else al*=Math.min(1,(1-u)*4);
      if(p.fl)al*=.6+.4*Math.sin(p.age*p.fl+p.seed*9);
      a[j]=p.x;a[j+1]=p.y;a[j+2]=p.z;a[j+3]=lerp(p.s0,p.s1,1-(1-u)*(1-u));b[j]=p.r;b[j+1]=p.g;b[j+2]=p.b;b[j+3]=al;c[j]=p.t;
      if(p.t===3){const vz=p.vz-(cam.userData.vz||0)*(p.gr>17?.0:1)*0,sx=vm[0]*p.vx+vm[4]*p.vy+vm[8]*vz,sy=vm[1]*p.vx+vm[5]*p.vy+vm[9]*vz;c[j+1]=p.len;c[j+3]=Math.atan2(sy,sx)}else{c[j+1]=p.t===2?p.age:p.seed;c[j+3]=p.rot}c[j+2]=u;n++}
    P.length=w;this.g.instanceCount=n;for(const t of[this.a,this.b,this.c]){t.clearUpdateRanges();t.addUpdateRange(0,n*4);t.needsUpdate=true}
    this.lights.forEach((l,i)=>{const d=l.userData;d.t+=dt;l.intensity=d.t<d.d?d.i*(1-d.t/d.d)**2:0;const k=l.intensity*.018;U.uLP.value[i].set(l.position.x,l.position.y,l.position.z,l.distance);U.uLC.value[i].set(l.color.r*k,l.color.g*k,l.color.b*k)})}
}
