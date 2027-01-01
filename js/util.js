// Small maths helpers shared by every module.
export const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, TAU=Math.PI*2;
export const damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
export const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
export function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const H=(x,y)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
export function noise2(x,y){const X=Math.floor(x),Y=Math.floor(y);let u=x-X,v=y-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);
  return (H(X,Y)*(1-u)+H(X+1,Y)*u)*(1-v)+(H(X,Y+1)*(1-u)+H(X+1,Y+1)*u)*v}
export const pick=(r,a)=>a[Math.floor(r()*a.length)];
export const fmt=n=>Math.round(n).toLocaleString('en-GB');
