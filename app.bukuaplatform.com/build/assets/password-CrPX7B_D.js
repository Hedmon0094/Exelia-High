import{r as m,j as e}from"./app-DxuliCi2.js";import{F as u,a as j,b,c as h,i as g}from"./zod-vFzSwKgA.js";import{c as d}from"./createLucideIcon-CH0wLb2y.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],w=d("EyeOff",k);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],F=d("Eye",E);function _({form:o,errors:t,name:s="password",placeholder:r="••••••••",label:p="Password"}){const[a,x]=m.useState(!1),y=()=>x(!a);return e.jsx(u,{control:o.control,name:s,render:({field:f})=>{var n,i,c,l;return e.jsxs(j,{children:[e.jsx(b,{children:p}),e.jsx(h,{children:e.jsx(g,{endContent:e.jsx("button",{"aria-label":"toggle password visibility",className:"focus:outline-none",type:"button",onClick:y,children:a?e.jsx(w,{className:"text-default-400 pointer-events-none"}):e.jsx(F,{className:"text-default-400 pointer-events-none"})}),errorMessage:((i=(n=o.formState.errors)==null?void 0:n[s])==null?void 0:i.message)||(t==null?void 0:t[s]),isInvalid:!!((l=(c=o.formState.errors)==null?void 0:c[s])!=null&&l.message)||(t==null?void 0:t[s]),type:a?"text":"password",placeholder:r,...f})})]})}})}export{_ as P};
