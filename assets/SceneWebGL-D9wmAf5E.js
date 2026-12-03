import{j as c,r as f}from"./vendor-react-CDVOjEDe.js";import{S as M,A as R,D as _,N as Q,C as W,u as w,B as b,F as d,P as N,L as Z,a as k,M as q,b as J,c as U,d as K,e as $,f as G,V as ee}from"./vendor-three-Boj4mkNJ.js";import{w as I,k as te,a0 as j,x as oe,y as S,z as T,a1 as z,a2 as F,a3 as x,u as O,a4 as re,a5 as ne,a6 as V,J as se,a as ae,a7 as ie,a8 as le,a9 as ce,P as ue,aa as fe}from"./index-DccGardz.js";import"./vendor-gsap-DdEiTQuA.js";const L=`
  varying vec3 vW;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;function me(o,t,r){return new M({uniforms:{uColor:{value:o},uOpacity:{value:t},uDensity:{value:r}},vertexShader:L,fragmentShader:`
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
    `,transparent:!0,depthWrite:!1,side:_,blending:Q})}function pe(o){return new M({uniforms:{uColor:{value:o},uTime:{value:0},uOpacity:{value:1}},vertexShader:L,fragmentShader:`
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
    `,transparent:!0,depthWrite:!1,side:_,blending:R})}function de(o,t){return new M({uniforms:{uColor:{value:o},uStrength:{value:t}},vertexShader:L,fragmentShader:`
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
    `,transparent:!0,depthWrite:!1,side:_,blending:R})}function v([o,t,r]){return[t,o,r]}function g(o){const t=getComputedStyle(document.documentElement).getPropertyValue(o).trim();return t?new W(t):new W(1,1,1)}const{w:B,d:E}=oe;function X(o,t,r,n){const e=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]],s=[],a=[];for(const[l,m]of e)s.push(...v([o[0]+t[0]*l*r,o[1]+t[1]*l*r,o[2]+m*n])),a.push((l+1)/2,(m+1)/2);const i=new b;return i.setAttribute("position",new d(s,3)),i.setAttribute("uv",new d(a,2)),i}const he=[Math.SQRT1_2,-Math.SQRT1_2,0];function ge({color:o}){const t=f.useMemo(()=>pe(o.clone()),[o]),r=f.useMemo(()=>{const n=S.h-.6;return X([T.x,T.y,S.z+.3+n/2],he,S.w*.55,n/2)},[]);return w(({clock:n})=>{t.uniforms.uTime.value=n.elapsedTime,t.uniforms.uOpacity.value=z(x(),0,F).opacity}),c.jsx("mesh",{geometry:r,material:t,renderOrder:2})}function ve({color:o}){const t=f.useMemo(()=>I.filter(r=>te(r.id)).map(r=>{const{window:n}=r,e=X([n.x0+n.w/2,E+.03,n.z0+n.h/2],[1,0,0],n.w/2+.9,n.h/2+.8);return{key:r.id,order:I.indexOf(r)+2,geometry:e,material:de(o.clone(),.32)}}),[o]);return w(()=>{for(const r of t)r.material.uniforms.uStrength.value=.32*z(x(),r.order,F).opacity}),c.jsx(c.Fragment,{children:t.map(r=>c.jsx("mesh",{geometry:r.geometry,material:r.material,renderOrder:2},r.key))})}const we=`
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
`;function H(o,t){return new M({uniforms:{uColor:{value:o},uPixelRatio:{value:t}},vertexShader:we,fragmentShader:ye,transparent:!0,depthWrite:!1,blending:R})}function be({color:o,pixelRatio:t}){const r=f.useMemo(()=>{const n=new b;n.setAttribute("position",new d(new Float32Array(j*3),3)),n.setAttribute("aAlpha",new d(new Float32Array(j),1)),n.setAttribute("aSize",new d(new Float32Array(j).fill(18),1));const e=new N(n,H(o.clone(),t));return e.frustumCulled=!1,e.renderOrder=3,e},[o,t]);return w(({clock:n})=>{const e=r.geometry.getAttribute("position"),s=r.geometry.getAttribute("aAlpha"),a=x()>=1,i=O.getState().mode;for(let l=0;l<j;l++){const m=a?re(l,n.elapsedTime,i):null;if(!m){s.setX(l,0);continue}const[p,u,h]=v(ne(m.route,m.s));e.setXYZ(l,p,u,h),s.setX(l,m.fade)}e.needsUpdate=!0,s.needsUpdate=!0}),c.jsx("primitive",{object:r})}function xe({color:o,pixelRatio:t}){const n=f.useMemo(()=>Array.from({length:70},(s,a)=>{const i=l=>{const m=Math.sin(a*12.9898+l*78.233)*43758.5453;return m-Math.floor(m)};return{dx:(i(1)-.5)*2.6,dy:(i(2)-.5)*2.6,z0:i(3),speed:.25+i(4)*.5,size:2+i(5)*3}}),[]),e=f.useMemo(()=>{const s=new b;s.setAttribute("position",new d(new Float32Array(210),3)),s.setAttribute("aAlpha",new d(new Float32Array(70),1)),s.setAttribute("aSize",new d(n.map(i=>i.size),1));const a=new N(s,H(o.clone(),t));return a.frustumCulled=!1,a.renderOrder=3,a},[o,t,n]);return w(({clock:s})=>{const a=e.geometry.getAttribute("position"),i=e.geometry.getAttribute("aAlpha"),l=V+3-S.z,m=z(x(),0,F).opacity;n.forEach((p,u)=>{const h=(p.z0+s.elapsedTime*p.speed/l)%1,[C,P,A]=v([T.x+p.dx,T.y+p.dy,S.z+h*l]);a.setXYZ(u,C,P,A),i.setX(u,Math.sin(h*Math.PI)*.35*m)}),a.needsUpdate=!0,i.needsUpdate=!0}),c.jsx("primitive",{object:e})}function Ae({color:o}){const t=f.useMemo(()=>{const r=new b;r.setAttribute("position",new d([...v([0,E,0]),...v([B,E,0]),...v([B,0,0])],3));const n=new Z(r,new k({color:o.clone(),transparent:!0,opacity:0,blending:R,depthWrite:!1}));return n.renderOrder=3,n},[o]);return w(({clock:r})=>{const e=r.elapsedTime%10/3.2,s=t.material;if(e>1||x()<1){s.opacity=0;return}t.position.z=e*V,s.opacity=Math.sin(e*Math.PI)*.9}),c.jsx("primitive",{object:t})}function Se({palette:o,pixelRatio:t}){return c.jsxs(c.Fragment,{children:[c.jsx(ve,{color:o.line}),c.jsx(ge,{color:o.brand}),c.jsx(xe,{color:o.line,pixelRatio:t}),c.jsx(be,{color:o.pass,pixelRatio:t}),c.jsx(Ae,{color:o.line})]})}const Me={edge:.9,slab:.5,detail:.55,frame:1,scaffold:.6,pipe:.75,riser:.95,grade:.45},Ce={face:.06,roof:.08,section:.22,concrete:.2,stone:.78,soil:.5,riser:.1,equipment:.1,pipeTeal:.95,pipeGreen:.95,pipeLime:.95},je=new Set(["edge","slab","frame"]);function Oe(o){const t=[],r=[],n=[[0,0],[1,0],[1,1],[0,1]];for(let s=1;s<o.length-1;s++)for(const a of[0,s,s+1])t.push(...v(o[a])),r.push(...n[a%4]??[0,0]);const e=new b;return e.setAttribute("position",new d(t,3)),e.setAttribute("uv",new d(r,2)),e}function Te(o){const t=[];for(const n of o){const e=n.pts.length,s=n.closed?e:e-1;for(let a=0;a<s;a++)t.push(...v(n.pts[a]),...v(n.pts[(a+1)%e]))}const r=new b;return r.setAttribute("position",new d(t,3)),r}function Re(o,t){const r={objects:[],materials:[]};for(const e of o.faces){const s=Ce[e.fill],a=e.fill==="riser"?t.brand:e.fill==="pipeTeal"||e.fill==="pipeGreen"||e.fill==="pipeLime"?t.pipes[e.fill]:e.fill==="stone"?t.stone:e.fill==="soil"?t.soil:t.line,i=e.fill==="section"||e.fill==="concrete"?me(a.clone(),s,2.2):new q({color:a,transparent:!0,opacity:s,depthWrite:!1,side:_}),l=new J(Oe(e.pts),i);l.renderOrder=0,r.objects.push(l),r.materials.push({material:i,base:s})}const n=new Map;for(const e of o.lines)n.set(e.role,[...n.get(e.role)??[],e]);for(const[e,s]of n){const a=e==="riser"?t.brand.clone():t.line.clone(),i=Me[e],l=e==="scaffold"||e==="grade"?new U({color:a,transparent:!0,opacity:i,dashSize:.28,gapSize:.18,depthWrite:!1}):new k({color:a,transparent:!0,opacity:i,depthWrite:!1}),m=new K(Te(s),l);l instanceof U&&m.computeLineDistances(),m.renderOrder=1,r.objects.push(m),r.materials.push({material:l,base:i,role:e})}return r}function _e({part:o,palette:t}){const r=f.useRef(null),n=f.useRef(0),e=o.floor,s=O(u=>e?u.hoveredFloor===e:!1),a=O(u=>e?u.progress[e]==="watched":!1),i=O(u=>u.role),l=ae.roles.find(u=>u.id===i)?.floors,m=!!(e&&l&&!l.includes(e)),p=f.useMemo(()=>Re(o,t),[o,t]);return f.useEffect(()=>{for(const{material:u,role:h}of p.materials){if(!h||!("color"in u))continue;u.color.copy(a&&je.has(h)?t.pass:h==="riser"?t.brand:t.line)}},[p,a,t]),f.useEffect(()=>()=>{for(const u of p.objects)u.geometry.dispose(),u.material.dispose()},[p]),w(()=>{const u=r.current;if(!u)return;const{offset:h,opacity:C}=z(x(),o.order,F);n.current+=((s?ie:0)-n.current)*.22,u.position.z=h+n.current;const P=C*(m?.35:1)*(s?1.35:1);for(const{material:A,base:Y}of p.materials){const D=Math.min(1,Y*P);A instanceof M?A.uniforms.uOpacity.value=D:A.opacity=D}}),c.jsx("group",{ref:r,children:p.objects.map(u=>c.jsx("primitive",{object:u},u.uuid))})}function ze({palette:o}){return c.jsx(c.Fragment,{children:se.map(t=>c.jsx(_e,{part:t,palette:o},t.id))})}const y=80,Fe=600;function Be({active:o,onReady:t,onDegrade:r}){const[n,e]=f.useState(!1),s=f.useMemo(()=>({line:g("--bp-line"),night:g("--bp-950"),pass:g("--pass-500"),brand:g("--sf-brand"),pipes:{pipeTeal:g("--limbach-teal"),pipeGreen:g("--limbach-green"),pipeLime:g("--limbach-lime")},stone:g("--stone"),soil:g("--soil")}),[]),a=f.useMemo(()=>Math.min(window.devicePixelRatio||1,window.matchMedia("(pointer: coarse)").matches?1.5:2),[]),i=f.useRef(t);return i.current=t,f.useEffect(()=>{if(!n)return;const l=window.setTimeout(()=>i.current(),Fe);return()=>window.clearTimeout(l)},[n]),c.jsx("div",{className:`scene-host scene-host--webgl${n?" is-ready":""}`,"aria-hidden":"true",children:c.jsxs($,{orthographic:!0,flat:!0,dpr:a,frameloop:o?"always":"never",gl:{alpha:!0,antialias:!0,powerPreference:"high-performance"},camera:{near:.1,far:400,position:[y,y,y]},onCreated:({gl:l})=>l.setClearColor(s.night,0),children:[c.jsx(Pe,{}),c.jsx(ze,{palette:s}),c.jsx(Se,{palette:s,pixelRatio:a}),c.jsx(Ee,{onFrame:()=>e(!0)}),c.jsx(Le,{maxDpr:a,onDegrade:r})]})})}function Pe(){const o=G(r=>r.camera),t=f.useMemo(()=>new ee,[]);return f.useLayoutEffect(()=>{o.up.set(0,0,1)},[o]),w(()=>{const r=fe(),n=le(r.x,r.y);t.set(n.y,n.x,0),o.position.set(t.x+y,t.y+y,y),o.lookAt(t);const e=ce*ue*r.zoom;o.zoom!==e&&(o.zoom=e,o.updateProjectionMatrix())},-1),null}function Ee({onFrame:o}){const t=f.useRef(!1);return w(()=>{t.current||(t.current=!0,o())}),null}function Le({maxDpr:o,onDegrade:t}){const r=G(e=>e.setDpr),n=f.useRef({frames:0,start:0,lowered:o<=1,strikes:0,warm:0});return w(()=>{const e=n.current,s=performance.now();if(e.start===0){e.start=s;return}e.frames++;const a=s-e.start;if(a<2e3)return;const i=e.frames*1e3/a;if(e.frames=0,e.start=s,e.warm++!==0&&document.visibilityState==="visible"){if(i<40&&!e.lowered){e.lowered=!0,r(1);return}i<24?(e.strikes++,e.strikes>=2&&t()):e.strikes=0}}),null}export{Be as SceneWebGL};
