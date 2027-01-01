// Shared shader patches: photographic height fog with sun in-scatter, wind, leaf translucency, moss, terrain splatting.
import * as THREE from 'three';
export const U={uT:{value:0},uSun:{value:new THREE.Vector3(0,1,0)},uFog:{value:new THREE.Color()},uFogS:{value:new THREE.Color()},uDen:{value:.004},uLow:{value:.4},uGround:{value:0},uWet:{value:0},uTint:{value:new THREE.Color(1,1,1)},uMoss:{value:null},uFire:{value:0},uLP:{value:[new THREE.Vector4(),new THREE.Vector4(),new THREE.Vector4()]},uLC:{value:[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()]}};
export const FOGF=`uniform vec3 uSun,uFog,uFogS;uniform float uDen,uLow,uGround;
vec3 tFog(vec3 c,vec3 wp){vec3 d=wp-cameraPosition;float L=length(d);vec3 v=d/max(L,.001);
 float lo=exp(-max(wp.y-uGround,0.)*.11)*uLow;float f=1.-exp(-pow(L*uDen*(1.+lo),1.45));
 float s=pow(max(dot(v,uSun),0.),7.);vec3 fc=mix(uFog,uFogS,s*.85+.10*max(dot(v,uSun),0.));return mix(c,fc,clamp(f,0.,1.));}\n`;
export function patch(m,o={}){
  m.fog=false;const key=JSON.stringify(o);
  m.customProgramCacheKey=()=>'tw'+key;
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,U);
    s.vertexShader='varying vec3 vWP;uniform float uT;\n'+(o.terrain?'attribute float trail;varying float vTrail;varying vec3 vWN;\n':'')+(o.terrain===2?'attribute float shade;varying float vSh;\n':'')+(o.tri?'varying vec3 vLP,vLN,vT1,vT2,vT3;\n':'')+(o.fur?'varying float vH;varying vec3 vLP;\n':'')+(o.bark?'varying float vH;varying vec3 vON;\n':'')+s.vertexShader;
    s.vertexShader=s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
      vec4 twp=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      twp=instanceMatrix*twp;
      #endif
      vWP=(modelMatrix*twp).xyz;`);
    if(o.wind)s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      #ifdef USE_INSTANCING
      float ph=instanceMatrix[3].x*.31+instanceMatrix[3].z*.17;
      #else
      float ph=0.;
      #endif
      float wa=${o.wind.toFixed(3)}*smoothstep(0.,${(o.windH||3).toFixed(1)},length(position.xz)+position.y*.15);
      transformed.x+=wa*(sin(uT*1.7+ph+position.y*.4)+.5*sin(uT*4.3+ph*2.+position.x*1.3));transformed.z+=wa*(cos(uT*1.3+ph+position.x*.5)*.8);transformed.y+=wa*.4*sin(uT*3.1+ph+position.z*1.1);`);
    if(o.leaf){s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>',`vec3 objectNormal=normalize(vec3(position.x,${(o.up||4).toFixed(1)},position.z)+normal*.6);`)}
    if(o.bark)s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvH=position.y;vON=normal;');
    if(o.terrain)s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvTrail=trail;vWN=normal;'+(o.terrain===2?'vSh=shade;':''));
    if(o.tri)s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      mat3 tm=mat3(modelViewMatrix);float ts=1.;
      #ifdef USE_INSTANCING
      tm=tm*mat3(instanceMatrix);ts=length(instanceMatrix[0].xyz);
      #endif
      vLP=position*ts;vLN=normal;vT1=normalize(tm[0]);vT2=normalize(tm[1]);vT3=normalize(tm[2]);`);
    if(o.fur)s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      vH=float(gl_InstanceID)/${o.fur.toFixed(1)};vLP=position;float fl=color.a*.030;transformed+=(normal+vec3(0.,-.55,.0)*vH+.10*vec3(sin(uT*3.+position.y*20.),0.,cos(uT*2.3+position.x*20.))*vH)*vH*fl;`);
    if(o.crowd)s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      #ifdef USE_INSTANCING
      float cp=fract(sin(dot(instanceMatrix[3].xz,vec2(12.98,78.23)))*43758.5),cw=max(0.,sin(uT*2.2+instanceMatrix[3].z*.055));transformed.y+=(.10*abs(sin(uT*(5.+3.*cp)+cp*40.))+.35*pow(cw,8.));transformed.x+=.06*sin(uT*4.+cp*50.)*position.y;transformed.y*=1.+.22*pow(cw,6.)*step(1.38,position.y);
      #endif`);
    if(o.flap)s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      transformed.y+=.42*sin(uT*2.1+position.x*.35+position.z*.28)+.16*sin(uT*4.7+position.z*.9);`);
    let f=s.fragmentShader;
    f='varying vec3 vWP;uniform float uT,uWet,uFire;uniform vec3 uTint;uniform vec4 uLP[3];uniform vec3 uLC[3];\n'+FOGF+(o.bark?'varying float vH;varying vec3 vON;uniform sampler2D uMoss;\n':'')+f;
    if(o.leaf){
      f=f.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;');
      f=f.replace('#include <map_fragment>',`#include <map_fragment>
        ${o.key?'if(max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))<.012)discard;':''}
        diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,1.45)*vec3(.62,.92,.36)*uTint*${(o.gain||1).toFixed(2)};`);
      f=f.replace('#include <lights_physical_pars_fragment>',THREE.ShaderChunk.lights_physical_pars_fragment.replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );','float dotNL = saturate(dot(geometryNormal,directLight.direction))*.55+.38*pow(saturate(dot(-geometryViewDir,directLight.direction)),2.)+.10;').replace(/reflectedLight\.directSpecular \+= irradiance/g,'reflectedLight.directSpecular += .0 * irradiance'));
    }
    if(o.bark)f=f.replace('#include <map_fragment>',`#include <map_fragment>
        diffuseColor.rgb*=${(o.gain||1).toFixed(2)};
        {float mn=sin(vWP.x*.9+vWP.y*.35)*.5+sin(vWP.z*1.1-vWP.y*.22)*.5;vec3 ms=texture2D(uMoss,vMapUv*vec2(1.6,1.6)).rgb;
        float mk=smoothstep(.1,.85,(1.-smoothstep(0.,16.,vH))*1.05+mn*.32+vON.y*.9-.38+ (dot(diffuseColor.rgb,vec3(.33))-.12)*.9);
        diffuseColor.rgb=mix(diffuseColor.rgb,ms*vec3(.62,.86,.36),mk*.86*uTint);}`);
    const VN='float vn(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,q.x),mix(h.z,h.w,q.x),q.y);}\n',
      STR=`vec3 strata(vec3 p){float y=p.y+1.6*sin(p.x*.031+p.z*.013)+1.1*sin(p.z*.043);float a=vn(vec2(y*.42,3.)),b=vn(vec2(y*1.5,9.)),c=vn(vec2(y*4.6,5.));vec3 k=mix(vec3(.50,.235,.125),vec3(.36,.145,.082),a);k*=.74+.38*b+.16*c;return mix(k,vec3(.60,.44,.30),smoothstep(.70,.80,b)*.55);}\n`;
    if(o.tri){const cl=o.tri===1;f='varying vec3 vLP,vLN,vT1,vT2,vT3;uniform sampler2D tM,tN;vec3 gT,gP;\n'+VN+STR+f;Object.assign(s.uniforms,cl?tri_c:tri_s);
      f=f.replace('#include <map_fragment>',`gT=pow(abs(normalize(vLN)),vec3(4.));gT/=gT.x+gT.y+gT.z;gP=vLP*${cl?'.17':'.26'};vec3 tc=texture2D(tM,gP.zy).rgb*gT.x+texture2D(tM,gP.xz).rgb*gT.y+texture2D(tM,gP.xy).rgb*gT.z;float tl=dot(tc,vec3(.3,.55,.15));tc=mix(vec3(tl),tc,.4)/${cl?'.115':'.25'};diffuseColor.rgb*=tc*${cl?'strata(vWP)':'vec3(.56,.40,.26)*(.8+.35*vn(vWP.xz*.3+vWP.y))'};`);
      f=f.replace('#include <normal_fragment_maps>',`{vec3 a=texture2D(tN,gP.zy).xyz*2.-1.,b=texture2D(tN,gP.xz).xyz*2.-1.,c=texture2D(tN,gP.xy).xyz*2.-1.;vec3 l=vec3(0.,a.y,a.x)*gT.x+vec3(b.x,0.,b.y)*gT.y+vec3(c.x,c.y,0.)*gT.z;normal=normalize(normal+(l.x*vT1+l.y*vT2+l.z*vT3)*${cl?'1.3':'.7'});}`)}
    if(o.fur){f='varying float vH;varying vec3 vLP;\n'+f;f=f.replace('#include <color_fragment>',`#include <color_fragment>
      {vec3 g=vLP*330.,i=floor(g),q=fract(g)-.5;float h1=fract(sin(dot(i,vec3(127.1,311.7,74.7)))*43758.5),h2=fract(h1*57.3),h3=fract(h1*91.7);vec3 j=(vec3(h2,h3,fract(h1*13.7))-.5)*.5;float len=.45+.55*h1;if(vH>0.&&(vH>len||length(q-j)>.62*(1.-vH/len)+.10))discard;
      diffuseColor.rgb*=mix(.30,1.35,vH)*(.75+.5*h2);}`);f=f.replace('#include <roughnessmap_fragment>','float roughnessFactor=.92;')}
    if(o.terrain===2){Object.assign(s.uniforms,d_tex);f='varying float vTrail,vSh;varying vec3 vWN;uniform sampler2D tA,tB,tC,nA,nB,nC;float gR;vec2 gB;\n'+VN+STR+f;
      f=f.replace('#include <map_fragment>',`vec2 g=vWP.xz,g1=g*.34,g2=vec2(g.x*.8-g.y*.6,g.x*.6+g.y*.8)*.071;float n1=vn(g*.05),n2=vn(g*.33),n3=vn(g*.012);
        gR=smoothstep(.20,.36,1.-vWN.y+(n2-.5)*.16);vec3 sa=mix(texture2D(tA,g1).rgb,texture2D(tA,g2).rgb,.45);sa=mix(vec3(dot(sa,vec3(.3,.55,.15))),sa,.55)/.20;float du=dot(texture2D(tB,g2*.55).rgb,vec3(.33))/.045;
        vec3 sand=mix(vec3(.47,.292,.165),vec3(.56,.385,.235),n1)*mix(1.,.70,n3)*sa*mix(1.,du,.30);
        float tr=vTrail*(.55+.45*n2)*smoothstep(.25,.75,vn(vec2(g.x*1.1,g.y*.045))+.25);sand*=1.-.24*tr;
        vec2 wx=vec2(vWP.z,vWP.y)*.085,wz=vec2(vWP.x,vWP.y)*.085;float k=smoothstep(.35,.65,abs(vWN.x)/(abs(vWN.x)+abs(vWN.z)+.001));gB=vec2(k,1.-k);
        vec3 rk=mix(texture2D(tC,wz).rgb,texture2D(tC,wx).rgb,k),rk2=mix(texture2D(tC,wz*3.7).rgb,texture2D(tC,wx*3.7).rgb,k);float rl=dot(rk*.6+rk2*.4,vec3(.3,.55,.15))/.115;vec3 rock=strata(vWP)*mix(vec3(rl),(rk*.6+rk2*.4)/.115*.75,.3);
        vec3 col=mix(sand,rock,gR);col=mix(col,sand*.9,gR*smoothstep(.72,.90,vWN.y));diffuseColor.rgb*=col;`);
      f=f.replace('#include <roughnessmap_fragment>','float roughnessFactor=.97;');
      f=f.replace('#include <normal_fragment_maps>',`{vec3 a=texture2D(nA,g1).xyz*2.-1.,b=texture2D(nB,g2*.55).xyz*2.-1.;vec2 rx=(texture2D(nC,wx).xy*2.-1.)*.7+(texture2D(nC,wx*3.7).xy*2.-1.)*.8,rz=(texture2D(nC,wz).xy*2.-1.)*.7+(texture2D(nC,wz*3.7).xy*2.-1.)*.8;
        vec3 wn=normalize(vWN);vec3 sn=vec3(a.x*.8+b.x*.7,0.,-a.y*.8-b.y*.7),rn=vec3(rz.x*gB.y,rx.y*gB.x+rz.y*gB.y,rx.x*gB.x);wn=normalize(wn+mix(sn*.8,rn*1.25,gR));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`);
      f=f.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.directDiffuse*=vSh;reflectedLight.directSpecular*=vSh;')}
    if(o.terrain===1){
      f=`varying float vTrail;varying vec3 vWN;uniform sampler2D tA,tB,tC,nA,nB,nC;vec3 gW;
      float vn(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,q.x),mix(h.z,h.w,q.x),q.y);}
      `+f;
      f=f.replace('#include <map_fragment>',`vec2 g=vWP.xz;vec2 g1=g*.30,g2=vec2(g.x*.8-g.y*.6,g.x*.6+g.y*.8)*.083;
        vec3 a=mix(texture2D(tA,g1).rgb,texture2D(tA,g2).rgb,.42),b=mix(texture2D(tB,g1*.8).rgb,texture2D(tB,g2).rgb,.42),c=mix(texture2D(tC,g1).rgb,texture2D(tC,g2).rgb,.35);
        float n1=vn(g*.09),n2=vn(g*.41),n3=vn(g*1.7);
        float mud=smoothstep(.45,.75,vTrail+(n2-.5)*.7+(n3-.5)*.3),mos=smoothstep(.42,.68,n1*.7+n2*.25+n3*.15+(1.-vTrail)*.10);
        gW=vec3((1.-mud)*(1.-mos),(1.-mud)*mos,mud);
        vec3 col=a*gW.x*1.05+b*gW.y*vec3(.72,.92,.50)+c*gW.z*1.15;col*=.72+.5*vn(g*.023);
        float wetm=uWet*smoothstep(.50,.75,vTrail*.45+n1*.55);col*=1.-.45*wetm;
        diffuseColor.rgb*=col*uTint;`);
      f=f.replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.96,.16,wetm*smoothstep(.35,.6,n2))-.14*gW.z*uWet;');
      f=f.replace('#include <normal_fragment_maps>',`{vec3 na=(texture2D(nA,g1).xyz*gW.x+texture2D(nB,g1*.8).xyz*gW.y+texture2D(nC,g1).xyz*gW.z)*2.-1.;vec3 nb=texture2D(nA,g2).xyz*2.-1.;
        na.xy=(na.xy*1.25+nb.xy*.5)*(1.-.75*wetm);vec3 wn=normalize(vWN);wn=normalize(wn+vec3(na.x,0.,-na.y)*.95);normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`);
      Object.assign(s.uniforms,o_tex);
    }
    if(o.hot)f=f.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>\ntotalEmissiveRadiance*=${o.hot.toFixed(1)};`);
    if(o.wetMat)f=f.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor*=1.-.4*uWet;diffuseColor.rgb*=(1.-.25*uWet);');
    f=f.replace('#include <opaque_fragment>',`for(int i=0;i<3;i++){if(uLC[i].x>0.){vec3 ld=uLP[i].xyz-vWP;float l2=dot(ld,ld),at=max(0.,1.-l2/(uLP[i].w*uLP[i].w));if(at>0.){at*=at/(1.+l2*.012);vec3 nW=normalize((vec4(normal,0.)*viewMatrix).xyz),L=ld*inversesqrt(l2),H=normalize(L+normalize(cameraPosition-vWP));
        float nl=max(dot(nW,L),0.)*.85+.15,sp=pow(max(dot(nW,H),0.),mix(190.,5.,roughnessFactor))*max(0.,1.15-roughnessFactor)*3.;outgoingLight+=uLC[i]*at*(diffuseColor.rgb*(1.-metalnessFactor*.9)*nl+mix(vec3(.04),diffuseColor.rgb,metalnessFactor)*sp);}}}
      #include <opaque_fragment>\ngl_FragColor.rgb=tFog(gl_FragColor.rgb,vWP);`);
    s.fragmentShader=f;
  };return m}
export const d_tex={tA:{value:null},tB:{value:null},tC:{value:null},nA:{value:null},nB:{value:null},nC:{value:null}},tri_c={tM:{value:null},tN:{value:null}},tri_s={tM:{value:null},tN:{value:null}};
export const o_tex={tA:{value:null},tB:{value:null},tC:{value:null},nA:{value:null},nB:{value:null},nC:{value:null}};
