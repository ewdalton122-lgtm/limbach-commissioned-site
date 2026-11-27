import{j as l,r as f}from"./vendor-react-CDVOjEDe.js";import{S,A as T,D as _,N as Q,C as U,u as h,B as y,F as p,P as B,L as Z,a as k,M as K,b as $,c as L,d as q,e as J,f as G,V as ee}from"./vendor-three-Boj4mkNJ.js";import{K as I,i as te,N as C,O as oe,Q as A,U as R,V as F,W as b,b as O,X as re,Y as ne,Z as V,$ as z,w as se,a as ae,a0 as ie,a1 as ce,a2 as le,P as ue,a3 as fe}from"./index-Ck8N6Yar.js";import"./vendor-gsap-DdEiTQuA.js";const W=`
  varying vec3 vW;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;function de(o,t,r){return new S({uniforms:{uColor:{value:o},uOpacity:{value:t},uDensity:{value:r}},vertexShader:W,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uDensity;
      varying vec3 vW;
      void main() {
        float s = fract((vW.x + vW.y + vW.z) * uDensity);
        float line = 1.0 - smoothstep(0.0, 0.12, abs(s - 0.5) - 0.38);
        gl_FragColor = vec4(uColor, uOpacity * (0.18 + 0.82 * line));
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1,side:_,blending:Q})}function me(o){return new S({uniforms:{uColor:{value:o},uTime:{value:0},uOpacity:{value:1}},vertexShader:W,fragmentShader:`
      uniform vec3 uColor;
      uniform float uTime;
      uniform float uOpacity;
      varying vec3 vW;
      varying vec2 vUv;
      void main() {
        float band = pow(0.5 + 0.5 * sin(vW.z * 1.1 - uTime * 1.6), 8.0);
        float edge = 1.0 - abs(vUv.x - 0.5) * 2.0;
        float a = (0.18 + 0.82 * band) * pow(edge, 1.5);
        gl_FragColor = vec4(uColor * (0.6 + band), a * uOpacity);
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1,side:_,blending:T})}function pe(o,t){return new S({uniforms:{uColor:{value:o},uStrength:{value:t}},vertexShader:W,fragmentShader:`
      uniform vec3 uColor;
      uniform float uStrength;
      varying vec2 vUv;
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float d = max(abs(p.x), abs(p.y));
        float a = pow(clamp(1.0 - d, 0.0, 1.0), 2.2) * uStrength;
        gl_FragColor = vec4(uColor, a);
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1,side:_,blending:T})}function g([o,t,r]){return[t,o,r]}function j(o){const t=getComputedStyle(document.documentElement).getPropertyValue(o).trim();return t?new U(t):new U(1,1,1)}const{w:N,d:E}=oe;function X(o,t,r,n){const e=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]],s=[],a=[];for(const[c,d]of e)s.push(...g([o[0]+t[0]*c*r,o[1]+t[1]*c*r,o[2]+d*n])),a.push((c+1)/2,(d+1)/2);const i=new y;return i.setAttribute("position",new p(s,3)),i.setAttribute("uv",new p(a,2)),i}const ve=[Math.SQRT1_2,-Math.SQRT1_2,0];function ge({color:o}){const t=f.useMemo(()=>me(o.clone()),[o]),r=f.useMemo(()=>{const n=A.h-.6;return X([R.x,R.y,A.z+.3+n/2],ve,A.w*.55,n/2)},[]);return h(({clock:n})=>{t.uniforms.uTime.value=n.elapsedTime,t.uniforms.uOpacity.value=F(b(),0,z).opacity}),l.jsx("mesh",{geometry:r,material:t,renderOrder:2})}function he({color:o}){const t=f.useMemo(()=>I.filter(r=>te(r.id)).map(r=>{const{window:n}=r,e=X([n.x0+n.w/2,E+.03,n.z0+n.h/2],[1,0,0],n.w/2+.9,n.h/2+.8);return{key:r.id,order:I.indexOf(r)+2,geometry:e,material:pe(o.clone(),.32)}}),[o]);return h(()=>{for(const r of t)r.material.uniforms.uStrength.value=.32*F(b(),r.order,z).opacity}),l.jsx(l.Fragment,{children:t.map(r=>l.jsx("mesh",{geometry:r.geometry,material:r.material,renderOrder:2},r.key))})}const we=`
  attribute float aAlpha;
  attribute float aSize;
  varying float vAlpha;
  uniform float uPixelRatio;
  void main() {
    vAlpha = aAlpha;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio;
  }
`,ye=`
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float core = smoothstep(0.35, 0.0, d);
    float glow = pow(clamp(1.0 - d, 0.0, 1.0), 2.0) * 0.6;
    gl_FragColor = vec4(uColor * (1.0 + core), (core + glow) * vAlpha);
    #include <colorspace_fragment>
  }
`;function Y(o,t){return new S({uniforms:{uColor:{value:o},uPixelRatio:{value:t}},vertexShader:we,fragmentShader:ye,transparent:!0,depthWrite:!1,blending:T})}function be({color:o,pixelRatio:t}){const r=f.useMemo(()=>{const n=new y;n.setAttribute("position",new p(new Float32Array(C*3),3)),n.setAttribute("aAlpha",new p(new Float32Array(C),1)),n.setAttribute("aSize",new p(new Float32Array(C).fill(18),1));const e=new B(n,Y(o.clone(),t));return e.frustumCulled=!1,e.renderOrder=3,e},[o,t]);return h(({clock:n})=>{const e=r.geometry.getAttribute("position"),s=r.geometry.getAttribute("aAlpha"),a=b()>=1,i=O.getState().mode;for(let c=0;c<C;c++){const d=a?re(c,n.elapsedTime,i):null;if(!d){s.setX(c,0);continue}const[m,u,v]=g(ne(d.route,d.s));e.setXYZ(c,m,u,v),s.setX(c,d.fade)}e.needsUpdate=!0,s.needsUpdate=!0}),l.jsx("primitive",{object:r})}function xe({color:o,pixelRatio:t}){const n=f.useMemo(()=>Array.from({length:70},(s,a)=>{const i=c=>{const d=Math.sin(a*12.9898+c*78.233)*43758.5453;return d-Math.floor(d)};return{dx:(i(1)-.5)*2.6,dy:(i(2)-.5)*2.6,z0:i(3),speed:.25+i(4)*.5,size:2+i(5)*3}}),[]),e=f.useMemo(()=>{const s=new y;s.setAttribute("position",new p(new Float32Array(210),3)),s.setAttribute("aAlpha",new p(new Float32Array(70),1)),s.setAttribute("aSize",new p(n.map(i=>i.size),1));const a=new B(s,Y(o.clone(),t));return a.frustumCulled=!1,a.renderOrder=3,a},[o,t,n]);return h(({clock:s})=>{const a=e.geometry.getAttribute("position"),i=e.geometry.getAttribute("aAlpha"),c=V+3-A.z,d=F(b(),0,z).opacity;n.forEach((m,u)=>{const v=(m.z0+s.elapsedTime*m.speed/c)%1,[M,P,x]=g([R.x+m.dx,R.y+m.dy,A.z+v*c]);a.setXYZ(u,M,P,x),i.setX(u,Math.sin(v*Math.PI)*.35*d)}),a.needsUpdate=!0,i.needsUpdate=!0}),l.jsx("primitive",{object:e})}function Ae({color:o}){const t=f.useMemo(()=>{const r=new y;r.setAttribute("position",new p([...g([0,E,0]),...g([N,E,0]),...g([N,0,0])],3));const n=new Z(r,new k({color:o.clone(),transparent:!0,opacity:0,blending:T,depthWrite:!1}));return n.renderOrder=3,n},[o]);return h(({clock:r})=>{const e=r.elapsedTime%10/3.2,s=t.material;if(e>1||b()<1){s.opacity=0;return}t.position.z=e*V,s.opacity=Math.sin(e*Math.PI)*.9}),l.jsx("primitive",{object:t})}function Se({palette:o,pixelRatio:t}){return l.jsxs(l.Fragment,{children:[l.jsx(he,{color:o.line}),l.jsx(ge,{color:o.brand}),l.jsx(xe,{color:o.line,pixelRatio:t}),l.jsx(be,{color:o.pass,pixelRatio:t}),l.jsx(Ae,{color:o.line})]})}const Me={edge:.9,slab:.5,detail:.55,frame:1,scaffold:.6,pipe:.75,riser:.95,flow:.45,grade:.45},Ce={face:.06,roof:.08,section:.22,concrete:.2,soil:.14,riser:.1},je=new Set(["edge","slab","frame"]);function Oe(o){const t=[],r=[],n=[[0,0],[1,0],[1,1],[0,1]];for(let s=1;s<o.length-1;s++)for(const a of[0,s,s+1])t.push(...g(o[a])),r.push(...n[a%4]??[0,0]);const e=new y;return e.setAttribute("position",new p(t,3)),e.setAttribute("uv",new p(r,2)),e}function Re(o){const t=[];for(const n of o){const e=n.pts.length,s=n.closed?e:e-1;for(let a=0;a<s;a++)t.push(...g(n.pts[a]),...g(n.pts[(a+1)%e]))}const r=new y;return r.setAttribute("position",new p(t,3)),r}function Te(o,t){const r={objects:[],materials:[]};for(const e of o.faces){const s=Ce[e.fill],a=e.fill==="riser"?t.brand:t.line,i=e.fill==="section"||e.fill==="concrete"||e.fill==="soil"?de(a.clone(),s,e.fill==="soil"?1.4:2.2):new K({color:a,transparent:!0,opacity:s,depthWrite:!1,side:_}),c=new $(Oe(e.pts),i);c.renderOrder=0,r.objects.push(c),r.materials.push({material:i,base:s})}const n=new Map;for(const e of o.lines)n.set(e.role,[...n.get(e.role)??[],e]);for(const[e,s]of n){const a=e==="riser"||e==="flow"?t.brand.clone():t.line.clone(),i=Me[e],c=e==="scaffold"||e==="grade"?new L({color:a,transparent:!0,opacity:i,dashSize:.28,gapSize:.18,depthWrite:!1}):new k({color:a,transparent:!0,opacity:i,depthWrite:!1}),d=new q(Re(s),c);c instanceof L&&d.computeLineDistances(),d.renderOrder=1,r.objects.push(d),r.materials.push({material:c,base:i,role:e})}return r}function _e({part:o,palette:t}){const r=f.useRef(null),n=f.useRef(0),e=o.floor,s=O(u=>e?u.hoveredFloor===e:!1),a=O(u=>e?u.progress[e]==="watched":!1),i=O(u=>u.role),c=ae.roles.find(u=>u.id===i)?.floors,d=!!(e&&c&&!c.includes(e)),m=f.useMemo(()=>Te(o,t),[o,t]);return f.useEffect(()=>{for(const{material:u,role:v}of m.materials){if(!v||!("color"in u))continue;u.color.copy(a&&je.has(v)?t.pass:v==="riser"||v==="flow"?t.brand:t.line)}},[m,a,t]),f.useEffect(()=>()=>{for(const u of m.objects)u.geometry.dispose(),u.material.dispose()},[m]),h(()=>{const u=r.current;if(!u)return;const{offset:v,opacity:M}=F(b(),o.order,z);n.current+=((s?ie:0)-n.current)*.22,u.position.z=v+n.current;const P=M*(d?.35:1)*(s?1.35:1);for(const{material:x,base:H}of m.materials){const D=Math.min(1,H*P);x instanceof S?x.uniforms.uOpacity.value=D:x.opacity=D}}),l.jsx("group",{ref:r,children:m.objects.map(u=>l.jsx("primitive",{object:u},u.uuid))})}function Fe({palette:o}){return l.jsx(l.Fragment,{children:se.map(t=>l.jsx(_e,{part:t,palette:o},t.id))})}const w=80,ze=600;function Ne({active:o,onReady:t,onDegrade:r}){const[n,e]=f.useState(!1),s=f.useMemo(()=>({line:j("--bp-line"),night:j("--bp-950"),pass:j("--pass-500"),brand:j("--sf-brand")}),[]),a=f.useMemo(()=>Math.min(window.devicePixelRatio||1,window.matchMedia("(pointer: coarse)").matches?1.5:2),[]),i=f.useRef(t);return i.current=t,f.useEffect(()=>{if(!n)return;const c=window.setTimeout(()=>i.current(),ze);return()=>window.clearTimeout(c)},[n]),l.jsx("div",{className:`scene-host scene-host--webgl${n?" is-ready":""}`,"aria-hidden":"true",children:l.jsxs(J,{orthographic:!0,flat:!0,dpr:a,frameloop:o?"always":"never",gl:{alpha:!0,antialias:!0,powerPreference:"high-performance"},camera:{near:.1,far:400,position:[w,w,w]},onCreated:({gl:c})=>c.setClearColor(s.night,0),children:[l.jsx(Pe,{}),l.jsx(Fe,{palette:s}),l.jsx(Se,{palette:s,pixelRatio:a}),l.jsx(Ee,{onFrame:()=>e(!0)}),l.jsx(We,{maxDpr:a,onDegrade:r})]})})}function Pe(){const o=G(r=>r.camera),t=f.useMemo(()=>new ee,[]);return f.useLayoutEffect(()=>{o.up.set(0,0,1)},[o]),h(()=>{const r=fe(),n=ce(r.x,r.y);t.set(n.y,n.x,0),o.position.set(t.x+w,t.y+w,w),o.lookAt(t);const e=le*ue*r.zoom;o.zoom!==e&&(o.zoom=e,o.updateProjectionMatrix())},-1),null}function Ee({onFrame:o}){const t=f.useRef(!1);return h(()=>{t.current||(t.current=!0,o())}),null}function We({maxDpr:o,onDegrade:t}){const r=G(e=>e.setDpr),n=f.useRef({frames:0,start:0,lowered:o<=1,strikes:0,warm:0});return h(()=>{const e=n.current,s=performance.now();if(e.start===0){e.start=s;return}e.frames++;const a=s-e.start;if(a<2e3)return;const i=e.frames*1e3/a;if(e.frames=0,e.start=s,e.warm++!==0&&document.visibilityState==="visible"){if(i<40&&!e.lowered){e.lowered=!0,r(1);return}i<24?(e.strikes++,e.strikes>=2&&t()):e.strikes=0}}),null}export{Ne as SceneWebGL};
