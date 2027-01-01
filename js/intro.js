// Moko, the small and very stressed mechanic, and the grid scene that opens the race.
import * as THREE from 'three';
import {A} from './assets.js';
import {center,height} from './world.js';
import {clamp,lerp,damp,smooth} from './util.js';
const SH=20;
export class Moko{
  constructor(scene){const g=this.g=new THREE.Group(),M=A.model;scene.add(g);const Z=new THREE.Matrix4();
    const fur=n=>{const src=M[n],o=new THREE.Group();o.position.copy(src.position);let me;src.traverse(m=>{if(m.isMesh)me=m});const s=new THREE.InstancedMesh(me.geometry,A.mat.fur,SH);for(let i=0;i<SH;i++)s.setMatrixAt(i,Z);s.receiveShadow=true;s.frustumCulled=false;const b=new THREE.Mesh(me.geometry,A.mat.furBase);b.castShadow=b.receiveShadow=true;o.add(b,s);return o};
    this.body=new THREE.Group();g.add(this.body);const add=(o,p)=>{o.position.sub(p.userData.o||new THREE.Vector3());p.add(o);return o},raw=n=>M[n];const pv=n=>{const f=fur(n);f.userData.o=raw(n).position.clone();return f};
    this.torso=pv('bear_body');this.body.add(this.torso);this.body.add(raw('bear_kit'));this.head=pv('bear_head');this.body.add(this.head);this.jaw=pv('bear_jaw');add(this.jaw,this.head);add(raw('bear_face'),this.head);const tg=raw('bear_tongue');tg.position.sub(this.jaw.userData.o);this.jaw.add(tg);
    this.armL=pv('bear_armL');this.armR=pv('bear_armR');this.body.add(this.armL,this.armR);add(raw('bear_wrench'),this.armR);this.head.traverse(o=>{if(o.isMesh)o.frustumCulled=false});this.t=0;this.m=0;g.visible=false}
  // pose: talk 0..1 mouth, hop energy, point -1..1 which arm waves
  pose(dt,o){this.t+=dt;const t=this.t,B=this.body,e=o.e??1;this.m=damp(this.m,o.mouth||0,30,dt);B.position.y=Math.abs(Math.sin(t*(o.run?11:7.2)))*(o.run?.085:.035)*e;B.rotation.set(-(o.run?.20:.05)+.03*Math.sin(t*9)*e,.07*Math.sin(t*3.1)*e,.05*Math.sin(t*(o.run?11:6.1))*e);B.scale.set(1,1+.018*Math.sin(t*14.4)*e,1);
    this.head.rotation.set(.02+(o.up||0)+.07*Math.sin(t*8.3)*e+this.m*.08,(o.look||0)+.13*Math.sin(t*2.7)*e,.10*Math.sin(t*4.4)*e);this.jaw.rotation.x=-.12-this.m*.27;
    const w=o.wave??1;this.armR.rotation.set((.4+1.3*w+.5*Math.sin(t*13)*w),0,.25+.25*Math.sin(t*9)*w);this.armL.rotation.set(o.run?.9*Math.sin(t*11):(o.pt?1.6:.35+.5*Math.max(0,Math.sin(t*6.3))),0,-(o.pt?.35+.05*Math.sin(t*20):.25+.12*Math.sin(t*7)))}
}
export const SCRIPT=[
  {t:n=>`${n}! ${n}! There you are! No time! No time, no time, no TIME!`},
  {t:()=>'Three laps! Seven of them! And every ONE of them wants you in the sand!'},
  {t:()=>'Shift is boost! Space, you JUMP! G, grenade! B, drop the big rocks on their heads!'},
  {t:()=>'And the canyon! Do NOT touch the walls! I only JUST fixed this thing!'},
  {t:()=>'Lights! LIGHTS! Go go GO! Why are you still looking at ME?!'}];
export class Intro{
  constructor(app){this.app=app;this.b=new Moko(app.sc);this.v=new THREE.Vector3();this.on=false}
  start(name,done){this.name=name||'Driver';this.done=done;this.on=true;this.i=-1;this.T=0;this.b.g.visible=true;const p=this.app.game.p;this.bx=p.x-2.15;this.bs=p.s+1.0;this.next();this.app.game.menuCam=(c,dt)=>this.cam(c,dt)}
  next(){this.i++;this.lt=0;if(this.i>=SCRIPT.length)return this.stop();const t=SCRIPT[this.i].t(this.name),d=this.app.snd.babble(t,{urgent:1});this.sy=d.list;this.dur=Math.max(2.7,d.dur+.45);this.app.ui.event('sub',{who:'Moko',t})}
  stop(){if(!this.on)return;this.on=false;this.b.g.visible=false;this.app.snd.hush();this.app.ui.event('sub',{});this.app.game.menuCam=null;this.app.dof=null;this.done?.()}
  cam(c,dt){const g=this.app.game,p=g.p,b=this.b,i=this.i,u=clamp(this.lt/this.dur,0,1),T=this.T;this.T+=dt;this.lt+=dt;const hd=.03*Math.sin(T*1.7)+.02*Math.sin(T*3.9),hy=.02*Math.sin(T*2.3+1)+.012*Math.sin(T*5.1);
    let mouth=0;for(const s of this.sy)if(this.lt>=s.t&&this.lt<s.t+s.d)mouth=Math.sin((this.lt-s.t)/s.d*Math.PI)*s.a;
    let x=this.bx,s=this.bs,run=false,ry,wave=1,pt=0,look=0,up=0,F=60,f=null;const gy=(X,S)=>height(X,S),q=this.v;
    if(i===0){run=u<.62;const r=smooth(0,.62,u);x=lerp(this.bx-15,this.bx,r);s=lerp(this.bs+13,this.bs,r);wave=1}
    if(i===4&&u>.72){run=true;x=lerp(this.bx,this.bx-9,(u-.72)/.28)}
    const y=gy(x,s);let cx,cy,cz,tx,ty,tz;
    if(i===0&&u<.36){const k=u/.36;cx=center(p.s)-19+k*6;cz=-(p.s-34+k*9);cy=gy(center(p.s),p.s)+10.5-k*4.5;tx=center(p.s)+3;ty=cy-3.2+k*1.5;tz=-(p.s+60);F=58;f=[60,0]}
    else if(i===0){cx=p.x-5.6;cz=-(p.s+4.2);cy=gy(cx,p.s)+.95;tx=x+.5;ty=y+.78;tz=-s;F=50}
    else if(i===1){cx=x-.42+hd;cz=-(s)-1.62+u*.20;cy=y+.90+hy;tx=x+.03;ty=y+.92;tz=-s;F=44}
    else if(i===2){cx=x-1.05-u*.25;cz=-s-1.75;cy=y+.62+hy;tx=x+.42;ty=y+.80;tz=-s+.2;F=50}
    else if(i===3){cx=x-.75+hd;cz=-s+1.5;cy=y+1.32+hy;tx=x+1.2;ty=y+1.15;tz=-s-9;F=54;pt=1;wave=.2}
    else{cx=x*0+this.bx+.18+hd*1.4;cz=-s-1.42+u*.06;cy=y+1.0+hy;tx=this.bx+(u>.72?-.4*(u-.72)*4:0);ty=y+.97;tz=-this.bs;F=42}
    c.position.set(cx,cy,cz);c.lookAt(tx,ty,tz);c.rotation.z+=hd*.25;c.fov=c.aspect<1?F*1.35:F;
    ry=run?Math.atan2((i===4?-1:1),(i===4?.05:.86))*1:i===3?Math.PI:Math.atan2(cx-x,cz+s);if(run&&i===0)ry=Math.atan2(15,13);if(run&&i===4)ry=-Math.PI/2;
    b.g.position.set(x,y,-s);const cur=b.g.rotation.y,df=Math.atan2(Math.sin(ry+Math.PI-cur),Math.cos(ry+Math.PI-cur));b.g.rotation.y=this.T<.1?ry+Math.PI:cur+df*(1-Math.exp(-14*dt));b.g.scale.setScalar(1.12);
    b.pose(dt,{mouth,run,wave,pt,look,up:i===3?0:.05,e:i===4?1.35:1});
    q.set(x,y+.85,-s);const d=q.distanceTo(c.position);this.app.dof=f||[i===3?d+.2:d-.12,i===3?.35:1];
    const L=this.app.fx.lights[0];L.position.set(lerp(c.position.x,x,.15)-.7,y+1.7,c.position.z+(i===3?0:-.1));L.color.setRGB(1,.86,.68);L.distance=9;L.userData={t:0,d:1,i:i===0&&u<.36?0:34};
    if(this.lt>=this.dur)this.next()}
}
