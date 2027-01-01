// Cinematic pipeline: HDR + MSAA scene, per-pixel camera motion blur, ambient occlusion, sun shafts, bloom, filmic grade, 4K sharpening.
import * as THREE from 'three';
import {U} from './mat.js';
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class Post{
  constructor(r){this.r=r;this.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);this.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2));this.q.frustumCulled=false;this.sc=new THREE.Scene();this.sc.add(this.q);
    const m=(f,u)=>new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false,toneMapped:false});
    this.down=m(`varying vec2 v;uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 s=vec3(0.);float W=0.;for(int i=0;i<4;i++){vec2 o=vec2(i==0||i==2?-1.:1.,i<2?-1.:1.);vec3 c=min(texture2D(t,v+o*px).rgb,vec3(60.));if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.6,l);}float w=1./(1.+max(c.r,max(c.g,c.b))*(th>0.?.35:0.));s+=c*w;W+=w;}gl_FragColor=vec4(s/W,1.);}`,{t:{value:null},px:{value:new THREE.Vector2()},th:{value:0}});
    this.up=m(`varying vec2 v;uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 s=texture2D(t,v).rgb*4.;s+=(texture2D(t,v+vec2(px.x,0.)).rgb+texture2D(t,v-vec2(px.x,0.)).rgb+texture2D(t,v+vec2(0.,px.y)).rgb+texture2D(t,v-vec2(0.,px.y)).rgb)*2.;s+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(texture2D(b,v).rgb+s/16.*k,1.);}`,{t:{value:null},b:{value:null},px:{value:new THREE.Vector2()},k:{value:.8}});
    this.ray=m(`varying vec2 v;uniform sampler2D t,dp;uniform vec2 sun;uniform float on;uniform vec3 tint;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec3 c=vec3(0.);if(on>0.){vec2 d=(sun-v)*.92/28.;vec2 p=v+d*h(gl_FragCoord.xy);float w=1.;for(int i=0;i<28;i++){float z=texture2D(dp,p).r;vec3 q=min(texture2D(t,p).rgb,vec3(5.));float far=smoothstep(.9985,.99995,z);c+=q*far*w;w*=.955;p+=d;}c*=on/28.*tint;}gl_FragColor=vec4(c,1.);}`,{t:{value:null},dp:{value:null},sun:{value:new THREE.Vector2()},on:{value:0},tint:{value:new THREE.Color()}});
    this.ao=m(`varying vec2 v;uniform sampler2D dp;uniform mat4 pi;uniform vec2 px;uniform float asp;float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      vec3 P(vec2 u){vec4 p=pi*vec4(u*2.-1.,texture2D(dp,u).r*2.-1.,1.);return p.xyz/p.w;}
      void main(){vec3 p=P(v);if(-p.z>120.){gl_FragColor=vec4(1.);return;}vec3 n=normalize(cross(dFdx(p),dFdy(p)));float o=0.,a=h(gl_FragCoord.xy)*6.283,R=mix(.16,1.5,smoothstep(1.5,8.,-p.z));
       for(int i=0;i<10;i++){float r=(float(i)+.5)/10.;float an=a+float(i)*2.39996;vec2 u=v+vec2(cos(an),sin(an)*asp)*r*min(.16,R*.55/-p.z);vec3 d=P(u)-p;float l=length(d);o+=max(0.,dot(n,d/max(l,1e-4))-.12)*smoothstep(R*1.6,R*.3,l);}
       gl_FragColor=vec4(vec3(1.-clamp(o/10.*2.1,0.,.85)),1.);}`,{dp:{value:null},pi:{value:new THREE.Matrix4()},px:{value:new THREE.Vector2()},asp:{value:1}});
    this.fin=m(`uniform vec2 dof;uniform float haze;varying vec2 v;uniform sampler2D t,dp,bl,ry,ao,rear;uniform mat4 ivp,pvp;uniform float mb,time,dmg,flow,exposure,ca,sat,cut,aoOn,shp,rainA,boost;uniform vec2 px;uniform vec3 lift;uniform vec4 pip;uniform vec3 camP;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      vec3 aces(vec3 x){x=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*x;vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
      void main(){vec2 uv=v;
       if(rainA>0.){vec2 g=vec2(v.x*22./px.y*px.x*0.+v.x*26.,v.y*15.);vec2 id=floor(g);float r=h(id+floor(time*1.4+h(id)*7.));vec2 c=fract(g)-.5-vec2(h(id*3.1),h(id*1.7))*.5+.25;float d=length(c);if(r>.93)uv+=c*smoothstep(.17,.02,d)*.10*rainA;}
       if(haze>0.){float z0=texture2D(dp,uv).r;float k=smoothstep(.9997,.99997,z0)*haze*.5;uv.x+=k*.0011*sin(uv.y*420.+time*9.+sin(uv.x*60.+time*3.)*2.);uv.y+=k*.0009*sin(uv.x*230.+time*7.3+uv.y*310.);}
       float z=texture2D(dp,uv).r;vec4 w=ivp*vec4(uv*2.-1.,z*2.-1.,1.);w/=w.w;vec4 q=pvp*w;vec2 vel=(uv-(q.xy/q.w*.5+.5))*mb;float D=length(w.xyz-camP);float near=smoothstep(3.2,5.,D);vel*=near;float L=length(vel);if(L>.045)vel*=.045/L;
       vec3 c=texture2D(t,uv).rgb;
       if(shp>0.){vec3 s=texture2D(t,uv+vec2(px.x,0.)).rgb+texture2D(t,uv-vec2(px.x,0.)).rgb+texture2D(t,uv+vec2(0.,px.y)).rgb+texture2D(t,uv-vec2(0.,px.y)).rgb;vec3 e=c*4.-s;c=max(vec3(0.),c+clamp(e*shp,-c*.35,c*.35));}
       if(L>.0006){float j=fract(52.9829189*fract(dot(gl_FragCoord.xy+vec2(fract(time)*61.,fract(time*1.7)*47.),vec2(.06711056,.00583715))))-.5,W=1.;for(int i=0;i<11;i++){float k=(float(i)+j)/10.-.5;vec2 p=uv+vel*k;float zz=texture2D(dp,p).r;float ok=step(.965,zz);c+=min(texture2D(t,p).rgb,vec3(30.))*ok;W+=ok;}c/=W;}
       if(dof.y>0.){float cc=clamp(abs(D-dof.x)/max(D,.1)*1.5-.05,0.,1.)*dof.y*.013;if(cc>.0004){float an=6.283*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),W=1.;vec3 q=c;for(int i=0;i<30;i++){float r=sqrt((float(i)+.5)/30.);an+=2.39996;vec2 p=uv+vec2(cos(an),sin(an)*px.y/px.x)*r*cc;vec4 pw=ivp*vec4(p*2.-1.,texture2D(dp,p).r*2.-1.,1.);float d=length(pw.xyz/pw.w-camP),ok=d<D-.25?clamp(abs(d-dof.x)/max(d,.1)*3.,0.,1.):1.;q+=min(texture2D(t,p).rgb,vec3(40.))*ok;W+=ok;}c=q/W;}}
       if(aoOn>0.){float a=0.;for(int i=0;i<4;i++)a+=texture2D(ao,uv+px*vec2(i==0||i==2?-1.6:1.6,i<2?-1.6:1.6)).r;c*=mix(1.,a*.25,aoOn*(1.-smoothstep(30.,110.,D)));}
       vec2 cc=uv-.5;float r2=dot(cc,cc);
       if(ca>.012){vec2 o=cc*r2*ca;vec3 m=texture2D(t,uv).rgb;c.r=max(0.,c.r+(texture2D(t,uv+o).r-m.r)*.6*near);c.b=max(0.,c.b+(texture2D(t,uv-o).b-m.b)*.6*near);}
       c+=texture2D(bl,uv).rgb*.085+texture2D(ry,uv).rgb;c*=exposure*(1.-r2*.75);
       c=aces(c*1.35);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c*=mix(vec3(1.),lift,1.-l);c=mix(c,c*c*(3.-2.*c),.16);
       if(flow>0.){float l2=dot(c,vec3(.3,.6,.1));c=mix(c,mix(vec3(l2),c,.45)*vec3(.80,1.02,1.12),flow);c+=vec3(.02,.10,.12)*flow*smoothstep(.12,.5,r2);}
       c=mix(c,vec3(.55,.02,.02),clamp(dmg,0.,1.)*smoothstep(.10,.52,r2)*.85);
       if(pip.z>0.){vec2 p=(v-pip.xy)/pip.zw;if(all(greaterThan(p,vec2(0.)))&&all(lessThan(p,vec2(1.)))){vec3 m=texture2D(rear,vec2(1.-p.x,p.y)).rgb;m=aces(m*exposure*1.35);c=mix(c,m,cut);}}
       c=pow(max(c,0.),vec3(1./2.2));c+=(h(gl_FragCoord.xy*.7+fract(time)*91.)-.5)*.022;gl_FragColor=vec4(c,1.);}`,
      {t:{value:null},dp:{value:null},bl:{value:null},ry:{value:null},ao:{value:null},rear:{value:null},ivp:{value:new THREE.Matrix4()},pvp:{value:new THREE.Matrix4()},mb:{value:0},time:{value:0},dmg:{value:0},flow:{value:0},exposure:{value:1},ca:{value:.06},sat:{value:1},cut:{value:0},aoOn:{value:0},shp:{value:.1},rainA:{value:0},boost:{value:0},dof:{value:new THREE.Vector2()},haze:{value:0},px:{value:new THREE.Vector2()},lift:{value:new THREE.Vector3(1,1,1)},pip:{value:new THREE.Vector4()},camP:{value:new THREE.Vector3()}});
    this.sr=m(`varying vec2 v;uniform sampler2D t;uniform vec2 res;uniform float k;
      void main(){vec2 sp=v*res,t1=floor(sp-.5)+.5,f=sp-t1,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2,p0=(t1-1.)/res,p3=(t1+2.)/res,p1=(t1+w2/w12)/res;
       vec3 a=texture2D(t,vec2(p1.x,p0.y)).rgb,b=texture2D(t,vec2(p0.x,p1.y)).rgb,c=texture2D(t,p1).rgb,d=texture2D(t,vec2(p3.x,p1.y)).rgb,e=texture2D(t,vec2(p1.x,p3.y)).rgb;float A=w12.x*w0.y,B=w0.x*w12.y,C=w12.x*w12.y,D=w3.x*w12.y,E=w12.x*w3.y;
       vec3 r=(a*A+b*B+c*C+d*D+e*E)/(A+B+C+D+E);vec2 q=1./res;vec3 n=texture2D(t,v+vec2(0.,q.y)).rgb,s=texture2D(t,v-vec2(0.,q.y)).rgb,l=texture2D(t,v-vec2(q.x,0.)).rgb,g=texture2D(t,v+vec2(q.x,0.)).rgb;
       vec3 mn=min(min(min(n,s),min(l,g)),c),mx=max(max(max(n,s),max(l,g)),c);r+=(r*4.-n-s-l-g)*k;gl_FragColor=vec4(clamp(r,mn,mx),1.);}`,{t:{value:null},res:{value:new THREE.Vector2()},k:{value:.22}});
    this.pv=new THREE.Matrix4();this.has=false;this.msaa=4;this.aoOn=true;
    this.rear=new THREE.WebGLRenderTarget(640,300,{type:THREE.HalfFloatType,samples:0});this.rear.texture.wrapS=THREE.RepeatWrapping}
  // shaders the pipeline needs, so the loader can compile them ahead of time
  mats(){return[this.down,this.up,this.ray,this.ao,this.fin,this.sr]}
  size(w,h){if(this.w===w&&this.h===h&&this.ms===this.msaa)return;this.w=w;this.h=h;this.ms=this.msaa;for(const k of['main','rt','aot','ldr'])this[k]?.dispose();this.mips?.forEach(m=>m.dispose());
    const o={type:THREE.HalfFloatType,depthBuffer:false};this.main=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:this.msaa});this.main.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);
    this.mips=[];let a=w,b=h;for(let i=0;i<6;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);this.mips.push(new THREE.WebGLRenderTarget(a,b,o));this['u'+i]?.dispose();this['u'+i]=new THREE.WebGLRenderTarget(a,b,o)}
    this.rt=new THREE.WebGLRenderTarget(w>>2,h>>2,o);this.aot=new THREE.WebGLRenderTarget(w>>1,h>>1,{depthBuffer:false});this.ldr=new THREE.WebGLRenderTarget(w,h,{depthBuffer:false});this.has=false}
  pass(m,t){this.q.material=m;this.r.setRenderTarget(t);this.r.render(this.sc,this.cam)}
  render(scene,cam,o){const r=this.r;r.setRenderTarget(this.main);r.render(scene,cam);const T=this.main.texture,D=this.main.depthTexture;
    let src=T,sw=this.w,sh=this.h;this.mips.forEach((m,i)=>{const u=this.down.uniforms;u.t.value=src;u.px.value.set(1/sw,1/sh);u.th.value=i?0:2.2;this.pass(this.down,m);src=m.texture;sw=m.width;sh=m.height});
    let last=this.mips[5].texture;for(let i=4;i>=0;i--){const u=this.up.uniforms;u.t.value=last;u.b.value=this.mips[i].texture;u.px.value.set(1/this.mips[i+1].width,1/this.mips[i+1].height);u.k.value=.95;this.pass(this.up,this['u'+i]);last=this['u'+i].texture}
    const s=U.uSun.value.clone().multiplyScalar(500).add(cam.position).project(cam),fw=cam.getWorldDirection(new THREE.Vector3()).dot(U.uSun.value);
    const ru=this.ray.uniforms;ru.t.value=T;ru.dp.value=D;ru.sun.value.set(s.x*.5+.5,s.y*.5+.5);ru.on.value=fw>0?Math.min(1,fw*1.6)*(o.rays??.5):0;ru.tint.value.copy(U.uFogS.value).multiplyScalar(.75);this.pass(this.ray,this.rt);
    if(this.aoOn){const a=this.ao.uniforms;a.dp.value=D;a.pi.value.copy(cam.projectionMatrixInverse);a.asp.value=cam.aspect;this.pass(this.ao,this.aot)}
    const f=this.fin.uniforms;f.t.value=T;f.dp.value=D;f.bl.value=last;f.ry.value=this.rt.texture;f.ao.value=this.aot.texture;f.aoOn.value=this.aoOn?.9:0;f.rear.value=this.rear.texture;f.px.value.set(1/this.w,1/this.h);f.camP.value.copy(cam.position);
    const vp=new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);f.ivp.value.copy(vp).invert();f.pvp.value.copy(this.has?this.pv:vp);this.pv.copy(vp);this.has=true;
    for(const k in o)if(f[k])if(f[k].value?.set&&Array.isArray(o[k]))f[k].value.set(...o[k]);else f[k].value=o[k];
    if(this.outW>this.w*1.03){this.pass(this.fin,this.ldr);this.sr.uniforms.t.value=this.ldr.texture;this.sr.uniforms.res.value.set(this.w,this.h);this.pass(this.sr,null)}else this.pass(this.fin,null)}
}
