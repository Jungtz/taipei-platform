const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./avatar-BYAaDvrR.js","./three-core-B4cVIQjx.js","./BufferGeometryUtils-rCF2FeKt.js","./three-tsl-BrUd0vH1.js","./rolldown-runtime-P3Pd_6ND.js","./vrm-zQH3ltxT.js","./three-renderer-CRiDo_Cg.js","./steps-DNx33uo0.js","./dimensions-C1liJRV3.js","./preload-helper-CDwg2Vbd.js","./stationLine-CSP_D-vZ.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,r as n,s as r,t as i}from"./three-renderer-CRiDo_Cg.js";import{t as a}from"./deck-CV8nZaYA.js";import{A as o,B as s,C as c,D as l,E as u,F as d,G as f,I as p,J as m,K as h,L as g,M as _,N as v,O as y,R as b,S as x,T as S,V as C,W as w,a as T,b as E,d as D,f as O,i as k,k as A,l as ee,m as j,n as te,o as ne,p as M,q as re,r as ie,s as ae,t as oe,u as se,v as ce,w as le,x as ue,y as de,z as fe}from"./dimensions-C1liJRV3.js";import{a as pe,c as me,d as N,i as P,l as F,n as he,o as ge,r as I,s as L,t as _e}from"./parts-B3rXT-Bm.js";import{a as ve,n as ye,o as R,r as z,t as be}from"./stationArt-DGQY9-xc.js";import{n as xe,t as Se}from"./ruin-CFkk2oNV.js";import{n as Ce,t as we}from"./stationSigns-D4jI3UPk.js";import{t as Te}from"./stationPrint-mRMRVBO0.js";import{$n as Ee,$t as De,Br as B,Ct as Oe,D as ke,Dr as Ae,Et as je,F as Me,Ft as Ne,Gn as Pe,H as Fe,In as Ie,It as V,K as Le,Kt as Re,Lt as ze,M as Be,Mr as Ve,Mt as He,N as Ue,P as We,Pt as Ge,Qn as Ke,Qt as qe,R as Je,St as Ye,T as Xe,U as Ze,Ut as Qe,Vr as $e,W as et,Wr as tt,X as nt,Xt as rt,Y as it,Yn as at,_r as ot,at as st,c as ct,f as lt,fr as ut,g as dt,ht as ft,it as pt,kn as mt,l as ht,lr as gt,p as _t,pn as vt,pr as yt,qn as bt,rt as xt,s as St,sr as Ct,tn as wt,u as Tt,un as Et,vr as Dt,w as Ot,wt as kt,x as At,y as jt,z as Mt,zn as Nt,zr as Pt}from"./three-core-B4cVIQjx.js";import{n as Ft,r as It}from"./bend-BthfLWoD.js";import{$r as Lt,Ai as Rt,Ar as zt,At as Bt,Bi as Vt,Ct as Ht,D as Ut,Di as Wt,Dr as Gt,Dt as Kt,Ei as qt,En as Jt,Er as Yt,Ft as Xt,Gr as Zt,Hn as Qt,It as $t,J as en,Kn as tn,Kr as nn,Lr as rn,Lt as an,Mi as H,Mr as on,Mt as U,N as sn,Ni as cn,Nt as ln,Oi as un,Or as dn,Ri as fn,Rn as pn,Rr as mn,Sr as hn,Ti as gn,Tn as _n,Tr as vn,Vr as yn,Xt as bn,Yr as xn,Yt as Sn,Z as Cn,_i as W,_t as wn,ar as Tn,at as En,bi as Dn,br as On,ci as G,d as kn,fi as An,fn as jn,g as Mn,gt as Nn,hn as Pn,ht as Fn,in as In,it as Ln,ji as K,jt as Rn,k as zn,ki as Bn,kr as Vn,kt as Hn,l as Un,lt as Wn,mi as Gn,mn as Kn,ni as qn,nr as q,oi as Jn,or as J,q as Yn,qr as Xn,rn as Zn,rt as Qn,si as $n,sr as er,st as tr,v as nr,vi as rr,vr as ir,vt as ar,w as or,wr as sr,xr as cr,yt as lr,z as Y,zi as ur}from"./three-tsl-BrUd0vH1.js";import{a as dr,c as fr,d as pr,f as mr,h as hr,i as gr,l as X,m as _r,n as vr,o as yr,p as br,r as xr,s as Sr,u as Cr}from"./steps-DNx33uo0.js";import{a as wr,i as Tr,n as Er,o as Dr,r as Or,t as kr}from"./surface-BkbeSTRF.js";import{n as Ar,t as jr}from"./railsArt-bzGUJtNR.js";import{a as Mr,c as Nr,d as Pr,i as Fr,l as Ir,o as Lr,r as Rr,u as zr}from"./stationLine-CSP_D-vZ.js";import{t as Br}from"./signArt-B6aTGRKn.js";import{r as Vr,t as Hr}from"./railsScreens-aglYIjgU.js";import{i as Ur,n as Wr,r as Gr,t as Kr}from"./gates-B-YdIXjU.js";import{n as qr}from"./profiles-DCYs7TOH.js";import{n as Jr,r as Yr,t as Xr}from"./cityAtlas-DS4u1avI.js";import{n as Zr,t as Qr}from"./cityStreet-dXQVkc5E.js";import{a as $r,c as ei,n as ti,o as ni,r as ri,s as ii}from"./flights-CGbYsHgV.js";import{a as ai,c as oi,d as si,f as ci,i as li,l as ui,n as di,r as fi,s as pi,t as mi}from"./preload-helper-CDwg2Vbd.js";var hi=new WeakSet;function gi(){return new Promise(e=>setTimeout(e,0))}async function _i(e,t){let n=new Set;t.traverse(e=>{if(!(e instanceof V))return;let t=e.material.map;(t instanceof lt||t instanceof jt)&&n.add(t)});let r=0;for(let t of n){if(hi.has(t))continue;hi.add(t),e.initTexture(t);let n=t.image,i=n?.width??t.mipmaps?.[0]?.width??0,a=n?.height??t.mipmaps?.[0]?.height??0;r+=i*a,r>=4194304&&(r=0,await gi())}await vi(e)}async function vi(e){let t=e.backend;t.device?.queue&&await t.device.queue.onSubmittedWorkDone()}var yi=P(8151378,.48),bi=P(5193785,.7),xi=P(0xb9bcbc,.27,.72),Si=P(2764336,.45,.3);function Ci(e,t){he(0,t,.95,2.7,.6);let n=Se(be(e,0,0,t),`bench`);I(n,bi,0,.05,0,.56,.1,2.3);for(let e of[-.665,.665])N(n,yi,0,.27,e,.78,.36,1.3,.02)}function wi(e,t,n,r){m.noticesAlong?he(0,t,.5,2.25,2.3):he(0,t,2.25,.5,2.3);let i=Se(be(e,0,0,t,m.noticesAlong?Math.PI/2:0),`notice`);for(let e of[-1,1])F(i,xi,e*.98,0,0,e*.98,2.32,0,.11,24),F(i,Si,e*.98,0,0,e*.98,.03,0,.14,24);N(i,Si,0,1.32,0,1.76,1.6,.1,.015);for(let e of[-1,1]){let t=be(i,0,1.32,e*.054,e>0?0:Math.PI);for(let[i,a]of[[-Ei,e>0?n:r],[Ei,e>0?r:n]])ve(t,a,i,0,0,.82,1.13)}}var Ti=m.notices,Ei=.43,Di=[];for(let{z:e,front:t,back:n}of Ti){if(t!==`map`&&n!==`map`)continue;let r=t===`map`?-.43:Ei;Di.push(m.noticesAlong?{x:m.noticeX??0,z:e-r}:{x:r,z:e})}async function Oi(e){let t=be(e,0,0,0);t.name=`${m.zh}・車站設備`,Ce(t),await gi();let[n,r,i,a]=Te();for(let e of m.benches)Ci(t,e);let o={map:n,hills:r,market:i,safety:a};if(!m.ownNotices)for(let{z:e,front:n,back:r}of Ti)wi(t,e,o[n],o[r])}var ki=4,Ai=4160;function ji(e){Ai=Math.max(1024,Math.min(4160,e))}var Mi=new WeakMap,Ni=1;function Pi(e){let t=[...e].sort((e,t)=>t.w*t.h-e.w*e.h||Math.max(t.w,t.h)-Math.max(e.w,e.h)),n=[],r=(e,t)=>{let n=[];for(let r of e)t.x>=r.x+r.w||t.x+t.w<=r.x||t.y>=r.y+r.h||t.y+t.h<=r.y?n.push(r):(t.x>r.x&&n.push({x:r.x,y:r.y,w:t.x-r.x,h:r.h}),t.x+t.w<r.x+r.w&&n.push({x:t.x+t.w,y:r.y,w:r.x+r.w-(t.x+t.w),h:r.h}),t.y>r.y&&n.push({x:r.x,y:r.y,w:r.w,h:t.y-r.y}),t.y+t.h<r.y+r.h&&n.push({x:r.x,y:t.y+t.h,w:r.w,h:r.y+r.h-(t.y+t.h)}));let r=[];for(let e=0;e<n.length;e++){let t=n[e],i=!1;for(let r=0;r<n.length;r++){if(e===r)continue;let a=n[r];if(t.x>=a.x&&t.y>=a.y&&t.x+t.w<=a.x+a.w&&t.y+t.h<=a.y+a.h){i=!0;break}}i||r.push(t)}return r};for(let e of t){let t=e.w+8,i=e.h+8,a=null,o=null,s=1/0,c=1/0;for(let e of n)for(let n of e.free)if(t<=n.w&&i<=n.h){let t=n.y+i;(t<s||t===s&&n.x<c)&&(s=t,c=n.x,a=e,o=n)}a||(a={free:[{x:0,y:0,w:Ai,h:Ai}],placements:[],maxX:0,maxY:0},n.push(a),o=a.free[0]);let l={x:o.x,y:o.y,w:t,h:i};a.placements.push({tex:e.tex,x:l.x+ki,y:l.y+ki,w:e.w,h:e.h}),l.x+t>a.maxX&&(a.maxX=l.x+t),l.y+i>a.maxY&&(a.maxY=l.y+i),a.free=r(a.free,l)}return n.map(e=>({placements:e.placements,width:Math.min(Ai,Math.max(16,Math.ceil(e.maxX/16)*16)),height:Math.min(Ai,Math.max(16,Math.ceil(e.maxY/16)*16))}))}function Fi(e){let t=e.filter(e=>!Mi.has(e));if(!t.length)return;let n=Pi(t.map(e=>{let t=e.image;return{tex:e,w:t.width,h:t.height}}));for(let e of n){let t=document.createElement(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`),r=new lt(t);r.colorSpace=Ct,r.anisotropy=8;let i=Ni++;for(let{tex:t,x:a,y:o,w:s,h:c}of e.placements){let l=t.image,u=ki;n.drawImage(l,0,0,s,c,a,o,s,c),n.drawImage(l,0,0,s,1,a,o-u,s,u),n.drawImage(l,0,c-1,s,1,a,o+c,s,u),n.drawImage(l,0,0,1,c,a-u,o,u,c),n.drawImage(l,s-1,0,1,c,a+s,o,u,c),n.drawImage(l,0,0,1,1,a-u,o-u,u,u),n.drawImage(l,s-1,0,1,1,a+s,o-u,u,u),n.drawImage(l,0,c-1,1,1,a-u,o+c,u,u),n.drawImage(l,s-1,c-1,1,1,a+s,o+c,u,u),Mi.set(t,{atlas:r,id:i,x:a,y:o,w:s,h:c,aw:e.width,ah:e.height})}}}function Ii(e){if(!(e instanceof Qe))return!1;let t=e.map;if(!(t instanceof lt)||t.colorSpace!==`srgb`||!t.flipY)return!1;let n=t.image;return!(!n||n.width+8>Ai||n.height+8>Ai||e.normalMap||e.roughnessMap||e.aoMap||e.alphaMap||e.metalnessMap||e.transparent||e.alphaTest||e.vertexColors||e.userData.organic||e.emissiveMap&&(e.emissiveMap!==t||e.emissive.getHex()!==0xffffff)||!e.emissiveMap&&e.emissiveIntensity>0&&e.emissive.getHex()!==0)}function Li(e){let t=e.attributes.uv;if(!t)return!1;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e);if(n<-.001||n>1.001||r<-.001||r>1.001)return!1}return!0}async function Ri(e){let{meshes:t,material:n,tint:r,atlasSlots:i,emissiveAttr:a}=e,o=0,s=0;for(let{geometry:e}of t)o+=e.attributes.position.count,s+=e.index?.count??e.attributes.position.count;let c=new Float32Array(o*3),l=new Int16Array(o*3),u=r?new Uint8Array(o*2):new Float32Array(o*2),d=r?new Uint16Array(o*3):n.vertexColors?new Float32Array(o*3):null,f=a?new Float32Array(o):null,p=o>65535?new Uint32Array(s):new Uint16Array(s),m=new B,h=new Ge,g=0,_=0,v=1e5;for(let{geometry:e,matrixWorld:n,material:o}of t){g>=v&&(await gi(),v=g+1e5),e.attributes.normal||e.computeVertexNormals();let{position:t,normal:s,uv:y,color:b}=e.attributes,x=o,{color:S,roughness:C,metalness:w}=x,T=i?.get(x.map),E=Math.round(C*10),D=Math.round(w*10);h.getNormalMatrix(n);for(let e=0;e<t.count;e++){let i=(g+e)*3;if(m.fromBufferAttribute(t,e).applyMatrix4(n).toArray(c,i),m.fromBufferAttribute(s,e).applyNormalMatrix(h),l[i]=Math.round(m.x*32767),l[i+1]=Math.round(m.y*32767),l[i+2]=Math.round(m.z*32767),r)a?(u[(g+e)*2]=Math.round(C*255),u[(g+e)*2+1]=Math.round(w*255)):(u[(g+e)*2]=Math.round(E*25.5),u[(g+e)*2+1]=Math.round(D*25.5));else if(y&&T){let t=Math.max(0,Math.min(1,y.getX(e))),n=Math.max(0,Math.min(1,y.getY(e)));u[(g+e)*2]=(T.x+t*T.w)/T.aw,u[(g+e)*2+1]=(T.ah-T.y-T.h+n*T.h)/T.ah}else y&&(u[(g+e)*2]=y.getX(e),u[(g+e)*2+1]=y.getY(e));f&&(f[g+e]=x.emissiveIntensity),d&&(r?(d[i]=Math.round(S.r*65535),d[i+1]=Math.round(S.g*65535),d[i+2]=Math.round(S.b*65535)):b?m.fromBufferAttribute(b,e).toArray(d,i):d.fill(1,i,i+3))}let O=e.index?.count??t.count,k=n.determinant()<0;for(let t=0;t<O;t+=3){p[_++]=g+(e.index?.getX(t)??t);let n=g+(e.index?.getX(t+1)??t+1),r=g+(e.index?.getX(t+2)??t+2);p[_++]=k?r:n,p[_++]=k?n:r}g+=t.count}let y=new Tt;return y.setIndex(new ht(p,1)),y.setAttribute(`position`,new ht(c,3)),y.setAttribute(`normal`,new ht(l,3,!0)),y.setAttribute(`uv`,new ht(u,2,r)),d&&y.setAttribute(`color`,new ht(d,3,r)),f&&y.setAttribute(`emissiveGain`,new ht(f,1)),new V(y,n)}async function zi(e){let t=new Map,n=new it,r=[],i=new Set,a=new Set;e.updateMatrixWorld(!0),e.traverseVisible(e=>{if(!(e instanceof V))return;let t=e.material;if(e instanceof st||Array.isArray(t)){let t=e.clone(!1);t.matrix.copy(e.matrixWorld),t.matrixAutoUpdate=!1,n.add(t)}else if(r.push(e),Ii(t)){let n=t.map;Li(e.geometry)?i.add(n):a.add(n)}});for(let e of a)i.delete(e);Fi([...i]);for(let e of r){let n=e.material,r=n instanceof Qe&&!n.map&&!n.emissiveIntensity&&!n.transparent&&!n.vertexColors&&!n.normalMap&&!n.alphaMap&&!n.userData.finish&&!n.userData.organic,a=Ii(n)&&i.has(n.map)?Mi.get(n.map):void 0;if(a){let r=n,i=!!(r.emissiveMap&&r.emissiveIntensity>0),o=[`atlas`,a.id,r.userData.finish||``,r.side,r.polygonOffset,r.polygonOffsetUnits,r.roughness,r.metalness,r.color.getHex(),+!!i].join(`/`);if(!t.has(o)){let e=new Qe({map:a.atlas,color:r.color.clone(),roughness:r.roughness,metalness:r.metalness,side:r.side,polygonOffset:r.polygonOffset,polygonOffsetFactor:r.polygonOffsetFactor,polygonOffsetUnits:r.polygonOffsetUnits,emissiveMap:i?a.atlas:null,emissive:i?0xffffff:0,emissiveIntensity:+!!i});e.userData={...r.userData,atlasEmissive:i},t.set(o,{meshes:[],material:e,tint:!1,atlasSlots:new Map,emissiveAttr:i})}let s=t.get(o);s.atlasSlots.set(r.map,a),s.meshes.push(e);continue}if(n instanceof Qe&&!n.map&&n.emissiveIntensity>0&&n.emissive.getHex()===n.color.getHex()&&!n.emissiveMap&&!n.transparent&&!n.vertexColors&&!n.normalMap&&!n.alphaMap&&!n.userData.finish&&!n.userData.organic){let r=`paintEm/`+n.side;if(!t.has(r)){let e=new Qe({side:n.side,vertexColors:!0,emissive:0xffffff,emissiveIntensity:1});e.userData={finish:`paint`,paintEmissive:!0},t.set(r,{meshes:[],material:e,tint:!0,emissiveAttr:!0})}t.get(r).meshes.push(e);continue}let o=r?`paint/`+n.side:n.uuid;if(!t.has(o)){let e=r?new Qe({side:n.side,vertexColors:!0}):n;r&&(e.userData.finish=`paint`),t.set(o,{meshes:[],material:e,tint:r})}t.get(o).meshes.push(e)}await gi();let o=performance.now();for(let e of t.values())n.add(await Ri(e)),performance.now()-o>16&&(await gi(),o=performance.now());return n.traverse(e=>{e instanceof V&&(e.castShadow=!e.material.transparent,e.receiveShadow=!0,e.matrixAutoUpdate=!1)}),n}var Z={BC1:`BC1`,BC1_SRGB:`BC1_SRGB`,BC4:`BC4`,BC5:`BC5`,BC7:`BC7`,BC7_SRGB:`BC7_SRGB`,ASTC_4x4:`ASTC_4x4`,ASTC_4x4_SRGB:`ASTC_4x4_SRGB`,ETC2_RGB8:`ETC2_RGB8`,ETC2_RGB8_SRGB:`ETC2_RGB8_SRGB`,EAC_R11:`EAC_R11`},Bi={BC:`texture-compression-bc`,ASTC:`texture-compression-astc`,ETC2:`texture-compression-etc2`},Vi={[Bi.BC]:[Z.BC1,Z.BC1_SRGB,Z.BC4,Z.BC5,Z.BC7,Z.BC7_SRGB],[Bi.ASTC]:[Z.ASTC_4x4,Z.ASTC_4x4_SRGB],[Bi.ETC2]:[Z.ETC2_RGB8,Z.ETC2_RGB8_SRGB,Z.EAC_R11]};function Hi(e){if(!e||!e.features||typeof e.features.has!=`function`)throw TypeError(`detectCapabilities: adapter.features (Set-like) is required`);let t=t=>e.features.has(t),n=t(Bi.BC),r=t(Bi.ASTC),i=t(Bi.ETC2),a=[];return n&&a.push(...Vi[Bi.BC]),r&&a.push(...Vi[Bi.ASTC]),i&&a.push(...Vi[Bi.ETC2]),{bc:n,astc:r,etc2:i,supportedFormats:a}}function Ui(e,t,n,r,i,a){if(n instanceof ImageData&&!a){if(t.format===`rg8unorm`){let a=n.data,o=new Uint8Array(r*i*2);for(let e=0;e<r*i;e++)o[e*2]=a[e*4],o[e*2+1]=a[e*4+1];e.queue.writeTexture({texture:t},o,{bytesPerRow:r*2},[r,i,1]);return}if(t.format===`r8unorm`){let a=n.data,o=new Uint8Array(r*i);for(let e=0;e<r*i;e++)o[e]=a[e*4];e.queue.writeTexture({texture:t},o,{bytesPerRow:r},[r,i,1]);return}e.queue.writeTexture({texture:t},n.data,{bytesPerRow:r*4},[r,i,1])}else e.queue.copyExternalImageToTexture({source:n,flipY:a},{texture:t},[r,i,1])}var Wi=256,Gi=32,Ki=/@binding\(3\)\s+var\s+\w+\s*:\s*sampler\s*;/,qi=256,Ji=8,Yi=2<<20;function Xi(e,t,n){let r=Math.min(Ji,Math.max(1,Math.round(t/Yi))),i=Math.ceil(e/r/n)*n,a=[];for(let t=0;t<e;t+=i)a.push({y0:t,rows:Math.min(i,e-t)});return a}function Zi(e){let t=new Uint8Array(e);for(let n=0;n<e;n+=4096)t[n]=0;return t}var Qi=class{static requiredFeature=null;static async create(){if(typeof navigator>`u`||!navigator.gpu)throw Error(`WebGPU not available in this browser`);let e=await navigator.gpu.requestAdapter();if(!e)throw Error(`No WebGPU adapter`);let t=[];this.requiredFeature&&e.features.has(this.requiredFeature)&&t.push(this.requiredFeature),e.features.has(`shader-f16`)&&t.push(`shader-f16`),e.features.has(`timestamp-query`)&&t.push(`timestamp-query`);let n=await e.requestDevice({requiredFeatures:t});return new this({device:n,adapter:e,ownsDevice:!0})}device;adapter;ownsDevice;disableF16;_pipelineReady;_prepPipelineReady=null;_opaquePipelineReady=null;_opaqueUsesSampler=!1;_cachedSrcTex=null;_cachedSrcW=0;_cachedSrcH=0;_cachedSrcSource=null;_cachedSrcFlipY=!1;_cachedDst=null;_cachedStagings=[];_cachedParams=null;_lastParamsKey=null;_cachedBindGroups=[];_cachedBindGroupsPipeline=null;_cachedPrepPlanes=null;_cachedPrepBindGroup=null;_resourcesBusy=!1;_usesSampler=!1;_sampler=null;_chainSig=null;_chainTextures=[];_chainPrepPlanes=[];_chainPrepBindGroups=[];_chainParams=null;_chainBindGroups=[];_chainBandBindGroups=[];_chainDst=null;_chainStagings=[];_chainBusy=!1;constructor({device:e,adapter:t,ownsDevice:n=!1,disableF16:r=!1}){this.device=e,this.adapter=t,this.ownsDevice=n,this.disableF16=r,this._buildPipeline()}_buildPipeline(){let e=this.device,t=this._useF16,n=t?this.wgslSourceFastF16():this.wgslSource();this._usesSampler=Ki.test(n);let r=e.createShaderModule({label:`${this.label}-encoder${t?`-f16`:``}`,code:n});this._pipelineReady=e.createComputePipelineAsync({label:`${this.label}-encoder-pipeline${t?`-f16`:``}`,layout:`auto`,compute:{module:r,entryPoint:`encode`}});let i=this.wgslPrepSource();if(i){let t=e.createShaderModule({label:`${this.label}-prep`,code:i});this._prepPipelineReady=e.createComputePipelineAsync({label:`${this.label}-prep-pipeline`,layout:`auto`,compute:{module:t,entryPoint:`encode`}}),this._prepPipelineReady.catch(()=>{})}let a=t?this.wgslSourceOpaqueF16():null;if(a){this._opaqueUsesSampler=Ki.test(a);let t=e.createShaderModule({label:`${this.label}-encoder-opaque-f16`,code:a});this._opaquePipelineReady=e.createComputePipelineAsync({label:`${this.label}-encoder-opaque-pipeline-f16`,layout:`auto`,compute:{module:t,entryPoint:`encode`}}),this._opaquePipelineReady.catch(()=>{})}this._pipelineReady.catch(()=>{})}async _pipelineFor(e){return e&&this._opaquePipelineReady?{pipeline:await this._opaquePipelineReady,usesSampler:this._opaqueUsesSampler,isOpaque:!0}:{pipeline:await this._pipelineReady,usesSampler:this._usesSampler,isOpaque:!1}}async ready(){await this._pipelineReady,this._prepPipelineReady&&await this._prepPipelineReady,this._opaquePipelineReady&&await this._opaquePipelineReady}destroy(){if(this._cachedSrcTex?.destroy(),this._cachedPrepPlanes)for(let e of this._cachedPrepPlanes)e.destroy();this._cachedPrepPlanes=null,this._cachedPrepBindGroup=null,this._cachedDst?.destroy();for(let e of this._cachedStagings)e.destroy();this._cachedParams?.destroy(),this._cachedSrcTex=null,this._cachedSrcSource=null,this._cachedDst=null,this._cachedStagings=[],this._cachedParams=null,this._cachedBindGroups=[];for(let e of this._chainTextures)e.destroy();this._chainTextures=[];for(let e of this._chainPrepPlanes)for(let t of e)t.destroy();this._chainPrepPlanes=[],this._chainPrepBindGroups=[],this._chainParams?.destroy(),this._chainDst?.destroy();for(let e of this._chainStagings)e.destroy();this._chainParams=null,this._chainDst=null,this._chainStagings=[],this._chainBindGroups=[],this._chainBandBindGroups=[],this._chainSig=null,this.ownsDevice&&this.device.destroy()}get workgroupSize(){return[8,8,1]}get supportsSrgb(){return!0}get srcTextureFormat(){return`rgba8unorm`}wgslSourceFastF16(){return null}wgslSourceOpaqueF16(){return null}get _useF16(){return!this.disableF16&&this.wgslSourceFastF16()!==null&&this.device.features.has(`shader-f16`)}wgslPrepSource(){return null}prepPlanes(e,t){return[]}prepDispatch(e,t){return[e,t]}_createPrepPlanes(e,t){return this.prepPlanes(e,t).map((e,t)=>this.device.createTexture({label:`${this.label}-prep-${t}`,size:[e.width,e.height,1],format:e.format,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}))}_createPrepBindGroup(e,t,n,r,i=0){return this.device.createBindGroup({label:`${this.label}-prep-bg`,layout:e.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:n[0].createView()},{binding:2,resource:{buffer:r,offset:i,size:Gi}},{binding:3,resource:n[1].createView()}]})}get supportsSampling(){let e=this.constructor.requiredFeature;return!e||this.device.features.has(e)}async encodeToBytes(e,{flipY:t=!1,withGpuTime:n=!1,opaque:r=!1}={}){let i=this.device,a=e.width,o=e.height;if(!a||!o)throw Error(`${this.label}Encoder: source has no dimensions`);let s=a+3&-4,c=o+3&-4,l=s>>2,u=c>>2,d=l*u*this.bytesPerBlock,{pipeline:f,usesSampler:p}=await this._pipelineFor(r),m=this._prepPipelineReady?await this._prepPipelineReady:null,h=!this._resourcesBusy;h&&(this._resourcesBusy=!0);let g,_,v,y=[],b=[],x=null;try{let r=!0;h&&this._cachedSrcTex&&this._cachedSrcW===s&&this._cachedSrcH===c?(g=this._cachedSrcTex,r=!1):(g=i.createTexture({label:`${this.label}-src`,size:[s,c,1],format:this.srcTextureFormat,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}),h&&(this._cachedSrcTex?.destroy(),this._cachedSrcTex=g,this._cachedSrcW=s,this._cachedSrcH=c));let S=null,C=!1;if(m){if(h&&!r&&this._cachedPrepPlanes)S=this._cachedPrepPlanes;else if(S=this._createPrepPlanes(s,c),C=!0,h){if(this._cachedPrepPlanes)for(let e of this._cachedPrepPlanes)e.destroy();this._cachedPrepPlanes=S,this._cachedPrepBindGroup=null}else x=S}!r&&e instanceof ImageBitmap&&this._cachedSrcSource===e&&this._cachedSrcFlipY===t||Ui(i,g,e,a,o,t),h&&(this._cachedSrcSource=e instanceof ImageBitmap?e:null,this._cachedSrcFlipY=t);let w=!0;h&&this._cachedDst&&this._cachedDst.size>=d?(_=this._cachedDst,w=!1):(_=i.createBuffer({label:`${this.label}-dst`,size:d,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),h&&(this._cachedDst?.destroy(),this._cachedDst=_));let[T,E]=this.workgroupSize,D=Xi(u,d,E),O=l*this.bytesPerBlock;for(let e=0;e<D.length;e++){let t=D[e].rows*O,n=h?this._cachedStagings[e]:void 0;(!n||n.size<t)&&(n=i.createBuffer({label:`${this.label}-staging-${e}`,size:t,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),h?(this._cachedStagings[e]?.destroy(),this._cachedStagings[e]=n):b.push(n)),y.push(n)}let k=new Uint32Array(Ji*qi/4);D.forEach((e,t)=>{k.set([l,u,a,o,e.y0],t*qi/4)});let A=`${l},${u},${a},${o},${D.length}`;h?(this._cachedParams||(this._cachedParams=i.createBuffer({label:`${this.label}-params`,size:Ji*qi,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this._lastParamsKey=null),v=this._cachedParams,this._lastParamsKey!==A&&(i.queue.writeBuffer(v,0,k),this._lastParamsKey=A)):(v=i.createBuffer({label:`${this.label}-params`,size:Ji*qi,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),i.queue.writeBuffer(v,0,k)),h&&(r||w||C||this._cachedBindGroupsPipeline!==f)&&(this._cachedBindGroups=[],this._cachedBindGroupsPipeline=f);let ee=[];for(let e=0;e<D.length;e++){let t=h?this._cachedBindGroups[e]:void 0;if(!t){let n=[{binding:0,resource:S?S[0].createView():g.createView()},{binding:1,resource:{buffer:_}},{binding:2,resource:{buffer:v,offset:e*qi,size:Gi}}];S?n.push({binding:3,resource:S[1].createView()}):p&&(this._sampler??=i.createSampler({label:`${this.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),n.push({binding:3,resource:this._sampler})),t=i.createBindGroup({label:`${this.label}-bg-${e}`,layout:f.getBindGroupLayout(0),entries:n}),h&&(this._cachedBindGroups[e]=t)}ee.push(t)}let j=h&&!C&&!r?this._cachedPrepBindGroup:null;m&&S&&!j&&(j=this._createPrepBindGroup(m,g.createView(),S,v),h&&(this._cachedPrepBindGroup=j));let te=n?this._createTiming():null,ne=performance.now(),M=[];for(let e=0;e<D.length;e++){let{y0:t,rows:n}=D[e],r=e===0,a=e===D.length-1,o=i.createCommandEncoder({label:`${this.label}-encode-${e}`});if(r&&m&&j){let e=o.beginComputePass(te?{timestampWrites:{querySet:te.querySet,beginningOfPassWriteIndex:0}}:void 0);e.setPipeline(m),e.setBindGroup(0,j);let[t,n]=this.prepDispatch(l,u);e.dispatchWorkgroups(Math.ceil(t/T),Math.ceil(n/E),1),e.end()}let s=te&&(r||a)?{querySet:te.querySet,...r&&!m?{beginningOfPassWriteIndex:0}:{},...a?{endOfPassWriteIndex:1}:{}}:void 0,c=o.beginComputePass(s?{timestampWrites:s}:void 0);c.setPipeline(f),c.setBindGroup(0,ee[e]),c.dispatchWorkgroups(Math.ceil(l/T),Math.ceil(n/E),1),c.end(),o.copyBufferToBuffer(_,t*O,y[e],0,n*O),te&&a&&(o.resolveQuerySet(te.querySet,0,2,te.resolve,0),o.copyBufferToBuffer(te.resolve,0,te.staging,0,16)),i.queue.submit([o.finish()]),M.push(y[e].mapAsync(GPUMapMode.READ,0,n*O))}let re=Zi(d);for(let e=0;e<D.length;e++){let{y0:t,rows:n}=D[e];await M[e],re.set(new Uint8Array(y[e].getMappedRange(0,n*O)),t*O),y[e].unmap()}return{width:a,height:o,paddedWidth:s,paddedHeight:c,data:re,encodeMs:performance.now()-ne,gpuMs:te?await this._readTimingMs(te):void 0}}finally{if(h)this._resourcesBusy=!1;else{g?.destroy(),_?.destroy();for(let e of b)e.destroy();if(v?.destroy(),x)for(let e of x)e.destroy()}}}async encodeMipChainToBytes(e,{withGpuTime:t=!1,opaque:n=!1}={}){let r=this.device;if(e.length===0)throw Error(`${this.label}Encoder: encodeMipChainToBytes needs at least one level`);let{pipeline:i,usesSampler:a,isOpaque:o}=await this._pipelineFor(n),s=this._prepPipelineReady?await this._prepPipelineReady:null,c=performance.now();e.forEach((e,t)=>{if(!e.width||!e.height)throw Error(`${this.label}Encoder: mip level ${t} has no dimensions`);if(e.data.length<e.width*e.height*4)throw Error(`${this.label}Encoder: mip level ${t} has ${e.data.length} bytes, expected ${e.width*e.height*4}`)});let{geoms:l,byteSpan:u,bands:d}=this._chainGeometry(e),f=l.map(e=>`${e.width}x${e.height}`).join()+(o?`|opaque`:``),p=!this._chainBusy;p&&(this._chainBusy=!0);let m,h,g,_,v,y,b,x=[],S=!1;try{let n=!0;if(p&&this._chainDst&&this._chainDst.size>=u?(b=this._chainDst,n=!1):(b=r.createBuffer({label:`${this.label}-chain-dst`,size:u,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),p&&(this._chainDst?.destroy(),this._chainDst=b)),p&&!n&&this._chainSig===f&&this._chainParams)m=this._chainTextures,_=this._chainParams,v=this._chainBindGroups,y=this._chainBandBindGroups,h=this._chainPrepPlanes,g=this._chainPrepBindGroups;else{let e=l.map((e,t)=>r.createTexture({label:`${this.label}-chain-src-${t}`,size:[e.paddedWidth,e.paddedHeight,1],format:`rgba8unorm`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING}));m=e,_=this._createChainParams(l,d),a&&(this._sampler??=r.createSampler({label:`${this.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}));let t=b,n=_,o=s?l.map(e=>this._createPrepPlanes(e.paddedWidth,e.paddedHeight)):[];h=o,g=s?l.map((t,r)=>this._createPrepBindGroup(s,e[r].createView(),o[r],n,r*Wi)):[];let c=(c,u)=>{let d=l[c],f=[{binding:0,resource:s?o[c][0].createView():e[c].createView()},{binding:1,resource:{buffer:t,offset:d.dstOffset,size:d.byteLen}},{binding:2,resource:{buffer:n,offset:u*Wi,size:Gi}}];return s?f.push({binding:3,resource:o[c][1].createView()}):a&&f.push({binding:3,resource:this._sampler}),r.createBindGroup({label:`${this.label}-chain-bg-${c}`,layout:i.getBindGroupLayout(0),entries:f})};if(v=l.map((e,t)=>c(t,t)),y=d.map((e,t)=>c(0,l.length+t)),p){for(let e of this._chainTextures)e.destroy();for(let e of this._chainPrepPlanes)for(let t of e)t.destroy();this._chainParams?.destroy(),this._chainTextures=m,this._chainPrepPlanes=o,this._chainPrepBindGroups=g,this._chainParams=_,this._chainBindGroups=v,this._chainBandBindGroups=y,this._chainSig=f}else S=!0}for(let t=0;t<e.length;t++){let n=e[t];r.queue.writeTexture({texture:m[t]},n.data,{bytesPerRow:n.width*4},[n.width,n.height,1])}return await this._submitChainAndRead(i,l,u,d,v,y,b,p,x,t,c,s&&g?{pipeline:s,bindGroups:g}:null)}finally{p?this._chainBusy=!1:b?.destroy();for(let e of x)e.destroy();if(S){if(m)for(let e of m)e.destroy();if(h)for(let e of h)for(let t of e)t.destroy();_?.destroy()}}}async encodeMipChainFromTexture(e,{withGpuTime:t=!1,opaque:n=!1}={}){let r=this.device,{pipeline:i,usesSampler:a}=await this._pipelineFor(n),o=this._prepPipelineReady?await this._prepPipelineReady:null,s=performance.now(),c=[];for(let t=0;t<e.mipLevelCount;t++)c.push({width:Math.max(1,e.width>>t),height:Math.max(1,e.height>>t)});let{geoms:l,byteSpan:u,bands:d}=this._chainGeometry(c),f=!this._chainBusy;f&&(this._chainBusy=!0);let p,m=[],h,g=null;try{f&&this._chainDst&&this._chainDst.size>=u?p=this._chainDst:(p=r.createBuffer({label:`${this.label}-chain-dst`,size:u,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),f&&(this._chainDst?.destroy(),this._chainDst=p,this._chainSig=null)),h=this._createChainParams(l,d),a&&(this._sampler??=r.createSampler({label:`${this.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}));let n=p,c=h;g=o?l.map(e=>this._createPrepPlanes(e.paddedWidth,e.paddedHeight)):null;let _=g,v=o&&_?l.map((t,n)=>this._createPrepBindGroup(o,e.createView({baseMipLevel:n,mipLevelCount:1}),_[n],c,n*Wi)):null,y=(t,o)=>{let s=l[t],u=[{binding:0,resource:_?_[t][0].createView():e.createView({baseMipLevel:t,mipLevelCount:1})},{binding:1,resource:{buffer:n,offset:s.dstOffset,size:s.byteLen}},{binding:2,resource:{buffer:c,offset:o*Wi,size:Gi}}];return _?u.push({binding:3,resource:_[t][1].createView()}):a&&u.push({binding:3,resource:this._sampler}),r.createBindGroup({label:`${this.label}-chain-bg-${t}`,layout:i.getBindGroupLayout(0),entries:u})},b=l.map((e,t)=>y(t,t)),x=d.map((e,t)=>y(0,l.length+t));return await this._submitChainAndRead(i,l,u,d,b,x,p,f,m,t,s,o&&v?{pipeline:o,bindGroups:v}:null)}finally{f?this._chainBusy=!1:p?.destroy();for(let e of m)e.destroy();if(h?.destroy(),g)for(let e of g)for(let t of e)t.destroy()}}_chainGeometry(e){let t=0,n=e.map(({width:e,height:n})=>{let r=e+3&-4,i=n+3&-4,a=r>>2,o=i>>2,s=a*o*this.bytesPerBlock,c=t;return t=Math.ceil((t+s)/Wi)*Wi,{width:e,height:n,paddedWidth:r,paddedHeight:i,blocksX:a,blocksY:o,byteLen:s,dstOffset:c}}),r=n[n.length-1],i=n[0];return{geoms:n,byteSpan:r.dstOffset+r.byteLen,bands:Xi(i.blocksY,i.byteLen,this.workgroupSize[1])}}_createChainParams(e,t){let n=e.length+t.length,r=this.device.createBuffer({label:`${this.label}-chain-params`,size:n*Wi,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),i=new Uint32Array(n*Wi/4);e.forEach((e,t)=>i.set([e.blocksX,e.blocksY,e.width,e.height,0],t*Wi/4));let a=e[0];return t.forEach((t,n)=>i.set([a.blocksX,a.blocksY,a.width,a.height,t.y0],(e.length+n)*Wi/4)),this.device.queue.writeBuffer(r,0,i),r}async _submitChainAndRead(e,t,n,r,i,a,o,s,c,l,u,d=null){let f=this.device,p=l?this._createTiming():null,[m,h]=this.workgroupSize,g=t[0],_=g.blocksX*this.bytesPerBlock,v=r.map((e,t)=>{let i=g.dstOffset+e.y0*_;return{start:i,len:(t===r.length-1?n:i+e.rows*_)-i}}),y=v.map(({len:e},t)=>{let n=s?this._chainStagings[t]:void 0;return(!n||n.size<e)&&(n=f.createBuffer({label:`${this.label}-chain-staging-${t}`,size:e,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),s?(this._chainStagings[t]?.destroy(),this._chainStagings[t]=n):c.push(n)),n}),b=[];for(let n=0;n<r.length;n++){let s=n===0,c=n===r.length-1,l=f.createCommandEncoder({label:`${this.label}-encode-chain-${n}`});if(s&&d){let e=l.beginComputePass(p?{timestampWrites:{querySet:p.querySet,beginningOfPassWriteIndex:0}}:void 0);e.setPipeline(d.pipeline);for(let n=0;n<t.length;n++){let r=t[n];e.setBindGroup(0,d.bindGroups[n]);let[i,a]=this.prepDispatch(r.blocksX,r.blocksY);e.dispatchWorkgroups(Math.ceil(i/m),Math.ceil(a/h),1)}e.end()}let u=p&&(s||c)?{querySet:p.querySet,...s&&!d?{beginningOfPassWriteIndex:0}:{},...c?{endOfPassWriteIndex:1}:{}}:void 0,_=l.beginComputePass(u?{timestampWrites:u}:void 0);if(_.setPipeline(e),_.setBindGroup(0,a[n]),_.dispatchWorkgroups(Math.ceil(g.blocksX/m),Math.ceil(r[n].rows/h),1),c)for(let e=1;e<t.length;e++){let n=t[e];_.setBindGroup(0,i[e]),_.dispatchWorkgroups(Math.ceil(n.blocksX/m),Math.ceil(n.blocksY/h),1)}_.end(),l.copyBufferToBuffer(o,v[n].start,y[n],0,v[n].len),p&&c&&(l.resolveQuerySet(p.querySet,0,2,p.resolve,0),l.copyBufferToBuffer(p.resolve,0,p.staging,0,16)),f.queue.submit([l.finish()]),b.push(y[n].mapAsync(GPUMapMode.READ,0,v[n].len))}let x=t.map(e=>({width:e.width,height:e.height,paddedWidth:e.paddedWidth,paddedHeight:e.paddedHeight,data:Zi(e.byteLen)}));for(let e=0;e<r.length;e++){let{start:n,len:i}=v[e];await b[e];let a=y[e].getMappedRange(0,i);if(e<r.length-1)x[0].data.set(new Uint8Array(a),n-g.dstOffset);else{let e=g.dstOffset+g.byteLen-n;x[0].data.set(new Uint8Array(a,0,e),n-g.dstOffset);for(let e=1;e<t.length;e++){let r=t[e];x[e].data.set(new Uint8Array(a,r.dstOffset-n,r.byteLen))}}y[e].unmap()}return{levels:x,encodeMs:performance.now()-u,gpuMs:p?await this._readTimingMs(p):void 0}}_createTiming(){let e=this.device;return e.features.has(`timestamp-query`)?{querySet:e.createQuerySet({type:`timestamp`,count:2}),resolve:e.createBuffer({label:`${this.label}-ts-resolve`,size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),staging:e.createBuffer({label:`${this.label}-ts-staging`,size:16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ})}:null}async _readTimingMs(e){await e.staging.mapAsync(GPUMapMode.READ);let[t,n]=new BigUint64Array(e.staging.getMappedRange().slice(0));if(e.staging.unmap(),e.staging.destroy(),e.resolve.destroy(),e.querySet.destroy(),n!==void 0&&t!==void 0&&n>t)return Number(n-t)/1e6}},$i=`// BC1 (DXT1) compute shader encoder.
//
// Each invocation encodes one 4x4 pixel block into an 8-byte BC1 block
// written as 2 x u32 into the destination storage buffer. This is the f32
// fallback; bc1_fast_f16.wgsl is the same algorithm and is preferred when
// the device reports shader-f16.
//
// BC1 block layout (little-endian):
//   u32[0]: color0 (low 16) | color1 (high 16)   both in RGB565
//   u32[1]: 16 x 2-bit indices, pixel 0 = bits 0..1, pixel 15 = bits 30..31
//
// We always force the 4-color mode (color0 > color1, numeric 16-bit):
//   idx 0 -> color0
//   idx 1 -> color1
//   idx 2 -> (2*color0 +   color1) / 3
//   idx 3 -> (  color0 + 2*color1) / 3
//
// ALGORITHM (same as bc1_fast_f16.wgsl, which documents the measurements):
// near-flat blocks take a solid colour — per channel the endpoint pair whose
// ⅔/⅓ interpolant lands nearest the block mean; other blocks get a
// principal-axis endpoint seed (covariance power-iteration; inset bbox on
// degenerate blocks), inset by ~half a 565 cell along the axis. A
// projection pass then assigns every pixel the rounded projection onto the
// decoded-endpoint line (the 4 palette entries are colinear and evenly
// spaced, so that is the nearest entry) while accumulating the block error
// and projection moments, followed by up to TWO least-squares refit rounds
// solved from those moments (re-quantise, reproject, accept only on lower
// block error).

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x. WGSL's u32(float) is a
// SATURATING conversion (compares + selects around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;

fn to565(c: vec3<f32>) -> u32 {
  // Round-to-nearest quantization into 5-6-5, packed in float (exact) and
  // converted once.
  let q = clamp(floor(c * vec3<f32>(31.0, 63.0, 31.0) + 0.5), vec3<f32>(0.0), vec3<f32>(31.0, 63.0, 31.0));
  return bitcast<u32>(dot(q, vec3<f32>(2048.0, 32.0, 1.0)) + MAGIC) ^ MAGIC_BITS;
}

fn from565(c: u32) -> vec3<f32> {
  let r = (c >> 11u) & 31u;
  let g = (c >>  5u) & 63u;
  let b =  c         & 31u;
  // 5/6-bit -> 8-bit: (x*527+23)>>6 (6-bit: 259/33) — round-to-nearest
  // scaling, matching bc1_ref.ts and typical hardware decoders (white ->
  // 255). Integer u32 math is exact. NOTE: this is NOT plain bit-replication
  // ((x<<3)|(x>>2)) — they differ for some codes (e.g. 5-bit 3 -> 25 vs 24).
  // Selecting indices against this palette is what makes the encoder agree
  // with what the GPU will actually sample.
  let r8 = (r * 527u + 23u) >> 6u;
  let g8 = (g * 259u + 33u) >> 6u;
  let b8 = (b * 527u + 23u) >> 6u;
  return vec3<f32>(vec3<u32>(r8, g8, b8)) / 255.0;
}

// Force 4-colour mode: c0 > c1 strictly.
fn order565(a: u32, b: u32) -> vec2<u32> {
  var c0 = a; var c1 = b;
  if (c0 == c1) {
    if (c1 > 0u) { c1 = c1 - 1u; } else { c0 = c0 + 1u; }
  } else if (c0 < c1) {
    let t = c0; c0 = c1; c1 = t;
  }
  return vec2<u32>(c0, c1);
}

// One projection pass against the decoded endpoints of (c0,c1): levels
// L = 0..3 along p0→p1 (palette = p0, p0+⅓d, p0+⅔d, p1 — colinear, evenly
// spaced, so rounding the projection IS the nearest-entry search), the
// packed indices, the block's squared error, and the projection MOMENTS a
// refit needs: ΣL, ΣL², Σu, ΣL·u (u = v − p0). Level → BC1 index: 0→0
// (c0), 1→2 (⅔c0+⅓c1), 2→3, 3→1 (c1); as a packed LUT: (0x78 >> 2L) & 3.
struct Moments { sL: f32, sLL: f32, sU: vec3<f32>, sLu: vec3<f32>, indices: u32, err: f32 };
fn project(m: ptr<function, Moments>, v: vec3<f32>, p0: vec3<f32>, dir: vec3<f32>, inv: f32, k: u32) {
  let u = v - p0;
  let L = clamp(floor(dot(u, dir) * inv + 0.5), 0.0, 3.0);
  (*m).sL = (*m).sL + L;
  (*m).sLL = (*m).sLL + L * L;
  (*m).sU = (*m).sU + u;
  (*m).sLu = (*m).sLu + L * u;
  // 2L read out of the float by the MAGIC trick (no u32() conversion).
  (*m).indices = (*m).indices | (((0x78u >> (bitcast<u32>(L * 2.0 + MAGIC) & 7u)) & 3u) << (k * 2u));
  let e = u - L * (1.0 / 3.0) * dir;
  (*m).err = (*m).err + dot(e, e);
}
// Unrolled over constant texel indices (see bc1_fast_f16.wgsl).
fn moments(pix: ptr<function, array<vec3<f32>, 16>>, c0: u32, c1: u32) -> Moments {
  let p0 = from565(c0);
  let dir = from565(c1) - p0;
  let inv = 3.0 / dot(dir, dir);
  var out = Moments(0.0, 0.0, vec3<f32>(0.0), vec3<f32>(0.0), 0u, 0.0);
  project(&out, (*pix)[0], p0, dir, inv, 0u);
  project(&out, (*pix)[1], p0, dir, inv, 1u);
  project(&out, (*pix)[2], p0, dir, inv, 2u);
  project(&out, (*pix)[3], p0, dir, inv, 3u);
  project(&out, (*pix)[4], p0, dir, inv, 4u);
  project(&out, (*pix)[5], p0, dir, inv, 5u);
  project(&out, (*pix)[6], p0, dir, inv, 6u);
  project(&out, (*pix)[7], p0, dir, inv, 7u);
  project(&out, (*pix)[8], p0, dir, inv, 8u);
  project(&out, (*pix)[9], p0, dir, inv, 9u);
  project(&out, (*pix)[10], p0, dir, inv, 10u);
  project(&out, (*pix)[11], p0, dir, inv, 11u);
  project(&out, (*pix)[12], p0, dir, inv, 12u);
  project(&out, (*pix)[13], p0, dir, inv, 13u);
  project(&out, (*pix)[14], p0, dir, inv, 14u);
  project(&out, (*pix)[15], p0, dir, inv, 15u);
  return out;
}

// One least-squares refit from moments (b = L/3, a = 1 − b):
//   sBB = ΣL²/9   sAB = ΣL/3 − ΣL²/9   sAA = 16 − 2ΣL/3 + ΣL²/9
//   Σb·u = ΣL·u/3   Σa·u = Σu − Σb·u
// clamped to [lim_lo, lim_hi], re-quantised and ordered. Returns (c0, c1)
// unchanged when every pixel sits on ONE level (16·ΣL² == (ΣL)², singular).
fn solve(m: Moments, c0: u32, c1: u32, lim_lo: vec3<f32>, lim_hi: vec3<f32>) -> vec2<u32> {
  if (16.0 * m.sLL == m.sL * m.sL) { return vec2<u32>(c0, c1); }
  let sBB = m.sLL * (1.0 / 9.0);
  let sAB = m.sL * (1.0 / 3.0) - sBB;
  let sAA = 16.0 - m.sL * (2.0 / 3.0) + sBB;
  let det = sAA * sBB - sAB * sAB;
  let p0 = from565(c0);
  let sBu = m.sLu * (1.0 / 3.0);
  let sAu = m.sU - sBu;
  let e0 = clamp(p0 + (sBB * sAu - sAB * sBu) / det, lim_lo, lim_hi);
  let e1 = clamp(p0 + (sAA * sBu - sAB * sAu) / det, lim_lo, lim_hi);
  return order565(to565(e0), to565(e1));
}

// Solid-colour channel code: the pair (a, b) of \`bits\`-bit codes whose ⅔/⅓
// interpolant (2·dec(a) + dec(b))/3 — palette index 2 — lands nearest v
// (8-bit units). See bc1_fast_f16.wgsl.
fn solid_pair(v: f32, bits: u32) -> vec2<u32> {
  let maxc = (1u << bits) - 1u;
  let q = min(u32(v * f32(maxc) / 255.0), maxc - 1u);
  var x: f32; var y: f32;
  if (bits == 5u) {
    x = f32((q * 527u + 23u) >> 6u);
    y = f32(((q + 1u) * 527u + 23u) >> 6u);
  } else {
    x = f32((q * 259u + 33u) >> 6u);
    y = f32(((q + 1u) * 259u + 33u) >> 6u);
  }
  var best = vec2<u32>(q, q);
  var be = abs(x - v);
  let c1 = (2.0 * x + y) / 3.0;
  if (abs(c1 - v) < be) { be = abs(c1 - v); best = vec2<u32>(q, q + 1u); }
  let c2 = (x + 2.0 * y) / 3.0;
  if (abs(c2 - v) < be) { be = abs(c2 - v); best = vec2<u32>(q + 1u, q); }
  if (abs(y - v) < be) { best = vec2<u32>(q + 1u, q + 1u); }
  return best;
}

// Principal colour axis via covariance power-iteration, seeded with the bbox
// diagonal. Returns a unit axis, or vec3(0) for a degenerate (constant)
// block. The bbox diagonal alone is sign-blind and points across
// anti-correlated data (normal maps, hue edges) instead of along it.
fn principal_axis(
  pixels: ptr<function, array<vec3<f32>, 16>>,
  mean: vec3<f32>,
  seed: vec3<f32>,
) -> vec3<f32> {
  // Symmetric 3x3 covariance, stored as its three rows.
  var c0v = vec3<f32>(0.0);
  var c1v = vec3<f32>(0.0);
  var c2v = vec3<f32>(0.0);
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let d = (*pixels)[k] - mean;
    c0v = c0v + d.x * d;
    c1v = c1v + d.y * d;
    c2v = c2v + d.z * d;
  }
  var v = seed;
  var len = length(v);
  if (len < 1e-9) { return vec3<f32>(0.0); }
  v = v / len;
  for (var iter: u32 = 0u; iter < 8u; iter = iter + 1u) {
    let nv = vec3<f32>(dot(c0v, v), dot(c1v, v), dot(c2v, v));
    len = length(nv);
    if (len < 1e-12) { return vec3<f32>(0.0); }
    v = nv / len;
  }
  return v;
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }

  let bx = gid.x;
  let by = gid.y;
  let block_index = by * params.blocks_x + bx;

  let base = vec2<i32>(i32(bx) * 4, i32(by) * 4);
  let max_xy = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);

  var pixels: array<vec3<f32>, 16>;
  var bb_min = vec3<f32>(1.0, 1.0, 1.0);
  var bb_max = vec3<f32>(0.0, 0.0, 0.0);
  var mean = vec3<f32>(0.0);
  var gd = 0.0;

  for (var i: u32 = 0u; i < 16u; i = i + 1u) {
    let lx = i32(i & 3u);
    let ly = i32(i >> 2u);
    // Clamp to edge for non-multiple-of-4 textures.
    let p  = min(base + vec2<i32>(lx, ly), max_xy);
    let c  = textureLoad(src_tex, p, 0).rgb;
    pixels[i] = c;
    bb_min = min(bb_min, c);
    bb_max = max(bb_max, c);
    mean = mean + c;
    gd = max(gd, max(abs(c.x - c.y), abs(c.x - c.z)));
  }
  mean = mean * (1.0 / 16.0);
  // Exactly-gray blocks free the refit from the bbox clamp (no hue to
  // protect; smooth gradients want endpoints outside the data range) —
  // see bc1_fast_f16.wgsl.
  let gray = gd == 0.0;
  let lim_lo = select(bb_min, vec3<f32>(0.0), gray);
  let lim_hi = select(bb_max, vec3<f32>(1.0), gray);

  // Near-flat blocks (every channel within 3 levels): solid colour at the
  // block mean, per channel the endpoint pair whose ⅔/⅓ interpolant lands
  // nearest; they share the index pass below and skip the seed + refits.
  let span = bb_max - bb_min;
  let flat = max(max(span.x, span.y), span.z) <= 3.0 / 255.0;
  var c0: u32;
  var c1: u32;
  if (flat) {
    let m8 = mean * 255.0;
    let pr = solid_pair(m8.x, 5u);
    let pg = solid_pair(m8.y, 6u);
    let pb = solid_pair(m8.z, 5u);
    let s0 = (pr.x << 11u) | (pg.x << 5u) | pb.x;
    let s1 = (pr.y << 11u) | (pg.y << 5u) | pb.y;
    c0 = max(s0, s1);
    c1 = min(s0, s1);
  } else {
    // Seed endpoints from the block's principal colour axis at the exact
    // projection extents, inset by ~half a 565 cell along the axis
    // (stb_dxt heuristic). Degenerate blocks keep the inset-bbox seed.
    var seed_hi: vec3<f32>;
    var seed_lo: vec3<f32>;
    let axis = principal_axis(&pixels, mean, bb_max - bb_min);
    if (dot(axis, axis) > 0.0) {
      var t_min: f32 = 1e30;
      var t_max: f32 = -1e30;
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let t = dot(pixels[k] - mean, axis);
        t_min = min(t_min, t);
        t_max = max(t_max, t);
      }
      let pad = (t_max - t_min) / 16.0;
      seed_hi = clamp(mean + (t_max - pad) * axis, vec3<f32>(0.0), vec3<f32>(1.0));
      seed_lo = clamp(mean + (t_min + pad) * axis, vec3<f32>(0.0), vec3<f32>(1.0));
    } else {
      let inset = (bb_max - bb_min) / 16.0;
      seed_hi = clamp(bb_max - inset, vec3<f32>(0.0), vec3<f32>(1.0));
      seed_lo = clamp(bb_min + inset, vec3<f32>(0.0), vec3<f32>(1.0));
    }
    let seed = order565(to565(seed_hi), to565(seed_lo));
    c0 = seed.x;
    c1 = seed.y;
  }

  // Projection pass on the seed, then up to two least-squares refit rounds
  // (solve() off the previous pass's moments), each re-projected and
  // accepted only if the block error drops — the refit minimises a
  // continuous objective and can lose after 565 quantisation. Equal flat
  // codes encode the colour itself: index 0 (opaque in either mode).
  var indices = 0u;
  if (c0 != c1) {
    var cur = moments(&pixels, c0, c1);
    for (var it: u32 = 0u; it < select(2u, 0u, flat); it = it + 1u) {
      let cand = solve(cur, c0, c1, lim_lo, lim_hi);
      if (cand.x == c0 && cand.y == c1) { break; }
      let nxt = moments(&pixels, cand.x, cand.y);
      if (nxt.err >= cur.err) { break; }
      c0 = cand.x;
      c1 = cand.y;
      cur = nxt;
    }
    indices = cur.indices;
  }

  let out = block_index * 2u;
  dst[out]      = c0 | (c1 << 16u);
  dst[out + 1u] = indices;
}
`,ea=`// bc1 encoder — f16 variant (requires the shader-f16 feature).
//
// BC1 quantises endpoints to RGB565 anyway, so nothing here needs f32
// precision except the refit sums (see moments()). Same algorithm as the
// f32 fallback in bc1.wgsl:
//
//   1. NEAR-FLAT blocks (every channel within 3 levels) take a solid colour
//      at the block mean: per channel the endpoint pair whose ⅔/⅓
//      interpolant lands nearest (solid_pair — the stb_dxt single-colour
//      idea). Direct 565 quantisation is up to 4 levels off on R/B there,
//      and a line fit has nothing to fit. +0.05..3.9 dB on content with
//      flat regions (displacement/AO maps, UI, the normal card).
//   2. Otherwise a principal-axis endpoint seed (covariance power
//      iteration; inset bbox on degenerate blocks), inset by ~half a 565
//      cell (stb_dxt heuristic), quantised to 565 in 4-colour mode (c0 > c1).
//   3. Projection passes: every pixel's level is the rounded projection
//      onto the decoded-endpoint line (the 4 palette entries are colinear
//      and evenly spaced, so that IS the nearest entry), packed as indices
//      on the fly, with the block error and projection MOMENTS accumulated.
//   4. Up to TWO least-squares refit rounds solved from those moments
//      (solve()), each re-projected and accepted only if the block error
//      drops. The moments replace the full normal-equation sums a refit
//      used to accumulate per pixel (the refit rounds were ~60% of the
//      kernel): −10..15% GPU on non-flat content at equal quality.
//
// The host selects this module only when the device reports shader-f16,
// falling back to bc1.wgsl otherwise.
enable f16;
struct Params { blocks_x: u32, blocks_y: u32, width: u32, height: u32, y0: u32, };
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
alias h = f16;
alias h3 = vec3<f16>;
// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x. WGSL's u32(float) is a
// SATURATING conversion (compares + selects around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;

// Packed in float (r·2048 + g·32 + b, exact), then ONE conversion (−2% GPU
// over three u32() conversions).
fn to565(c: h3) -> u32 {
  let q = clamp(floor(c * h3(31.0, 63.0, 31.0) + h(0.5)), h3(0.0), h3(31.0, 63.0, 31.0));
  return bitcast<u32>(dot(vec3<f32>(q), vec3<f32>(2048.0, 32.0, 1.0)) + MAGIC) ^ MAGIC_BITS;
}

// Decode a 565 endpoint to [0,1]: (x*527+23)>>6 (6-bit: 259/33) —
// round-to-nearest scaling, matching bc1_ref.ts / bc1.wgsl and typical
// hardware decoders. Exact in u32 integer math (f16 could not evaluate the
// products exactly).
fn from565(c: u32) -> h3 {
  let r = (c >> 11u) & 31u;
  let g = (c >> 5u) & 63u;
  let b = c & 31u;
  let r8 = (r * 527u + 23u) >> 6u;
  let g8 = (g * 259u + 33u) >> 6u;
  let b8 = (b * 527u + 23u) >> 6u;
  return h3(vec3<f32>(vec3<u32>(r8, g8, b8))) * h(1.0 / 255.0);
}

// Force 4-colour mode: c0 > c1 strictly.
fn order565(a: u32, b: u32) -> vec2<u32> {
  var c0 = a; var c1 = b;
  if (c0 == c1) {
    if (c1 > 0u) { c1 = c1 - 1u; } else { c0 = c0 + 1u; }
  } else if (c0 < c1) {
    let t = c0; c0 = c1; c1 = t;
  }
  return vec2<u32>(c0, c1);
}

// Projection MOMENTS against the decoded endpoints of (c0, c1): levels
// L = 0..3 along p0→p1 (the rounded projection — the palette is colinear
// and evenly spaced, so that IS the nearest entry), their BC1 indices, and
// ΣL, ΣL² (exact small integers), Σu, ΣL·u (u = v − p0, f32: the f16 block
// mean is off by up to ~½ level — its running sum reaches ~8, where f16's
// ulp is a whole level — which skews the closed-form solve by several
// levels) — plus the block's exact squared error against this palette.
// Level → BC1 index: 0→0 (c0), 1→2, 2→3, 3→1 (c1); packed LUT
// (0x78 >> 2L) & 3, with 2L read out of the float by the MAGIC trick (a
// u32(L) conversion per texel cost ~5% GPU).
struct Moments { sL: f32, sLL: f32, sU: vec3<f32>, sLu: vec3<f32>, indices: u32, err: f32 };
struct MomAcc { sL: f16, sLL: f16, err: f16, sU: vec3<f32>, sLu: vec3<f32>, indices: u32 };
fn project(a: ptr<function, MomAcc>, v: h3, p0: h3, dir: h3, inv: f16, k: u32) {
  let u = v - p0;
  let L = clamp(floor(dot(u, dir) * inv + h(0.5)), h(0.0), h(3.0));
  (*a).sL = (*a).sL + L;
  (*a).sLL = (*a).sLL + L * L;
  let uf = vec3<f32>(u);
  (*a).sU = (*a).sU + uf;
  (*a).sLu = (*a).sLu + f32(L) * uf;
  (*a).indices = (*a).indices | (((0x78u >> (bitcast<u32>(f32(L) * 2.0 + MAGIC) & 7u)) & 3u) << (k * 2u));
  let e = u - L * h(1.0 / 3.0) * dir;
  (*a).err = (*a).err + dot(e, e);
}
// Unrolled over constant texel indices: a pix[k] loop kept the array in
// indexable memory (−3.5% GPU unrolled; the f16/f32 sums then reassociate
// differently, moving ~0.5% of blocks by ±0.001 dB).
fn moments(pix: ptr<function, array<h3, 16>>, c0: u32, c1: u32) -> Moments {
  let p0 = from565(c0);
  let dir = from565(c1) - p0;
  let inv = h(3.0) / dot(dir, dir);
  var a = MomAcc(h(0.0), h(0.0), h(0.0), vec3<f32>(0.0), vec3<f32>(0.0), 0u);
  project(&a, (*pix)[0], p0, dir, inv, 0u);
  project(&a, (*pix)[1], p0, dir, inv, 1u);
  project(&a, (*pix)[2], p0, dir, inv, 2u);
  project(&a, (*pix)[3], p0, dir, inv, 3u);
  project(&a, (*pix)[4], p0, dir, inv, 4u);
  project(&a, (*pix)[5], p0, dir, inv, 5u);
  project(&a, (*pix)[6], p0, dir, inv, 6u);
  project(&a, (*pix)[7], p0, dir, inv, 7u);
  project(&a, (*pix)[8], p0, dir, inv, 8u);
  project(&a, (*pix)[9], p0, dir, inv, 9u);
  project(&a, (*pix)[10], p0, dir, inv, 10u);
  project(&a, (*pix)[11], p0, dir, inv, 11u);
  project(&a, (*pix)[12], p0, dir, inv, 12u);
  project(&a, (*pix)[13], p0, dir, inv, 13u);
  project(&a, (*pix)[14], p0, dir, inv, 14u);
  project(&a, (*pix)[15], p0, dir, inv, 15u);
  var out: Moments;
  out.sU = a.sU;
  out.sLu = a.sLu;
  out.indices = a.indices;
  out.err = f32(a.err);
  out.sL = f32(a.sL);
  out.sLL = f32(a.sLL);
  return out;
}

// One least-squares refit from moments: every normal-equation sum is an
// O(1) function of them (b = L/3, a = 1 − b)
//   sBB = ΣL²/9   sAB = ΣL/3 − ΣL²/9   sAA = 16 − 2ΣL/3 + ΣL²/9
//   Σb·u = ΣL·u/3   Σa·u = Σu − Σb·u
// solved in f32 for endpoints relative to p0, clamped to [lim_lo, lim_hi]
// (the block bbox, except exactly-gray blocks — see the load pass: on
// multi-cluster blocks the unconstrained solve extrapolates outside the
// block's colours and the clamp would bend the hue), re-quantised and
// ordered for 4-colour mode. Returns (c0, c1) unchanged when every pixel
// sits on ONE level — then 16·ΣL² == (ΣL)² exactly and the system is
// singular.
fn solve(m: Moments, c0: u32, c1: u32, lim_lo: h3, lim_hi: h3) -> vec2<u32> {
  if (16.0 * m.sLL == m.sL * m.sL) { return vec2<u32>(c0, c1); }
  let sBB = m.sLL * (1.0 / 9.0);
  let sAB = m.sL * (1.0 / 3.0) - sBB;
  let sAA = 16.0 - m.sL * (2.0 / 3.0) + sBB;
  let det = sAA * sBB - sAB * sAB;
  let p0 = vec3<f32>(from565(c0));
  let sBu = m.sLu * (1.0 / 3.0);
  let sAu = m.sU - sBu;
  let e0 = clamp(p0 + (sBB * sAu - sAB * sBu) / det, vec3<f32>(lim_lo), vec3<f32>(lim_hi));
  let e1 = clamp(p0 + (sAA * sBu - sAB * sAu) / det, vec3<f32>(lim_lo), vec3<f32>(lim_hi));
  return order565(to565(h3(e0)), to565(h3(e1)));
}

// Solid-colour channel code: the pair (a, b) of \`bits\`-bit codes whose ⅔/⅓
// interpolant (2·dec(a) + dec(b))/3 — palette index 2 — lands nearest v
// (8-bit units). With a == b it's a plain endpoint; straddling pairs reach
// the ~2.7-level sub-steps between codes that direct quantisation (steps of
// ~8 levels at 5 bits) cannot.
fn solid_pair(v: f32, bits: u32) -> vec2<u32> {
  let maxc = (1u << bits) - 1u;
  let q = min(u32(v * f32(maxc) / 255.0), maxc - 1u);
  var x: f32; var y: f32;
  if (bits == 5u) {
    x = f32((q * 527u + 23u) >> 6u);
    y = f32(((q + 1u) * 527u + 23u) >> 6u);
  } else {
    x = f32((q * 259u + 33u) >> 6u);
    y = f32(((q + 1u) * 259u + 33u) >> 6u);
  }
  var best = vec2<u32>(q, q);
  var be = abs(x - v);
  let c1 = (2.0 * x + y) / 3.0;
  if (abs(c1 - v) < be) { be = abs(c1 - v); best = vec2<u32>(q, q + 1u); }
  let c2 = (x + 2.0 * y) / 3.0;
  if (abs(c2 - v) < be) { be = abs(c2 - v); best = vec2<u32>(q + 1u, q); }
  if (abs(y - v) < be) { best = vec2<u32>(q + 1u, q + 1u); }
  return best;
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) { return; }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);
  let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);

  var pix: array<h3, 16>;
  var mn = h3(1.0);
  var mxv = h3(0.0);
  var mean = h3(0.0);
  var gd = h(0.0);
  for (var i: u32 = 0u; i < 16u; i = i + 1u) {
    let p = min(base + vec2<i32>(i32(i & 3u), i32(i >> 2u)), mx);
    let px = h3(textureLoad(src_tex, p, 0).rgb);
    pix[i] = px; mn = min(mn, px); mxv = max(mxv, px);
    mean = mean + px;
    gd = max(gd, max(abs(px.x - px.y), abs(px.x - px.z)));
  }
  mean = mean * h(1.0 / 16.0);
  // Exactly-gray blocks free the refit from the bbox clamp below: a gray
  // block has no hue to bend (the clamp's whole purpose), and on smooth
  // gradients the LSQ optimum often lies OUTSIDE the data range — endpoints
  // spread wider than the block so the 1/3-2/3 interpolants land on the
  // values. Same rationale as the BC5 scalar channels (+0.32 dB there).
  let gray = gd == h(0.0);
  let lim_lo = select(mn, h3(0.0), gray);
  let lim_hi = select(mxv, h3(1.0), gray);

  // NEAR-FLAT blocks (every channel within 3 levels) take a solid colour
  // at the block mean: per channel the endpoint pair whose ⅔/⅓ interpolant
  // lands nearest (see solid_pair). A line fit has nothing to fit there,
  // and direct 565 quantisation is up to 4 levels off on R/B. They share
  // the index pass below (pixels ±1 level off the mean may sit closer to
  // an endpoint than to the interpolant) and skip the PCA seed and refits.
  let span = mxv - mn;
  let flat = max(max(span.x, span.y), span.z) <= h(3.0 / 255.0);
  var c0: u32;
  var c1: u32;
  if (flat) {
    let m8 = vec3<f32>(mean) * 255.0;
    let pr = solid_pair(m8.x, 5u);
    let pg = solid_pair(m8.y, 6u);
    let pb = solid_pair(m8.z, 5u);
    let s0 = (pr.x << 11u) | (pg.x << 5u) | pb.x;
    let s1 = (pr.y << 11u) | (pg.y << 5u) | pb.y;
    // c0 > c1 keeps 4-colour mode (index 2 = ⅔·c0 + ⅓·c1; swapped, the
    // same colour is index 3). Equal codes encode the colour itself.
    c0 = max(s0, s1);
    c1 = min(s0, s1);
  } else {
    // Seed endpoints from the block's principal colour axis (covariance
    // power-iteration, seeded with the bbox diagonal). The bbox diagonal is
    // sign-blind: on anti-correlated channels (normal maps, hue edges) it
    // points across the data instead of along it, the projection indices
    // come out garbage, and the LSQ refit — which fits endpoints GIVEN
    // those indices — can't recover. Deviations are pre-scaled ×16 so
    // covariance entries for shallow blocks stay in f16's normal range
    // (span ~1/255 → d² ≈ 1e-3) while full-range sums stay ≤4096; the
    // iteration renormalises by the max component (a plain length() of the
    // matvec output could overflow f16), so only the direction survives.
    var seed_hi: h3;
    var seed_lo: h3;
    var c0v = h3(0.0);
    var c1v = h3(0.0);
    var c2v = h3(0.0);
    for (var k: u32 = 0u; k < 16u; k = k + 1u) {
      let d = (pix[k] - mean) * h(16.0);
      c0v = c0v + d.x * d;
      c1v = c1v + d.y * d;
      c2v = c2v + d.z * d;
    }
    var axis = mxv - mn;
    var axis_ok = true;
    for (var it: u32 = 0u; it < 4u; it = it + 1u) {
      let nv = h3(dot(c0v, axis), dot(c1v, axis), dot(c2v, axis));
      let m = max(max(abs(nv.x), abs(nv.y)), abs(nv.z));
      if (m < h(1e-4)) { axis_ok = false; break; }
      axis = nv / m;
    }
    if (axis_ok) {
      axis = axis / length(axis);
      var t_min = h(4.0);
      var t_max = h(-4.0);
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let t = dot(pix[k] - mean, axis);
        t_min = min(t_min, t);
        t_max = max(t_max, t);
      }
      // Inset along the axis by ~half a 565 cell (stb_dxt heuristic,
      // matching the degenerate-case bbox inset below).
      let pad = (t_max - t_min) * h(1.0 / 16.0);
      seed_hi = clamp(mean + (t_max - pad) * axis, h3(0.0), h3(1.0));
      seed_lo = clamp(mean + (t_min + pad) * axis, h3(0.0), h3(1.0));
    } else {
      // Degenerate block: inset bbox seed.
      let inset = (mxv - mn) * h(1.0 / 16.0);
      seed_hi = clamp(mxv - inset, h3(0.0), h3(1.0));
      seed_lo = clamp(mn + inset, h3(0.0), h3(1.0));
    }
    let seed = order565(to565(seed_hi), to565(seed_lo));
    c0 = seed.x;
    c1 = seed.y;
  }

  // Projection pass on the seed, then up to two refit rounds (solve() off
  // the previous pass's moments), each re-projected and accepted only if
  // the block error drops — the refit minimises a continuous objective and
  // can lose after 565 quantisation. Flat blocks keep their solid pair
  // (equal codes: the colour itself, index 0 — opaque in either mode).
  var indices = 0u;
  if (c0 != c1) {
    var cur = moments(&pix, c0, c1);
    for (var it: u32 = 0u; it < select(2u, 0u, flat); it = it + 1u) {
      let cand = solve(cur, c0, c1, lim_lo, lim_hi);
      if (cand.x == c0 && cand.y == c1) { break; }
      let nxt = moments(&pix, cand.x, cand.y);
      if (nxt.err >= cur.err) { break; }
      c0 = cand.x;
      c1 = cand.y;
      cur = nxt;
    }
    indices = cur.indices;
  }

  let o = bi * 2u;
  dst[o] = c0 | (c1 << 16u);
  dst[o + 1u] = indices;
}
`,ta=class extends Qi{static requiredFeature=Bi.BC;static textureFormats=[Z.BC1,Z.BC1_SRGB];get label(){return`bc1`}get bytesPerBlock(){return 8}get supportsSrgb(){return!0}wgslSource(){return $i}wgslSourceFastF16(){return ea}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`bc1-rgba-unorm-srgb`:`bc1-rgba-unorm`}},na=`// BC4 (RGTC1) compute shader encoder.
//
// Each invocation encodes one 4x4 pixel block of the source's R channel into
// an 8-byte BC4 block written as 2 x u32 into the destination storage
// buffer. This is the f32 fallback; bc4_fast_f16.wgsl is the same algorithm
// and is preferred when the device reports shader-f16.
//
// BC4 block (8 bytes):
//   byte 0     : red0 (8-bit endpoint)
//   byte 1     : red1 (8-bit endpoint)
//   bytes 2..7 : 16 × 3-bit indices, LSB-first, pixel 0 at bit 0
//
// We always produce the 6-interpolation mode (red0 > red1). The algorithm is
// the single-channel half of bc5.wgsl — a BC4 block is byte-identical to the
// R half of the BC5 block for the same texels (see bc5_fast_f16.wgsl for the
// full notes):
//   • seed at the extremes (spans ≤ 7: a lossless 7-wide window); pass-1
//     levels come from that range inset by ~5.5/256 of the span and
//     accumulate MOMENTS (ΣL, ΣL², Σd, ΣL·d with d = v − r0);
//   • refit = the least-squares line through those levels straight off the
//     moments (den = 16ΣL² − (ΣL)² = 0 keeps the seed);
//   • pass 2 derives the levels once, against the refit endpoints, then an
//     offset round shifts both endpoints by the rounded mean residual;
//   • the 16 texel reads are 4 textureGather fetches through a clamp-to-edge
//     sampler, byte-identical to per-texel loads;
//   • 3-bit levels pack as Σ L·8^k in f32 (exact below 2^24), then one SWAR
//     level → BC4 index map (0→0, 7→1, L→L+1) per 24-bit word.
// Values are kept in the [0,255] f32 domain throughout.

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x. WGSL's u32(float) is a
// SATURATING conversion (compares + selects around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn fu(x: f32) -> u32 {
  return bitcast<u32>(x + MAGIC) ^ MAGIC_BITS;
}

// Edge blocks: one quad's R from four clamped texel loads, in gather order
// (x=(0,1) y=(1,1) z=(1,0) w=(0,0)).
fn load_quad(qo: vec2<i32>, mx: vec2<i32>) -> vec4<f32> {
  return vec4<f32>(
    textureLoad(src_tex, min(qo + vec2<i32>(0, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 0), mx), 0).r,
    textureLoad(src_tex, min(qo, mx), 0).r);
}

// 8 packed 3-bit levels → BC4 indices (0→0, 7→1, L→L+1 otherwise).
fn lvl_to_idx(x: u32) -> u32 {
  let y = ((x & 0x6DB6DBu) + 0x249249u) ^ (x & 0x924924u);
  return y ^ (~((y >> 1u) | (y >> 2u)) & 0x249249u);
}

// Per-quad pixel weights 8^k (gather order x,y,z,w = (0,1),(1,1),(1,0),(0,0)).
const W0 = vec4<f32>(4096.0, 32768.0, 8.0, 1.0);
const W1 = vec4<f32>(262144.0, 2097152.0, 512.0, 64.0);

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load 4×4 R as quad-major vec4s in gather order (w=(0,0) z=(1,0) x=(0,1)
  // y=(1,1) of quad q = (x ≥ 2) + 2·(y ≥ 2)). Interior blocks read via 4
  // gathers normalised by the PHYSICAL (padded) texture size; blocks
  // straddling the source edge of a non-multiple-of-4 image fall back to
  // per-texel loads clamped to the last real texel.
  var v: array<vec4<f32>, 4>;
  if (u32(base.x) + 4u <= params.width && u32(base.y) + 4u <= params.height) {
    let cc = (vec2<f32>(base) + 1.0) / vec2<f32>(textureDimensions(src_tex));
    v[0] = textureGather(0, src_tex, smp, cc) * 255.0;
    v[1] = textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)) * 255.0;
    v[2] = textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)) * 255.0;
    v[3] = textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)) * 255.0;
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    v[0] = load_quad(base + vec2<i32>(0, 0), mx) * 255.0;
    v[1] = load_quad(base + vec2<i32>(2, 0), mx) * 255.0;
    v[2] = load_quad(base + vec2<i32>(0, 2), mx) * 255.0;
    v[3] = load_quad(base + vec2<i32>(2, 2), mx) * 255.0;
  }
  let mn = min(min(v[0], v[1]), min(v[2], v[3]));
  let mxv = max(max(v[0], v[1]), max(v[2], v[3]));
  let vmin = min(min(mn.x, mn.y), min(mn.z, mn.w));
  let vmax = max(max(mxv.x, mxv.y), max(mxv.z, mxv.w));

  // Seed endpoints at the extremes (round-to-nearest, the same rule the CPU
  // reference uses); spans ≤ 7 (incl. flat blocks) seed a 7-wide window
  // instead — lossless, and the refit keeps it.
  let vhi = clamp(floor(vmax + 0.5), 0.0, 255.0);
  let vlo = clamp(floor(vmin + 0.5), 0.0, 255.0);
  let small = vhi - vlo <= 7.0;
  let r1f = select(vlo, min(vlo, 248.0), small);
  let r0f = select(vhi, r1f + 7.0, small);
  // Pass-1 levels come from the seed range INSET by ~5.5/256 of the span:
  // scale ×7.3125/7, offset ½ − 0.15625 (exact dyadic constants).
  let scale = 7.3125 / (r1f - r0f);

  // Pass 1 — MOMENTS only. t = d·scale ∈ [0,7.3125] (the seed covers the
  // data), L = floor(t + 11/32) ∈ [0,7], no clamp.
  var sL = 0.0; var sLL = 0.0; var sd = 0.0; var sLd = 0.0;
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let d = v[q] - r0f;
    let L = floor(d * scale + 0.34375);
    sL = sL + dot(L, vec4<f32>(1.0));
    sLL = sLL + dot(L, L);
    sd = sd + dot(d, vec4<f32>(1.0));
    sLd = sLd + dot(L, d);
  }

  // Refit: least-squares line v ≈ r0 + α + β·L through the pass-1 levels;
  // den = 0 ⟺ every pixel on one level — keep the seed then. Endpoints
  // clamp to [0,255], NOT the block's value range.
  let den = 16.0 * sLL - sL * sL;
  let beta = (16.0 * sLd - sL * sd) / den;
  let e0 = r0f + (sd - beta * sL) * (1.0 / 16.0);
  let q0f = floor(clamp(e0, 0.0, 255.0) + 0.5);
  let q1f = floor(clamp(e0 + 7.0 * beta, 0.0, 255.0) + 0.5);
  let acc = (den > 0.0) & (q0f > q1f);
  let n0f = select(r0f, q0f, acc);
  let n1f = select(r1f, q1f, acc);

  // Pass 2 — levels against the refit endpoints, packed as Σ L·8^k
  // (A = pixels 0..7, B = pixels 8..15), plus ΣL for the offset round.
  let sc2 = 7.0 / (n1f - n0f);
  var pk = vec2<f32>(0.0);
  var sL2 = 0.0;
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let L = clamp(floor((v[q] - n0f) * sc2 + 0.5), vec4<f32>(0.0), vec4<f32>(7.0));
    let w = select(W0, W1, (q & 1u) == 1u);
    let hi = q >= 2u;
    let p = dot(L, w);
    pk = pk + vec2<f32>(select(p, 0.0, hi), select(0.0, p, hi));
    sL2 = sL2 + dot(L, vec4<f32>(1.0));
  }

  // Offset round: shift both endpoints by the rounded mean residual of the
  // shipped levels (never worse on those indices, under any decoder).
  let res = sd + 16.0 * (r0f - n0f) - (n1f - n0f) * sL2 * (1.0 / 7.0);
  let sh = clamp(floor(res * (1.0 / 16.0) + 0.5), -n1f, 255.0 - n0f);
  let m0 = fu(n0f + sh);
  let m1 = fu(n1f + sh);
  let iA = lvl_to_idx(u32(pk.x));
  let iB = lvl_to_idx(u32(pk.y));

  // BC4 block = 2 endpoint bytes + 48 index bits = 2 u32s.
  let o = bi * 2u;
  dst[o] = m0 | (m1 << 8u) | (iA << 16u);
  dst[o + 1u] = (iA >> 16u) | (iB << 8u);
}
`,ra=`// bc4 "fast" encoder — f16 variant (requires the shader-f16 feature).
// One BC4 (RGTC1) block per 4×4 tile, from the source's R channel: the
// single-channel half of bc5_fast_f16.wgsl — same seed, same refit, same
// offset round, so a BC4 block is byte-identical to the R half of the BC5
// block for the same texels. See that file for the full notes and
// measurements; in short:
//
//   • The 8-entry palette in 6-interpolation mode is colinear and evenly
//     spaced from r0 to r1, so the nearest entry is the rounded projection
//     of v onto the r0→r1 axis.
//   • Math runs in the exact-integer [0,255] f16 domain.
//   • The 16 texel reads are 4 textureGather fetches for interior blocks;
//     blocks straddling the source edge of a non-multiple-of-4 image use
//     clamped per-texel loads (the upload pads the texture with zeros).
//   • SEED: endpoints at the extremes, pass-1 levels assigned against that
//     range inset by ~5.5/256 of the span (scale ×7.3125/7, offset 11/32).
//     Spans ≤ 7 (incl. flat blocks) seed a 7-wide window instead, whose
//     levels land on every integer the block holds: lossless.
//   • Pass 1 accumulates the moments ΣL, ΣL², Σd, ΣL·d (d = v − r0); the
//     refit is the least-squares line through those levels, accepted
//     whenever it stays in 6-interpolation mode.
//   • Pass 2 derives the shipped levels against the refit endpoints, then
//     an offset round shifts both endpoints by the rounded mean residual.
//   • 3-bit indices are packed as float (Σ L·8^k, exact below 2^24) and
//     mapped level → BC4 index with SWAR bit tricks.
//
// The host selects this module only when the device reports shader-f16,
// falling back to bc4.wgsl otherwise.
enable f16;
alias h = f16;
alias h4 = vec4<f16>;
struct Params { blocks_x: u32, blocks_y: u32, width: u32, height: u32, y0: u32, };
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x. WGSL's u32(float) is a
// SATURATING conversion (compares + selects around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn fu(x: f32) -> u32 {
  return bitcast<u32>(x + MAGIC) ^ MAGIC_BITS;
}

// Edge blocks: one quad's R from four clamped texel loads, in gather order
// (x=(0,1) y=(1,1) z=(1,0) w=(0,0)).
fn load_quad(qo: vec2<i32>, mx: vec2<i32>) -> vec4<f32> {
  return vec4<f32>(
    textureLoad(src_tex, min(qo + vec2<i32>(0, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 0), mx), 0).r,
    textureLoad(src_tex, min(qo, mx), 0).r);
}

// 8 packed 3-bit levels → BC4 indices (0→0, 7→1, L→L+1 otherwise).
fn lvl_to_idx(x: u32) -> u32 {
  let y = ((x & 0x6DB6DBu) + 0x249249u) ^ (x & 0x924924u);
  return y ^ (~((y >> 1u) | (y >> 2u)) & 0x249249u);
}

// Per-quad pixel weights 8^k (gather order x,y,z,w = (0,1),(1,1),(1,0),(0,0)).
const W0 = vec4<f32>(4096.0, 32768.0, 8.0, 1.0);
const W1 = vec4<f32>(262144.0, 2097152.0, 512.0, 64.0);

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) { return; }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load 4×4 R as quad-major vec4s in gather order: component w=(0,0)
  // z=(1,0) x=(0,1) y=(1,1) of quad q = (x ≥ 2) + 2·(y ≥ 2). ×255 then f16
  // lands every value on an exact integer.
  var v: array<h4, 4>;
  if (u32(base.x) + 4u <= params.width && u32(base.y) + 4u <= params.height) {
    let cc = (vec2<f32>(base) + 1.0) / vec2<f32>(textureDimensions(src_tex));
    v[0] = h4(textureGather(0, src_tex, smp, cc) * 255.0);
    v[1] = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)) * 255.0);
    v[2] = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)) * 255.0);
    v[3] = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)) * 255.0);
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    v[0] = h4(load_quad(base + vec2<i32>(0, 0), mx) * 255.0);
    v[1] = h4(load_quad(base + vec2<i32>(2, 0), mx) * 255.0);
    v[2] = h4(load_quad(base + vec2<i32>(0, 2), mx) * 255.0);
    v[3] = h4(load_quad(base + vec2<i32>(2, 2), mx) * 255.0);
  }
  let mn = min(min(v[0], v[1]), min(v[2], v[3]));
  let mxv = max(max(v[0], v[1]), max(v[2], v[3]));
  let vmin = min(min(mn.x, mn.y), min(mn.z, mn.w));
  let vmax = max(max(mxv.x, mxv.y), max(mxv.z, mxv.w));

  // Seed endpoints at the exact extremes; spans ≤ 7 (incl. flat blocks)
  // seed a 7-wide window instead — lossless, and the refit keeps it.
  let small = vmax - vmin <= h(7.0);
  let r1 = fu(f32(select(vmin, min(vmin, h(248.0)), small)));
  let r0 = select(fu(f32(vmax)), r1 + 7u, small);

  let r0h = h(f32(r0));
  let dirf = f32(r1) - f32(r0);
  // Pass-1 levels come from the seed range INSET by ~5.5/256 of the span.
  let scale = h(7.3125 / dirf);

  // Pass 1 — t = d·scale ∈ [0,7.3125] by construction (seed covers the
  // data), so L = floor(t + 11/32) ∈ [0,7] needs no clamp.
  var sL = h(0.0); var sLL = h(0.0); var sd = 0.0; var sLd = 0.0;
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let d = v[q] - r0h;
    let L = floor(d * scale + h(0.34375));
    sL = sL + dot(L, h4(1.0)); sLL = sLL + dot(L, L);
    sd = sd + f32(dot(d, h4(1.0)));
    sLd = sLd + dot(vec4<f32>(L), vec4<f32>(d));
  }

  // Refit in f32: least-squares line v ≈ r0 + α + β·L through the pass-1
  // levels. den = 0 ⟺ every pixel on one level — keep the seed then.
  let sLf = f32(sL);
  let den = 16.0 * f32(sLL) - sLf * sLf;
  let beta = (16.0 * sLd - sLf * sd) / den;
  let e0 = f32(r0) + (sd - beta * sLf) * (1.0 / 16.0);
  let q0f = floor(clamp(e0, 0.0, 255.0) + 0.5);
  let q1f = floor(clamp(e0 + 7.0 * beta, 0.0, 255.0) + 0.5);
  let acc = (den > 0.0) & (q0f > q1f);
  let n0 = select(r0, fu(q0f), acc);
  let n1 = select(r1, fu(q1f), acc);

  // Pass 2 — levels against the FINAL endpoints, accumulated as 3-bit
  // fields in f32 (Σ L·8^k ≤ 2^24 − 1, exact): A = pixels 0..7, B = 8..15.
  let n0h = h(f32(n0));
  let sc2 = h(7.0 / (f32(n1) - f32(n0)));
  var pk = vec2<f32>(0.0);
  var sLq = h(0.0);
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let L = clamp(floor((v[q] - n0h) * sc2 + h(0.5)), h4(0.0), h4(7.0));
    let w = select(W0, W1, (q & 1u) == 1u);
    let hi = q >= 2u;
    let p = dot(vec4<f32>(L), w);
    pk = pk + vec2<f32>(select(p, 0.0, hi), select(0.0, p, hi));
    sLq = sLq + dot(L, h4(1.0));
  }
  // Offset round: shift both endpoints by the rounded mean residual.
  let n0f = f32(n0);
  let res = sd + 16.0 * (f32(r0) - n0f) - (f32(n1) - n0f) * f32(sLq) * (1.0 / 7.0);
  let sh = clamp(floor(res * (1.0 / 16.0) + 0.5), -f32(n1), 255.0 - n0f);
  let m0 = fu(n0f + sh);
  let m1 = fu(f32(n1) + sh);
  let iA = lvl_to_idx(u32(pk.x));
  let iB = lvl_to_idx(u32(pk.y));

  // BC4 block = 2 endpoint bytes + 48 index bits = 2 u32s.
  let o = bi * 2u;
  dst[o] = m0 | (m1 << 8u) | (iA << 16u);
  dst[o + 1u] = (iA >> 16u) | (iB << 8u);
}
`,ia=class extends Qi{static requiredFeature=Bi.BC;static textureFormats=[Z.BC4];get label(){return`bc4`}get bytesPerBlock(){return 8}get supportsSrgb(){return!1}get srcTextureFormat(){return`r8unorm`}wgslSource(){return na}wgslSourceFastF16(){return ra}gpuTextureFormat(){return`bc4-r-unorm`}},aa=`// BC5 (RGTC2) compute shader encoder.
//
// Each invocation encodes one 4x4 pixel block into a 16-byte BC5 block
// written as 4 x u32 into the destination storage buffer. This is the f32
// fallback; bc5_fast_f16.wgsl is the same algorithm and is preferred when
// the device reports shader-f16.
//
// BC5 = two BC4 blocks concatenated:
//   block bytes  0..7  : BC4 of R channel (normal.x for tangent-space normals)
//   block bytes  8..15 : BC4 of G channel (normal.y)
//
// Each BC4 half-block (8 bytes):
//   byte 0     : red0 (8-bit endpoint)
//   byte 1     : red1 (8-bit endpoint)
//   bytes 2..7 : 16 × 3-bit indices, LSB-first, pixel 0 at bit 0
//
// We always produce the 6-interpolation mode (red0 > red1). See \`bc4_ref.ts\`
// for the reference this encoder is validated against.
//
// Same algorithm as bc5_fast_f16.wgsl (see that file for the full notes):
//   • both channels processed in the same fused passes, texels held as
//     quad-major vec4s per channel (the gather layout);
//   • seed at the per-channel extremes (spans ≤ 7: a lossless 7-wide
//     window); pass-1 levels come from that range inset by ~5.5/256 of the
//     span and accumulate MOMENTS (ΣL, ΣL², Σd, ΣL·d with d = v − r0) — the
//     seed covers the data, so pass 1 needs no clamp;
//   • refit = the least-squares line through those levels straight off the
//     moments (den = 16ΣL² − (ΣL)² = 0 keeps the seed), both channels as
//     branch-free vec2 lanes;
//   • pass 2 derives the levels ONCE, against the refit endpoints — full
//     reprojection quality — then an offset round shifts both endpoints by
//     the rounded mean residual of those levels (never worse on them);
//   • the 16 texel reads are 8 textureGather fetches (4 quads × R,G)
//     through a clamp-to-edge sampler, byte-identical to per-texel loads;
//   • 3-bit levels pack as Σ L·8^k in f32 (exact below 2^24), then one
//     SWAR level → BC4 index map (0→0, 7→1, L→L+1) per 24-bit word.
// Values are kept in the [0,255] f32 domain throughout.

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x. WGSL's u32(float) is a
// SATURATING conversion (compares + selects around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn fu2(x: vec2<f32>) -> vec2<u32> {
  return bitcast<vec2<u32>>(x + MAGIC) ^ vec2<u32>(MAGIC_BITS);
}

// Edge blocks: one quad's R and G from four clamped texel loads, in gather
// order (x=(0,1) y=(1,1) z=(1,0) w=(0,0)).
struct QuadRG {
  r: vec4<f32>,
  g: vec4<f32>,
};
fn load_quad(qo: vec2<i32>, mx: vec2<i32>) -> QuadRG {
  let cx = textureLoad(src_tex, min(qo + vec2<i32>(0, 1), mx), 0);
  let cy = textureLoad(src_tex, min(qo + vec2<i32>(1, 1), mx), 0);
  let cz = textureLoad(src_tex, min(qo + vec2<i32>(1, 0), mx), 0);
  let cw = textureLoad(src_tex, min(qo, mx), 0);
  return QuadRG(vec4<f32>(cx.r, cy.r, cz.r, cw.r), vec4<f32>(cx.g, cy.g, cz.g, cw.g));
}

// 8 packed 3-bit levels → BC4 indices (0→0, 7→1, L→L+1 otherwise).
fn lvl_to_idx(x: u32) -> u32 {
  let y = ((x & 0x6DB6DBu) + 0x249249u) ^ (x & 0x924924u);
  return y ^ (~((y >> 1u) | (y >> 2u)) & 0x249249u);
}

// Per-quad pixel weights 8^k (gather order x,y,z,w = (0,1),(1,1),(1,0),(0,0)).
const W0 = vec4<f32>(4096.0, 32768.0, 8.0, 1.0);
const W1 = vec4<f32>(262144.0, 2097152.0, 512.0, 64.0);

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load 4×4 R and G as quad-major vec4s in gather order (w=(0,0) z=(1,0)
  // x=(0,1) y=(1,1) of quad q = (x ≥ 2) + 2·(y ≥ 2)). Interior blocks read
  // via 8 gathers normalised by the PHYSICAL (padded) texture size; blocks
  // straddling the source edge of a non-multiple-of-4 image fall back to
  // per-texel loads clamped to the last real texel (the padding strip is
  // zero-initialised — see bc5_fast_f16.wgsl).
  var vr: array<vec4<f32>, 4>;
  var vg: array<vec4<f32>, 4>;
  if (u32(base.x) + 4u <= params.width && u32(base.y) + 4u <= params.height) {
    // Unrolled: runtime-indexed vr[q]/vg[q] writes cost ~1% GPU.
    let cc = (vec2<f32>(base) + 1.0) / vec2<f32>(textureDimensions(src_tex));
    vr[0] = textureGather(0, src_tex, smp, cc) * 255.0;
    vg[0] = textureGather(1, src_tex, smp, cc) * 255.0;
    vr[1] = textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)) * 255.0;
    vg[1] = textureGather(1, src_tex, smp, cc, vec2<i32>(2, 0)) * 255.0;
    vr[2] = textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)) * 255.0;
    vg[2] = textureGather(1, src_tex, smp, cc, vec2<i32>(0, 2)) * 255.0;
    vr[3] = textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)) * 255.0;
    vg[3] = textureGather(1, src_tex, smp, cc, vec2<i32>(2, 2)) * 255.0;
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    let l0 = load_quad(base + vec2<i32>(0, 0), mx);
    let l1 = load_quad(base + vec2<i32>(2, 0), mx);
    let l2 = load_quad(base + vec2<i32>(0, 2), mx);
    let l3 = load_quad(base + vec2<i32>(2, 2), mx);
    vr[0] = l0.r * 255.0;
    vg[0] = l0.g * 255.0;
    vr[1] = l1.r * 255.0;
    vg[1] = l1.g * 255.0;
    vr[2] = l2.r * 255.0;
    vg[2] = l2.g * 255.0;
    vr[3] = l3.r * 255.0;
    vg[3] = l3.g * 255.0;
  }
  let mnr = min(min(vr[0], vr[1]), min(vr[2], vr[3]));
  let mxr = max(max(vr[0], vr[1]), max(vr[2], vr[3]));
  let mng = min(min(vg[0], vg[1]), min(vg[2], vg[3]));
  let mxg = max(max(vg[0], vg[1]), max(vg[2], vg[3]));
  let vmin = vec2<f32>(min(min(mnr.x, mnr.y), min(mnr.z, mnr.w)), min(min(mng.x, mng.y), min(mng.z, mng.w)));
  let vmax = vec2<f32>(max(max(mxr.x, mxr.y), max(mxr.z, mxr.w)), max(max(mxg.x, mxg.y), max(mxg.z, mxg.w)));

  // Seed endpoints at the per-channel extremes (round-to-nearest, the same
  // rule the CPU reference uses); spans ≤ 7 (incl. flat blocks) seed a
  // 7-wide window instead, whose levels land on every integer the block
  // holds — lossless, and the refit keeps it.
  let vhi = clamp(floor(vmax + 0.5), vec2<f32>(0.0), vec2<f32>(255.0));
  let vlo = clamp(floor(vmin + 0.5), vec2<f32>(0.0), vec2<f32>(255.0));
  let small = vhi - vlo <= vec2<f32>(7.0);
  let r1f = select(vlo, min(vlo, vec2<f32>(248.0)), small);
  let r0f = select(vhi, r1f + 7.0, small);
  // Pass-1 levels come from the seed range INSET by ~5.5/256 of the span
  // on both ends: scale ×7.3125/7, offset ½ − 0.15625 (exact dyadic
  // constants, so the WebGL port folds them identically).
  let scale = vec2<f32>(7.3125) / (r1f - r0f);

  // Pass 1, both channels — MOMENTS only. t = d·scale ∈ [0,7.3125] (the seed
  // covers the data), L = floor(t + 11/32) ∈ [0,7], no clamp.
  var sL = vec2<f32>(0.0); var sLL = vec2<f32>(0.0);
  var sd = vec2<f32>(0.0); var sLd = vec2<f32>(0.0);
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let dr = vr[q] - r0f.x;
    let dg = vg[q] - r0f.y;
    let Lr = floor(dr * scale.x + 0.34375);
    let Lg = floor(dg * scale.y + 0.34375);
    sL = sL + vec2<f32>(dot(Lr, vec4<f32>(1.0)), dot(Lg, vec4<f32>(1.0)));
    sLL = sLL + vec2<f32>(dot(Lr, Lr), dot(Lg, Lg));
    sd = sd + vec2<f32>(dot(dr, vec4<f32>(1.0)), dot(dg, vec4<f32>(1.0)));
    sLd = sLd + vec2<f32>(dot(Lr, dr), dot(Lg, dg));
  }

  // Refit: least-squares line v ≈ r0 + α + β·L through the pass-1 levels,
  // straight off the moments; den = 0 ⟺ every pixel on one level — keep
  // the seed then. Endpoints clamp to [0,255], NOT the block's value
  // range: for a scalar channel, endpoints beyond the data range are often
  // genuinely optimal and there is no colour axis to bend.
  let den = 16.0 * sLL - sL * sL;
  let beta = (16.0 * sLd - sL * sd) / den;
  let e0 = r0f + (sd - beta * sL) * (1.0 / 16.0);
  let q0f = floor(clamp(e0, vec2<f32>(0.0), vec2<f32>(255.0)) + 0.5);
  let q1f = floor(clamp(e0 + 7.0 * beta, vec2<f32>(0.0), vec2<f32>(255.0)) + 0.5);
  let acc = (den > vec2<f32>(0.0)) & (q0f > q1f);
  let n0f = select(r0f, q0f, acc);
  let n1f = select(r1f, q1f, acc);

  // Pass 2, both channels — levels against the refit endpoints, packed as
  // Σ L·8^k (A = pixels 0..7, B = pixels 8..15), plus ΣL for the offset
  // round.
  let sc2 = vec2<f32>(7.0) / (n1f - n0f);
  var pk = vec4<f32>(0.0); // (Ax, Bx, Ay, By)
  var sL2 = vec2<f32>(0.0);
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let Lr = clamp(floor((vr[q] - n0f.x) * sc2.x + 0.5), vec4<f32>(0.0), vec4<f32>(7.0));
    let Lg = clamp(floor((vg[q] - n0f.y) * sc2.y + 0.5), vec4<f32>(0.0), vec4<f32>(7.0));
    let w = select(W0, W1, (q & 1u) == 1u);
    let hi = q >= 2u;
    let pr = dot(Lr, w);
    let pg = dot(Lg, w);
    pk = pk + vec4<f32>(select(pr, 0.0, hi), select(0.0, pr, hi), select(pg, 0.0, hi), select(0.0, pg, hi));
    sL2 = sL2 + vec2<f32>(dot(Lr, vec4<f32>(1.0)), dot(Lg, vec4<f32>(1.0)));
  }

  // Offset round: shift both endpoints by the rounded mean residual of the
  // shipped levels (a whole-level shift moves every palette entry equally,
  // so the error on these indices can only drop, under any decoder).
  let res = sd + 16.0 * (r0f - n0f) - (n1f - n0f) * sL2 * (1.0 / 7.0);
  let sh = clamp(floor(res * (1.0 / 16.0) + 0.5), -n1f, vec2<f32>(255.0) - n0f);
  let m0 = fu2(n0f + sh);
  let m1 = fu2(n1f + sh);
  let iAx = lvl_to_idx(u32(pk.x));
  let iBx = lvl_to_idx(u32(pk.y));
  let iAy = lvl_to_idx(u32(pk.z));
  let iBy = lvl_to_idx(u32(pk.w));

  // BC5 block = R half (bytes 0..7) || G half (bytes 8..15) = 4 u32s.
  let o = bi * 4u;
  dst[o] = m0.x | (m1.x << 8u) | (iAx << 16u);
  dst[o + 1u] = (iAx >> 16u) | (iBx << 8u);
  dst[o + 2u] = m0.y | (m1.y << 8u) | (iAy << 16u);
  dst[o + 3u] = (iAy >> 16u) | (iBy << 8u);
}
`,oa=`// bc5 "fast" encoder — f16 variant (requires the shader-f16 feature).
// Two BC4 halves (R and G) — same output family as bc5.wgsl, tuned for
// throughput:
//
//   • The 8-entry palette in 6-interpolation mode is COLINEAR and EVENLY
//     spaced from r0 to r1 (levels 0..7 in palette order 0,2,3,4,5,6,7,1),
//     so the nearest entry is the rounded projection of v onto the r0→r1
//     axis — O(1) per pixel instead of an 8-entry distance search.
//   • Math runs in the exact-integer [0,255] f16 domain: endpoints and pixel
//     values are whole numbers ≤ 255 (exact in f16), so the only rounding is
//     the single 1/(r1−r0) division.
//   • BOTH channels ride the same fused passes — each loop computes
//     projections and moments for R and G at once instead of two scalar
//     encode_bc4 calls.
//   • The 16 texel reads are 8 textureGather fetches (4 quads × R,G) for
//     interior blocks — byte-identical output to per-texel loads, −3.6%
//     GPU on 4096² (/ab, 2026-07). Blocks straddling the source edge of a
//     non-multiple-of-4 image use clamped per-texel loads instead: the
//     upload pads the texture with ZEROS, so a normalised-coordinate
//     gather there would read padding (or mis-scale against the padded
//     size) instead of replicating the last real texel.
//   • SEED: endpoints at the per-channel extremes, but pass-1 levels are
//     assigned against that range INSET by ~5.5/256 of the span on both
//     ends (level scale ×7.3125/7, offset ½ − 0.15625 = 11/32 — exact dyadic
//     constants so every backend folds them identically), so each extreme level
//     gathers the pixels NEAR the extremes instead of only the extreme
//     pixel itself — the refit then lands much closer to the optimum
//     (an exhaustive search over all endpoint pairs showed the plain
//     bbox seed leaving 0.7–6 dB on the table). Swept 0..20/256; 5.5 wins
//     under both the /7 spec decode and Apple's hardware decode (below),
//     and per-block adaptive insets (variance, extreme gaps) all lost.
//     Spans ≤ 7 (incl. flat blocks) seed a 7-wide window instead, whose
//     levels land on every integer the block holds: lossless.
//   • Pass 1 accumulates MOMENTS ΣL, ΣL², Σd, ΣL·d per channel (d = v − r0,
//     exact integers). ΣL ≤ 112 and ΣL² ≤ 784 are exact f16 integers; ΣL·d
//     (≤ 28560) and Σd accumulate in f32 so they stay exact too. The seed
//     covers the data, so t ∈ [0,7.3125] and L = floor(t + 11/32) ∈ [0,7] needs
//     no clamp.
//   • REFIT = the least-squares line v ≈ r0 + α + β·L through those levels,
//     straight off the moments: β = (16ΣLd − ΣL·Σd)/(16ΣL² − (ΣL)²), α =
//     (Σd − βΣL)/16 — ~12 ops per channel. den = 0 ⟺ every pixel on one
//     level (exact integer test) keeps the seed. Accepted whenever it stays
//     in 6-interp mode: on the inset partition, pricing it against the seed
//     (the previous E(δ) closed form) changed nothing, and dropping that
//     pricing is what pays for the offset round below.
//   • Pass 2 derives the shipped levels ONCE, against the refit endpoints —
//     full reprojection quality — as a LOOP over quads (the unrolled form
//     with all eight level vectors live measured ~6% slower once ΣL was
//     added).
//   • OFFSET ROUND: both endpoints shift by round(mean residual) of the
//     shipped levels (Σv is exact from pass 1, so only ΣL is new). A
//     whole-level shift moves every palette entry equally, so the error on
//     these indices can only drop, under ANY decoder's weights. Buys half
//     of a full second refit round (+0.05 dB) for ~1/4 of its cost; the
//     full round (ΣL², ΣL·v in pass 2 + a second solve) measured +0.1 dB
//     more but +18% GPU at 1K — rejected.
//   • Apple GPUs (M3 measured) decode BC4/BC5 with BC7-style 6-bit weights
//     (0,9,18,27,37,46,55,64)/64, not exact sevenths — up to ±0.0067·span
//     off the spec palette. The encoder targets the spec (/7) palette;
//     /eval's hardware-decoded PSNR sits ~0.07 dB under the CPU-decoded one.
//   • Texels live as quad-major vec4<f16> per channel (the gather layout),
//     so min/max reduce as vectors and both passes run 4-wide; edge blocks
//     load into the same layout.
//   • 3-bit indices are packed as FLOAT: each group of 8 pixels'
//     levels accumulates as Σ L·8^k in f32 (≤ 2^24 − 1, exact) — one fma
//     per texel — and the level → BC4 index map (0→0, 7→1, L→L+1) is
//     applied to the whole 24-bit word with SWAR bit tricks.
//   The moment/float-packing structure measured −22% GPU vs the kernel
//   before it (rg8 source; 2K/4K normal maps sit at the read floor on rgba8
//   either way) — the 1K case is ALU-bound, not read-bound (/eval 2026-09).
//   The inset seed + regression refit + offset round then lowered MSE by
//   3.8–9% on every real texture (normals 3.8–6.4%, displacement 9–60%,
//   hardware decode) at equal GPU time (/eval 2026-09-24).
//
// The host selects this module only when the device reports shader-f16,
// falling back to bc5.wgsl otherwise.
enable f16;
alias h = f16;
alias h4 = vec4<f16>;
struct Params { blocks_x: u32, blocks_y: u32, width: u32, height: u32, y0: u32, };
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x. WGSL's u32(float) is a
// SATURATING conversion (compares + selects around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn fu2(x: vec2<f32>) -> vec2<u32> {
  return bitcast<vec2<u32>>(x + MAGIC) ^ vec2<u32>(MAGIC_BITS);
}

// Edge blocks: one quad's R and G from four clamped texel loads, in gather
// order (x=(0,1) y=(1,1) z=(1,0) w=(0,0)).
struct QuadRG {
  r: vec4<f32>,
  g: vec4<f32>,
};
fn load_quad(qo: vec2<i32>, mx: vec2<i32>) -> QuadRG {
  let cx = textureLoad(src_tex, min(qo + vec2<i32>(0, 1), mx), 0);
  let cy = textureLoad(src_tex, min(qo + vec2<i32>(1, 1), mx), 0);
  let cz = textureLoad(src_tex, min(qo + vec2<i32>(1, 0), mx), 0);
  let cw = textureLoad(src_tex, min(qo, mx), 0);
  return QuadRG(vec4<f32>(cx.r, cy.r, cz.r, cw.r), vec4<f32>(cx.g, cy.g, cz.g, cw.g));
}

// 8 packed 3-bit levels → BC4 indices (0→0, 7→1, L→L+1 otherwise).
fn lvl_to_idx(x: u32) -> u32 {
  let y = ((x & 0x6DB6DBu) + 0x249249u) ^ (x & 0x924924u);
  return y ^ (~((y >> 1u) | (y >> 2u)) & 0x249249u);
}

// Per-quad pixel weights 8^k (gather order x,y,z,w = (0,1),(1,1),(1,0),(0,0)).
const W0 = vec4<f32>(4096.0, 32768.0, 8.0, 1.0);
const W1 = vec4<f32>(262144.0, 2097152.0, 512.0, 64.0);

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) { return; }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load 4×4 R and G as quad-major vec4s in gather order: component
  // w=(0,0) z=(1,0) x=(0,1) y=(1,1) of quad q = (x ≥ 2) + 2·(y ≥ 2).
  // INTERIOR blocks — every block when the source is a multiple of 4, so
  // the branch is wavefront-uniform on benchmark-shaped content — read via
  // 8 gathers; the gather point (base+quad+1) normalised by the PHYSICAL
  // (padded) texture size sits exactly between the quad's texel centers,
  // and interior quads never touch the zero-initialised padding strip.
  // Blocks straddling the source edge of a non-multiple-of-4 image fall
  // back to per-texel loads clamped to the last real texel (gather cannot
  // replicate an edge texel mid-quad). ×255 then f16 lands every value on
  // an exact integer.
  var vr: array<h4, 4>;
  var vg: array<h4, 4>;
  if (u32(base.x) + 4u <= params.width && u32(base.y) + 4u <= params.height) {
    // Unrolled: runtime-indexed vr[q]/vg[q] writes cost ~1% GPU.
    let cc = (vec2<f32>(base) + 1.0) / vec2<f32>(textureDimensions(src_tex));
    vr[0] = h4(textureGather(0, src_tex, smp, cc) * 255.0);
    vg[0] = h4(textureGather(1, src_tex, smp, cc) * 255.0);
    vr[1] = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)) * 255.0);
    vg[1] = h4(textureGather(1, src_tex, smp, cc, vec2<i32>(2, 0)) * 255.0);
    vr[2] = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)) * 255.0);
    vg[2] = h4(textureGather(1, src_tex, smp, cc, vec2<i32>(0, 2)) * 255.0);
    vr[3] = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)) * 255.0);
    vg[3] = h4(textureGather(1, src_tex, smp, cc, vec2<i32>(2, 2)) * 255.0);
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    let l0 = load_quad(base + vec2<i32>(0, 0), mx);
    let l1 = load_quad(base + vec2<i32>(2, 0), mx);
    let l2 = load_quad(base + vec2<i32>(0, 2), mx);
    let l3 = load_quad(base + vec2<i32>(2, 2), mx);
    vr[0] = h4(l0.r * 255.0);
    vg[0] = h4(l0.g * 255.0);
    vr[1] = h4(l1.r * 255.0);
    vg[1] = h4(l1.g * 255.0);
    vr[2] = h4(l2.r * 255.0);
    vg[2] = h4(l2.g * 255.0);
    vr[3] = h4(l3.r * 255.0);
    vg[3] = h4(l3.g * 255.0);
  }
  let mnr = min(min(vr[0], vr[1]), min(vr[2], vr[3]));
  let mxr = max(max(vr[0], vr[1]), max(vr[2], vr[3]));
  let mng = min(min(vg[0], vg[1]), min(vg[2], vg[3]));
  let mxg = max(max(vg[0], vg[1]), max(vg[2], vg[3]));
  let vmin = vec2<h>(min(min(mnr.x, mnr.y), min(mnr.z, mnr.w)), min(min(mng.x, mng.y), min(mng.z, mng.w)));
  let vmax = vec2<h>(max(max(mxr.x, mxr.y), max(mxr.z, mxr.w)), max(max(mxg.x, mxg.y), max(mxg.z, mxg.w)));

  // Seed endpoints at the exact per-channel extremes; spans ≤ 7 (incl.
  // flat blocks) seed a 7-wide window instead, whose levels land on every
  // integer the block holds — lossless, and the refit keeps it.
  let small = vmax - vmin <= vec2<h>(7.0);
  let r1 = fu2(vec2<f32>(select(vmin, min(vmin, vec2<h>(248.0)), small)));
  let r0 = select(fu2(vec2<f32>(vmax)), r1 + 7u, small);

  let r0h = vec2<h>(vec2<f32>(r0));
  let dirf = vec2<f32>(r1) - vec2<f32>(r0);
  // Pass-1 levels come from the seed range INSET by ~5.5/256 of the span
  // on both ends (see header).
  let scale = vec2<h>(vec2<f32>(7.3125) / dirf);

  // Pass 1 — t = d·scale ∈ [0,7.3125] by construction (seed covers the
  // data), so L = floor(t + 11/32) ∈ [0,7] needs no clamp.
  var sLr = h(0.0); var sLLr = h(0.0); var sdr = 0.0; var sLdr = 0.0;
  var sLg = h(0.0); var sLLg = h(0.0); var sdg = 0.0; var sLdg = 0.0;
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let dr = vr[q] - r0h.x;
    let dg = vg[q] - r0h.y;
    let Lr = floor(dr * scale.x + h(0.34375));
    let Lg = floor(dg * scale.y + h(0.34375));
    sLr = sLr + dot(Lr, h4(1.0)); sLLr = sLLr + dot(Lr, Lr);
    sLg = sLg + dot(Lg, h4(1.0)); sLLg = sLLg + dot(Lg, Lg);
    sdr = sdr + f32(dot(dr, h4(1.0)));
    sdg = sdg + f32(dot(dg, h4(1.0)));
    sLdr = sLdr + dot(vec4<f32>(Lr), vec4<f32>(dr));
    sLdg = sLdg + dot(vec4<f32>(Lg), vec4<f32>(dg));
  }

  // Per-block refit in f32: least-squares line v ≈ r0 + α + β·L through
  // the pass-1 levels, straight off the (exact-integer) moments. den = 0
  // ⟺ every pixel on one level (rank-deficient) — keep the seed then.
  let sLf = vec2<f32>(f32(sLr), f32(sLg));
  let sLLf = vec2<f32>(f32(sLLr), f32(sLLg));
  let sdf = vec2<f32>(sdr, sdg);
  let den = 16.0 * sLLf - sLf * sLf;
  let beta = (16.0 * vec2<f32>(sLdr, sLdg) - sLf * sdf) / den;
  let e0 = vec2<f32>(r0) + (sdf - beta * sLf) * (1.0 / 16.0);
  let q0f = floor(clamp(e0, vec2<f32>(0.0), vec2<f32>(255.0)) + 0.5);
  let q1f = floor(clamp(e0 + 7.0 * beta, vec2<f32>(0.0), vec2<f32>(255.0)) + 0.5);
  let acc = (den > vec2<f32>(0.0)) & (q0f > q1f);
  let n0 = select(r0, fu2(q0f), acc);
  let n1 = select(r1, fu2(q1f), acc);

  // Pass 2 — levels against the FINAL endpoints (rejected channels
  // re-derive their seed assignment), accumulated as 3-bit fields in f32
  // (Σ L·8^k ≤ 2^24 − 1, exact): iA = pixels 0..7, iB = pixels 8..15.
  let n0h = vec2<h>(vec2<f32>(n0));
  let sc2 = vec2<h>(vec2<f32>(7.0) / (vec2<f32>(n1) - vec2<f32>(n0)));
  var pk = vec4<f32>(0.0);   // (Ax, Bx, Ay, By) level words
  var sLq = vec2<h>(0.0);
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let Lr = clamp(floor((vr[q] - n0h.x) * sc2.x + h(0.5)), h4(0.0), h4(7.0));
    let Lg = clamp(floor((vg[q] - n0h.y) * sc2.y + h(0.5)), h4(0.0), h4(7.0));
    let w = select(W0, W1, (q & 1u) == 1u);
    let hi = q >= 2u;
    let pr = dot(vec4<f32>(Lr), w);
    let pg = dot(vec4<f32>(Lg), w);
    pk = pk + vec4<f32>(select(pr, 0.0, hi), select(0.0, pr, hi), select(pg, 0.0, hi), select(0.0, pg, hi));
    sLq = sLq + vec2<h>(dot(Lr, h4(1.0)), dot(Lg, h4(1.0)));
  }
  let n0f = vec2<f32>(n0);
  let sL2 = vec2<f32>(sLq);
  let res = sdf + 16.0 * (vec2<f32>(r0) - n0f) - (vec2<f32>(n1) - n0f) * sL2 * (1.0 / 7.0);
  let sh = clamp(floor(res * (1.0 / 16.0) + 0.5), -vec2<f32>(n1), vec2<f32>(255.0) - n0f);
  let m0 = fu2(n0f + sh);
  let m1 = fu2(vec2<f32>(n1) + sh);
  let iAx = lvl_to_idx(u32(pk.x));
  let iBx = lvl_to_idx(u32(pk.y));
  let iAy = lvl_to_idx(u32(pk.z));
  let iBy = lvl_to_idx(u32(pk.w));

  // BC5 block = R half (bytes 0..7) || G half (bytes 8..15) = 4 u32s.
  let o = bi * 4u;
  dst[o] = m0.x | (m1.x << 8u) | (iAx << 16u);
  dst[o + 1u] = (iAx >> 16u) | (iBx << 8u);
  dst[o + 2u] = m0.y | (m1.y << 8u) | (iAy << 16u);
  dst[o + 3u] = (iAy >> 16u) | (iBy << 8u);
}
`,sa=class extends Qi{static requiredFeature=Bi.BC;static textureFormats=[Z.BC5];get label(){return`bc5`}get bytesPerBlock(){return 16}get supportsSrgb(){return!1}get srcTextureFormat(){return`rg8unorm`}wgslSource(){return aa}wgslSourceFastF16(){return oa}gpuTextureFormat(){return`bc5-rg-unorm`}},ca=`// BC7 (BPTC) compute shader encoder — modes 6 and 4.
//
// One invocation per 4×4 block. Emits 16 bytes = 4 u32s into the storage
// buffer at \`dst[block_index * 4 .. + 3]\`. This is the f32 fallback;
// bc7_fast_f16.wgsl is the same algorithm (see its header for the design,
// the mode-decision model and the measurements) and is preferred when the
// device reports shader-f16. This module works in the 8-bit integer domain
// (texels rounded to 0..255), so covariance-scaled constants are the f16
// module's × 65025/256.
//
// ALGORITHM: per block, the covariance picks mode 6 (one RGBA line, 16
// levels) or mode 4 (one channel split off into its own scalar plane, the
// other three on a line; 2-bit + 3-bit index sets) by comparing the
// variance each explains net of quantisation; the principal axis comes
// from a power iteration seeded with the largest-variance column. Both
// modes then share ONE extents pass whose stored projections become the
// indices, one endpoint quantiser (7-bit + p / 5-bit) and an anchor rule
// applied before indexing. Gray + opaque blocks take an integer 1-D tail:
// lossless for spans ≤ 15 with odd endpoints (alpha exactly 255),
// alpha-aware scalar LSQ refit above.
//
// MODE 6 LAYOUT (LSB-first, bit 0 = byte 0's bit 0)
//   bits 0..6    mode field      (0b0000001 — only bit 6 is 1)
//   bits 7..13   R0 (7-bit)   bits 14..20 R1   bits 21..27 G0   bits 28..34 G1
//   bits 35..41  B0   bits 42..48 B1   bits 49..55 A0   bits 56..62 A1
//   bit  63      P0   bit 64 P1
//   bits 65..67  pixel 0 index (3 bits; anchor, MSB implicit 0)
//   bits 68..71  pixel 1 index (4 bits) ... bits 124..127 pixel 15 index
//
// Effective 8-bit endpoint channel = (7_bit_value << 1) | p_bit.
// Palette[i] = ((64 − W4[i]) × e0_8 + W4[i] × e1_8 + 32) >> 6, integer.
//
// MODE 4 LAYOUT: see bc7_fast_f16.wgsl (decode reference in bc7_ref.ts).
//
// The block is assembled with straight-line constant shifts — a generic
// write_bits() helper's dynamic word indexing keeps the output array out of
// registers.

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x (or masked, for small
// fields). WGSL's u32(float) is a SATURATING conversion (compares + selects
// around the convert): the gray path's per-texel ones cost ~5% on gray maps.
// (The colour path's endpoint conversions measured faster left as u32().)
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn fbits(x: f32, mask: u32) -> u32 {
  return bitcast<u32>(x + MAGIC) & mask;
}
fn fu(x: f32) -> u32 {
  return bitcast<u32>(x + MAGIC) ^ MAGIC_BITS;
}

// Mode-4 endpoint-precision charge (8-bit² covariance units; see the f16
// module's header — 0.15 there).
const N4: f32 = 38.1;

// Nibble-slot compaction for the mode-4 index fields (see bc7_fast_f16.wgsl).
fn compact2(x: u32) -> u32 {
  var y = (x | (x >> 2u)) & 0x0F0F0F0Fu;
  y = (y | (y >> 4u)) & 0x00FF00FFu;
  return (y | (y >> 8u)) & 0x0000FFFFu;
}
fn compact3(x: u32) -> u32 {
  var y = (x & 0x07070707u) | ((x >> 1u) & 0x38383838u);
  y = (y & 0x003F003Fu) | ((y >> 2u) & 0x0FC00FC0u);
  return (y & 0x00000FFFu) | ((y >> 4u) & 0x00FFF000u);
}

// ------------------------------- Entry --------------------------------- //

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }
  let block_index = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);
  let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);

  // Load 16 RGBA pixels (8-bit integer domain), the per-channel bbox and
  // the gray test.
  var pixels: array<vec4<f32>, 16>;
  var lo = vec4<f32>(255.0);
  var hi = vec4<f32>(0.0);
  var gd = 0.0;
  let xs = min(vec4<i32>(base.x) + vec4<i32>(0, 1, 2, 3), vec4<i32>(mx.x));
  let ys = min(vec4<i32>(base.y) + vec4<i32>(0, 1, 2, 3), vec4<i32>(mx.y));
  for (var i: u32 = 0u; i < 16u; i = i + 1u) {
    let px = clamp(floor(textureLoad(src_tex, vec2<i32>(xs[i & 3u], ys[i >> 2u]), 0) * 255.0 + 0.5), vec4<f32>(0.0), vec4<f32>(255.0));
    pixels[i] = px;
    lo = min(lo, px);
    hi = max(hi, px);
    gd = max(gd, max(abs(px.x - px.y), abs(px.x - px.z)));
  }

  // Gray + opaque blocks: 1-D, own tail (see bc7_fast_f16.wgsl) — lossless
  // for spans ≤ 15 with odd endpoints (alpha exactly 255), closed-form
  // scalar LSQ refit with alpha-aware p-bit pricing above that.
  if (lo.w == 255.0 && gd == 0.0) {
    let vmin = lo.x;
    let vmax = hi.x;
    var e0 = vmin;
    var e1 = vmax;
    if (vmax - vmin <= 15.0) {
      if (fract(e0 * 0.5) == 0.0 && e0 > 0.0 && e1 - e0 < 15.0) { e0 = e0 - 1.0; }
      if (fract(e1 * 0.5) == 0.0 && e1 < 255.0 && e1 - e0 < 15.0) { e1 = e1 + 1.0; }
    } else {
      let k1 = 15.0 / (vmax - vmin);
      let k0 = 0.5 - vmin * k1;
      var sL = 0.0;
      var sLL = 0.0;
      var sv = 0.0;
      var sLv = 0.0;
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let v = pixels[k].x;
        let L = floor(v * k1 + k0);
        sL = sL + L;
        sLL = sLL + L * L;
        sv = sv + v;
        sLv = sLv + L * v;
      }
      let C = sLL * (1.0 / 225.0);
      let B = sL * (1.0 / 15.0) - C;
      let A = 16.0 - sL * (2.0 / 15.0) + C;
      let Y = sLv * (1.0 / 15.0);
      let X = sv - Y;
      let det = A * C - B * B;
      if (det > 1e-3) {
        let s0 = clamp((C * X - B * Y) / det, 0.0, 255.0);
        let s1 = clamp((A * Y - B * X) / det, 0.0, 255.0);
        // price(e0, e1, p0, p1) up to the block constant: RGB ×3 + alpha.
        let ps0 = vmin - 2.0 * floor(vmin * 0.5);
        let ps1 = vmax - 2.0 * floor(vmax * 0.5);
        var best = 3.0 * (A * vmin * vmin + 2.0 * B * vmin * vmax + C * vmax * vmax - 2.0 * (X * vmin + Y * vmax))
          + A * (1.0 - ps0) + 2.0 * B * (1.0 - ps0) * (1.0 - ps1) + C * (1.0 - ps1);
        for (var pc: u32 = 0u; pc < 4u; pc = pc + 1u) {
          let p0 = f32(pc & 1u);
          let p1 = f32(pc >> 1u);
          let c0 = 2.0 * clamp(floor((s0 - p0) * 0.5 + 0.5), 0.0, 127.0) + p0;
          let c1 = 2.0 * clamp(floor((s1 - p1) * 0.5 + 0.5), 0.0, 127.0) + p1;
          let pr = 3.0 * (A * c0 * c0 + 2.0 * B * c0 * c1 + C * c1 * c1 - 2.0 * (X * c0 + Y * c1))
            + A * (1.0 - p0) + 2.0 * B * (1.0 - p0) * (1.0 - p1) + C * (1.0 - p1);
          if (pr < best) {
            best = pr;
            e0 = c0;
            e1 = c1;
          }
        }
      }
    }
    var glo = 0u;
    var ghi = 0u;
    if (e1 != e0) {
      let k1 = 15.0 / (e1 - e0);
      let k0 = 0.5 - e0 * k1;
      for (var k: u32 = 0u; k < 8u; k = k + 1u) {
        let sg = clamp(floor(pixels[k].x * k1 + k0), 0.0, 15.0);
        glo = glo | (fbits(sg, 15u) << (k * 4u));
      }
      for (var k: u32 = 8u; k < 16u; k = k + 1u) {
        let sg = clamp(floor(pixels[k].x * k1 + k0), 0.0, 15.0);
        ghi = ghi | (fbits(sg, 15u) << ((k - 8u) * 4u));
      }
    }
    var u0 = fu(e0);
    var u1 = fu(e1);
    if ((glo & 0x8u) != 0u) {
      let t = u0; u0 = u1; u1 = t;
      glo = ~glo; ghi = ~ghi;
    }
    let q0 = u0 >> 1u;
    let q1 = u1 >> 1u;
    let og = block_index * 4u;
    dst[og] = 0x40u | (q0 << 7u) | (q1 << 14u) | (q0 << 21u) | (q1 << 28u);
    dst[og + 1u] = (q1 >> 4u) | (q0 << 3u) | (q1 << 10u) | (127u << 17u) | (127u << 24u) | ((u0 & 1u) << 31u);
    dst[og + 2u] = (u1 & 1u) | ((glo & 0x7u) << 1u) | (glo & 0xFFFFFFF0u);
    dst[og + 3u] = ghi;
    return;
  }

  // Covariance (10 symmetric products) over d = px − p0, stored back into
  // pixels: every later pass works block-relative.
  let p0v = pixels[0];
  pixels[0] = vec4<f32>(0.0);
  var sd = vec4<f32>(0.0);
  var cx = vec4<f32>(0.0);
  var cy = vec3<f32>(0.0);
  var cz = vec2<f32>(0.0);
  var cw = 0.0;
  for (var i: u32 = 1u; i < 16u; i = i + 1u) {
    let d = pixels[i] - p0v;
    pixels[i] = d;
    sd = sd + d;
    cx = cx + d.x * d;
    cy = cy + d.y * d.yzw;
    cz = cz + d.z * d.zw;
    cw = cw + d.w * d.w;
  }
  let md = sd * (1.0 / 16.0);
  let sd4 = sd * 0.25;
  cx = cx - sd4.x * sd4;
  cy = cy - sd4.y * sd4.yzw;
  cz = cz - sd4.z * sd4.zw;
  cw = cw - sd4.w * sd4.w;
  let diag = vec4<f32>(cx.x, cy.x, cz.x, cw);
  let trace = diag.x + diag.y + diag.z + diag.w;

  // Mode decision + fit axis (see bc7_fast_f16.wgsl). Flat blocks keep
  // axis 0: every index 0, both endpoints at the mean.
  var use4 = false;
  var idx1 = false;
  var ch = 0u;
  var cmask = vec4<f32>(1.0);
  var axisF = vec4<f32>(0.0);
  if (trace > 0.254) {
    let s = 1.0 / trace;
    let m0 = cx * s;
    let m1 = vec4<f32>(cx.y, cy) * s;
    let m2 = vec4<f32>(cx.z, cy.y, cz) * s;
    let m3 = vec4<f32>(cx.w, cy.z, cz.y, cw) * s;
    var axis = m0;
    var dm = diag.x;
    if (diag.y > dm) { axis = m1; dm = diag.y; }
    if (diag.z > dm) { axis = m2; dm = diag.z; }
    if (diag.w > dm) { axis = m3; }
    axis = axis * inverseSqrt(dot(axis, axis));
    axis = vec4<f32>(dot(m0, axis), dot(m1, axis), dot(m2, axis), dot(m3, axis));
    axis = vec4<f32>(dot(m0, axis), dot(m1, axis), dot(m2, axis), dot(m3, axis));
    let a4 = max(dot(axis, axis), 1e-12);
    axis = axis * inverseSqrt(a4);
    let lamn = sqrt(sqrt(a4));
    let lam = lamn * trace;

    // λ3 for all four scalar-channel candidates at once (lane c).
    let a2 = axis * axis;
    var nn = vec4<f32>(0.0);
    { let wr = lamn * axis.x - axis * m0; nn = nn + wr * wr * vec4<f32>(0.0, 1.0, 1.0, 1.0); }
    { let wr = lamn * axis.y - axis * m1; nn = nn + wr * wr * vec4<f32>(1.0, 0.0, 1.0, 1.0); }
    { let wr = lamn * axis.z - axis * m2; nn = nn + wr * wr * vec4<f32>(1.0, 1.0, 0.0, 1.0); }
    { let wr = lamn * axis.w - axis * m3; nn = nn + wr * wr * vec4<f32>(1.0, 1.0, 1.0, 0.0); }
    var l3v = sqrt(nn / max(vec4<f32>(1.0) - a2, vec4<f32>(1e-3))) * trace;
    let d1 = max(max(diag.x, diag.y), max(diag.z, diag.w));
    let oh1 = diag == vec4<f32>(d1);
    let dr = select(diag, vec4<f32>(-1.0), oh1);
    let d2 = max(max(dr.x, dr.y), max(dr.z, dr.w));
    l3v = clamp(l3v, select(vec4<f32>(d1), vec4<f32>(d2), oh1), vec4<f32>(trace) - diag);

    let sb = max(l3v, diag) * (48.0 / 49.0) + min(l3v, diag) * (8.0 / 9.0);
    let smax = max(max(sb.x, sb.y), max(sb.z, sb.w));
    use4 = smax - N4 > lam * (224.0 / 225.0);
    if (sb.y == smax) { ch = 1u; }
    if (sb.z == smax) { ch = 2u; }
    if (sb.w == smax) { ch = 3u; }
    let ohc = select(vec4<f32>(0.0), vec4<f32>(1.0), vec4<u32>(ch) == vec4<u32>(0u, 1u, 2u, 3u));
    idx1 = dot(l3v - diag, ohc) > 0.0;

    let col = select(select(select(m0, m1, ch == 1u), m2, ch == 2u), m3, ch == 3u);
    cmask = select(vec4<f32>(1.0), vec4<f32>(1.0) - ohc, use4);
    var v = select(axis, (lamn * axis - dot(axis, ohc) * col) * cmask + (hi - lo) * cmask * (1e-3 / 255.0), use4);
    v = v * inverseSqrt(max(dot(v, v), 1e-12));
    v = vec4<f32>(dot(m0, v), dot(m1, v), dot(m2, v), dot(m3, v)) * cmask;
    let vv = dot(v, v);
    axisF = select(vec4<f32>(0.0), v * inverseSqrt(max(vv, 1e-12)), vv > 1e-6);
  }

  // Mode-4 scalar plane: 6-bit codes at the channel's exact extremes, index
  // map v = ⌊d·ks + os⌋. chs = 0 leaves ks = 0 for mode 6.
  let chs = vec4<f32>(1.0) - cmask;
  let Ls = select(7.0, 3.0, idx1);
  var A0 = u32(floor(dot(lo, chs) * (63.0 / 255.0) + 0.5));
  var A1 = u32(floor(dot(hi, chs) * (63.0 / 255.0) + 0.5));
  var ks = vec4<f32>(0.0);
  var os = 0.0;
  {
    let d0a = f32((A0 << 2u) | (A0 >> 4u));
    let d1a = f32((A1 << 2u) | (A1 >> 4u));
    let aspan = d1a - d0a;
    if (aspan > 0.0) {
      let sca = Ls / aspan;
      ks = chs * sca;
      os = (dot(p0v, chs) - d0a) * sca + 0.5;
    }
    // Anchor rule up front: pixel 0 (the d-space origin) indexes at ⌊os⌋.
    if (floor(os) >= (Ls + 1.0) * 0.5) {
      let t = A0; A0 = A1; A1 = t;
      ks = -ks;
      os = Ls + 1.0 - os;
    }
  }

  // ONE extents pass along the fit axis: projections kept for the colour
  // indices, scalar-plane indices ride along as float nibble fields.
  var tv: array<f32, 16>;
  var t_min = 1e30;
  var t_max = -1e30;
  var ga = 0.0;
  var gb = 0.0;
  var gc = 0.0;
  var w3 = 1.0;
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let t = dot(pixels[k], axisF);
    tv[k] = t;
    t_min = min(t_min, t);
    t_max = max(t_max, t);
    var v = clamp(floor(dot(pixels[k], ks) + os), 0.0, Ls);
    if (k == 0u) { v = min(v, floor(Ls * 0.5)); }
    if (k < 6u) { ga = ga + v * w3; } else if (k < 12u) { gb = gb + v * w3; } else { gc = gc + v * w3; }
    w3 = select(w3 * 16.0, 1.0, k == 5u || k == 11u);
  }
  let tm = dot(md, axisF);
  let mean = p0v + md;
  let seed_lo = clamp(mean + (t_min - tm) * axisF, vec4<f32>(0.0), vec4<f32>(255.0));
  let seed_hi = clamp(mean + (t_max - tm) * axisF, vec4<f32>(0.0), vec4<f32>(255.0));

  // Endpoint codes, one quantiser for both modes: mode 6 = 7-bit + p-bit
  // (per endpoint, by quantisation error), mode 4 colour = 5-bit.
  let sc = select(0.5, 31.0 / 255.0, use4);
  let cmax = select(127.0, 31.0, use4);
  let y0 = seed_lo * sc;
  let y1 = seed_hi * sc;
  let r0 = min(floor(y0 + 0.5), vec4<f32>(cmax));
  let r1 = min(floor(y1 + 0.5), vec4<f32>(cmax));
  let f0 = min(floor(y0), vec4<f32>(cmax));
  let f1 = min(floor(y1), vec4<f32>(cmax));
  let e0r = r0 - y0;
  let e0f = f0 + 0.5 - y0;
  let e1r = r1 - y1;
  let e1f = f1 + 0.5 - y1;
  let pp0 = !use4 && dot(e0f, e0f) < dot(e0r, e0r);
  let pp1 = !use4 && dot(e1f, e1f) < dot(e1r, e1r);
  let g0 = select(r0, f0, pp0);
  let g1 = select(r1, f1, pp1);
  var q0c = vec4<u32>(g0);
  var q1c = vec4<u32>(g1);
  var P0 = u32(pp0);
  var P1 = u32(pp1);
  // Decoded 8-bit endpoints: mode 6 2q + p, mode 4 q << 3 | q >> 2.
  let d0 = select(g0 * 2.0 + f32(P0), g0 * 8.0 + floor(g0 * 0.25), use4);
  let d1 = select(g1 * 2.0 + f32(P1), g1 * 8.0 + floor(g1 * 0.25), use4);
  let Lc = select(15.0, select(3.0, 7.0, idx1), use4);

  let tau0 = dot(d0 - p0v, axisF);
  let tau1 = dot(d1 - p0v, axisF);
  let span = tau1 - tau0;
  var kc = 0.0;
  var oc = 0.0;
  if (abs(span) > 0.25) {
    kc = Lc / span;
    oc = 0.5 - tau0 * kc;
  }
  // Anchor rule up front (pixel 0 projects to t = 0, index ⌊oc⌋).
  if (min(floor(oc), Lc) >= (Lc + 1.0) * 0.5) {
    let tq = q0c; q0c = q1c; q1c = tq;
    let tp = P0; P0 = P1; P1 = tp;
    oc = 0.5 + tau1 * kc;
    kc = -kc;
  }
  var fa = 0.0;
  var fb = 0.0;
  var fc = 0.0;
  var w = 1.0;
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    var sg = clamp(floor(tv[k] * kc + oc), 0.0, Lc);
    if (k == 0u) { sg = min(sg, floor(Lc * 0.5)); }
    if (k < 6u) { fa = fa + sg * w; } else if (k < 12u) { fb = fb + sg * w; } else { fc = fc + sg * w; }
    w = select(w * 16.0, 1.0, k == 5u || k == 11u);
  }
  let ub = u32(fb);
  let ilo = u32(fa) | (ub << 24u);
  let ihi = (ub >> 8u) | (u32(fc) << 16u);

  let o = block_index * 4u;
  if (!use4) {
    dst[o] = 0x40u | (q0c.x << 7u) | (q1c.x << 14u) | (q0c.y << 21u) | (q1c.y << 28u);
    dst[o + 1u] = (q1c.y >> 4u) | (q0c.z << 3u) | (q1c.z << 10u) | (q0c.w << 17u) | (q1c.w << 24u) | (P0 << 31u);
    dst[o + 2u] = P1 | ((ilo & 0x7u) << 1u) | (ilo & 0xFFFFFFF0u);
    dst[o + 3u] = ihi;
  } else {
    let vb = u32(gb);
    let slo = u32(ga) | (vb << 24u);
    let shi = (vb >> 8u) | (u32(gc) << 16u);
    let c2 = compact2(select(ilo, slo, idx1)) | (compact2(select(ihi, shi, idx1)) << 16u);
    let iA = compact3(select(slo, ilo, idx1));
    let iB = compact3(select(shi, ihi, idx1));
    let R0 = select(q0c.x, q0c.w, ch == 0u);
    let G0 = select(q0c.y, q0c.w, ch == 1u);
    let B0 = select(q0c.z, q0c.w, ch == 2u);
    let R1 = select(q1c.x, q1c.w, ch == 0u);
    let G1 = select(q1c.y, q1c.w, ch == 1u);
    let B1 = select(q1c.z, q1c.w, ch == 2u);
    let rot = (ch + 1u) & 3u;
    let field2 = (c2 & 1u) | ((c2 >> 2u) << 1u);
    let f_lo = (iA & 3u) | ((iA >> 3u) << 2u) | (iB << 23u);
    let f_hi = iB >> 9u;
    dst[o] = 0x10u | (rot << 5u) | (u32(idx1) << 7u) | (R0 << 8u) | (R1 << 13u) | (G0 << 18u) | (G1 << 23u) | (B0 << 28u);
    dst[o + 1u] = (B0 >> 4u) | (B1 << 1u) | (A0 << 6u) | (A1 << 12u) | ((field2 & 0x3FFFu) << 18u);
    dst[o + 2u] = (field2 >> 14u) | (f_lo << 17u);
    dst[o + 3u] = (f_lo >> 15u) | (f_hi << 17u);
  }
}
`,la=`// bc7 encoder — f16 variant (requires the shader-f16 feature). The host
// selects this module when the device reports shader-f16, falling back to
// bc7.wgsl (the same algorithm in f32) otherwise.
//
// TWO BC7 MODES, chosen per block from the covariance and then encoded ONCE
// by the same per-pixel code:
//   • mode 6: one RGBA line, 16 levels, 7-bit + p-bit endpoints — the best
//     single-subset mode when the block's colours lie near one line.
//   • mode 4: "rotation": one channel (ch) becomes its own scalar plane with
//     6-bit endpoints at its exact extremes, the other three share a 5-bit
//     line; a 2-bit and a 3-bit index set, the 3-bit set going to whichever
//     plane carries more variance (idxMode). Decorrelated channels — normal
//     maps, channel-packed atlases, noisy chroma in photos, independent
//     alpha — are exactly where any single 4-D line fails.
//   Measured on the /eval corpus vs the mode-6-only encoder (hardware
//   decode, RGBA PSNR): rock colour +1.1..+2.2 dB, normal maps +2.4..+4.5,
//   packed atlases +0.1..+4.4, proc/cutout/alpha test images +2.6..+7.8;
//   gray maps unchanged (own tail below), wood colour ±0.03. MSE −33%
//   geomean over all 41 images. An exhaustive oracle (every mode-6/4/5
//   candidate encoded, exact error, best kept) sits only 0.1–0.9 dB higher.
//
// MODE DECISION (per block, no pixel pass): score = variance a candidate
// explains net of its quantisation, in the ×256 covariance units below:
//   mode 6:  λ·(1 − 1/225)                     (λ = principal eigenvalue)
//   mode 4:  (48/49)·max(λ3, σ²ch) + (8/9)·min(λ3, σ²ch) − N4
// with σ²ch the scalar channel's variance, λ3 the principal eigenvalue of
// the other three channels, N4 a flat charge for mode 4's coarser endpoint
// codes (tuned: 0.1 over-picks mode 4 on smooth wood, 0.3 under-picks it on
// normal maps). λ3 for all four candidate channels comes from ONE
// closed-form power step: with Ma = λa, M·a_m = λa − a_c·col_c for the axis
// restricted to the plane (a_m), and |M·a_m| / |a_m| bounds λ3 from below;
// the plane's largest variance is a second lower bound that takes over for
// the channel dominating the axis (a_m ≈ 0 there). Exact per-plane power
// iterations measured within 0.05 dB of this at +60% GPU. (A per-block
// per-candidate noise model from the actual 5/6-bit rounding errors of the
// bbox corners was within ±0.05 dB of the flat N4 — not worth its ALU.)
//
// PERFORMANCE DESIGN — both modes run the SAME instructions wherever
// possible, because content that benefits from mode 4 mixes it with mode 6
// in nearly every SIMD group (5–10% scattered coverage poisons most warps;
// the previous gated/opt-in mode 4 paid 1.4–1.5× for exactly that):
//   • Covariance over d = (px − pixel0)·16, stored back into the pixel
//     array (block-relative, so f16 sums don't cancel), 10 symmetric
//     products per pixel instead of 16.
//   • Power iteration on C/trace seeded with the largest-variance column
//     (a free step) and ONE step pair; λ = |M²a|^½ comes out of the pair's
//     normalisation. (The old bbox seed needed 8 iterations; a single step
//     loses 0.1–0.2 dB.) One further masked step refines the fit axis: mode
//     4 from its closed-form plane vector, mode 6 on its own axis.
//   • ONE extents pass along the fit axis keeps every pixel's projection t;
//     the indices come straight from those (decoded endpoints' positions
//     along the axis set the level scale — the off-axis part of endpoint
//     quantisation enters only at second order; exact projection onto the
//     quantised line measured ≤0.05 dB better). The same pass computes the
//     mode-4 scalar-plane indices (zero weights for mode 6).
//   • One quantiser for both endpoint formats (7-bit + p / 5-bit).
//   • The anchor rule is applied BEFORE indexing: pixel 0 is the d-space
//     origin, so its index is ⌊offset⌋ and a flip just mirrors the map — no
//     post-hoc index inversion in either packing path.
//   • Indices accumulate as float nibble fields (≤ 2^24, exact) for both
//     modes; mode 4 squeezes its nibbles into 2/3-bit fields at pack time.
//   Net: GPU time ×0.98 geomean vs the mode-6-only kernel over the corpus
//   (1K colour/normal textures ≤ +3%, 2K/4K ≈ par, low-mode-4 content
//   faster). All in f16 ([0,1] domain) except the float index fields.
//
//   • GRAY + opaque blocks (every texel R == G == B, A == 1) are a 1-D
//     problem and take their own tail in the integer domain (no power
//     iteration, no extents pass, no covariance — −34% GPU on roughness/
//     AO/displacement content vs the generic path):
//       – span ≤ 15: LOSSLESS. With integer endpoints ≤ 15 apart, mode 6's
//         rounded palette covers every integer between them and
//         round(15·(v − e0)/d) selects it (exhaustively verified, either
//         tie rounding). Even endpoints step outward while the span stays
//         ≤ 15 so both p-bits are 1 and alpha decodes to exactly 255 —
//         free for RGB (alpha = 254 + p is otherwise wrong on up to half
//         the texels, which capped RGBA PSNR at ~51 dB on smooth maps).
//       – span > 15: closed-form scalar LSQ refit off BC5-style moments
//         (ΣL, ΣL², Σv, ΣL·v of the seed levels), with all four p-bit
//         combinations priced INCLUDING the alpha term, accept-if-better.
//
// HISTORY: a MODE 1 (2-subset) candidate bought ~+1.3 dB on multi-modal
// content for up to ~3× the pass (2026-07, dropped). Mode 4 then shipped as
// an opt-in behind a pipeline constant with a variance-ratio gate and
// separate per-mode passes (+2..3 dB where used, 1.4–1.5× GPU from warp
// divergence); it is replaced by this always-on design. Mode 5 was priced
// by the oracle: +0.0–0.3 dB on real textures — not worth a third packing.
// The CPU reference decoder handles modes 1, 4 and 6 (bc7_ref.ts).
//
// MODE 6 BIT LAYOUT (LSB-first): see bc7.wgsl. Summary:
//   w0: mode(7 bits, 0x40) R0 R1 G0 G1[3:0]
//   w1: G1[6:4] B0 B1 A0 A1 P0
//   w2: P1, pixel0 index (3 bits), pixels 1..7 (4 bits each)
//   w3: pixels 8..15 (4 bits each)
// MODE 4 BIT LAYOUT (LSB-first): mode 0b00001, rotation @5 (channel swapped
// with alpha), idxMode @7 (0 = colour → 2-bit set, scalar → 3-bit set),
// colour endpoints 6×5 bits @8, alpha endpoints 2×6 @38, 31-bit 2-bit index
// field @50 (pixel 0 anchored to 1 bit), 47-bit 3-bit index field @81
// (pixel 0 anchored to 2 bits). Validated bit-exact against hardware
// bc7-rgba-unorm sampling; decode reference in bc7_ref.ts.
enable f16;
struct Params { blocks_x: u32, blocks_y: u32, width: u32, height: u32, y0: u32, };
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
alias h = f16;
alias h4 = vec4<f16>;

// Mode-4 endpoint-precision charge (×256 covariance units; see header).
const N4: f16 = 0.15;

// Nibble-slot compaction for the mode-4 index fields: both index streams are
// accumulated 4 bits per pixel like mode 6's, then squeezed here.
// compact2: eight 2-bit values in nibbles → 16 bits; compact3: eight 3-bit
// values in nibbles → 24 bits.
fn compact2(x: u32) -> u32 {
  var y = (x | (x >> 2u)) & 0x0F0F0F0Fu;
  y = (y | (y >> 4u)) & 0x00FF00FFu;
  return (y | (y >> 8u)) & 0x0000FFFFu;
}
fn compact3(x: u32) -> u32 {
  var y = (x & 0x07070707u) | ((x >> 1u) & 0x38383838u);
  y = (y & 0x003F003Fu) | ((y >> 2u) & 0x0FC00FC0u);
  return (y & 0x00000FFFu) | ((y >> 4u) & 0x00FFF000u);
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) { return; }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);
  let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);

  // Load pass: texels, bbox and the gray test (edge blocks of odd-sized
  // images replicate the last row/column). The covariance is accumulated
  // only on the colour path below (gray blocks never use it).
  var pix: array<h4, 16>;
  var lo = h4(1.0);
  var hi = h4(0.0);
  var gd = h(0.0);
  let xs = min(vec4<i32>(base.x) + vec4<i32>(0, 1, 2, 3), vec4<i32>(mx.x));
  let ys = min(vec4<i32>(base.y) + vec4<i32>(0, 1, 2, 3), vec4<i32>(mx.y));
  for (var i: u32 = 0u; i < 16u; i = i + 1u) {
    let px = h4(textureLoad(src_tex, vec2<i32>(xs[i & 3u], ys[i >> 2u]), 0));
    pix[i] = px; lo = min(lo, px); hi = max(hi, px);
    gd = max(gd, max(abs(px.x - px.y), abs(px.x - px.z)));
  }

  if (lo.w == h(1.0) && gd == h(0.0)) {
    // GRAY + opaque: always mode 6, fully specialised tail (see header) —
    // gray textures are warp-uniform, and routing them through the shared
    // colour path measured +28% on displacement content. Integer domain: f16 holds k/255 to ±0.06 levels, so the
    // rounding recovers the exact 8-bit value. 8-bit endpoints E = 2q + p;
    // RGB share q, alpha is 254 + p.
    var gv: array<f32, 16>;
    for (var k: u32 = 0u; k < 16u; k = k + 1u) { gv[k] = floor(f32(pix[k].x) * 255.0 + 0.5); }
    let vmin = floor(f32(lo.x) * 255.0 + 0.5);
    let vmax = floor(f32(hi.x) * 255.0 + 0.5);
    var e0 = vmin;
    var e1 = vmax;
    if (vmax - vmin <= 15.0) {
      // LOSSLESS: with integer endpoints ≤ 15 apart, the rounded palette
      // covers every integer in [e0, e1] and round(15·(v − e0)/d) picks it
      // (exhaustively verified, either tie rounding). Odd endpoints keep
      // alpha exactly 255 (p = 1), so even ones step outward while the
      // span stays ≤ 15 — free for RGB.
      if (fract(e0 * 0.5) == 0.0 && e0 > 0.0 && e1 - e0 < 15.0) { e0 = e0 - 1.0; }
      if (fract(e1 * 0.5) == 0.0 && e1 < 255.0 && e1 - e0 < 15.0) { e1 = e1 + 1.0; }
    } else {
      // Closed-form scalar LSQ refit (BC5-style moments): seed levels
      // L = round(15·(v − vmin)/d) against the exact extremes, then the
      // endpoint pair minimising Σ(v − (1−t)e0 − t·e1)² (t = L/15), priced
      // for all four p-bit combinations INCLUDING the alpha channel
      // (254 + p vs 255) and accepted only if it beats the seed.
      let k1 = 15.0 / (vmax - vmin);
      let k0 = 0.5 - vmin * k1;
      var sL = 0.0;
      var sLL = 0.0;
      var sv = 0.0;
      var sLv = 0.0;
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let v = gv[k];
        let L = floor(v * k1 + k0);
        sL = sL + L;
        sLL = sLL + L * L;
        sv = sv + v;
        sLv = sLv + L * v;
      }
      let C = sLL * (1.0 / 225.0);
      let B = sL * (1.0 / 15.0) - C;
      let A = 16.0 - sL * (2.0 / 15.0) + C;
      let Y = sLv * (1.0 / 15.0);
      let X = sv - Y;
      let det = A * C - B * B;
      if (det > 1e-3) {
        let s0 = clamp((C * X - B * Y) / det, 0.0, 255.0);
        let s1 = clamp((A * Y - B * X) / det, 0.0, 255.0);
        // price(e0, e1, p0, p1) − Σv²·3, RGB ×3 plus alpha.
        let ps0 = vmin - 2.0 * floor(vmin * 0.5);
        let ps1 = vmax - 2.0 * floor(vmax * 0.5);
        var best = 3.0 * (A * vmin * vmin + 2.0 * B * vmin * vmax + C * vmax * vmax - 2.0 * (X * vmin + Y * vmax))
          + A * (1.0 - ps0) + 2.0 * B * (1.0 - ps0) * (1.0 - ps1) + C * (1.0 - ps1);
        for (var pc: u32 = 0u; pc < 4u; pc = pc + 1u) {
          let p0 = f32(pc & 1u);
          let p1 = f32(pc >> 1u);
          let c0 = 2.0 * clamp(floor((s0 - p0) * 0.5 + 0.5), 0.0, 127.0) + p0;
          let c1 = 2.0 * clamp(floor((s1 - p1) * 0.5 + 0.5), 0.0, 127.0) + p1;
          let pr = 3.0 * (A * c0 * c0 + 2.0 * B * c0 * c1 + C * c1 * c1 - 2.0 * (X * c0 + Y * c1))
            + A * (1.0 - p0) + 2.0 * B * (1.0 - p0) * (1.0 - p1) + C * (1.0 - p1);
          if (pr < best) {
            best = pr;
            e0 = c0;
            e1 = c1;
          }
        }
      }
    }
    // Index pass against the final endpoints: levels accumulate as float
    // nibble fields (≤ 2^24, exact), 6 + 6 + 4 pixels per accumulator.
    var ilo = 0u;
    var ihi = 0u;
    if (e1 != e0) {
      let k1 = 15.0 / (e1 - e0);
      let k0 = 0.5 - e0 * k1;
      var fa = 0.0;
      var fb = 0.0;
      var fc = 0.0;
      var w = 1.0;
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let sg = clamp(floor(gv[k] * k1 + k0), 0.0, 15.0);
        if (k < 6u) { fa = fa + sg * w; } else if (k < 12u) { fb = fb + sg * w; } else { fc = fc + sg * w; }
        w = select(w * 16.0, 1.0, k == 5u || k == 11u);
      }
      let ua = u32(fa);
      let ub = u32(fb);
      let uc = u32(fc);
      ilo = ua | (ub << 24u);
      ihi = (ub >> 8u) | (uc << 16u);
    }
    var u0 = u32(e0);
    var u1 = u32(e1);
    if ((ilo & 0x8u) != 0u) {
      let t = u0; u0 = u1; u1 = t;
      ilo = ~ilo; ihi = ~ihi;
    }
    let q0 = u0 >> 1u;
    let q1 = u1 >> 1u;
    let og = bi * 4u;
    dst[og] = 0x40u | (q0 << 7u) | (q1 << 14u) | (q0 << 21u) | (q1 << 28u);
    dst[og + 1u] = (q1 >> 4u) | (q0 << 3u) | (q1 << 10u) | (127u << 17u) | (127u << 24u) | ((u0 & 1u) << 31u);
    dst[og + 2u] = (u1 & 1u) | ((ilo & 0x7u) << 1u) | (ilo & 0xFFFFFFF0u);
    dst[og + 3u] = ihi;
    return;
  }

  // Covariance (10 symmetric products) over d = (px − p0)·16, stored back
  // into pix: every later pass works block-relative. The ×16 pre-scale
  // lifts shallow blocks (span ~1/255 → d² ≈ 4e-3) off the f16 subnormal
  // floor while full-range sums stay ≤ 4096. C = Σddᵀ − (Σd)(Σd)ᵀ/16 is the
  // ×256-scaled covariance.
  let p0v = pix[0];
  let p016 = p0v * h(16.0);
  pix[0] = h4(0.0);
  var sd = h4(0.0);
  var cx = h4(0.0);
  var cy = vec3<f16>(0.0);
  var cz = vec2<f16>(0.0);
  var cw = h(0.0);
  for (var i: u32 = 1u; i < 16u; i = i + 1u) {
    let d = pix[i] * h(16.0) - p016;
    pix[i] = d;
    sd = sd + d;
    cx = cx + d.x * d;
    cy = cy + d.y * d.yzw;
    cz = cz + d.z * d.zw;
    cw = cw + d.w * d.w;
  }
  let md = sd * h(1.0 / 16.0);
  // Mean correction via sd4 = Σd/4: every product ≤ 4096 (Σd·Σdᵀ could
  // reach 65536 and overflow f16).
  let sd4 = sd * h(0.25);
  cx = cx - sd4.x * sd4;
  cy = cy - sd4.y * sd4.yzw;
  cz = cz - sd4.z * sd4.zw;
  cw = cw - sd4.w * sd4.w;
  let diag = h4(cx.x, cy.x, cz.x, cw);
  let trace = diag.x + diag.y + diag.z + diag.w;

  // Mode decision + fit axis (see header). Flat blocks (trace ≈ 0) keep
  // axis 0: every index 0, both endpoints at the mean.
  var use4 = false;
  var idx1 = false;
  var ch = 0u;
  var cmask = h4(1.0);
  var axisF = h4(0.0);
  if (trace > h(1e-3)) {
    // M = C/trace: eigenvalues ≤ 1, the dominant one ≥ ¼.
    let s = h(1.0) / trace;
    let m0 = cx * s;
    let m1 = h4(cx.y, cy) * s;
    let m2 = h4(cx.z, cy.y, cz) * s;
    let m3 = h4(cx.w, cy.z, cz.y, cw) * s;
    var axis = m0;
    var dm = diag.x;
    if (diag.y > dm) { axis = m1; dm = diag.y; }
    if (diag.z > dm) { axis = m2; dm = diag.z; }
    if (diag.w > dm) { axis = m3; }
    axis = axis * inverseSqrt(dot(axis, axis));
    axis = h4(dot(m0, axis), dot(m1, axis), dot(m2, axis), dot(m3, axis));
    axis = h4(dot(m0, axis), dot(m1, axis), dot(m2, axis), dot(m3, axis));
    let a4 = max(dot(axis, axis), h(6.2e-5));
    axis = axis * inverseSqrt(a4);
    let lamn = sqrt(sqrt(a4));
    let lam = lamn * trace;

    // λ3 for all four scalar-channel candidates at once (lane c).
    let a2 = axis * axis;
    var nn = h4(0.0);
    { let wr = lamn * axis.x - axis * m0; nn = nn + wr * wr * h4(0.0, 1.0, 1.0, 1.0); }
    { let wr = lamn * axis.y - axis * m1; nn = nn + wr * wr * h4(1.0, 0.0, 1.0, 1.0); }
    { let wr = lamn * axis.z - axis * m2; nn = nn + wr * wr * h4(1.0, 1.0, 0.0, 1.0); }
    { let wr = lamn * axis.w - axis * m3; nn = nn + wr * wr * h4(1.0, 1.0, 1.0, 0.0); }
    var l3v = sqrt(nn / max(h4(1.0) - a2, h4(1e-3))) * trace;
    // Bounds: ≥ the plane's largest variance, ≤ the plane's trace.
    let d1 = max(max(diag.x, diag.y), max(diag.z, diag.w));
    let oh1 = diag == h4(d1);
    let dr = select(diag, h4(-1.0), oh1);
    let d2 = max(max(dr.x, dr.y), max(dr.z, dr.w));
    l3v = clamp(l3v, select(h4(d1), h4(d2), oh1), h4(trace) - diag);

    let sb = max(l3v, diag) * h(48.0 / 49.0) + min(l3v, diag) * h(8.0 / 9.0);
    let smax = max(max(sb.x, sb.y), max(sb.z, sb.w));
    use4 = smax - N4 > lam * h(224.0 / 225.0);
    if (sb.y == smax) { ch = 1u; }
    if (sb.z == smax) { ch = 2u; }
    if (sb.w == smax) { ch = 3u; }
    let ohc = select(h4(0.0), h4(1.0), vec4<u32>(ch) == vec4<u32>(0u, 1u, 2u, 3u));
    idx1 = dot(l3v - diag, ohc) > h(0.0);

    // Fit axis, branch-free for both modes: mode 4 starts from its plane's
    // closed-form vector (plus a whisker of the bbox diagonal for the
    // dominant-channel case where that vector vanishes), mode 6 from its
    // own axis; one masked power step each.
    let col = select(select(select(m0, m1, ch == 1u), m2, ch == 2u), m3, ch == 3u);
    cmask = select(h4(1.0), h4(1.0) - ohc, use4);
    var v = select(axis, (lamn * axis - dot(axis, ohc) * col) * cmask + (hi - lo) * cmask * h(1e-3), use4);
    v = v * inverseSqrt(max(dot(v, v), h(6.2e-5)));
    v = h4(dot(m0, v), dot(m1, v), dot(m2, v), dot(m3, v)) * cmask;
    let vv = dot(v, v);
    axisF = select(h4(0.0), v * inverseSqrt(max(vv, h(6.2e-5))), vv > h(1e-6));
  }

  // Mode-4 scalar plane: 6-bit codes at the channel's exact extremes, index
  // map v = ⌊d·ks + os⌋ in d space. chs = 0 leaves ks = 0 for mode 6.
  let chs = h4(1.0) - cmask;
  let Ls = select(h(7.0), h(3.0), idx1);
  var A0 = u32(floor(dot(lo, chs) * h(63.0) + h(0.5)));
  var A1 = u32(floor(dot(hi, chs) * h(63.0) + h(0.5)));
  var ks = h4(0.0);
  var os = h(0.0);
  {
    let d0a = h(f32((A0 << 2u) | (A0 >> 4u))) * h(1.0 / 255.0);
    let d1a = h(f32((A1 << 2u) | (A1 >> 4u))) * h(1.0 / 255.0);
    let aspan = d1a - d0a;
    if (aspan > h(0.001)) {
      let sca = Ls / aspan;
      ks = chs * (sca * h(1.0 / 16.0));
      os = (dot(p0v, chs) - d0a) * sca + h(0.5);
    }
    // Anchor rule up front: pixel 0 (the d-space origin) indexes at ⌊os⌋;
    // if its MSB would be set, swap the endpoints and mirror the map.
    if (floor(os) >= (Ls + h(1.0)) * h(0.5)) {
      let t = A0; A0 = A1; A1 = t;
      ks = -ks;
      os = Ls + h(1.0) - os;
    }
  }

  // ONE extents pass along the fit axis: projections kept for the colour
  // indices; the scalar-plane indices ride along as float nibble fields
  // (pixels 0–5, 6–11, 12–15; ≤ 2^24, exact).
  var tv: array<h, 16>;
  var t_min = h(64.0);
  var t_max = h(-64.0);
  var ga = 0.0;
  var gb = 0.0;
  var gc = 0.0;
  var w3 = 1.0;
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let t = dot(pix[k], axisF);
    tv[k] = t;
    t_min = min(t_min, t);
    t_max = max(t_max, t);
    var v = f32(clamp(floor(dot(pix[k], ks) + os), h(0.0), Ls));
    // (an exact tie at the mirrored anchor rounds down — equal error)
    if (k == 0u) { v = min(v, f32(floor(Ls * h(0.5)))); }
    if (k < 6u) { ga = ga + v * w3; } else if (k < 12u) { gb = gb + v * w3; } else { gc = gc + v * w3; }
    w3 = select(w3 * 16.0, 1.0, k == 5u || k == 11u);
  }
  let tm = dot(md, axisF);
  let base01 = p0v + md * h(1.0 / 16.0);
  let seed_lo = clamp(base01 + (t_min - tm) * h(1.0 / 16.0) * axisF, h4(0.0), h4(1.0));
  let seed_hi = clamp(base01 + (t_max - tm) * h(1.0 / 16.0) * axisF, h4(0.0), h4(1.0));

  // Endpoint codes, one quantiser for both modes: mode 6 = 7-bit + p-bit
  // (chosen per endpoint by quantisation error, alpha included), mode 4
  // colour = 5-bit.
  let sc = select(h(127.5), h(31.0), use4);
  let cmax = select(h(127.0), h(31.0), use4);
  let y0 = seed_lo * sc;
  let y1 = seed_hi * sc;
  let r0 = min(floor(y0 + h(0.5)), h4(cmax));
  let r1 = min(floor(y1 + h(0.5)), h4(cmax));
  let f0 = min(floor(y0), h4(cmax));
  let f1 = min(floor(y1), h4(cmax));
  let e0r = r0 - y0;
  let e0f = f0 + h(0.5) - y0;
  let e1r = r1 - y1;
  let e1f = f1 + h(0.5) - y1;
  let pp0 = !use4 && dot(e0f, e0f) < dot(e0r, e0r);
  let pp1 = !use4 && dot(e1f, e1f) < dot(e1r, e1r);
  let g0 = select(r0, f0, pp0);
  let g1 = select(r1, f1, pp1);
  var q0c = vec4<u32>(g0);
  var q1c = vec4<u32>(g1);
  var P0 = u32(pp0);
  var P1 = u32(pp1);
  // Decoded: mode 6 (2q + p)/255, mode 4 (q << 3 | q >> 2)/255 = (8q + ⌊q/4⌋)/255.
  let d0 = select(g0 * h(2.0) + h(f32(P0)), g0 * h(8.0) + floor(g0 * h(0.25)), use4) * h(1.0 / 255.0);
  let d1 = select(g1 * h(2.0) + h(f32(P1)), g1 * h(8.0) + floor(g1 * h(0.25)), use4) * h(1.0 / 255.0);
  let Lc = select(h(15.0), select(h(3.0), h(7.0), idx1), use4);

  // Index map from the stored projections: the decoded endpoints'
  // positions along the axis (tau) set the level scale.
  let tau0 = dot((d0 - p0v) * h(16.0), axisF);
  let tau1 = dot((d1 - p0v) * h(16.0), axisF);
  let span = tau1 - tau0;
  var kc = h(0.0);
  var oc = h(0.0);
  if (abs(span) > h(1.0 / 64.0)) {
    kc = Lc / span;
    oc = h(0.5) - tau0 * kc;
  }
  // Anchor rule up front (pixel 0 projects to t = 0, index ⌊oc⌋).
  if (min(floor(oc), Lc) >= (Lc + h(1.0)) * h(0.5)) {
    let tq = q0c; q0c = q1c; q1c = tq;
    let tp = P0; P0 = P1; P1 = tp;
    oc = h(0.5) + tau1 * kc;
    kc = -kc;
  }
  var fa = 0.0;
  var fb = 0.0;
  var fc = 0.0;
  var w = 1.0;
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    var sg = f32(clamp(floor(tv[k] * kc + oc), h(0.0), Lc));
    if (k == 0u) { sg = min(sg, f32(floor(Lc * h(0.5)))); }
    if (k < 6u) { fa = fa + sg * w; } else if (k < 12u) { fb = fb + sg * w; } else { fc = fc + sg * w; }
    w = select(w * 16.0, 1.0, k == 5u || k == 11u);
  }
  let ub = u32(fb);
  let ilo = u32(fa) | (ub << 24u);
  let ihi = (ub >> 8u) | (u32(fc) << 16u);

  let o = bi * 4u;
  if (!use4) {
    dst[o] = 0x40u | (q0c.x << 7u) | (q1c.x << 14u) | (q0c.y << 21u) | (q1c.y << 28u);
    dst[o + 1u] = (q1c.y >> 4u) | (q0c.z << 3u) | (q1c.z << 10u) | (q0c.w << 17u) | (q1c.w << 24u) | (P0 << 31u);
    dst[o + 2u] = P1 | ((ilo & 0x7u) << 1u) | (ilo & 0xFFFFFFF0u);
    dst[o + 3u] = ihi;
  } else {
    let vb = u32(gb);
    let slo = u32(ga) | (vb << 24u);
    let shi = (vb >> 8u) | (u32(gc) << 16u);
    // 2-bit field ← colour (idxMode 0) or scalar (1); 3-bit field ← the other.
    let c2 = compact2(select(ilo, slo, idx1)) | (compact2(select(ihi, shi, idx1)) << 16u);
    let iA = compact3(select(slo, ilo, idx1));
    let iB = compact3(select(shi, ihi, idx1));
    // Rotated-space RGB: position ch carries the original alpha.
    let R0 = select(q0c.x, q0c.w, ch == 0u);
    let G0 = select(q0c.y, q0c.w, ch == 1u);
    let B0 = select(q0c.z, q0c.w, ch == 2u);
    let R1 = select(q1c.x, q1c.w, ch == 0u);
    let G1 = select(q1c.y, q1c.w, ch == 1u);
    let B1 = select(q1c.z, q1c.w, ch == 2u);
    let rot = (ch + 1u) & 3u;
    // Index fields drop the anchors' MSBs: 31 bits (2-bit set) and 47 bits
    // (3-bit set).
    let field2 = (c2 & 1u) | ((c2 >> 2u) << 1u);
    let f_lo = (iA & 3u) | ((iA >> 3u) << 2u) | (iB << 23u);
    let f_hi = iB >> 9u;
    dst[o] = 0x10u | (rot << 5u) | (u32(idx1) << 7u) | (R0 << 8u) | (R1 << 13u) | (G0 << 18u) | (G1 << 23u) | (B0 << 28u);
    dst[o + 1u] = (B0 >> 4u) | (B1 << 1u) | (A0 << 6u) | (A1 << 12u) | ((field2 & 0x3FFFu) << 18u);
    dst[o + 2u] = (field2 >> 14u) | (f_lo << 17u);
    dst[o + 3u] = (f_lo >> 15u) | (f_hi << 17u);
  }
}
`,ua=class extends Qi{static requiredFeature=Bi.BC;static textureFormats=[Z.BC7,Z.BC7_SRGB];get label(){return`bc7`}get bytesPerBlock(){return 16}get supportsSrgb(){return!0}wgslSource(){return ca}wgslSourceFastF16(){return la}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`bc7-rgba-unorm-srgb`:`bc7-rgba-unorm`}},da=`// ASTC 4×4 LDR compute shader encoder.
//
// One invocation per 4×4 block. Emits 16 bytes = 4 u32s into the storage
// buffer at \`dst[block_index * 4 .. + 3]\`. This is the f32 fallback;
// astc4x4_fast_f16.wgsl is the same algorithm (and documents the design
// measurements) and is preferred when the device reports shader-f16.
//
// ALGORITHM: per-block class selection, then a single-line fit:
//   gray + opaque → CEM 0  (luminance), 5-bit weights, block mode 0x253 —
//                   scalar path: exact min/max endpoints, 32-level weight
//                   assignment, no covariance / iteration / refit needed
//   opaque        → CEM 8  (RGB), 3-channel PCA extents, two bit budgets:
//                   span > 12 → QUANT_192 endpoints (trit ISE) + 4-bit
//                   weights, mode 0x242; span ≤ 12 → 8-bit endpoints +
//                   3-bit weights, mode 0x053
//   translucent   → CEM 12 (RGBA), 2-bit weights, block mode 0x042 — PCA
//                   seed → fused projection + least-squares refit, the fit
//                   pass's weights shipped
// The palette entries of a single-line fit are colinear, so the nearest is
// the rounded projection — no per-entry search. The endpoint ordering rule
// is applied before the weight pass, so no reflection is needed.
//
// RESTRICTED SUBSET + BLOCK LAYOUT: see astc4x4_ref.ts (single partition,
// no dual-plane, CEM 0/8/12, plain-bit weights; block mode derivations,
// the QUANT_192 trit ISE and the weight-stream bit order are documented
// there).
//
// WEIGHT PLACEMENT: stream bit q (bit j of weight k, q = nBits·k + j) lives
// at block bit 127 − q, so a stream word assembled LSB-first maps onto a
// block word with a single reverseBits().
//
// ENDPOINT ORDERING: CEM 8/12 decoders branch into blue contraction when
// sum(e0.rgb) > sum(e1.rgb) (unquantised values); the encoder swaps
// endpoints up front (weights are assigned after the swap, so no
// reflection pass). CEM 0 has no rule (L0 ≤ L1 by construction).

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;

// Float -> int for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x (or masked, for small
// fields). WGSL's float -> int conversions SATURATE (compares + selects
// around the convert) — to8's four per texel were the costliest.
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn fbits(x: f32, mask: u32) -> u32 {
  return bitcast<u32>(x + MAGIC) & mask;
}
fn fu(x: f32) -> u32 {
  return bitcast<u32>(x + MAGIC) ^ MAGIC_BITS;
}
fn fu3(x: vec3<f32>) -> vec3<u32> {
  return bitcast<vec3<u32>>(x + MAGIC) ^ vec3<u32>(MAGIC_BITS);
}
fn fi4(x: vec4<f32>) -> vec4<i32> {
  return bitcast<vec4<i32>>(bitcast<vec4<u32>>(x + MAGIC) ^ vec4<u32>(MAGIC_BITS));
}

fn to8(v: vec4<f32>) -> vec4<i32> {
  return fi4(clamp(floor(v * 255.0 + 0.5), vec4<f32>(0.0), vec4<f32>(255.0)));
}

// One pass over the block: project every pixel onto the e0→e1 line
// (lmax + 1 colinear levels, so the nearest entry is the rounded
// projection) and accumulate the least-squares normal-equation sums;
// solve for the refit endpoints. Weights are not produced here — the
// caller reprojects against the quantised refit endpoints anyway.
struct Fit { e0: vec4<i32>, e1: vec4<i32>, valid: bool, wstream: u32 };
fn proj_fit(pixels: ptr<function, array<vec4<i32>, 16>>, e0: vec4<i32>, e1: vec4<i32>) -> Fit {
  var out: Fit;
  out.valid = false;
  out.wstream = 0u;
  let dir = vec4<f32>(e1 - e0);
  let dd = dot(dir, dir);
  if (dd == 0.0) { return out; }
  let e0f = vec4<f32>(e0);
  let inv = 3.0 / dd;
  var sAA: f32 = 0.0; var sBB: f32 = 0.0; var sAB: f32 = 0.0;
  var sAV: vec4<f32> = vec4<f32>(0.0); var sBV: vec4<f32> = vec4<f32>(0.0);
  var s_min = 3.0; var s_max = 0.0;
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let v = vec4<f32>((*pixels)[k]);
    let s = clamp(floor(dot(v - e0f, dir) * inv + 0.5), 0.0, 3.0);
    out.wstream = out.wstream | (fbits(s, 3u) << (2u * k));
    s_min = min(s_min, s); s_max = max(s_max, s);
    let b = s * (1.0 / 3.0); let a = 1.0 - b;
    sAA = sAA + a * a; sBB = sBB + b * b; sAB = sAB + a * b;
    sAV = sAV + a * v; sBV = sBV + b * v;
  }
  // Rank-1 guard: if every pixel projects to ONE level the system is
  // singular — det and the numerators are pure float rounding noise and the
  // solve returns garbage endpoints. With ≥2 levels det ≥ 15·(1/3)² ≈ 1.67.
  if (s_min == s_max) { return out; }
  let det = sAA * sBB - sAB * sAB;
  if (abs(det) < 1e-3) { return out; }
  out.e0 = fi4(clamp(round((sBB * sAV - sAB * sBV) / det), vec4<f32>(0.0), vec4<f32>(255.0)));
  out.e1 = fi4(clamp(round((sAA * sBV - sAB * sAV) / det), vec4<f32>(0.0), vec4<f32>(255.0)));
  out.valid = true;
  return out;
}

// Principal colour axis via covariance power-iteration (RGBA, 8-bit integer
// pixel domain), seeded with the bbox diagonal. Returns a unit axis, or
// vec4(0) for a degenerate (constant) block. Used to seed the LSQ fit — the
// bbox diagonal is sign-blind and points across anti-correlated data (normal
// maps, hue edges) instead of along it.
fn principal_axis4(
  pixels: ptr<function, array<vec4<i32>, 16>>,
  mean: vec4<f32>,
  seed: vec4<f32>,
  iters: u32,
) -> vec4<f32> {
  var c0v = vec4<f32>(0.0);
  var c1v = vec4<f32>(0.0);
  var c2v = vec4<f32>(0.0);
  var c3v = vec4<f32>(0.0);
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let d = vec4<f32>((*pixels)[k]) - mean;
    c0v = c0v + d.x * d;
    c1v = c1v + d.y * d;
    c2v = c2v + d.z * d;
    c3v = c3v + d.w * d;
  }
  var v = seed;
  var len = length(v);
  if (len < 1e-9) { return vec4<f32>(0.0); }
  v = v / len;
  for (var iter: u32 = 0u; iter < iters; iter = iter + 1u) {
    let nv = vec4<f32>(dot(c0v, v), dot(c1v, v), dot(c2v, v), dot(c3v, v));
    len = length(nv);
    if (len < 1e-12) { return vec4<f32>(0.0); }
    v = nv / len;
  }
  return v;
}

// Principal RGB axis for opaque blocks (alpha is constant there, so the
// 4th covariance lane is dead weight). Same iteration as principal_axis4.
fn principal_axis3(
  pixels: ptr<function, array<vec4<i32>, 16>>,
  mean: vec3<f32>,
  seed: vec3<f32>,
) -> vec3<f32> {
  var c0v = vec3<f32>(0.0);
  var c1v = vec3<f32>(0.0);
  var c2v = vec3<f32>(0.0);
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let d = vec3<f32>((*pixels)[k].xyz) - mean;
    c0v = c0v + d.x * d;
    c1v = c1v + d.y * d;
    c2v = c2v + d.z * d;
  }
  var v = seed;
  var len = length(v);
  if (len < 1e-9) { return vec3<f32>(0.0); }
  v = v / len;
  for (var iter: u32 = 0u; iter < 8u; iter = iter + 1u) {
    let nv = vec3<f32>(dot(c0v, v), dot(c1v, v), dot(c2v, v));
    len = length(nv);
    if (len < 1e-12) { return vec3<f32>(0.0); }
    v = nv / len;
  }
  return v;
}

// ISE trit-block encoder: 5 trits → the 8-bit T field (the inverse of the
// spec's trit-block decode; see astc4x4_ref.ts).
fn trit_enc(t0: u32, t1: u32, t2: u32, t3: u32, t4: u32) -> u32 {
  let c = select(select((t2 << 4u) | (t1 << 2u) | t0, (t1 << 4u) | (t0 << 2u) | 3u, t2 == 2u), 12u | t0, t2 == 2u && t1 == 2u);
  return select(select((t4 << 7u) | (t3 << 5u) | c, (t3 << 7u) | 96u | c, t4 == 2u), ((c >> 2u) << 5u) | 28u | (c & 3u), t3 == 2u && t4 == 2u);
}

// Nearest QUANT_192 endpoint to x ∈ [0,255]; returns (ISE value =
// trit·64 + bits, unquantised level). See astc4x4_fast_f16.wgsl.
fn q192(x: f32) -> vec2<u32> {
  let v = fu(clamp(floor(x + 0.5), 0.0, 255.0));
  let up = v > 127u;
  var u = select(v, 255u - v, up);
  if ((u & 3u) == 3u) {
    let xu = select(x, 255.0 - x, up);
    u = select(u - 1u, u + 1u, xu > f32(u) && u < 127u);
  }
  return vec2<u32>(((u & 3u) << 6u) | ((u >> 2u) << 1u) | u32(up), select(u, 255u - u, up));
}

// ------------------------------- Entry ---------------------------------- //

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }

  let bx = gid.x;
  let by = gid.y;
  let block_index = by * params.blocks_x + bx;

  let base   = vec2<i32>(i32(bx) * 4, i32(by) * 4);
  let max_xy = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);

  var pixels: array<vec4<i32>, 16>;
  var lo = vec4<i32>(255);
  var hi = vec4<i32>(0);
  var isum = vec4<i32>(0);
  var gd = 0; // max |R−G|, |R−B| over the block; 0 ⇔ exactly grayscale
  for (var i: u32 = 0u; i < 16u; i = i + 1u) {
    let p = clamp(base + vec2<i32>(i32(i & 3u), i32(i >> 2u)), vec2<i32>(0, 0), max_xy);
    let px = to8(textureLoad(src_tex, p, 0));
    pixels[i] = px;
    lo = min(lo, px);
    hi = max(hi, px);
    isum = isum + px;
    gd = max(gd, max(abs(px.x - px.y), abs(px.x - px.z)));
  }
  let opaque = lo.w == 255;

  var w0: u32; var w1: u32; var w2: u32; var w3: u32;

  if (opaque && gd == 0) {
    // ---------------- Luminance path: CEM 0, 5-bit weights ----------------
    // Endpoints at the exact extremes; 32 palette levels make an LSQ refit
    // unnecessary.
    let L0 = u32(lo.x);
    let L1 = u32(hi.x);
    var s0 = 0u; var s1 = 0u; var s2 = 0u;
    if (L1 > L0) {
      let sc = 64.0 / f32(hi.x - lo.x);
      // Exact nearest entry of the QUANT_32 grid: unq = 2w for w ≤ 15,
      // 2w + 2 for w ≥ 16 (4-wide gap at the middle, so uniform rounding
      // is wrong there). Best candidate of each half, keep the closer.
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let u = clamp(f32(pixels[k].x - lo.x) * sc, 0.0, 64.0);
        let wlo = clamp(floor(u * 0.5 + 0.5), 0.0, 15.0);
        let whi = clamp(floor((u - 2.0) * 0.5 + 0.5), 16.0, 31.0);
        let pick = abs(u - wlo * 2.0) <= abs(u - (whi * 2.0 + 2.0));
        let w = fbits(select(whi, wlo, pick), 31u);
        // Stream bit q = 5k + j; straddles handled with constant shifts.
        let off = 5u * k;
        if (off < 28u) { s0 = s0 | (w << off); }
        else if (off == 30u) { s0 = s0 | (w << 30u); s1 = s1 | (w >> 2u); }
        else if (off < 60u) { s1 = s1 | (w << (off - 32u)); }
        else if (off == 60u) { s1 = s1 | (w << 28u); s2 = s2 | (w >> 4u); }
        else { s2 = s2 | (w << (off - 64u)); }
      }
    }
    // Mode 0x253, partitions−1 = 0, CEM 0, L0 @17, L1 @25 (top bit spills
    // into w1 bit 0); stream words map onto block words via reverseBits.
    w0 = 0x253u | (L0 << 17u) | (L1 << 25u);
    w1 = (L1 >> 7u) | reverseBits(s2);
    w2 = reverseBits(s1);
    w3 = reverseBits(s0);
  } else if (opaque) {
    // ------------- Opaque colour: CEM 8, two bit budgets -------------------
    // span > 12 → QUANT_192 endpoints + 4-bit weights (mode 0x242), else
    // exact 8-bit endpoints + 3-bit weights (mode 0x053); endpoints are the
    // bbox-clamped PCA extents. See astc4x4_fast_f16.wgsl for the design
    // and measurements.
    let mean3 = vec3<f32>(isum.xyz) * (1.0 / 16.0);
    let lo3 = vec3<f32>(lo.xyz);
    let hi3 = vec3<f32>(hi.xyz);
    var x0 = lo3;
    var x1 = hi3;
    let axis = principal_axis3(&pixels, mean3, hi3 - lo3);
    if (dot(axis, axis) > 0.0) {
      var t_min: f32 = 1e30;
      var t_max: f32 = -1e30;
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let t = dot(vec3<f32>(pixels[k].xyz) - mean3, axis);
        t_min = min(t_min, t);
        t_max = max(t_max, t);
      }
      x0 = clamp(mean3 + t_min * axis, lo3, hi3);
      x1 = clamp(mean3 + t_max * axis, lo3, hi3);
    }
    let span3 = hi.xyz - lo.xyz;
    let small = max(max(span3.x, span3.y), span3.z) <= 12;
    var r0: vec2<u32>; var g0: vec2<u32>; var b0: vec2<u32>;
    var r1: vec2<u32>; var g1: vec2<u32>; var b1: vec2<u32>;
    if (small) {
      let q0 = fu3(clamp(floor(x0 + 0.5), vec3<f32>(0.0), vec3<f32>(255.0)));
      let q1 = fu3(clamp(floor(x1 + 0.5), vec3<f32>(0.0), vec3<f32>(255.0)));
      r0 = vec2<u32>(q0.x); g0 = vec2<u32>(q0.y); b0 = vec2<u32>(q0.z);
      r1 = vec2<u32>(q1.x); g1 = vec2<u32>(q1.y); b1 = vec2<u32>(q1.z);
    } else {
      r0 = q192(x0.x); g0 = q192(x0.y); b0 = q192(x0.z);
      r1 = q192(x1.x); g1 = q192(x1.y); b1 = q192(x1.z);
    }
    // Blue-contraction ordering on the unquantised levels.
    if (r0.y + g0.y + b0.y > r1.y + g1.y + b1.y) {
      let tr = r0; r0 = r1; r1 = tr;
      let tg = g0; g0 = g1; g1 = tg;
      let tb = b0; b0 = b1; b1 = tb;
    }
    let d0 = vec3<f32>(vec3<u32>(r0.y, g0.y, b0.y));
    let d1 = vec3<f32>(vec3<u32>(r1.y, g1.y, b1.y));
    // One weight loop for both budgets; weights as 4-bit nibbles.
    let lmax = select(15.0, 7.0, small);
    let dir = d1 - d0;
    let dd = dot(dir, dir);
    var s0 = 0u; var s1 = 0u;
    if (dd > 0.0) {
      let inv = lmax / dd;
      for (var k: u32 = 0u; k < 8u; k = k + 1u) {
        let w = fbits(clamp(floor(dot(vec3<f32>(pixels[k].xyz) - d0, dir) * inv + 0.5), 0.0, lmax), 15u);
        s0 = s0 | (w << (4u * k));
      }
      for (var k: u32 = 8u; k < 16u; k = k + 1u) {
        let w = fbits(clamp(floor(dot(vec3<f32>(pixels[k].xyz) - d0, dir) * inv + 0.5), 0.0, lmax), 15u);
        s1 = s1 | (w << (4u * (k - 8u)));
      }
    }
    if (small) {
      // Mode 0x053: plain 8-bit endpoints; the 3-bit weight stream is the
      // nibbles compacted (8 nibbles → 24 bits).
      var c0 = (s0 & 0x07070707u) | ((s0 & 0x70707070u) >> 1u);
      c0 = (c0 & 0x003F003Fu) | ((c0 & 0x3F003F00u) >> 2u);
      c0 = (c0 & 0x00000FFFu) | ((c0 & 0x0FFF0000u) >> 4u);
      var c1 = (s1 & 0x07070707u) | ((s1 & 0x70707070u) >> 1u);
      c1 = (c1 & 0x003F003Fu) | ((c1 & 0x3F003F00u) >> 2u);
      c1 = (c1 & 0x00000FFFu) | ((c1 & 0x0FFF0000u) >> 4u);
      w0 = 0x053u | (8u << 13u) | (r0.x << 17u) | (r1.x << 25u);
      w1 = (r1.x >> 7u) | (g0.x << 1u) | (g1.x << 9u) | (b0.x << 17u) | (b1.x << 25u);
      w2 = (b1.x >> 7u) | reverseBits(c1 >> 8u);
      w3 = reverseBits(c0 | (c1 << 24u));
    } else {
      // Mode 0x242: trit-ISE QUANT_192 endpoints (v0..v5 = R0 R1 G0 G1 B0
      // B1, 46 bits from bit 17: group 1 = v0..v4 with trit field T, group
      // 2 = v5 with its lone trit as 2 bits), 4-bit weights.
      let tg = trit_enc(r0.x >> 6u, r1.x >> 6u, g0.x >> 6u, g1.x >> 6u, b0.x >> 6u);
      w0 = 0x242u | (8u << 13u) | ((r0.x & 63u) << 17u) | ((tg & 3u) << 23u) | ((r1.x & 63u) << 25u) | (((tg >> 2u) & 1u) << 31u);
      w1 = ((tg >> 3u) & 1u) | ((g0.x & 63u) << 1u) | (((tg >> 4u) & 1u) << 7u) | ((g1.x & 63u) << 8u)
        | (((tg >> 5u) & 3u) << 14u) | ((b0.x & 63u) << 16u) | ((tg >> 7u) << 22u) | ((b1.x & 63u) << 23u)
        | ((b1.x >> 6u) << 29u);
      w2 = reverseBits(s1);
      w3 = reverseBits(s0);
    }
  } else {
    // ------------- Translucent: CEM 12, 2-bit weights, PCA seed + refit ----
    let mean = vec4<f32>(isum) * (1.0 / 16.0);

    // Fused LSQ fit seeded from the block's principal RGBA axis (4 power
    // iterations — the refit absorbs residual axis error) at the exact
    // projection extents. The refit is clamped to the block bbox: on
    // multi-cluster blocks the unconstrained solve extrapolates outside the
    // block's colours and the per-channel clamp would bend the hue.
    var seed0 = lo;
    var seed1 = hi;
    let axis = principal_axis4(&pixels, mean, vec4<f32>(hi - lo), 4u);
    if (dot(axis, axis) > 0.0) {
      var t_min: f32 = 1e30;
      var t_max: f32 = -1e30;
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let t = dot(vec4<f32>(pixels[k]) - mean, axis);
        t_min = min(t_min, t);
        t_max = max(t_max, t);
      }
      seed0 = fi4(clamp(round(mean + t_min * axis), vec4<f32>(0.0), vec4<f32>(255.0)));
      seed1 = fi4(clamp(round(mean + t_max * axis), vec4<f32>(0.0), vec4<f32>(255.0)));
    }
    var e0 = lo;
    var e1 = hi;
    var fitStream = 0u;
    var haveFitWeights = false;
    let r = proj_fit(&pixels, seed0, seed1);
    if (r.valid) {
      e0 = clamp(r.e0, lo, hi);
      e1 = clamp(r.e1, lo, hi);
      fitStream = r.wstream;
      haveFitWeights = true;
    }
    var swapped = false;
    if (e0.x + e0.y + e0.z > e1.x + e1.y + e1.z) {
      let tmp = e0; e0 = e1; e1 = tmp;
      swapped = true;
    }
    let E0 = vec4<u32>(e0);
    let E1 = vec4<u32>(e1);
    // Valid fits ship the fit-pass weights; the blue-contraction swap is a
    // full reflection w → 3−w = bitwise NOT of the packed stream.
    var s0 = 0u;
    if (haveFitWeights) {
      s0 = select(fitStream, ~fitStream, swapped);
    } else {
      let dir = vec4<f32>(e1 - e0);
      let dd = dot(dir, dir);
      let e0f = vec4<f32>(e0);
      if (dd > 0.0) {
        let inv = 3.0 / dd;
        for (var k: u32 = 0u; k < 16u; k = k + 1u) {
          let w = fbits(clamp(floor(dot(vec4<f32>(pixels[k]) - e0f, dir) * inv + 0.5), 0.0, 3.0), 3u);
          s0 = s0 | (w << (2u * k));
        }
      }
    }
    // Mode 0x042, CEM 12 @13, endpoints R0 R1 G0 G1 B0 B1 A0 A1 from 17.
    w0 = 0x042u | (12u << 13u) | (E0.x << 17u) | (E1.x << 25u);
    w1 = (E1.x >> 7u) | (E0.y << 1u) | (E1.y << 9u) | (E0.z << 17u) | (E1.z << 25u);
    w2 = (E1.z >> 7u) | (E0.w << 1u) | (E1.w << 9u);
    w3 = reverseBits(s0);
  }

  let out = block_index * 4u;
  dst[out + 0u] = w0;
  dst[out + 1u] = w1;
  dst[out + 2u] = w2;
  dst[out + 3u] = w3;
}
`,fa=`// astc4x4 encoder — f16 variant (requires the shader-f16 feature). Same
// algorithm as the f32 fallback in astc4x4.wgsl, with the projection / fit
// math in f16:
//
//   • THREE block classes, picked per block from the loaded pixels (the
//     ASTC bit budget trades endpoint bits against weight bits, so a block
//     only pays for the channels it uses):
//       gray + opaque → CEM 0  (luminance), 5-bit weights, mode 0x253
//       opaque        → CEM 8  (RGB), two budgets:
//                         span > 12  → QUANT_192 endpoints + 4-bit
//                                      weights (QUANT_16), mode 0x242
//                         span ≤ 12  → QUANT_256 endpoints + 3-bit
//                                      weights (QUANT_8), mode 0x053
//       translucent   → CEM 12 (RGBA), 2-bit weights, mode 0x042
//     "gray" = every texel R == G == B exactly (f16 equality is exact for
//     8-bit sources), "opaque" = every texel A == 1. Every class fills the
//     128-bit block; the old opaque layout (8-bit endpoints + 3-bit weights
//     for every block) left 15 bits unused.
//   • OPAQUE BUDGETS. 16 weight levels need QUANT_192 endpoints (46 bits)
//     to fit — trit-ISE coded, 1/4 of the 8-bit values fall on excluded
//     slots and round to a neighbour. On wide blocks the finer weights win
//     by far (+0.6..1.2 dB on photographic colour); when the block's colour
//     span is small the endpoint error dominates instead (the weight error
//     scales with the span, the endpoint error doesn't), and exact 8-bit
//     endpoints with 8 levels win (the 12-level threshold was swept:
//     8/12/16/24 on the /eval corpus). Both budgets share ONE weight loop
//     (weights accumulate as 4-bit nibbles; the 3-bit stream is compacted
//     afterwards) — two loops measured ~8% slower on mixed warps.
//   • The opaque path runs in 3-channel math (alpha is constant): the dead
//     4th lane in the covariance, power iteration, extents and weight
//     loops cost ~10% of the kernel. Opaque endpoints are the PCA extents
//     (8 power iterations; 6 measured −0.1 dB on normal maps), bbox-clamped
//     — no LSQ refit: with 8–16 weight levels a converged axis carries the
//     quality.
//   • QUANT_16 weight levels are not uniform (0 4 8 12 17 21 25 29 35 …);
//     the weights are the uniformly rounded projection anyway — the exact
//     nearest-level mapping measured +0.03..0.06 dB for +15% GPU.
//   • The GRAY path is scalar — no covariance, no power iteration — in
//     [0,255]-integer f16 math (exact endpoints, and 64/span ≤ 64 never
//     overflows f16, unlike a [0,1]-domain 1/dd).
//   • TRANSLUCENT blocks: PCA seed (4 power iterations) → fused projection
//     + LSQ refit (the 4-level grid is coarse enough to need it, and the fit
//     pulls the line through the dominant cluster of multi-cluster blocks)
//     → the fit-pass weights are shipped without a reprojection. A
//     3-bit-weight + QUANT_192 translucent budget measured +1.5 dB on
//     translucent content but +10..20% GPU there — not taken.
//   • f16 range: projection directions are pre-scaled by 32 — a shallow
//     block (endpoints ~1/255 apart) has dd ≈ 1.5e-5, where L/dd overflows
//     f16 (max 65504) and the projection dots go subnormal, turning weights
//     and the refit to garbage (banding on smooth gradients). Scaled, every
//     intermediate stays in f16's normal range (worst case, 16 levels:
//     inv = 480/0.0157 ≈ 3.1e4).
//   • Endpoint ordering (the blue-contraction rule: sum(e0.rgb) must not
//     exceed sum(e1.rgb), compared on the UNQUANTISED values) is applied
//     BEFORE the weight pass, so no weight-reflection pass is needed.
//   • Weight streams are accumulated LSB-first into u32 words and placed
//     into the block's reversed-bit-order field with reverseBits() —
//     stream bit q lives at block bit 127 − q.
//
// BLOCK LAYOUTS + ISE: see astc4x4_ref.ts (single partition, CEM 0/8/12,
// trit-ISE QUANT_192 endpoints, plain-bit weights, block modes
// 0x253/0x242/0x053/0x042).
//
// The host selects this module only when the device reports shader-f16,
// falling back to astc4x4.wgsl otherwise.
enable f16;
alias h = f16;
alias h3 = vec3<f16>;
alias h4 = vec4<f16>;
struct Params { blocks_x: u32, blocks_y: u32, width: u32, height: u32, y0: u32, };
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x (or masked, for small
// fields). WGSL's u32(float) is a SATURATING conversion (compares + selects
// around the convert): the per-texel weight conversions alone cost ~1.5% GPU.
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn hbits(x: f16, mask: u32) -> u32 {
  return bitcast<u32>(f32(x) + MAGIC) & mask;
}
fn fu(x: f32) -> u32 {
  return bitcast<u32>(x + MAGIC) ^ MAGIC_BITS;
}
fn fu3(x: vec3<f32>) -> vec3<u32> {
  return bitcast<vec3<u32>>(x + MAGIC) ^ vec3<u32>(MAGIC_BITS);
}
fn fu4(x: vec4<f32>) -> vec4<u32> {
  return bitcast<vec4<u32>>(x + MAGIC) ^ vec4<u32>(MAGIC_BITS);
}

// Fused projection + least-squares refit against the 4-level QUANT_4
// palette (translucent blocks). Returns the refit endpoints and the
// projection's packed weight stream.
struct Fit { e0: h4, e1: h4, valid: bool, wstream: u32 };
fn proj_fit(pix: ptr<function, array<h4, 16>>, e0: h4, e1: h4) -> Fit {
  var out: Fit;
  out.valid = false;
  out.wstream = 0u;
  // Spans below ~0.7 of an 8-bit step (dd₃₂ < 0.008, possible only for
  // non-8-bit sources) are treated as flat.
  let dir = (e1 - e0) * h(32.0);
  let dd = dot(dir, dir);
  if (dd < h(0.008)) { return out; }
  let inv = h(96.0) / dd; // 32·3/dd₃₂ ≡ 3/dd
  var sAA = h(0.0); var sBB = h(0.0); var sAB = h(0.0);
  var sAV = h4(0.0); var sBV = h4(0.0);
  var s_min = h(3.0); var s_max = h(0.0);
  // Value sums accumulate v − e0 (the basis is affine, a + b = 1, so the fit
  // commutes with the shift): accumulators scale with the block span, keeping
  // f16 rounding a fraction of the span instead of ±1 level at high absolute
  // values.
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let vr = (*pix)[k] - e0;
    let s = clamp(floor(dot(vr, dir) * inv + h(0.5)), h(0.0), h(3.0));
    out.wstream = out.wstream | (hbits(s, 3u) << (2u * k));
    s_min = min(s_min, s); s_max = max(s_max, s);
    let b = s * h(1.0 / 3.0);
    let a = h(1.0) - b;
    sAA = sAA + a * a; sBB = sBB + b * b; sAB = sAB + a * b;
    sAV = sAV + a * vr; sBV = sBV + b * vr;
  }
  // Rank-1 guard: if every pixel projects to ONE level the system is
  // singular — det/numerators are pure f16 rounding noise. With ≥2 distinct
  // levels det = Σ_i<j (b_j − b_i)² ≥ 15·(1/3)² ≈ 1.67 — 0.5 separates
  // cleanly.
  if (s_min == s_max) { return out; }
  let det = sAA * sBB - sAB * sAB;
  if (abs(det) < h(0.5)) { return out; }
  out.e0 = clamp(e0 + (sBB * sAV - sAB * sBV) / det, h4(0.0), h4(1.0));
  out.e1 = clamp(e0 + (sAA * sBV - sAB * sAV) / det, h4(0.0), h4(1.0));
  out.valid = true;
  return out;
}

// ISE trit-block encoder: 5 trits → the 8-bit T field (the inverse of the
// spec's trit-block decode; all 243 tuples round-trip — see the ref tests).
fn trit_enc(t0: u32, t1: u32, t2: u32, t3: u32, t4: u32) -> u32 {
  let c = select(select((t2 << 4u) | (t1 << 2u) | t0, (t1 << 4u) | (t0 << 2u) | 3u, t2 == 2u), 12u | t0, t2 == 2u && t1 == 2u);
  return select(select((t4 << 7u) | (t3 << 5u) | c, (t3 << 7u) | 96u | c, t4 == 2u), ((c >> 2u) << 5u) | 28u | (c & 3u), t3 == 2u && t4 == 2u);
}

// Nearest QUANT_192 endpoint (one trit + 6 bits) to x ∈ [0,255]. The 192
// unquantised levels are every value ≤ 127 that is not ≡ 3 (mod 4), plus
// their mirror images 255 − u above: lower-half value u = 4q + t (t < 3)
// is ISE value trit t, bits q << 1; the upper half sets bit 0 (the spec's
// A-mask inversion). A value that falls on an excluded slot moves to the
// nearer representable neighbour (a fixed direction instead costs up to
// 0.4 dB on smooth content). Returns (ISE value = trit·64 + bits, level).
fn q192(x: f32) -> vec2<u32> {
  let v = fu(clamp(floor(x + 0.5), 0.0, 255.0));
  let up = v > 127u;
  var u = select(v, 255u - v, up);
  if ((u & 3u) == 3u) {
    let xu = select(x, 255.0 - x, up);
    u = select(u - 1u, u + 1u, xu > f32(u) && u < 127u);
  }
  return vec2<u32>(((u & 3u) << 6u) | ((u >> 2u) << 1u) | u32(up), select(u, 255u - u, up));
}

fn q8(e: h4) -> vec4<u32> {
  return fu4(vec4<f32>(clamp(floor(e * h(255.0) + h(0.5)), h4(0.0), h4(255.0))));
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) { return; }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);
  let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);

  // Load pass. gd tracks the largest chroma deviation — 0 iff the block is
  // exactly grayscale (equal 8-bit channels convert to identical f16s).
  var pix: array<h4, 16>;
  var lo = h4(1.0);
  var hi = h4(0.0);
  var mean = h4(0.0);
  var gd = h(0.0);
  for (var i: u32 = 0u; i < 16u; i = i + 1u) {
    let p = clamp(base + vec2<i32>(i32(i & 3u), i32(i >> 2u)), vec2<i32>(0), mx);
    let px = h4(textureLoad(src_tex, p, 0));
    pix[i] = px; lo = min(lo, px); hi = max(hi, px);
    mean = mean + px;
    gd = max(gd, max(abs(px.x - px.y), abs(px.x - px.z)));
  }
  mean = mean * h(1.0 / 16.0);
  let opaque = lo.w == h(1.0);

  var w0: u32; var w1: u32; var w2: u32; var w3: u32;

  if (opaque && gd == h(0.0)) {
    // ---------------- Luminance path: CEM 0, 5-bit weights ----------------
    // Scalar [0,255]-integer domain. Endpoints at the exact extremes (the
    // 8-bit values round-trip f16 exactly); 32 palette levels make an LSQ
    // refit unnecessary.
    let L0 = hbits(floor(lo.x * h(255.0) + h(0.5)), 255u);
    let L1 = hbits(floor(hi.x * h(255.0) + h(0.5)), 255u);
    var s0 = 0u; var s1 = 0u; var s2 = 0u;
    if (L1 > L0) {
      let l0f = h(f32(L0));
      let sc = h(64.0) / h(f32(L1 - L0)); // span ≥ 1 → sc ≤ 64, no overflow
      // Exact nearest entry of the QUANT_32 grid: unq = 2w for w ≤ 15,
      // 2w + 2 for w ≥ 16 (the grid has a 4-wide gap at the middle, so
      // uniform rounding is wrong there). Evaluate the best candidate of
      // each half and keep the closer.
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let v = floor(pix[k].x * h(255.0) + h(0.5)) - l0f; // exact integer
        let u = clamp(v * sc, h(0.0), h(64.0));
        let wlo = clamp(floor(u * h(0.5) + h(0.5)), h(0.0), h(15.0));
        let whi = clamp(floor((u - h(2.0)) * h(0.5) + h(0.5)), h(16.0), h(31.0));
        let pick = abs(u - wlo * h(2.0)) <= abs(u - (whi * h(2.0) + h(2.0)));
        let w = hbits(select(whi, wlo, pick), 31u);
        // Stream bit q = 5k + j; straddles handled with constant shifts.
        let off = 5u * k;
        if (off < 28u) { s0 = s0 | (w << off); }
        else if (off == 30u) { s0 = s0 | (w << 30u); s1 = s1 | (w >> 2u); }
        else if (off < 60u) { s1 = s1 | (w << (off - 32u)); }
        else if (off == 60u) { s1 = s1 | (w << 28u); s2 = s2 | (w >> 4u); }
        else { s2 = s2 | (w << (off - 64u)); }
      }
    }
    // Mode 0x253, partitions−1 = 0, CEM 0, L0 @17, L1 @25 (top bit spills
    // into w1 bit 0); stream word q∈[0,31] → block bits 127…96 via
    // reverseBits, q∈[32,63] → 95…64, q∈[64,79] → 63…48.
    w0 = 0x253u | (L0 << 17u) | (L1 << 25u);
    w1 = (L1 >> 7u) | reverseBits(s2);
    w2 = reverseBits(s1);
    w3 = reverseBits(s0);
  } else if (opaque) {
    // ------------- Opaque colour: CEM 8, two bit budgets (header) -------------
    // 3-channel math throughout (alpha is constant 1 here, so a 4-lane
    // pass would carry a dead lane through the covariance, iteration,
    // extents and weight loops).
    //
    // Seed endpoints from the block's principal colour axis (covariance
    // power-iteration, seeded with the bbox diagonal). The bbox diagonal is
    // sign-blind: on anti-correlated channels (normal maps, hue edges) it
    // points across the data instead of along it. Deviations are
    // pre-scaled ×16 so covariance entries for shallow blocks stay in f16's
    // normal range (span ~1/255 → d² ≈ 1e-3) while full-range sums stay
    // ≤4096; the iteration renormalises by the max component (a plain
    // length() of the matvec output could overflow f16), so only the
    // direction survives.
    let lo3 = lo.xyz;
    let hi3 = hi.xyz;
    let mean3 = mean.xyz;
    var c0v = h3(0.0);
    var c1v = h3(0.0);
    var c2v = h3(0.0);
    for (var k: u32 = 0u; k < 16u; k = k + 1u) {
      let d = (pix[k].xyz - mean3) * h(16.0);
      c0v = c0v + d.x * d;
      c1v = c1v + d.y * d;
      c2v = c2v + d.z * d;
    }
    var seed_lo = lo3;
    var seed_hi = hi3;
    var axis = hi3 - lo3;
    var axis_ok = true;
    // 8 iterations: the axis IS the endpoint quality here (no refit).
    for (var it: u32 = 0u; it < 8u; it = it + 1u) {
      let nv = h3(dot(c0v, axis), dot(c1v, axis), dot(c2v, axis));
      let m = max(max(abs(nv.x), abs(nv.y)), abs(nv.z));
      if (m < h(1e-4)) { axis_ok = false; break; }
      axis = nv / m;
    }
    if (axis_ok) {
      axis = axis / length(axis);
      var t_min = h(4.0);
      var t_max = h(-4.0);
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let t = dot(pix[k].xyz - mean3, axis);
        t_min = min(t_min, t);
        t_max = max(t_max, t);
      }
      seed_lo = mean3 + t_min * axis;
      seed_hi = mean3 + t_max * axis;
    }
    // Endpoints: the PCA extents, bbox-clamped (on multi-cluster blocks the
    // axis extents overshoot the data per channel and would decode to
    // colours that exist nowhere in the block).
    let x0 = vec3<f32>(clamp(seed_lo, lo3, hi3)) * 255.0;
    let x1 = vec3<f32>(clamp(seed_hi, lo3, hi3)) * 255.0;
    // Bit budget: span ≤ 12 → exact QUANT_256 endpoints + 8 weight levels
    // (mode 0x053), wider → QUANT_192 endpoints + 16 levels (mode 0x242).
    let span3 = hi3 - lo3;
    let small = max(max(span3.x, span3.y), span3.z) <= h(12.0 / 255.0);
    var r0: vec2<u32>; var g0: vec2<u32>; var b0: vec2<u32>;
    var r1: vec2<u32>; var g1: vec2<u32>; var b1: vec2<u32>;
    if (small) {
      let e0 = fu3(clamp(floor(x0 + 0.5), vec3<f32>(0.0), vec3<f32>(255.0)));
      let e1 = fu3(clamp(floor(x1 + 0.5), vec3<f32>(0.0), vec3<f32>(255.0)));
      r0 = vec2<u32>(e0.x); g0 = vec2<u32>(e0.y); b0 = vec2<u32>(e0.z);
      r1 = vec2<u32>(e1.x); g1 = vec2<u32>(e1.y); b1 = vec2<u32>(e1.z);
    } else {
      r0 = q192(x0.x); g0 = q192(x0.y); b0 = q192(x0.z);
      r1 = q192(x1.x); g1 = q192(x1.y); b1 = q192(x1.z);
    }
    // Blue-contraction ordering on the UNQUANTISED levels, before the
    // weight pass so the weights come out oriented (no reflection).
    if (r0.y + g0.y + b0.y > r1.y + g1.y + b1.y) {
      let tr = r0; r0 = r1; r1 = tr;
      let tg = g0; g0 = g1; g1 = tg;
      let tb = b0; b0 = b1; b1 = tb;
    }
    let d0 = h3(vec3<f32>(vec3<u32>(r0.y, g0.y, b0.y))) * h(1.0 / 255.0);
    let d1 = h3(vec3<f32>(vec3<u32>(r1.y, g1.y, b1.y))) * h(1.0 / 255.0);
    // Weight pass — ONE loop for both budgets (mixed warps would otherwise
    // run two): weights land as 4-bit nibbles, levels = 16 or 8. ×32
    // pre-scale as in the other formats (distinct levels are ≥1/255 apart,
    // so dd₃₂ ≥ 0.0157 and the flat threshold only catches identical ones).
    let lmax = select(h(15.0), h(7.0), small);
    let dir = (d1 - d0) * h(32.0);
    let dd = dot(dir, dir);
    var s0 = 0u; var s1 = 0u;
    if (dd >= h(0.008)) {
      let inv = lmax * h(32.0) / dd;
      for (var k: u32 = 0u; k < 8u; k = k + 1u) {
        let w = hbits(clamp(floor(dot(pix[k].xyz - d0, dir) * inv + h(0.5)), h(0.0), lmax), 15u);
        s0 = s0 | (w << (4u * k));
      }
      for (var k: u32 = 8u; k < 16u; k = k + 1u) {
        let w = hbits(clamp(floor(dot(pix[k].xyz - d0, dir) * inv + h(0.5)), h(0.0), lmax), 15u);
        s1 = s1 | (w << (4u * (k - 8u)));
      }
    }
    if (small) {
      // Mode 0x053: endpoints as plain bytes from bit 17; the 3-bit weight
      // stream (48 bits) is the nibbles compacted: 8 nibbles → 24 bits.
      var c0 = (s0 & 0x07070707u) | ((s0 & 0x70707070u) >> 1u);
      c0 = (c0 & 0x003F003Fu) | ((c0 & 0x3F003F00u) >> 2u);
      c0 = (c0 & 0x00000FFFu) | ((c0 & 0x0FFF0000u) >> 4u);
      var c1 = (s1 & 0x07070707u) | ((s1 & 0x70707070u) >> 1u);
      c1 = (c1 & 0x003F003Fu) | ((c1 & 0x3F003F00u) >> 2u);
      c1 = (c1 & 0x00000FFFu) | ((c1 & 0x0FFF0000u) >> 4u);
      w0 = 0x053u | (8u << 13u) | (r0.x << 17u) | (r1.x << 25u);
      w1 = (r1.x >> 7u) | (g0.x << 1u) | (g1.x << 9u) | (b0.x << 17u) | (b1.x << 25u);
      w2 = (b1.x >> 7u) | reverseBits(c1 >> 8u);
      w3 = reverseBits(c0 | (c1 << 24u));
    } else {
      // Mode 0x242, CEM 8 @13. Endpoint ISE (v0..v5 = R0 R1 G0 G1 B0 B1,
      // 46 bits from bit 17): group 1 = v0..v4 with trit field T, group 2 =
      // v5 with its lone trit as 2 bits (T of (t5,0,0,0,0) is t5 itself).
      // Weight stream bit q = 4k + j lives at block bit 127 − q.
      let tg = trit_enc(r0.x >> 6u, r1.x >> 6u, g0.x >> 6u, g1.x >> 6u, b0.x >> 6u);
      w0 = 0x242u | (8u << 13u) | ((r0.x & 63u) << 17u) | ((tg & 3u) << 23u) | ((r1.x & 63u) << 25u) | (((tg >> 2u) & 1u) << 31u);
      w1 = ((tg >> 3u) & 1u) | ((g0.x & 63u) << 1u) | (((tg >> 4u) & 1u) << 7u) | ((g1.x & 63u) << 8u)
        | (((tg >> 5u) & 3u) << 14u) | ((b0.x & 63u) << 16u) | ((tg >> 7u) << 22u) | ((b1.x & 63u) << 23u)
        | ((b1.x >> 6u) << 29u);
      w2 = reverseBits(s1);
      w3 = reverseBits(s0);
    }
  } else {
    // ------ Translucent: CEM 12, 2-bit weights, PCA seed + LSQ refit ------
    // Seed from the principal RGBA axis (covariance power iteration, bbox
    // diagonal start — sign-blind on anti-correlated channels, hence the
    // iteration). Deviations pre-scaled ×16 (f16 normal range for shallow
    // blocks, full-range sums ≤4096); renormalised by the max component.
    var c0v = h4(0.0);
    var c1v = h4(0.0);
    var c2v = h4(0.0);
    var c3v = h4(0.0);
    for (var k: u32 = 0u; k < 16u; k = k + 1u) {
      let d = (pix[k] - mean) * h(16.0);
      c0v = c0v + d.x * d;
      c1v = c1v + d.y * d;
      c2v = c2v + d.z * d;
      c3v = c3v + d.w * d;
    }
    var seed_lo = lo;
    var seed_hi = hi;
    var axis = hi - lo;
    var axis_ok = true;
    // 4 iterations: the refit absorbs residual axis error (4 more measured
    // 0.000 dB on the alpha card).
    for (var it: u32 = 0u; it < 4u; it = it + 1u) {
      let nv = h4(dot(c0v, axis), dot(c1v, axis), dot(c2v, axis), dot(c3v, axis));
      let m = max(max(abs(nv.x), abs(nv.y)), max(abs(nv.z), abs(nv.w)));
      if (m < h(1e-4)) { axis_ok = false; break; }
      axis = nv / m;
    }
    if (axis_ok) {
      axis = axis / length(axis);
      var t_min = h(4.0);
      var t_max = h(-4.0);
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let t = dot(pix[k] - mean, axis);
        t_min = min(t_min, t);
        t_max = max(t_max, t);
      }
      seed_lo = clamp(mean + t_min * axis, h4(0.0), h4(1.0));
      seed_hi = clamp(mean + t_max * axis, h4(0.0), h4(1.0));
    }
    // Refit result clamped to the block bbox: on multi-cluster blocks the
    // unconstrained solve extrapolates outside the block's colours and the
    // per-channel [0,1] clamp would bend the hue.
    var e0 = lo;
    var e1 = hi;
    var fitStream = 0u;
    var haveFitWeights = false;
    let r = proj_fit(&pix, seed_lo, seed_hi);
    if (r.valid) {
      e0 = clamp(r.e0, lo, hi);
      e1 = clamp(r.e1, lo, hi);
      fitStream = r.wstream;
      haveFitWeights = true;
    }
    var E0 = q8(e0);
    var E1 = q8(e1);
    var swapped = false;
    if (E0.x + E0.y + E0.z > E1.x + E1.y + E1.z) {
      let t = E0; E0 = E1; E1 = t;
      swapped = true;
    }
    // Valid fits ship the FIT-PASS weights instead of reprojecting (a whole
    // 16-pixel pass for −0.09 dB on the alpha card); the swap is a full
    // reflection w → 3 − w, i.e. bitwise NOT of the stream. Degenerate fits
    // reproject against the bbox endpoints.
    var s0 = 0u;
    if (haveFitWeights) {
      s0 = select(fitStream, ~fitStream, swapped);
    } else {
      let d0 = h4(vec4<f32>(E0)) * h(1.0 / 255.0);
      let d1 = h4(vec4<f32>(E1)) * h(1.0 / 255.0);
      let dir = (d1 - d0) * h(32.0);
      let dd = dot(dir, dir);
      if (dd >= h(0.008)) {
        let inv = h(96.0) / dd;
        for (var k: u32 = 0u; k < 16u; k = k + 1u) {
          let w = hbits(clamp(floor(dot(pix[k] - d0, dir) * inv + h(0.5)), h(0.0), h(3.0)), 3u);
          s0 = s0 | (w << (2u * k));
        }
      }
    }
    // Mode 0x042, CEM 12 @13, endpoints R0 R1 G0 G1 B0 B1 A0 A1 from 17.
    w0 = 0x042u | (12u << 13u) | (E0.x << 17u) | (E1.x << 25u);
    w1 = (E1.x >> 7u) | (E0.y << 1u) | (E1.y << 9u) | (E0.z << 17u) | (E1.z << 25u);
    w2 = (E1.z >> 7u) | (E0.w << 1u) | (E1.w << 9u);
    w3 = reverseBits(s0);
  }

  let o = bi * 4u;
  dst[o] = w0; dst[o + 1u] = w1; dst[o + 2u] = w2; dst[o + 3u] = w3;
}
`,pa=`// astc4x4 encoder for OPAQUE sources — f16 (requires the shader-f16 feature).
//
// The host selects this module instead of astc4x4_fast_f16.wgsl when the
// caller promises that every texel of the source has alpha 255 (see
// \`EncodeOptions.opaque\`; \`compressTexture\` derives the promise from the
// image file itself — JPEG, PNG without an alpha channel or tRNS chunk, WebP
// without alpha). It is the general kernel's algorithm restricted to the
// two opaque block classes, and produces blocks of the same quality (within
// 0.02 dB on real textures, +0.08 dB on the colour test card):
//
//       gray   → CEM 0 (luminance), 5-bit weights, mode 0x253
//       colour → CEM 8 (RGB): QUANT_192 endpoints + 4-bit weights (mode
//                0x242) when the block spans more than 12 levels, exact
//                8-bit endpoints + 3-bit weights (mode 0x053) otherwise
//
// (principal-axis endpoints from a covariance power iteration seeded with
// the largest-variance column, bbox-clamped; rounded-projection weights —
// astc4x4_fast_f16.wgsl documents the design measurements, astc4x4_ref.ts
// the block layouts and ISE.)
//
// What the promise buys is a different SHAPE, which is where the time goes
// on mobile GPUs:
//   • 12 texture fetches per block instead of 16: three channels × four
//     textureGather quads, no alpha. Adreno's cost is close to proportional
//     to the fetch count.
//   • No translucent path. The general kernel's RGBA covariance + refit is
//     the largest part of its code, and mobile shader compilers price the
//     WHOLE shader: with that path present the same colour-path code ran
//     up to 2× slower on Mali and 3× on Adreno (register allocation falls
//     off a cliff), whichever way the path was written.
//   • Quad-major data: the block is twelve vec4s (one per channel per 2×2
//     quad) held in registers, and every per-texel pass is four vec4
//     operations — no function-local texel array (a memory round trip per
//     access on Mali) and no 16-step loops.
// Per-dispatch compute time against the general kernel on the same opaque
// 1024² images (interleaved, same session):
//       Mali-G76 (Galaxy S10)   colour ×0.68–0.73   gray ×0.38–0.39
//       Adreno 620 (Pixel 5)    colour ×0.84–0.92   gray ×0.76
//       Apple M3                colour ×0.92–0.94   gray ×0.88
// The same quad-major rewrite of the general kernel (all three classes) did
// NOT pay: translucent content 1.3–2.2× slower on Mali and everything ~3×
// slower on Adreno — which is why this is a second module and not a
// replacement.
enable f16;
alias h = f16;
alias h3 = vec3<f16>;
alias h4 = vec4<f16>;
struct Params { blocks_x: u32, blocks_y: u32, width: u32, height: u32, y0: u32, };
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x (or masked, for small
// fields). WGSL's u32(float) is a SATURATING conversion (compares + selects
// around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn hbits(x: f16, mask: u32) -> u32 {
  return bitcast<u32>(f32(x) + MAGIC) & mask;
}
fn fu(x: f32) -> u32 {
  return bitcast<u32>(x + MAGIC) ^ MAGIC_BITS;
}
fn fu3(x: vec3<f32>) -> vec3<u32> {
  return bitcast<vec3<u32>>(x + MAGIC) ^ vec3<u32>(MAGIC_BITS);
}
fn hu2(x: vec2<f16>) -> vec2<u32> {
  return bitcast<vec2<u32>>(vec2<f32>(x) + MAGIC) ^ vec2<u32>(MAGIC_BITS);
}
fn hu4(x: h4) -> vec4<u32> {
  return bitcast<vec4<u32>>(vec4<f32>(x) + MAGIC) ^ vec4<u32>(MAGIC_BITS);
}

// Horizontal reductions of one quad.
fn hmin(v: h4) -> h { return min(min(v.x, v.y), min(v.z, v.w)); }
fn hmax(v: h4) -> h { return max(max(v.x, v.y), max(v.z, v.w)); }
fn hsum(v: h4) -> h { return (v.x + v.y) + (v.z + v.w); }

// One 2×2 quad, one vec4 per channel, in textureGather component order:
// x = (0,1), y = (1,1), z = (1,0), w = (0,0).
struct Quad { r: h4, g: h4, b: h4, };
// Edge blocks (sources whose size is not a multiple of 4): four texel loads
// clamped to the last real row / column, arranged like a gather.
fn load_quad(p: vec2<i32>, mx: vec2<i32>) -> Quad {
  let t00 = textureLoad(src_tex, min(p, mx), 0);
  let t10 = textureLoad(src_tex, min(p + vec2<i32>(1, 0), mx), 0);
  let t01 = textureLoad(src_tex, min(p + vec2<i32>(0, 1), mx), 0);
  let t11 = textureLoad(src_tex, min(p + vec2<i32>(1, 1), mx), 0);
  return Quad(
    h4(vec4<f32>(t01.r, t11.r, t10.r, t00.r)),
    h4(vec4<f32>(t01.g, t11.g, t10.g, t00.g)),
    h4(vec4<f32>(t01.b, t11.b, t10.b, t00.b)),
  );
}


// ISE trit-block encoder: 5 trits → the 8-bit T field (the inverse of the
// spec's trit-block decode; all 243 tuples round-trip — see the ref tests).
fn trit_enc(t0: u32, t1: u32, t2: u32, t3: u32, t4: u32) -> u32 {
  let c = select(select((t2 << 4u) | (t1 << 2u) | t0, (t1 << 4u) | (t0 << 2u) | 3u, t2 == 2u), 12u | t0, t2 == 2u && t1 == 2u);
  return select(select((t4 << 7u) | (t3 << 5u) | c, (t3 << 7u) | 96u | c, t4 == 2u), ((c >> 2u) << 5u) | 28u | (c & 3u), t3 == 2u && t4 == 2u);
}

// Nearest QUANT_192 endpoint (one trit + 6 bits) to x ∈ [0,255]. The 192
// unquantised levels are every value ≤ 127 that is not ≡ 3 (mod 4), plus
// their mirror images 255 − u above: lower-half value u = 4q + t (t < 3)
// is ISE value trit t, bits q << 1; the upper half sets bit 0 (the spec's
// A-mask inversion). A value that falls on an excluded slot moves to the
// nearer representable neighbour (a fixed direction instead costs up to
// 0.4 dB on smooth content). Returns (ISE value = trit·64 + bits, level).
fn q192(x: f32) -> vec2<u32> {
  let v = fu(clamp(floor(x + 0.5), 0.0, 255.0));
  let up = v > 127u;
  var u = select(v, 255u - v, up);
  if ((u & 3u) == 3u) {
    let xu = select(x, 255.0 - x, up);
    u = select(u - 1u, u + 1u, xu > f32(u) && u < 127u);
  }
  return vec2<u32>(((u & 3u) << 6u) | ((u >> 2u) << 1u) | u32(up), select(u, 255u - u, up));
}


// Luminance weights of one quad: exact nearest entry of the QUANT_32 grid
// (unq = 2w for w ≤ 15, 2w + 2 for w ≥ 16 — a 4-wide gap at the middle, so
// uniform rounding is wrong there): best candidate of each half, keep the
// closer.
fn wl(x: h4, l0f: h, sc: h) -> vec4<u32> {
  let v = floor(x * h(255.0) + h(0.5)) - l0f; // exact integers
  let u = clamp(v * sc, h4(0.0), h4(64.0));
  let wlo = clamp(floor(u * h(0.5) + h(0.5)), h4(0.0), h4(15.0));
  let whi = clamp(floor((u - h(2.0)) * h(0.5) + h(0.5)), h4(16.0), h4(31.0));
  let pick = abs(u - wlo * h(2.0)) <= abs(u - (whi * h(2.0) + h(2.0)));
  return hu4(select(whi, wlo, pick));
}

// Colour weights of one quad on the d0 → d0 + dir/32 line, packed as two
// bytes of 4-bit weights: x = texels (0,0),(1,0), y = texels (0,1),(1,1).
fn wq(r: h4, g: h4, b: h4, d0: h3, dir: h3, inv: h, lmax: h) -> vec2<u32> {
  let w = clamp(floor(((r - d0.x) * dir.x + (g - d0.y) * dir.y + (b - d0.z) * dir.z) * inv + h(0.5)), h4(0.0), h4(lmax));
  return hu2(vec2<f16>(w.w + w.z * h(16.0), w.x + w.y * h(16.0)));
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) { return; }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load pass: the block as four 2×2 quads per channel (cr0 = red of the
  // top-left quad; quad 1 = top-right, 2 = bottom-left, 3 = bottom-right).
  var cr0: h4; var cg0: h4; var cb0: h4;
  var cr1: h4; var cg1: h4; var cb1: h4;
  var cr2: h4; var cg2: h4; var cb2: h4;
  var cr3: h4; var cg3: h4; var cb3: h4;
  if (u32(base.x) + 4u <= params.width && u32(base.y) + 4u <= params.height) {
    let cc = (vec2<f32>(base) + vec2<f32>(1.0)) / vec2<f32>(textureDimensions(src_tex));
    cr0 = h4(textureGather(0, src_tex, smp, cc));
    cg0 = h4(textureGather(1, src_tex, smp, cc));
    cb0 = h4(textureGather(2, src_tex, smp, cc));
    cr1 = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)));
    cg1 = h4(textureGather(1, src_tex, smp, cc, vec2<i32>(2, 0)));
    cb1 = h4(textureGather(2, src_tex, smp, cc, vec2<i32>(2, 0)));
    cr2 = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)));
    cg2 = h4(textureGather(1, src_tex, smp, cc, vec2<i32>(0, 2)));
    cb2 = h4(textureGather(2, src_tex, smp, cc, vec2<i32>(0, 2)));
    cr3 = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)));
    cg3 = h4(textureGather(1, src_tex, smp, cc, vec2<i32>(2, 2)));
    cb3 = h4(textureGather(2, src_tex, smp, cc, vec2<i32>(2, 2)));
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    let q0 = load_quad(base + vec2<i32>(0, 0), mx); cr0 = q0.r; cg0 = q0.g; cb0 = q0.b;
    let q1 = load_quad(base + vec2<i32>(2, 0), mx); cr1 = q1.r; cg1 = q1.g; cb1 = q1.b;
    let q2 = load_quad(base + vec2<i32>(0, 2), mx); cr2 = q2.r; cg2 = q2.g; cb2 = q2.b;
    let q3 = load_quad(base + vec2<i32>(2, 2), mx); cr3 = q3.r; cg3 = q3.g; cb3 = q3.b;
  }
  let lo3 = h3(hmin(min(min(cr0, cr1), min(cr2, cr3))), hmin(min(min(cg0, cg1), min(cg2, cg3))), hmin(min(min(cb0, cb1), min(cb2, cb3))));
  let hi3 = h3(hmax(max(max(cr0, cr1), max(cr2, cr3))), hmax(max(max(cg0, cg1), max(cg2, cg3))), hmax(max(max(cb0, cb1), max(cb2, cb3))));
  // Exactly grayscale: R == G == B in every texel (equal 8-bit channels
  // convert to identical f16s).
  let gray = all(cr0 == cg0) && all(cr0 == cb0) && all(cr1 == cg1) && all(cr1 == cb1) && all(cr2 == cg2) && all(cr2 == cb2) && all(cr3 == cg3) && all(cr3 == cb3);

  var w0: u32; var w1: u32; var w2: u32; var w3: u32;

  if (gray) {
    // ---------------- Luminance path: CEM 0, 5-bit weights ----------------
    // Scalar [0,255]-integer domain. Endpoints at the exact extremes (the
    // 8-bit values round-trip f16 exactly); 32 palette levels make an LSQ
    // refit unnecessary.
    let L0 = hbits(floor(lo3.x * h(255.0) + h(0.5)), 255u);
    let L1 = hbits(floor(hi3.x * h(255.0) + h(0.5)), 255u);
    var s0 = 0u; var s1 = 0u; var s2 = 0u;
    if (L1 > L0) {
      let l0f = h(f32(L0));
      let sc = h(64.0) / h(f32(L1 - L0)); // span ≥ 1 → sc ≤ 64, no overflow
      let g0 = wl(cr0, l0f, sc); let g1 = wl(cr1, l0f, sc); let g2 = wl(cr2, l0f, sc); let g3 = wl(cr3, l0f, sc);
      // Stream bit q = 5k + j for texel k = 4y + x; quad components are
      // w = (0,0), z = (1,0), x = (0,1), y = (1,1).
      s0 = g0.w | (g0.z << 5u) | (g1.w << 10u) | (g1.z << 15u) | (g0.x << 20u) | (g0.y << 25u) | (g1.x << 30u);
      s1 = (g1.x >> 2u) | (g1.y << 3u) | (g2.w << 8u) | (g2.z << 13u) | (g3.w << 18u) | (g3.z << 23u) | (g2.x << 28u);
      s2 = (g2.x >> 4u) | (g2.y << 1u) | (g3.x << 6u) | (g3.y << 11u);
    }
    // Mode 0x253, partitions−1 = 0, CEM 0, L0 @17, L1 @25 (top bit spills
    // into w1 bit 0); stream word q∈[0,31] → block bits 127…96 via
    // reverseBits, q∈[32,63] → 95…64, q∈[64,79] → 63…48.
    w0 = 0x253u | (L0 << 17u) | (L1 << 25u);
    w1 = (L1 >> 7u) | reverseBits(s2);
    w2 = reverseBits(s1);
    w3 = reverseBits(s0);
  } else {
    // ------------- Colour: CEM 8, two bit budgets (header) -------------
    // Seed endpoints from the block's principal colour axis (covariance
    // power-iteration from the largest-variance column; the bbox diagonal
    // is sign-blind on anti-correlated channels). Deviations are
    // pre-scaled ×16 so covariance entries for shallow blocks stay in
    // f16's normal range (span ~1/255 → d² ≈ 1e-3) while full-range sums
    // stay ≤4096; the iteration renormalises by the max component (a
    // plain length() of the matvec output could overflow f16), so only the
    // direction survives.
    let mean3 = h3(hsum(((cr0 + cr1) + (cr2 + cr3))), hsum(((cg0 + cg1) + (cg2 + cg3))), hsum(((cb0 + cb1) + (cb2 + cb3)))) * h(1.0 / 16.0);
    let dr0 = (cr0 - mean3.x) * h(16.0); let dr1 = (cr1 - mean3.x) * h(16.0); let dr2 = (cr2 - mean3.x) * h(16.0); let dr3 = (cr3 - mean3.x) * h(16.0);
    let dg0 = (cg0 - mean3.y) * h(16.0); let dg1 = (cg1 - mean3.y) * h(16.0); let dg2 = (cg2 - mean3.y) * h(16.0); let dg3 = (cg3 - mean3.y) * h(16.0);
    let db0 = (cb0 - mean3.z) * h(16.0); let db1 = (cb1 - mean3.z) * h(16.0); let db2 = (cb2 - mean3.z) * h(16.0); let db3 = (cb3 - mean3.z) * h(16.0);
    let cxx = ((dot(dr0, dr0) + dot(dr1, dr1)) + (dot(dr2, dr2) + dot(dr3, dr3)));
    let cyy = ((dot(dg0, dg0) + dot(dg1, dg1)) + (dot(dg2, dg2) + dot(dg3, dg3)));
    let czz = ((dot(db0, db0) + dot(db1, db1)) + (dot(db2, db2) + dot(db3, db3)));
    let cxy = ((dot(dr0, dg0) + dot(dr1, dg1)) + (dot(dr2, dg2) + dot(dr3, dg3)));
    let cxz = ((dot(dr0, db0) + dot(dr1, db1)) + (dot(dr2, db2) + dot(dr3, db3)));
    let cyz = ((dot(dg0, db0) + dot(dg1, db1)) + (dot(dg2, db2) + dot(dg3, db3)));
    let c0v = h3(cxx, cxy, cxz);
    let c1v = h3(cxy, cyy, cyz);
    let c2v = h3(cxz, cyz, czz);
    var seed_lo = lo3;
    var seed_hi = hi3;
    // The seed column's largest entry is its diagonal one (|cov_ij| ≤
    // √(var_i·var_j) ≤ the largest variance), so dividing by it normalises
    // the seed the same way the iteration does. A zero variance everywhere
    // is a flat block: keep the bbox endpoints (lo == hi).
    let dmax = max(cxx, max(cyy, czz));
    var axis = c0v;
    if (cyy > cxx) { axis = c1v; }
    if (czz > max(cxx, cyy)) { axis = c2v; }
    axis = axis / max(dmax, h(1e-4));
    var axis_ok = dmax >= h(1e-4);
    // 6 iterations: the axis IS the endpoint quality here (no refit).
    for (var it: u32 = 0u; it < 6u; it = it + 1u) {
      let nv = h3(dot(c0v, axis), dot(c1v, axis), dot(c2v, axis));
      let m = max(max(abs(nv.x), abs(nv.y)), abs(nv.z));
      if (m < h(1e-4)) { axis_ok = false; break; }
      axis = nv / m;
    }
    if (axis_ok) {
      axis = axis / length(axis);
      // Extents along the axis, from the ×16 deviations.
      let t0 = dr0 * axis.x + dg0 * axis.y + db0 * axis.z; let t1 = dr1 * axis.x + dg1 * axis.y + db1 * axis.z; let t2 = dr2 * axis.x + dg2 * axis.y + db2 * axis.z; let t3 = dr3 * axis.x + dg3 * axis.y + db3 * axis.z;
      let t_min = hmin(min(min(t0, t1), min(t2, t3))) * h(1.0 / 16.0);
      let t_max = hmax(max(max(t0, t1), max(t2, t3))) * h(1.0 / 16.0);
      seed_lo = mean3 + t_min * axis;
      seed_hi = mean3 + t_max * axis;
    }
    // Endpoints: the PCA extents, bbox-clamped (on multi-cluster blocks the
    // axis extents overshoot the data per channel and would decode to
    // colours that exist nowhere in the block).
    let x0 = vec3<f32>(clamp(seed_lo, lo3, hi3)) * 255.0;
    let x1 = vec3<f32>(clamp(seed_hi, lo3, hi3)) * 255.0;
    // Bit budget: span ≤ 12 → exact QUANT_256 endpoints + 8 weight levels
    // (mode 0x053), wider → QUANT_192 endpoints + 16 levels (mode 0x242).
    let span3 = hi3 - lo3;
    let small = max(max(span3.x, span3.y), span3.z) <= h(12.0 / 255.0);
    var r0: vec2<u32>; var g0: vec2<u32>; var b0: vec2<u32>;
    var r1: vec2<u32>; var g1: vec2<u32>; var b1: vec2<u32>;
    if (small) {
      let e0 = fu3(clamp(floor(x0 + 0.5), vec3<f32>(0.0), vec3<f32>(255.0)));
      let e1 = fu3(clamp(floor(x1 + 0.5), vec3<f32>(0.0), vec3<f32>(255.0)));
      r0 = vec2<u32>(e0.x); g0 = vec2<u32>(e0.y); b0 = vec2<u32>(e0.z);
      r1 = vec2<u32>(e1.x); g1 = vec2<u32>(e1.y); b1 = vec2<u32>(e1.z);
    } else {
      r0 = q192(x0.x); g0 = q192(x0.y); b0 = q192(x0.z);
      r1 = q192(x1.x); g1 = q192(x1.y); b1 = q192(x1.z);
    }
    // Blue-contraction ordering on the UNQUANTISED levels, before the
    // weight pass so the weights come out oriented (no reflection).
    if (r0.y + g0.y + b0.y > r1.y + g1.y + b1.y) {
      let tr = r0; r0 = r1; r1 = tr;
      let tg = g0; g0 = g1; g1 = tg;
      let tb = b0; b0 = b1; b1 = tb;
    }
    let d0 = h3(vec3<f32>(vec3<u32>(r0.y, g0.y, b0.y))) * h(1.0 / 255.0);
    let d1 = h3(vec3<f32>(vec3<u32>(r1.y, g1.y, b1.y))) * h(1.0 / 255.0);
    // Weight pass — one code path for both budgets (mixed warps would
    // otherwise run two): weights land as 4-bit nibbles, levels = 16 or 8.
    // ×32 pre-scale as in the other formats (distinct levels are ≥1/255
    // apart, so dd₃₂ ≥ 0.0157 and the flat threshold only catches identical
    // ones).
    let lmax = select(h(15.0), h(7.0), small);
    let dir = (d1 - d0) * h(32.0);
    let dd = dot(dir, dir);
    var s0 = 0u; var s1 = 0u;
    if (dd >= h(0.008)) {
      let inv = lmax * h(32.0) / dd;
      let p0 = wq(cr0, cg0, cb0, d0, dir, inv, lmax); let p1 = wq(cr1, cg1, cb1, d0, dir, inv, lmax); let p2 = wq(cr2, cg2, cb2, d0, dir, inv, lmax); let p3 = wq(cr3, cg3, cb3, d0, dir, inv, lmax);
      // Texel k = 4y + x carries stream bits 4k…4k+3.
      s0 = p0.x | (p1.x << 8u) | (p0.y << 16u) | (p1.y << 24u);
      s1 = p2.x | (p3.x << 8u) | (p2.y << 16u) | (p3.y << 24u);
    }
    if (small) {
      // Mode 0x053: endpoints as plain bytes from bit 17; the 3-bit weight
      // stream (48 bits) is the nibbles compacted: 8 nibbles → 24 bits.
      var c0 = (s0 & 0x07070707u) | ((s0 & 0x70707070u) >> 1u);
      c0 = (c0 & 0x003F003Fu) | ((c0 & 0x3F003F00u) >> 2u);
      c0 = (c0 & 0x00000FFFu) | ((c0 & 0x0FFF0000u) >> 4u);
      var c1 = (s1 & 0x07070707u) | ((s1 & 0x70707070u) >> 1u);
      c1 = (c1 & 0x003F003Fu) | ((c1 & 0x3F003F00u) >> 2u);
      c1 = (c1 & 0x00000FFFu) | ((c1 & 0x0FFF0000u) >> 4u);
      w0 = 0x053u | (8u << 13u) | (r0.x << 17u) | (r1.x << 25u);
      w1 = (r1.x >> 7u) | (g0.x << 1u) | (g1.x << 9u) | (b0.x << 17u) | (b1.x << 25u);
      w2 = (b1.x >> 7u) | reverseBits(c1 >> 8u);
      w3 = reverseBits(c0 | (c1 << 24u));
    } else {
      // Mode 0x242, CEM 8 @13. Endpoint ISE (v0..v5 = R0 R1 G0 G1 B0 B1,
      // 46 bits from bit 17): group 1 = v0..v4 with trit field T, group 2 =
      // v5 with its lone trit as 2 bits (T of (t5,0,0,0,0) is t5 itself).
      // Weight stream bit q = 4k + j lives at block bit 127 − q.
      let tg = trit_enc(r0.x >> 6u, r1.x >> 6u, g0.x >> 6u, g1.x >> 6u, b0.x >> 6u);
      w0 = 0x242u | (8u << 13u) | ((r0.x & 63u) << 17u) | ((tg & 3u) << 23u) | ((r1.x & 63u) << 25u) | (((tg >> 2u) & 1u) << 31u);
      w1 = ((tg >> 3u) & 1u) | ((g0.x & 63u) << 1u) | (((tg >> 4u) & 1u) << 7u) | ((g1.x & 63u) << 8u)
        | (((tg >> 5u) & 3u) << 14u) | ((b0.x & 63u) << 16u) | ((tg >> 7u) << 22u) | ((b1.x & 63u) << 23u)
        | ((b1.x >> 6u) << 29u);
      w2 = reverseBits(s1);
      w3 = reverseBits(s0);
    }
  }

  let o = bi * 4u;
  dst[o] = w0; dst[o + 1u] = w1; dst[o + 2u] = w2; dst[o + 3u] = w3;
}
`,ma=class extends Qi{static requiredFeature=Bi.ASTC;static textureFormats=[Z.ASTC_4x4,Z.ASTC_4x4_SRGB];get label(){return`astc4x4`}get bytesPerBlock(){return 16}get supportsSrgb(){return!0}wgslSource(){return da}wgslSourceFastF16(){return fa}wgslSourceOpaqueF16(){return pa}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`astc-4x4-unorm-srgb`:`astc-4x4-unorm`}},ha=`// ETC2 RGB8 compute shader encoder.
//
// Each invocation encodes one 4x4 pixel block into an 8-byte ETC2 RGB8 block
// written as 2 x u32 into the destination storage buffer. ETC2 blocks are
// big-endian on the wire (byte 0 = bits 63..56), so both words are byte-
// swapped on the way out. This is the f32 fallback; the f16 module
// (etc2_fast_f16.wgsl) is an EXACT-VALUE port of it — byte-identical where
// the sampler's unorm→float conversion is exact; see its header.
//
// ALGORITHM — scalar-luma selection:
//
//   • The ETC1 modifier is a SCALAR shift along (1,1,1), so per texel
//     err(m) = ||e||² − 2mD + 3m² with D = luma(p) − luma(base), where
//     luma(x) = x.r+x.g+x.b. Selection therefore needs only |D| threshold
//     tests, and Σ||e||² per subblock is O(1) from the quadrant sums. The
//     block-constant Σ||p||² is dropped from EVERY estimate (ETC1 flips and
//     planar alike): only differences between estimates are ever used.
//     The estimate is exact for unclamped decode and an upper bound on the
//     true clamped error.
//   • Loads: 4 textureGather quads × R,G,B for interior blocks (the gather
//     point, normalised by the PHYSICAL texture size, sits exactly between
//     the quad's texel centres, the other three quads by constant texel
//     offsets; interior quads never touch the zeroed padding strip). Blocks
//     straddling the edge of a non-multiple-of-4 image build the same quads
//     from clamped per-texel loads — never a runtime-indexed loop: one that
//     wrote col[x][y]/qsum[q] cost ~2% on EVERY block. Lumas are kept as 4
//     COLUMN vectors — wire pixel order is x·4 + y — so both flips' half-
//     blocks and the index packing use only constant indexing.
//   • Channel sums stay in the sampler's UNIT domain: the ×255 lives in
//     the constants that consume them (quantisers, estimates), not in 48
//     per-texel multiplies (−3..4% GPU). Lumas are exact integers (one FMA
//     chain per texel). The unit sums carry f32 rounding noise, which only
//     moves exact decision ties (quality-neutral: ~0.1-0.5% of colour
//     blocks change bytes, ΔPSNR ±0.001 dB); the gray path, where the two
//     flips often tie exactly, rounds its five scalars back to integers
//     and stays byte-identical to the integer-domain form.
//   • Flip preselect, O(1): per subblock the residual after continuous luma
//     modulation is within-variance − κ·(luma variance)/3, κ = 0.9. κ = 1
//     is the exact chroma residual; keeping a tenth of the luma variance
//     prefers the split with less luma spread for the 4-level tables to
//     cover (+0.07-0.10 dB on photo colour vs κ = 1, free). Only the chosen
//     flip is searched. Evaluated in half-difference form (only the two
//     halves' difference varies between flips; −1..2% GPU).
//   • Exactly-gray blocks (R = G = B in every texel, tested on the raw
//     gathers before any luma or sum is formed; their lumas and sums then
//     come from R alone — a third of the load-side ALU, −4..5% on gray
//     maps) have no chroma to steer the preselect, so both flips
//     are scored — worth ~0.3 dB on roughness/AO content over any O(1)
//     proxy tried (luma variance, luma range, squared range all land at
//     −0.30 dB; deciding the flip on the cover table's score alone loses
//     0.3-0.5 dB). They use a one-channel copy of the fit (fit_gray), the
//     second flip is a separate straight-line call (the older
//     single-call-site loop cost 7-9% even on colour content that never ran
//     its second iteration), and their planar solve runs on two channels:
//     R and B share the 6-bit code, G takes the 7-bit one (−4..5% on gray
//     maps).
//     Widening the second evaluation to chroma near-ties (the previous
//     rule) cost 12-25% on colour textures through warp divergence for
//     ≤ 0.015 dB.
//   • Table search is pruned to two candidates — the table whose LARGE
//     magnitude covers max|D| and its lower neighbour (outlier hedge).
//     One candidate loses ~0.7-2.9 dB; all eight gain ≤ 0.05 dB. Scores use
//     the min form: per texel min(a3² − 2·a3·ad, b3² − 2·b3·ad) is the
//     threshold rule exactly, summed as an |x| form (see table_score). A flip's
//     two subblocks are searched together (sb_pair): the lower-neighbour
//     scores sit behind ONE branch, skipped when both covers are table 0 —
//     then the lower neighbour IS the cover table. Smooth content skips it
//     wholesale (−9..16% on displacement maps at 2K/4K); a per-subblock
//     branch cost 2-4% on noisy content by splitting the score pair.
//   • NO base refit (worth ~0.2 dB on photo colour for ≥ 13% GPU).
//   • PLANAR runs unconditionally: the LSQ solve is O(1) from the block sum
//     and the first moments Σx·p, Σy·p (the Gram inverse of the fixed
//     sample positions is a constant; folding it into fewer coefficients
//     saved ~1% but resolved rounding ties unlike the CPU mirror on ~9% of
//     the colour card's blocks), and its residual is the closed form
//     −2·θ·rhs + θᵀGθ evaluated with the QUANTISED, clamped corners —
//     clamp-aware, which a continuous-corner estimate is not. Gating the
//     quantised evaluation on the continuous plane's residual (an exact
//     lower bound) is byte-identical but measured 0-1%: ~half the warps
//     still hold a block that needs it.
//   • T and H modes are decoded by hardware but never emitted — their win
//     is limited to two-chroma-cluster blocks and needs a clustering pass.
//
// Numeric notes: every m3 in A3/B3 is divisible by 3 so m = m3/3 is exact;
// the table-search terms are integer sums held exactly in f32 (< 2^24).

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<vec2<u32>>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

const A3  = array<f32, 8>(6.0, 15.0, 27.0, 39.0, 54.0, 72.0, 99.0, 141.0);
const B3  = array<f32, 8>(24.0, 51.0, 87.0, 126.0, 180.0, 240.0, 318.0, 549.0);
const THR = array<f32, 8>(15.0, 33.0, 57.0, 82.5, 117.0, 156.0, 208.5, 345.0);

// Planar's closed-form estimate models the QUANTISED corners exactly; only
// decode's floor-rounding (±½ per sample) is unmodelled. This small bias
// keeps near-ties on the predictable ETC1 side.
const PLANAR_FUDGE = 8.0;
// Fraction of the luma variance the flip preselect treats as absorbed.
const KAPPA = 0.9;
const ONE3 = vec3<f32>(1.0);
const ONE4 = vec4<f32>(1.0);
// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x, and a left shift by
// >= 8 drops the exponent bits on its own. WGSL's u32(f32) is a SATURATING
// conversion (compares + selects around the convert): packing's 15 of them
// cost ~2.5% GPU.
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;

fn bswap(x: u32) -> u32 {
  let t = ((x & 0x00ff00ffu) << 8u) | ((x >> 8u) & 0x00ff00ffu);
  return (t << 16u) | (t >> 16u);
}

fn max4(v: vec4<f32>) -> f32 {
  return max(max(v.x, v.y), max(v.z, v.w));
}

// Base colours from subblock SUMS (8 texels each, unit domain: 31·255/2040
// = 3.875, 15·255/2040 = 1.875): codes (as floats) and their 8-bit
// expansions. Differential mode when the 5-bit codes are within
// the 3-bit delta range, else individual 4-bit. Expansions in float:
// (q<<3)|(q>>2) = floor(8.25·q) for 5 bits, (q<<4)|q = 17·q for 4 bits —
// the mode's codes are selected first, then expanded once. (The codes
// themselves must stay a select of q/i: recomputing floor(sum·k + 0.5)
// with a selected k could round differently from the q the diff test saw.)
struct Bases {
  c0: vec3<f32>,
  c1: vec3<f32>,
  b0: vec3<f32>,
  b1: vec3<f32>,
  diff: bool,
};
fn quantise_bases(sum0: vec3<f32>, sum1: vec3<f32>) -> Bases {
  let q0 = floor(sum0 * 3.875 + 0.5);
  let q1 = floor(sum1 * 3.875 + 0.5);
  let d = q1 - q0;
  var o: Bases;
  o.diff = all(d >= vec3<f32>(-4.0)) && all(d <= vec3<f32>(3.0));
  let i0 = floor(sum0 * 1.875 + 0.5);
  let i1 = floor(sum1 * 1.875 + 0.5);
  o.c0 = select(i0, q0, o.diff);
  o.c1 = select(i1, q1, o.diff);
  let k = select(17.0, 8.25, o.diff);
  o.b0 = floor(o.c0 * k);
  o.b1 = floor(o.c1 * k);
  return o;
}

// Subblock error (×3) of table t under the threshold rule, in min form:
// per texel min(a3² − 2·a3·ad, b3² − 2·b3·ad) = (a3² − 2·a3·ad) + min(0, x)
// with x = (b3² − a3²) − 2·(b3 − a3)·ad. min(0, x) = (x − |x|)/2, and Σx
// and the a3 part both sum in closed form from sad = Σ ad, so per texel
// only one FMA and one |·| add remain (|·| is a free source modifier):
//   score = 4(a3² + b3²) − (a3 + b3)·sad − ½·Σ|x|
// All terms are integers (or halves) below 2^24 — exact in f32, identical
// to the per-texel min form (−2% GPU; −3% on gray maps, which search twice).
// One vec4 per table (DK = b3² − a3², DM = −2(b3 − a3), C0 = 4(a3² + b3²),
// C1 = −(a3 + b3)): every runtime-indexed lookup also pays a bounds clamp,
// so four scalar arrays cost ~1% more.
const TAB = array<vec4<f32>, 8>(
  vec4<f32>(540.0, -36.0, 2448.0, -30.0),
  vec4<f32>(2376.0, -72.0, 11304.0, -66.0),
  vec4<f32>(6840.0, -120.0, 33192.0, -114.0),
  vec4<f32>(14355.0, -174.0, 69588.0, -165.0),
  vec4<f32>(29484.0, -252.0, 141264.0, -234.0),
  vec4<f32>(52416.0, -336.0, 251136.0, -312.0),
  vec4<f32>(91323.0, -438.0, 443700.0, -417.0),
  vec4<f32>(281520.0, -816.0, 1285128.0, -690.0),
);
fn table_score(au: vec4<f32>, av: vec4<f32>, sad: f32, t: u32) -> f32 {
  let k = TAB[t];
  let xu = au * k.y + k.x;
  let xv = av * k.y + k.x;
  return fma(k.w, sad, k.z) - 0.5 * dot(abs(xu) + abs(xv), ONE4);
}

// Both subblocks of one flip (lumas u, v against base luma lb): cover
// tables and their scores, then the lower neighbours behind ONE branch —
// skipped when both covers are table 0 (the lower neighbour IS the cover
// table; smooth content), branch-free inside so the two scores interleave.
struct PairOut {
  t0: u32,
  t1: u32,
  acc: f32,
};
fn sb_pair(u0: vec4<f32>, v0: vec4<f32>, lbf0: f32, u1: vec4<f32>, v1: vec4<f32>, lbf1: f32) -> PairOut {
  let au0 = abs(u0 - lbf0);
  let av0 = abs(v0 - lbf0);
  let au1 = abs(u1 - lbf1);
  let av1 = abs(v1 - lbf1);
  let mx = vec2<f32>(max(max4(au0), max4(av0)), max(max4(au1), max4(av1)));
  let sad0 = dot(au0 + av0, ONE4);
  let sad1 = dot(au1 + av1, ONE4);
  // cover = #{B3[k] < mx : k < 7}, the first table whose large modifier
  // reaches mx — a binary search over the 7 thresholds.
  let s1 = mx > vec2<f32>(126.0);
  let s2 = mx > select(vec2<f32>(51.0), vec2<f32>(240.0), s1);
  let s3 = mx > select(select(vec2<f32>(24.0), vec2<f32>(87.0), s2), select(vec2<f32>(180.0), vec2<f32>(318.0), s2), s1);
  let cover = select(vec2<u32>(0u), vec2<u32>(4u), s1) + select(vec2<u32>(0u), vec2<u32>(2u), s2) + select(vec2<u32>(0u), vec2<u32>(1u), s3);
  let hi0 = table_score(au0, av0, sad0, cover.x);
  let hi1 = table_score(au1, av1, sad1, cover.y);
  var out: PairOut;
  out.t0 = cover.x;
  out.t1 = cover.y;
  out.acc = hi0 + hi1;
  if (any(cover != vec2<u32>(0u))) {
    let t_lo = max(cover, vec2<u32>(1u)) - vec2<u32>(1u);
    let lo0 = table_score(au0, av0, sad0, t_lo.x);
    let lo1 = table_score(au1, av1, sad1, t_lo.y);
    let w0 = lo0 <= hi0;
    let w1 = lo1 <= hi1;
    out.t0 = select(cover.x, t_lo.x, w0);
    out.t1 = select(cover.y, t_lo.y, w1);
    out.acc = select(hi0, lo0, w0) + select(hi1, lo1, w1);
  }
  return out;
}

// One flip's fit: base quantisation + table search, and its estimate
// (Σ||p||² omitted; sums in the unit domain, hence 2·255 = 510).
struct FlipFit {
  est: f32,
  bases: Bases,
  lb0: f32,
  lb1: f32,
  t0: u32,
  t1: u32,
};
fn fit_flip(
  s0u: vec4<f32>,
  s0v: vec4<f32>,
  s1u: vec4<f32>,
  s1v: vec4<f32>,
  sum0: vec3<f32>,
  sum1: vec3<f32>,
) -> FlipFit {
  var out: FlipFit;
  out.bases = quantise_bases(sum0, sum1);
  let b0 = out.bases.b0;
  let b1 = out.bases.b1;
  out.lb0 = b0.r + b0.g + b0.b;
  out.lb1 = b1.r + b1.g + b1.b;
  let pp = sb_pair(s0u, s0v, out.lb0, s1u, s1v, out.lb1);
  out.t0 = pp.t0;
  out.t1 = pp.t1;
  out.est = dot(b0, 8.0 * b0 - 510.0 * sum0) + dot(b1, 8.0 * b1 - 510.0 * sum1) + pp.acc * (1.0 / 3.0);
  return out;
}

// fit_flip for exactly-gray blocks (r = g = b): the same arithmetic on one
// channel; sum0/sum1 are one channel's subblock sums, as exact integers.
fn fit_gray(
  s0u: vec4<f32>,
  s0v: vec4<f32>,
  s1u: vec4<f32>,
  s1v: vec4<f32>,
  sum0: f32,
  sum1: f32,
) -> FlipFit {
  var out: FlipFit;
  let q0 = floor(sum0 * (31.0 / 2040.0) + 0.5);
  let q1 = floor(sum1 * (31.0 / 2040.0) + 0.5);
  let d = q1 - q0;
  let diff = d >= -4.0 && d <= 3.0;
  let i0 = floor(sum0 * (15.0 / 2040.0) + 0.5);
  let i1 = floor(sum1 * (15.0 / 2040.0) + 0.5);
  let c0 = select(i0, q0, diff);
  let c1 = select(i1, q1, diff);
  out.bases.diff = diff;
  out.bases.c0 = vec3<f32>(c0);
  out.bases.c1 = vec3<f32>(c1);
  let k = select(17.0, 8.25, diff);
  let b0 = floor(c0 * k);
  let b1 = floor(c1 * k);
  out.lb0 = 3.0 * b0;
  out.lb1 = 3.0 * b1;
  let pp = sb_pair(s0u, s0v, out.lb0, s1u, s1v, out.lb1);
  out.t0 = pp.t0;
  out.t1 = pp.t1;
  out.est = 3.0 * (b0 * (8.0 * b0 - 2.0 * sum0) + b1 * (8.0 * b1 - 2.0 * sum1)) + pp.acc * (1.0 / 3.0);
  return out;
}

// One gathered 2×2 quad: per-texel luma (gather order, exact 0..765),
// unit-domain channel sums, and the sums of its right column and bottom row
// (the planar moments' local parts). Gather order: w=(0,0) z=(1,0) x=(0,1)
// y=(1,1). \`gray\` (R = G = B in all four texels) is set by load_quad only.
struct Quad {
  l: vec4<f32>,
  s: vec3<f32>,
  right: vec3<f32>,
  bottom: vec3<f32>,
  gray: bool,
};
fn gather_quad(r: vec4<f32>, g: vec4<f32>, b: vec4<f32>) -> Quad {
  var o: Quad;
  o.l = fma(r, vec4<f32>(255.0), fma(g, vec4<f32>(255.0), b * 255.0));
  o.right = vec3<f32>(r.z + r.y, g.z + g.y, b.z + b.y);
  o.s = o.right + vec3<f32>(r.w + r.x, g.w + g.x, b.w + b.x);
  o.bottom = vec3<f32>(r.x + r.y, g.x + g.y, b.x + b.y);
  return o;
}

// Edge blocks: four clamped texel loads per quad, in gather order (the
// sums then carry the same unit-domain rounding as interior blocks).
fn load_quad(p: vec2<i32>, max_xy: vec2<i32>) -> Quad {
  let a = textureLoad(src_tex, min(p, max_xy), 0);
  let b = textureLoad(src_tex, min(p + vec2<i32>(1, 0), max_xy), 0);
  let c = textureLoad(src_tex, min(p + vec2<i32>(0, 1), max_xy), 0);
  let d = textureLoad(src_tex, min(p + vec2<i32>(1, 1), max_xy), 0);
  let r = vec4<f32>(c.r, d.r, b.r, a.r);
  let g = vec4<f32>(c.g, d.g, b.g, a.g);
  let bl = vec4<f32>(c.b, d.b, b.b, a.b);
  var o = gather_quad(r, g, bl);
  o.gray = all(r == g) && all(g == bl);
  return o;
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }

  let block_index = gid.y * params.blocks_x + gid.x;
  let base_xy = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Luma by column: col[x][y]. Quadrant q = (x >= 2) | (y >= 2) << 1.
  var col: array<vec4<f32>, 4>;
  var qsum: array<vec3<f32>, 4>;
  // Planar right-hand sides: Σ x·p and Σ y·p (all sums in the unit domain).
  var sxp = vec3<f32>(0.0);
  var syp = vec3<f32>(0.0);
  // Exactly gray (R = G = B in every texel): no chroma, so the gray path
  // below searches both flips on one channel, and R and B share their
  // planar solve (same 6-bit code) — only R (6-bit) and G (7-bit) remain.
  var gray: bool;
  if (u32(base_xy.x) + 4u <= params.width && u32(base_xy.y) + 4u <= params.height) {
    let inv = vec2<f32>(1.0) / vec2<f32>(textureDimensions(src_tex));
    let c0 = (vec2<f32>(base_xy) + 1.0) * inv;
    let r0 = textureGather(0, src_tex, smp, c0);
    let g0 = textureGather(1, src_tex, smp, c0);
    let b0 = textureGather(2, src_tex, smp, c0);
    let r1 = textureGather(0, src_tex, smp, c0, vec2<i32>(2, 0));
    let g1 = textureGather(1, src_tex, smp, c0, vec2<i32>(2, 0));
    let b1 = textureGather(2, src_tex, smp, c0, vec2<i32>(2, 0));
    let r2 = textureGather(0, src_tex, smp, c0, vec2<i32>(0, 2));
    let g2 = textureGather(1, src_tex, smp, c0, vec2<i32>(0, 2));
    let b2 = textureGather(2, src_tex, smp, c0, vec2<i32>(0, 2));
    let r3 = textureGather(0, src_tex, smp, c0, vec2<i32>(2, 2));
    let g3 = textureGather(1, src_tex, smp, c0, vec2<i32>(2, 2));
    let b3 = textureGather(2, src_tex, smp, c0, vec2<i32>(2, 2));
    gray = all(r0 == g0) && all(g0 == b0) && all(r1 == g1) && all(g1 == b1) &&
           all(r2 == g2) && all(g2 == b2) && all(r3 == g3) && all(g3 == b3);
    if (gray) {
      // Lumas and sums from R alone (the gray path reads only the R lanes
      // of qsum/sxp/syp): a third of the colour path's load-side ALU. The
      // luma is rounded: r·765 alone misses 3k by an f32 ulp for 87 of the
      // 256 values (the f16 module's conversion snaps it), and (r·255)·3 is
      // exact but fast-math may refold it into r·765.
      let l0 = round(r0 * 765.0);
      let l1 = round(r1 * 765.0);
      let l2 = round(r2 * 765.0);
      let l3 = round(r3 * 765.0);
      let rt0 = r0.z + r0.y;
      let rt1 = r1.z + r1.y;
      let rt2 = r2.z + r2.y;
      let rt3 = r3.z + r3.y;
      let s0 = rt0 + (r0.w + r0.x);
      let s1 = rt1 + (r1.w + r1.x);
      let s2 = rt2 + (r2.w + r2.x);
      let s3 = rt3 + (r3.w + r3.x);
      qsum[0] = vec3<f32>(s0);
      qsum[1] = vec3<f32>(s1);
      qsum[2] = vec3<f32>(s2);
      qsum[3] = vec3<f32>(s3);
      sxp = vec3<f32>((rt0 + rt1) + (rt2 + rt3) + 2.0 * (s1 + s3));
      syp = vec3<f32>(((r0.x + r0.y) + (r1.x + r1.y)) + ((r2.x + r2.y) + (r3.x + r3.y)) + 2.0 * (s2 + s3));
      col[0] = vec4<f32>(l0.w, l0.x, l2.w, l2.x);
      col[1] = vec4<f32>(l0.z, l0.y, l2.z, l2.y);
      col[2] = vec4<f32>(l1.w, l1.x, l3.w, l3.x);
      col[3] = vec4<f32>(l1.z, l1.y, l3.z, l3.y);
    } else {
      let q0 = gather_quad(r0, g0, b0);
      let q1 = gather_quad(r1, g1, b1);
      let q2 = gather_quad(r2, g2, b2);
      let q3 = gather_quad(r3, g3, b3);
      qsum[0] = q0.s;
      qsum[1] = q1.s;
      qsum[2] = q2.s;
      qsum[3] = q3.s;
      sxp = (q0.right + q1.right) + (q2.right + q3.right) + 2.0 * (q1.s + q3.s);
      syp = (q0.bottom + q1.bottom) + (q2.bottom + q3.bottom) + 2.0 * (q2.s + q3.s);
      col[0] = vec4<f32>(q0.l.w, q0.l.x, q2.l.w, q2.l.x);
      col[1] = vec4<f32>(q0.l.z, q0.l.y, q2.l.z, q2.l.y);
      col[2] = vec4<f32>(q1.l.w, q1.l.x, q3.l.w, q3.l.x);
      col[3] = vec4<f32>(q1.l.z, q1.l.y, q3.l.z, q3.l.y);
    }
  } else {
    // Edge of a non-multiple-of-4 image: clamp to the last texel.
    let max_xy = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    let q0 = load_quad(base_xy, max_xy);
    let q1 = load_quad(base_xy + vec2<i32>(2, 0), max_xy);
    let q2 = load_quad(base_xy + vec2<i32>(0, 2), max_xy);
    let q3 = load_quad(base_xy + vec2<i32>(2, 2), max_xy);
    qsum[0] = q0.s;
    qsum[1] = q1.s;
    qsum[2] = q2.s;
    qsum[3] = q3.s;
    sxp = (q0.right + q1.right) + (q2.right + q3.right) + 2.0 * (q1.s + q3.s);
    syp = (q0.bottom + q1.bottom) + (q2.bottom + q3.bottom) + 2.0 * (q2.s + q3.s);
    col[0] = vec4<f32>(q0.l.w, q0.l.x, q2.l.w, q2.l.x);
    col[1] = vec4<f32>(q0.l.z, q0.l.y, q2.l.z, q2.l.y);
    col[2] = vec4<f32>(q1.l.w, q1.l.x, q3.l.w, q3.l.x);
    col[3] = vec4<f32>(q1.l.z, q1.l.y, q3.l.z, q3.l.y);
    gray = q0.gray && q1.gray && q2.gray && q3.gray;
  }

  let total = (qsum[0] + qsum[1]) + (qsum[2] + qsum[3]);
  // Right and bottom halves (subblock 1 of flip 0 / flip 1).
  let right = qsum[1] + qsum[3];
  let bottom = qsum[2] + qsum[3];

  var planar_est: f32;
  var qo: vec3<f32>;
  var qh: vec3<f32>;
  var qv: vec3<f32>;
  var bflip = 0u;
  var sel: FlipFit;
  if (gray) {
    // The unit-domain sums carry f32 rounding noise; gray blocks resolve
    // exact est ties (the two flips often tie), so their five scalars are
    // snapped back to the exact integers first.
    let tr = round(total.r * 255.0);
    let r1 = round(right.r * 255.0);
    let b1 = round(bottom.r * 255.0);
    // Planar on two channels: R and B share the 6-bit solve.
    let rB = round(sxp.r * 255.0) * 0.25;
    let rC = round(syp.r * 255.0) * 0.25;
    let rA = tr - rB - rC;
    let po = 0.2875 * rA - 0.0125 * rB - 0.0125 * rC;
    let ph = -0.0125 * rA + 0.4875 * rB - 0.3125 * rC;
    let pv = -0.0125 * rA - 0.3125 * rB + 0.4875 * rC;
    let pmax = vec2<f32>(63.0, 127.0);
    let qo2 = clamp(floor(po * (pmax / 255.0) + 0.5), vec2<f32>(0.0), pmax);
    let qh2 = clamp(floor(ph * (pmax / 255.0) + 0.5), vec2<f32>(0.0), pmax);
    let qv2 = clamp(floor(pv * (pmax / 255.0) + 0.5), vec2<f32>(0.0), pmax);
    let xk = vec2<f32>(4.0625, 2.015625);
    let eo = floor(qo2 * xk);
    let eh = floor(qh2 * xk);
    let ev = floor(qv2 * xk);
    let gram = 3.5 * (eo * eo + eh * eh + ev * ev) + 0.5 * eo * (eh + ev) + 4.5 * eh * ev;
    let pe = gram - 2.0 * (eo * rA + eh * rB + ev * rC);
    planar_est = 2.0 * pe.x + pe.y + PLANAR_FUDGE;
    qo = qo2.xyx;
    qh = qh2.xyx;
    qv = qv2.xyx;

    let sum1a = r1;
    let sum0a = tr - r1;
    let sum1b = b1;
    let sum0b = tr - b1;
    sel = fit_gray(col[0], col[1], col[2], col[3], sum0a, sum1a);
    let alt = fit_gray(
      vec4<f32>(col[0].xy, col[1].xy),
      vec4<f32>(col[2].xy, col[3].xy),
      vec4<f32>(col[0].zw, col[1].zw),
      vec4<f32>(col[2].zw, col[3].zw),
      sum0b,
      sum1b,
    );
    if (alt.est < sel.est) {
      sel = alt;
      bflip = 1u;
    }
  } else {
    // LSQ plane in closed form: rhs rA = Σ(1 − x/4 − y/4)·p, rB = Σ(x/4)·p,
    // rC = Σ(y/4)·p times the constant inverse Gram matrix (the same
    // coefficient form as the CPU mirror, so rounding ties resolve alike);
    // estimate with the quantised, clamped corners: −2·θ·rhs + θᵀGθ. In
    // the unit domain the corner clamp is a free saturate().
    let rB = sxp * 0.25;
    let rC = syp * 0.25;
    let rA = total - rB - rC;
    let po = 0.2875 * rA - 0.0125 * rB - 0.0125 * rC;
    let ph = -0.0125 * rA + 0.4875 * rB - 0.3125 * rC;
    let pv = -0.0125 * rA - 0.3125 * rB + 0.4875 * rC;
    let pmax = vec3<f32>(63.0, 127.0, 63.0);
    qo = floor(saturate(po) * pmax + 0.5);
    qh = floor(saturate(ph) * pmax + 0.5);
    qv = floor(saturate(pv) * pmax + 0.5);
    // 6-bit expand (q<<2)|(q>>4) = floor(4.0625·q); 7-bit (q<<1)|(q>>6) = floor(2.015625·q).
    let xk = vec3<f32>(4.0625, 2.015625, 4.0625);
    let eo = floor(qo * xk);
    let eh = floor(qh * xk);
    let ev = floor(qv * xk);
    // θᵀGθ − 2θ·rhs in Horner form (rhs scaled back to 0..255 units).
    let mA = -510.0 * rA;
    let mB = -510.0 * rB;
    let mC = -510.0 * rC;
    let pe = eo * (3.5 * eo + 0.5 * (eh + ev) + mA) + eh * (3.5 * eh + 4.5 * ev + mB) + ev * (3.5 * ev + mC);
    planar_est = dot(pe, ONE3) + PLANAR_FUDGE;

    // Flip 0 splits columns (subblock 1 = right half), flip 1 splits rows
    // (subblock 1 = bottom half). Per flip, the preselect residual minus
    // flip-independent terms: with the halves' difference Δ = s0 − s1 and
    // δ = Σ_c Δ_c, −Σ||s||²/8 + κ·(Σℓ)²/24 over the two subblocks is
    // (κ·δ² − 3·||Δ||²)/48 plus a flip-independent constant.
    let da = total - 2.0 * right;
    let db = total - 2.0 * bottom;
    let la = dot(da, ONE3);
    let lb = dot(db, ONE3);
    let res_a = KAPPA * la * la - 3.0 * dot(da, da);
    let res_b = KAPPA * lb * lb - 3.0 * dot(db, db);
    let fb = res_b < res_a;
    bflip = select(0u, 1u, fb);
    let sum1 = select(right, bottom, fb);
    // sb_pair is order-blind within a subblock: rows 0-1 of columns 0-1 are
    // in subblock 0 and rows 2-3 of columns 2-3 in subblock 1 for either
    // flip, so only the other two half-columns swap (8 selects, not 16).
    let cz = vec4<f32>(col[0].zw, col[1].zw);
    let cx = vec4<f32>(col[2].xy, col[3].xy);
    sel = fit_flip(
      vec4<f32>(col[0].xy, col[1].xy),
      select(cz, cx, fb),
      vec4<f32>(col[2].zw, col[3].zw),
      select(cx, cz, fb),
      total - sum1,
      sum1,
    );
  }

  // ------------------------------------------------------------ packing --
  var hi: u32;
  var lo: u32;
  if (sel.est <= planar_est) {
    let t0 = sel.t0;
    let t1 = sel.t1;
    // Per channel byte: differential = base5 << 3 | (delta & 7), individual
    // = base4a << 4 | base4b — built in float, converted once (MAGIC).
    let dfl = sel.bases.diff;
    let dd = sel.bases.c1 - sel.bases.c0;
    let low = select(sel.bases.c1, select(dd, dd + 8.0, dd < vec3<f32>(0.0)), dfl);
    let bytes = bitcast<vec3<u32>>(fma(sel.bases.c0, vec3<f32>(select(16.0, 8.0, dfl)), low) + MAGIC);
    hi = (bytes.r << 24u) | (bytes.g << 16u) | (bytes.b << 8u) | (t0 << 5u) | (t1 << 2u) | select(0u, 2u, dfl) | bflip;
    // Wire indices, column by column (bit x·4 + y): flip 0 gives columns
    // 0,1 subblock 0; flip 1 gives rows 0,1 (lanes x, y) subblock 0.
    // LSB = large modifier, MSB = negative.
    let fb = bflip == 1u;
    let lb0 = sel.lb0;
    let lb1 = sel.lb1;
    let th0 = THR[t0];
    let th1 = THR[t1];
    let lb_rows = vec4<f32>(lb0, lb0, lb1, lb1);
    let th_rows = vec4<f32>(th0, th0, th1, th1);
    let lb_l = select(vec4<f32>(lb0), lb_rows, fb);
    let lb_r = select(vec4<f32>(lb1), lb_rows, fb);
    let th_l = select(vec4<f32>(th0), th_rows, fb);
    let th_r = select(vec4<f32>(th1), th_rows, fb);
    // Unrolled by hand (~1% over the equivalent 4-iteration loop).
    var lsb = 0u;
    var msb = 0u;
    {
      let d = col[0] - lb_l;
      let bits = vec4<u32>(1u, 2u, 4u, 8u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_l);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f32>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    {
      let d = col[1] - lb_l;
      let bits = vec4<u32>(16u, 32u, 64u, 128u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_l);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f32>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    {
      let d = col[2] - lb_r;
      let bits = vec4<u32>(256u, 512u, 1024u, 2048u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_r);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f32>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    {
      let d = col[3] - lb_r;
      let bits = vec4<u32>(4096u, 8192u, 16384u, 32768u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_r);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f32>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    lo = lsb | (msb << 16u);
  } else {
    let pi = bitcast<vec4<u32>>(vec4<f32>(qo, qh.r) + MAGIC) ^ vec4<u32>(MAGIC_BITS);
    let ro = pi.x; let go = pi.y; let bo = pi.z; let rh = pi.w;
    // ETC1-view overflow fixes. R and G fields read as base + signed 3-bit
    // delta (x >> 3, x & 7) must stay in [0, 31]: signed3(v) = (v ^ 4) − 4.
    let xr = (ro << 1u) | (go >> 6u);
    let xg = ((go & 63u) << 1u) | (bo >> 5u);
    let r_fix = select(0u, 0x80000000u, (xr >> 3u) + ((xr & 7u) ^ 4u) < 4u);
    let g_fix = select(0u, 0x800000u, (xg >> 3u) + ((xg & 7u) ^ 4u) < 4u);
    // B must overflow: bits 47-45 = 111 with bit 42 = 0 when p + q >= 4,
    // else 000 with bit 42 = 1.
    let b_fix = select(0x400u, 0xE000u, ((bo >> 3u) & 3u) + ((bo >> 1u) & 3u) >= 4u);
    // go + (go & 64) moves GO bit 6 up one place (bit 24; bit 23 is g_fix);
    // rh + (rh & 62) spreads RH around the diff bit.
    hi = r_fix | (ro << 25u) | ((go + (go & 64u)) << 17u) | g_fix
       | ((bo & 32u) << 11u) | ((bo & 24u) << 8u) | ((bo & 7u) << 7u) | b_fix
       | (rh + (rh & 62u)) | 2u;
    // GH·2^25 | BH·2^19 | RV·2^13 | GV·2^6 | BV: two exact float field sums.
    lo = (bitcast<u32>(fma(qh.g, 64.0, qh.b) + MAGIC) << 19u) | (bitcast<u32>(fma(fma(qv.r, 128.0, qv.g), 64.0, qv.b) + MAGIC) ^ MAGIC_BITS);
  }

  dst[block_index] = vec2<u32>(bswap(hi), bswap(lo));
}
`,ga=`// ETC2 RGB8 compute shader encoder.
//
// Each invocation encodes one 4x4 pixel block into an 8-byte ETC2 RGB8 block
// written as 2 x u32 into the destination storage buffer. ETC2 blocks are
// big-endian on the wire (byte 0 = bits 63..56), so both words are byte-
// swapped on the way out. This is the f16 module; etc2.wgsl is the f32
// fallback with the same algorithm.
//
// EXACT-VALUE f16: unlike the other formats' f16 fast paths (which accept
// float rounding in a [0,1] domain), the f16 values here are integers (or
// half-integers) that f16 represents exactly — per-texel lumas and base
// lumas (<= 765), luma deviations |D| (<= 765) and the index thresholds
// (<= 345, halves included) all sit below f16's exactness limits. Sums,
// scores and estimates stay f32 (they reach ~1e6). Where the sampler's
// unorm→float conversion is exact (verified on Apple/metal-3), the f16 and
// f32 modules are BYTE-IDENTICAL; elsewhere they can differ only on exact
// decision ties. f16 buys register space (the 16 lumas are 4 × vec4<f16>)
// and measured 1-3% faster than the f32 module on Apple.
//
// ALGORITHM — scalar-luma selection:
//
//   • The ETC1 modifier is a SCALAR shift along (1,1,1), so per texel
//     err(m) = ||e||² − 2mD + 3m² with D = luma(p) − luma(base), where
//     luma(x) = x.r+x.g+x.b. Selection therefore needs only |D| threshold
//     tests, and Σ||e||² per subblock is O(1) from the quadrant sums. The
//     block-constant Σ||p||² is dropped from EVERY estimate (ETC1 flips and
//     planar alike): only differences between estimates are ever used.
//     The estimate is exact for unclamped decode and an upper bound on the
//     true clamped error.
//   • Loads: 4 textureGather quads × R,G,B for interior blocks (the gather
//     point, normalised by the PHYSICAL texture size, sits exactly between
//     the quad's texel centres, the other three quads by constant texel
//     offsets; interior quads never touch the zeroed padding strip). Blocks
//     straddling the edge of a non-multiple-of-4 image build the same quads
//     from clamped per-texel loads — never a runtime-indexed loop: one that
//     wrote col[x][y]/qsum[q] cost ~2% on EVERY block. Lumas are kept as 4
//     COLUMN vectors — wire pixel order is x·4 + y — so both flips' half-
//     blocks and the index packing use only constant indexing.
//   • Channel sums stay in the sampler's UNIT domain: the ×255 lives in
//     the constants that consume them (quantisers, estimates), not in 48
//     per-texel multiplies (−3..4% GPU). Lumas are exact integers (one FMA
//     chain per texel). The unit sums carry f32 rounding noise, which only
//     moves exact decision ties (quality-neutral: ~0.1-0.5% of colour
//     blocks change bytes, ΔPSNR ±0.001 dB); the gray path, where the two
//     flips often tie exactly, rounds its five scalars back to integers
//     and stays byte-identical to the integer-domain form.
//   • Flip preselect, O(1): per subblock the residual after continuous luma
//     modulation is within-variance − κ·(luma variance)/3, κ = 0.9. κ = 1
//     is the exact chroma residual; keeping a tenth of the luma variance
//     prefers the split with less luma spread for the 4-level tables to
//     cover (+0.07-0.10 dB on photo colour vs κ = 1, free). Only the chosen
//     flip is searched. Evaluated in half-difference form (only the two
//     halves' difference varies between flips; −1..2% GPU).
//   • Exactly-gray blocks (R = G = B in every texel, tested on the raw
//     gathers before any luma or sum is formed; their lumas and sums then
//     come from R alone — a third of the load-side ALU, −4..5% on gray
//     maps) have no chroma to steer the preselect, so both flips
//     are scored — worth ~0.3 dB on roughness/AO content over any O(1)
//     proxy tried (luma variance, luma range, squared range all land at
//     −0.30 dB; deciding the flip on the cover table's score alone loses
//     0.3-0.5 dB). They use a one-channel copy of the fit (fit_gray), the
//     second flip is a separate straight-line call (the older
//     single-call-site loop cost 7-9% even on colour content that never ran
//     its second iteration), and their planar solve runs on two channels:
//     R and B share the 6-bit code, G takes the 7-bit one (−4..5% on gray
//     maps).
//     Widening the second evaluation to chroma near-ties (the previous
//     rule) cost 12-25% on colour textures through warp divergence for
//     ≤ 0.015 dB.
//   • Table search is pruned to two candidates — the table whose LARGE
//     magnitude covers max|D| and its lower neighbour (outlier hedge).
//     One candidate loses ~0.7-2.9 dB; all eight gain ≤ 0.05 dB. Scores use
//     the min form: per texel min(a3² − 2·a3·ad, b3² − 2·b3·ad) is the
//     threshold rule exactly, summed as an |x| form (see table_score). A flip's
//     two subblocks are searched together (sb_pair): the lower-neighbour
//     scores sit behind ONE branch, skipped when both covers are table 0 —
//     then the lower neighbour IS the cover table. Smooth content skips it
//     wholesale (−9..16% on displacement maps at 2K/4K); a per-subblock
//     branch cost 2-4% on noisy content by splitting the score pair.
//   • NO base refit (worth ~0.2 dB on photo colour for ≥ 13% GPU).
//   • PLANAR runs unconditionally: the LSQ solve is O(1) from the block sum
//     and the first moments Σx·p, Σy·p (the Gram inverse of the fixed
//     sample positions is a constant; folding it into fewer coefficients
//     saved ~1% but resolved rounding ties unlike the CPU mirror on ~9% of
//     the colour card's blocks), and its residual is the closed form
//     −2·θ·rhs + θᵀGθ evaluated with the QUANTISED, clamped corners —
//     clamp-aware, which a continuous-corner estimate is not. Gating the
//     quantised evaluation on the continuous plane's residual (an exact
//     lower bound) is byte-identical but measured 0-1%: ~half the warps
//     still hold a block that needs it.
//   • T and H modes are decoded by hardware but never emitted — their win
//     is limited to two-chroma-cluster blocks and needs a clustering pass.
//
// Numeric notes: every m3 in A3/B3 is divisible by 3 so m = m3/3 is exact;
// the table-search terms are integer sums held exactly in f32 (< 2^24).

enable f16;

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<vec2<u32>>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

const A3  = array<f32, 8>(6.0, 15.0, 27.0, 39.0, 54.0, 72.0, 99.0, 141.0);
const B3  = array<f32, 8>(24.0, 51.0, 87.0, 126.0, 180.0, 240.0, 318.0, 549.0);
const THR = array<f32, 8>(15.0, 33.0, 57.0, 82.5, 117.0, 156.0, 208.5, 345.0);

// Planar's closed-form estimate models the QUANTISED corners exactly; only
// decode's floor-rounding (±½ per sample) is unmodelled. This small bias
// keeps near-ties on the predictable ETC1 side.
const PLANAR_FUDGE = 8.0;
// Fraction of the luma variance the flip preselect treats as absorbed.
const KAPPA = 0.9;
const ONE3 = vec3<f32>(1.0);
const ONE4 = vec4<f32>(1.0);
// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x, and a left shift by
// >= 8 drops the exponent bits on its own. WGSL's u32(f32) is a SATURATING
// conversion (compares + selects around the convert): packing's 15 of them
// cost ~2.5% GPU.
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;

fn bswap(x: u32) -> u32 {
  let t = ((x & 0x00ff00ffu) << 8u) | ((x >> 8u) & 0x00ff00ffu);
  return (t << 16u) | (t >> 16u);
}

fn max4(v: vec4<f16>) -> f16 {
  return max(max(v.x, v.y), max(v.z, v.w));
}

// Base colours from subblock SUMS (8 texels each, unit domain: 31·255/2040
// = 3.875, 15·255/2040 = 1.875): codes (as floats) and their 8-bit
// expansions. Differential mode when the 5-bit codes are within
// the 3-bit delta range, else individual 4-bit. Expansions in float:
// (q<<3)|(q>>2) = floor(8.25·q) for 5 bits, (q<<4)|q = 17·q for 4 bits —
// the mode's codes are selected first, then expanded once. (The codes
// themselves must stay a select of q/i: recomputing floor(sum·k + 0.5)
// with a selected k could round differently from the q the diff test saw.)
struct Bases {
  c0: vec3<f32>,
  c1: vec3<f32>,
  b0: vec3<f32>,
  b1: vec3<f32>,
  diff: bool,
};
fn quantise_bases(sum0: vec3<f32>, sum1: vec3<f32>) -> Bases {
  let q0 = floor(sum0 * 3.875 + 0.5);
  let q1 = floor(sum1 * 3.875 + 0.5);
  let d = q1 - q0;
  var o: Bases;
  o.diff = all(d >= vec3<f32>(-4.0)) && all(d <= vec3<f32>(3.0));
  let i0 = floor(sum0 * 1.875 + 0.5);
  let i1 = floor(sum1 * 1.875 + 0.5);
  o.c0 = select(i0, q0, o.diff);
  o.c1 = select(i1, q1, o.diff);
  let k = select(17.0, 8.25, o.diff);
  o.b0 = floor(o.c0 * k);
  o.b1 = floor(o.c1 * k);
  return o;
}

// Subblock error (×3) of table t under the threshold rule, in min form:
// per texel min(a3² − 2·a3·ad, b3² − 2·b3·ad) = (a3² − 2·a3·ad) + min(0, x)
// with x = (b3² − a3²) − 2·(b3 − a3)·ad. min(0, x) = (x − |x|)/2, and Σx
// and the a3 part both sum in closed form from sad = Σ ad, so per texel
// only one FMA and one |·| add remain (|·| is a free source modifier):
//   score = 4(a3² + b3²) − (a3 + b3)·sad − ½·Σ|x|
// All terms are integers (or halves) below 2^24 — exact in f32, identical
// to the per-texel min form (−2% GPU; −3% on gray maps, which search twice).
// One vec4 per table (DK = b3² − a3², DM = −2(b3 − a3), C0 = 4(a3² + b3²),
// C1 = −(a3 + b3)): every runtime-indexed lookup also pays a bounds clamp,
// so four scalar arrays cost ~1% more.
const TAB = array<vec4<f32>, 8>(
  vec4<f32>(540.0, -36.0, 2448.0, -30.0),
  vec4<f32>(2376.0, -72.0, 11304.0, -66.0),
  vec4<f32>(6840.0, -120.0, 33192.0, -114.0),
  vec4<f32>(14355.0, -174.0, 69588.0, -165.0),
  vec4<f32>(29484.0, -252.0, 141264.0, -234.0),
  vec4<f32>(52416.0, -336.0, 251136.0, -312.0),
  vec4<f32>(91323.0, -438.0, 443700.0, -417.0),
  vec4<f32>(281520.0, -816.0, 1285128.0, -690.0),
);
fn table_score(au: vec4<f32>, av: vec4<f32>, sad: f32, t: u32) -> f32 {
  let k = TAB[t];
  let xu = au * k.y + k.x;
  let xv = av * k.y + k.x;
  return fma(k.w, sad, k.z) - 0.5 * dot(abs(xu) + abs(xv), ONE4);
}

// Both subblocks of one flip (lumas u, v against base luma lb): cover
// tables and their scores, then the lower neighbours behind ONE branch —
// skipped when both covers are table 0 (the lower neighbour IS the cover
// table; smooth content), branch-free inside so the two scores interleave.
// |D| is exact in f16; the scores need f32.
struct PairOut {
  t0: u32,
  t1: u32,
  acc: f32,
};
fn sb_pair(u0: vec4<f16>, v0: vec4<f16>, lbf0: f32, u1: vec4<f16>, v1: vec4<f16>, lbf1: f32) -> PairOut {
  let lb0 = f16(lbf0);
  let lb1 = f16(lbf1);
  let ah0 = abs(u0 - lb0);
  let bh0 = abs(v0 - lb0);
  let ah1 = abs(u1 - lb1);
  let bh1 = abs(v1 - lb1);
  let mx = vec2<f16>(max(max4(ah0), max4(bh0)), max(max4(ah1), max4(bh1)));
  let au0 = vec4<f32>(ah0);
  let av0 = vec4<f32>(bh0);
  let au1 = vec4<f32>(ah1);
  let av1 = vec4<f32>(bh1);
  let sad0 = dot(au0 + av0, ONE4);
  let sad1 = dot(au1 + av1, ONE4);
  // cover = #{B3[k] < mx : k < 7}, the first table whose large modifier
  // reaches mx — a binary search over the 7 thresholds.
  let s1 = mx > vec2<f16>(126.0h);
  let s2 = mx > select(vec2<f16>(51.0h), vec2<f16>(240.0h), s1);
  let s3 = mx > select(select(vec2<f16>(24.0h), vec2<f16>(87.0h), s2), select(vec2<f16>(180.0h), vec2<f16>(318.0h), s2), s1);
  let cover = select(vec2<u32>(0u), vec2<u32>(4u), s1) + select(vec2<u32>(0u), vec2<u32>(2u), s2) + select(vec2<u32>(0u), vec2<u32>(1u), s3);
  let hi0 = table_score(au0, av0, sad0, cover.x);
  let hi1 = table_score(au1, av1, sad1, cover.y);
  var out: PairOut;
  out.t0 = cover.x;
  out.t1 = cover.y;
  out.acc = hi0 + hi1;
  if (any(cover != vec2<u32>(0u))) {
    let t_lo = max(cover, vec2<u32>(1u)) - vec2<u32>(1u);
    let lo0 = table_score(au0, av0, sad0, t_lo.x);
    let lo1 = table_score(au1, av1, sad1, t_lo.y);
    let w0 = lo0 <= hi0;
    let w1 = lo1 <= hi1;
    out.t0 = select(cover.x, t_lo.x, w0);
    out.t1 = select(cover.y, t_lo.y, w1);
    out.acc = select(hi0, lo0, w0) + select(hi1, lo1, w1);
  }
  return out;
}

// One flip's fit: base quantisation + table search, and its estimate
// (Σ||p||² omitted; sums in the unit domain, hence 2·255 = 510).
struct FlipFit {
  est: f32,
  bases: Bases,
  lb0: f32,
  lb1: f32,
  t0: u32,
  t1: u32,
};
fn fit_flip(
  s0u: vec4<f16>,
  s0v: vec4<f16>,
  s1u: vec4<f16>,
  s1v: vec4<f16>,
  sum0: vec3<f32>,
  sum1: vec3<f32>,
) -> FlipFit {
  var out: FlipFit;
  out.bases = quantise_bases(sum0, sum1);
  let b0 = out.bases.b0;
  let b1 = out.bases.b1;
  out.lb0 = b0.r + b0.g + b0.b;
  out.lb1 = b1.r + b1.g + b1.b;
  let pp = sb_pair(s0u, s0v, out.lb0, s1u, s1v, out.lb1);
  out.t0 = pp.t0;
  out.t1 = pp.t1;
  out.est = dot(b0, 8.0 * b0 - 510.0 * sum0) + dot(b1, 8.0 * b1 - 510.0 * sum1) + pp.acc * (1.0 / 3.0);
  return out;
}

// fit_flip for exactly-gray blocks (r = g = b): the same arithmetic on one
// channel; sum0/sum1 are one channel's subblock sums, as exact integers.
fn fit_gray(
  s0u: vec4<f16>,
  s0v: vec4<f16>,
  s1u: vec4<f16>,
  s1v: vec4<f16>,
  sum0: f32,
  sum1: f32,
) -> FlipFit {
  var out: FlipFit;
  let q0 = floor(sum0 * (31.0 / 2040.0) + 0.5);
  let q1 = floor(sum1 * (31.0 / 2040.0) + 0.5);
  let d = q1 - q0;
  let diff = d >= -4.0 && d <= 3.0;
  let i0 = floor(sum0 * (15.0 / 2040.0) + 0.5);
  let i1 = floor(sum1 * (15.0 / 2040.0) + 0.5);
  let c0 = select(i0, q0, diff);
  let c1 = select(i1, q1, diff);
  out.bases.diff = diff;
  out.bases.c0 = vec3<f32>(c0);
  out.bases.c1 = vec3<f32>(c1);
  let k = select(17.0, 8.25, diff);
  let b0 = floor(c0 * k);
  let b1 = floor(c1 * k);
  out.lb0 = 3.0 * b0;
  out.lb1 = 3.0 * b1;
  let pp = sb_pair(s0u, s0v, out.lb0, s1u, s1v, out.lb1);
  out.t0 = pp.t0;
  out.t1 = pp.t1;
  out.est = 3.0 * (b0 * (8.0 * b0 - 2.0 * sum0) + b1 * (8.0 * b1 - 2.0 * sum1)) + pp.acc * (1.0 / 3.0);
  return out;
}

// One gathered 2×2 quad: per-texel luma (gather order, exact 0..765),
// unit-domain channel sums, and the sums of its right column and bottom row
// (the planar moments' local parts). Gather order: w=(0,0) z=(1,0) x=(0,1)
// y=(1,1). \`gray\` (R = G = B in all four texels) is set by load_quad only.
struct Quad {
  l: vec4<f16>,
  s: vec3<f32>,
  right: vec3<f32>,
  bottom: vec3<f32>,
  gray: bool,
};
fn gather_quad(r: vec4<f32>, g: vec4<f32>, b: vec4<f32>) -> Quad {
  var o: Quad;
  o.l = vec4<f16>(fma(r, vec4<f32>(255.0), fma(g, vec4<f32>(255.0), b * 255.0)));
  o.right = vec3<f32>(r.z + r.y, g.z + g.y, b.z + b.y);
  o.s = o.right + vec3<f32>(r.w + r.x, g.w + g.x, b.w + b.x);
  o.bottom = vec3<f32>(r.x + r.y, g.x + g.y, b.x + b.y);
  return o;
}

// Edge blocks: four clamped texel loads per quad, in gather order (the
// sums then carry the same unit-domain rounding as interior blocks).
fn load_quad(p: vec2<i32>, max_xy: vec2<i32>) -> Quad {
  let a = textureLoad(src_tex, min(p, max_xy), 0);
  let b = textureLoad(src_tex, min(p + vec2<i32>(1, 0), max_xy), 0);
  let c = textureLoad(src_tex, min(p + vec2<i32>(0, 1), max_xy), 0);
  let d = textureLoad(src_tex, min(p + vec2<i32>(1, 1), max_xy), 0);
  let r = vec4<f32>(c.r, d.r, b.r, a.r);
  let g = vec4<f32>(c.g, d.g, b.g, a.g);
  let bl = vec4<f32>(c.b, d.b, b.b, a.b);
  var o = gather_quad(r, g, bl);
  o.gray = all(r == g) && all(g == bl);
  return o;
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }

  let block_index = gid.y * params.blocks_x + gid.x;
  let base_xy = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Luma by column: col[x][y]. Quadrant q = (x >= 2) | (y >= 2) << 1.
  var col: array<vec4<f16>, 4>;
  var qsum: array<vec3<f32>, 4>;
  // Planar right-hand sides: Σ x·p and Σ y·p (all sums in the unit domain).
  var sxp = vec3<f32>(0.0);
  var syp = vec3<f32>(0.0);
  // Exactly gray (R = G = B in every texel): no chroma, so the gray path
  // below searches both flips on one channel, and R and B share their
  // planar solve (same 6-bit code) — only R (6-bit) and G (7-bit) remain.
  var gray: bool;
  if (u32(base_xy.x) + 4u <= params.width && u32(base_xy.y) + 4u <= params.height) {
    let inv = vec2<f32>(1.0) / vec2<f32>(textureDimensions(src_tex));
    let c0 = (vec2<f32>(base_xy) + 1.0) * inv;
    let r0 = textureGather(0, src_tex, smp, c0);
    let g0 = textureGather(1, src_tex, smp, c0);
    let b0 = textureGather(2, src_tex, smp, c0);
    let r1 = textureGather(0, src_tex, smp, c0, vec2<i32>(2, 0));
    let g1 = textureGather(1, src_tex, smp, c0, vec2<i32>(2, 0));
    let b1 = textureGather(2, src_tex, smp, c0, vec2<i32>(2, 0));
    let r2 = textureGather(0, src_tex, smp, c0, vec2<i32>(0, 2));
    let g2 = textureGather(1, src_tex, smp, c0, vec2<i32>(0, 2));
    let b2 = textureGather(2, src_tex, smp, c0, vec2<i32>(0, 2));
    let r3 = textureGather(0, src_tex, smp, c0, vec2<i32>(2, 2));
    let g3 = textureGather(1, src_tex, smp, c0, vec2<i32>(2, 2));
    let b3 = textureGather(2, src_tex, smp, c0, vec2<i32>(2, 2));
    gray = all(r0 == g0) && all(g0 == b0) && all(r1 == g1) && all(g1 == b1) &&
           all(r2 == g2) && all(g2 == b2) && all(r3 == g3) && all(g3 == b3);
    if (gray) {
      // Lumas and sums from R alone (the gray path reads only the R lanes
      // of qsum/sxp/syp): a third of the colour path's load-side ALU.
      let l0 = vec4<f16>(r0 * 765.0);
      let l1 = vec4<f16>(r1 * 765.0);
      let l2 = vec4<f16>(r2 * 765.0);
      let l3 = vec4<f16>(r3 * 765.0);
      let rt0 = r0.z + r0.y;
      let rt1 = r1.z + r1.y;
      let rt2 = r2.z + r2.y;
      let rt3 = r3.z + r3.y;
      let s0 = rt0 + (r0.w + r0.x);
      let s1 = rt1 + (r1.w + r1.x);
      let s2 = rt2 + (r2.w + r2.x);
      let s3 = rt3 + (r3.w + r3.x);
      qsum[0] = vec3<f32>(s0);
      qsum[1] = vec3<f32>(s1);
      qsum[2] = vec3<f32>(s2);
      qsum[3] = vec3<f32>(s3);
      sxp = vec3<f32>((rt0 + rt1) + (rt2 + rt3) + 2.0 * (s1 + s3));
      syp = vec3<f32>(((r0.x + r0.y) + (r1.x + r1.y)) + ((r2.x + r2.y) + (r3.x + r3.y)) + 2.0 * (s2 + s3));
      col[0] = vec4<f16>(l0.w, l0.x, l2.w, l2.x);
      col[1] = vec4<f16>(l0.z, l0.y, l2.z, l2.y);
      col[2] = vec4<f16>(l1.w, l1.x, l3.w, l3.x);
      col[3] = vec4<f16>(l1.z, l1.y, l3.z, l3.y);
    } else {
      let q0 = gather_quad(r0, g0, b0);
      let q1 = gather_quad(r1, g1, b1);
      let q2 = gather_quad(r2, g2, b2);
      let q3 = gather_quad(r3, g3, b3);
      qsum[0] = q0.s;
      qsum[1] = q1.s;
      qsum[2] = q2.s;
      qsum[3] = q3.s;
      sxp = (q0.right + q1.right) + (q2.right + q3.right) + 2.0 * (q1.s + q3.s);
      syp = (q0.bottom + q1.bottom) + (q2.bottom + q3.bottom) + 2.0 * (q2.s + q3.s);
      col[0] = vec4<f16>(q0.l.w, q0.l.x, q2.l.w, q2.l.x);
      col[1] = vec4<f16>(q0.l.z, q0.l.y, q2.l.z, q2.l.y);
      col[2] = vec4<f16>(q1.l.w, q1.l.x, q3.l.w, q3.l.x);
      col[3] = vec4<f16>(q1.l.z, q1.l.y, q3.l.z, q3.l.y);
    }
  } else {
    // Edge of a non-multiple-of-4 image: clamp to the last texel.
    let max_xy = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    let q0 = load_quad(base_xy, max_xy);
    let q1 = load_quad(base_xy + vec2<i32>(2, 0), max_xy);
    let q2 = load_quad(base_xy + vec2<i32>(0, 2), max_xy);
    let q3 = load_quad(base_xy + vec2<i32>(2, 2), max_xy);
    qsum[0] = q0.s;
    qsum[1] = q1.s;
    qsum[2] = q2.s;
    qsum[3] = q3.s;
    sxp = (q0.right + q1.right) + (q2.right + q3.right) + 2.0 * (q1.s + q3.s);
    syp = (q0.bottom + q1.bottom) + (q2.bottom + q3.bottom) + 2.0 * (q2.s + q3.s);
    col[0] = vec4<f16>(q0.l.w, q0.l.x, q2.l.w, q2.l.x);
    col[1] = vec4<f16>(q0.l.z, q0.l.y, q2.l.z, q2.l.y);
    col[2] = vec4<f16>(q1.l.w, q1.l.x, q3.l.w, q3.l.x);
    col[3] = vec4<f16>(q1.l.z, q1.l.y, q3.l.z, q3.l.y);
    gray = q0.gray && q1.gray && q2.gray && q3.gray;
  }

  let total = (qsum[0] + qsum[1]) + (qsum[2] + qsum[3]);
  // Right and bottom halves (subblock 1 of flip 0 / flip 1).
  let right = qsum[1] + qsum[3];
  let bottom = qsum[2] + qsum[3];

  var planar_est: f32;
  var qo: vec3<f32>;
  var qh: vec3<f32>;
  var qv: vec3<f32>;
  var bflip = 0u;
  var sel: FlipFit;
  if (gray) {
    // The unit-domain sums carry f32 rounding noise; gray blocks resolve
    // exact est ties (the two flips often tie), so their five scalars are
    // snapped back to the exact integers first.
    let tr = round(total.r * 255.0);
    let r1 = round(right.r * 255.0);
    let b1 = round(bottom.r * 255.0);
    // Planar on two channels: R and B share the 6-bit solve.
    let rB = round(sxp.r * 255.0) * 0.25;
    let rC = round(syp.r * 255.0) * 0.25;
    let rA = tr - rB - rC;
    let po = 0.2875 * rA - 0.0125 * rB - 0.0125 * rC;
    let ph = -0.0125 * rA + 0.4875 * rB - 0.3125 * rC;
    let pv = -0.0125 * rA - 0.3125 * rB + 0.4875 * rC;
    let pmax = vec2<f32>(63.0, 127.0);
    let qo2 = clamp(floor(po * (pmax / 255.0) + 0.5), vec2<f32>(0.0), pmax);
    let qh2 = clamp(floor(ph * (pmax / 255.0) + 0.5), vec2<f32>(0.0), pmax);
    let qv2 = clamp(floor(pv * (pmax / 255.0) + 0.5), vec2<f32>(0.0), pmax);
    let xk = vec2<f32>(4.0625, 2.015625);
    let eo = floor(qo2 * xk);
    let eh = floor(qh2 * xk);
    let ev = floor(qv2 * xk);
    let gram = 3.5 * (eo * eo + eh * eh + ev * ev) + 0.5 * eo * (eh + ev) + 4.5 * eh * ev;
    let pe = gram - 2.0 * (eo * rA + eh * rB + ev * rC);
    planar_est = 2.0 * pe.x + pe.y + PLANAR_FUDGE;
    qo = qo2.xyx;
    qh = qh2.xyx;
    qv = qv2.xyx;

    let sum1a = r1;
    let sum0a = tr - r1;
    let sum1b = b1;
    let sum0b = tr - b1;
    sel = fit_gray(col[0], col[1], col[2], col[3], sum0a, sum1a);
    let alt = fit_gray(
      vec4<f16>(col[0].xy, col[1].xy),
      vec4<f16>(col[2].xy, col[3].xy),
      vec4<f16>(col[0].zw, col[1].zw),
      vec4<f16>(col[2].zw, col[3].zw),
      sum0b,
      sum1b,
    );
    if (alt.est < sel.est) {
      sel = alt;
      bflip = 1u;
    }
  } else {
    // LSQ plane in closed form: rhs rA = Σ(1 − x/4 − y/4)·p, rB = Σ(x/4)·p,
    // rC = Σ(y/4)·p times the constant inverse Gram matrix (the same
    // coefficient form as the CPU mirror, so rounding ties resolve alike);
    // estimate with the quantised, clamped corners: −2·θ·rhs + θᵀGθ. In
    // the unit domain the corner clamp is a free saturate().
    let rB = sxp * 0.25;
    let rC = syp * 0.25;
    let rA = total - rB - rC;
    let po = 0.2875 * rA - 0.0125 * rB - 0.0125 * rC;
    let ph = -0.0125 * rA + 0.4875 * rB - 0.3125 * rC;
    let pv = -0.0125 * rA - 0.3125 * rB + 0.4875 * rC;
    let pmax = vec3<f32>(63.0, 127.0, 63.0);
    qo = floor(saturate(po) * pmax + 0.5);
    qh = floor(saturate(ph) * pmax + 0.5);
    qv = floor(saturate(pv) * pmax + 0.5);
    // 6-bit expand (q<<2)|(q>>4) = floor(4.0625·q); 7-bit (q<<1)|(q>>6) = floor(2.015625·q).
    let xk = vec3<f32>(4.0625, 2.015625, 4.0625);
    let eo = floor(qo * xk);
    let eh = floor(qh * xk);
    let ev = floor(qv * xk);
    // θᵀGθ − 2θ·rhs in Horner form (rhs scaled back to 0..255 units).
    let mA = -510.0 * rA;
    let mB = -510.0 * rB;
    let mC = -510.0 * rC;
    let pe = eo * (3.5 * eo + 0.5 * (eh + ev) + mA) + eh * (3.5 * eh + 4.5 * ev + mB) + ev * (3.5 * ev + mC);
    planar_est = dot(pe, ONE3) + PLANAR_FUDGE;

    // Flip 0 splits columns (subblock 1 = right half), flip 1 splits rows
    // (subblock 1 = bottom half). Per flip, the preselect residual minus
    // flip-independent terms: with the halves' difference Δ = s0 − s1 and
    // δ = Σ_c Δ_c, −Σ||s||²/8 + κ·(Σℓ)²/24 over the two subblocks is
    // (κ·δ² − 3·||Δ||²)/48 plus a flip-independent constant.
    let da = total - 2.0 * right;
    let db = total - 2.0 * bottom;
    let la = dot(da, ONE3);
    let lb = dot(db, ONE3);
    let res_a = KAPPA * la * la - 3.0 * dot(da, da);
    let res_b = KAPPA * lb * lb - 3.0 * dot(db, db);
    let fb = res_b < res_a;
    bflip = select(0u, 1u, fb);
    let sum1 = select(right, bottom, fb);
    // sb_pair is order-blind within a subblock: rows 0-1 of columns 0-1 are
    // in subblock 0 and rows 2-3 of columns 2-3 in subblock 1 for either
    // flip, so only the other two half-columns swap (8 selects, not 16).
    let cz = vec4<f16>(col[0].zw, col[1].zw);
    let cx = vec4<f16>(col[2].xy, col[3].xy);
    sel = fit_flip(
      vec4<f16>(col[0].xy, col[1].xy),
      select(cz, cx, fb),
      vec4<f16>(col[2].zw, col[3].zw),
      select(cx, cz, fb),
      total - sum1,
      sum1,
    );
  }

  // ------------------------------------------------------------ packing --
  var hi: u32;
  var lo: u32;
  if (sel.est <= planar_est) {
    let t0 = sel.t0;
    let t1 = sel.t1;
    // Per channel byte: differential = base5 << 3 | (delta & 7), individual
    // = base4a << 4 | base4b — built in float, converted once (MAGIC).
    let dfl = sel.bases.diff;
    let dd = sel.bases.c1 - sel.bases.c0;
    let low = select(sel.bases.c1, select(dd, dd + 8.0, dd < vec3<f32>(0.0)), dfl);
    let bytes = bitcast<vec3<u32>>(fma(sel.bases.c0, vec3<f32>(select(16.0, 8.0, dfl)), low) + MAGIC);
    hi = (bytes.r << 24u) | (bytes.g << 16u) | (bytes.b << 8u) | (t0 << 5u) | (t1 << 2u) | select(0u, 2u, dfl) | bflip;
    // Wire indices, column by column (bit x·4 + y): flip 0 gives columns
    // 0,1 subblock 0; flip 1 gives rows 0,1 (lanes x, y) subblock 0.
    // LSB = large modifier, MSB = negative.
    let fb = bflip == 1u;
    let lb0 = f16(sel.lb0);
    let lb1 = f16(sel.lb1);
    let th0 = f16(THR[t0]);
    let th1 = f16(THR[t1]);
    let lb_rows = vec4<f16>(lb0, lb0, lb1, lb1);
    let th_rows = vec4<f16>(th0, th0, th1, th1);
    let lb_l = select(vec4<f16>(lb0), lb_rows, fb);
    let lb_r = select(vec4<f16>(lb1), lb_rows, fb);
    let th_l = select(vec4<f16>(th0), th_rows, fb);
    let th_r = select(vec4<f16>(th1), th_rows, fb);
    // Unrolled by hand (~1% over the equivalent 4-iteration loop).
    var lsb = 0u;
    var msb = 0u;
    {
      let d = col[0] - lb_l;
      let bits = vec4<u32>(1u, 2u, 4u, 8u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_l);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f16>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    {
      let d = col[1] - lb_l;
      let bits = vec4<u32>(16u, 32u, 64u, 128u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_l);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f16>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    {
      let d = col[2] - lb_r;
      let bits = vec4<u32>(256u, 512u, 1024u, 2048u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_r);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f16>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    {
      let d = col[3] - lb_r;
      let bits = vec4<u32>(4096u, 8192u, 16384u, 32768u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_r);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f16>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    lo = lsb | (msb << 16u);
  } else {
    let pi = bitcast<vec4<u32>>(vec4<f32>(qo, qh.r) + MAGIC) ^ vec4<u32>(MAGIC_BITS);
    let ro = pi.x; let go = pi.y; let bo = pi.z; let rh = pi.w;
    // ETC1-view overflow fixes. R and G fields read as base + signed 3-bit
    // delta (x >> 3, x & 7) must stay in [0, 31]: signed3(v) = (v ^ 4) − 4.
    let xr = (ro << 1u) | (go >> 6u);
    let xg = ((go & 63u) << 1u) | (bo >> 5u);
    let r_fix = select(0u, 0x80000000u, (xr >> 3u) + ((xr & 7u) ^ 4u) < 4u);
    let g_fix = select(0u, 0x800000u, (xg >> 3u) + ((xg & 7u) ^ 4u) < 4u);
    // B must overflow: bits 47-45 = 111 with bit 42 = 0 when p + q >= 4,
    // else 000 with bit 42 = 1.
    let b_fix = select(0x400u, 0xE000u, ((bo >> 3u) & 3u) + ((bo >> 1u) & 3u) >= 4u);
    // go + (go & 64) moves GO bit 6 up one place (bit 24; bit 23 is g_fix);
    // rh + (rh & 62) spreads RH around the diff bit.
    hi = r_fix | (ro << 25u) | ((go + (go & 64u)) << 17u) | g_fix
       | ((bo & 32u) << 11u) | ((bo & 24u) << 8u) | ((bo & 7u) << 7u) | b_fix
       | (rh + (rh & 62u)) | 2u;
    // GH·2^25 | BH·2^19 | RV·2^13 | GV·2^6 | BV: two exact float field sums.
    lo = (bitcast<u32>(fma(qh.g, 64.0, qh.b) + MAGIC) << 19u) | (bitcast<u32>(fma(fma(qv.r, 128.0, qv.g), 64.0, qv.b) + MAGIC) ^ MAGIC_BITS);
  }

  dst[block_index] = vec2<u32>(bswap(hi), bswap(lo));
}
`,_a=class extends Qi{static requiredFeature=Bi.ETC2;static textureFormats=[Z.ETC2_RGB8,Z.ETC2_RGB8_SRGB];get label(){return`etc2`}get bytesPerBlock(){return 8}get supportsSrgb(){return!0}wgslSource(){return ha}wgslSourceFastF16(){return ga}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`etc2-rgb8unorm-srgb`:`etc2-rgb8unorm`}},va=`// EAC R11 (unsigned) compute shader encoder — f32 module.
//
// Each invocation encodes one 4x4 block of the source's R channel into an
// 8-byte EAC R11 block (2 x u32 in the destination storage buffer). The
// mobile-side analogue of BC4: 4 bpp, one channel, 11-bit reconstruction.
//
// Block layout (big-endian bit order):
//   byte 0     : base codeword
//   byte 1     : multiplier (high nibble) | modifier table (low nibble)
//   bytes 2..7 : 16 × 3-bit modifier indices, pixel 0 in the TOP three
//                bits; pixels are COLUMN-major (pixel = x·4 + y)
// Decode, in 11-bit units: clamp(base·8 + 4 + modifier·M, 0, 2047) with
// M = multiplier·8, or 1 when the multiplier is 0; the sampler returns
// value/2047. Every table is symmetric about −½: its eight modifiers are
// −½ ± (p + ½) for the four positive entries p, so the palette is a centre
// C = base·8 + 4 − M/2 plus/minus four magnitudes (2p + 1)·M/2.
//
// Algorithm — everything in EXACT 11-bit integer (or half-integer)
// arithmetic, so the f16 module, the WebGL port and the CPU reference
// (eac_r11_ref.ts) agree byte for byte:
//   • TARGETS: each texel's 8-bit value v maps to T = round(v·2047/255)
//     (0 → 0 and 255 → 2047 exactly), held relative to the block minimum.
//   • CANDIDATES: the block's 8-bit span and its shape index a 164-entry
//     table of two (modifier table, multiplier rule) picks. The shape is the
//     mean distance of the texels from the mid-range, as a fraction of the
//     half-span, in four buckets: low for blocks that sit near their middle
//     (tables with tight inner steps win), high for two-level blocks (tables
//     with their steps at the ends win). The multiplier rule is
//     round(half-span / largest magnitude) — the table just covers the
//     block — or that plus one, or multiplier 0 (1/8-step precision, for
//     spans of a few levels). The table was fitted offline, per cell, on
//     roughness / AO / displacement / mask / normal-channel textures (best
//     pair on this encoder's own policy, every texture weighted alike).
//   • SCORE: each candidate is scored with the palette centre on the block's
//     mid-range: per texel, the magnitude whose threshold interval holds its
//     distance from the centre (thresholds are the midpoints of neighbouring
//     magnitudes; the outermost magnitude is clamped to the [0, 2047] range
//     on each side). The pass sums the squared residuals E and the SIGNED
//     residuals S.
//   • BASE: S / 16 is the mean residual, so stepping the base by
//     round(S / 128) zeroes it, and with the texels' magnitudes unchanged
//     that leaves an error of E − 16·step·S + 1024·step². The candidate with
//     the lower predicted error wins, at its stepped base — the phase of the
//     palette against the data is fitted without scoring any other base.
//   • INDICES: against the final palette, with every magnitude clamped to
//     [0, 2047] on the texel's side (so texels at 0 or 255 are matched
//     exactly by an over-reaching palette: masks keep true black and white),
//     a texel's index is the number of thresholds below its distance. The
//     3-bit indices are packed as float fields Σ i·8^k (exact below 2^24),
//     one 24-bit word per pair of columns.
// Two scores + one index pass per block, each four vec4 steps. Measured
// over 17 textures (mean PSNR): a third pick is +0.3 dB for +24% GPU time;
// one pick is −0.8 dB; scoring on half the texels −0.3 dB.

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// 2p + 1 for the four positive modifiers p of each table.
const QV = array<vec4<f32>, 16>(
  vec4<f32>(5.0, 11.0, 17.0, 29.0), vec4<f32>(5.0, 13.0, 19.0, 25.0),
  vec4<f32>(3.0, 9.0, 15.0, 25.0),  vec4<f32>(3.0, 7.0, 11.0, 25.0),
  vec4<f32>(5.0, 11.0, 15.0, 23.0), vec4<f32>(5.0, 13.0, 17.0, 21.0),
  vec4<f32>(7.0, 13.0, 15.0, 21.0), vec4<f32>(5.0, 9.0, 15.0, 21.0),
  vec4<f32>(3.0, 11.0, 15.0, 19.0), vec4<f32>(3.0, 9.0, 15.0, 19.0),
  vec4<f32>(3.0, 7.0, 15.0, 19.0),  vec4<f32>(3.0, 9.0, 13.0, 19.0),
  vec4<f32>(5.0, 7.0, 13.0, 19.0),  vec4<f32>(1.0, 3.0, 5.0, 19.0),
  vec4<f32>(7.0, 11.0, 15.0, 17.0), vec4<f32>(5.0, 9.0, 13.0, 17.0));
// Per table, with q0..q3 the row above: the two inner thresholds
// (q0 + q1) / 2 and (q1 + q2) / 2, then 4·q3 + ½ and 1 / (8·q3) for the
// covering-multiplier rule.
const QT = array<vec4<f32>, 16>(
  vec4<f32>(8.0, 14.0, 116.5, 1.0 / 232.0), vec4<f32>(9.0, 16.0, 100.5, 1.0 / 200.0),
  vec4<f32>(6.0, 12.0, 100.5, 1.0 / 200.0), vec4<f32>(5.0, 9.0, 100.5, 1.0 / 200.0),
  vec4<f32>(8.0, 13.0, 92.5, 1.0 / 184.0), vec4<f32>(9.0, 15.0, 84.5, 1.0 / 168.0),
  vec4<f32>(10.0, 14.0, 84.5, 1.0 / 168.0), vec4<f32>(7.0, 12.0, 84.5, 1.0 / 168.0),
  vec4<f32>(7.0, 13.0, 76.5, 1.0 / 152.0), vec4<f32>(6.0, 12.0, 76.5, 1.0 / 152.0),
  vec4<f32>(5.0, 11.0, 76.5, 1.0 / 152.0), vec4<f32>(6.0, 11.0, 76.5, 1.0 / 152.0),
  vec4<f32>(6.0, 10.0, 76.5, 1.0 / 152.0), vec4<f32>(2.0, 4.0, 76.5, 1.0 / 152.0),
  vec4<f32>(9.0, 13.0, 68.5, 1.0 / 136.0), vec4<f32>(7.0, 11.0, 68.5, 1.0 / 136.0));

// (Span, shape) → two candidates, 6 bits each (low first): table in bits
// 0..3, rule in bits 4..5 (0 = covering multiplier, 1 = that + 1,
// 2 = multiplier 0). Index = span bucket · 4 + shape bucket; span bucket =
// the 8-bit span below 32, then 8 sub-buckets per octave of span, 40 for
// full-range blocks (span 255: both black and white).
const LUT = array<u32, 164>(
  0xb63u, 0xb63u, 0xb63u, 0xb63u, 0xae8u, 0xae8u, 0xae8u, 0xae8u, 0xae4u, 0xae4u,
  0x92bu, 0x969u, 0x360u, 0x360u, 0x84du, 0x360u, 0x80du, 0x360u, 0x360u, 0x360u,
  0x80du, 0x80du, 0x360u, 0x340u, 0x342u, 0x342u, 0x74du, 0x74du, 0x74du, 0x74du,
  0x0cdu, 0x303u, 0x35du, 0x35du, 0x0ddu, 0x74cu, 0x0ddu, 0x0ddu, 0x2ddu, 0x09du,
  0x743u, 0x743u, 0x743u, 0x743u, 0x0ddu, 0x0ddu, 0x0ddu, 0x743u, 0x743u, 0x743u,
  0x743u, 0x0cfu, 0x2c3u, 0x2c3u, 0x0cbu, 0x2cfu, 0x2cau, 0x2cau, 0x2cfu, 0x3ceu,
  0x24au, 0x24au, 0x3c9u, 0x3c6u, 0x34bu, 0x289u, 0x3c9u, 0x3ceu, 0x348u, 0x2cau,
  0x24fu, 0x38fu, 0x34bu, 0x2cau, 0x24fu, 0x388u, 0x344u, 0x28bu, 0x24bu, 0x308u,
  0x34au, 0x2cdu, 0x2cau, 0x202u, 0x340u, 0x28bu, 0x2c7u, 0x1c5u, 0x2c7u, 0x2c7u,
  0x2c7u, 0x141u, 0x1c2u, 0x1c2u, 0x147u, 0x144u, 0x084u, 0x084u, 0x081u, 0x044u,
  0x0c2u, 0x0c2u, 0x081u, 0x7c1u, 0x0c2u, 0x0c2u, 0x042u, 0x081u, 0x0c2u, 0x0c2u,
  0x042u, 0x05bu, 0x080u, 0x080u, 0x081u, 0x04fu, 0x002u, 0x002u, 0x040u, 0x38fu,
  0x080u, 0x080u, 0x040u, 0x00eu, 0x002u, 0x002u, 0x200u, 0x00eu, 0x080u, 0x080u,
  0x3c9u, 0x385u, 0x2c2u, 0x2c2u, 0x089u, 0x20eu, 0x08bu, 0x08bu, 0x1c9u, 0x14eu,
  0x084u, 0x084u, 0x207u, 0x10eu, 0x042u, 0x042u, 0x081u, 0x28eu, 0x042u, 0x042u,
  0x042u, 0x14eu, 0x08bu, 0x08bu, 0x2c9u, 0x389u, 0x009u, 0x009u, 0x009u, 0x14eu,
  0x655u, 0x655u, 0x655u, 0x655u);

// Edge blocks: one quad's R from four clamped texel loads, in gather order
// (x=(0,1) y=(1,1) z=(1,0) w=(0,0)).
fn load_quad(qo: vec2<i32>, mx: vec2<i32>) -> vec4<f32> {
  return vec4<f32>(
    textureLoad(src_tex, min(qo + vec2<i32>(0, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 0), mx), 0).r,
    textureLoad(src_tex, min(qo, mx), 0).r);
}

// Index weights 8^k for the big-endian, column-major index field. Quads 0
// and 1 hold rows 0..1 of their two columns, quads 2 and 3 rows 2..3
// (gather order x,y,z,w = (0,1),(1,1),(1,0),(0,0)).
const WA = vec4<f32>(262144.0, 64.0, 512.0, 2097152.0);
const WB = vec4<f32>(4096.0, 1.0, 8.0, 32768.0);

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }
  let bi = gid.y * params.blocks_x + gid.x;
  let org = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load 4×4 R as quad-major vec4s in gather order, straight to 11-bit
  // targets: round(v·2047/255) = floor(unorm·2047 + ½) (the nearest a
  // product gets to a rounding boundary is 0.002, far above f32 error).
  var u: array<vec4<f32>, 4>;
  if (u32(org.x) + 4u <= params.width && u32(org.y) + 4u <= params.height) {
    let cc = (vec2<f32>(org) + 1.0) / vec2<f32>(textureDimensions(src_tex));
    u[0] = floor(textureGather(0, src_tex, smp, cc) * 2047.0 + 0.5);
    u[1] = floor(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)) * 2047.0 + 0.5);
    u[2] = floor(textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)) * 2047.0 + 0.5);
    u[3] = floor(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)) * 2047.0 + 0.5);
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    u[0] = floor(load_quad(org + vec2<i32>(0, 0), mx) * 2047.0 + 0.5);
    u[1] = floor(load_quad(org + vec2<i32>(2, 0), mx) * 2047.0 + 0.5);
    u[2] = floor(load_quad(org + vec2<i32>(0, 2), mx) * 2047.0 + 0.5);
    u[3] = floor(load_quad(org + vec2<i32>(2, 2), mx) * 2047.0 + 0.5);
  }
  let mn = min(min(u[0], u[1]), min(u[2], u[3]));
  let mxv = max(max(u[0], u[1]), max(u[2], u[3]));
  let tmin = min(min(mn.x, mn.y), min(mn.z, mn.w));
  let tmax = max(max(mxv.x, mxv.y), max(mxv.z, mxv.w));
  // Targets relative to the block minimum.
  u[0] = u[0] - tmin;
  u[1] = u[1] - tmin;
  u[2] = u[2] - tmin;
  u[3] = u[3] - tmin;

  let h2f = tmax - tmin;        // twice the half-span
  let mid2f = tmin + tmax;      // twice the mid-range
  // 8-bit span (T is monotone in v, and v = round(T·255/2047)).
  let s8 = u32(floor(tmax * (255.0 / 2047.0) + 0.5) - floor(tmin * (255.0 / 2047.0) + 0.5));
  let sub = (s8 >> (2u + u32(s8 >= 64u) + u32(s8 >= 128u))) & 7u;
  // Shape bucket: floor(4 · Σ|2T − (min + max)| / (16 · span + 1)), as
  // three exact comparisons.
  let f4 = abs(u[0] + u[0] - h2f) + abs(u[1] + u[1] - h2f) + abs(u[2] + u[2] - h2f) + abs(u[3] + u[3] - h2f);
  let fx = 4.0 * (f4.x + f4.y + f4.z + f4.w);
  let fd = 16.0 * h2f + 1.0;
  let fb = u32(fx >= fd) + u32(fx >= 2.0 * fd) + u32(fx >= 3.0 * fd);
  let lut = LUT[select(select(32u + sub, s8, s8 < 32u), 40u, s8 == 255u) * 4u + fb];

  var best = 3.0e38;
  var bt = 0u; var bmf = 0.0; var bbf = 0.0;   // best table / multiplier / base
  for (var k: u32 = 0u; k < 2u; k = k + 1u) {
    let c = (lut >> (6u * k)) & 63u;
    let tab = c & 15u;
    let rule = c >> 4u;
    let qv = QV[tab];
    let qt = QT[tab];
    // Covering multiplier floor((h2 + 4·q3) / (8·q3)); the extra ½ keeps the
    // product off integer boundaries, so the floor is exact.
    var mulf = clamp(floor((h2f + qt.z) * qt.w), 1.0, 15.0);
    mulf = select(mulf, min(mulf + 1.0, 15.0), rule == 1u);
    let fine = rule == 2u;
    let half_m = select(4.0 * mulf, 0.5, fine);
    let basf = min(floor((mid2f + 2.0 * half_m) * 0.0625), 255.0);
    let cr = 8.0 * basf + 4.0 - half_m - tmin;   // centre, relative
    let mf = qv * half_m;
    // Outermost magnitude and its threshold, clamped per side (+, −). With a
    // multiplier the distances are integers, so a half-integer threshold is
    // floored: the same comparison, and exact in f16 at any magnitude.
    let m3f = min(vec2<f32>(mf.w), vec2<f32>(2047.0 - tmin - cr, cr + tmin));
    let t2r = (vec2<f32>(mf.z) + m3f) * 0.5;
    let t2f = select(floor(t2r), t2r, vec2<bool>(fine));
    let t01 = qt.xy * half_m;
    let m0 = vec4<f32>(mf.x);
    let m1 = vec4<f32>(mf.y);
    let m2 = vec4<f32>(mf.z);
    let m3p = vec4<f32>(m3f.x);
    let m3n = vec4<f32>(m3f.y);
    let t0 = vec4<f32>(t01.x);
    let t1 = vec4<f32>(t01.y);
    let t2p = vec4<f32>(t2f.x);
    let t2n = vec4<f32>(t2f.y);
    var ev = vec4<f32>(0.0);
    var sv = vec4<f32>(0.0);
    for (var q: u32 = 0u; q < 4u; q = q + 1u) {
      let d = u[q] - cr;
      let a = abs(d);
      let pos = d >= vec4<f32>(0.0);
      var ms = select(m0, m1, a > t0);
      ms = select(ms, m2, a > t1);
      ms = select(ms, select(m3n, m3p, pos), a > select(t2n, t2p, pos));
      let rh = a - ms;
      let rf = select(-rh, rh, pos);
      ev = ev + rf * rf;
      sv = sv + rf;
    }
    let e = ev.x + ev.y + ev.z + ev.w;
    let s = sv.x + sv.y + sv.z + sv.w;
    // Base step that zeroes the mean residual, and the error it predicts.
    let nb = clamp(basf + floor((s + 64.0) * 0.0078125), 0.0, 255.0);
    let db = nb - basf;
    let ep = e - 16.0 * db * s + 1024.0 * db * db;
    if (ep < best) { best = ep; bt = tab; bmf = select(mulf, 0.0, fine); bbf = nb; }
  }
  let bm = u32(bmf);
  let bb = u32(bbf);

  // Index pass against the final (table, multiplier, base): the number of
  // thresholds below the texel's distance, with all four magnitudes clamped
  // to the [0, 2047] range on its side.
  let fine = bm == 0u;
  let half_m = select(4.0 * bmf, 0.5, fine);
  let cr = 8.0 * bbf + 4.0 - half_m - tmin;
  let mf = QV[bt] * half_m;
  let np = min(mf, vec4<f32>(2047.0 - tmin - cr));
  let nn = min(mf, vec4<f32>(cr + tmin));
  let tpr = (np.xyz + np.yzw) * 0.5;
  let tnr = (nn.xyz + nn.yzw) * 0.5;
  let tp = select(floor(tpr), tpr, vec3<bool>(fine));
  let tn = select(floor(tnr), tnr, vec3<bool>(fine));
  var pk = vec2<f32>(0.0);   // (columns 0..1, columns 2..3) index words
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let d = u[q] - cr;
    let a = abs(d);
    let pos = d >= vec4<f32>(0.0);
    let i = select(vec4<f32>(0.0), vec4<f32>(4.0), pos)
      + select(vec4<f32>(0.0), vec4<f32>(1.0), a > select(vec4<f32>(tn.x), vec4<f32>(tp.x), pos))
      + select(vec4<f32>(0.0), vec4<f32>(1.0), a > select(vec4<f32>(tn.y), vec4<f32>(tp.y), pos))
      + select(vec4<f32>(0.0), vec4<f32>(1.0), a > select(vec4<f32>(tn.z), vec4<f32>(tp.z), pos));
    let p = dot(i, select(WA, WB, q >= 2u));
    let lo = (q & 1u) == 1u;
    pk = pk + vec2<f32>(select(p, 0.0, lo), select(0.0, p, lo));
  }
  let hi24 = u32(pk.x);
  let lo24 = u32(pk.y);

  // Bytes 0..7 as two little-endian u32s.
  let o = bi * 2u;
  dst[o] = bb | (((bm << 4u) | bt) << 8u) | ((hi24 >> 16u) << 16u) | (((hi24 >> 8u) & 255u) << 24u);
  dst[o + 1u] = (hi24 & 255u) | ((lo24 >> 16u) << 8u) | (((lo24 >> 8u) & 255u) << 16u) | ((lo24 & 255u) << 24u);
}
`,ya=`// EAC R11 (unsigned) compute shader encoder — EXACT-VALUE f16 module
// (requires the shader-f16 feature; eac_r11.wgsl is the f32 fallback).
//
// Same algorithm as eac_r11.wgsl, with the per-texel vectors (targets,
// distances, magnitudes, thresholds, residuals) held in f16. Every one of
// those is an integer or half-integer f16 represents exactly — targets
// relative to the block minimum are ≤ 2047, magnitudes ≤ 1740, thresholds
// are floored to integers whenever a multiplier is in play, and
// half-integers only occur with multiplier 0, whose blocks span a few
// levels — so the output matches the f32 module byte for byte. The residual
// sums (squares up to 2^24) stay f32.
//
// Each invocation encodes one 4x4 block of the source's R channel into an
// 8-byte EAC R11 block (2 x u32 in the destination storage buffer). The
// mobile-side analogue of BC4: 4 bpp, one channel, 11-bit reconstruction.
//
// Block layout (big-endian bit order):
//   byte 0     : base codeword
//   byte 1     : multiplier (high nibble) | modifier table (low nibble)
//   bytes 2..7 : 16 × 3-bit modifier indices, pixel 0 in the TOP three
//                bits; pixels are COLUMN-major (pixel = x·4 + y)
// Decode, in 11-bit units: clamp(base·8 + 4 + modifier·M, 0, 2047) with
// M = multiplier·8, or 1 when the multiplier is 0; the sampler returns
// value/2047. Every table is symmetric about −½: its eight modifiers are
// −½ ± (p + ½) for the four positive entries p, so the palette is a centre
// C = base·8 + 4 − M/2 plus/minus four magnitudes (2p + 1)·M/2.
//
// Algorithm — everything in EXACT 11-bit integer (or half-integer)
// arithmetic, so the f16 module, the WebGL port and the CPU reference
// (eac_r11_ref.ts) agree byte for byte:
//   • TARGETS: each texel's 8-bit value v maps to T = round(v·2047/255)
//     (0 → 0 and 255 → 2047 exactly), held relative to the block minimum.
//   • CANDIDATES: the block's 8-bit span and its shape index a 164-entry
//     table of two (modifier table, multiplier rule) picks. The shape is the
//     mean distance of the texels from the mid-range, as a fraction of the
//     half-span, in four buckets: low for blocks that sit near their middle
//     (tables with tight inner steps win), high for two-level blocks (tables
//     with their steps at the ends win). The multiplier rule is
//     round(half-span / largest magnitude) — the table just covers the
//     block — or that plus one, or multiplier 0 (1/8-step precision, for
//     spans of a few levels). The table was fitted offline, per cell, on
//     roughness / AO / displacement / mask / normal-channel textures (best
//     pair on this encoder's own policy, every texture weighted alike).
//   • SCORE: each candidate is scored with the palette centre on the block's
//     mid-range: per texel, the magnitude whose threshold interval holds its
//     distance from the centre (thresholds are the midpoints of neighbouring
//     magnitudes; the outermost magnitude is clamped to the [0, 2047] range
//     on each side). The pass sums the squared residuals E and the SIGNED
//     residuals S.
//   • BASE: S / 16 is the mean residual, so stepping the base by
//     round(S / 128) zeroes it, and with the texels' magnitudes unchanged
//     that leaves an error of E − 16·step·S + 1024·step². The candidate with
//     the lower predicted error wins, at its stepped base — the phase of the
//     palette against the data is fitted without scoring any other base.
//   • INDICES: against the final palette, with every magnitude clamped to
//     [0, 2047] on the texel's side (so texels at 0 or 255 are matched
//     exactly by an over-reaching palette: masks keep true black and white),
//     a texel's index is the number of thresholds below its distance. The
//     3-bit indices are packed as float fields Σ i·8^k (exact below 2^24),
//     one 24-bit word per pair of columns.
// Two scores + one index pass per block, each four vec4 steps. Measured
// over 17 textures (mean PSNR): a third pick is +0.3 dB for +24% GPU time;
// one pick is −0.8 dB; scoring on half the texels −0.3 dB.

enable f16;
alias h = f16;
alias h4 = vec4<f16>;

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// 2p + 1 for the four positive modifiers p of each table.
const QV = array<vec4<f32>, 16>(
  vec4<f32>(5.0, 11.0, 17.0, 29.0), vec4<f32>(5.0, 13.0, 19.0, 25.0),
  vec4<f32>(3.0, 9.0, 15.0, 25.0),  vec4<f32>(3.0, 7.0, 11.0, 25.0),
  vec4<f32>(5.0, 11.0, 15.0, 23.0), vec4<f32>(5.0, 13.0, 17.0, 21.0),
  vec4<f32>(7.0, 13.0, 15.0, 21.0), vec4<f32>(5.0, 9.0, 15.0, 21.0),
  vec4<f32>(3.0, 11.0, 15.0, 19.0), vec4<f32>(3.0, 9.0, 15.0, 19.0),
  vec4<f32>(3.0, 7.0, 15.0, 19.0),  vec4<f32>(3.0, 9.0, 13.0, 19.0),
  vec4<f32>(5.0, 7.0, 13.0, 19.0),  vec4<f32>(1.0, 3.0, 5.0, 19.0),
  vec4<f32>(7.0, 11.0, 15.0, 17.0), vec4<f32>(5.0, 9.0, 13.0, 17.0));
// Per table, with q0..q3 the row above: the two inner thresholds
// (q0 + q1) / 2 and (q1 + q2) / 2, then 4·q3 + ½ and 1 / (8·q3) for the
// covering-multiplier rule.
const QT = array<vec4<f32>, 16>(
  vec4<f32>(8.0, 14.0, 116.5, 1.0 / 232.0), vec4<f32>(9.0, 16.0, 100.5, 1.0 / 200.0),
  vec4<f32>(6.0, 12.0, 100.5, 1.0 / 200.0), vec4<f32>(5.0, 9.0, 100.5, 1.0 / 200.0),
  vec4<f32>(8.0, 13.0, 92.5, 1.0 / 184.0), vec4<f32>(9.0, 15.0, 84.5, 1.0 / 168.0),
  vec4<f32>(10.0, 14.0, 84.5, 1.0 / 168.0), vec4<f32>(7.0, 12.0, 84.5, 1.0 / 168.0),
  vec4<f32>(7.0, 13.0, 76.5, 1.0 / 152.0), vec4<f32>(6.0, 12.0, 76.5, 1.0 / 152.0),
  vec4<f32>(5.0, 11.0, 76.5, 1.0 / 152.0), vec4<f32>(6.0, 11.0, 76.5, 1.0 / 152.0),
  vec4<f32>(6.0, 10.0, 76.5, 1.0 / 152.0), vec4<f32>(2.0, 4.0, 76.5, 1.0 / 152.0),
  vec4<f32>(9.0, 13.0, 68.5, 1.0 / 136.0), vec4<f32>(7.0, 11.0, 68.5, 1.0 / 136.0));

// (Span, shape) → two candidates, 6 bits each (low first): table in bits
// 0..3, rule in bits 4..5 (0 = covering multiplier, 1 = that + 1,
// 2 = multiplier 0). Index = span bucket · 4 + shape bucket; span bucket =
// the 8-bit span below 32, then 8 sub-buckets per octave of span, 40 for
// full-range blocks (span 255: both black and white).
const LUT = array<u32, 164>(
  0xb63u, 0xb63u, 0xb63u, 0xb63u, 0xae8u, 0xae8u, 0xae8u, 0xae8u, 0xae4u, 0xae4u,
  0x92bu, 0x969u, 0x360u, 0x360u, 0x84du, 0x360u, 0x80du, 0x360u, 0x360u, 0x360u,
  0x80du, 0x80du, 0x360u, 0x340u, 0x342u, 0x342u, 0x74du, 0x74du, 0x74du, 0x74du,
  0x0cdu, 0x303u, 0x35du, 0x35du, 0x0ddu, 0x74cu, 0x0ddu, 0x0ddu, 0x2ddu, 0x09du,
  0x743u, 0x743u, 0x743u, 0x743u, 0x0ddu, 0x0ddu, 0x0ddu, 0x743u, 0x743u, 0x743u,
  0x743u, 0x0cfu, 0x2c3u, 0x2c3u, 0x0cbu, 0x2cfu, 0x2cau, 0x2cau, 0x2cfu, 0x3ceu,
  0x24au, 0x24au, 0x3c9u, 0x3c6u, 0x34bu, 0x289u, 0x3c9u, 0x3ceu, 0x348u, 0x2cau,
  0x24fu, 0x38fu, 0x34bu, 0x2cau, 0x24fu, 0x388u, 0x344u, 0x28bu, 0x24bu, 0x308u,
  0x34au, 0x2cdu, 0x2cau, 0x202u, 0x340u, 0x28bu, 0x2c7u, 0x1c5u, 0x2c7u, 0x2c7u,
  0x2c7u, 0x141u, 0x1c2u, 0x1c2u, 0x147u, 0x144u, 0x084u, 0x084u, 0x081u, 0x044u,
  0x0c2u, 0x0c2u, 0x081u, 0x7c1u, 0x0c2u, 0x0c2u, 0x042u, 0x081u, 0x0c2u, 0x0c2u,
  0x042u, 0x05bu, 0x080u, 0x080u, 0x081u, 0x04fu, 0x002u, 0x002u, 0x040u, 0x38fu,
  0x080u, 0x080u, 0x040u, 0x00eu, 0x002u, 0x002u, 0x200u, 0x00eu, 0x080u, 0x080u,
  0x3c9u, 0x385u, 0x2c2u, 0x2c2u, 0x089u, 0x20eu, 0x08bu, 0x08bu, 0x1c9u, 0x14eu,
  0x084u, 0x084u, 0x207u, 0x10eu, 0x042u, 0x042u, 0x081u, 0x28eu, 0x042u, 0x042u,
  0x042u, 0x14eu, 0x08bu, 0x08bu, 0x2c9u, 0x389u, 0x009u, 0x009u, 0x009u, 0x14eu,
  0x655u, 0x655u, 0x655u, 0x655u);

// Edge blocks: one quad's R from four clamped texel loads, in gather order
// (x=(0,1) y=(1,1) z=(1,0) w=(0,0)).
fn load_quad(qo: vec2<i32>, mx: vec2<i32>) -> vec4<f32> {
  return vec4<f32>(
    textureLoad(src_tex, min(qo + vec2<i32>(0, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 0), mx), 0).r,
    textureLoad(src_tex, min(qo, mx), 0).r);
}

// Index weights 8^k for the big-endian, column-major index field. Quads 0
// and 1 hold rows 0..1 of their two columns, quads 2 and 3 rows 2..3
// (gather order x,y,z,w = (0,1),(1,1),(1,0),(0,0)).
const WA = vec4<f32>(262144.0, 64.0, 512.0, 2097152.0);
const WB = vec4<f32>(4096.0, 1.0, 8.0, 32768.0);

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }
  let bi = gid.y * params.blocks_x + gid.x;
  let org = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load 4×4 R as quad-major vec4s in gather order, straight to 11-bit
  // targets: round(v·2047/255) = floor(unorm·2047 + ½) (the nearest a
  // product gets to a rounding boundary is 0.002, far above f32 error).
  var u: array<vec4<f32>, 4>;
  if (u32(org.x) + 4u <= params.width && u32(org.y) + 4u <= params.height) {
    let cc = (vec2<f32>(org) + 1.0) / vec2<f32>(textureDimensions(src_tex));
    u[0] = floor(textureGather(0, src_tex, smp, cc) * 2047.0 + 0.5);
    u[1] = floor(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)) * 2047.0 + 0.5);
    u[2] = floor(textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)) * 2047.0 + 0.5);
    u[3] = floor(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)) * 2047.0 + 0.5);
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    u[0] = floor(load_quad(org + vec2<i32>(0, 0), mx) * 2047.0 + 0.5);
    u[1] = floor(load_quad(org + vec2<i32>(2, 0), mx) * 2047.0 + 0.5);
    u[2] = floor(load_quad(org + vec2<i32>(0, 2), mx) * 2047.0 + 0.5);
    u[3] = floor(load_quad(org + vec2<i32>(2, 2), mx) * 2047.0 + 0.5);
  }
  let mn = min(min(u[0], u[1]), min(u[2], u[3]));
  let mxv = max(max(u[0], u[1]), max(u[2], u[3]));
  let tmin = min(min(mn.x, mn.y), min(mn.z, mn.w));
  let tmax = max(max(mxv.x, mxv.y), max(mxv.z, mxv.w));
  // Targets relative to the block minimum, as exact f16 integers.
  var t: array<h4, 4>;
  t[0] = h4(u[0] - tmin);
  t[1] = h4(u[1] - tmin);
  t[2] = h4(u[2] - tmin);
  t[3] = h4(u[3] - tmin);

  let h2f = tmax - tmin;        // twice the half-span
  let mid2f = tmin + tmax;      // twice the mid-range
  // 8-bit span (T is monotone in v, and v = round(T·255/2047)).
  let s8 = u32(floor(tmax * (255.0 / 2047.0) + 0.5) - floor(tmin * (255.0 / 2047.0) + 0.5));
  let sub = (s8 >> (2u + u32(s8 >= 64u) + u32(s8 >= 128u))) & 7u;
  // Shape bucket: floor(4 · Σ|2T − (min + max)| / (16 · span + 1)), as
  // three exact comparisons.
  let f4 = abs(u[0] + u[0] - mid2f) + abs(u[1] + u[1] - mid2f) + abs(u[2] + u[2] - mid2f) + abs(u[3] + u[3] - mid2f);
  let fx = 4.0 * (f4.x + f4.y + f4.z + f4.w);
  let fd = 16.0 * h2f + 1.0;
  let fb = u32(fx >= fd) + u32(fx >= 2.0 * fd) + u32(fx >= 3.0 * fd);
  let lut = LUT[select(select(32u + sub, s8, s8 < 32u), 40u, s8 == 255u) * 4u + fb];

  var best = 3.0e38;
  var bt = 0u; var bmf = 0.0; var bbf = 0.0;   // best table / multiplier / base
  for (var k: u32 = 0u; k < 2u; k = k + 1u) {
    let c = (lut >> (6u * k)) & 63u;
    let tab = c & 15u;
    let rule = c >> 4u;
    let qv = QV[tab];
    let qt = QT[tab];
    // Covering multiplier floor((h2 + 4·q3) / (8·q3)); the extra ½ keeps the
    // product off integer boundaries, so the floor is exact.
    var mulf = clamp(floor((h2f + qt.z) * qt.w), 1.0, 15.0);
    mulf = select(mulf, min(mulf + 1.0, 15.0), rule == 1u);
    let fine = rule == 2u;
    let half_m = select(4.0 * mulf, 0.5, fine);
    let basf = min(floor((mid2f + 2.0 * half_m) * 0.0625), 255.0);
    let cr = 8.0 * basf + 4.0 - half_m - tmin;   // centre, relative
    let mf = qv * half_m;
    // Outermost magnitude and its threshold, clamped per side (+, −). With a
    // multiplier the distances are integers, so a half-integer threshold is
    // floored: the same comparison, and exact in f16 at any magnitude.
    let m3f = min(vec2<f32>(mf.w), vec2<f32>(2047.0 - tmin - cr, cr + tmin));
    let t2r = (vec2<f32>(mf.z) + m3f) * 0.5;
    let t2f = select(floor(t2r), t2r, vec2<bool>(fine));
    let t01 = qt.xy * half_m;
    let mh = h4(mf);
    let m3h = vec2<f16>(m3f);
    let th = h4(vec4<f32>(t01, t2f));
    let m0 = h4(mh.x);
    let m1 = h4(mh.y);
    let m2 = h4(mh.z);
    let m3p = h4(m3h.x);
    let m3n = h4(m3h.y);
    let t0 = h4(th.x);
    let t1 = h4(th.y);
    let t2p = h4(th.z);
    let t2n = h4(th.w);
    let crh = h(cr);
    var ev = vec4<f32>(0.0);
    var sv = vec4<f32>(0.0);
    for (var q: u32 = 0u; q < 4u; q = q + 1u) {
      let d = t[q] - crh;
      let a = abs(d);
      let pos = d >= h4(0.0);
      var ms = select(m0, m1, a > t0);
      ms = select(ms, m2, a > t1);
      ms = select(ms, select(m3n, m3p, pos), a > select(t2n, t2p, pos));
      let rh = a - ms;
      let rf = vec4<f32>(select(-rh, rh, pos));
      ev = ev + rf * rf;
      sv = sv + rf;
    }
    let e = ev.x + ev.y + ev.z + ev.w;
    let s = sv.x + sv.y + sv.z + sv.w;
    // Base step that zeroes the mean residual, and the error it predicts.
    let nb = clamp(basf + floor((s + 64.0) * 0.0078125), 0.0, 255.0);
    let db = nb - basf;
    let ep = e - 16.0 * db * s + 1024.0 * db * db;
    if (ep < best) { best = ep; bt = tab; bmf = select(mulf, 0.0, fine); bbf = nb; }
  }
  let bm = u32(bmf);
  let bb = u32(bbf);

  // Index pass against the final (table, multiplier, base): the number of
  // thresholds below the texel's distance, with all four magnitudes clamped
  // to the [0, 2047] range on its side.
  let fine = bm == 0u;
  let half_m = select(4.0 * bmf, 0.5, fine);
  let cr = 8.0 * bbf + 4.0 - half_m - tmin;
  let mf = QV[bt] * half_m;
  let np = min(mf, vec4<f32>(2047.0 - tmin - cr));
  let nn = min(mf, vec4<f32>(cr + tmin));
  let tpr = (np.xyz + np.yzw) * 0.5;
  let tnr = (nn.xyz + nn.yzw) * 0.5;
  let tp = vec3<f16>(select(floor(tpr), tpr, vec3<bool>(fine)));
  let tn = vec3<f16>(select(floor(tnr), tnr, vec3<bool>(fine)));
  let crh = h(cr);
  var pk = vec2<f32>(0.0);   // (columns 0..1, columns 2..3) index words
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let d = t[q] - crh;
    let a = abs(d);
    let pos = d >= h4(0.0);
    let i = select(h4(0.0), h4(4.0), pos)
      + select(h4(0.0), h4(1.0), a > select(h4(tn.x), h4(tp.x), pos))
      + select(h4(0.0), h4(1.0), a > select(h4(tn.y), h4(tp.y), pos))
      + select(h4(0.0), h4(1.0), a > select(h4(tn.z), h4(tp.z), pos));
    let p = dot(vec4<f32>(i), select(WA, WB, q >= 2u));
    let lo = (q & 1u) == 1u;
    pk = pk + vec2<f32>(select(p, 0.0, lo), select(0.0, p, lo));
  }
  let hi24 = u32(pk.x);
  let lo24 = u32(pk.y);

  // Bytes 0..7 as two little-endian u32s.
  let o = bi * 2u;
  dst[o] = bb | (((bm << 4u) | bt) << 8u) | ((hi24 >> 16u) << 16u) | (((hi24 >> 8u) & 255u) << 24u);
  dst[o + 1u] = (hi24 & 255u) | ((lo24 >> 16u) << 8u) | (((lo24 >> 8u) & 255u) << 16u) | ((lo24 & 255u) << 24u);
}
`,ba=class extends Qi{static requiredFeature=Bi.ETC2;static textureFormats=[Z.EAC_R11];get label(){return`eac-r11`}get bytesPerBlock(){return 8}get supportsSrgb(){return!1}get srcTextureFormat(){return`r8unorm`}wgslSource(){return va}wgslSourceFastF16(){return ya}gpuTextureFormat(){return`eac-r11unorm`}};function xa(e,t,n={}){let{colorSpace:r=`srgb`,preferredFormat:i,quality:a=`high`}=n,o=r===`srgb`&&t!==`singleChannel`,s=Hi(e),c={format:o?Z.BC1_SRGB:Z.BC1,encoderClass:ta,astcNormalRemap:!1},l={format:o?Z.ETC2_RGB8_SRGB:Z.ETC2_RGB8,encoderClass:_a,astcNormalRemap:!1};if(i===`bc1`){if(t!==`color`)console.warn(`[gputex] preferredFormat 'bc1' ignored for hint '${t}' \u2014 BC1 is for opaque colour: it has no real alpha channel and is unsuitable for normal maps and single-channel data.`);else if(s.bc)return c}if(a===`low`&&t===`color`){if(s.bc)return c;if(s.etc2)return l}if(t===`singleChannel`){if(s.bc)return{format:Z.BC4,encoderClass:ia,astcNormalRemap:!1};if(s.etc2)return{format:Z.EAC_R11,encoderClass:ba,astcNormalRemap:!1}}return s.bc?t===`normal`?{format:Z.BC5,encoderClass:sa,astcNormalRemap:!1}:{format:o?Z.BC7_SRGB:Z.BC7,encoderClass:ua,astcNormalRemap:!1}:s.astc?{format:o?Z.ASTC_4x4_SRGB:Z.ASTC_4x4,encoderClass:ma,astcNormalRemap:t===`normal`}:s.etc2&&t===`color`?l:{format:null,encoderClass:null,astcNormalRemap:!1}}function Sa(e,t){return 32-Math.clz32(Math.max(e,t))}var Ca=`
@group(0) @binding(0) var src : texture_2d<f32>;
@group(0) @binding(1) var dst : texture_storage_2d<rgba8unorm, write>;

// 2x2 box filter, clamp-to-edge fold on odd source dimensions, integer
// round-to-nearest — bit-exact with mipgen.ts downsample2x.
@compute @workgroup_size(8, 8, 1)
fn downsample(@builtin(global_invocation_id) gid : vec3<u32>) {
  let dstSize = textureDimensions(dst);
  if (gid.x >= dstSize.x || gid.y >= dstSize.y) { return; }
  let srcMax = textureDimensions(src) - vec2<u32>(1u, 1u);
  let x0 = min(gid.x * 2u, srcMax.x);
  let x1 = min(gid.x * 2u + 1u, srcMax.x);
  let y0 = min(gid.y * 2u, srcMax.y);
  let y1 = min(gid.y * 2u + 1u, srcMax.y);
  // round() recovers the exact byte values (unorm->f32 conversion is only
  // correctly-rounded, so a*255 is n +/- ~1e-5 — floor() would misround
  // sums divisible by 4 without it).
  let s = round(textureLoad(src, vec2<u32>(x0, y0), 0) * 255.0) +
          round(textureLoad(src, vec2<u32>(x1, y0), 0) * 255.0) +
          round(textureLoad(src, vec2<u32>(x0, y1), 0) * 255.0) +
          round(textureLoad(src, vec2<u32>(x1, y1), 0) * 255.0);
  textureStore(dst, gid.xy, floor((s + 2.0) * 0.25) / 255.0);
}
`,wa=new WeakMap;function Ta(e){let t=wa.get(e);return t||(t=e.createComputePipelineAsync({label:`gputex-mipgen-pipeline`,layout:`auto`,compute:{module:e.createShaderModule({label:`gputex-mipgen`,code:Ca}),entryPoint:`downsample`}}),wa.set(e,t),t.catch(()=>wa.delete(e))),t}async function Ea(e,t,{flipY:n=!1}={}){let r=t.width,i=t.height;if(!r||!i)throw Error(`generateGpuMipChain: source has no dimensions`);let a=Sa(r,i),o=e.createTexture({label:`gputex-mip-chain`,size:[r,i,1],format:`rgba8unorm`,mipLevelCount:a,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING});e.queue.copyExternalImageToTexture({source:t,flipY:n},{texture:o},[r,i,1]);let s=await Ta(e),c=e.createCommandEncoder({label:`gputex-mipgen`}),l=c.beginComputePass();l.setPipeline(s);for(let t=0;t+1<a;t++){let n=e.createBindGroup({label:`gputex-mipgen-bg-${t}`,layout:s.getBindGroupLayout(0),entries:[{binding:0,resource:o.createView({baseMipLevel:t,mipLevelCount:1})},{binding:1,resource:o.createView({baseMipLevel:t+1,mipLevelCount:1})}]});l.setBindGroup(0,n);let a=Math.max(1,r>>t+1),c=Math.max(1,i>>t+1);l.dispatchWorkgroups(Math.ceil(a/8),Math.ceil(c/8),1)}return l.end(),e.queue.submit([c.finish()]),o}Z.BC1,Z.BC1_SRGB,Z.BC4,Z.BC5,Z.BC7,Z.BC7_SRGB,Z.ASTC_4x4,Z.ASTC_4x4_SRGB,Z.ETC2_RGB8,Z.ETC2_RGB8_SRGB,Z.EAC_R11,Z.BC1_SRGB,Z.BC7_SRGB,Z.ASTC_4x4_SRGB,Z.ETC2_RGB8_SRGB;var Da=[`map`,`emissiveMap`,`roughnessMap`,`metalnessMap`,`aoMap`,`alphaMap`],Oa=256,ka=20,Aa=`
struct RepackParams {
  srcBase: u32,
  dstBase: u32,
  srcStride: u32,
  dstStride: u32,
  rows: u32,
};
@group(0) @binding(0) var<storage, read> src: array<vec2<u32>>;
@group(0) @binding(1) var<storage, read_write> dst: array<vec2<u32>>;
@group(0) @binding(2) var<uniform> p: RepackParams;

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= p.srcStride || gid.y >= p.rows) { return; }
  dst[p.dstBase + gid.y * p.dstStride + gid.x] = src[p.srcBase + gid.y * p.srcStride + gid.x];
}
`,ja={COPY_SRC:4,COPY_DST:8,UNIFORM:64,STORAGE:128},Ma={COPY_DST:2,TEXTURE_BINDING:4,RENDER_ATTACHMENT:16},Na=null,Pa=new Map,Fa=null,Ia=null,La=null;function Ra(e){return e.backend.device??null}function za(e,t){let n=Pa.get(t);return n||(n=new t({device:e,ownsDevice:!1}),Pa.set(t,n)),n}function Ba(e){if(!Fa){let t=e.createShaderModule({label:`gputex-repack256`,code:Aa});Fa=e.createComputePipelineAsync({label:`gputex-repack256-pipeline`,layout:`auto`,compute:{module:t,entryPoint:`main`}})}return Fa}function Va(e){let t=Ra(e);if(!t)return Promise.resolve();Na=t;let n=[Ba(t)];for(let{hint:e,colorSpace:r}of[{hint:`color`,colorSpace:`srgb`},{hint:`colorWithAlpha`,colorSpace:`srgb`},{hint:`singleChannel`,colorSpace:`linear`}]){let i=xa(t,e,{colorSpace:r,quality:`high`});i.encoderClass&&n.push(za(t,i.encoderClass).ready())}return Promise.allSettled(n).then(()=>void 0)}async function Ha(){let e=Na;Na=null,Fa=null;try{e?.queue&&await e.queue.onSubmittedWorkDone()}catch{}for(let e of Pa.values())e.destroy();Pa.clear(),Ia?.destroy(),Ia=null,La?.destroy(),La=null}function Ua(e,t){t.wrapS=e.wrapS,t.wrapT=e.wrapT,t.anisotropy=e.anisotropy,t.repeat.copy(e.repeat),t.offset.copy(e.offset),t.center.copy(e.center),t.rotation=e.rotation,t.matrixAutoUpdate=e.matrixAutoUpdate,t.name=e.name}function Wa(e,t,n,r){return t&&t.size>=n?t:(t?.destroy(),e.createBuffer({label:r,size:n,usage:ja.STORAGE|ja.COPY_SRC}))}async function Ga(e,t,n,r,i,a,o){let s=n.width,c=n.height,l;a?l=await Ea(e,n,{flipY:i}):(l=e.createTexture({label:`gputex-src-0`,size:[s,c,1],format:`rgba8unorm`,mipLevelCount:1,usage:Ma.COPY_DST|Ma.RENDER_ATTACHMENT|Ma.TEXTURE_BINDING}),e.queue.copyExternalImageToTexture({source:n,flipY:i},{texture:l},[s,c,1]));let u=null,d=null,f=null;try{let{pipeline:n,usesSampler:i}=await t._pipelineFor(o),a=t._prepPipelineReady?await t._prepPipelineReady:null,p=[];for(let e=0;e<l.mipLevelCount;e++)p.push({width:Math.max(1,s>>e),height:Math.max(1,c>>e)});let{geoms:m,byteSpan:h,bands:g}=t._chainGeometry(p);Ia=Wa(e,Ia,h,`gputex-gpu-dst`);let _=Ia;u=t._createChainParams(m,g),i&&(t._sampler??=e.createSampler({label:`${t.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`})),f=a?m.map(e=>t._createPrepPlanes(e.paddedWidth,e.paddedHeight)):null;let v=a&&f?m.map((e,n)=>t._createPrepBindGroup(a,l.createView({baseMipLevel:n,mipLevelCount:1}),f[n],u,n*Oa)):null,y=(r,a)=>{let o=m[r],s=[{binding:0,resource:f?f[r][0].createView():l.createView({baseMipLevel:r,mipLevelCount:1})},{binding:1,resource:{buffer:_,offset:o.dstOffset,size:o.byteLen}},{binding:2,resource:{buffer:u,offset:a*Oa,size:ka}}];return f?s.push({binding:3,resource:f[r][1].createView()}):i&&s.push({binding:3,resource:t._sampler}),e.createBindGroup({label:`${t.label}-gpu-bg-${r}`,layout:n.getBindGroupLayout(0),entries:s})},b=m.map((e,t)=>y(t,t)),x=g.map((e,t)=>y(0,m.length+t)),S=0,C=m.map((e,n)=>{let r=e.blocksX*t.bytesPerBlock,i=!!(r&255),a=i?r+255&-256:r,o=i?S:e.dstOffset;return i&&(S+=a*e.blocksY),{level:n,width:e.paddedWidth,height:e.paddedHeight,blocksY:e.blocksY,rowBytes:r,alignedRowBytes:a,srcOffset:e.dstOffset,alignedOffset:o,needsRepack:i}}),w=C.filter(e=>e.needsRepack),T=null,E=[];if(w.length>0){T=await Ba(e),La=Wa(e,La,S,`gputex-gpu-aligned`),d=e.createBuffer({label:`gputex-repack-params`,size:w.length*Oa,usage:ja.UNIFORM|ja.COPY_DST});let t=new Uint32Array(w.length*Oa/4);w.forEach((e,n)=>{t.set([e.srcOffset>>3,e.alignedOffset>>3,e.rowBytes>>3,e.alignedRowBytes>>3,e.blocksY],n*Oa/4)}),e.queue.writeBuffer(d,0,t);let n=T.getBindGroupLayout(0);E=w.map((t,r)=>e.createBindGroup({label:`gputex-repack-bg-${r}`,layout:n,entries:[{binding:0,resource:{buffer:_}},{binding:1,resource:{buffer:La}},{binding:2,resource:{buffer:d,offset:r*Oa,size:ka}}]}))}let D=e.createTexture({label:`gputex-${r}-${s}x${c}`,size:[s,c,1],mipLevelCount:m.length,format:r,usage:Ma.TEXTURE_BINDING|Ma.COPY_DST}),[O,k]=t.workgroupSize,A=m[0];for(let r=0;r<g.length;r++){let i=r===0,o=r===g.length-1,s=e.createCommandEncoder({label:`gputex-gpu-chain-${r}`});if(i&&a&&v){let e=s.beginComputePass();e.setPipeline(a);for(let n=0;n<m.length;n++){let r=m[n];e.setBindGroup(0,v[n]);let[i,a]=t.prepDispatch(r.blocksX,r.blocksY);e.dispatchWorkgroups(Math.ceil(i/O),Math.ceil(a/k),1)}e.end()}let c=s.beginComputePass();if(c.setPipeline(n),c.setBindGroup(0,x[r]),c.dispatchWorkgroups(Math.ceil(A.blocksX/O),Math.ceil(g[r].rows/k),1),o)for(let e=1;e<m.length;e++){let t=m[e];c.setBindGroup(0,b[e]),c.dispatchWorkgroups(Math.ceil(t.blocksX/O),Math.ceil(t.blocksY/k),1)}if(c.end(),o){if(T&&w.length>0){let e=s.beginComputePass();e.setPipeline(T);for(let t=0;t<w.length;t++){let n=w[t];e.setBindGroup(0,E[t]),e.dispatchWorkgroups(Math.ceil((n.rowBytes>>3)/8),Math.ceil(n.blocksY/8),1)}e.end()}for(let e of C)s.copyBufferToTexture({buffer:e.needsRepack?La:_,offset:e.alignedOffset,bytesPerRow:e.alignedRowBytes,rowsPerImage:e.blocksY},{texture:D,mipLevel:e.level},[e.width,e.height,1])}e.queue.submit([s.finish()])}return{gpuTexture:D,bytes:m.reduce((e,t)=>e+t.byteLen,0)}}finally{if(l.destroy(),u?.destroy(),d?.destroy(),f)for(let e of f)for(let t of e)t.destroy()}}async function Ka(e,t=[]){let n=Na;if(!n)return;let r=new Map,i=e=>{let t=r.get(e);return t||(t={texture:e,refs:[],appliers:[],needsAlpha:!1},r.set(e,t)),t};for(let t of e)t.traverse(e=>{if(!(e instanceof V))return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)if(e instanceof Qe)for(let t of Da){let n=e[t];if(!(n instanceof lt))continue;let r=i(n);r.refs.push({material:e,slot:t}),(t===`alphaMap`||t===`map`&&(e.transparent||e.alphaTest>0||e.alphaToCoverage||e.aoMap===n))&&(r.needsAlpha=!0)}});for(let e of t){let t=i(e.texture);t.explicitHint=e.hint,t.explicitColorSpace=e.colorSpace,t.appliers.push(e.apply)}let a=0;for(let e of r.values()){let t=e.texture,r=t.image;if(!r||typeof r.width!=`number`||typeof r.height!=`number`)continue;let{width:i,height:o}=r;if(i<16||o<16||i%4!=0||o%4!=0)continue;let s=e.explicitHint??(e.needsAlpha?`colorWithAlpha`:`color`),c=e.explicitColorSpace??(t.colorSpace===`srgb`?`srgb`:`linear`),l=xa(n,s,{colorSpace:c,quality:`high`});if(!l.format||!l.encoderClass)continue;let u=za(n,l.encoderClass);if(!u.supportsSampling)continue;let d=c===`srgb`&&u.supportsSrgb,f=u.gpuTextureFormat({colorSpace:d?`srgb`:`linear`}),p=t.generateMipmaps!==!1,m,h;try{({gpuTexture:m,bytes:h}=await Ga(n,u,r,f,t.flipY,p,s===`color`))}catch(e){console.warn(`[compress] GPU-direct compression failed, keeping RGBA8:`,e);continue}let g=new Je(m);g.image={width:i,height:o},g.colorSpace=c===`srgb`&&u.supportsSrgb?Ct:je,g.minFilter=p?kt:Ye,g.magFilter=Ye,g.generateMipmaps=!1,g.flipY=!1,Ua(t,g),g.userData.gputexFormat=l.format,g.userData.compressedBytes=h;let _=g.dispose.bind(g);g.dispose=()=>{m.destroy(),_()};for(let{material:t,slot:n}of e.refs)t[n]=g;for(let t of e.appliers)t(g);t.dispose(),r.width=0,r.height=0,a+=i*o,a>=1048576&&(a=0,await gi())}}function qa(e,t,n=[]){let r=e.backend,i=new Set(n),a=new Set;for(let e of t)e.traverse(e=>{if(!(e instanceof V))return;e.geometry&&a.add(e.geometry);let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t){if(!e)continue;for(let t of Object.values(e))t&&t.isTexture&&i.add(t);let t=e.opts;if(t)for(let e of Object.values(t))e&&e.isTexture&&i.add(e)}});for(let e of a){!e.boundingSphere&&e.attributes.position&&e.computeBoundingSphere();for(let t of[...Object.values(e.attributes),e.index]){if(!t||!(`array`in t)||!t.array||t.array.byteLength===0||t.usage===35048)continue;let e=r.getBufferAttribute(t);r.get(e)?.buffer&&(t.array=new t.array.constructor(0))}}for(let e of i)if(r.get(e)?.texture){if(e instanceof jt&&Array.isArray(e.mipmaps))for(let t of e.mipmaps)t.data&&t.data.byteLength>0&&(t.data=new Uint8Array);else if(e instanceof ke||e instanceof Xe){let t=e.image?.data;if(t&&t.byteLength>0){let n=t.constructor;e.image.data=new n(0)}}}}var Ja=new B(...m.sunDir).normalize(),Ya=m.underground?new dt(0,0,0):new dt(13.6,10,6.7),Xa=new B(...m.summerSun).normalize(),Za=new dt(9.6,9.26,8.12),Qa=m.probePitch??.5,[$a,eo]=m.probeSpan??[-9.75,9.75],to=new B(Math.round((eo-$a)/Qa)+1,Math.ceil((m.probeCeiling(0)+.75)/Qa)+1,2*Math.ceil((u+1.75)/Qa)+2),no=new B($a,-.75,-(to.z-1)*Qa/2);function ro(e,t,n,r){let i=Yn(Wn(n.y,-1,1)),a=en(n.z,n.x).sub(Math.atan2(t.z,t.x)),o=U(0);if(r){let t=K(a.mul(.15915494).add(.595),i.mul(.31830989).add(.5));return W(e,t).level(o).rgb}let s=Math.asin(t.y),c=U(s-.0399).mul(G(s,1.55,i).oneMinus()),l=K(a.mul(.15915494).add(.60034),i.sub(c).mul(.31830989).add(.5));return W(e,l).level(o).rgb}function io(e){let t=e.length/2,n=new Uint8Array(e.length);for(let r=0;r<t;r++)n[2*r]=e[r],n[2*r+1]=e[t+r];return n}async function ao(e,t){if(e.byteLength===t*2)return new Uint16Array(e);let n=new Blob([e]).stream().pipeThrough(new DecompressionStream(`gzip`));return new Uint16Array(io(new Uint8Array(await new Response(n).arrayBuffer())).buffer)}var oo=Ja.x>0==mr.x>_r.x?mr:_r;function so(e,t){let n=H(Ja.x,Ja.y,Ja.z),r=e.nose.sub(e.heading*s),i=H(e.x-k,-.37,r).sub(t).div(n),a=H(e.x+k,ne,e.nose).sub(t).div(n),o=Tn(i,a),c=q(i,a),l=q(0,q(o.x,q(o.y,o.z))),u=Tn(c.x,Tn(c.y,c.z));return G(0,.138,u.sub(l)).oneMinus()}var{sin:co,cos:lo,abs:uo,max:fo,min:po}=Math,mo=-.5,ho=ue>-2.9?mo:-2.9,go=ho===mo,_o=S-.08,vo=c===void 0?[[-_o,-l],[l,_o]]:oe,yo=c===void 0?[-_o,_o]:oe[0],bo=(e,t)=>c===void 0?e*t:p(e)+e*po(t-7.35,uo(p(1)-p(-1))/2-.12),xo=2*l,So=2*u,Co=.008,wo=new B(.66,.28,.19),To=qt(-1e3).setGroup(yn),Eo=qt(!0),Do=512,Oo=4096,ko=new Map;function Ao(e,t,n,r,i){let a=n/r;for(let o=Math.floor(t-r-.7/a);o<=t+r+.7/a;o++)ko.has(o)||ko.set(o,[]),ko.get(o).push([e,t,n,a,i])}for(let e of[-1,1])for(let t=-11;t<=11;t++){let n=t*4.41+e*2.5,r=t*6.32+co(n)*.87+(e<0?1.14:0),i=e*(4.05+.5*co(n*1.62));e>0&&(t===1||t===2)||(Ao(i,r,.75+.26*lo(n*1.41),1.63+.48*co(n),.2*lo(n)),Ao(i-.67*e,r+.82,.34,.83,-.31),Ao(i+.44*e,r-2.41,.34,.44,.17))}Ao(3.62,13.24,1.06,2.14,-.14),Ao(2.83,14.31,.47,.55,.11),Ao(4.27,16.4,.61,.68,0),Ao(4.12,8.1,.92,1.67,.23),Ao(4.88,6.9,.33,.58,.09);for(let[e,t,n,r]of[[-.4,15.8,.9,1.9],[.7,9.4,.62,1.1],[-.6,3.1,.8,1.5],[.3,-9.6,1,2.2],[-.5,-17.2,.7,1.2],[.4,38.5,1,2.3],[-.6,47.6,.7,1.4],[.5,57.2,.9,1.8],[-.3,69.5,.8,1.7],[-.5,-37.4,.9,1.9],[.6,-47.2,.7,1.2],[-.4,-57.5,1,2.1],[.4,-70.3,.8,1.6]])Ao(e,t,n,r,.12*co(t));var jo=[];function Mo(e,t){let n=-.66;for(let[r,i,a,o,s]of ko.get(Math.floor(t))??jo){let c=e-r-(t-i)*s,l=(t-i)*o;n=fo(n,a-Math.sqrt(c*c+l*l))}uo(n)<.56&&(n+=.123*co(t*4.34+e*3.2)+.081*lo(e*11.53-t*6.48)+.046*co(t*13.7+co(e*17.9)*2.6)+.033*lo(e*29.4+t*24.6));let r=1/0;for(let{top:n,direction:i}of d){let a=(t-n)*i;r=po(r,fo(uo(e)-_-.34,-.24-a,a-v-.36))}return m.lightwell&&(r=po(r,fo(uo(e)-_-.34,m.lightwell[0]-.36-t,t-m.lightwell[1]-.36))),po(n,l-.34-uo(e),u-.5-uo(t),r)}async function No(){let e=new Uint8Array(Do*Oo);for(let t=0;t<Oo;t++){t%512==0&&await gi();let n=((t+.5)/Oo-.5)*So;for(let r=0;r<Do;r++){let i=((r+.5)/Do-.5)*xo;e[r+Do*t]=He.clamp(127.5+Mo(i,n)*205,0,255)}}let t=new ke(e,Do,Oo,at);return t.magFilter=t.minFilter=Ye,t.needsUpdate=!0,t}function Po(e,t){let n=Y(t.x).greaterThan(l).or(Y(t.y).greaterThan(u)),r=t.div(K(xo,So)).add(.5);return Lt(n,U(-.62),W(e,r).r.sub(.5).mul(1.244))}var Fo=Array.from({length:6},()=>new B(0,0,-10)),Io=0;function Lo(e,t,n){Fo[Io].set(e,t,n),Io=(Io+1)%Fo.length}async function Ro(){let e=me(51512),t=new Float32Array(147456),n=new Float32Array(147456),r=new Float32Array(147456),i=new Uint8Array(589824),a=(e,t)=>(e+384)%384+(t+384)%384*384;for(let r=0;r<26;r++){r%4==0&&await gi();let i=e()*6.283,a=2+e()**1.55*21,o=Math.round(Math.cos(i)*a),s=Math.round(Math.sin(i)*a),c=e()*6.283,l=.33/(1+a*.025);for(let e=0;e<384;e++)for(let r=0;r<384;r++){let i=l*Math.sin((o*r+s*e)*2*Math.PI/384+c);t[e*384+r]+=i*o/a,n[e*384+r]+=i*s/a}}for(let e=0;e<384;e++)for(let o=0;o<384;o++){let s=e*384+o,c=o-t[s]*6.4,l=e-n[s]*6.4,u=Math.floor(c),d=Math.floor(l),f=c-u,p=l-d;r[a(u,d)]+=(1-f)*(1-p),r[a(u+1,d)]+=f*(1-p),r[a(u,d+1)]+=(1-f)*p,r[a(u+1,d+1)]+=f*p,i[s*4]=He.clamp(128+t[s]*66,0,255),i[s*4+1]=He.clamp(128+n[s]*66,0,255),i[s*4+3]=255}for(let e=0;e<384;e++)for(let t=0;t<384;t++){let n=e*384+t,o=r[n]*4+r[a(t-1,e)]+r[a(t+1,e)]+r[a(t,e+1)]+r[a(t,e-1)];i[n*4+2]=Math.min(255,o*5.6)}let o=new ke(i,384,384);return o.wrapS=o.wrapT=Ee,o.minFilter=kt,o.magFilter=Ye,o.generateMipmaps=!0,o.needsUpdate=!0,o}function zo(e){return Xt(Xt(Hn(e,K(.06711056,.00583715))).mul(52.9829189))}function Bo(e,t,n){let r=Wt(t,`vec3`),i=U(0);function a(e,t,n){let r=In(e),i=r.sub(t.mul(n)),a=Bt(Y(i).mul(-11)).add(Bt(Y(i.add(.19)).mul(-6)).mul(.44)),o=Fn(i.mul(59)).mul(a).mul(G(0,.09,t)).mul(G(.17,1.68,t).oneMinus());return e.mul(o).div(q(r,.014))}function o(t,o){let s=Lt(o,U(1),U(.33)),c=K(.028,-.052).mul(n),l=W(e,t.mul(K(.33,.51)).add(c)).level(i).rg.sub(.5),u=W(e,t.yx.mul(K(.61,.38)).sub(c.mul(.77))).level(i).gr.sub(.5),d=W(e,t.mul(K(1.64,2.1)).add(c.mul(1.62))).level(i).rg.sub(.5),f=l.mul(.047).add(u.mul(.031)).add(d.mul(.015)).mul(s).toVar(),p=ln(t.mul(.48)),m=zo(p),h=er(n.add(m.mul(24)),4.8),g=p.add(.3).add(K(m,zo(p.add(16))).mul(.4)).div(.48);return f.addAssign(a(t.sub(g),h,.47).mul(.023)),nr(o.not(),()=>{or(6,({i:e})=>{let i=r.element(e),o=n.sub(i.z);nr(o.lessThan(1.68),()=>{f.addAssign(a(t.sub(i.xy),o,.9).mul(.13))})})}),f}function s(t){let r=K(.019,-.031).mul(n),a=t.mul(.446),o=W(e,a.add(r)).level(i).b,s=W(e,a.yx.mul(1.38).sub(r.mul(.81))).level(i).b;return o.mul(s).mul(1.8).add(o.add(s).mul(.54))}return{waterSlope:o,caustic:s}}async function Vo(){let e=1024,t=me(101027),n=document.createElement(`canvas`);n.width=n.height=e;let r=n.getContext(`2d`);function i(e,n,a,o,s){for(let c=0;c<o;c++){a+=(t()-.5)*1.18;let l=e+Math.cos(a)*(3+15*t()),u=n+Math.sin(a)*(3+15*t());r.lineWidth=s*(1-c/o)+.36,r.beginPath(),r.moveTo(e,n),r.lineTo(l,u),r.stroke(),s>1.12&&t()<.17&&i(l,u,a+(t()<.5?-1:1),12+t()*8,s*.52),e=l,n=u}}for(let n=0;n<22;n++)i(e*t(),e*t(),t()*6.28,17+33*t(),.97+3*t());let a=r.getImageData(0,0,e,e).data,o=new Uint8Array(a.length),s=He.lerp,c=new Float32Array(e*e);for(let n=0;n<8;n++){n%2==0&&await gi();let r=4<<n,i=e/r,a=Float32Array.from({length:r*r},()=>t()-.5),o=158*.694**n;for(let t=0;t<e;t++){let n=Math.floor(t/i),l=(n+1)%r,u=He.smoothstep(t/i-n,0,1);for(let d=0;d<e;d++){let f=Math.floor(d/i),p=(f+1)%r,m=He.smoothstep(d/i-f,0,1);c[t*e+d]+=o*s(s(a[n*r+f],a[n*r+p],m),s(a[l*r+f],a[l*r+p],m),u)}}}for(let e=0;e<c.length;e++)o[4*e]=He.clamp(128+c[e],0,255),o[4*e+1]=a[4*e+3],o[4*e+2]=t()*255,o[4*e+3]=255;let l=new ke(o,e,e);return l.minFilter=kt,l.magFilter=Ye,l.wrapS=l.wrapT=Ee,l.generateMipmaps=!0,l.needsUpdate=!0,l}var Ho=qt(0).setGroup(yn);async function Uo(e){let[t,n,r]=await Promise.all([Vo(),No(),Ro(),e]);return{erosion:t,bank:n,waves:r,breeze:Ho,oxide:Dr(`rusty_metal_04`),moss:Dr(`concrete_moss`),litter:Dr(`forest_floor`)}}function Wo(e,t,n,r,i,a,o,s){let c=Y(cr).toVar(),l=Lt(c.x.greaterThan(.7),K(e.z,e.y.negate()),K(e.x,e.y.negate())),u=Lt(c.y.greaterThan(.68),e.xz,l).toVar(),d=W(i.erosion,u.mul(.143)).r.toVar(),f=W(i.erosion,u.mul(.851)).rgb.toVar(),m=W(i.erosion,u.mul(K(2.64,.149))).r.toVar(),h=W(a,u.mul(.7)).r.toVar(),g=W(i.moss,u.mul(.39)).rgb.mul(H(1.08,1.77,.94)),_=H(.098,.233,.019).mul(U(.26).add(f.r.mul(.85)).add(h.mul(2.24))),v=J(g,_,.43).toVar(),y=d.mul(.58).add(f.r.mul(.35)).add(m.mul(.26)).add(f.b.mul(.076)).add(.052).add(h.mul(.63)).toVar(),b=W(i.erosion,u.mul(.151)).g.toVar(),x=t.toVar(),S=G(.08,.52,r).toVar(),C=G(.77,1.08,y.add(S.mul(.078))).toVar();if(o){let a=Y(e.x),o=G(.21,1.23,Tn(Y(a.sub(ee)),Y(a.sub(de-.1)))).oneMinus(),s=Po(i.bank,u).toVar(),c=G(.015,.35,Y(s)).oneMinus(),l=d.mul(.57).add(f.r.mul(.46)).add(h.mul(.69)).add(o.mul(.29)).add(c.mul(.31)),p=G(.623,.851,l),m=W(i.litter,u.mul(.364)).rgb,g=J(v,m,G(.7,.95,d).mul(.47)),_=G(-.022,.091,s),y=J(x.mul(.74).mul(U(.57).add(f.r)),g,p.mul(U(1).sub(_.mul(.81)))).mul(U(1).sub(b.mul(.81))).toVar(),S=h.mul(.002).add(f.r.mul(.0014)).add(C.mul(85e-5)).sub(b.mul(.002)).add(p.mul(.006)).add(Hn(y,H(.3,.62,.08)).mul(.006)).sub(b.mul(.009)).mul(U(1).sub(_.mul(.7)));return r.mulAssign(U(.24).mul(C.oneMinus())),n.assign(.9),t.assign(y),S}let w=Y(e.y),T=Gn(.68,c.y),D=G(.05,.89,w).oneMinus().mul(Gn(.008,w)),O=W(i.oxide,u.mul(K(.445,.42))).rgb.toVar(),k=G(.47,.99,y),j=J(x,H(Hn(x,H(.26,.6,.14))),.43),te=zt(q(j,H(.001)),H(.84)).mul(H(.89,.93,.887)).toVar(),ne=Wn(U(.07).add(S.mul(.84)).add(Gn(2.8,e.y).mul(.26)),0,.89).toVar();s&&(C.mulAssign(.47),ne.assign(.3),te.mulAssign(1.14));let M=J(H(.115,.124,.103).mul(h.mul(4).add(.5)),O,ne),re=J(te,M,C.mul(.94)).mul(Wn(U(.89).add(h.mul(.22)).add(f.r.mul(.26)).sub(k.mul(.35)).sub(b.mul(.25)),.14,1.05)),ie=G(.92,1.21,y.add(D.mul(.348)).add(T.mul(.141))),ae=J(re,v,ie.mul(.94)).toVar(),oe=(e,t)=>e.reduce((e,n)=>t(e,n)),se=oe(vo.map(([t,n])=>Tn(e.x.sub(t),U(n).sub(e.x))),q),ce=G(.002,.03,se);nr(ce.greaterThan(0).and(e.y.lessThan(-1.07)),()=>{let t=oe([-1,1].map(t=>Y(e.x.sub(p(t)))),Tn),n=Y(t.sub(E/2+.034)).lessThan(.083).and(e.y.greaterThan(A-.17)),r=H(0).toVar();nr(n,()=>{let e=J(H(.17,.062,.019),H(.51,.24,.078),f.r.mul(.66).add(f.b.mul(.24)));r.assign(J(e,O,.48).mul(U(.74).add(h).add(d.mul(.24))))}).Else(()=>{let e=G(.54,.87,f.r.mul(.66).add(d.mul(.41)).add(h.mul(.22))),t=x.mul(H(1.32,1.24,1.08)).mul(U(.62).add(m.mul(.6))),n=H(.21,.165,.098).mul(U(.55).add(h.mul(2.1)).add(f.b.mul(.18))),i=G(.42,.71,d.mul(.7).add(f.r.mul(.38)));r.assign(J(J(t,n,i),v.mul(H(.84,1.17,.71)),e.mul(.72)))}),ae.assign(J(ae,r,ce))});let le=h.mul(.002).add(f.r.mul(.0014)).add(C.mul(85e-5)).sub(b.mul(.002));return r.mulAssign(U(.24).mul(C.oneMinus())),n.assign(Wn(U(.66).add(f.r.mul(.27)).sub(S.mul(.14)),.47,1)),t.assign(ae),le}function Go(e,t){let n=ar(Gt),r=lr(Gt),i=Nn(r,e),a=Nn(e,n),o=Hn(n,i),s=Jn(o).mul(i.mul(ar(t)).add(a.mul(lr(t))));return hn(e.sub(s.div(q(Y(o),1e-6))))}function Ko(){let e=Xt(un().y.mul(2)),t=$n(Yt.x.mul(2.48).add(Yt.z.mul(1.76)).add(Ho.mul(2.3))),n=$n(Yt.z.mul(4.61).sub(Ho.mul(4.1)));return Yt.add(H(e.mul(t.mul(.014).add(n.mul(.008))),e.mul(t.mul(.006)),e.mul(.012).mul(Fn(Yt.x.add(Yt.z).add(Ho.mul(2))))))}function qo(){let e=Wn(U(.46).sub(Yt.z),0,1),t=U(Sn),n=Ho.mul(U(7.4).add(Xt(t.mul(.732)).mul(3.7))).add(t.mul(1.798)),r=U(.014).add(e.mul(e).mul(.158)).mul($n(n.sub(e.mul(4.6))));return Yt.add(H(r,0,0))}function Jo(){let e=[],t=[],n=[];for(let[r,i]of[[.5,.014],[.44,.071],[.28,.093],[.052,.088],[-.16,.053],[-.314,.022]])for(let a=0;a<10;a++){let o=a*Math.PI*.2,s=.76-.37*Math.sin(o),c=e.length/3,l=a===9?c-9:c+1;e.push(i*Math.cos(o),1.13*i*Math.sin(o),r),n.push(s,s,s),c>=10&&t.push(c,c-10,l,l,c-10,l-10)}function r(r){let i=e.length/3;for(let t of r)e.push(...t),n.push(.51,.54,.58);t.push(i,i+1,i+2,i,i+2,i+3)}for(let e of[-1,1])r([[0,0,-.29],[.09*e,.025*e,-.54],[.035*e,0,-.48],[0,0,-.444]]),r([[.07*e,0,.245],[.169*e,-.024,.059],[.134*e,-.031,.04],[.05*e,0,.106]]);r([[0,.058,.17],[0,.157,.021],[0,.077,-.119],[0,.041,-.161]]);let i=new Tt;return i.setIndex(t),i.setAttribute(`position`,new Fe(e,3)),i.setAttribute(`color`,new Fe(n,3)),i.computeVertexNormals(),i}function Yo(e){let t=me(903761),n=p(-1),r=p(1),i=[[r,11.5,3.15,17],[r+.2,-6.65,3.34,13],[n,6.6,3.23,22],[n-.1,18,5,15],[r+.2,30,4.33,9],[r,-32,5.2,16],[n,38,3.69,16],[r,56,4.4,14],[n,60,4.1,12]].flatMap(([e,n,r,i],a)=>Array.from({length:i},(i,o)=>({x:e,z:n,rate:(a%2?-1:1)*(.137+.017*a),phi:a*2+o*.037+t()*.56,rx:.47+t()*.775,rz:r*(.72+t()*.49),depth:.136+.316*t(),size:o===0?.398:.129+.16*t(),tint:o===0?0xee7226:t()<.18?5473402:1322542}))),a=new Qe({side:2,vertexColors:!0,roughness:.35});a.userData={organic:!0,swim:!0};let o=new st(Jo(),a,i.length);o.userData.underwater=!0,o.instanceMatrix.setUsage(Me),o.receiveShadow=!0,o.frustumCulled=!1,i.forEach((e,t)=>o.setColorAt(t,new dt(e.tint))),e.add(o);let s=new rt;return e=>{i.forEach(({x:t,z:n,rx:r,rz:i,rate:a,phi:c,size:l,depth:u},d)=>{let f=a*e+c+.093*Math.sin(e*.81+c),p=Math.sign(a);s.position.set(t+r*Math.sin(f),mo-u+.047*Math.cos(.92*e+d),n+i*Math.cos(f)),s.rotation.y=Math.atan2(p*r*Math.cos(f),-p*i*Math.sin(f))+.048*Math.sin(7*e+d),s.scale.setScalar(l),s.updateMatrix(),o.setMatrixAt(d,s.matrix)}),o.instanceMatrix.needsUpdate=!0}}var Xo=L(6108198,.83,.2),Zo=L(3417121,.83,.2),Qo=L(9128747,.83,.2),$o=L(2301725,.83,.2),es=L(0xb4a286,.83,.2),ts=L(8878180,.65,.38),ns=L(6178107,.91,0),rs=new Qe({color:4743514,roughness:.23,metalness:.32,side:2,transparent:!0,opacity:.67,depthWrite:!1,forceSinglePass:!0}),is=new Qe({roughness:.83,metalness:.27,side:2,vertexColors:!0}),as=T/20,os=k/1.42,ss=-12.25,cs=ss+T/2+.6;function ls(e,t,n,r,i,a,o,s,c=!1){let l=Math.max(3,Math.ceil(a*10)),u=Math.max(3,Math.ceil(o*12)),d=new wt(a,o,l,u),f=d.attributes.position,p=new Float32Array(f.count),m=new Float32Array(f.count*3),h=Array.from({length:Math.ceil(a*o*2.5+s)},()=>({x:a*(t()-.5),y:o*(t()-.5),width:.06+t()**2*.48,height:.11+t()*.39})),g=new dt;for(let e=0;e<f.count;e++){let n=f.getX(e),i=f.getY(e),a=e%(l+1),o=Math.floor(e/(l+1)),d=.065+.18*s+t()*.19;for(let e of h){let t=(n-e.x)/e.width,r=(i-e.y)/e.height;d+=Math.max(0,1-t*t-r*r)*(.5+s*.59)}let _=a===0||o===0||a===l||o===u;_&&(d+=t()*.24),p[e]=d;let v=c?.206*(1-(n/1.42)**6):0,y=Math.min(.13,.013+d**4*.05),b=_?.009:.051;f.setXYZ(e,n+(t()-.5)*b,i+(t()-.5)*b,v+(t()-.52)*y);let x=!c&&(Math.abs(r+i-.36)<.11||Math.abs(r+i-.145)<.035);g.set(x?3106996:c?0xa9adaa:0xd3d6d3),g.lerp(Qo.color,Math.min(1,d**2.2*1.29)),g.lerp(Zo.color,Math.min(1,Math.max(0,d-.71)*2.25)),g.multiplyScalar(.74+t()*.36).toArray(m,e*3)}let _=d.index,v=[];for(let e=0;e<_.count;e+=3){let t=_.getX(e),n=_.getX(e+1),r=_.getX(e+2);p[t]+p[n]+p[r]<3.28-.77*s&&v.push(t,n,r)}d.setIndex(v),d.setAttribute(`color`,new Fe(m,3)),d.computeVertexNormals();let y=new V(d,is);return y.position.set(n,r,i),c&&(y.rotation.x=-Math.PI/2),e.add(y),y}function us(e,t,n,r,i,a,o,s){for(let c of[-1,1]){if(t()>.41+s)continue;let l=new ut;l.moveTo(-a/2,0),l.lineTo(a/2,0);let u=Math.ceil(a*14);for(let e=u;e>=0;e--){let n=e/u,r=s*(.13+(n-.5)**2*2.2)+.22*t()**3;l.lineTo((n-.5)*a,-c*o*Math.min(.463,r))}l.closePath();let d=new V(new yt(l),rs);d.position.set(n,r+c*o/2,i),e.add(d)}}function ds(e,t,n){for(let t of[-1,1])I(e,Zo,t*1.31,-.115,0,.148,.229,19.45),I(e,Xo,t*1.407,-.049,0,.056,.074,19.5),F(e,$o,t*.937,-.202,-9.6,t*.937,-.202,9.6,.053);for(let r=-9;r<=9;r++)I(e,Xo,0,-.143,r,2.623,.126,.117),(n<2||t()>.38)&&I(e,L(4340784,.91,0),0,-.052,r,2.62,.092,.992);for(let t of[-6.65,6.65]){for(let n of[-1,1]){let r=be(e,0,-.695,t+n*.978);r.scale.z=1/as,F(r,Zo,-.883,0,0,.883,0,0,.096,10);for(let e of[-1,1])F(r,Xo,e*.612,0,0,e*.735,0,0,.41,18),F(r,Zo,e*.736,0,0,e*.775,0,0,.303,16),F(r,Qo,e*.82,0,0,e*.946,0,0,.137,10),I(r,Zo,e*.889,.111,0,.197,.269,.351)}for(let n of[-1,1])I(e,Xo,n*.878,-.531,t,.22,.238,2.72),F(e,Zo,n*.78,-.54,t,n*.78,-.192,t,.233)}for(let n=-3;n<=3;n++){let r=t()*.138;I(e,n%2?Zo:Xo,0,-.413-r,n,2.21,.405,.974,0,0,r-.05);for(let t=0;t<6;t++)I(e,$o,1.102,-.456+t*.043-r,n,.023,.024,.766)}}function fs(e,t,n){for(let r=-9;r<=9;r++){let i=n===2&&r<-1;if(i&&t()<.47)continue;let a=be(e,0,i?.22+t()*.74:2.38,r);i&&(a.rotation.z=t()*.48-.24);for(let e of[-1,1])F(a,Xo,e*1.411,0,0,e*1.135,.145,0,.044,6),F(a,Zo,e*1.135,.145,0,e*.758,.201,0,.042,6);I(a,Xo,0,.202,0,1.558,.073,.078)}for(let t of[-1,1])n<2&&I(e,Zo,t*.792,2.526,0,.085,.108,19.5),F(e,Qo,t*1.383,2.381,n<2?-9.7:-.94,t*1.383,2.381,9.732,.045);for(let r=-6;r<=6;r++)n===2&&r<0||(n>0||r<0)&&t()<.23+.146*n||ls(e,t,0,2.412,r*1.5,2.844,1.498,.45+.2*n,!0);if(n===2)return;let r=be(e,0,2.582,0);I(r,Zo,0,.044,0,1.794,.123,4.364);for(let e=-13;e<=13;e++)t()>.79||I(r,Xo,0,.158,e*.155,1.822,.128,.046,t()*.46);if(n===1){I(e,$o,0,2.648,5.34,1.657,.092,1.917);for(let t of[-1,1])F(e,Zo,t*.246,2.699,5,t*.246,3.06,6.242,.041),F(e,Qo,t*.246,3.06,6.242,.426+t*.246,2.89,5.088,.034);F(e,$o,-.271,2.967,5.04,1.215,2.785,5.091,.034)}}function ps(e,t,n,r,i){let a=r?.94:2.34;for(let r=-3;r<=3;r++){let a=n+r*.439;if(t()>.78)continue;let o=t()<.13+i*.4,s=be(e,a,o?.119:.386,o?-.8:-.367);o&&s.rotation.set(-.31,.14,t()-.52),I(s,Xo,0,0,0,.425,.062,.526),t()>.34&&N(s,ns,0,.071,0,.409,.103,.479,.039),I(s,ns,0,.298,.213,.414,.536,.091,.11),r%2==0&&!o&&I(e,Zo,a,.174,-.49,.054,.351,.044)}I(e,Zo,n,.321,-.387,3.201,.116,.203),I(e,Xo,n,.692,0,3.11,.068,.077);for(let r of[-1,1]){let i=n+r*1.487;F(e,ts,i,.323,-.571,i+(t()-.5)*.182,a,-.556,.023),I(e,Zo,i,a/2,0,.058,a,.071)}if(!r){if(I(e,$o,n,1.886,0,3.039,.061,.067),t()>.19){I(e,Zo,n,1.288,0,.043,1.149,.044,0,0,(t()-.5)*.076);for(let r of[-1,1])us(e,t,n+r*.746,1.289,.003,1.46,1.149,t()*.79)}if(t()>.4){let r=t()**3*.43;F(e,ts,n-1.51,1.016,.026,n+1.51,1.016-r,.026,.013)}F(e,Xo,n-1.63,2.233,-.69,n+1.63,2.233,-.69,.027);for(let t of[-1,1])F(e,Zo,n+t*1.51,2.225,-.69,n+t*1.51,2.392,-.048,.023);for(let r=-3;r<=3;r++){if(t()>.61)continue;let i=n+r*.416,a=1.845+.095*t();if(I(e,es,i,(a+2.24)*.5,-.69,.024,2.24-a,.012),!(t()>.71)){for(let t of[-1,1])F(e,ts,i,a,-.69,i+.065*t,a-.109,-.69,.012,5);I(e,ts,i,a-.109,-.69,.132,.022,.019)}}}}function ms(e,t,n,r,i){for(let a of[-1,1]){if(I(e,Xo,n+a*.686,1.024,0,.054,2.043,.079),r||t()<i*.66)continue;let o=t(),s=o<.31?.463:o<.48?.166:0,c=be(e,n+a*(.33+s),.016,s?-.078:.012);o>.66&&i>.37&&(c.rotation.x=-.14-.39*t(),c.rotation.z=a*.027),ls(c,t,0,.424,0,.638,.808,i),ls(c,t,0,1.899,0,.638,.189,i);for(let e of[-1,1]){let t=e*.268;I(c,e===a?Xo:Zo,t,1.01,0,.099,2.008,.048),I(c,$o,e*.315,1.01,.018,.017,2.008,.039)}for(let e of[.822,1.81])I(c,$o,0,e,.006,.447,.057,.065);us(c,t,0,1.31,.007,.446,.983,.27+t()*.48),I(c,ts,a*.28,.898,.039,.023,.138,.012),I(c,Zo,0,.036,0,.628,.061,.042)}I(e,Zo,n,2.045,0,1.442,.065,.09),I(e,ts,n,.011,.019,1.418,.037,.116),r||ls(e,t,n,2.214,.043,1.334,.321,i)}function hs(e,t,n){let r=[.35,.59,.85][n];for(let i of[-1,1]){let a=be(e,i*1.421,0,0,i*Math.PI/2);for(let e of[-5,0,5]){let o=n===2&&e*i>0;if(ps(a,t,e,o,r),ls(a,t,e,.338,.042,3.596,.663,r),!o){ls(a,t,e,2.136,.042,3.592,.467,r);for(let n of[-1,1])ls(a,t,e+n*1.642,1.294,.041,.287,1.211,r)}t()<.72&&ls(a,t,e-.44,.297,.064,1.422,.098,r).rotation.set(.144,.066,-.225)}for(let e of[-7.5,-2.5,2.5,7.5])ms(a,t,e,n===2&&e*i>0,r);for(let e of[-1,1]){let o=e===-i&&n===0,s=e*8.977;if(ls(a,t,s,.361,.042,1.538,.711,r),n!==2||e!==i){for(let e of[-1,1]){let n=s+e*.592;I(a,Zo,n,1.194,0,.088,2.358,.068),ls(a,t,n,1.347,.045,.325,1.277,r)}ls(a,t,s,2.168,.041,1.536,.442,r),us(a,t,s,1.335,.003,.857,1.251,o?.67:.23);for(let e of[.718,1.956])I(a,$o,s,e,0,.937,.061,.094);o&&I(a,ts,s+e*.542,1.044,.073,.043,.23,.041)}}for(let e=-9;e<=9;e++){let r=-e*i,o=n===2&&r<-1,s=o?.474+.893*t():2.284;if(Math.abs(e)%5==2&&!o||e%5==0&&!o)continue;let c=o?.36*(t()-.5):0;I(a,Xo,e,.327,-.047,.049,.651,.091),o?I(a,Xo,e,s*.5,-.047,.061,s,.084,c):I(a,Xo,e,2.11,-.047,.049,.443,.091)}}}function gs(e,t){let n=be(e,0,0,9.748);N(n,Zo,0,2.329,.017,2.855,.493,.343,.131),N(n,$o,0,2.303,.127,2.662,.372,.185,.089),N(n,Xo,0,.132,.037,2.745,.25,.37,.108),N(n,Zo,0,.755,.048,2.677,.189,.341,.076),ls(n,t,0,.424,.223,2.726,.653,.273),I(n,$o,0,.817,.227,2.609,.104,.057),I(n,Qo,0,1.482,.159,.064,1.272,.086,0,0,-.027),I(n,ts,0,1.482,.213,.032,1.278,.018,0,0,-.027);let r=pe(640,118,e=>{e.fillStyle=`#242320`,e.fillRect(0,0,640,118),R(e,`R    `+_r.run,320,62,88,`#c3b692`);for(let n=0;n<1772;n++)e.fillStyle=n%2?`#271d1b98`:`#73402279`,e.fillRect(t()*640,t()*118,t()**4*18,t()*9)});ve(n,r,-.718,.723,.263,.683,.126,0,0,-.046),N(n,$o,0,2.348,.231,1.455,.263,.049,.018);for(let e=0;e<5;e++)I(n,Zo,0,2.25+e*.046,.258,1.384,.017,.006);for(let e of[-1,1]){N(n,Xo,e*1.35,1.28,.017,.187,2.391,.328,.083),I(n,$o,e*1.255,1.484,.164,.061,1.398,.083),I(n,ts,e*1.389,1.401,.146,.056,1.744,.042,0,0,e*.035);let r=e*1.007;N(n,ts,r,2.319,.221,.431,.201,.079,.038),I(n,$o,r,2.319,.262,.38,.167,.024);for(let t of[-1,1])F(n,Qo,r+t*.091,2.319,.268,r+t*.091,2.319,.306,.073,14),F(n,$o,r+t*.091,2.319,.304,r+t*.091,2.319,.309,.058,14),e>0&&F(n,ts,r+t*.091,2.319,.308,r+t*.091,2.319,.315,.027,10);us(n,t,e*.633,1.491,.164,1.209,1.277,e>0?.86:.45),F(n,Zo,e*.746,.832,.249,e*.41,e>0?1.226:.891,.278,.018),I(n,$o,e*.489,e>0?1.172:.938,.287,.702,.034,.027,0,0,e>0?.151:-.073),I(n,Xo,e*.863,-.314,.056,.876,.447,.225,.193,0,-.147*e),F(n,Zo,e*.682,-.139,.11,e*.476,-.546,-.03,.042),F(n,$o,e*.51,-.55,0,e*.281,-.326,.088,.024)}let i=[1.252,1.926,.203];for(let e=1;e<=12;e++){let t=e/12,r=[1.252-.176*Math.sin(t*4.14),1.926-t*1.123,.203+.23*t*t];F(n,$o,i[0],i[1],i[2],r[0],r[1],r[2],.015,6),i=r}for(let[e,t]of[[-.983,2.31],[-1.056,2.274]])F(n,Xo,e,t,.285,e+.052,t-.11,.383,.009,5),F(n,$o,e+.052,t-.11,.383,e+.061,t-.412,.341,.009,5);I(n,Zo,0,-.175,.203,.563,.354,.632),I(n,Xo,0,-.194,.536,.686,.329,.197,.034,0,-.102),I(n,$o,0,-.171,.635,.39,.082,.024),I(n,Zo,0,.777,-.281,2.422,.116,.646),I(n,$o,.43,.897,-.351,1.283,.207,.289,-.263);for(let e=0;e<4;e++)F(n,ts,.086+.202*e,.961,-.415,.086+.202*e,1.048,-.426,.055,10);F(n,Xo,.648,0,-1.07,.648,.66,-1.07,.062),N(n,ns,.648,.638,-1.07,.571,.157,.527,.057),N(n,ns,.648,1.022,-1.32,.507,.773,.153,.059,-.256);for(let e of[-1,1])ls(n,t,e*.881,.569,-1.578,.982,1.123,.53),I(n,Zo,e*.415,1.145,-1.574,.084,2.284,.084)}function _s(e,t,n){let r=be(e,0,0,9.682*n);for(let e of[-1,1]){ls(r,t,e*.951,1.171,0,.913,2.321,.72),I(r,Zo,e*.508,1.102,0,.123,2.21,.119);for(let t=0;t<3;t++)I(r,$o,e*.628,1.09,(.072+t*.094)*n,.098,2.239,.051)}I(r,Zo,0,2.217,0,1.281,.171,.166),I(r,Xo,0,-.143,0,.565,.312,.688)}function vs(e){let t=me(217033),n=be(e,_r.x,0,ss);n.scale.set(os,1,as);for(let e=0;e<3;e++){let r=be(n,0,-.06*e,-20*e);r.rotation.z=[0,-.017,.042][e],ds(r,t,e),fs(r,t,e),hs(r,t,e),e===0?gs(r,t):_s(r,t,1),e!==2&&_s(r,t,-1);for(let e=0;e<166;e++){let n=(t()-.5)*2.586,i=(t()-.5)*18.4,a=e%4==0?es:e%3?Qo:Zo;I(r,a,n,t()*.04,i,.027+t()**3*.21,.024,.082+t()**4*.41,.016,t()*Math.PI,t()*.123)}}}function ys(){let e=un().y.mul(un().y),t=Yt.z.mul(2.1).add(Ho.mul(1.66)).add(Yt.x.mul(.71));return Yt.add(H(e.mul(.032).mul($n(t)),0,e.mul(.046).mul(Fn(t.mul(.75)))))}async function bs(e){let t=me(401238),n=(e,n)=>e+t()*(n-e),{sin:r,cos:i,PI:a}=Math,o=[],s=[],c=[],l=[],d=[7442212,0xb7c951,7311905,0x99b630,4557620,0x98bc42].map(e=>new dt(e));function f(e,u,f){let p=d[Math.floor(t()*d.length)],m=7+Math.floor(7*t()),h=r(u*1.72)+.52*i(e*2.1),g=n(.14,.58),_=n(.014,.046);for(let t=0;t<m;t++){let d=t*2.4+u,m=i(d),v=r(d),y=f*n(.65,1.17),b=_*n(.57,1.37),x=n(.006,.053),S=n(.22,.87),C=n(-2.74,2.74),w=n(.7,1.3),T=y>.27?6:4;for(let t=0;t<=T;t++){let n=t/T,f=x+S*y*n*(1-.48*n),_=d+C*n,E=e+m*f+.12*h*y*n*n,D=u+v*f-g*y*n*n,O=-1.53+y*n*(1-.68*S*n*n),k=b*(.4+.64*r(a*n))*(1-n**5),A=o.length/3;for(let e of[-1,1]){o.push(E-r(_)*k*e,O,D+i(_)*k*e);let t=w*(.18+1.21*n)*(.91+.16*e);s.push(p.r*t,p.g*t,p.b*t),c.push(e,n)}t&&l.push(A-2,A,A-1,A-1,A,A+1)}}}for(let e of[-1,1]){e===1&&await gi();for(let r=0;r<270;r++){let r=n(-1,1)*(u+3);if(e===_r.side&&r<cs)continue;let i=t()<.49?n(9.25,10.2):n(6.45,6.95),a=n(.32,.85);for(let t=0;t<8;t++)f(bo(e,i+n(-.15,.15)),r+n(-.42,.42),a*n(.56,1))}for(let r=-118;r<119;r++){let i=n(-.3,.3),a=r*.625;if(e===_r.side&&a<cs||t()<.49)continue;let o=n(.24,.5);for(let t=0;t<4;t++)f(p(e)+e*(i+n(-.105,.105)),a+n(-.087,.087),o*n(.58,1))}}await gi();let m=new Tt;m.setAttribute(`position`,new Fe(o,3)),m.setAttribute(`uv`,new Fe(c,2)),m.setAttribute(`color`,new Fe(s,3)),m.setIndex(l),m.computeVertexNormals();let h=new Qe({side:2,roughness:.8,vertexColors:!0});h.userData={organic:!0,finish:`riverGrass`};let g=new V(m,h);g.receiveShadow=!0,e.add(g)}function xs(e,t){switch(e){case`groundcover`:{let e=un(),n=Xt(e.mul(2)),r=G(.005,.026,Y(n.x.sub(.5))).oneMinus(),i=Gn(.5,e.x).mul(Gn(e.y,.5)),a=G(.04,.93,n.y),o=G(.66,.93,t.r),s=J(U(1.28),U(.32),a),c=U(.98).sub(a.mul(.34)).sub(Y(n.x.sub(.5)).mul(.35)).add(r.mul(.64)).add(o.mul(.34));return J(c,s,i)}case`crown`:{let e=G(-.005,.04,t.g.sub(t.r)).oneMinus();return U(1.04).sub(G(.04,.45,t.g).mul(.51)).add(e.mul(4))}case`riverGrass`:return J(U(1.48),U(.49),un().y);case`pond`:return un().x;case`windfall`:return U(.86);default:return null}}function Ss(e,t){let n=Wn(e,0,1),r=J(n,An(n),.54),i=H(.82,.73,1.95).mul(t);return{opticalDepth:i,transmission:r.mul(Bt(i.negate()))}}function Cs(e,t,n,r,i,a){let o=Hn(e,n).negate(),s=q(0,o.add(.24).div(1.24)),c=Hn(t,n).negate(),l=.52,u=U(1-l*l).mul(zt(q(.01,U(1.2704).sub(c.mul(2*l))),-1.5)),d=U(.42).mul(U(1).sub(Y(o))),f=i.mul(Bt(a.mul(d).negate()));return r.mul(1/Math.PI).mul(f).mul(s).mul(U(.63).add(u.mul(.33)))}var ws=new URLSearchParams(location.search),Ts=ws.get(`mobile`)===`1`||typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent),Es=ws.get(`nobc`)===`1`;function Ds(){let e=new Be(512,512,Ze);return e.name=`Avatar shadow`,e.compareFunction=518,e.minFilter=e.magFilter=Ye,{target:new Ke(512,512,{count:0,depthTexture:e}),worldToAvatar:qt(new Ne().multiplyScalar(0)).setGroup(yn),caster:W(e)}}var Os=Ts?void 0:Ds();function ks(e,t,n,r){let i=K(t.x,t.y.oneMinus()),{width:a,height:o}=e.value.image,s=(s,c)=>e.sample(i.add(K(s*n/a,c*n/o))).compare(t.z.add(r));return s(-1,-.5).add(s(.5,-1)).add(s(1,.5)).add(s(-.5,1)).mul(.25)}function As(e){if(!Os)return U(1);let{worldToAvatar:t,caster:n}=Os,r=t.mul(cn(e,1)).xyz.toVar(),i=Y(r.sub(.5)),a=U(1).toVar();return nr(q(q(i.x,i.y),i.z).lessThan(.5),()=>{a.assign(ks(n,r,.95,45e-5))}),a}function js(e,t,n,r){if(!Os)return;let{target:i,worldToAvatar:a}=Os,{root:o,key:s,softenOcclusion:c}=t,l=new gt;l.name=`Avatar shadow`;let u=s.shadow,d=u.camera;Object.assign(d,{left:-1.25,right:1.25,bottom:-1.25,top:1.25,near:.1,far:14,coordinateSystem:tt,_reversedDepth:!0}),d.updateProjectionMatrix(),l.overrideMaterial=qn(s).getShadowMaterial(),l.overrideMaterial.forceSinglePass=!0;let f=(...t)=>{let n=t[4];`isOutline`in n&&n.isOutline||(!n.transparent||n.depthWrite||n.alphaTest)&&e.renderObject(...t)};s.castShadow=!0;let p=Mn(()=>{let e=Vn.add(cr.mul(.008));return ks(n,r.mul(cn(e,1)).xyz.toVar(),.75,13e-6).mul(so(oo,e)).mul(J(As(e),1,c(Vn,.68,.42)))})();Object.assign(u,{shadowNode:p});let m=new dt(0xffd6af),h=new dt(0xfff9ea);return t=>{s.target.position.copy(o.position),s.target.position.y+=.85,s.position.copy(s.target.position).addScaledVector(t?Xa:Ja,3),s.target.updateMatrixWorld(),s.updateMatrixWorld(),s.color.copy(t?h:m),s.intensity=1.45*(t?1:1-.92*X.field.value.y),u.updateMatrices(s),a.value.copy(u.matrix);let n=o.visible,r=e.getRenderObjectFunction();l.add(o),o.visible=!0,e.setRenderTarget(i),e.setRenderObjectFunction(f);try{e.render(l,d)}finally{e.setRenderObjectFunction(r),o.visible=n}}}async function Ms(e=!1){let t=await fetch(`./stations/${m.code}/`+(e?`afterlight.bin`:`daylight.bin`));if(!t.ok)throw Error(`間接光資料下載失敗（${t.status}）`);let n=to.x*to.y*to.z*24,r=await ao(await t.arrayBuffer(),n);if(r.length!==n)throw Error(`間接光資料大小不符，請執行 npm run bake`);let i=new Xe(r,to.x*6,to.y,to.z);return i.format=vt,i.type=nt,i.minFilter=i.magFilter=Ye,i.needsUpdate=!0,i}var Ns=class extends i{setup(e){let t=e.scene?.environment;if(!t)return null;let n=dn.negate().reflect(ir),r=J(n,ir,on(Zt)).normalize().transformDirection(tr),i=sr(t,r,Zt).mul(Jt);return e.context.radiance.addAssign(i),null}};function Ps(e){let[t,n]=m.outdoorFrom??[5.7,6.2],r=m.slabOver,i=G(t,n,e.y);return r?J(i,Gn(r.y,e.y),Gn(r.from,e.z).mul(Gn(e.z,r.to))):i}var Fs=U(0),Is=m.lampGain??(m.underground?7:2.1),Ls=m.probeGain??1,Rs=(e,t)=>Qt(e,t),zs=no.y+(to.y-1)*Qa,Bs=e=>H(1,.97,.9).mul(.3/Is).mul(G(zs+.3,zs+1.3,e.y)).mul(Gn(Y(e.x),l-.6));function Vs(e,t,n,r){let i=(to.x-1)*Qa/2,a=Y(t.x.sub(no.x+i)),o=m.underground?G(u+.5,u+9,Y(t.z)).toVar():G(i-1.35,i+.25,a).add(G(u-3,u+2,Y(t.z))).add(Ps(t)).add(G(.3,1.8,t.y.negate()).mul(d.length?Gn(_+.35,Y(t.x)):U(1))).toVar();m.lightwell&&o.addAssign(G(1.6,2.6,t.y.negate()).mul(Gn(t.z,Math.min(...d.map(({top:e})=>e))-3))),m.openSouth!==void 0&&o.addAssign(G(1.6,2.6,t.y.negate()).mul(Gn(t.z,m.openSouth)));let s=n.y.mul(.5).add(.5),c=m.underground?H(.012,.012,.013):J(H(.125,.098,.082),H(.48,.57,.73),s),l=c.toVar(),f=r?J(H(.125,.098,.082),H(.48,.57,.73),s.oneMinus()):null,p=r?f.toVar():null;return nr(o.lessThan(1),()=>{let i=H(no.x,no.y,no.z),a=H(to.x,to.y,to.z),s=n.mul(n),u=Lt(n.x.greaterThanEqual(0),U(0),U(1)),d=Lt(n.y.greaterThanEqual(0),U(2),U(3)),h=Lt(n.z.greaterThanEqual(0),U(4),U(5)),g=t.add(n.mul(.185)).sub(i).div(Qa),_=Wn(g,H(0),a.sub(1)).add(.5).div(a),v=t=>rr(e,H(t.add(_.x).div(6),_.y,_.z)).level(Fs).rgb,y=v(u).mul(s.x).add(v(d).mul(s.y)).add(v(h).mul(s.z));if(l.assign(J(y.mul(Ls),c,o)),m.underground&&l.assign(q(l,Bs(t))),r){let r=t.sub(n.mul(.185)).sub(i).div(Qa),c=Wn(r,H(0),a.sub(1)).add(.5).div(a),l=t=>rr(e,H(t.add(c.x).div(6),c.y,c.z)).level(Fs).rgb,g=l(U(1).sub(u)).mul(s.x).add(l(U(5).sub(d)).mul(s.y)).add(l(U(9).sub(h)).mul(s.z));p.assign(J(g.mul(Ls),f,o)),m.underground&&p.assign(q(p,Bs(t)))}}),{front:l.mul(Math.PI),back:r?p.mul(Math.PI):null}}var Hs=Mn(([e])=>{let t=X.field.x,n=H(1).toVar();return nr(t.greaterThanEqual(0),()=>{let r=Wn(e.z.sub(X.field.w).mul(.021),-.53,.61),i=G(.52,.596,t.sub(r)).mul(G(yr+.28,yr+.38,t.add(r.mul(.78))).oneMinus()),a=X.field.z,o=er(ln(e.z.mul(.25)),3),s=Gn(1.5,o),c=Gn(3.14,e.y).mul(Gn(e.y,3.25)),l=J(H(1),H(.061,.118,.18),i);n.assign(l.mul(J(H(1),J(H(.045),H(1.1,2.77,3.21),s.mul(a)),i.mul(c))))}),n}),Us=class extends e{opts;sampledMap;leafOpt=null;constructor(e,t=null){super(),this.opts=e,this.sampledMap=t}start(e){let{finish:t,sourceMap:n,reflection:r}=this.opts;if(r)this.leafOpt=null;else{let e=xs(t,this.sampledMap??(n?W(n,un()):null));this.leafOpt=e?Ss(Ht.rgb,e):null}super.start(e)}direct(e,t){super.direct(e,t);let{reflectedLight:n,lightDirection:r,lightColor:i}=e;this.leafOpt&&n.directDiffuse.addAssign(Cs(ir,dn,r,i,this.leafOpt.transmission,this.leafOpt.opticalDepth));let a=As(Vn);if(n.directDiffuse.mulAssign(a),n.directSpecular.mulAssign(a),!this.opts.train&&!this.opts.weather){let e=br.map(e=>so(e,Vn)).reduce((e,t)=>e.mul(t));n.directDiffuse.mulAssign(e),n.directSpecular.mulAssign(e)}}indirectSpecular(e){let{field:t,weather:n}=this.opts,{front:r,back:i}=Vs(t,Vn,On,!!this.leafOpt);e.context.iblIrradiance.assign(r.mul(n?1.28:Is)),super.indirectSpecular(e),this.leafOpt&&i&&e.context.reflectedLight.indirectDiffuse.addAssign(i.mul(this.leafOpt.transmission).mul(.46/Math.PI))}finish(e){if(super.finish(e),this.opts.weather)return;let{reflectedLight:t,outgoingLight:n}=e.context,r=X.field.x;nr(r.greaterThanEqual(0),()=>{let e=Vn,i=Wn(e.z.sub(X.field.w).mul(.021),-.53,.61),a=G(.46,1,r.sub(i)).mul(G(yr,yr+.46,r.add(i.mul(.46))).oneMinus()),o=X.field.z,s=Bt(Y(r.sub(fr+.21).sub(i.mul(.75))).mul(-9)).add(Bt(Y(r.sub(yr).sub(i.mul(.39))).mul(-7)).mul(.84)),c=t.directDiffuse.add(t.directSpecular),l=t.indirectDiffuse.add(t.indirectSpecular),u=l.mul(H(.036,.119,.211)).mul(U(.53).add(o.mul(.62))).toVar(),d=$n(r.mul(3.04).add(e.z.mul(.23)));u.addAssign(c.mul(H(.26,.088,.028).mul(o).mul(U(1).add(d.mul(.071))).add(H(.012,.035,.058))));let f=H(Jn(e.x).mul(2.97),3.2,ln(e.z.sub(4).div(12)).mul(12).add(10)).sub(e),p=H(f.x,f.y,Jn(f.z).mul(q(0,Y(f.z).sub(1.28)))),m=q(0,Hn(hn(p.add(1e-4)),On));u.addAssign(H(.057,.238,.385).mul(m).mul(Ht.rgb).mul(o).div(U(1).add(Hn(p,p).mul(.15))));let h=J(l.add(c),u,a);n.assign(h.add(s.mul(c.mul(H(1.4,.96,.72)).add(Ht.rgb.mul(H(.63,.45,.26))))))})}},Ws=class e extends t{source;opts;cacheKey;refl=null;reflClipped=null;sampledMap=null;pavingSlope=null;agedRelief=null;constructor(e,t){if(super(),this.source=e,this.opts=t,this.cacheKey=[t.train?.terminal,!!t.weather,t.organic,!!e.userData.sway,!!e.userData.swim,t.aged,t.finish,t.packedRoughness,t.packedAO,t.hasEmissive,!!e.userData.atlasEmissive,!!e.userData.paintEmissive,!!t.clipFloor,!!t.reflection].join(`-`),this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.normalMap=e.normalMap,this.normalScale.copy(e.normalScale),this.roughnessMap=t.packedRoughness?null:e.roughnessMap,this.aoMap=t.packedAO?null:e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.userData.atlasEmissive?null:e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.transparent=e.transparent,this.opacity=e.opacity,this.depthWrite=e.depthWrite,this.depthTest=e.depthTest,this.side=e.side,this.vertexColors=e.vertexColors,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.userData={...e.userData},t.packedAO&&e.map&&(this.aoNode=J(U(1),Ht.a,Rs(`aoMapIntensity`,`float`))),!t.weather&&t.hasEmissive&&!e.userData.atlasEmissive){let t=e.userData.paintEmissive?Ht.rgb.mul(Cn(`emissiveGain`,`float`)):_n;this.emissiveNode=t.mul(Hs(Vn))}if(t.train&&It&&(this.positionNode=It()),t.weather){let n=e.userData.swim?qo():t.finish===`riverGrass`?ys():e.userData.sway?Ko():null;n&&(this.positionNode=n,this.castShadowPositionNode=n)}if([`groundcover`,`crown`,`riverGrass`,`pond`,`windfall`].includes(t.finish)){let e=H(t.sunVec.x,t.sunVec.y,t.sunVec.z);this.receivedShadowPositionNode=Vn.add(e.mul(.019)).sub(On.mul(.008))}}getReflection(t){return t?this.reflClipped??=new e(this.source,{...this.opts,clipFloor:!0,reflection:!0}):this.refl??=new e(this.source,{...this.opts,clipFloor:!1,reflection:!0})}customProgramCacheKey(){return super.customProgramCacheKey()+`|`+this.cacheKey}setupObserver(e){let t=super.setupObserver(e);return t.hasNode=!1,t}setupEnvironment(e){return this.opts.reflection&&(this.opts.finish===`groundcover`||this.opts.finish===`crown`)?null:e.scene?.environment?new Ns:null}setupLightingModel(){return new Us(this.opts,this.sampledMap)}setupDiffuseColor(e){this.opts.clipFloor&&nr(Vn.y.lessThan(To),()=>{kn()}),this.sampledMap=null;let t=this.colorNode;this.opts.sourceMap&&(this.opts.packedAO||this.opts.packedRoughness||this.opts.finish===`groundcover`||this.opts.finish===`crown`||this.userData.atlasEmissive)&&(this.sampledMap=Rs(`map`,`texture`).toVar(),this.colorNode=cn(Rs(`color`,`color`).mul(this.sampledMap.rgb),this.sampledMap.a),!this.opts.weather&&this.userData.atlasEmissive&&(this.emissiveNode=this.sampledMap.rgb.mul(Cn(`emissiveGain`,`float`)).mul(Hs(Vn)))),super.setupDiffuseColor(e),this.colorNode=t}setupVariants(e){let{finish:t,floor:n,aged:r,train:i,weather:a,organic:o,abrasions:s,aggregate:c,packedRoughness:l}=this.opts,u=(t===`paint`?un().x:l&&this.sampledMap?Rs(`roughness`,`float`).mul(this.sampledMap.a):tn).toVar(),d=(t===`paint`?un().y:pn).toVar();if(this.pavingSlope=null,this.agedRelief=null,n){let e=Vn.xz,n=t===`tile`,r=m.paving.tileSize??.4,i=e.div(t===`edge`?K(.6,.9):n?K(r,r):K(.3,.3)),a=n&&m.paving.centred?i.add(K(.5,0)):i,o=ln(a),l=Xt(a).sub(.5),d=U(.5).sub(Y(l)),f=Tn(an(a),K(.28)),p=Xt(Xt(Hn(o,K(.06711,.5306))).mul(52.982)),h=n?m.paving.grout:void 0,g=h?K(h,h):n?K(.012,.012):K(.009,.005),_=G(K(.003,.001).sub(f.mul(.5)),g.add(f.mul(.5)),d).oneMinus(),v=G(K(.002),K(.019,.012).add(f.mul(.45)),d).oneMinus().mul(G(K(.024),K(.097),f).oneMinus()),y=q(_.x,_.y),b=W(s,e.mul(.126)).r,x=W(c,e.mul(.525)).g,S=W(c,e.mul(.089)).g,C=G(0,.3,Y(Y(e.x).sub(2.9))).oneMinus(),w=U(.97).add(Wn(x.sub(.108).mul(1.12),-.13,.21)),T=Wn(b.mul(1.05).sub(.05),n?.8:.28,1);Ht.rgb.mulAssign(H(.96,.99,1).mul(U(n?.93:.875).add(p.mul(n?.09:.2))).mul(w).mul(T)),Ht.rgb.mulAssign(J(.965,1.125,G(.06,.29,S))),Ht.rgb.mulAssign(U(1).sub(C.mul(n?0:.22))),Ht.rgb.mulAssign(U(1).sub(y.mul(h?.88:.71))),u.assign(Wn(u.sub(.105).add(p.mul(.072)).add(y.mul(.35)).add(Y(x.sub(.09)).mul(.34)).add(b.oneMinus().mul(.36)),.32,.94)),this.pavingSlope=H(Jn(l.x).mul(v.x),0,Jn(l.y).mul(v.y)).toVar()}else if(r){let e=Y(cr),t=i?Vn.z.sub(i.nose):Vn.z,n=Lt(e.x.greaterThan(.7),K(t,Vn.y),K(Vn.x,Vn.y)),r=Lt(e.y.greaterThan(.62),K(Vn.x,t),n).toVar(),a=W(c,r.mul(.78)).g,o=W(c,r.mul(K(.21,.094))).g,l=W(s,r.mul(.4)).r,f=G(.018,.51,Y(Vn.y)).oneMinus(),p=Wn(U(.86).add(Tn(.31,a).mul(.84)).add(o.sub(.11).mul(.66)),.54,1.23),m=G(.21,.52,a.mul(1.2).add(o.mul(.3)));Ht.rgb.mulAssign(p.mul(U(.74).add(l.mul(.26)))),Ht.rgb.mulAssign(U(1).sub(f.mul(U(.14).add(o.mul(.46))))),Ht.rgb.assign(J(Ht.rgb,H(.106,.056,.027),m.mul(.4).mul(U(1).sub(d.mul(.6))))),u.assign(Wn(u.add(m.mul(.25)).add(l.oneMinus().mul(.22)),.08,.98))}if(t===`pond`&&a){let e=W(a.erosion,Vn.xz.mul(4.47)).rb,t=G(.64,.88,e.x.add(e.y.mul(.09)));Ht.rgb.mulAssign(H(U(.69).add(e.x.mul(.48)).add(e.y.mul(.12))).add(H(.37,-.45,-.26).mul(t))),u.assign(U(.37).add(e.x.mul(.26)))}a&&!o&&(this.agedRelief=Wo(Vn,Ht.rgb,u,d,a,c,n,t===`enamel`).toVar()),this.roughnessNode=u,this.metalnessNode=d,super.setupVariants(e)}setupNormal(){let e=super.setupNormal();if(this.pavingSlope){let t=Pn(En);e=hn(e.add(t.mul(this.pavingSlope).mul(.184)))}return this.agedRelief&&!this.opts.reflection&&(e=Go(e,this.agedRelief)),e}};function Gs(e,t,n=null,r){let i=Tr(),a=Dr(`asphalt_02`),o=r?Xa:Ja,s=new Map;e.traverse(e=>{if(!(e instanceof V)||!(e.material instanceof Qe))return;let c=e.material,l=s.get(c);if(!l){let e=c.userData.finish||``,u=e===`floor`||e===`edge`||e===`tile`,d=!!c.userData.organic||!!c.alphaTest&&c.side===2,f=!!(c.emissiveIntensity&&c.emissive.getHex()),p=!r&&e!==`clean`&&!c.map&&!c.transparent&&!f,m=!!c.map&&c.roughnessMap===c.map,h=!!c.map&&c.aoMap===c.map;l=new Ws(c,{field:t,abrasions:i,aggregate:a,sunVec:o,train:n,weather:r,finish:e,organic:d,aged:p,floor:u,packedRoughness:m,packedAO:h,baseRoughness:c.roughness,baseAOIntensity:c.aoMapIntensity,sourceMap:c.map,hasEmissive:f}),s.set(c,l)}e.material=l})}async function Ks(e,t,n,r){let i=await zi(t);return e.add(i),i.traverse(e=>{e instanceof V&&(e.material=e.material.clone())}),await Ka([i]),Gs(i,n,r),i}var qs=P(0xc3c4c0,.42,.25),Js=P(0xb2b4b1,.4,.3),Ys=P(2500906,.8),Xs=P(0x9cc050,.52),Zs=P(0xd6d2c4,.5),Qs=P(0x9a6440,.6),$s=P(0xd98a2c,.45),ec=new Qe({color:5005152,roughness:.12,metalness:.1,transparent:!0,opacity:.16,depthWrite:!1,side:2});ec.forceSinglePass=!0;var tc=2.1,nc=2.25,rc=2.05;function ic(e,t,n,r,i,a,o){let s=new V(new wt(a,o),t);s.position.set(n,r,i),s.rotation.y=Math.PI,e.add(s)}function ac(e,t,n,r,i){let a=(t+n)/2,o=n-t-.012,s=o-.16;I(e,qs,a,.09,r,o,.18,.07),I(e,qs,a,.965,r,o,.21,.07),I(e,qs,a,2.115,r,o,.27,.07);for(let t of[-1,1])I(e,qs,a+t*(o/2-.04),nc/2,r,.08,nc,.072);for(let[t,n]of[[.52,.68],[1.525,.91]])i?(I(e,Qs,a,t,r,s,n,.03),t>1&&ic(e,i.upper,a,t,r-.017,s,n)):Ar(e,ec,a,t,r,s,n);I(e,qs,a,.05,r-.07,o-.06,.13,.02,.5)}function oc(e,t,n){ac(e,t>0?0:-1.05,t>0?tc/2:0,0),Ar(e,n.notices[t<0?0:1],t*tc/4,2.1,.037,.62,.12),I(e,Ys,t*.008,nc/2,0,.014,2.19,.08)}function sc(e,t,n,r,i){I(e,qs,t,nc/2,0,.29,nc,.1),F(e,Zs,t,.02,.1,t,2.14,.1,.115,20),F(e,Js,t,0,.1,t,.1,.1,.122,20),i&&Ar(e,r.cars[n],t,1.5,.217,.13,.15)}var cc=(()=>{let e;return()=>e??={zh:pe(512,372,e=>{z(e,`#8c5a3a`,0,0,512,372);let t=Math.min(118,440/m.zh.length);[...m.zh].forEach((n,r)=>R(e,n,256+(r-(m.zh.length-1)/2)*t,180,t*.92,`#f2ece0`,700,ye))},.1),en:pe(512,372,e=>{z(e,`#8c5a3a`,0,0,512,372);let t=m.en.toUpperCase().split(` `),n=Math.min(72,760/Math.max(...t.map(e=>e.length)));t.forEach((r,i)=>R(e,r,256,186+(i-(t.length-1)/2)*n*1.2,n,`#f2ece0`,600,ye))},.1)}})(),lc=(e,t)=>{let n=m.ceilingY(-de);I(e,Xs,t,n/2,-.14,.15,n,.15),I(e,Js,t,2.88,-.14,.26,.05,.24)},uc=(()=>{let e,t=0,n=(e,t,n,r,i,a)=>pe(1024,448,o=>{z(o,e,0,0,1024,448),o.fillStyle=t,o.beginPath(),o.moveTo(0,330),o.bezierCurveTo(220,220,420,400,640,300),o.bezierCurveTo(800,230,920,280,1024,250),o.lineTo(1024,448),o.lineTo(0,448),o.fill(),o.beginPath(),o.arc(836,142,74,0,Math.PI*2),o.fill(),R(o,r,372,128,104,n,700,ye),R(o,i,372,226,42,n,600),R(o,a,512,410,34,e,600)},.55);return()=>(e??=[n(`#1f8f8a`,`#f0d9a0`,`#ffffff`,`河岸電影夜`,`每週五　草地上見`,`RIVERSIDE FILM NIGHTS`),n(`#f2ede2`,`#d9693f`,`#3a2f2a`,`冬日市集`,`手作・熱湯・舊書`,`WINTER MARKET`),n(`#24457c`,`#8fc0d8`,`#ffffff`,`城市慢跑`,`下班後　五公里`,`CITY EVENING RUN`)],e[t++%e.length])})();function dc(e,t,n){let r=rc-tc/2-.3,i=n-t>4,a=t<0&&n<0?t:t+r,o=t<0&&n<0?n-r:Math.min(n,n-(n-t>3?r:0));a>t&&ac(e,t,a,0),o<n&&ac(e,o,n,0);for(let t of[a,o])lc(e,t);if(!i){ac(e,a+.08,o-.08,0);return}let{zh:s,en:c}=cc(),l=(a+o)/2;if(ac(e,a+.08,l,0,{upper:c,lower:Qs}),ac(e,l,o-.08,0,{upper:s,lower:Qs}),!m.gatePosters)return;let u=o-a-.22,d=u*448/1024;I(e,qs,l,1.17,.045,u+.1,d+.1,.05),Ar(e,uc(),l,1.17,.074,u,d)}function fc(e,t,n,r,i,a){let o=(t+n)/2,s=n-t;I(e,qs,o,2.4050000000000002,-.03,s,.31000000000000005,.34),I(e,Js,o,2.572,-.03,s,.024,.38),(a||t<0&&n>0)&&I(e,$s,0,2.28,.145,1.9,.05,.02)}var pc=P(0xd8cfb5,.34,.04),mc=P(0xe8951f,.4,.04),hc=P(2170395,.45,.1),gc=P(2500906,.8),_c=P(2763822,.7),vc=P(5723727,.8),yc=P(0xb3202a,.3),bc=P(0xc2c4c2,.3,.6),xc=new Qe({color:4147275,roughness:.07,metalness:.2,transparent:!0,opacity:.26,depthWrite:!1}),Sc=2.1,Cc=2.12,wc=3.06,Tc=.11;function Ec(e,t,n,r,i,a){let o=(t+n)/2,s=(r+i)/2,c=n-t,l=i-r;for(let t of[-1,1])I(e,hc,o+t*(c/2-.02),s,a,.04,l,.05),I(e,hc,o,s+t*(l/2-.02),a,c,.04,.05);Ar(e,xc,o,s,a+.006,c-.07,l-.07)}var Dc=()=>pe(384,1024,e=>{z(e,`#f1c81c`,0,0,384,1024),z(e,`#1f3f8f`,0,0,384,120),R(e,`出口資訊`,192,44,50,`#ffffff`),R(e,`Exit Information`,192,94,28,`#ffffff`,600);let{north:t,south:n}=m.exits;for(let[r,{no:i,places:a,en:o}]of[t,n].entries()){let t=250+r*340;R(e,r?`→`:`←`,70,t,100,`#1f3f8f`),R(e,i,236,t,i.length>2?84:120,`#1b1d1c`);for(let[n,r]of a.split(`・`).slice(0,2).entries())R(e,r,192,t+90+n*52,42,`#1b1d1c`);R(e,o.split(` / `)[0],192,t+196,24,`#1b1d1c`,600)}},.1),Oc=()=>pe(384,1024,e=>{z(e,`#e6edf1`,0,0,384,1024),z(e,`#26303a`,0,0,384,120),R(e,`設施資訊`,192,44,50,`#ffffff`),R(e,`Facilities`,192,94,28,`#ffffff`,600);for(let[t,[n,r]]of[[`電梯`,`←`],[`洗手間`,`→`],[`詢問處`,`→`]].entries()){let i=250+t*230;R(e,r,r===`←`?70:314,i,100,`#1b2a3a`),R(e,n,r===`←`?238:146,i,62,`#2c6fae`)}},.1),kc=(()=>{let e,t=(e,t)=>pe(768,200,n=>{z(n,`#e3c322`,0,0,768,200),R(n,e,330,76,80,`#23231c`),R(n,t,330,156,44,`#23231c`,600),z(n,`#23231c`,650,40,92,120,10),R(n,`!`,696,104,96,`#e3c322`)}),n=e=>pe(320,208,t=>{z(t,`#eca029`,0,0,320,208),R(t,`車廂`,100,74,76,`#23231c`),R(t,`Car`,100,158,54,`#23231c`,600),R(t,String(e),240,108,160,`#23231c`)}),r=e=>pe(1536,372,t=>{let{gateNote:n}=m,r=Math.min(168,(n?560:660)/m.zh.length);z(t,`#d8cfb5`,0,0,1536,372),Br(t,170,186,176,`#23231c`),[...m.zh].forEach((e,n)=>R(t,e,330+(n+.5)*r,140,r*.96,`#23231c`,700,ye));let i=r*m.zh.length;R(t,m.en.toUpperCase(),330+i/2,268,Math.min(62,1.62*i/m.en.length),`#23231c`,600),n&&(R(t,`（`,330+i+24,160,130,`#23231c`,400),R(t,n.zh,330+i+190,140,Math.min(70,270/n.zh.length),`#23231c`),R(t,n.en,330+i+190,206,Math.min(34,440/n.en.length),`#23231c`,600),R(t,`）`,330+i+356,160,130,`#23231c`,400));let a=(m.platforms??[1,2])[e-1];R(t,`一二三四`[a-1]+`月台`,1430,150,62,`#23231c`),R(t,`Platform `+a,1430,216,36,`#23231c`,600)}),i=e=>pe(1536,340,t=>{z(t,`#ea971f`,0,0,1536,340);let n=e===1?Ir:Pr,r=n.zh.split(`/`),i=n.en.split(`/`),a=e===1&&!!m.terminal;R(t,a?`→`:`←`,a?1236:300,160,230,`#23231c`);for(let[e,n]of r.entries()){let r=(a?836:700)+e*430;t.strokeStyle=`#23231c`,t.lineWidth=8,t.beginPath(),t.roundRect(r-190,56,380,220,34),t.stroke(),R(t,n,r,134,110,`#23231c`),R(t,i[e],r,226,58,`#23231c`,600)}},.1),a=()=>pe(1536,372,e=>{z(e,`#e8ebec`,0,0,1536,372),z(e,`#e08e1a`,0,40,46,60,6);let t=(t,n)=>{e.beginPath(),e.arc(t,n,9,0,Math.PI*2),e.fillStyle=`#ffffff`,e.fill(),e.lineWidth=5,e.strokeStyle=`#e08e1a`,e.stroke(),e.save(),e.translate(t+6,n-20),e.rotate(-.8),z(e,`#54595c`,0,-4,64+t*7%44,7),e.restore()};z(e,`#e08e1a`,660,236,820,8);for(let t of[150,300])z(e,`#e08e1a`,80,t,520,8);e.strokeStyle=`#e08e1a`,e.lineWidth=8;for(let t of[154,304])e.beginPath(),e.moveTo(598,t),e.lineTo(662,240),e.stroke();for(let e=0;e<9;e++)t(90+e*62,154);for(let e=0;e<5;e++)t(90+e*118,304);for(let e=0;e<14;e++)t(690+e*60,240);for(let[t,n]of[[870,`#d9001b`],[990,`#00875a`],[1050,`#0070bd`],[1170,`#d9001b`]])z(e,n,t-12,268,24,34,4)},.1);return()=>e??={strips:[t(`小心月台間隙`,`Mind the platform gap`),t(`關門時請勿進出`,`Stand clear of closing doors`)],cars:Array.from({length:ie},(e,t)=>n(t+1)),names:[r(1),r(2)],ways:[i(1),i(2)],route:a(),exits:Dc(),services:Oc()}})();function Ac(e,t){let n=t>0?.008:-1.05,r=t>0?Sc/2:-.008,i=(n+r)/2,a=r-n;Ec(e,n,r,1.07,Cc,0),Ec(e,n,r,.24,.92,0),I(e,mc,i,.995,.004,a,.15,.06),I(e,mc,i,.13,.004,a,.22,.06),Ar(e,kc().strips[t<0?0:1],i,2,.034,a-.05,.2),I(e,gc,t*.008,Cc/2,0,.014,2.06,.07)}function jc(e,t,n,r,i){let a=Math.sign(t);I(e,hc,a*1.105,Cc/2,.03,Tc,Cc,.13),Ar(e,kc().cars[n],a*1.4200000000000002,1.985,.098,.33,.215)}function Mc(e,t,n){let r=(t+n)/2,i=n-t,a=.05;for(let[t,n]of[[0,.17],[.29,.35],[.9,1.07],[2.0900000000000003,Cc]])I(e,pc,r,(t+n)/2,a,i,n-t,.08);for(let t of[-1,1])I(e,pc,r+t*(i/2-.02),Cc/2,a,.04,Cc,.08);I(e,_c,r,.23,.04,i-.08,.12,.05),i>1.2&&I(e,pc,r,.23,a,.04,.12,.08),Ec(e,t+.04,n-.04,1.07,2.0900000000000003,a),Ec(e,t+.04,n-.04,.35,.9,a)}function Nc(e,t,n,r){let i=(t+n)/2,a=n-t;I(e,pc,i,Cc/2,.05,a,Cc,.1);for(let r of[t,n])I(e,vc,r,Cc/2,.05,.012,Cc,.102);r&&(Ar(e,r,i,1.32,.104,a-.1,1.5),I(e,_c,i,.23,.098,a-.16,.1,.008))}function Pc(e,t,n,r,i){let a=t-.3+Tc,o=n+.3-Tc,s=o-a;if(I(e,_c,(a+o)/2,.012,.03,s,.024,.16),s<3||s>4.4){let t=Math.max(1,Math.round(s/1.3)),n=s/t;for(let r=0;r<t;r++)Mc(e,a+r*n,a+(r+1)*n);return}let c=.5*s,l=.24,u=(s-c-l)/2,d=i%2!=0,f=(e,t)=>d?[o-t,o-e]:[a+e,a+t];Mc(e,...f(0,c)),Nc(e,...f(c,c+l));let[p]=f(c+l/2,c+l/2);I(e,bc,p,1.3,.104,.07,.14,.01);let m=[f(c+l,c+l+u),f(s-u,s)];if(i%6==2)Nc(e,...m[0],kc().exits),Nc(e,...m[1],kc().services);else for(let t of m)Mc(e,...t)}function Fc(e,t,n,r,i,a){let o=(t+n)/2,s=n-t,c=(t,n,r,i,a,o=0)=>I(e,t,n,(r+i)/2,.07+o,a,i-r,.06);if(c(pc,o,2.14,2.592,s),c(pc,o,2.608,wc,s),c(_c,o,2.58,2.62,s,-.012),c(_c,o,Cc,2.14,s,-.02),c(_c,o,wc,3.15,s,-.04),!a&&!(t<0&&n>0))return;let l=1.03,u=kc(),d=+!r;c(mc,0,2.608,wc,2*l,.002),c(mc,0,2.38,2.592,2*l,.002);for(let e of[-1.03,l])c(vc,e,2.14,wc,.012,.003);if(F(e,yc,0,2.27,.1,0,2.27,.135,.03,12),I(e,bc,0,2.315,.10400000000000001,.1,.02,.01),i%2)return;let f=2.366,p=.43;Ar(e,u.names[d],1.97,f,.10600000000000001,1.8,p),Ar(e,u.route,-1.97,f,.10600000000000001,1.8,p),i%4==0&&Ar(e,u.ways[d],0,2.83,.10600000000000001,1.9,.42)}var Ic=P(0xb9bab5,.4,.3),Lc=P(0xa2a4a0,.4,.35),Rc=P(1513754,.5,.1),zc=P(2500906,.8),Bc=P(0xd6d6cf,.3,.05),Vc=P(6974827,.7),Hc=P(0xd2d4d3,.24,.75),Uc=P(0xb3202a,.3),Wc=L(0xf6f8ff,.3,.05,6),Gc=new Qe({color:4871768,roughness:.08,metalness:.2,transparent:!0,opacity:.22,depthWrite:!1}),Kc=2.1,qc=2.1,Jc=2.15,Yc=(()=>{let e,t=(e,t)=>pe(1024,104,n=>{z(n,`#dca92a`,0,0,1024,104),R(n,e,300,54,58,`#2a2a20`),R(n,t,730,56,34,`#2a2a20`,600)}),n=e=>pe(320,208,t=>{z(t,`#8f6236`,0,0,320,208),R(t,`車廂`,100,70,70,`#f6efe4`),R(t,`Car`,100,152,54,`#f6efe4`,600),R(t,String(e),240,108,150,`#f6efe4`)}),r=e=>pe(1536,330,t=>{let{note:n}=m.panelHeader,r=e===1?Ir:Pr,i=n?560:800;z(t,`#98522a`,0,0,1536,330),R(t,`←`,86,70,84,`#f6efe4`),R(t,r.zh,240,52,r.zh.length>3?40:48,`#f6efe4`),R(t,r.en,240,98,r.en.length>14?20:30,`#f6efe4`,600),R(t,`一二`[e-1]+`月台`,1400,52,46,`#f6efe4`),R(t,`Platform `+e,1400,98,30,`#f6efe4`,600);let a=Math.min(118,560/m.zh.length),o=i-(m.zh.length-1)*a/2;[...m.zh].forEach((e,n)=>R(t,e,o+n*a,190,a*.94,`#f6efe4`)),R(t,m.en.toUpperCase(),i,282,Math.min(52,900/m.en.length),`#f6efe4`,600),Br(t,o-a/2-80,200,130,`#f6efe4`),n&&(R(t,`（`,850,210,130,`#f6efe4`),R(t,`）`,1390,210,130,`#f6efe4`),R(t,n.zh,1120,182,76,`#f6efe4`),R(t,n.en,1120,246,34,`#f6efe4`,600))},.1),i=()=>pe(1536,330,e=>{z(e,`#e9e9e4`,0,0,1536,330),z(e,`#a86a3a`,70,176,1396,9);for(let t=0;t<24;t++){let n=78+t*60;e.beginPath(),e.arc(n,180,11,0,Math.PI*2),e.fillStyle=`#ffffff`,e.fill(),e.lineWidth=5,e.strokeStyle=`#a86a3a`,e.stroke(),e.save(),e.translate(n+6,156),e.rotate(-.85),z(e,`#4a4d4c`,0,-5,74+t*37%50,8),e.restore()}for(let[t,n]of[[500,`#d9001b`],[560,`#0070bd`],[620,`#00875a`],[1458,`#0070bd`]])z(e,n,t-14,214,28,38,5)}),a=`#8f5220`,o=e=>{let t=e===1?Ir:Pr,{note:n}=m.panelHeader;return{name:pe(1408,310,e=>{z(e,a,0,0,1408,310),Br(e,330,158,176,`#f6efe4`);let t=Math.min(150,600/m.zh.length),r=t*m.zh.length;[...m.zh].forEach((n,r)=>R(e,n,500+r*t,118,t*.94,`#f6efe4`)),R(e,m.en.toUpperCase(),430+r/2,224,Math.min(56,r*1.7/m.en.length),`#f6efe4`,600),z(e,`rgba(246,239,228,.7)`,430+r*.06,268,r*.3,14),z(e,`rgba(246,239,228,.7)`,430+r*.5,268,r*.34,14),n&&(R(e,n.zh,540+r,112,Math.min(72,260/n.zh.length),`#f6efe4`),R(e,n.en,540+r,176,Math.min(40,420/n.en.length),`#f6efe4`,600))},.06),band:pe(2560,200,n=>{z(n,a,0,0,2560,200),R(n,e+`月台`,1240,78,92,`#f6efe4`),R(n,`Platform`,1240,156,52,`#f6efe4`,600),n.strokeStyle=`#f6efe4`,n.lineWidth=6,n.beginPath(),n.roundRect(1440,24,420,152,40),n.stroke(),R(n,t.zh,1650,78,Math.min(76,380/t.zh.length),`#f6efe4`),R(n,t.en,1650,140,Math.min(44,640/t.en.length),`#f6efe4`,600),R(n,`→`,1990,104,150,`#f6efe4`)},.06)}};return()=>e??={strips:[t(`關門時請勿進出`,`Mind the closing doors`),t(`小心月台間隙`,`Mind the platform gap`)],cars:Array.from({length:ie},(e,t)=>n(t+1)),names:[r(1),r(2)],route:i(),crests:m.panelHeader?.crest?[o(1),o(2)]:[]}})();function Xc(e,t,n,r){let i=(t+n)/2,a=n-t-.012,o=a-.17;I(e,Ic,i,.1,r,a,.2,.06),I(e,Ic,i,1.03,r,a,.15,.06),I(e,Ic,i,2.0300000000000002,r,a,.14,.06);for(let t of[-1,1])I(e,Ic,i+t*(a/2-.0425),qc/2,r,.085,qc,.062);for(let[t,n]of[[.578,.755],[1.532,.855]]){for(let a of[-1,1])I(e,Rc,i+a*(o/2-.018),t,r,.036,n,.05),I(e,Rc,i,t+a*(n/2-.018),r,o,.036,.05);Ar(e,Gc,i,t,r+.004,o-.07,n-.07)}}function Zc(e,t){Xc(e,t>0?0:-1.05,t>0?Kc/2:0,0),Ar(e,Yc().strips[t<0?0:1],t*Kc/4,2.035,.032,.94,.095),I(e,zc,t*.008,qc/2,0,.014,2.04,.07)}function Qc(e,t,n,r,i){let a=Math.sign(t);I(e,Ic,t,qc/2,.01,.28,qc,.11),F(e,Ic,t-a*.1,0,.075,t-a*.1,qc,.075,.055,14),Ar(e,Yc().cars[n],t+a*.36,1.86,.036,.27,.175),I(e,Hc,t+a*.98,.98,.036,.05,.07,.012)}function $c(e,t,n){let r=n-t,i=Math.max(1,Math.round(r/1.22)),a=.15,o=(r-a*(i-1))/i;for(let n=0;n<i;n++){let r=t+n*(o+a);Xc(e,r,r+o,0),n&&I(e,Ic,r-a/2,qc/2,.02,.13999999999999999,qc,.13)}I(e,Lc,(t+n)/2,.02,.03,r,.04,.12)}function el(e,t,n,r,i,a){if(m.panelHeader.crest)return nl(e,t,n,r,a||t<0&&n>0);let{top:o,lean:s=0,cove:c}=m.panelHeader,l=(t+n)/2,u=n-t,d=o-Jc,f=-Math.atan(s/d),p=(e,t)=>[e,.1+t-s*(e-Jc)/d],h=(t,n,r,i,a,o,s)=>{let[c,l]=p(r,o);I(e,t,n,c,l-s/2,i,a,s,f)};if(I(e,Lc,l,2.125,.03,u,.05,.14),h(Bc,l,Jc+d/2,u,Math.hypot(d,s),0,.05),h(Vc,l,2.73,u,.008,.002,.01),c&&(I(e,Wc,l,o+.05,.1-s-.06,u,.09,.1),I(e,Ic,l,o+.13,.1-s-.08,u,.05,.22)),!a&&!(t<0&&n>0))return;let[g,_]=p(2.4299999999999997,.012),v=(t,n,r)=>{Ar(e,t,n,g,_,r,.54).rotation.x=f};v(Yc().names[+!r],-1.3,2.56),i%2==0&&v(Yc().route,1.28,2.5);for(let e of[-2.6,0,2.55])h(Vc,e,Jc+d/2,.008,d,.002,.01);let[y,b]=p(2.4412,.05);F(e,Uc,-.09,y,b-.04,-.09,y,b+.02,.045,14)}var tl=P(0xa0683a,.5,.1);function nl(e,t,n,r,i){let a=2.34,o=m.panelHeader.top;if(I(e,Lc,(t+n)/2,2.125,.03,n-t,.05,.14),i){let{name:t,band:n}=Yc().crests[+!r];N(e,Bc,0,2.4499999999999997,.03,2*a,.6,.2,.02),Ar(e,t,-.96,2.4499999999999997,.134,2.76,.58),Ar(e,Yc().route,1.38,2.4499999999999997,.134,1.9,.5),N(e,Bc,0,2.94,-.02,2*a,.36,.2,.02),Ar(e,n,0,2.94,.084,2*a-.02,.35)}for(let[r,a]of i?[[t,-2.59],[2.59,n]]:[[t,n]]){if(a-r<.15)continue;if(a-r>6){N(e,tl,(r+a)/2,2.4499999999999997,.03,a-r-.02,.6,.14,.02),N(e,Bc,(r+a)/2,2.94,-.02,a-r-.02,.36,.2,.05);for(let t=r+1.8;t<a-.5;t+=1.8)I(e,Vc,t,2.4499999999999997,.102,.012,.58,.004);continue}let t=Math.max(1,Math.round((a-r)/3)),n=(a-r)/t;for(let i=0;i<t;i++)N(e,Bc,r+n*(i+.5),(Jc+o)/2,0,n-.02,o-Jc,.3,.09)}}var rl=P(0xc9ced2,.38,.18),il=P(0xadb3b7,.42,.22),al=P(1711391,.4,.2),ol=P(Rr,.42,.08),sl=P(0xc4222a,.16,.05),cl=P(0xd2d4d3,.24,.75),ll=P(2500906,.8),ul=1.32,dl=2.1,fl=.98,pl={frame:{leaf:oc,post:sc,fixed:dc,header:fc},panel:{leaf:Zc,post:Qc,fixed:$c,header:el},ivory:{leaf:Ac,post:jc,fixed:Pc,header:Fc},circular:{leaf:Gr,post:Ur,fixed:Kr,header:Wr}}[m.gateTop],ml=m.gateTop===`cap`,hl=m.gateTop===`crown`,gl=m.gateTop===`full`,_l=m.code.startsWith(`BL`),vl=_l?P(2783439,.25):sl;function yl(e,t){_l?N(e,vl,t,1.47,0,.62,.29,.52,.07,-.12):N(e,vl,t,1.4500000000000002,0,.54,.2,.47,.045,-.1)}function bl(e){let{code:t,color:n,stops:r}=Lr(e);return pe(1024,420,e=>{z(e,`#eceeec`,0,0,1024,420),z(e,n,60,176,904,12);for(let t=0;t<r;t++){let i=66+t*34.2*(26/(r-1));e.beginPath(),e.arc(i,182,11,0,Math.PI*2),e.fillStyle=`#ffffff`,e.fill(),e.lineWidth=6,e.strokeStyle=n,e.stroke(),e.save(),e.translate(i+4,206),e.rotate(2.2),z(e,`#3b4144`,0,-5,84+t*37%40,7),z(e,`#8a9093`,0,6,60+t*53%50,4),e.restore()}z(e,n,24,40,56,56,10),R(e,t,52,70,40,`#ffffff`);for(let[t,n]of[[380,`#0070bd`],[560,`#f8b61c`],[640,`#008659`]])z(e,n,t,120,26,34,6)})}function xl(e,t,n){let r=t*dl/4,i=dl/2-.012;I(e,il,r,.27,0,i,.5,.05),I(e,al,r,.54,0,i,.05,.052),I(e,al,r,1.28,0,i,.05,.052);for(let t of[-1,1])I(e,al,r+t*(i/2-.025),.9,0,.05,.76,.052);Ar(e,t<0?n.leftGlass:n.rightGlass,r,.85,.004,.9380000000000001,.6),Ar(e,n.notices[t<0?0:1],r,1.205,.028,.998,.19),I(e,ll,t*.008,.67,0,.014,1.28,.06),F(e,cl,t*.09,.66,.028,t*.09,.66,.04,.024,14)}function Sl(e,t,n,r,i){N(e,rl,t,.68,0,.3,1.34,.34,.03),I(e,ll,t,.02,0,.32,.04,.36),hl?yl(e,t):ml?N(e,r.cap,t,1.3900000000000001,0,.31,.08,.37,.02):N(e,cl,t,1.365,0,.31,.03,.35,.01);let a=!i||_l;I(e,al,t,a?.72:.53,.172,.012,a?1.05:.76,.004),i&&(_l?Ar(e,r.cars[n],t+.33,1.12,.185,.34,.4):Ar(e,r.cars[n],t,1.13,.174,.24,.28))}function Cl(e,t,n,r){let i=n-t,a=Math.max(1,Math.round(i/1.45)),o=i/a;if(hl){I(e,rl,(t+n)/2,1.33,0,i,.03,.12);for(let n=1;n<a;n++)I(e,al,t+o*n,ul/2,0,.3,ul,.24),yl(e,t+o*n)}else ml?N(e,r.cap,(t+n)/2,1.37,0,i,.1,.36,.03):I(e,r.cap,(t+n)/2,1.342,0,i,.04,.2);I(e,rl,(t+n)/2,1.28,0,i,.085,.19),I(e,rl,(t+n)/2,.04,0,i,.08,.19);for(let n=0;n<a;n++){let i=t+o*(n+.5);I(e,il,i,.28,.04,o-.016,.42,.07);for(let t of[.52,1.2000000000000002])I(e,al,i,t,.04,o-.016,.07,.072);for(let t of[-1,1])I(e,al,i+t*(o/2-.045),.87,.04,.07,.7,.072);Ar(e,r.glass,i,.865,.05,o-.16,.63);for(let t of[-1,1])F(e,cl,i+t*o*.3,.3,.074,i+t*o*.3,.3,.084,.016,10)}}function wl({side:e,platform:t},n){let r=new it;return r.rotation.y=-e*Math.PI/2,r.position.set(t+e*de,0,se(n)*e+C),r}function Tl(e){if(m.crossPlatform){let t=x(e)>0;if(Fr(t))return{...jr({fill:t?zr.color:Nr,ink:`#1c1d1b`}),cap:ol};if(t)return{...jr({fill:zr.color,ink:`#ffffff`}),cap:ol}}if(!Mr(e))return{...jr(),cap:ol};let{cap:t,car:n}=Lr(e);return{...jr({fill:n,ink:`#ffffff`}),cap:P(t,.42,.08)}}function El(e,t=y(e)){let n=Tl(e);return[-1,1].map(r=>{let i=new it;for(let a=0;a<ce;a++){let o=Se(wl({side:e,platform:t},a),`gateLeaf`,{side:e,index:a,dir:r});gl?Vr(x(e)>0).leaf(o,r,n):pl?pl.leaf(o,r,n):xl(o,r,n),i.add(o)}return{leaves:i,dir:r}})}async function Dl(e,t){let n=[];for(let r of br)for(let{leaves:i,dir:a}of El(r.side,r.platform))n.push({model:await Ks(e,i,t,null),dir:a,line:r});return()=>{for(let{model:e,dir:t,line:r}of n)e.position.z=r.side*t*r.doors*fl}}function Ol(e){let t=ml||hl,n=1.2,r=gl?Hr(m.header):pl?.header;for(let i of te){let{side:a,heading:o}=i,s=Tl(a),c=t?bl(a):void 0,l=Vr(o>0),u=gl?l.fixed:pl?.fixed??Cl,d=gl?l.post:pl?.post??Sl;for(let t=0;t<ce;t++){let l=Se(wl(i,t),`gate`,{side:a,index:t});e.add(l);let f=Math.floor(t/j),p=(m.terminal?.leadSouth?a<0:o===a)?ie-1-f:f;for(let e of[-1,1])d(l,e*n,p,s,e>0);I(l,rl,0,.008,0,dl,.016,.16),t<ce-1&&u(l,1.3499999999999999,se(t+1)-se(t)-n-.15,s,t),c&&t%j===0&&Ar(l,c,O/2-.72,.87,.08,1.36,.66);let h=e=>Math.abs(e-C)-se(ce-1),[g,_]=m.gateReach,v=-h(a>0?g:_),y=h(a>0?_:g);if(t===ce-1&&u(l,1.3499999999999999,y,s,t),t===0&&u(l,v,-1.2-.15,s,t),!r)continue;let b=o>0,x=t?(se(t)-se(t-1))/2:O/2,S=t<ce-1?(se(t+1)-se(t))/2:O/2;r(l,-x,S,b,t,t<ce-1),t===ce-1&&r(l,O/2,y,b,t,!1),t===0&&r(l,v,-O/2,b,t,!1)}}}var kl=P(9409938,.55,.35),Al=L(9278095,.6,.4),jl=L(9406844,.93,.02),Ml=L(5065285,.62,.45),Nl=P(0xc4b592,.6,.05),Pl=P(0xe9e8e2,.4,.02),Fl=L(3487546,.8,.08),Il=P(0x9b9c94,.7,.25),Ll=L(5592655,.8,.1),Rl=L(8223346,.8,.15),zl=g*2,Bl=u+45,Vl=E/2+.46,Hl=A+.3;function Ul(e,t){let n=p(t);for(let r of[-1,1]){let i=n+r*E/2,a=n+r*Vl;I(e,kl,i,A-.012,0,.34,.024,zl);for(let t of[-1,1])I(e,Al,i+t*.16,A-.05,0,.02,.09,zl);I(e,Ml,a,Hl,0,.02,.2,zl);for(let t of[-.1,.1])I(e,Ml,a,Hl+t,0,.13,.02,zl);r===t&&I(e,Nl,a,Hl+.125,0,.17,.035,zl);for(let t=-g+.4;t<g;t+=.9)if(!(Math.abs(t)>Bl)){I(e,jl,i,A-.24,t,.4,.3,.34),I(e,Rl,i,A-.075,t,.3,.04,.2);for(let n of[-1,1])F(e,Rl,i+n*.19,A-.1,t,i+n*.19,A-.02,t,.018,6)}for(let t=-g+1;t<g;t+=1.8)Math.abs(t)>Bl||(F(e,Rl,a+r*.12,A-.42,t,a+r*.04,Hl-.1,t,.03,6),I(e,Rl,a+r*.1,A-.4,t,.26,.04,.2),I(e,Pl,a+r*.1,Hl+.02,t,.1,.13,.12),I(e,Pl,a+r*.15,Hl+.09,t,.05,.05,.16))}for(let[t,r]of[[-.5,.03],[-.44,.03],[-.47,.08],[.12,.03]])F(e,Fl,n+t,A-.39+r,-g,n+t,A-.39+r,g,.026,6)}function Wl(e,t,n){I(e,jl,t,A-.03,0,n-.16,.72,zl);for(let r=-g;r<g;r+=1.5)if(!(Math.abs(r)>Bl)&&(I(e,Il,t,A+.355,r+.75,n,.05,1.488),Math.abs(r)<u+12))for(let n of[-.12,.12])for(let i=0;i<6;i++)I(e,Ll,t+n,A+.382,r+.15+i*.24,.05,.004,.09);for(let r of[-1,1])I(e,Rl,t,A+.34,r*(g+Bl)/2,n,.05,g-Bl)}function Gl(e){let t=kr(`concrete_floor_worn_001`,0xa79f8e,.95,.6),n=A-.74;for(let t of[-1,1])Ul(e,t);if(c!==void 0){let r=Math.abs(c)-2*l;I(e,t,c/2,n,0,r+.1,.7,zl);let i=Math.abs(p(1)-p(-1))-2*(Vl+.22);i>.3&&Wl(e,c/2,i)}else for(let r of[-1,1]){let i=m.dims.parapetX;I(e,t,r*(l+i)/2,n,0,i-l+.1,.7,zl);let a=p(r)*r+Vl+.22;!m.underground&&i-a>.35&&Wl(e,r*(a+i)/2,i-a);let o=g-u;I(e,t,0,n,r*(u+o/2),2*l,.7,o)}}var Kl=L(7226155,.83,.31),ql=L(3155233,.75,.25),Jl=L(0xc8c5b8,.22,.86),Yl=L(6510409,.49,.53),Xl=L(2170653,.83,.05),Zl=L(7169887,.93,.02);L(0x9a958a,.9,.02);var Ql=L(7301730,.93,.02),$l=L(8223347,.9,.02),eu=P(0xd9d5c9,.55,.05),tu=L(9407878,.5,.5),nu=L(m.parapetColor??8815483,.72,.22),ru=P(0xb9bab4,.45,.4),iu=-g,au=m.terminal?.bufferZ??g,ou=au-iu,su=(au+iu)/2;function cu(e,t){I(e,Jl,t,A-.002,su,.063,.006,ou),I(e,Yl,t,A-.018,su,.069,.03,ou),I(e,Kl,t,A-.09,su,.018,.115,ou),I(e,Kl,t,A-.155,su,.14,.018,ou)}function lu(e,t){let n=p(t);for(let t of[-1,1])cu(e,n+t*(E/2+.034));for(let t=iu+.3;t<au;t+=.6)if(!(Math.abs(t)>u+60)){I(e,Ql,n,-1.33,t,2.5,.13,.24);for(let r of[-1,1]){let i=n+r*(E/2+.034);if(I(e,Ql,i,-1.27,t,.42,.05,.22),!(Math.abs(t)>u+25))for(let n of[-1,1])I(e,Kl,i+n*.1,-1.232,t,.08,.03,.09,0,0,-.29*n)}}}function uu(e,t){I(e,Zl,t,-1.37,su,.86,.2,ou);for(let n=iu;n<au;n+=1)if(!(Math.abs(n)>u+40)){I(e,$l,t,-1.265,n+.5,.8,.03,.975);for(let r of[-.22,.22])I(e,ql,t+r,-1.248,n+.5,.05,.006,.16)}}function du(e,t){for(let n of[-1,1]){let r=t+n*(E/2+.034);cu(e,r),I(e,Zl,r,-1.42,su,.6,.27,ou);for(let t=iu+.35;t<au;t+=.7)if(!(Math.abs(t)>u+25)){I(e,ql,r,-1.275,t,.34,.024,.19);for(let n of[-1,1])I(e,Kl,r+n*.1,-1.24,t,.09,.03,.1,0,0,-.29*n),F(e,ql,r+n*.13,-1.262,t,r+n*.13,-1.2,t,.02,6)}}}function fu(e,t,n){let r=t+n*(E/2+.72);I(e,Yl,r,-1,su,.075,.1,ou),I(e,eu,r+n*.03,-.875,su,.2,.05,ou),I(e,eu,r+n*.125,-.95,su,.025,.16,ou);for(let t=iu+1.5;t<au;t+=3)I(e,tu,r+n*.15,-1.21,t,.07,.5,.1),I(e,tu,r+n*.06,-1.09,t,.2,.05,.09),F(e,eu,r,-1.42,t,r,-1.05,t,.045,8);for(let[t,i]of[[.42,-1.3],[.5,-1.3],[.46,-1.22]])F(e,Xl,r+n*t,i,iu,r+n*t,i,au,.038,7)}function pu(e,t){let n=[[10.42,-1.7],[10.42,-.55],[10.5,-.2],[10.66,.12],[10.92,.42],[11.02,.5]],r=n.map(([e,n])=>[t*e,n]),i=t>0?r:[...r].reverse(),a=[...i].reverse(),o=m.terminal?.baseSouth??au,s=o-iu,c=(o+iu)/2;for(let n=iu;n<o-.01;n+=12){e.add(new V(qr(i,n,Math.min(o,n+12)),nu));let r=new V(qr(a,n,Math.min(o,n+12)),nu);r.position.x=t*.06,e.add(r)}I(e,ru,t*11.02,.52,c,.22,.05,s),I(e,ru,t*(S-.16),-.53,c,.18,.045,s);for(let r=iu;r<o-.01;r+=3)if(!(Math.abs(r)>u+45)){for(let i=1;i<n.length-1;i++){let[a,o]=n[i],[s,c]=n[i+1];F(e,ru,t*(a-.035),o,r,t*(s-.035),c,r,.035,5)}for(let n of[-.95,-1.12])F(e,Xl,t*10.34,n,r,t*10.34,n,r+3,.034,6);I(e,tu,t*10.36,-1.03,r,.1,.34,.06)}}function mu(e){let t=P(0xb3221c,.5,.1),n=P(0xd5d3cb,.6);for(let r of m.single?b:[-1,1]){let i=p(r),a=au-.6;for(let t of[-.72,.72])I(e,Yl,i+t,-.72,a,.14,1.15,.16),F(e,Yl,i+t,-.3,a,i+t,-1.2,a+.5,.06,8);for(let r=0;r<6;r++)I(e,r%2?n:t,i+(r-2.5)*.36,-.2,a-.1,.36,.34,.16)}}function hu(e){if(m.rolling===`medium`)return Gl(e);let t=kr(`concrete_floor_worn_001`,9275003,.95,.6);if(c!==void 0){I(e,t,c/2,-1.9,su,Math.abs(c)-2*l+.1,.7,ou);for(let t of[-1,1])m.ballast?lu(e,t):du(e,p(t)),fu(e,p(t),t);if(m.ballast){let t=kr(`ballast`,0xffffff,.95,1);t.color.setRGB(1.55,1.36,1.2),Or(e,t,c/2,su,Math.abs(c)-2*l,ou,1.9,-1.3),uu(e,c/2)}}else{for(let n of b){if(I(e,t,n*(l+S)/2,-1.9,su,S-l+.1,.7,ou),du(e,p(n)),fu(e,p(n),n),!m.underground&&!m.ownViaduct&&pu(e,n),m.single)continue;let r=n>0?m.splitNorth:m.splitSouth,i=n>0?au:g,a=(r?Math.abs(r.from):i)-u,o=n*(u+a/2);if(r)for(let a of[-1,1])I(e,t,a*(r.half+l)/2,-1.9,n*(Math.abs(r.from)+i)/2,l-r.half,.7,i-Math.abs(r.from));I(e,t,0,-1.9,o,2*l,.7,a),I(e,Zl,0,-1.4,o,2.2,.3,a);for(let t of[-1.45,1.45])F(e,Xl,t,-1.5,o-a/2,t,-1.5,o+a/2,.05,6)}for(let{side:n,platform:r}of le){let i=r+n*fe,a=-n*S,o=r+n*l;I(e,t,(a+o)/2,-1.9,su,Math.abs(o-a)+.1,.7,ou),du(e,i),fu(e,i,n)}m.terminal&&mu(e)}}var gu=L(8749431,.84,.05),_u=L(9013889,.65,.36),vu=L(2039839,.72,.29),yu=L(1383453,.17,.36),bu=[L(0xff2411,.2,.08,10),L(0xffac17,.2,.08,8),L(3142307,.2,.08,6)];function xu(e,t,n,r,i){let a=new it;e.add(a),a.position.set(t,0,n),a.rotation.y=r>0?0:Math.PI,I(a,gu,0,-1.3,0,.5,.5,.5),F(a,_u,0,-1.1,0,0,1.7,0,.07,12),N(a,vu,0,1.3,.16,.46,1.12,.28,.12);for(let e=0;e<3;e++){let t=.98+e*.32;F(a,e===i?bu[e]:yu,0,t,.3,0,t,.32,.095,20);for(let e=-3;e<=3;e++){let n=e*.368;I(a,vu,Math.sin(n)*.14,t+Math.cos(n)*.135,.4,.056,.012,.22,0,0,-n)}}}function Su(e){if(Ol(e),hu(e),!m.rolling)for(let[{side:t},n]of[[_r,2],[mr,0]]){let r=x(t)>0?-1:1;xu(e,p(t)-t*2.3,-r*(u+4),r,n)}}var Cu=Math.PI*.5,wu=Math.sign(Ja.x),Tu=40,Eu=e=>(e-4)*Ja.y/Math.abs(Ja.x)-ue,Du={h:[2,2],s:[3,5],m:[4,7],l:[5,8],a:[8,14]},Ou=m.map.footprints,ku=Ou.map(([e,t,n,r,i])=>{let a=i*Math.PI/180;return{x:e-Math.sin(a)*r/2,z:t-Math.cos(a)*r/2,r:Math.hypot(n,r)*.44}}),Au=m.city.openGround,ju=(e,t,n)=>!Au(e,t,n)&&!Qr(e,t,n+1.5)&&ku.every(r=>Math.hypot(e-r.x,t-r.z)>r.r+n);function Mu(e,t){let n=document.createElement(`canvas`);n.width=768,n.height=1024;let r=n.getContext(`2d`);r.fillStyle=Yr[t],r.fillRect(0,0,n.width,n.height);let i=t===6?12:6,a=n.width/i,o=t===4?22:t===6?2:12;for(let n=0;n<12;n++){let s=Math.floor(n*1024/12);for(let t=0;t<i;t++){let n=t*a,i=44+e()*78;r.fillStyle=e()<.06?`#ce9e62`:`rgb(${i},${i+12},${i+17})`,r.fillRect(n+o,s+8,a-2*o,59),r.fillStyle=`#121f239b`,r.fillRect(n+o,s+8,a-2*o,6),r.fillStyle=`#ccccbe`,r.fillRect(n+a/2-2,s+8,3,59)}r.fillStyle=`#0b0d1055`,r.fillRect(0,s,768,t===4?20:5),r.fillStyle=`#f0efdb`,r.fillRect(0,s-5,768,4)}return new Qe({map:Jr(r),roughness:.48,metalness:.24})}function Nu(){return pe(240,164,e=>{e.fillStyle=`#bcbaaf`,e.fillRect(0,0,240,164),e.fillStyle=`#464742`,e.beginPath(),e.arc(86,82,76,0,Math.PI*2),e.fill(),e.strokeStyle=`#adaea3`,e.lineWidth=2;for(let t=8;t<80;t+=6)e.beginPath(),e.arc(86,82,t,0,2*Math.PI),e.stroke();e.fillStyle=`#727573`,e.fillRect(174,0,2,164),e.fillStyle=`#467793`,e.fillRect(190,20,40,8),e.fillStyle=`#efe6cf`,e.fillRect(190,34,40,22)})}async function Pu(e){let t=me(8715),n=(e,n)=>e+(n-e)*t(),r=e=>Math.floor(t()*e),{facade:i,sign:a,projectingSign:o}=Xr(me(322)),s=L(6908262,.48,.6),c=L(0xd2cfc0,.7,.21),l=L(4670013,.82),u=L(0xb8b8b0,.35,.67),d=L(9212304,.73,.15),f=L(4280411,.3,.42),p=L(5592920,.47,.47),h=Yr.map(e=>L(e,.85,.04)),g=Nu(),_=new ct,v=[1,4,5,6].map(e=>Mu(t,e));function y(t,n,i,a,o){let s=new V(_,v[r(v.length)]);s.position.set(t,ue+a/2,n),s.scale.set(i,a,o),e.add(s),I(e,d,t+i*.1,ue+a+1.5,n,i*.4,3,o*.4)}function b(e,t,n,r){let i=Math.min(9,t*.92),o=i*.25;for(let t of[-.43,0,.43]){let r=t*i;I(e,s,r,n+o*.5+.42,-.6,.095,o+.92,.11),F(e,s,r,n+o+.68,-.6,r,n,-2.4,.048,4),F(e,p,r,n+o+.79,-.56,r,n+o+1.14,.12,.032,5),I(e,l,r,n+o+1.07,.16,.44,.1,.18,-.35)}I(e,s,0,n+o*.5+.78,-.46,i+.09,o+.09,.2),a(e,r,0,n+o*.5+.78,-.349,i,o)}function x(e,r,i,a,o){let c=(t()<.5?1:-1)*r*.24;if(t()<.72){let l=n(1.85,2.65);if(I(e,h[o],c,a+l/2,-.62*i,r*.32,l,3.25),I(e,d,c,a+l,-.62*i,r*.32+.22,.12,3.46),I(e,s,c,a+.93,-.62*i+1.67,.88,1.86,.09),t()<.44){let t=a+l,n=-.62*i,r=.2;for(let i of[.25,1.05,1.85])F(e,u,c,t+r,n,c,t+i,n,.93,12),r=i+.08,F(e,u,c,t+i,n,c,t+r,n,.97,12);F(e,u,c,t+r,n,c,t+2,n,.93,12)}}if(t()<.65){F(e,s,-c,a,-i*.53,-c,a+2.8,-i*.53,.04);for(let t of[a+1.9,a+2.5]){let n=-.53*i;F(e,s,-c-.81,t,n,-c+.59,t,n,.026,4);for(let r=0;r<6;r++)F(e,s,-c-.75+r*.24,t,n-.43,-c-.75+r*.24,t,n+.43,.014,4)}}for(let t=0;t<3;t++)I(e,d,-c,a+.44,-1.6-1.15*t,1.5,.9,.88),I(e,l,-c,a+.9,-1.6-1.15*t,1.32,.06,.71)}function S(e,i,a,o,s,l){let d=1.155;I(e,h[l],0,o+.05,d/2,i,.21,d),I(e,l===0||l===2?f:h[l],0,o+.68,1.105,i,.84,.115),I(e,u,0,o+1.24,1.1,i+.06,.06,.07);for(let d=0;d<=a;d++){let m=(d/a-.5)*i;if(I(e,p,m,o+.72,1.165,.06,1.09,.059),d===0||d===a?I(e,h[l],m,o+s/2,.54,.15,s,1.14):I(e,c,m,o+s*.4,.56,.04,s*.77,.95),!(d===a||t()>.26)){I(e,u,m+1.2,o+1.79,.74,1.82,.05,.05);for(let t=0;t<3;t++)I(e,[c,f,h[7]][r(3)],m+.67+.53*t,o+1.44,.77,.45,.74,.055,n(-.15,.15))}}}let C=[4160092,3829138,0xa04a3a,9080716].map(e=>L(e,.55,.25));function w(e,t,i,a){let o=C[r(C.length)],s=t*n(.55,.9),l=i*.55,u=-l/2-.6;I(e,c,0,a+1.2,u,s,2.4,l),I(e,f,0,a+1.45,u+l/2+.01,s*.8,1,.03),I(e,o,0,a+2.65,u,s+.7,.09,l+.9,.09);for(let t=-4;t<=4;t++)I(e,o,t*s/8.5,a+2.71,u,.07,.08,l+.9,.09)}let T=0;function E([l,f,p,m,_,v,y],C){let E=Se(new it,`building`);e.add(E),E.position.set(l,ue,f),E.rotation.y=_*Math.PI/180;let D=r(Yr.length),O=[1,3,6].includes(D),k=O?n(3.2,3.48):n(2.84,3.14),[A,ee]=Du[y],j=A+r(ee-A+1),te=v||(f<Tu&&l*wu>0?Math.min(j,Math.floor(Eu(Math.abs(l))/k)):j),ne=te*k,M=Math.max(2,Math.round(p/n(2.45,3.46))),re=Math.round(m/3.43),ie=!O&&t()<.72,ae=!ie&&t()<.8;if(i(E,D*8+7,0,ne/2,-m,p,ne,Math.PI),I(E,d,0,ne+.045,-.5*m,p+.45,.21,m+.38),C){if(I(E,h[D],0,ne+.33,.02,p+.1,.54,.17),I(E,s,0,ne+.59,.02,p+.17,.079,.22),!O&&t()<.5?w(E,p,m,ne):x(E,p,m,ne,D),F(E,s,-.48*p,.14,.11,-.48*p,ne+.37,.11,.078),F(E,u,.478*p,.14,.1,.478*p,ne+.4,.1,.05),O)for(let e=0;e<=M;e++){let t=p*(e/M-.5);I(E,D===6?u:h[D],t,ne/2,.094,.153,ne+.12,.32)}}else I(E,d,.21*p,ne+.98,-.61*m,.37*p,1.96,4);for(let e=0;e<te;e++){let n=k*e,a=n+k/2;for(let o=0;o<M;o++){let s=p*((o+.5)/M-.5),l=!O&&t()<.12?5:r(5);if(i(E,D*8+l,s,a,0,p/M,k),C&&!ie&&e>0&&!O&&t()<.55){let e=s+p/M*.2;I(E,c,e,n+.39,.21,.83,.58,.41),I(E,g,e,n+.39,.421,.78,.54,.02),F(E,c,e+.4,n+.36,.22,e+.62,n+1.55,.08,.047)}}for(let e of[-1,1])for(let t=0;t<re;t++){let n=O||t===0?r(5):t%2==0?6:7;i(E,D*8+n,e*p/2,a,-m*(t+.5)/re,m/re,k,e*Cu)}C&&(ie&&e>0?S(E,p,M,n,k,D):(I(E,D===4?h[4]:d,0,n+.17,.12,p+.2,.25,.31),I(E,u,0,n+k-.38,.11,p+.12,.08,.28)))}if(C&&ae){let e=T++%12;if(ne<14&&t()<.62)b(E,p,ne,e);else{let t=Math.min(p-.32,6),n=Math.min((3+e%2)*k,ne-1.04);I(E,s,0,n,.46,t+.1,t*.25+.1,.28),a(E,e,0,n,.612,t,t*.25)}let n=(t()<.5?1:-1)*(p*.5-.23),r=Math.min(ne-1.05,8.5+e%4*.41);for(let e of[-1.7,1.7])I(E,s,n,r+e,.23,.11,.1,.56);I(E,s,n,r,.82,.28,4.67,1.14);for(let t of[1,-1])o(E,e,n+t*.149,r,.82,1.08,4.52,t*Cu)}}for(let[e,t]of Ou.entries())e%8==0&&await gi(),t[6]!==`h`&&E(t,m.city.detailed(t[0],t[1]));for(let e of m.city.fillSides)for(let t=m.city.fillX0;t<m.city.fillX1;t+=23){await gi();let r=e*t;for(let i=m.city.fillZ0;i<m.city.fillZ1;i+=n(17,25)){let a=n(12,19),o=n(11,16);if(!ju(r+e*o/2,i,Math.hypot(a,o)/2))continue;if(t<110){E([r,i,a,o,e*-90,0,m.city.fillScale(i)],m.city.fillDetailed(r,i));continue}let s=e===wu&&i<Tu?n(16,Eu(t-12)):n(...m.city.fillHeight??[26,62]);y(r+e*o/2,i,o,s,a)}}for(let[e,t,r,i,a]of m.city.heroTowers(n))y(e,t,r,i,a);let D=await re();D.landmarks?.buildLandmarks(e),await gi(),D.hills?.buildHills(e,me(4471)),await gi(),Zr(e,me(2966))}var Fu=Math.PI*2;function Iu(e){let t=document.createElement(`canvas`);return t.width=t.height=e,t.getContext(`2d`)}function Lu(){let e=Iu(512),t=me(4432);e.fillStyle=`#534538`,e.fillRect(0,0,512,512);for(let n=0;n<440;n++){let n=t()*512,r=t()*Fu,i=1+22*t()**3,a=12+t()*145,o=t()*512,s=t()<.48?`#231d13`:`#9e9071`;e.globalAlpha=.14+t()*.39;for(let c=0;c<a;c+=2){let l=(o+c)%512,u=n+Math.sin(l*Fu/128+r)*4+7*Math.sin(l*Fu/512),d=i*Math.sin(c*Math.PI/a)*.5+t()*2;e.fillStyle=s,e.fillRect(u-d,l,2*d,3),e.fillStyle=`#271e13`,e.fillRect(u-d,l,1.1,2.2)}}for(let n=0;n<570;n++){let n=t()*512,r=t()*512;e.globalAlpha=t()*.43+.1,e.fillStyle=t()<.66?`#838554`:`#bbbd9b`;for(let i=0;i<16;i++)e.fillRect(n+t()*10,r+t()*13,1+t()*3,2)}let n=new lt(e.canvas);n.colorSpace=Ct,n.wrapS=n.wrapT=Ee,n.anisotropy=4;let r=new Qe({map:n,roughness:.91});return r.userData.organic=!0,r}function Ru(e,t,n){let r=[85,77,97,81][n];function i(n,i,a,o){let s=o*(.135+.24*t()),c=t()*.67-.33,l=22+21*t()+7*(1-i/768),u=r+t()*19-8;e.save(),e.translate(n,i),e.rotate(a),e.strokeStyle=`#524a21`,e.lineWidth=1.5,e.beginPath(),e.moveTo(0,0),e.lineTo(s*c,-.24*o),e.stroke(),e.translate(s*c,-.21*o);for(let n of[-1,1])e.fillStyle=`hsl(${u+n*3},${42+t()*23}%,${l+n*4}%)`,e.beginPath(),e.moveTo(-n*.65,0),e.bezierCurveTo(n*s,-.13*o,n*s+c*s,-.55*o,c*s,-o),e.quadraticCurveTo(s*c*.18-n,-.6*o,-n*.65,0),e.fill();e.restore()}function a(n,r,o,s,c){e.strokeStyle=c>1?`#443620`:`#66552b`,e.lineWidth=1.2+c*c*.64;let l=Math.sin(o)*s,u=-Math.cos(o)*s,d=(t()-.5)*.17;if(e.beginPath(),e.moveTo(n,r),e.quadraticCurveTo(n+.5*l+d*u,r+.5*u-d*l,n+l,r+u),e.stroke(),c===0){for(let e=0;e<7;e++){let a=.14+.134*e,s=2*(1-a)*a*d;i(n+l*a+s*u,r+u*a-s*l,o+(e%2?-1:1)*(.48+t()*.98),19+t()*23)}i(n+l,r+u,o,25+t()*23);return}let f=c===1?5:3;for(let e=0;e<f;e++){let i=(e+1.7)/(f+.7),p=e===f-1?t()*.47-.235:(e%2?-1:1)*(.46+t()*.68),m=2*(1-i)*i*d;a(n+l*i+m*u,r+u*i-m*l,o*.87+p,s*(.55+t()*.21),c-1)}}e.lineCap=`round`;for(let e of[-1,1,0])a(384,760,e*(.61+t()*.26)+(n-1.5)*.084,e===0?239:192,3)}function zu(){let e=Iu(1536),t=me(21621);for(let n=0;n<4;n++)e.save(),e.translate(n%2*768,(n>>1)*768),e.beginPath(),e.rect(5,5,758,758),e.clip(),Ru(e,t,n),e.restore();let n=new lt(e.canvas);n.colorSpace=Ct,n.anisotropy=4;let r=new Qe({map:n,vertexColors:!0,side:2,alphaTest:.31,roughness:.83});return r.userData={organic:!0,sway:!0,finish:`crown`},r}function Bu(e,t,n,r=3){e.setAttribute(t,new Fe(n,r))}function Vu(e,t){let n=new Tt,r=[],i=[],a=[],o=[],s=t?2:1;for(let n=0;n<=s;n++)for(let c=0;c<=s;c++){let l=c/s,u=n/s,d=l-.5;r.push(d,u,t?d*d*.44-u*u*.21:0),i.push((l+e%2)/2,(u+1-(e>>1))/2);let f=.37+.63*u;a.push(f,f,f);let p=n*(s+1)+c;c&&n&&o.push(p-s-2,p-s-1,p,p-s-2,p,p-1)}return Bu(n,`position`,r),Bu(n,`uv`,i,2),Bu(n,`color`,a),n.setIndex(o),n.computeVertexNormals(),n}function Hu(e,t,n,r){let i=new Tt,a=[],o=[],s=[],c=0,l=new B,u=new B,d=new B,f=new B(1,0,0);Math.abs(e[1].clone().sub(e[0]).normalize().x)>.85&&f.set(0,0,1);for(let i=0;i<e.length;i++){let p=i/(e.length-1),m=n+(t-n)*(1-p)**1.3;i>0&&(c+=e[i].distanceTo(e[i-1])),l.subVectors(e[Math.min(i+1,e.length-1)],e[Math.max(i-1,0)]).normalize(),d.crossVectors(l,f).normalize(),f.crossVectors(d,l).normalize();for(let n=0;n<=r;n++){let l=Fu*n/r,h=m*(1+.105*Math.cos(5*l+p*1.86)+.087*Math.sin(3*l+p));if(u.copy(e[i]).addScaledVector(f,h*Math.cos(l)).addScaledVector(d,h*Math.sin(l)),a.push(u.x,u.y,u.z),o.push(n/r,c/(t*4+.75)),n&&i){let e=i*(r+1)+n;s.push(e-r-2,e-r-1,e,e-r-2,e,e-1)}}}return Bu(i,`position`,a),Bu(i,`uv`,o,2),i.setIndex(s),i.computeVertexNormals(),i}function Uu(e){let t=me(62631),n=Lu(),r=zu(),i=Array.from({length:8},(e,t)=>Vu(t%4,t>=4)),a=new B(0,1,0),o=new B,s=new B,c=(e,n)=>e+t()*(n-e);function d(t,r,i,a){e.add(new V(Hu(t,r,i,a),n))}function f(e){let t=l+.1;if(Math.abs(e.position.x)>t+1.6*e.scale.y||Math.abs(e.position.z)>u)return!1;e.updateMatrix();let n=e.geometry.attributes.position;for(let r=0;r<n.count;r++)if(s.fromBufferAttribute(n,r).applyMatrix4(e.matrix),Math.abs(s.x)<t&&s.y<4.6)return!0;return!1}function p(n,s,l,u,d=0){let p=t()*Fu;for(let m=0;m<u;m++){let u=p+m*2.4,h=c(.14,1.65)+d,g=c(.69,1.2)*s,_=i[(l?4:0)+Math.floor(t()*4)],v=new V(_,r);o.set(Math.sin(h)*Math.cos(u),Math.cos(h),Math.sin(h)*Math.sin(u)),v.quaternion.setFromUnitVectors(a,o),v.rotateY(c(-1.6,1.6)),v.position.copy(n),v.scale.set(g*c(.73,1.31),g,g),f(v)||e.add(v)}}function m(e,n){for(let r=0;r<9;r++){let i=r*Fu/9+t()*.24,o=[e.clone().addScaledVector(a,.82*n)];for(let r=1;r<=4;r++){let a=r*.51*n,s=i+t()*.29;o.push(new B(e.x+a*Math.cos(s),e.y+(.76/r-r*.069)*n,e.z+a*Math.sin(s)))}d(o,.185*n,.01,7)}}function h(e,n,r){let i=e.map(e=>new B(...e));d(i,n,.025,8),p(i[i.length-1],r,!0,7);for(let e=0;e<8;e++){let a=e*2.4+t()*.48,o=i[1+e%(i.length-1)],s=c(.35,.96)*r,l=o.clone().add(new B(.51*s*Math.sin(a),s*c(-.19,.25),.51*s*Math.cos(a))),u=o.clone().add(new B(s*Math.sin(a),s*c(.19,.78),s*Math.cos(a)));d([o,l,u],n*.285,.008,5),t()<.94&&p(u,r*c(.53,.9),!0,4)}}function g(e,t,n,r){let i=(i,a,o)=>[e+i*n,-1.52+a*n,t+o*n*r],o=[i(0,-.12,0),i(.05,.19,.05),i(.16,.78,.06),i(-.03,1.49,-.16),i(-.49,2.6,-.81),i(-.61,3.44,-1.24),i(-.43,4.22,-1.53),i(-.27,4.94,-1.57),i(-.34,5.52,-1.14),i(-.78,6.44,-.81),i(-.66,7.44,-.67),i(-.16,8.21,-.93),i(-.47,9.03,-.55)],s=o.map(e=>new B(...e));d(s,.485*n,.07,15),m(s[0],n),h([o[5],i(-1.32,4.15,-1.1),i(-2.02,4.55,-.71),i(-2.28,4.73,-.15),i(-2.39,5.21,.32)],.206*n,1.15*n),h([o[6],i(.19,4.52,-2.27),i(.64,4.75,-3.37),i(.75,5.53,-4.24)],.17*n,1.7*n),h([o[7],i(.46,5.2,-1.93),i(1.29,5.09,-2.66),i(2.29,5.81,-3.27)],.149*n,1.42*n),h([o[7],i(-1.14,5.45,-2.36),i(-1.88,5.61,-3.47),i(-2.42,6.45,-3.82)],.163*n,1.68*n),h([o[8],i(-1.05,5.73,-.04),i(-1.84,5.32,.72),i(-2.06,5.52,1.63)],.143*n,1.35*n);for(let e=0;e<6;e++){let t=2.4*e,r=s[8+e%4],i=new B(Math.cos(t)*n,c(.18,.54)*n,Math.sin(t)*n),o=r.clone().addScaledVector(i,1.39),l=r.clone().addScaledVector(i,2.69).addScaledVector(a,n);h([r.toArray(),o.toArray(),l.toArray()],.14*n,1.85*n)}p(s[12],1.91*n,!0,11);for(let e=1;e<5;e++)p(s[e],.56*n,!0,5)}function _(e,n,r,i,a=!1){let o=[],s=c(-.133,.133),l=t()*Fu,u=i*c(.017,.041);for(let t=0;t<=6;t++){let a=t/6;o.push(new B(e+i*a*(s+.053*Math.sin(l+t*1.45)),n+i*a*.86,r+a*i*.079*Math.cos(l+t)))}d(o,u,u*.115,a?5:8);let f=a?7:13,m=c(.18,.33)*i;for(let e=0;e<f;e++){let t=e/f,n=o[2+Math.floor(t*4)],r=l+e*2.4,s=m*c(.71,1.21)*(1-t*.56),h=n.clone().add(new B(s*Math.cos(r),i*c(.115,.235),s*Math.sin(r))),g=n.clone().lerp(h,.55);g.y-=.065*i,d([n,g,h],u*(.51-t*.23),u*.053,a?4:5),p(h,i*c(.19,.29),!1,a?5:7),!a&&e%2==0&&p(g,i*.19,!1,4)}p(o[6],i*.257,!1,7)}function v(e){d(e,.051,.018,5)}return{tree:_,trackTree:g,cluster:p,vine:v}}var Wu=L(7433054,.91,.06),Gu=L(4928550,.76,.52),Ku=L(2697249,.93,.03);function qu(e,t,n){let r=e.scale.x,i=e.scale.y,a=new it;a.position.copy(e.position),a.quaternion.copy(e.quaternion),e.parent.add(a),e.visible=!1,I(a,Ku,0,0,-1.61,r,i,.17),I(a,Wu,0,-i/2+.11,-.78,r,.22,1.72);for(let e of[-1,1])I(a,Ku,e*(r*.5-.09),0,-.88,.16,i,1.48),(!n||t()<.58)&&I(a,Wu,e*(r*.5-.09),0,-.09,.18,i,.26);let o=n?.12:.38,s=[],c=[];for(let e=0;e<=10;e++){let n=(e/10-.5)*r,a=i*(-.42+t()*o+.064*Math.abs(e-5));s.push(n,-.49*i,0,n,a,-.08*t()),e&&c.push(e*2-2,e*2,e*2+1,e*2-2,e*2+1,e*2-1)}let l=new Tt;l.setAttribute(`position`,new Fe(s,3)),l.setIndex(c),l.computeVertexNormals(),a.add(new V(l,Wu)),n||(I(a,Gu,0,i*.31,-.05,r,.094,.11),I(a,Gu,t()-.5,.12,-.06,.08,i*.68,.08,-.19,0,t()*.27));for(let e=0;e<3;e++){let e=(t()-.5)*r;F(a,Gu,e,-.38*i,-.072,e+t()*.37,-.51+t()*1.16,.33*t(),.019,4)}}function Ju(e,t,n,r,i,a,o,s){let c=t*.5,l=(c-a)*i,u=new ut().moveTo(-c*i,0).lineTo(l,0);for(let t=1;t<=12;t++){let n=t/12,c=l+i*(a*n+(s()-.5)*.51),d=o*(.53*Math.sqrt(n)+.47*n)+s()*.37;u.lineTo(c,d),t%2==1&&F(e,Gu,c,r,-d-.42,c+.04,r+s()*.5-.3,-d+.54,.022,4)}u.lineTo(c*i,o+.41).lineTo(c*i,n).lineTo(-c*i,n).closePath();let d=new V(new Mt(u,{depth:.24,bevelEnabled:!1}),Wu);d.rotation.x=-Math.PI/2,d.position.y=r-.13,e.add(d),I(e,Wu,l,r-1.38,-.066,.22,2.79,.28),I(e,Wu,c*i,r-1.35,-o,.29,2.84,.33);for(let t=0;t<4;t++){let t=l+s()*.15;F(e,Gu,t,r-.05,-.04,t+s()*.28,r+.32+s()*.75,-.16,.02,4)}}function Yu(e,t,n){let r=e.children[0];if(!(r instanceof V)||!r.material.metalnessMap||Math.abs(r.rotation.y-Math.PI)>.01)return;let i=r.scale.x,a=r.scale.y,o=-r.position.z,s=Math.abs(e.position.x)<48,c=[...e.children].filter(e=>e instanceof V),l=c.find(e=>e.material===r.material&&Math.abs(e.position.z)<.001&&e!==r);if(!l||o<7)return;let u=l.scale.y,d=n()<.5?-1:1,f=l.scale.x*(i>9&&n()<.4?2:1),p=o/Math.round(o/3.43),m=n()<.46,h=e.position.z,g=e.position.x>0&&h>-55&&h<-9,_=n()<.76;for(let e of c){let{x:t,y:o,z:c}=e.position;if(e===r)continue;let l=d*t>i/2-f-.04&&c>-p-.02;if(e.material===r.material)m&&l&&o>a-u?qu(e,n,!0):s&&o>4&&Math.abs(t)<=i/2&&n()<.13&&qu(e,n,!1);else if(m&&(o>=a||o>a-u&&l))e.visible=!1;else if(_&&e.material instanceof Qe&&e.material.polygonOffset&&e.material.map&&e.geometry.type===`PlaneGeometry`&&(e.visible=!1),m&&o+e.scale.y/2>=a&&l&&e.scale.y>u+.2){let t=Math.min(u,e.scale.y-.13);e.scale.y-=t,e.position.y-=t*.5}}m&&Ju(e,i,o,a,d,f,p,n);let v=a+e.position.y,y=(t,n,r)=>new B(t,n,r).applyQuaternion(e.quaternion).add(e.position);if(n()<(s?.73:.42)){let e=y(-d*i*.27,a+.07,-o*.39),r=g?1.1+n()*1.2:2.2+n()*4.35;t.tree(e.x,e.y,e.z,r,!0)}if(!s)return;let b=new B(0,0,1).applyQuaternion(e.quaternion);for(let e=0;e<8;e++){let r=(n()-.5)*(i-.36),o=m&&d*r>i/2-f?a-u+.15:a+.34,s=.72+n()*1.29,c=y(r,o,-.17);if(t.cluster(c,s,!1,6),e%2==0)continue;let l=Math.floor(3+6*n()),p=y(r,o,.35),h=[c,p.clone()];for(let e=0;e<l;e++)p.x+=b.x*.071,p.z+=b.z*.071,p.y=Math.min(v+.33,p.y)-.52,p.z+=n()*.37-.185,h.push(p.clone()),t.cluster(p,s*(1-.69*e/l),!1,4,1.72);t.vine(h)}}function Xu(e,t){for(let n of[1,-1]){let r=S+.54,i=c===void 0?14.5:l+8+(n>0==c>0?Math.abs(c):0);if(c===void 0)for(let i=-92;i<92;i+=1.6+t()*4.6){let a=new B(n*r,.5,i),o=.34+t()*.5;for(let n=0;n<3;n++)e.cluster(a,o,!0,5),a.z+=.3+t()*.45;if(t()<.5){let r=[a.clone()];for(let i=0;i<4;i++)a.x+=n*.05,a.y-=.42,a.z+=t()*.3-.15,r.push(a.clone()),e.cluster(a,o*(1-.16*i),!1,4,1.72);e.vine(r)}}for(let r=-150;r<150;r+=(n>0?9:15)+t()*9){let a=n*(i+t()*9);e.tree(a,ue,r,12.5+t()*(Math.abs(r)>60?7:4),Math.abs(r)>60)}}}function Zu(e){let t=new it,n=Uu(t),r=me(991877);n.trackTree(bo(1,9.05),-2.6,1,1),n.trackTree(bo(1,9.2),-31.5,1.12,-1);for(let t of xe(e,`building`))Yu(t,n,r);for(let t of xe(e,`cladding`))r()<.3&&(t.visible=!1);for(let t of xe(e,`frond`))r()<.66?t.visible=!1:t.rotation.z-=.25+r()*.7;Xu(n,r);let i=A-.37,{terminal:a}=m,o=a&&a.baseSouth===a.bufferZ?a.bufferZ-3:1/0;for(let[e,t,r]of[[8.9,-58,8.4],[8.8,35.4,7.8],[9,64,8.6],[-8.9,15.5,7.4],[-8.7,44.5,7.9],[-9,72,8.8],[2.6,-98,12],[-3.3,-103,9.4],[.4,-118,15.5],[6.4,-112,11],[-7.2,-124,13],[3.9,99,10.4],[-4.6,105,11.8],[.1,116,14.5],[7.6,110,11.4],[-7,127,13]])t>o||m.splitNorth&&t>m.splitNorth.from&&Math.abs(e)<m.splitNorth.half||n.tree(Math.abs(e)>8&&Math.abs(t)<80?bo(e>0?1:-1,Math.abs(e)):e,i,t,r);e.add(t)}var Qu;function $u(e){Qu=e}function ed(){if(!Qu)throw Error(`屋頂衰敗模組尚未載入`);return Qu}var td=L(2039838,.89,.09),nd=L(8601893,.87,.24),rd=L(6705989,.69,.49);function id(e,t,n,...r){let i=new _t(r.map(e=>new B(...e)));e.add(new V(new Ae(i,r.length*3,n,5),t))}function ad(e,t,n,r,i=.016){if(!(e.geometry instanceof wt))return;let{width:a,height:o}=e.geometry.parameters,s=Math.max(8,Math.round(33*a)),c=[],l=[],u=[],d=r()*6;for(let e=0;e<=s;e++){let f=e/s,p=(f-.5)*a,m=He.lerp(t,n,f),h=(.43*Math.sin(d+f*11)+r()-.52)*Math.min(.14,m*.65),g=Math.min(1,Math.max(.006,m+h));for(let t=0;t<3;t++){let n=g*t*.5,a=i*(.22+.35*Math.cos(f*17+d)+r()*.44);if(c.push(p,(.5-n)*o,Math.max(0,a)*(t*.5)**3),l.push(f,1-n),!e||!t)continue;let s=e*3+t;u.push(s-4,s-3,s-1,s-3,s,s-1)}}let f=new Tt;f.setAttribute(`position`,new Fe(c,3)),f.setAttribute(`uv`,new Fe(l,2)),f.setIndex(u),f.computeVertexNormals(),e.geometry=f}var od=L(2435625,.57,.22),sd=L(1448215,.78,.04),cd=L(0xc6b9a1,.58,.19),ld=L(7374980,.27,.46);function ud(e,t,n,r){let i=(t-.05)/8,a=(n-.05)/2;for(let t of[-1,1]){let n=be(e,0,0,t*.069,t>0?0:Math.PI);for(let e=0;e<8;e++)for(let t=0;t<2;t++){let o=(e-3.5)*i,s=(t-.5)*a;if(r()<.2){for(let e of[-1,1])I(n,rd,o+e*i*.42,s,.004,.012,a*.85,.009);id(n,td,.006,[o-i*.3,s+a*.4,.01],[o-.08,s-a*.5,.062],[o+.068,s-a*.7,.105],[o+i*.33,s+.03,.009])}else{I(n,r()<.31?sd:od,o,s,.006,i-.008,a-.008,.012);for(let e=-3;e<=3;e++)I(n,td,o,s+e*a*.13,.013,i-.02,.003,.003)}}}}function dd(e,t,n){if(!(t.geometry instanceof wt))return;let{width:r,height:i}=t.geometry.parameters,a=r/2,o=i/2,s=new it;s.position.copy(t.position),s.quaternion.copy(t.quaternion),e.add(s);let c=n()<.5?1:-1,l=c*(a-r*.08),u=-o+i*.18;for(let[e,t]of[[c*a,u-.046],[l-c*r*.12,-o],[l-r*.3*c,u+i*.5]]){let r=l,i=u;for(let a=1;a<=7;a++){let o=l+(e-l)*a/7+(n()-.5)*.017,d=u+(t-u)*a/7+(n()-.5)*.017;F(s,td,r,i,.003,o,d,.003,.003,4),a%3==0&&F(s,rd,o,d,.003,o-.053*c,d+.011,.003,.002,4),r=o,i=d}}for(let e=0;e<12;e++)I(s,e%4?rd:cd,l+(n()-.5)*.085,u+(n()-.5)*.048,.003,.008+.03*n(),.009,.008,0,0,n()*2);n()<.35&&ad(t,1,.34+n()*.34,n,.004)}function fd(e,t){let{w:n,h:r,ruin:i}=e.userData,a=e.children.slice(),o=a.filter(e=>e.geometry instanceof Ot),s=be(e,0,0,0);for(let e of a)o.includes(e)||s.add(e);if(i===`board`)ud(s,n,r,t);else for(let e of s.children.slice())e instanceof V&&dd(s,e,t);if(t()<.34){s.rotation.y=(t()-.5)*.05;return}let c=t()<.5?-1:1,l=n*.36,u=0;for(let e of o)e.position.x*c>0&&(u=Math.max(u,e.position.y+e.scale.y/2),e.visible=!1);s.rotation.set((t()-.5)*.09,(t()-.5)*.16,-c*(.07+t()*.2),`YXZ`);let d=new B(-c*l,r/2,0);s.position.copy(d).sub(d.clone().applyQuaternion(s.quaternion)),s.updateMatrix();let f=new B(c*l,r/2+.01,0).applyMatrix4(s.matrix),p=u-.16-t()*.2;F(e,nd,c*l,u,0,c*l+.03,p,.02,.018),id(e,td,.009,[c*l-.03,u,0],[c*l-.02,p-.02,.07],[f.x+.02,f.y+.26,f.z*.9],f.toArray()),id(e,nd,.006,[c*l,p,.03],[c*(l-.1),p-.2,.09],[f.x-.13,f.y+.16,f.z+.02],[f.x-.04,f.y-.06,f.z+.05]),I(s,nd,c*l,r/2+.012,0,.18,.03,.12,0,0,.06)}function pd(e,t){for(let n of e.children){if(!(n instanceof it))continue;let r=n.children.find(e=>e instanceof V&&e.geometry instanceof wt);r&&(t()<.24?(n.visible=!1,id(e,td,.007,[.02,.2,n.position.z],[.09,-.02,n.position.z*1.2],[.05,-.24,n.position.z],[.13,-.42,n.position.z*1.1])):(r.material=sd,dd(n,r,t),n.rotation.z=(t()-.5)*.24))}}function md(e,t){for(let n of e.children)if(n instanceof it)for(let e of n.children.slice()){if(!(e instanceof V)||!(e.geometry instanceof wt))continue;let{x:r}=e.position,{height:i}=e.geometry.parameters;t()<.3?e.visible=!1:ad(e,.03+t()*.4,.04+t()*.42,t,.05);for(let e=0;e<8;e++)I(n,e%2?nd:rd,r+(t()-.5)*.7,(t()-.5)*i,.002,.01+t()*.05,.02+t()*.1,.003,0,0,t()*.2)}for(let n=0;n<14;n++)I(e,ld,(t()-.5)*1.8,.004,(t()<.5?-1:1)*(.1+t()*.4),.02+t()*.07,.004,.015+t()*.05,0,t()*3);e.rotation.z=(t()-.5)*.024}function hd(e){let t=me(5109);for(let n of[`sign`,`board`])for(let r of xe(e,n))fd(r,t);for(let n of xe(e,`monitor`))pd(n,t);for(let n of xe(e,`notice`))md(n,t);for(let n of xe(e,`bench`)){let[,e]=n.children;e.position.z-=.04+t()*.12,e.rotation.set((t()-.5)*.06,(t()-.5)*.12,(t()-.5)*.07)}for(let n of xe(e,`plate`)){let e=t();e<.22?n.visible=!1:e<.6&&ad(n,t()*.5,t()*.5,t,.02)}for(let n of xe(e,`floorPrint`))t()<.45&&(n.visible=!1);for(let n of xe(e,`fascia`))ed().eaveOpen(Math.sign(n.position.x),n.position.z,1.4)?n.visible=!1:t()<.4&&ad(n,t()*.55,t()*.55,t,.02)}var gd=L(3483680,.84,.21),_d=L(8931622,.84,.21),{sin:vd,cos:yd}=Math,bd=new Map([[-1,[1,4,5,9,12,13,17,18,22]],[1,[0,3,6,7,10,11,14,15,19,23]]]);function xd(e,t,n){return bd.get(e).includes(t)?`gone`:n<.24?`toppled`:`standing`}function Sd(e,t,n){let r=be(e,n,.03,-.08);for(let e of t)e.position.sub(r.position),r.add(e);return r}function Cd(e,t,n,r){if(!(t.geometry instanceof wt)||!t.material.transparent)return;let{width:i,height:a}=t.geometry.parameters;if(n()<.14)return;t.visible=!1;let{x:o,y:s,z:c}=t.position;us(e,n,o,s,c,i,a,r)}function wd(e){let t=me(49166);for(let t of[-1,1])for(let{leaves:n}of El(t))e.add(n);let n=new Map;for(let r of xe(e,`gate`)){let{side:e,index:i}=r.userData,a=xd(e,i,t()),o=a===`toppled`?1.5+t()*.55:(t()-.42)*.1;n.set(e+`/`+i,{fate:a,fall:o}),r.userData.standing=a===`standing`;let s=r.children.slice();if(a===`gone`){for(let e of s)e.visible=!1;for(let e of[-1,1]){I(r,_d,e*(dl/2+.15),.016,0,.3,.03,.34);for(let n=0;n<5;n++){let i=e*(dl/2+.05+n*.05);F(r,_d,i,.02,-.08+n*.04,i+(t()-.5)*.08,.05+t()*.2,-.08+n*.04+(t()-.5)*.09,.008,5)}}continue}let c=dl/2+.32,l=[[],[],[]];for(let e of s){let{x:t}=e.position;Math.abs(t)<.1||l[t<-c?0:t>c?2:1].push(e)}for(let[e,n]of l.entries()){if(!n.length)continue;let i=Sd(r,n,n.reduce((e,t)=>e+t.position.x,0)/n.length);i.rotation.x=-(a===`toppled`?o+(t()-.5)*.16:e===1?o:o+t()**3*.4);for(let e of n)Cd(i,e,t,.1+t()*.5)}}for(let r of xe(e,`gateLeaf`)){let{side:i,index:a,dir:o}=r.userData,{fate:s,fall:c}=n.get(i+`/`+a),l=t()<(s===`toppled`?.6:.36);if(s===`gone`||l){if(r.visible=!1,s===`standing`){let n=o*(dl/2-.02),i=be(e,r.position.x,0,r.position.z,r.rotation.y);F(i,gd,n,.62,-.04,n-o*.09,.31,.04,.011,5),F(i,gd,n-o*.09,.31,.04,n-o*(.2+t()*.3),.02,.12,.011,5)}continue}let u=r.children.slice(),d=Sd(r,u,o*dl/4),f=t();s===`toppled`?d.rotation.x=-c:f<.4?d.position.x+=o*(.12+t()*.7):f<.72&&(d.rotation.set(-t()*.34,o*t()*.12,o*(.03+t()*.1)),d.position.y+=.02);for(let e of u)Cd(d,e,t,.12+t()*.5);f>.86&&F(d,gd,o*.3,.9*yd(c),.05,o*.12,.2,.09+.1*vd(f),.01,5)}for(let n of xe(e,`glass`)){if(t()<.12)continue;n.visible=!1;let{x:e,y:r,z:i}=n.position,a=n.scale.x<.1;us(be(n.parent,e,r,i,a?Math.PI/2:0),t,0,0,0,a?n.scale.z:n.scale.x,n.scale.y,.1+t()*.5)}}function Td(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`),n=me(2618),r=(e,n,r,i,a,o)=>{t.lineWidth=a,t.strokeStyle=o,t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(.62*e+.38*r,.38*n+.62*i,r,i),t.stroke()};function i(e){t.fillStyle=`#ebedc8`,t.beginPath(),t.moveTo(256,457);for(let n of[-1,1])t.moveTo(256,457),e?(t.bezierCurveTo(256+n*57,493,256+n*137,439,256+n*232,430),t.quadraticCurveTo(256+n*205,356,256+n*155,289),t.quadraticCurveTo(256+n*150,254,256+n*221,241),t.quadraticCurveTo(256+n*150,193,256+n*95,191),t.quadraticCurveTo(256+n*53,180,256,9)):t.bezierCurveTo(256+n*295,392,256+n*241,176,256,9),t.closePath();t.fill(),t.save(),t.clip();for(let n of[1,-1]){let i=t.createLinearGradient(256,0,256+n*226,0);i.addColorStop(0,`#232d2188`),i.addColorStop(.31,n===1?`#66755561`:`#52603c27`),i.addColorStop(1,`#78835112`),t.fillStyle=i,t.fillRect(256,0,n*247,512);for(let e=0;e<19;e++){let t=454-e*22,i=256+n*(50+Math.sin(e*.19)*192);r(256,t,i,t-114,1.77,`#f6edbb6e`);for(let e=1;e<7;e++){let a=256+(i-256)*e/7;r(a,t-114*e/7,a+n*41,t-114*e/7-14,.88,`#f4e9a957`)}}if(e)for(let[e,t]of[[219,429],[218,239],[145,282]])r(256,453,256+n*e,t,5,`#fafadfbb`)}for(let e=0;e<22e3;e++)t.fillStyle=n()<.56?`#1d311025`:`#fdfcb930`,t.fillRect(n()*512,n()*512,1+n()**5*8,2+n()**5*6);t.restore(),r(256,510,256,20,5,`#fffecc`),r(259,450,259,21,2,`#4a582964`)}i(!0),t.save(),t.translate(512,0),i(!1),t.restore(),t.save(),t.translate(0,512);for(let e=0;e<27;e++){let i=443-e*15.6,a=(.46+.54*Math.sin((e+1)/28*Math.PI))*(1-e/33)*234;for(let o of[-1,1]){t.save(),t.translate(256,i+n()*6),t.scale(o,1),t.rotate(-.32-e*.02);let s=a*(.84+n()*.22);for(let e=0;e<19;e++){let t=s*e/20,i=(1-e/23)*(.7+n()*.5);r(t,0,t+s*.09,-13*i,7*i,`#c9d5a3`),r(t,0,t+s*.09,12*i,6*i,`#acb483`)}r(0,0,s,0,2,`#e6e8ae`),t.restore()}}r(256,510,256,8,5,`#b4ab6d`),t.restore(),t.translate(512,512);for(let e=0;e<66;e++){let e=130+n()*252,r=17+n()**1.23*300,i=(e-256)*.64+n()*154-77,a=2+n()*6,o=t.createLinearGradient(0,r,0,510);o.addColorStop(0,n()<.22?`#fffac0`:`#e8f2cf`),o.addColorStop(.51,`#bec691`),o.addColorStop(1,`#393924`),t.fillStyle=o,t.beginPath(),t.moveTo(e,510),t.quadraticCurveTo(e+i*.18,r+44,e+i,r),t.quadraticCurveTo(e+i*.18+a,r+48,e+a,510),t.fill()}let a=new lt(e);a.colorSpace=Ct,a.anisotropy=4;let o=new Qe({map:a,roughness:.8,vertexColors:!0,alphaTest:.34,side:2});return o.userData={organic:!0,sway:!0,finish:`groundcover`},o}var Ed=e=>Math.abs(e)<u-1;function Dd(e,t,n=0){let r=m.lightwell;return Math.abs(e)<_+.4+n&&(d.some(({top:e,direction:r})=>{let i=(t-e)*r;return i>-.3-n&&i<v+.4+n})||!!(r&&t>r[0]-.4-n&&t<r[1]+.4+n))}function Od(e){let t=me(2416),n=(e,n)=>e+t()*(n-e),r=[5657418,8747885,5789513,9602677].map(e=>L(e,.96,.01)),i=L(6110502,.94,.43),a=Array.from({length:9},()=>{let e=new We(1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=.84+.27*Math.sin((n+r*29+i*53)*12);t.setXYZ(e,n*a,r*a,i*a)}return e.computeVertexNormals(),e}),o=c===void 0?5:de-.6;for(let s=0;s<400;s++){let s=n(-de,de),c=n(1-u,u-1);if(Dd(s,c,.3))continue;let l=Math.abs(s)>o||Math.abs(Math.abs(s)-ee)<.5,d=l?n(.12,.34):n(.034,.12);for(let i=0;i<11;i++){let o=d*n(.12,1)*(1-i/16),l=t()*6.283,u=i*.055,f=new V(a[Math.floor(t()*a.length)],r[Math.floor(t()*4)]);f.rotation.set(n(-.41,.41),l,n(-.6,.6)),f.position.set(s+Math.cos(l)*u,.003+o*.17,c+Math.sin(l)*u),f.scale.set(o,o*n(.28,.73),o*n(.46,1.54)),e.add(f)}if(l&&t()<.46){let t=n(.48,1.57),r=n(-.7,.7);for(let a=0;a<4;a++)I(e,i,s+a*.058,.053+a*.005,c,.061,.017,t,n(-.056,.086),r,a%2?.43:-.43)}}let{under:s,over:l}=ed().debris,d=L(...s),f=L(...l);for(let r of ed().roofHoles)for(let a=0;a<7;a++){let a=(t()<.5?-1:1)*(t()<.6?n(o-.05,o+.7):n(.2,1.7)),s=r.z+n(-1,1)*r.rz;if(!Ed(s)||Dd(a,s,.6))continue;let c=n(.35,1.05),l=n(.3,.85),u=n(-.22,.22),p=n(-1.5,1.5),m=.1+Math.abs(Math.sin(u))*l*.4;I(e,d,a,m,s,c,.13,l,u,p),I(e,f,a,m+.085,s,c*.97,.045,l*.97,u,p);for(let t=0;t<3;t++){let r=n(.2,.5)*(t%2?-1:1);F(e,i,a+Math.cos(p)*r,m,s-Math.sin(p)*r,a+Math.cos(p)*r*1.9,m+n(.03,.28),s-Math.sin(p)*r*1.9,.009,5)}}}var kd=B,Ad=2*Math.PI,{sin:jd,cos:Md}=Math;function Nd(e,t){let n=[],r=[],i=[],a=[],o=[9022763,3895325,8826406,0xa6c639,5541396,6528298,2650419,0xc4c946,5017379].map(e=>new dt(e)),s=new kd,c=new kd,l=new dt;function u(e,u,d,f,p,m,h,g,_=0,v=!1){let y=n.length/3;c.set(Md(d)*Md(m),jd(m),jd(d)*Md(m)),s.set(-jd(d),0,Md(d)).applyAxisAngle(c,_),v?l.setHex(0xe8c784):l.copy(o[Math.floor(g*o.length)%o.length]),l.multiplyScalar(.59+t()*.72);let b=u===3?1:2;for(let t=0;t<=b;t++){let o=t/b,d=f*h*o*o;for(let t of[-1,1]){let a=t*p*.5;n.push(e.x+c.x*f*o+s.x*a,e.y+c.y*f*o+s.y*a-d,e.z+c.z*f*o+s.z*a);let m=.69+o*.45;r.push(l.r*m,l.g*m,l.b*m),i.push((u%2+.5+.49*t)*.5,1-(Math.floor(u/2)+.994-o*.988)*.5)}if(t){let e=y+(t-1)*2;a.push(e,e+1,e+2,e+1,e+3,e+2)}}}return{blade:u,finish(){let t=new Tt;t.setIndex(a),t.setAttribute(`position`,new Fe(n,3)),t.setAttribute(`color`,new Fe(r,3)),t.setAttribute(`uv`,new Fe(i,2)),t.computeVertexNormals(),e.add(new V(t,Td()))}}}async function Pd(e){let t=me(832177),n=(e,n)=>e+(n-e)*t(),{blade:r,finish:i}=Nd(e,t),a=new Qe({color:4800805,roughness:.95});a.userData.organic=!0;let s=(e,t,i,a)=>{let o=t*n(.72,1.38);r(e,0,i,o,o*n(.79,1.04),n(-1.1,.12),.27,a,n(-.86,.86))};function c(r,i,o,c,l=.124,u=.07){let d=Math.ceil(c/.066),f=new kd(r,i,o),p=t()*Ad,m=n(-.19,.19),h=t();for(let n=1;n<=d;n++){let g=n/d,_=new kd(r+m*c*g+u*jd(g*8+p),i-c*g,o+u*Md(g*9+p));if((n%3==0||n===d)&&(F(e,a,f.x,f.y,f.z,_.x,_.y,_.z,.0045*(1.18-g*.81),4),f=_),t()<.08)continue;let v=p+n*2.32,y=l*(1.25-g*.63);s(_,y,v,h+.28*t()),t()<.43&&s(_,y*.86,v+2.7,h+.33*t())}}function l(e,t,r,i,a,o){for(let s=0;s<o;s++)c(e+n(-.12,.12),t+n(-.04,.06),r+n(-i,i),a*n(.22,1.14),n(.088,.18))}function f(e,i,a,o,s=!1){let c=t(),l=s?10:13,u=new kd(e,i,a);for(let e=0;e<l;e++){let i=e*2.399+a,d=o*n(.77,1.45);r(u,s?2:1,i,d,d*(s?.47:.34),.59+.94*e/l,n(.18,.38),c+t()*.19,n(-.65,.65))}}function p(e,i,a,o){let s=t()*Ad,c=t(),l=t()<.042;for(let t=0;t<3;t++){let u=new kd(e+n(-.06,.06),i-.034,a+n(-.06,.06));r(u,3,s+t*2.08,o*n(.7,1.31),Math.min(.56,o)*n(.74,1.24),n(.94,1.54),.02,c+t*.04,0,l)}}function h(i,o,s,c){let l=t()*.4,u=5+Math.floor(t()*4);for(let d=0;d<u;d++){let u=d*2.399+s,f=c*n(.22,.62),p=c*n(.55,1.1),m=new kd(i+Md(u)*f,o+p,s+jd(u)*f),h=new kd(i+Md(u)*f*.4,o+p*.66,s+jd(u)*f*.4);F(e,a,i,o,s,h.x,h.y,h.z,.011*(.6+c),5),F(e,a,h.x,h.y,h.z,m.x,m.y,m.z,.008*(.6+c),5);let g=c*n(.42,.68);r(m,1,u,g,g*n(.74,.92),-n(.1,.5),n(.16,.34),l+t()*.2,n(-.25,.25))}}function g(i,o,s,c){let l=new kd(i+n(-.05,.05)*c,o+c,s);F(e,a,i,o,s,l.x,l.y,l.z,.075+c*.012,9);let u=.32+t()*.3;for(let e=0;e<17;e++){let i=n(1.15,1.75),a=e>13;r(l,2,e*2.399,a?i*.5:i,i*.42,a?1.2:n(.3,.78),n(.28,.55),u+t()*.16,n(-.3,.3))}for(let e=0;e<6;e++)r(l,2,e*1.05+1,n(.5,.9),.24,-n(1.1,1.4),.05,.75,n(-.4,.4))}for(let e of ed().roofHoles)for(let t=0;t<34;t++){let r=t*2.399,i=Md(r),a=jd(r),s=.5;for(;s<1.4&&ed().roofMargin(e.x+i*e.rx*s,e.z+a*e.rz*s)>-.12;)s+=.04;let l=e.x+i*e.rx*s,u=e.z+a*e.rz*s;if(Math.abs(l)>o-.15)continue;let d=m.ceilingY(l)-.1,p=d-2.05;c(l,d,u,n(.35,1)*(Math.abs(l)>4.6?p+1.2:p),n(.1,.2)),t%2==0&&f(l,m.ceilingY(l)+.16,u,n(.2,.6),t%3==0)}await gi();let y=u-.6;for(let e of[-1,1]){for(let t=0;t<62;t++){let t=n(-y,y),{outer:r,outerOpen:i,length:a}=ed().vines,o=ed().eaveOpen(e,t,1.4)?i:r.y;l(e*n(r.x-.07,r.x+.07),o,t,.79,n(.4,a),Math.floor(n(3,8)))}let{inner:t}=ed().vines;for(let r=0;r<18;r++)l(e*t.x,t.y,n(-y,y),.54,n(.48,1.4),4)}for(let r of xe(e,`gate`)){if(!r.userData.standing||t()<.22)continue;let{x:e,z:i}=r.position;l(e,1.36,i+n(-2.2,2.2),.5,n(.45,1.18),9);for(let t=0;t<6;t++)f(e,1.33,i+n(-1.4,1.4),n(.12,.36),t%3==0)}await gi();for(let e of[-1,1]){for(let t=0;t<2250;t++){let r=n(-y,y),i=e*n(de-.7,de+.22),a=Mo(i,r);if(a>.23)continue;let o=e>0&&r>4&&r<17,s=Math.max(.084,.3+.21*jd(r*1.37)+.17*jd(r*3.6)+.1*jd(r*5.8))*(o?.39:a>-.1?.52:.84);p(i,0,r,s*n(.55,1.4)),t%4==0&&f(i,0,r,s*n(.6,1.45),t%12==0)}for(let t=0;t<1700;t++){let r=n(-1,1)*(u+16),i=bo(e,n(S-.65,S-.12)),a=n(.13,.8)+Math.max(0,jd(r*.91))*.42;p(i,mo-.1,r,a+.12),t%6==0&&f(i,mo-.082,r,Math.min(.91,a*.94))}await gi();for(let r=0;r<260;r++){let i=n(-y,y),a=e*(t()<.6?n(ee-.42,ee+.42):n(.2,1.6));if(Mo(a,i)>.06||Dd(a,i,.1))continue;let o=n(.08,.62);for(let e=0;e<7;e++)p(a+n(-.2,.2),0,i+n(-.56,.56),o*n(.31,1.13));r%2==0&&f(a,0,i,o*n(.51,1.22),r%4==0)}for(let t=0;t<110;t++){let t=e*n(2.6,5),r=n(-y,y);if(!(Mo(t,r)>0))for(let e=0;e<6;e++)p(t+.07*e,0,r+n(-.031,.031),n(.06,.21))}}for(let[e,t]of ed().roofHoles.entries()){if(!Ed(Math.abs(t.z)+t.rz*.6+3))continue;for(let r of[-1,1]){let i=t.z-2.4+n(-.6,.6)*t.rz,a=r*n(de-.48,de-.18);for(let e=0;e<3;e++)h(a+n(-.1,.1),0,i+e*n(.5,1.1),n(.42,1));(e+ +(r>0))%3==0&&g(r*(de-.24),0,i-1.2,n(1.9,2.7))}let r=t.z-2.4;if(!Dd(1.4,r,.9))for(let e=0;e<3;e++)h(n(-1.3,1.3),0,r+n(-1.6,1.6),n(.35,.8))}for(let[e,t,n]of[[1,20.4,2.2],[1,-14,2.6],[1,41,2.4],[1,-52,2.3],[-1,24.5,2.5],[-1,9.5,2.1],[-1,48,2.4]])g(bo(e<0?-1:1,S-.75),-1.5,t,n+1);await gi();let{x:b,side:x}=_r,C=b-x*1.62;for(let e=cs-4;e>-68;e-=n(3.6,6.4)){l(C,ne-.22,e,1.3,2.1,13);for(let t=0;t<16;t++)f(n(b+x*1.1,C+x*.15),ne-.03,e+n(-1.6,1.6),n(.23,.7),t%3==0)}for(let e=0;e<14;e++)c(b-x*n(-1.4,1.5),ne-.08,cs-.45,n(.46,2.2));for(let e=0;e<9200;e++){let t=n(-de,de),r=n(-y,y),i=Mo(t,r);if(i>.028||i<-.39||Dd(t,r))continue;let a=n(.088,.226)*(.84+.33*jd(r*4.52));p(t,0,r,a),e%5==0&&f(t,0,r,a*1.12,e%4==0)}await gi();for(let r=-9;r<=9;r++)for(let i of[-1,1]){let o=i*ee,c=r*ae;if(!(t()<.3))for(let r=0;r<4;r++){let i=t()*Ad,l=n(1.6,3.3),u=new kd(o,0,c);for(let d=0;d<34;d++){let f=d/34,p=i+f*5.2+.3*jd(10*f+r),m=.272+.06*jd(f*17+r)**2,h=new kd(o+m*Md(p),f*l,c+m*jd(p));F(e,a,u.x,u.y,u.z,h.x,h.y,h.z,.012*(1.7-f),5),t()<.92&&s(h,n(.08,.2),p+n(-1.25,1.25),r*.2+.35*t()),t()<.4&&s(h,n(.07,.16),p+n(-1.25,1.25),r*.2+.35*t()),u=h}let d=n(.48,1.6);u.set(o+.25*Md(i),.082,c+.25*jd(i));for(let r=1;r<=10;r++){let s=r/10,l=i+.12*jd(r*.85),f=new kd(o+(.25+d*s)*Md(l),.012+.06*(1-s)**4,c+(.25+d*s)*jd(l));if(Dd(f.x,f.z))break;F(e,a,u.x,u.y,u.z,f.x,f.y,f.z,.036*(1-s)+.005,6),t()<.58&&p(f.x,0,f.z,n(.12,.32)),u=f}let m=o+n(-.42,.42),h=c+n(-.52,.52);Dd(m,h)||f(m,0,h,n(.28,.8),r%2==0)}}for(let{top:e,direction:t}of d){for(let r of[-1,1]){for(let i=0;i<30;i++){let i=n(.5,v-.2);c(r*(_-.02),n(.05,1),e+t*i,n(.7,2.6),n(.09,.16))}for(let i=0;i<14;i++)f(r*(_+.16),.15,e+t*n(.6,v),n(.2,.55),i%2==0)}for(let r=0;r<26;r++)c(n(-_,_),n(.6,1),e+t*(v-.06),n(.9,3.1));for(let r=0;r<60;r++)p(n(-_,_),ho-.08,e+t*n(5.6,v-.2),n(.21,.6))}await gi(),i(),await gi(),Od(e)}async function Fd(){let e=new it,{canopy:t,fixtures:n}=await re();if(a(e),t.buildCanopy(e),n?.buildFixtures(e),await gi(),m.bends){let t=new it;Su(t),Ft(t),e.add(t)}else Su(e);return await gi(),m.underground||await Pu(e),await Oi(e),e}async function Id(e){let{roofDecay:t}=await re();if(!t)throw Error(`這座車站還沒做 2126 年`);$u(t),t.damageRoof(e),hd(e),await gi(),wd(e),vs(e),await gi(),Zu(e),await gi(),await Pd(e),await gi();let n=new Map;return e.traverse(e=>{if(!(e instanceof V)||!(e.material instanceof Qe))return;let t=e.material;if(!n.has(t)){let e=t.clone();e.userData.organic||(t.emissiveIntensity>1.8&&t.emissiveMap&&e.color.multiplyScalar(.038),t.emissiveIntensity>1&&!t.map&&e.color.setHex(9341817),e.emissiveIntensity=0,e.emissiveMap=null,e.userData.forest&&(e.userData.organic=!0),e.userData.autumn&&e.color.setRGB(.42,.92,.46)),n.set(t,e)}e.material=n.get(t)}),zi(e)}function Ld(e){let t=[],r=new B,i=new B,a=new B;for(let n of e.children){if(!(n instanceof V)||n instanceof st||!n.visible)continue;let e=n.material;if(e.side!==0||e.transparent||!e.depthWrite||e.alphaTest||e.polygonOffset||e.positionNode||e.userData.organic)continue;let o=n.geometry;if(!o.index)continue;let s=o.attributes.position.array,c=o.index.array;for(let e=0;e<c.length;e+=3){let n=c[e]*3,o=c[e+1]*3,l=c[e+2]*3;r.fromArray(s,n),Math.abs(r.x)>16||Math.abs(r.z)>80||(i.fromArray(s,o).sub(r),a.fromArray(s,l).sub(r),i.cross(a).lengthSq()<.01||t.push(r.x,r.y,r.z,s[o],s[o+1],s[o+2],s[l],s[l+1],s[l+2]))}}let o=new Tt;o.setAttribute(`position`,new Fe(t,3));let s=new V(o,new n({fog:!1,colorWrite:!1}));return s.renderOrder=-10,s.matrixAutoUpdate=!1,s.visible=!1,s}var Rd=new Le,zd=new Ne,Bd=new Ne,Vd=new St(new B(Math.min(-l,h[0]),-3,-u),new B(Math.max(l,h[1]),2,u));function Hd(e,t,n,r){let i=e[t],a=e[t+1],o=e[t+2],s=e[n]-i,c=e[n+1]-a,l=e[n+2]-o,u=e[r]-i,d=e[r+1]-a,f=e[r+2]-o,p=c*f-l*d,m=l*u-s*f,h=s*d-c*u;return p*((p>0?Vd.max.x:Vd.min.x)-i)+m*((m>0?Vd.max.y:Vd.min.y)-a)+h*((h>0?Vd.max.z:Vd.min.z)-o)<-1e-7}function Ud(e){let t=e.geometry,n=e.material,r=t.index,i=t.attributes.position.array,a=r.count/3,o=n.side===0&&n.userData.finish===`paint`,s=r.array,c=new Uint32Array(1290),u=new Uint16Array(a);for(let e=0;e<a;e++){let t=s[e*3]*3,r=s[e*3+1]*3,d=s[e*3+2]*3,f=(i[t]+i[r]+i[d])/3,p=Math.min(i[t+2],i[r+2],i[d+2]),m=Math.max(i[t+2],i[r+2],i[d+2]),h=o&&Hd(i,t,r,d)?128:Math.max(0,Math.min(127,64-Math.floor((p+m)/8))),g=Math.max(i[t+1],i[r+1],i[d+1])<mo-.02,_=0;a>=5e4&&(_=f<-S?1:f<-l?2:f<0?3:f<l?4:f<S?5:6,g&&n.userData.finish===`paint`&&(_=f<0?7:8),m-p>9&&(_=9)),u[e]=_*129+h,c[u[e]]+=3}let d=s instanceof Uint16Array?new Uint16Array(s.length):new Uint32Array(s.length),f=new Uint32Array(c.length+1);for(let e=0;e<c.length;e++)f[e+1]=f[e]+c[e];let p=f.slice();for(let e=0;e<a;e++){let t=u[e],n=p[t];d[n]=s[3*e],d[n+1]=s[3*e+1],d[n+2]=s[3*e+2],p[t]+=3}let m=new ht(d,1),h=[],g=new B;for(let r=0;r<10;r++){let a=r*129;if(f[a]===f[a+129])continue;let o=new Tt;o.attributes=t.attributes,o.setIndex(m);let s=[],l=new St;for(let e=a;e<a+129;e++){if(!c[e])continue;let t=new St,r=f[e],o=f[e+1];for(let e=r;e<o;e++)t.expandByPoint(g.fromArray(i,3*d[e]));n.userData.organic&&t.expandByScalar(.07),l.union(t),s.push({box:t,start:r,end:o,backFacing:e===a+129-1})}o.boundingBox=l,o.boundingSphere=l.getBoundingSphere(new ot),o.setDrawRange(f[a],f[a+129]-f[a]);let u=new V(o,n);u.castShadow=e.castShadow,u.receiveShadow=e.receiveShadow,u.matrixAutoUpdate=!1,h.push({mesh:u,box:l,spans:s})}return h}function Wd(e){return e.max.y>=To.value&&Rd.intersectsBox(e)}async function Gd(e){for(let{rise:e,turn:t}of ni)Vd.min.y=Math.min(Vd.min.y,e),Vd.max.y=Math.max(Vd.max.y,e+(t?.rise??0)+2);let t=Ld(e),n=[],r=[],i=[10,6,4].map(e=>{let t=new Ot(.0105,.013,.0055,e);return t.setDrawRange(0,t.groups[2].start),t});for(let t of[...e.children]){if(!(t instanceof V))continue;if(t instanceof st){t.userData.studs&&(t.computeBoundingBox(),r.push(t));continue}let i=t.geometry;if(i.index&&i.index.count>24e3&&!t.material.transparent){e.remove(t);for(let r of Ud(t))e.add(r.mesh),n.push(r);i.index.count>18e4&&await gi()}else{i.computeBoundingBox();let e=i.boundingBox.clone();t.material.userData.organic&&e.expandByScalar(.07),n.push({mesh:t,box:e,spans:[]})}}e.add(t),e.updateMatrixWorld(!0),e.matrixWorldAutoUpdate=!1,e.traverse(e=>{e instanceof V&&(e.matrixWorldAutoUpdate=!1)});for(let{mesh:e,box:t}of n){let n=e.material;e.frustumCulled=!1,e.static=!0,n.transparent||(t.min.x>S||t.max.x<-S?e.renderOrder=3:n.userData.finish===`floor`||n.userData.finish===`edge`?e.renderOrder=-3:n.userData.finish===`paint`?e.renderOrder=t.max.y<-.5?1:-2:n.userData.organic&&(e.renderOrder=2))}return(e,a)=>{if(zd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a?.scissorTest){let{x:e,y:t,z:n,w:r}=a.scissor,{width:i,height:o}=a;Bd.set(i/n,0,0,(i-2*e-n)/n,0,o/r,0,(2*t+r-o)/r,0,0,1,0,0,0,0,1),zd.premultiply(Bd)}Rd.setFromProjectionMatrix(zd,tt,e.reversedDepth);let o=e.projectionMatrix.elements[5]*Math.max(1,(a?.height??1080)/1080),s=To.value<-500;t.visible=s;for(let t of r){let n=t.boundingBox;if(t.visible=s&&Wd(n),!t.visible)continue;let r=o/n.distanceToPoint(e.position);t.geometry=i[r>.23?0:r>.077?1:2]}let c=Vd.containsPoint(e.position);for(let{mesh:e,box:t,spans:r}of n){if(e.visible=Wd(t),!e.visible||!r.length)continue;let n=0,i=r.length-1;for(c&&r[i].backFacing&&i--;n<=i&&!Wd(r[n].box);)n++;if(n>i)e.visible=!1;else{for(;i>n&&!Wd(r[i].box);)i--;e.geometry.setDrawRange(r[n].start,r[i].end-r[n].start)}}}}var Kd={zh:{controls:{reflectionTitle:`水面反射`,planar:`平面反射`,ratioAuto:`自動`},touch:{crouch:`蹲下`,mute:`靜音`,restart:`重新開始`,perf:`顯示效能`},touchCanvas:`${m.zh}站月台。用左側搖桿移動，拖曳畫面環顧四周。`,canvas:`${m.zh}站月台。點一下開始，用滑鼠轉動視角。第三人稱與直播模式可用滾輪縮放。WASD 移動、Shift 奔跑、C 蹲下、V 依序切換第一人稱、第三人稱與直播、N 校正臉部正面、${m.presentOnly?``:`T 切換年代、`}R 重新開始、M 靜音、P 顯示效能、H 顯示操作說明、在路網看板或開著的車門前按 E 回到路線圖、Esc 釋放滑鼠。拖放 VRM 檔可更換角色。${m.presentOnly?``:`在 2126 年按 F 切換水面反射。`}`,nowTitle:`${m.zh}站　16:12 ｜ ${m.en}, Taipei`,futureTitle:`${m.zh}站　2126 年夏 ｜ ${m.en}, Taipei`,now:`現代`,future:`100 年後`,station:m.zh,forward:`前往 100 年後`,back:`回到現代`,webgpu:`無法啟動 WebGPU。請使用支援 WebGPU 的瀏覽器並開啟硬體加速。`,hdr:`此場景需要支援 HDR 繪圖的 GPU。`,lost:`準備畫面時與 GPU 的連線中斷，請重新整理頁面。`,compression:`顯示壓縮貼圖需要下列 GPU 功能：`,load:`無法載入車站資料，請重新整理頁面。`},en:{controls:{reflectionTitle:`Water reflections`,planar:`Planar`,ratioAuto:`Auto`},touch:{crouch:`Crouch`,mute:`Mute`,restart:`Restart`,perf:`Stats`},touchCanvas:`${m.en} Station platform. Move with the left stick and drag to look around.`,canvas:`${m.en} Station platform. Click to start. Look around with the mouse. Zoom with the wheel in third-person and stream modes. Use WASD to move, Shift to run, C to crouch, V to cycle through first-person, third-person and stream modes, N to recenter your face, ${m.presentOnly?``:`T to switch years, `}R to restart, M to mute, P to toggle stats, H to show controls, E at a route map or open train door to return to the metro map, and Esc to release the mouse. Drop a VRM file to change avatars.${m.presentOnly?``:` In 2126, press F to switch water reflections.`}`,nowTitle:`${m.en} Station at 16:12 | Taipei`,futureTitle:`${m.en} Station in Summer 2126 | Taipei`,now:`Present day`,future:`100 years later`,station:m.en,forward:`Travel to 2126`,back:`Back to 2026`,webgpu:`WebGPU could not start. Use a WebGPU-capable browser with hardware acceleration enabled.`,hdr:`This scene requires a GPU that supports HDR rendering.`,lost:`The graphics context was lost during startup. Reload the page to try again.`,compression:`Your GPU needs this feature to display compressed textures.`,load:`Could not load the station. Reload the page to try again.`}},qd=class extends Error{reason;detail;constructor(e,t=``,n){super(e+` `+t,{cause:n}),this.reason=e,this.detail=t}};function Jd(e){Ts&&document.body.classList.add(`mobile`),m.presentOnly&&document.body.classList.add(`presentOnly`);let t=document.getElementById(`reflections`),n=document.getElementById(`ssr`),r=document.getElementById(`planar`),i=document.getElementById(`year`),a=document.getElementById(`era`),o=document.getElementById(`destination`),s=document.getElementById(`mobileCross`),c=document.querySelector(`#cross`),l=document.getElementById(`returnHint`),u=document.getElementById(`touchUI`),d=document.getElementById(`btnCrouch`),f=document.getElementById(`btnMute`),p=document.getElementById(`btnRestart`),h=document.getElementById(`btnPerf`),g=document.getElementById(`loading`),_=g.querySelector(`.line`),v,y,b=Kd.zh,x=+!!e,S=e,C=0,w=0,T=m.travelKey,E=!1;try{E=localStorage.getItem(T)===`1`}catch{}function D(e){Eo.value=e,n.setAttribute(`aria-pressed`,String(e)),r.setAttribute(`aria-pressed`,String(!e))}n.onclick=()=>D(!0),r.onclick=()=>D(!1),D(Eo.value);function O(){t.hidden=x===0,i.textContent=String(2026+Math.round(x*100)),a.textContent=x===1?b.future:x===0?b.now:b.station,o.textContent=s.textContent=S?b.back:b.forward;let e=x>=.5?b.futureTitle:b.nowTitle;pi.station&&document.title!==e&&(document.title=e)}function k(){b=document.documentElement.lang===`en`?Kd.en:Kd.zh;for(let[e,t]of Object.entries(b.controls))document.getElementById(e).textContent=t;d.setAttribute(`aria-label`,b.touch.crouch),f.setAttribute(`aria-label`,b.touch.mute),p.setAttribute(`aria-label`,b.touch.restart),h.setAttribute(`aria-label`,b.touch.perf),document.querySelector(`canvas`).setAttribute(`aria-label`,Ts?b.touchCanvas:b.canvas),O(),v&&(document.getElementById(`status`).textContent=v===`load`?b.load:[b[v.reason],v.detail].filter(Boolean).join(` `))}return k(),window.addEventListener(`languagechange`,k),li(O),{ready(){c.disabled=!1,u.setAttribute(`aria-hidden`,String(!Ts)),document.body.classList.add(`ready`)},resetCrossing(){l.classList.remove(`show`)},acknowledgeTravel(){if(!E){E=!0,l.classList.remove(`show`);try{localStorage.setItem(T,`1`)}catch{}}},toggleReflections(){t.hidden||(D(!Eo.value),document.body.classList.contains(`help`)||(t.classList.add(`peek`),clearTimeout(w),w=window.setTimeout(()=>t.classList.remove(`peek`),1600)))},display(e,t,n){(x!==t||S!==n)&&(l.classList.toggle(`show`,t===1&&n&&!E),C=e+2.15,x=t,S=n,O()),document.body.classList.toggle(`travel`,e<C)},bindPerf(e){y=e,h.onclick=()=>{let t=e();h.setAttribute(`aria-pressed`,String(t))}},syncPerf(e){h.setAttribute(`aria-pressed`,String(e))},togglePerf(){let e=y?.();typeof e==`boolean`&&h.setAttribute(`aria-pressed`,String(e))},progress(e){_.style.setProperty(`--progress`,String(e/100)),_.setAttribute(`aria-valuenow`,String(Math.round(e)))},fail(e){v instanceof qd&&v.reason===`lost`||(v=e instanceof qd?e:`load`,g.classList.add(`failed`),k())}}}function Yd({clear:e,thick:t,period:n},r){let i=(.5-.5*Math.cos(r/n*2*Math.PI))**2;return e+(t-e)*i}function Xd(){let e=me(4413),t=new Uint8Array(262144);for(let n=0;n<t.length;n++)t[n]=Math.floor(e()*256);let n=new ke(t,256,256);return n.wrapS=n.wrapT=Ee,n.magFilter=Ye,n.minFilter=Oe,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Zd(e,t,n){let r=U(0),i=Mn(([t])=>{let n=t.toVar(),r=U(0).toVar(),i=Kn(1.73,1.27,-1.27,1.73);return or(6,({i:t})=>{r.addAssign(W(e,n.div(256)).r.mul(Rn(U(t).mul(-.8)))),n.assign(K(i.mul(n)).add(K(4.7,3.2)))}),r.mul(.457)}),a=Mn(([t])=>{let n=ln(t),i=W(e,er(n,256).add(.5).div(256)).level(r),a=Xt(t).sub(.14).sub(i.xy.mul(.72)),o=zt(i.z,26).mul(Bt(Hn(a,a).mul(-116)));return J(H(.33,.66,1),H(1,.74,.57),i.w).mul(o).mul(2.6)}),o=Mn(([t,n,i,a])=>{let o=G(1.42,1.84,t),s=Bt(q(0,t.sub(2.18)).mul(-.43)).mul(G(7,11,t).oneMinus()),c=n.sub(i.mul(3.8).mul(zt(q(t,1.35),-1.29))),l=K(Fn(c),$n(c)),u=W(e,l.mul(t).mul(1.42).add(9).div(256)).level(r).r.sub(.5),d=jn(q(1,t)).add(u.mul(.042)),f=K(d.mul(69),l.x.mul(4).add(l.y.mul(3))),p=W(e,f.div(256)).level(r).rgb,m=W(e,f.mul(3.3).add(K(0,i.mul(.38))).div(256)).level(r).rgb,h=p.r.mul(.5).add(m.g.mul(.3)).add(W(e,f.mul(8.7).div(256)).level(r).b.mul(.2)),g=U(.67).add(Bt(Y(t.sub(1.86)).mul(-2.6)).mul(2.4)),_=o.mul(s).mul(g).mul(a).mul(U(.27).add(h.mul(h).mul(3.7)));return J(H(1,.158,.024),H(1,.74,.4),G(.25,3.9,_)).mul(_)});return Mn(([s,c])=>{let l=c.toVar(),u=n.y;return nr(u.greaterThan(0),()=>{let d=n.x,f=n.z,p=hn(t.add(H(.041,.061,.03).mul(f))),m=hn(Nn(p,H(0,1,0))),h=Nn(m,p),g=Hn(s,p),_=K(Hn(m,s),Hn(h,s)),v=In(_),y=f.mul(.136),b=G(0,.8,g).mul(y).mul(y).div(q(1e-4,v.mul(v))),x=hn(s.sub(m.mul(_.x).add(h.mul(_.y)).mul(b))),S=K(en(x.z,x.x),Yn(Wn(x.y,-1,1))),C=i(S.mul(K(4,7)).add(K(d.mul(.024),0))).toVar(),w=i(S.mul(K(11,24)).add(C.mul(2))).toVar(),T=J(H(.044,.129,.176),H(.001,.004,.019),G(-.14,.56,s.y)).toVar();T.mulAssign(U(.62).add(C.mul(.92))),T.addAssign(H(.017,.116,.173).mul(G(.43,.76,C.mul(.56).add(w.mul(.44))))),T.addAssign(a(S.mul(114)).add(a(S.mul(232)).mul(.44)).mul(G(.07,.37,s.y))),T.mulAssign(U(.34).add(f.mul(.66)));let E=T.toVar();nr(g.greaterThan(0).and(f.greaterThan(.003)),()=>{let t=Kn(.985,.173,-.173,.985),n=K(t.mul(_)).div(q(y,1e-4)).toVar(),i=q(.001,In(n)),a=Y(i.sub(1)),s=U(.93).sub(Wn(n.x.mul(.51),-1,1).mul(.48)),c=U(.35).add(w.mul(.95)).add(C.mul(.45)),l=H(1,.292,.058);E.addAssign(l.mul(c).mul(Bt(a.mul(-1.91)).mul(.35).add(Bt(i.mul(-.6)).mul(.095)))),E.addAssign(H(1,.45,.138).mul(.128).mul(Bt(Y(n.y).mul(-4.6))).mul(Bt(Y(n.x).mul(-.21))));let u=n.mul(U(1).sub(U(1).div(i.mul(i)))).toVar();u.y.mulAssign(Lt(n.y.greaterThan(0),U(5.3),U(13)));let f=In(u),p=en(Y(u.y),u.x),m=s.mul(Lt(n.y.greaterThan(0),U(1.21),U(.42)));E.addAssign(o(f,p,d,m).mul(G(1,1.04,i))),E.mulAssign(G(.986,1.009,i));let h=W(e,n.mul(.054).add(K(d.mul(.024),d.mul(.006)))).level(r).r;E.addAssign(H(1,.56,.227).mul(U(.52).add(h)).mul(s).mul(Bt(a.mul(-166)).mul(8.4).add(Bt(a.mul(-24)).mul(.87))));let b=K(n.x,n.y.add(.015).mul(8.7)),x=In(b),S=en(b.y,b.x),D=o(x,S,d,s.mul(1.97)).toVar(),O=G(-.036,.022,n.y).oneMinus();E.assign(J(E,E.mul(Bt(D.r.mul(-.82))).add(D),O)),E.addAssign(l.mul(c).mul(.077).mul(Bt(Y(n.y.add(.18)).mul(-2))).mul(G(.8,1.5,i)));let k=d.sub(fr);E.addAssign(l.mul(Bt(Y(v.sub(k.mul(.85))).mul(-54))).mul(Bt(q(0,k).mul(-2))).mul(2.3)),E.assign(J(T,E,G(0,.59,g)))}),l.assign(J(c,E,u))}),l})}function Qd(e,t){let n=qn(e,t);return n.setupRenderTarget=(e,t)=>{let n=new Be(e.mapSize.width,e.mapSize.height);n.name=`ShadowDepthTexture`,n.compareFunction=t.renderer.reversedDepthBuffer?518:515;let r=t.createRenderTarget(e.mapSize.width,e.mapSize.height,{count:0});return r.depthTexture=n,{shadowMap:r,depthTexture:n}},n}function $d(e,t){let n=t?Xa:Ja,r=qt(n),i=qt(t?new $e(-1,0,0,0):X.field.value),a=Bn(vn,`vSkyDir`),o=new Ut;o.side=1,o.depthWrite=!1,o.fog=!1,o.vertexNode=Mn(()=>{let e=Pn(En).mul(vn),t=Ln.mul(cn(e,1));return cn(t.xy,0,t.w)})();let s=t?null:Zd(Xd(),r,i);o.fragmentNode=Mn(()=>{let i=hn(a),o=Kt(i,r),c=q(ro(e,n,i,t),H(0));if(t){let e=G(.46,.93,c.r.div(q(.001,c.b))),t=J(H(.097,.41,1.04),H(.012,.146,.69),G(.02,.75,i.y)).mul(U(.67).add(Tn(2,c.b).mul(1.34))),n=J(t,c.mul(H(1.83,2.02,2.26)),e).add(H(1,.94,.82).mul(U(.006).div(o.mul(o).add(.002)).add(G(.005,.008,o).oneMinus().mul(35))));return cn(Tn(n,H(42)),1)}let l=H(.19,.4,.78),u=J(l,c.mul(H(.38,.46,.65)),.71),d=J(H(.89,.485,.232),H(.27,.51,.85),G(.015,.52,i.y)),f=J(d,u,G(.23,.57,i.y)),p=H(1,.465,.091).mul(U(.047).div(o.mul(o).add(.014)).add(G(.007,.009,o).oneMinus().mul(38))),m=H(1,.53,.19).mul(Tn(H(.53),c.mul(.049))).mul(Bt(o.mul(-2.9))),h=f.add(p).add(m);return cn(s(i,h),1)})();let c=new V(new Dt(1,48,24),o);return c.frustumCulled=!1,c.renderOrder=1e3,c}function ef(){let e=new Un(256,{type:nt,minFilter:kt,colorSpace:je,depthBuffer:!1,generateMipmaps:!1});e.texture.isPMREMTexture=!0,e.texture.mipmapsAutoUpdate=!1;let t=[];for(let n=e.width;n>=8;n>>=1)t.push({width:n,height:n});return e.texture.mipmaps=t,e}async function tf(e,t,n,r,i,a,o=!1){let s=new dt(.65,.556,.46),c=new dt(.037,.082,.106);o&&s.setRGB(.255,.529,.83),m.underground&&s.setRGB(.05,.05,.052);let l=e.fog=new et(s,m.haze.clear),u=!1;e.onBeforeRender=(e,n,i)=>{u&&r(i,t.getRenderTarget());let a=o?0:X.field.value.y;l.color.lerpColors(s,c,a),l.density=Yd(o?m.futureHaze:m.haze,Ho.value)+.003*a};let d=new Ue(o?Za:Ya,1);d.position.copy(o?Xa:Ja).multiplyScalar(128),d.castShadow=!0;let{shadow:f}=d,p=t.backend.device?.limits.maxTextureDimension2D??8192,h=m.underground?512:Math.min(Ts?4096:8192,p);f.mapSize.set(h,h/2),Object.assign(f.camera,{left:-71,right:71,bottom:-24,top:37,near:2,far:240}),o&&Object.assign(f.camera,{left:-72,right:72,bottom:-42,top:46}),f.camera.updateProjectionMatrix(),f.normalBias=.008,f.bias=-13e-6,f.radius=1.58,f.autoUpdate=!1,f.needsUpdate=!0,f.shadowNode=Qd(d,f),t.shadowMap.enabled=!0,t.shadowMap.type=1,e.add(d,d.target),m.underground||e.add($d(n,o));let g=new Un(384,{type:nt}),_=new At(.05,385,g);_.position.set(2,1.57,8.4);let v=ef();t.initRenderTarget(v),e.environment=v.texture,e.environmentIntensity=0,t.setRenderTarget(g),a(0),await i.compileCubemapShader();let y=t.compileAsync(e,_.children[0]);return t.setRenderTarget(null),await Promise.all([y,_i(t,e)]),a(1),_.update(t,e),u=!0,await vi(t),a(2),i.fromCubemap(g.texture,v),e.environmentIntensity=.88,await vi(t),g.dispose(),d}var nf,rf,af,of={env:{emscripten_notify_memory_growth:function(e){af=new Uint8Array(rf.exports.memory.buffer)}}},sf=class{init(){return nf||(nf=typeof fetch<`u`?fetch(`data:application/wasm;base64,`+cf).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,of)).then(this._init):WebAssembly.instantiate(Buffer.from(cf,`base64`),of).then(this._init),nf)}_init(e){rf=e.instance,of.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!rf)throw Error(`ZSTDDecoder: Await .init() before decoding.`);let n=e.byteLength,r=rf.exports.malloc(n);af.set(e,r),t||=Number(rf.exports.ZSTD_findDecompressedSize(r,n));let i=rf.exports.malloc(t),a=rf.exports.ZSTD_decompress(i,t,r,n),o=af.slice(i,i+a);return rf.exports.free(r),rf.exports.free(i),o}},cf=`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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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`;function lf(){return{vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null}}var uf=class{constructor(e,t,n,r){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=r,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+2**32*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,r=0;for(;this._dataView.getUint8(this._offset)!==t&&r<e;)r++,this._offset++;return r<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,r)}};new Uint8Array([0]);var df=[171,75,84,88,32,50,48,187,13,10,26,10];function ff(e){return new TextDecoder().decode(e)}function pf(e){let t=new Uint8Array(e.buffer,e.byteOffset,df.length);if(t[0]!==df[0]||t[1]!==df[1]||t[2]!==df[2]||t[3]!==df[3]||t[4]!==df[4]||t[5]!==df[5]||t[6]!==df[6]||t[7]!==df[7]||t[8]!==df[8]||t[9]!==df[9]||t[10]!==df[10]||t[11]!==df[11])throw Error(`Missing KTX 2.0 identifier.`);let n=lf(),r=17*Uint32Array.BYTES_PER_ELEMENT,i=new uf(e,df.length,r,!0);n.vkFormat=i._nextUint32(),n.typeSize=i._nextUint32(),n.pixelWidth=i._nextUint32(),n.pixelHeight=i._nextUint32(),n.pixelDepth=i._nextUint32(),n.layerCount=i._nextUint32(),n.faceCount=i._nextUint32(),n.levelCount=i._nextUint32(),n.supercompressionScheme=i._nextUint32();let a=i._nextUint32(),o=i._nextUint32(),s=i._nextUint32(),c=i._nextUint32(),l=i._nextUint64(),u=i._nextUint64(),d=Math.max(n.levelCount,1)*3*8,f=new uf(e,df.length+r,d,!0);for(let t=0,r=Math.max(n.levelCount,1);t<r;t++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new uf(e,a,o,!0);p._skip(4);let m=p._nextUint16(),h=p._nextUint16(),g=p._nextUint16(),_=p._nextUint16(),v={vendorId:m,descriptorType:h,versionNumber:g,colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},y=(_/4-6)/4;for(let e=0;e<y;e++){let t={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};t.channelType&64?(t.sampleLower=p._nextInt32(),t.sampleUpper=p._nextInt32()):(t.sampleLower=p._nextUint32(),t.sampleUpper=p._nextUint32()),v.samples[e]=t}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(v);let b=new uf(e,s,c,!0);for(;b._offset<c;){let e=b._nextUint32(),t=b._scan(e),r=ff(t);if(n.keyValue[r]=b._nextUint8Array(e-t.byteLength-1),r.match(/^ktx/i)){let e=ff(n.keyValue[r]);n.keyValue[r]=e.substring(0,e.lastIndexOf(`\0`))}let i=e%4?4-e%4:0;b._skip(i)}if(u<=0)return n;let x=new uf(e,l,u,!0),S=x._nextUint16(),C=x._nextUint16(),w=x._nextUint32(),T=x._nextUint32(),E=x._nextUint32(),D=x._nextUint32(),O=[];for(let e=0,t=Math.max(n.levelCount,1);e<t;e++)O.push({imageFlags:x._nextUint32(),rgbSliceByteOffset:x._nextUint32(),rgbSliceByteLength:x._nextUint32(),alphaSliceByteOffset:x._nextUint32(),alphaSliceByteLength:x._nextUint32()});let k=l+x._offset,A=k+w,ee=A+T,j=ee+E;return n.globalData={endpointCount:S,selectorCount:C,imageDescs:O,endpointsData:new Uint8Array(e.buffer,e.byteOffset+k,w),selectorsData:new Uint8Array(e.buffer,e.byteOffset+A,T),tablesData:new Uint8Array(e.buffer,e.byteOffset+ee,E),extendedData:new Uint8Array(e.buffer,e.byteOffset+j,D)},n}var mf={COPY_DST:8,UNIFORM:64,STORAGE:128},hf={COPY_SRC:1,COPY_DST:2,TEXTURE_BINDING:4,STORAGE_BINDING:8},gf=`
struct Params { width: u32, height: u32, blocksX: u32, _pad: u32 };
@group(0) @binding(0) var<storage, read> blocks: array<vec4<u32>>;
@group(0) @binding(1) var outTex: texture_storage_2d<rgba8unorm, write>;
@group(0) @binding(2) var<uniform> p: Params;

fn decodeBC4Channel(w0: u32, w1: u32, idx: u32) -> f32 {
  let e0 = f32(w0 & 0xffu);
  let e1 = f32((w0 >> 8u) & 0xffu);
  let bitPos = 16u + idx * 3u;
  var code: u32;
  if (bitPos + 3u <= 32u) {
    code = (w0 >> bitPos) & 7u;
  } else if (bitPos >= 32u) {
    code = (w1 >> (bitPos - 32u)) & 7u;
  } else {
    let lo = w0 >> bitPos;
    let hi = w1 << (32u - bitPos);
    code = (lo | hi) & 7u;
  }
  var val = 0.0;
  if (code == 0u) {
    val = e0;
  } else if (code == 1u) {
    val = e1;
  } else if (e0 > e1) {
    let k = f32(code - 1u);
    val = ((7.0 - k) * e0 + k * e1) / 7.0;
  } else if (code < 6u) {
    let k = f32(code - 1u);
    val = ((5.0 - k) * e0 + k * e1) / 5.0;
  } else if (code == 6u) {
    val = 0.0;
  } else {
    val = 255.0;
  }
  return val / 255.0;
}

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= p.width || gid.y >= p.height) { return; }
  let bx = gid.x >> 2u;
  let by = gid.y >> 2u;
  let b = blocks[by * p.blocksX + bx];
  let idx = ((gid.y & 3u) << 2u) | (gid.x & 3u);
  let r = decodeBC4Channel(b.x, b.y, idx);
  let g = decodeBC4Channel(b.z, b.w, idx);
  textureStore(outTex, vec2<i32>(gid.xy), vec4<f32>(r, g, 0.0, 1.0));
}
`,_f=`
struct Params { width: u32, height: u32, blocksX: u32, _pad: u32 };
@group(0) @binding(0) var<storage, read> blocks: array<vec4<u32>>;
@group(0) @binding(1) var outTex: texture_storage_2d<rgba8unorm, write>;
@group(0) @binding(2) var<uniform> p: Params;

// 2-subset partition table (64 entries, 16 bits each: 1 bit per texel)
const PART2 = array<u32, 64>(
  0xccccu, 0x8888u, 0xeeeeu, 0xecc8u, 0xc880u, 0xfeecu, 0xfec8u, 0xec80u,
  0xc800u, 0xffecu, 0xfe80u, 0xe800u, 0xffe8u, 0xff00u, 0xfff0u, 0xf000u,
  0xf710u, 0x008eu, 0x7100u, 0x08ceu, 0x008cu, 0x7310u, 0x3100u, 0x8cceu,
  0x088cu, 0x3110u, 0x6666u, 0x366cu, 0x17e8u, 0x0ff0u, 0x718eu, 0x399cu,
  0xaaaau, 0xf0f0u, 0x5a5au, 0x33ccu, 0x3c3cu, 0x55aau, 0x9696u, 0xa55au,
  0x73ceu, 0x13c8u, 0x324cu, 0x3bdcu, 0x6996u, 0xc33cu, 0x9966u, 0x0660u,
  0x0272u, 0x04e4u, 0x4e40u, 0x2720u, 0xc936u, 0x936cu, 0x39c6u, 0x639cu,
  0x9336u, 0x9cc6u, 0x817eu, 0xe718u, 0xccf0u, 0x0fccu, 0x7744u, 0xee22u
);

// 3-subset partition table (64 entries, 32 bits each: 2 bits per texel)
const PART3 = array<u32, 64>(
  0xaa685050u, 0x6a5a5040u, 0x5a5a4200u, 0x5450a0a8u, 0xa5a50000u, 0xa0a05050u, 0x5555a0a0u, 0x5a5a5050u,
  0xaa550000u, 0xaa555500u, 0xaaaa5500u, 0x90909090u, 0x94949494u, 0xa4a4a4a4u, 0xa9a59450u, 0x2a0a4250u,
  0xa5945040u, 0x0a425054u, 0xa5a5a500u, 0x55a0a0a0u, 0xa8a85454u, 0x6a6a4040u, 0xa4a45000u, 0x1a1a0500u,
  0x0050a4a4u, 0xaaa59090u, 0x14696914u, 0x69691400u, 0xa08585a0u, 0xaa821414u, 0x50a4a450u, 0x6a5a0200u,
  0xa9a58000u, 0x5090a0a8u, 0xa8a09050u, 0x24242424u, 0x00aa5500u, 0x24924924u, 0x24499224u, 0x50a50a50u,
  0x500aa550u, 0xaaaa4444u, 0x66660000u, 0xa5a0a5a0u, 0x50a050a0u, 0x69286928u, 0x44aaaa44u, 0x66666600u,
  0xaa444444u, 0x54a854a8u, 0x95809580u, 0x96969600u, 0xa85454a8u, 0x80959580u, 0xaa141414u, 0x96960000u,
  0xaaaa1414u, 0xa05050a0u, 0xa0a5a5a0u, 0x96000000u, 0x40804080u, 0xa9a8a9a8u, 0xaaaaaa44u, 0x2a4a5254u
);

const ANCHOR2 = array<u32, 64>(
  15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,
  15u, 2u, 8u, 2u, 2u, 8u, 8u,15u, 2u, 8u, 2u, 2u, 8u, 8u, 2u, 2u,
  15u,15u, 6u, 8u, 2u, 8u,15u,15u, 2u, 8u, 2u, 2u, 2u,15u,15u, 6u,
   6u, 2u, 6u, 8u,15u,15u, 2u, 2u,15u,15u,15u,15u,15u, 2u, 2u,15u
);

const ANCHOR3A = array<u32, 64>(
   3u, 3u,15u,15u, 8u, 3u,15u,15u, 8u, 8u, 6u, 6u, 6u, 5u, 3u, 3u,
   3u, 3u, 8u,15u, 3u, 3u, 6u,10u, 5u, 8u, 8u, 6u, 8u, 5u,15u,15u,
   8u,15u, 3u, 5u, 6u,10u, 8u,15u,15u, 3u,15u, 5u,15u,15u,15u,15u,
   3u,15u, 5u, 5u, 5u, 8u, 5u,10u, 5u,10u, 8u,13u,15u,12u, 3u, 3u
);

const ANCHOR3B = array<u32, 64>(
  15u, 8u, 8u, 3u,15u,15u, 3u, 8u,15u,15u,15u,15u,15u,15u,15u, 8u,
  15u, 8u,15u, 3u,15u, 8u,15u, 8u, 3u,15u, 6u,10u,15u,15u,10u, 8u,
  15u, 3u,15u,10u,10u, 8u, 9u,10u, 6u,15u, 8u,15u, 3u, 6u, 6u, 8u,
  15u, 3u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u, 3u,15u,15u, 8u
);

const W2 = array<u32, 4>(0u, 21u, 43u, 64u);
const W3 = array<u32, 8>(0u, 9u, 18u, 27u, 37u, 46u, 55u, 64u);
const W4 = array<u32, 16>(0u, 4u, 9u, 13u, 17u, 21u, 26u, 30u, 34u, 38u, 43u, 47u, 51u, 55u, 60u, 64u);

fn readBits(b: vec4<u32>, pos: u32, count: u32) -> u32 {
  if (count == 0u) { return 0u; }
  let wIdx = pos >> 5u;
  let bit = pos & 31u;
  let mask = (1u << count) - 1u;
  let lo = select(select(b.x, b.y, wIdx == 1u), select(b.z, b.w, wIdx == 3u), wIdx >= 2u);
  if (bit + count <= 32u) {
    return (lo >> bit) & mask;
  }
  let hiIdx = wIdx + 1u;
  let hi = select(select(b.x, b.y, hiIdx == 1u), select(b.z, b.w, hiIdx == 3u), hiIdx >= 2u);
  return ((lo >> bit) | (hi << (32u - bit))) & mask;
}

fn unquant(v: u32, bits: u32) -> u32 {
  let s = v << (8u - bits);
  return s | (s >> bits);
}

fn interp(e0: u32, e1: u32, w: u32) -> u32 {
  return ((64u - w) * e0 + w * e1 + 32u) >> 6u;
}

fn weightFor(idx: u32, bits: u32) -> u32 {
  if (bits == 2u) { return W2[idx]; }
  if (bits == 3u) { return W3[idx]; }
  return W4[idx];
}

fn indexBitOffset(texel: u32, bits: u32, a1: u32, a2: u32) -> u32 {
  var o = texel * bits;
  if (texel > 0u) { o -= 1u; }
  if (a1 < 16u && texel > a1) { o -= 1u; }
  if (a2 < 16u && texel > a2) { o -= 1u; }
  return o;
}

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= p.width || gid.y >= p.height) { return; }
  let bx = gid.x >> 2u;
  let by = gid.y >> 2u;
  let b = blocks[by * p.blocksX + bx];
  let texel = ((gid.y & 3u) << 2u) | (gid.x & 3u);

  let modeByte = b.x & 0xffu;
  if (modeByte == 0u) {
    textureStore(outTex, vec2<i32>(gid.xy), vec4<f32>(0.0));
    return;
  }
  let mode = countTrailingZeros(modeByte);
  var pos = mode + 1u;

  var ns = 1u; var pb = 0u; var rb = 0u; var isb = 0u;
  var cb = 0u; var ab = 0u; var epb = 0u; var spb = 0u;
  var ib = 0u; var ib2 = 0u;
  if (mode == 0u) { ns = 3u; pb = 4u; cb = 4u; epb = 1u; ib = 3u; }
  else if (mode == 1u) { ns = 2u; pb = 6u; cb = 6u; spb = 1u; ib = 3u; }
  else if (mode == 2u) { ns = 3u; pb = 6u; cb = 5u; ib = 2u; }
  else if (mode == 3u) { ns = 2u; pb = 6u; cb = 7u; epb = 1u; ib = 2u; }
  else if (mode == 4u) { ns = 1u; rb = 2u; isb = 1u; cb = 5u; ab = 6u; ib = 2u; ib2 = 3u; }
  else if (mode == 5u) { ns = 1u; rb = 2u; cb = 7u; ab = 8u; ib = 2u; ib2 = 2u; }
  else if (mode == 6u) { ns = 1u; cb = 7u; ab = 7u; epb = 1u; ib = 4u; }
  else { ns = 2u; pb = 6u; cb = 5u; ab = 5u; epb = 1u; ib = 2u; }

  let part = readBits(b, pos, pb); pos += pb;
  let rot = readBits(b, pos, rb); pos += rb;
  let idxSel = readBits(b, pos, isb); pos += isb;

  var subset = 0u;
  var a1 = 16u;
  var a2 = 16u;
  if (ns == 2u) {
    subset = (PART2[part] >> texel) & 1u;
    a1 = ANCHOR2[part];
  } else if (ns == 3u) {
    subset = (PART3[part] >> (texel * 2u)) & 3u;
    a1 = ANCHOR3A[part];
    a2 = ANCHOR3B[part];
  }

  let nEp = ns * 2u;
  let rBase = pos;
  let gBase = rBase + nEp * cb;
  let bBase = gBase + nEp * cb;
  let aBase = bBase + nEp * cb;
  let pBase = aBase + nEp * ab;
  let pCount = epb * nEp + spb * ns;
  let idxBase = pBase + pCount;

  let e0i = subset * 2u;
  let e1i = e0i + 1u;

  var r0 = readBits(b, rBase + e0i * cb, cb);
  var r1 = readBits(b, rBase + e1i * cb, cb);
  var g0 = readBits(b, gBase + e0i * cb, cb);
  var g1 = readBits(b, gBase + e1i * cb, cb);
  var b0 = readBits(b, bBase + e0i * cb, cb);
  var b1 = readBits(b, bBase + e1i * cb, cb);
  var a0 = 255u;
  var a1v = 255u;
  if (ab > 0u) {
    a0 = readBits(b, aBase + e0i * ab, ab);
    a1v = readBits(b, aBase + e1i * ab, ab);
  }

  let cbEff = cb + epb + spb;
  let abEff = ab + epb;
  if (epb == 1u) {
    let p0 = readBits(b, pBase + e0i, 1u);
    let p1 = readBits(b, pBase + e1i, 1u);
    r0 = (r0 << 1u) | p0; r1 = (r1 << 1u) | p1;
    g0 = (g0 << 1u) | p0; g1 = (g1 << 1u) | p1;
    b0 = (b0 << 1u) | p0; b1 = (b1 << 1u) | p1;
    if (ab > 0u) { a0 = (a0 << 1u) | p0; a1v = (a1v << 1u) | p1; }
  } else if (spb == 1u) {
    let ps = readBits(b, pBase + subset, 1u);
    r0 = (r0 << 1u) | ps; r1 = (r1 << 1u) | ps;
    g0 = (g0 << 1u) | ps; g1 = (g1 << 1u) | ps;
    b0 = (b0 << 1u) | ps; b1 = (b1 << 1u) | ps;
  }

  r0 = unquant(r0, cbEff); r1 = unquant(r1, cbEff);
  g0 = unquant(g0, cbEff); g1 = unquant(g1, cbEff);
  b0 = unquant(b0, cbEff); b1 = unquant(b1, cbEff);
  if (ab > 0u) {
    a0 = unquant(a0, abEff); a1v = unquant(a1v, abEff);
  }

  let isAnchor = (texel == 0u) || (texel == a1) || (texel == a2);
  let i1Bits = select(ib, ib - 1u, isAnchor);
  let i1Pos = idxBase + indexBitOffset(texel, ib, a1, a2);
  let idx1 = readBits(b, i1Pos, i1Bits);
  let w1 = weightFor(idx1, ib);

  var wC = w1;
  var wA = w1;
  if (ib2 > 0u) {
    let idx2Base = idxBase + 16u * ib - 1u;
    let i2Bits = select(ib2, ib2 - 1u, texel == 0u);
    let i2Pos = idx2Base + select(texel * ib2 - 1u, 0u, texel == 0u);
    let idx2 = readBits(b, i2Pos, i2Bits);
    let w2 = weightFor(idx2, ib2);
    if (idxSel == 1u) {
      wC = w2;
      wA = w1;
    } else {
      wC = w1;
      wA = w2;
    }
  }

  var R = interp(r0, r1, wC);
  var G = interp(g0, g1, wC);
  var B = interp(b0, b1, wC);
  var A = select(255u, interp(a0, a1v, wA), ab > 0u);

  if (rot == 1u) { let tmp = A; A = R; R = tmp; }
  else if (rot == 2u) { let tmp = A; A = G; G = tmp; }
  else if (rot == 3u) { let tmp = A; A = B; B = tmp; }

  textureStore(outTex, vec2<i32>(gid.xy), vec4<f32>(f32(R), f32(G), f32(B), f32(A)) / 255.0);
}
`,vf=`
struct Params { outWidth: u32, outHeight: u32, blocksX: u32, _pad: u32 };
@group(0) @binding(0) var<storage, read> blocks: array<vec4<u32>>;
@group(0) @binding(1) var outTex: texture_storage_2d<rgba16float, write>;
@group(0) @binding(2) var<uniform> p: Params;

const PART2 = array<u32, 32>(
  0xccccu, 0x8888u, 0xeeeeu, 0xecc8u, 0xc880u, 0xfeecu, 0xfec8u, 0xec80u,
  0xc800u, 0xffecu, 0xfe80u, 0xe800u, 0xffe8u, 0xff00u, 0xfff0u, 0xf000u,
  0xf710u, 0x008eu, 0x7100u, 0x08ceu, 0x008cu, 0x7310u, 0x3100u, 0x8cceu,
  0x088cu, 0x3110u, 0x6666u, 0x366cu, 0x17e8u, 0x0ff0u, 0x718eu, 0x399cu
);

const ANCHOR2 = array<u32, 32>(
  15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,
  15u, 2u, 8u, 2u, 2u, 8u, 8u,15u, 2u, 8u, 2u, 2u, 8u, 8u, 2u, 2u
);

const W3 = array<u32, 8>(0u, 9u, 18u, 27u, 37u, 46u, 55u, 64u);
const W4 = array<u32, 16>(0u, 4u, 9u, 13u, 17u, 21u, 26u, 30u, 34u, 38u, 43u, 47u, 51u, 55u, 60u, 64u);

fn rb(b: vec4<u32>, pos: u32, count: u32) -> u32 {
  if (count == 0u) { return 0u; }
  let wIdx = pos >> 5u;
  let bit = pos & 31u;
  let mask = (1u << count) - 1u;
  let lo = select(select(b.x, b.y, wIdx == 1u), select(b.z, b.w, wIdx == 3u), wIdx >= 2u);
  if (bit + count <= 32u) { return (lo >> bit) & mask; }
  let hiIdx = wIdx + 1u;
  let hi = select(select(b.x, b.y, hiIdx == 1u), select(b.z, b.w, hiIdx == 3u), hiIdx >= 2u);
  return ((lo >> bit) | (hi << (32u - bit))) & mask;
}

fn rbit(b: vec4<u32>, pos: u32) -> u32 { return rb(b, pos, 1u); }

fn revBits(v: u32, n: u32) -> u32 {
  var r = 0u;
  for (var i = 0u; i < n; i++) {
    r = (r << 1u) | ((v >> i) & 1u);
  }
  return r;
}

fn signExt(v: u32, bits: u32) -> i32 {
  let sh = 32u - bits;
  return bitcast<i32>(v << sh) >> sh;
}

fn unquantU(v: u32, prec: u32) -> u32 {
  if (prec >= 15u) { return v; }
  if (v == 0u) { return 0u; }
  if (v == ((1u << prec) - 1u)) { return 0xffffu; }
  return ((v << 16u) + 0x8000u) >> prec;
}

fn f16ToF32(h: u32) -> f32 {
  let v = unpack2x16float(h & 0xffffu);
  return v.x;
}

fn finishU(v: u32) -> f32 {
  let h = (v * 31u) >> 6u;
  return f16ToF32(min(h, 0x7bffu));
}

fn decodeBC6H(b: vec4<u32>, texels: vec4<u32>) -> vec3<f32> {
  let m2 = b.x & 3u;
  let m5 = b.x & 31u;
  var twoSub = true;
  var prec = 10u;
  var dBits = vec3<u32>(5u);
  var transformed = true;
  var rw = array<u32, 4>(0u, 0u, 0u, 0u);
  var gw = array<u32, 4>(0u, 0u, 0u, 0u);
  var bw = array<u32, 4>(0u, 0u, 0u, 0u);
  var part = 0u;

  if (m2 == 0u) {
    // Mode 1: 10.5.5.5
    prec = 10u; dBits = vec3<u32>(5u, 5u, 5u);
    rw[0] = rb(b, 5u, 10u);
    gw[0] = rb(b, 15u, 10u);
    bw[0] = rb(b, 25u, 10u);
    rw[1] = rb(b, 35u, 5u);
    gw[1] = rb(b, 45u, 5u);
    bw[1] = rb(b, 55u, 5u);
    rw[2] = rb(b, 65u, 5u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 2u) << 4u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 3u) << 4u);
    rw[3] = rb(b, 71u, 5u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 40u) << 4u);
    bw[3] = rbit(b, 50u) | (rbit(b, 60u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u) | (rbit(b, 4u) << 4u);
    part = rb(b, 77u, 5u);
  } else if (m2 == 1u) {
    // Mode 2: 7.6.6.6
    prec = 7u; dBits = vec3<u32>(6u, 6u, 6u);
    rw[0] = rb(b, 5u, 7u);
    gw[0] = rb(b, 15u, 7u);
    bw[0] = rb(b, 25u, 7u);
    rw[1] = rb(b, 35u, 6u);
    gw[1] = rb(b, 45u, 6u);
    bw[1] = rb(b, 55u, 6u);
    rw[2] = rb(b, 65u, 6u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 24u) << 4u) | (rbit(b, 2u) << 5u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 14u) << 4u) | (rbit(b, 22u) << 5u);
    rw[3] = rb(b, 71u, 6u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 3u) << 4u) | (rbit(b, 4u) << 5u);
    bw[3] = rbit(b, 12u) | (rbit(b, 13u) << 1u) | (rbit(b, 23u) << 2u) | (rbit(b, 32u) << 3u) | (rbit(b, 34u) << 4u) | (rbit(b, 33u) << 5u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 2u) {
    // Mode 3: 11.5.4.4
    prec = 11u; dBits = vec3<u32>(5u, 4u, 4u);
    rw[0] = rb(b, 5u, 10u) | (rbit(b, 40u) << 10u);
    gw[0] = rb(b, 15u, 10u) | (rbit(b, 49u) << 10u);
    bw[0] = rb(b, 25u, 10u) | (rbit(b, 59u) << 10u);
    rw[1] = rb(b, 35u, 5u);
    gw[1] = rb(b, 45u, 4u);
    bw[1] = rb(b, 55u, 4u);
    rw[2] = rb(b, 65u, 5u);
    gw[2] = rb(b, 41u, 4u);
    bw[2] = rb(b, 61u, 4u);
    rw[3] = rb(b, 71u, 5u);
    gw[3] = rb(b, 51u, 4u);
    bw[3] = rbit(b, 50u) | (rbit(b, 60u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 6u) {
    // Mode 4: 11.4.5.4
    prec = 11u; dBits = vec3<u32>(4u, 5u, 4u);
    rw[0] = rb(b, 5u, 10u) | (rbit(b, 39u) << 10u);
    gw[0] = rb(b, 15u, 10u) | (rbit(b, 50u) << 10u);
    bw[0] = rb(b, 25u, 10u) | (rbit(b, 59u) << 10u);
    rw[1] = rb(b, 35u, 4u);
    gw[1] = rb(b, 45u, 5u);
    bw[1] = rb(b, 55u, 4u);
    rw[2] = rb(b, 65u, 4u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 75u) << 4u);
    bw[2] = rb(b, 61u, 4u);
    rw[3] = rb(b, 71u, 4u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 40u) << 4u);
    bw[3] = rbit(b, 69u) | (rbit(b, 60u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 10u) {
    // Mode 5: 11.4.4.5
    prec = 11u; dBits = vec3<u32>(4u, 4u, 5u);
    rw[0] = rb(b, 5u, 10u) | (rbit(b, 39u) << 10u);
    gw[0] = rb(b, 15u, 10u) | (rbit(b, 49u) << 10u);
    bw[0] = rb(b, 25u, 10u) | (rbit(b, 60u) << 10u);
    rw[1] = rb(b, 35u, 4u);
    gw[1] = rb(b, 45u, 4u);
    bw[1] = rb(b, 55u, 5u);
    rw[2] = rb(b, 65u, 4u);
    gw[2] = rb(b, 41u, 4u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 40u) << 4u);
    rw[3] = rb(b, 71u, 4u);
    gw[3] = rb(b, 51u, 4u);
    bw[3] = rbit(b, 50u) | (rbit(b, 69u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u) | (rbit(b, 75u) << 4u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 14u) {
    // Mode 6: 9.5.5.5
    prec = 9u; dBits = vec3<u32>(5u, 5u, 5u);
    rw[0] = rb(b, 5u, 9u);
    gw[0] = rb(b, 15u, 9u);
    bw[0] = rb(b, 25u, 9u);
    rw[1] = rb(b, 35u, 5u);
    gw[1] = rb(b, 45u, 5u);
    bw[1] = rb(b, 55u, 5u);
    rw[2] = rb(b, 65u, 5u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 24u) << 4u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 14u) << 4u);
    rw[3] = rb(b, 71u, 5u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 40u) << 4u);
    bw[3] = rbit(b, 50u) | (rbit(b, 60u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u) | (rbit(b, 34u) << 4u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 18u) {
    // Mode 7: 8.6.5.5
    prec = 8u; dBits = vec3<u32>(6u, 5u, 5u);
    rw[0] = rb(b, 5u, 8u);
    gw[0] = rb(b, 15u, 8u);
    bw[0] = rb(b, 25u, 8u);
    rw[1] = rb(b, 35u, 6u);
    gw[1] = rb(b, 45u, 5u);
    bw[1] = rb(b, 55u, 5u);
    rw[2] = rb(b, 65u, 6u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 24u) << 4u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 14u) << 4u);
    rw[3] = rb(b, 71u, 6u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 13u) << 4u);
    bw[3] = rbit(b, 50u) | (rbit(b, 60u) << 1u) | (rbit(b, 23u) << 2u) | (rbit(b, 33u) << 3u) | (rbit(b, 34u) << 4u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 22u) {
    // Mode 8: 8.5.6.5
    prec = 8u; dBits = vec3<u32>(5u, 6u, 5u);
    rw[0] = rb(b, 5u, 8u);
    gw[0] = rb(b, 15u, 8u);
    bw[0] = rb(b, 25u, 8u);
    rw[1] = rb(b, 35u, 5u);
    gw[1] = rb(b, 45u, 6u);
    bw[1] = rb(b, 55u, 5u);
    rw[2] = rb(b, 65u, 5u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 24u) << 4u) | (rbit(b, 23u) << 5u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 14u) << 4u);
    rw[3] = rb(b, 71u, 5u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 40u) << 4u) | (rbit(b, 33u) << 5u);
    bw[3] = rbit(b, 13u) | (rbit(b, 60u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u) | (rbit(b, 34u) << 4u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 26u) {
    // Mode 9: 8.5.5.6
    prec = 8u; dBits = vec3<u32>(5u, 5u, 6u);
    rw[0] = rb(b, 5u, 8u);
    gw[0] = rb(b, 15u, 8u);
    bw[0] = rb(b, 25u, 8u);
    rw[1] = rb(b, 35u, 5u);
    gw[1] = rb(b, 45u, 5u);
    bw[1] = rb(b, 55u, 6u);
    rw[2] = rb(b, 65u, 5u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 24u) << 4u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 14u) << 4u) | (rbit(b, 23u) << 5u);
    rw[3] = rb(b, 71u, 5u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 40u) << 4u);
    bw[3] = rbit(b, 50u) | (rbit(b, 13u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u) | (rbit(b, 34u) << 4u) | (rbit(b, 33u) << 5u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 30u) {
    // Mode 10: 6.6.6.6 (untransformed!)
    prec = 6u; transformed = false;
    rw[0] = rb(b, 5u, 6u);
    gw[0] = rb(b, 15u, 6u);
    bw[0] = rb(b, 25u, 6u);
    rw[1] = rb(b, 35u, 6u);
    gw[1] = rb(b, 45u, 6u);
    bw[1] = rb(b, 55u, 6u);
    rw[2] = rb(b, 65u, 6u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 24u) << 4u) | (rbit(b, 21u) << 5u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 14u) << 4u) | (rbit(b, 22u) << 5u);
    rw[3] = rb(b, 71u, 6u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 11u) << 4u) | (rbit(b, 31u) << 5u);
    bw[3] = rbit(b, 12u) | (rbit(b, 13u) << 1u) | (rbit(b, 23u) << 2u) | (rbit(b, 32u) << 3u) | (rbit(b, 34u) << 4u) | (rbit(b, 33u) << 5u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 3u) {
    // Mode 11: 10.10 (1 subset, untransformed)
    twoSub = false; transformed = false; prec = 10u;
    rw[0] = rb(b, 5u, 10u);
    gw[0] = rb(b, 15u, 10u);
    bw[0] = rb(b, 25u, 10u);
    rw[1] = rb(b, 35u, 10u);
    gw[1] = rb(b, 45u, 10u);
    bw[1] = rb(b, 55u, 10u);
  } else if (m5 == 7u) {
    // Mode 12: 11.9 (1 subset)
    twoSub = false; prec = 11u; dBits = vec3<u32>(9u, 9u, 9u);
    rw[0] = rb(b, 5u, 10u) | (rbit(b, 44u) << 10u);
    gw[0] = rb(b, 15u, 10u) | (rbit(b, 54u) << 10u);
    bw[0] = rb(b, 25u, 10u) | (rbit(b, 64u) << 10u);
    rw[1] = rb(b, 35u, 9u);
    gw[1] = rb(b, 45u, 9u);
    bw[1] = rb(b, 55u, 9u);
  } else if (m5 == 11u) {
    // Mode 13: 12.8 (1 subset)
    twoSub = false; prec = 12u; dBits = vec3<u32>(8u, 8u, 8u);
    rw[0] = rb(b, 5u, 10u) | (revBits(rb(b, 43u, 2u), 2u) << 10u);
    gw[0] = rb(b, 15u, 10u) | (revBits(rb(b, 53u, 2u), 2u) << 10u);
    bw[0] = rb(b, 25u, 10u) | (revBits(rb(b, 63u, 2u), 2u) << 10u);
    rw[1] = rb(b, 35u, 8u);
    gw[1] = rb(b, 45u, 8u);
    bw[1] = rb(b, 55u, 8u);
  } else if (m5 == 15u) {
    // Mode 14: 16.4 (1 subset)
    twoSub = false; prec = 16u; dBits = vec3<u32>(4u, 4u, 4u);
    rw[0] = rb(b, 5u, 10u) | (revBits(rb(b, 39u, 6u), 6u) << 10u);
    gw[0] = rb(b, 15u, 10u) | (revBits(rb(b, 49u, 6u), 6u) << 10u);
    bw[0] = rb(b, 25u, 10u) | (revBits(rb(b, 59u, 6u), 6u) << 10u);
    rw[1] = rb(b, 35u, 4u);
    gw[1] = rb(b, 45u, 4u);
    bw[1] = rb(b, 55u, 4u);
  } else {
    return vec3<f32>(0.0);
  }

  let pMask = (1u << prec) - 1u;
  if (transformed) {
    let nEp = select(2u, 4u, twoSub);
    for (var i = 1u; i < nEp; i++) {
      rw[i] = u32(i32(rw[0]) + signExt(rw[i], dBits.x)) & pMask;
      gw[i] = u32(i32(gw[0]) + signExt(gw[i], dBits.y)) & pMask;
      bw[i] = u32(i32(bw[0]) + signExt(bw[i], dBits.z)) & pMask;
    }
  }
  let nEp = select(2u, 4u, twoSub);
  for (var i = 0u; i < nEp; i++) {
    rw[i] = unquantU(rw[i], prec);
    gw[i] = unquantU(gw[i], prec);
    bw[i] = unquantU(bw[i], prec);
  }

  let anchor = select(16u, ANCHOR2[part], twoSub);
  let idxBase = select(65u, 82u, twoSub);
  let idxBits = select(4u, 3u, twoSub);
  var sum = vec3<f32>(0.0);
  for (var k = 0u; k < 4u; k++) {
    let t = texels[k];
    let sub = select(0u, (PART2[part] >> t) & 1u, twoSub);
    let isAnc = (t == 0u) || (t == anchor);
    var off = t * idxBits;
    if (t > 0u) { off -= 1u; }
    if (twoSub && t > anchor) { off -= 1u; }
    let idx = rb(b, idxBase + off, select(idxBits, idxBits - 1u, isAnc));
    let w = select(W4[idx], W3[idx], twoSub);
    let e0 = sub * 2u;
    let e1 = e0 + 1u;
    let r = ((64u - w) * rw[e0] + w * rw[e1] + 32u) >> 6u;
    let g = ((64u - w) * gw[e0] + w * gw[e1] + 32u) >> 6u;
    let bl = ((64u - w) * bw[e0] + w * bw[e1] + 32u) >> 6u;
    sum += vec3<f32>(finishU(r), finishU(g), finishU(bl));
  }
  return sum * 0.25;
}

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= p.outWidth || gid.y >= p.outHeight) { return; }
  // Each output pixel averages a 2x2 quad inside a single 4x4 BC6H block!
  let bx = gid.x >> 1u;
  let by = gid.y >> 1u;
  let b = blocks[by * p.blocksX + bx];
  let qx = (gid.x & 1u) << 1u;
  let qy = (gid.y & 1u) << 1u;
  let t0 = (qy << 2u) | qx;
  let texels = vec4<u32>(t0, t0 + 1u, t0 + 4u, t0 + 5u);
  let rgb = decodeBC6H(b, texels);
  textureStore(outTex, vec2<i32>(gid.xy), vec4<f32>(rgb, 1.0));
}
`,yf=new WeakMap;function bf(e,t){let n=yf.get(e);if(n||(n={},yf.set(e,n)),!n[t]){let r=t===`bc5`?gf:t===`bc7`?_f:vf,i=e.createShaderModule({label:`bc-decode-${t}`,code:r});n[t]=e.createComputePipelineAsync({label:`bc-decode-${t}-pipe`,layout:`auto`,compute:{module:i,entryPoint:`main`}})}return n[t]}async function xf(e,t,n,r){let i=await bf(e,t),a=i.getBindGroupLayout(0);if(t===`bc6h`){let t=n[0],r=Math.max(1,t.width>>1),o=Math.max(1,t.height>>1),s=Math.ceil(t.width/4),c=e.createTexture({label:`bc6h-decoded-${r}x${o}`,size:[r,o,1],mipLevelCount:1,format:`rgba16float`,usage:hf.TEXTURE_BINDING|hf.STORAGE_BINDING}),l=e.createBuffer({size:t.data.byteLength,usage:mf.STORAGE|mf.COPY_DST});e.queue.writeBuffer(l,0,t.data);let u=e.createBuffer({size:16,usage:mf.UNIFORM|mf.COPY_DST});e.queue.writeBuffer(u,0,new Uint32Array([r,o,s,0]));let d=e.createBindGroup({layout:a,entries:[{binding:0,resource:{buffer:l}},{binding:1,resource:c.createView()},{binding:2,resource:{buffer:u}}]}),f=e.createCommandEncoder({label:`bc6h-decode`}),p=f.beginComputePass();return p.setPipeline(i),p.setBindGroup(0,d),p.dispatchWorkgroups(Math.ceil(r/8),Math.ceil(o/8),1),p.end(),e.queue.submit([f.finish()]),l.destroy(),u.destroy(),{gpuTexture:c,width:r,height:o,format:`rgba16float`,mipLevelCount:1}}let o=r&&n.length>1?1:0,s=n.slice(o),c=s[0].width,l=s[0].height,u=t===`bc7`,d=e.createTexture({label:`${t}-decoded-${c}x${l}`,size:[c,l,1],mipLevelCount:s.length,format:`rgba8unorm`,usage:hf.TEXTURE_BINDING|hf.STORAGE_BINDING|(u?hf.COPY_SRC:0)}),f=[],p=e.createCommandEncoder({label:`${t}-decode-chain`}),m=p.beginComputePass();m.setPipeline(i);for(let t=0;t<s.length;t++){let n=s[t],r=Math.ceil(n.width/4),i=e.createBuffer({size:n.data.byteLength,usage:mf.STORAGE|mf.COPY_DST});e.queue.writeBuffer(i,0,n.data);let o=e.createBuffer({size:16,usage:mf.UNIFORM|mf.COPY_DST});e.queue.writeBuffer(o,0,new Uint32Array([n.width,n.height,r,0])),f.push(i,o);let c=e.createBindGroup({layout:a,entries:[{binding:0,resource:{buffer:i}},{binding:1,resource:d.createView({baseMipLevel:t,mipLevelCount:1})},{binding:2,resource:{buffer:o}}]});m.setBindGroup(0,c),m.dispatchWorkgroups(Math.ceil(n.width/8),Math.ceil(n.height/8),1)}m.end();let h=d,g=`rgba8unorm`;if(u){let t=e.createTexture({label:`bc7-srgb-${c}x${l}`,size:[c,l,1],mipLevelCount:s.length,format:`rgba8unorm-srgb`,usage:hf.TEXTURE_BINDING|hf.COPY_DST});for(let e=0;e<s.length;e++){let n=s[e];p.copyTextureToTexture({texture:d,mipLevel:e},{texture:t,mipLevel:e},[n.width,n.height,1])}h=t,g=`rgba8unorm-srgb`}e.queue.submit([p.finish()]),h!==d&&d.destroy();for(let e of f)e.destroy();return{gpuTexture:h,width:c,height:l,format:g,mipLevelCount:s.length}}var Sf=new sf,Cf=new Map([[141,Et],[143,Nt],[146,mt]]),wf=!0,Tf=null;function Ef(e){wf=!Es&&e.hasFeature(`texture-compression-bc`),Tf=e.backend.device??null}async function Df(e){let t=`./textures/`+e+`.ktx2`,[n]=await Promise.all([fetch(t).then(e=>{if(!e.ok)throw Error(`読込エラー `+t);return e.arrayBuffer()}),Sf.init()]),r=pf(new Uint8Array(n)),{pixelWidth:i,pixelHeight:a,vkFormat:o}=r,s=Cf.get(o);if(!s||r.supercompressionScheme!==2)throw Error(`未対応のKTX2形式 `+e);let c=o===143,l=r.levels.map(({levelData:t,uncompressedByteLength:n},r)=>{let o=Math.max(1,i>>r),s=Math.max(1,a>>r),c=16*Math.ceil(o/4)*Math.ceil(s/4);if(n!==c)throw Error(`KTX2ブロック数エラー `+e);let l=Sf.decode(t,c);if(l.length!==c)throw Error(`KTX2展開エラー `+e);return{data:l,width:o,height:s}});if(!wf&&Tf){let t=await xf(Tf,o===141?`bc5`:c?`bc6h`:`bc7`,l,Ts||!wf),n=new Je(t.gpuTexture);n.image={width:t.width,height:t.height},n.name=e,n.colorSpace=c?je:o===146?Ct:``,n.wrapS=Ee,n.generateMipmaps=!1,n.flipY=!1,c?(n.minFilter=Ye,n.magFilter=Ye):(n.wrapT=Ee,n.minFilter=t.mipLevelCount>1?kt:Ye,n.magFilter=Ye,n.anisotropy=Ts?4:8);let r=n.dispose.bind(n);return n.dispose=()=>{t.gpuTexture.destroy(),r()},n}let u=new jt(l,i,a,s);return u.name=e,u.colorSpace=c?je:o===146?Ct:``,u.wrapS=Ee,c?u.minFilter=Ye:(u.wrapT=Ee,u.anisotropy=8),u.needsUpdate=!0,u}var Of=72,kf=172,Af=26,jf=200;function Mf(e,t,n){let r=document.getElementById(`perf`),i=document.getElementById(`toggleStats`),a=document.querySelector(`#pixelRatio`),o=m.pixelKey;try{a.value=localStorage.getItem(o)??``}catch{}a.selectedIndex<0&&(a.selectedIndex=0),a.onchange=()=>{n();try{localStorage.setItem(o,a.value)}catch{}};let s=document.getElementById(`perfFps`),c=document.getElementById(`perfMode`),l=document.getElementById(`perfFrame`),u=document.getElementById(`perfGpu`),d=document.getElementById(`perfCpu`),f=document.getElementById(`perfDraws`),p=document.getElementById(`perfHeapRow`),h=document.getElementById(`perfHeap`),g=document.getElementById(`perfRes`),_=document.getElementById(`perfRef60`),v=document.getElementById(`perfFill`),y=document.getElementById(`perfLine`),b=e.backend,x=!!b.trackTimestamp,S=performance.memory;S||(p.hidden=!0,h.hidden=!0);let C=t,w=!1,T=!0,E=0,D=0,O=0,k=0,A=0,ee=0,j=null,te=!1,ne=0,M=0,re=new Float32Array(Of),ie=0,ae=0;function oe(){document.body.classList.toggle(`perf`,C),r.setAttribute(`aria-hidden`,String(!C)),i.setAttribute(`aria-expanded`,String(C)),x&&(b.trackTimestamp=C),C||(k=0,A=0,ee=0,D=0)}oe();function se(e){return e>=1e6?(e/1e6).toFixed(2)+`M`:e>=1e3?Math.round(e/1e3)+`K`:String(e)}function ce(e,t){let n=(Af-Math.min(24,16.67/e*23)).toFixed(1);if(_.setAttribute(`y1`,n),_.setAttribute(`y2`,n),ae<2)return;let r=kf/71,i=Of-ae,a=[];for(let t=0;t<ae;t++){let n=(ie-ae+t+Of)%Of,o=re[n],s=((i+t)*r).toFixed(1),c=(Af-Math.max(1,Math.min(24.5,o/e*23))).toFixed(1);a.push(`${s},${c}`)}let o=a.join(` `),s=(i*r).toFixed(1),c=kf.toFixed(1);y.setAttribute(`points`,o),v.setAttribute(`points`,`${s},${Af} ${o} ${c},${Af}`);let l=t>25?`#f57c5e`:t>17.5?`#ffce91`:`#85dba0`,u=t>25?`#f57c5e28`:t>17.5?`#ffce9128`:`#85dba028`;y.setAttribute(`stroke`,l),v.setAttribute(`fill`,u)}function le(t){let n=k>0?A/k:0,r=k>0?ee/k:0,i=n>0?1e3/n:0;s.textContent=i>0?`${Math.round(i)} FPS`:`-- FPS`;let a=w?Eo.value?` · SSR`:` · Planar`:``;c.textContent=`WebGPU · TRAA`+a,l.textContent=n>0?`${n.toFixed(1)} ms`:`—`,u.textContent=j===null?`—`:`${j.toFixed(2)} ms`,d.textContent=`${r.toFixed(2)} ms`,f.textContent=`${ne} / ${se(M)}`,S&&(h.textContent=`${(S.usedJSHeapSize/1048576).toFixed(0)} MiB`);let o=e.domElement.width,p=e.domElement.height,m=o/(window.visualViewport?.width??innerWidth);g.textContent=`${o}×${p} · ${m.toFixed(2)}×`;let _=33.4;for(let e=0;e<ae;e++){let t=re[(ie-ae+e+Of)%Of];t>_&&(_=t)}ce(Math.min(66.7,_*1.15),n),k=0,A=0,ee=0,O=t}return{get pixelRatio(){return Number(a.value)},setVisible(e){C=e,oe()},toggle(){return C=!C,oe(),C},setFuture(e){w=e},begin(t){if(C){if(D>0){let e=t-D;e>0&&e<500&&(A+=e,k++,re[ie]=e,ie=(ie+1)%Of,ae<Of&&ae++)}D=t,E=performance.now(),T=e.info.autoReset,e.info.autoReset=!1,e.info.reset()}},end(t){C&&(ee+=performance.now()-E,ne=e.info.render.drawCalls,M=e.info.render.triangles,e.info.autoReset=T,x&&!te&&(te=!0,e.resolveTimestampsAsync(`render`).then(e=>{typeof e==`number`&&Number.isFinite(e)&&e>=0&&(j=j===null?e:j*.8+e*.2)}).catch(()=>{}).finally(()=>{te=!1})),t-O>=jf&&le(t))}}}function Nf(e,t,n,r,i,a,o){return Mn(()=>{let s=W(n,t(e)),c=W(r,t(e)),l=e.sub(.5).mul(K(1.78,1)),u=q(0,Tn(s.a,c.a)),d=Bt(u.mul(-.117)).oneMinus(),f=In(l),p=W(i,l.mul(.59).add(K(o.mul(.04),o.mul(.012)))).r,m=W(i,l.mul(2.8).sub(K(o.mul(.02),o.mul(.1)))).r,h=J(U(-.28),U(1.31),a),g=d.oneMinus().mul(.72).add(f.mul(.18)).add(p.sub(.5).mul(.22)).add(m.sub(.5).mul(.085)).add(.045),_=h.sub(g),v=G(-.145,.145,_),y=Bt(Y(_).mul(-16)),b=Bt(Y(_).mul(-66)),x=K(.5).sub(e).mul(y.mul(.041).add(b.mul(.018))).mul(p.add(.8)),S=W(n,t(e.add(x))).rgb,C=W(r,t(e.sub(x))).rgb,w=J(S,C,v).toVar();w.r.assign(J(w.r,s.r,y.mul(.43).mul(v.oneMinus()))),w.b.assign(J(w.b,c.b,y.mul(.43).mul(v))),w.addAssign(H(1,.68,.27).mul(y.mul(.41).add(b.mul(.51))).mul(U(.22).add(m.mul(.8)))),w.addAssign(H(.055,.081,.093).mul($n(a.mul(Math.PI))).mul(p.add(.65)));let T=Xn(q(w,H(0)));return cn(T,1)})()}var Pf=ur(`
fn stationGap(depth: texture_2d<f32>, uv: vec2f, z: f32) -> f32 {
  let size = vec2f(textureDimensions(depth));
  let pixel = clamp(floor(vec2f(uv.x, 1.0 - uv.y) * size), vec2f(0.0), size - 1.0);
  return -textureLoad(depth, vec2i(pixel), 0).r - z;
}`),Ff=Vt(`
fn traceWater(depth: texture_2d<f32>, origin: vec3f, dir: vec3f, scale: vec2f) -> vec3f {
  var last = 0.0;
  var inFront = true;
  for (var i = 0; i < 40; i += 2) {
    let j = vec2f(f32(i)) + vec2f(1.0, 2.0);
    let t = 0.018 + j * (0.042 + j * (0.011 + j * 0.00062));
    let a = origin + dir * t.x;
    let b = origin + dir * t.y;
    let ua = a.xy * scale / max(-a.z, 0.05) + 0.5;
    let ub = b.xy * scale / max(-b.z, 0.05) + 0.5;
    let da = stationGap(depth, ua, a.z);
    let db = stationGap(depth, ub, b.z);
    if (a.z >= -0.05 || any(ua < vec2f(0)) || any(ua > vec2f(1))) { break; }
    let validB = b.z < -0.05 && all(ub >= vec2f(0)) && all(ub <= vec2f(1));
    let first = inFront && da >= 0.0;
    if (first || (da < 0.0 && validB && db >= 0.0)) {
      var lo = select(t.x, last, first);
      var hi = select(t.y, t.x, first);
      var uv = select(ub, ua, first);
      var delta = select(db, da, first);
      for (var k = 0; k < 5; k++) {
        let mid = (lo + hi) * 0.5;
        let p = origin + dir * mid;
        let q = p.xy * scale / -p.z + 0.5;
        let d = stationGap(depth, q, p.z);
        if (d >= 0.0) {
          hi = mid;
          uv = q;
          delta = d;
        } else {
          lo = mid;
        }
      }
      let thickness = 0.04 - (origin.z + dir.z * hi) * 0.012;
      if (delta < thickness) {
        let edge = min(uv, 1.0 - uv);
        let fade = smoothstep(0.003, 0.054, min(edge.x, edge.y));
        return vec3f(uv, fade * (1.0 - smoothstep(thickness * 0.24, thickness, delta)));
      }
    }
    if (!validB) { break; }
    inFront = db < 0.0;
    last = t.y;
  }
  return vec3f(0);
}`,[Pf]);function If(e){let t=[],n=[],r=(e,t,n,r,i)=>new St(new B(e,i,t),new B(n,i,r));for(let e=3-g;e<(m.terminal?.bufferZ??g)-3;e+=3){let n=m.splitNorth&&e>=m.splitNorth.from?m.splitNorth.half:0,i=e>=u||e<-u?[[yo[0],-n],[n,yo[1]]]:vo;for(let[n,a]of i)t.push(r(n,e,a,e+3,mo))}let{width:i,height:a,data:o}=e.image;if(!o)throw Error(`水たまりのマスクを読み込めません`);for(let e=0;e<a;e+=48)for(let t=0;t<i;t+=i/2){let s=i,c=-1;for(let n=e;n<Math.min(a,e+48);n++)for(let e=t;e<t+i/2;e++)o[n*i+e]<123||(e<s&&(s=e),e>c&&(c=e));s<=c&&n.push(r(((s-1)/i-.5)*xo,((e-1)/a-.5)*So,((c+2)/i-.5)*xo,((e+49)/a-.5)*So,Co))}let s=new Le,c=new Ne,l=new B,d=He.smoothstep;return(e,r,i,a)=>{let o=i===mo;e.updateMatrixWorld(),c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.setFromProjectionMatrix(c,tt,e.reversedDepth);let u=c.elements,f=e.projectionMatrix.elements[0],p=e.projectionMatrix.elements[5],m=1/Math.hypot(1,1/f,1/p),h=1,g=-1,_=-1,v=1;for(let r of o?t:n){if(!s.intersectsBox(r))continue;let t=r.distanceToPoint(e.position),n=(o?1:.33)*.093*Math.SQRT1_2+.03312;if(!o)for(let e of Fo)a-e.z>=1.68||(l.set(e.x,i,e.y),n+=.1872*Math.exp(-6*Math.max(0,r.distanceToPoint(l)-1.52)));let c=2*n*(1-.83*d(t,6,25)),y=c/Math.max(m-c,.001),b=y*Math.hypot(f,1),x=y*Math.hypot(p,1);for(let e=0;e<4;e++){let t=e&1?r.min.x:r.max.x,n=e&2?r.min.z:r.max.z,a=u[3]*t+u[7]*i+u[11]*n+u[15];if(a<=0){h=v=-1,g=_=1;break}let o=(u[0]*t+u[4]*i+u[8]*n+u[12])/a,s=(u[1]*t+u[5]*i+u[9]*n+u[13])/a;h=Math.min(h,o-b),g=Math.max(g,o+b),v=Math.min(v,s-x),_=Math.max(_,s+x)}if(h<=-1&&g>=1&&_>=1&&v<=-1)break}if(g<=h||_<=v)return!1;let y=Math.max(0,Math.floor((h+1)*r.width*.5)-2),b=Math.max(0,Math.floor((1-_)*r.height*.5)-2),x=Math.min(r.width,Math.ceil((g+1)*r.width*.5)+2),S=Math.min(r.height,Math.ceil((1-v)*r.height*.5)+2);return r.scissor.set(y,b,x-y,S-b),r.scissorTest=!0,!0}}function Lf(e,t){let n,r,i=new De,a=new Ke(1,1,{format:vt,type:nt}),o=a.clone();return{track:a,puddle:o,trackMirror:W(a.texture),puddleMirror:W(o.texture),draw(t,s,c,l){if(Eo.value)return;let u=n??=If(e);if(!r||r.scene!==s){let e=[],t=[];s.traverse(n=>{if(n.userData.underwater)t.push(n);else if(n instanceof V&&n.material instanceof Ws){let t=n.geometry.boundingBox,r=n.material.userData.organic?.07:0,i=n instanceof st||!t?-1/0:t.min.y-r,a=n.material.getReflection(!1),o=i<.008?n.material.getReflection(!0):null;e.push({mesh:n,base:n.material,refl:a,clipped:o,minY:i})}}),r={scene:s,items:e,underwater:t}}let d=[];for(let e of r.underwater)e.visible&&(e.visible=!1,d.push(e));i.copy(c,!1),i.coordinateSystem=c.coordinateSystem,i._reversedDepth=c._reversedDepth;let f=c.quaternion;i.quaternion.set(-f.x,f.y,-f.z,f.w);function p(e,n){if(i.position.y=2*e-c.position.y,u(i,n,e,l)){To.value=e;for(let t of r.items)t.mesh.material=t.clipped&&t.minY<e?t.clipped:t.refl;t.setRenderTarget(n),t.render(s,i)}}try{p(mo,a),p(Co,o)}finally{To.value=-1e3;for(let e of r.items)e.mesh.material=e.base;for(let e of d)e.visible=!0}}}}function Rf(e){let{st:t,point:n,depth:r,contact:i,rtUV:a,cameraWorld:o,projScale:s,sunDir:c,shadowTex:d,worldToSun:f,time:p,erosion:h,bank:_,waves:v,steps:y,trackMirror:b,puddleMirror:x,stationProbe:S,dry:C}=e,w=U(0),{waterSlope:T,caustic:E}=Bo(v,y,p),D=H(wo.x,wo.y,wo.z),O=Pn(o),k=gn(O),A=K(.5).div(s),ee=e=>e.xy.mul(A).div(q(e.z.negate(),.001)).add(.5),j=e=>{let t=f.mul(cn(e,1)).xyz.toVar();return d.sample(K(t.x,t.y.oneMinus())).compare(t.z).mul(As(e))},te=Mn(([e,t])=>{let n=H(0).toVar(),i=U(0).toVar();nr(t.y.greaterThan(0),()=>{let o=Ff({depth:r,origin:e,dir:H(k.mul(t)),scale:A}).toVar();i.assign(o.z),nr(o.z.greaterThan(0),()=>{n.assign(C.sample(a(o.xy)).level(w).rgb)})});let o=n.toVar();return nr(i.lessThan(1),()=>{let e=wn(S,t,U(.95)).rgb;o.assign(J(e,n,i))}),o});return Mn(()=>{let e=n(t).toVar(),r=H(O.mul(e)).toVar(),s=o.mul(cn(0,0,0,1)).xyz,d=s.add(r),f=d.y.lessThan(mo),p=Lt(d.y.lessThan(ho),U(ho),Lt(f,U(mo),U(Co))),v=p.sub(s.y).div(Tn(r.y,-1e-4)),y=s.add(r.mul(v)),S=y.xz,A=Y(S),ne=Po(_,S),M=m.splitNorth,re=(e,[t,n])=>e.greaterThan(t).and(e.lessThan(n)),ie=re(S.x,yo).and(A.y.lessThan(g-3)).and(S.y.lessThan((m.terminal?.bufferZ??g)-3)).and(vo.map(e=>re(S.x,e)).reduce((e,t)=>e.or(t)).or(A.y.greaterThan(u))),ae=M?ie.and(A.x.greaterThan(M.half).or(S.y.lessThan(M.from))):ie,oe=go?f.and(ae.not()):d.y.lessThan(ho),se=d.y.lessThan(p).and(d.y.greaterThan(-.014)).and(A.x.lessThan(l)).and(A.y.lessThan(u)),ce=Lt(f,Lt(oe.or(ae),U(1),U(0)),Lt(se,G(-.018,.026,ne),U(0))).toVar(),le=t.toVar(),ue=e.toVar(),de=H(0).toVar(),fe=U(0).toVar(),pe=H(0,1,0).toVar(),me=H(0,-1,0).toVar(),N=d.toVar();nr(ce.greaterThan(0),()=>{de.assign(hn(r)),fe.assign(In(s.sub(y)));let e=T(S,f).mul(G(6,25,fe).mul(.83).oneMinus());pe.assign(hn(H(e.x,1,e.y))),nr(f,()=>{me.assign(mn(de,pe,.751));let r=U(.69).div(q(me.y.negate(),.3)),i=J(t,ee(H(k.mul(y.add(me.mul(r)).sub(s)))),.24).add(e.mul(.116)),a=n(i),o=s.add(H(O.mul(a))),c=Tn(i.x,i.y).greaterThan(.001).and(q(i.x,i.y).lessThan(.999));nr(c.and(o.y.lessThan(p)).and(oe.or(re(o.x,[yo[0]-.02,yo[1]+.02]))),()=>{le.assign(i),ue.assign(a),N.assign(o)})})});let P=i(C.sample(a(le)).level(w).rgb,le,ue).toVar(),F=cn(P,q(1,e.z.negate())).toVar();return nr(ce.greaterThan(0),()=>{let t=rn(de,pe),n=H(0).toVar();nr(Eo.or(oe),()=>{n.assign(te(e.mul(v),t))}).Else(()=>{let e=ee(H(k.mul(t.mul(H(1,-1,1))))),r=a(K(e.x,e.y.oneMinus()));n.assign(Lt(f,b.sample(r).level(w).rgb,x.sample(r).level(w).rgb))});let r=Wn(Hn(pe,de.negate()),0,1),i=U(.024).add(zt(r.oneMinus(),4.7).mul(.957)),o=j(y.add(H(0,.019,0))),s=H(0).toVar();nr(f,()=>{let e=Wn(p.sub(N.y),0,Lt(oe,U(5),U(2))),t=E(N.xz.add(c.xz.mul(e).mul(.72))),r=j(N.add(H(0,.045,0))),a=Tn(2.6,t.mul(1.43)).mul(r).mul(G(0,.34,e)),l=P.mul(U(.93).add(a)),u=Bt(D.negate().mul(e).div(q(me.y.negate(),.3))),d=W(h,S.mul(.123)).level(w).r,f=J(H(.009,.153,.205),H(.016,.47,.54),o).mul(J(H(.86,1.17,.83),H(.81,.82,1.17),d)),m=l.mul(u).add(f.mul(u.oneMinus()).mul(U(.74).add(a.mul(.49)))),g=Tn(.94,U(.047).add(i.mul(.86)));s.assign(J(m,n.mul(H(.88,.99,1.04)),g))}).Else(()=>{let e=J(P.mul(H(.53,.59,.61)),n,Tn(.96,U(.25).add(i.mul(.95))));s.assign(J(P,e,ce))});let l=q(Hn(t,c),0);s.addAssign(H(1,.99,.91).mul(o).mul(ce).mul(zt(l,1860).mul(17).add(zt(l,140).mul(.67)))),s.assign(J(s,H(.255,.529,.83),Bt(fe.mul(fe).mul(-45e-6)).oneMinus())),F.assign(cn(s,q(1,e.z.negate().mul(v))))}),F})()}function zf(e,t,n){let r=new Ke(1,1,{depthBuffer:!1}),i=qt(0),a=new Ut;a.depthTest=a.depthWrite=!1,a.transparent=!0,a.blending=5,a.blendSrcAlpha=200,a.blendDstAlpha=201,a.fragmentNode=cn(W(r.texture,un()).rgb,i);let o=new sn(a),s=[];return{background:r,drawPlayer(r){let i=e.autoClear;try{for(let e of r.children)!e.visible||e===n||e instanceof ft||(s.push(e),e.visible=!1);e.autoClear=!1,e.render(r,t)}finally{e.autoClear=i;for(let e of s)e.visible=!0;s.length=0}},composite(t){i.value=1-t;let n=e.autoClear;e.autoClear=!1;try{o.render(e)}finally{e.autoClear=n}}}}function Bf(e,t=!1,n=!1){let r=!n&&e;return new Ke(1,1,{depthBuffer:t,samples:0,format:r?Ie:vt,type:r?Ve:nt})}var Vf=[[0,.5-1/3],[.25,.5-2/3],[-.25,.5-1/9],[.5-1/8,.5-4/9],[.5-5/8,.5-7/9],[.5-3/8,.5-2/9],[.5-7/8,.5-5/9],[.5-1/16,.5-8/9]];function Hf(e,t,n,r,i,a){let o=e.hasFeature(`rg11b10ufloat-renderable`),c=Bf(o,!0,!0);c.depthTexture=new Be(1,1,Ze);let l=[Bf(o),Bf(o)],u=new Ke(1,1,{depthBuffer:!1,samples:0,format:at,type:Ze,minFilter:Re,magFilter:Re}),d=new Ke(1,1,{depthBuffer:!1,samples:0,format:Pe,type:nt,minFilter:Re,magFilter:Re}),f=new Ke(1,1,{depthBuffer:!1,samples:0,format:vt,type:nt,minFilter:Re,magFilter:Re}),p=Array.from({length:5},()=>Bf(o)),h=Bf(o,!1,!0),g=Bf(o,!1,!0),_=Bf(o,!1,!0),v=qt(new Pt),y=qt(new Pt(1,1)),b=qt(new Pt(0,0)),x=qt(new Pt(1,1)),S=qt(new Pt(0,0)),C=qt(new Pt(1,1)),w=qt(new Pt(0,0)),T=qt(new Pt(1,1)),E=qt(t.projectionMatrixInverse),D=qt(new Pt(0,0)),O=qt(1),k=qt(t.matrixWorld),A=qt(Ja.clone()),ee=W(n.sun.shadow.map.depthTexture),j=qt(n.sun.shadow.matrix.clone()),te=a?.root,ne=a&&js(e,a,ee,j),M=te&&zf(e,t,te),re=qt(0),ie=qt(1),ae=qt(new Pt),oe=W(c.texture),se=qt(new B),ce=qt(new Ge),le=qt(new B),ue=new Ge,de=new Ge,fe=new Ne,pe=qt(1),me=new Ne,N=new B,P=qt(0),F=qt(0),he=qt(1.16),ge=qt(N),I=qt(me),L=qt(0),_e=new $e(-1,0,0,0),ve=qt(_e.clone()),ye=e=>K(e.x,e.y.oneMinus()),R=()=>K(un().x,un().y.oneMinus()),z=()=>K(xn.x,fn.y.sub(xn.y)),be=e=>Xt(Xt(Hn(e,K(.06711056,.00583715))).mul(52.9829189)),xe=e=>{let t=Wn(ln(K(e.x,e.y.oneMinus()).mul(y)),K(0),b);return Dn(u.texture,Zn(t)).r},Se=Mn(([e])=>{let t=xe(e);return H(e.mul(2).sub(1).mul(T).mul(t),t.negate())}),Ce=Mn(([e,t])=>{let n=U(1).toVar(),r=t.z.negate();return nr(r.lessThanEqual(40),()=>{let i=ln(K(e.x,e.y.oneMinus()).mul(y)).toVar(),o=e.mul(2).sub(1).mul(T).toVar(),s=v.mul(2).mul(T).toVar(),c=e=>{let n=Wn(i.add(K(e.x,e.y.negate())),K(0),b),a=Dn(u.texture,Zn(n)).r;return H(o.add(e.mul(s)).mul(a).sub(t.xy),r.sub(a))},l=c(K(1,0)),d=c(K(-1,0)).negate(),f=c(K(0,1)),p=c(K(0,-1)).negate(),m=Lt(Y(l.z).lessThan(Y(d.z)),l,d),h=Lt(Y(f.z).lessThan(Y(p.z)),f,p),g=hn(Nn(m,h)).toVar(),_=be(z()).mul(6.283),x=K(Fn(_),$n(_)).toVar(),S=U(0).toVar(),C=Tn(128,U(.38).div(r.mul(v.y))).mul(1/324).toVar(),w=Kn(-.73737,.67549,-.67549,-.73737);or(18,({i:e})=>{let t=U(e).add(.5),n=nn(x.mul(U(1.5).add(C.mul(t).mul(t)))),r=c(n),i=Hn(r,r),a=q(0,Hn(g,r).mul(bn(q(i,1e-8))).sub(.075));S.addAssign(a.mul(q(0,U(1).sub(i.mul(3))))),x.assign(w.mul(x))});let E=Wn(U(1).sub(S.mul(.128)),.34,1),D=k.mul(cn(t,1)).xyz;n.assign(a?J(E,1,a.softenOcclusion(D,.85,.78)):E)}),n}),we=Mn(([e,t])=>{let n=K(e.x,e.y.oneMinus()).mul(x).sub(.5),r=ln(n),i=Wn(n.sub(r),K(0),K(1)),a=U(1).div(q(t,.15)),o=U(0).toVar(),s=U(0).toVar(),c=(e,n,i)=>{let c=Zn(Wn(r.add(K(e,n)),K(0),S)),l=Dn(d.texture,c),u=Y(l.g.sub(t)).mul(a),f=i.div(U(.002).add(u.mul(u).mul(180)));o.addAssign(l.r.mul(f)),s.addAssign(f)},l=i.x,u=i.y,f=l.oneMinus(),p=u.oneMinus();return c(0,0,f.mul(p)),c(1,0,l.mul(p)),c(0,1,f.mul(u)),c(1,1,l.mul(u)),o.div(s)}),Te=Mn(([e,t,n])=>{let r=Hn(e,H(.33)),i=e.toVar(),a=n.z.negate();return nr(r.lessThan(1).and(a.lessThanEqual(40)),()=>{let n=we(t,a);i.assign(e.mul(J(n,1,G(.35,1,r))))}),i});function Ee(e){let t=new Ut;return t.depthTest=!1,t.depthWrite=!1,t.fog=!1,t.fragmentNode=e,new sn(t)}let De=U(0),Oe=Ee(Mn(()=>{let e=W(c.depthTexture,un()).r,t=E.mul(cn(0,0,e,1));return cn(t.z.negate().div(t.w),0,0,1)})()),ke=Ee(Mn(()=>{let e=R(),t=Se(e),n=Ce(e,t);return cn(n,t.z.negate(),0,1)})()),Ae=Ee(Mn(()=>{let e=Se(R()),t=In(e),n=Tn(39,t),r=e.div(q(t,1e-4)),i=H(ce.mul(r)).mul(n.div(32)),a=be(z()).toVar(),o=se.add(i.mul(a)).toVar(),s=U(0).toVar(),c=k.mul(cn(r.mul(n.div(32)),0)).xyz.toVar(),l=k.mul(cn(0,0,0,1)).xyz.add(c.mul(a)).toVar();or(32,()=>{let e=ee.sample(o.xy).compare(o.z);s.addAssign(e.mul(so(oo,l))),o.addAssign(i),l.addAssign(c)});let u=U(1).div(U(.056).add(q(0,U(1).sub(Hn(r,le))))),d=s.div(32).mul(n).mul(U(52e-5).add(u.mul(4e-4))).mul(+!m.underground);return cn(J(H(1,.557,.187),H(.94,.98,.89),re).mul(d),e.z.negate())})()),je=e=>Ee(Mn(()=>{let t=un(),n=n=>{let r=oe.sample(t.add(n.mul(ae))).level(De).rgb;return e?q(Tn(r,H(9)).sub(.69),H(0)):r},r=n(K(0)).mul(4).toVar();for(let[e,t]of[[1,-1],[1,1],[-1,-1],[-1,1]])r.addAssign(n(K(e*.95,t*.95)).mul(2).add(n(K(e*2.16,t*2.16))));return cn(r.div(16),1)})()),Me=je(!0),Fe=je(!1),Ie=Lf(i.bank,o),V=W(c.texture),Le=Ee(Rf({st:R(),point:Se,depth:Dn(u.texture),contact:Te,rtUV:ye,cameraWorld:k,projScale:T,sunDir:A,shadowTex:ee,worldToSun:j,time:P,erosion:i.erosion,bank:i.bank,waves:i.waves,steps:Fo,trackMirror:Ie.trackMirror,puddleMirror:Ie.puddleMirror,stationProbe:r.scene.environment,dry:V})),ze=W(c.texture),Ve=W(h.texture),He=W(c.texture),Ue=W(l[0].texture),We=p.map(e=>W(e.texture)),qe=Mn(([e])=>{let t=(a?a.previousPosition(e):e).toVar();for(let{x:n,heading:r,nose:i,velocity:a}of br){let o=re.lessThan(.5).and(Y(e.x.sub(n)).lessThan(1.62)).and(Y(e.z.sub(i).add(r*s/2)).lessThan(s/2)).and(e.y.greaterThan(-.9)).and(e.y.lessThan(3.99));nr(o,()=>{t.z.subAssign(a.mul(L).mul(r))})}return I.mul(cn(t,1))}),Je=e=>{let t=e.r.sub(e.b),n=e.b.add(t.mul(.5)),r=e.g.sub(n),i=n.add(r.mul(.5));return H(i,t,r)},Ye=e=>{let t=e.x.sub(e.z.mul(.5)),n=e.z.add(t),r=t.sub(e.y.mul(.5)),i=r.add(e.y);return q(H(i,n,r),H(0))},Xe=e=>{let t=Hn(e,H(.2126,.7152,.0722));return e.div(U(1).add(q(t,0)))},Qe=e=>{let t=Hn(e,H(.2126,.7152,.0722));return e.div(q(U(1).sub(t),.001))},et=e=>{let t=e.mul(y),n=ln(t.sub(.5)).add(.5),r=t.sub(n),i=r.mul(r),a=i.mul(r),o=i.sub(a.mul(.5)).sub(r.mul(.5)),s=a.mul(1.5).sub(i.mul(2.5)).add(1),c=a.mul(.5).sub(r.mul(.5)),l=U(1).sub(o).sub(s).sub(c),u=s.add(l),d=n.sub(1).mul(v),f=n.add(2).mul(v),p=n.add(l.div(u)).mul(v),m=Ue.sample(K(p.x,d.y)).level(De).rgb.mul(u.x.mul(o.y)),h=Ue.sample(K(d.x,p.y)).level(De).rgb.mul(o.x.mul(u.y)),g=Ue.sample(K(p.x,p.y)).level(De).rgb.mul(u.x.mul(u.y)),_=Ue.sample(K(f.x,p.y)).level(De).rgb.mul(c.x.mul(u.y)),b=Ue.sample(K(p.x,f.y)).level(De).rgb.mul(u.x.mul(c.y)),x=u.x.mul(o.y).add(o.x.mul(u.y)).add(u.x.mul(u.y)).add(c.x.mul(u.y)).add(u.x.mul(c.y));return q(m.add(h).add(g).add(_).add(b).div(x),H(0))},tt=Ee(Mn(()=>{let e=R(),t=Wn(ln(K(e.x,e.y.oneMinus()).mul(y)),K(0),b),n=e=>He.sample(K(e).add(.5).mul(v)).level(De).rgb,r=n(t),i=r.toVar();return nr(O.lessThan(.5),()=>{let a=H(0).toVar(),o=H(0).toVar(),s=U(1e9).toVar(),c=K(0).toVar();for(let e=-1;e<=1;e++)for(let r=-1;r<=1;r++){let i=Wn(t.add(K(r,e)),K(0),b),l=Dn(u.texture,Zn(i)).r;nr(l.lessThan(s),()=>{s.assign(l),c.assign(K(r,-e))});let d=Je(Xe(n(i)));a.addAssign(d),o.addAssign(d.mul(d))}let l=a.div(9),d=zt(q(o.div(9).sub(l.mul(l)),H(0)),H(.5)),f=l.sub(d.mul(1.25)),p=l.add(d.mul(1.25)),m=e.add(c.mul(v)),h=m.mul(2).sub(1).sub(D),g=H(h.mul(T).mul(s),s.negate()),_=qe(k.mul(cn(g,1)).xyz),y=_.xy.div(q(_.w,1e-4)).mul(.5).add(.5),x=D.mul(.5),S=m.sub(x).sub(y),C=e.sub(S),w=C.x.greaterThan(0).and(C.y.greaterThan(0)).and(C.x.lessThan(1)).and(C.y.lessThan(1)).and(_.w.greaterThan(.01));nr(w,()=>{let e=et(ye(C)),t=Wn(Je(Xe(e)),f,p),n=Je(Xe(r)),a=In(S.div(v)),o=J(.08,.22,Wn(a.mul(.25),0,1)),s=J(t,n,o);i.assign(Qe(Ye(s)))})}),cn(i,1)})()),rt=Mn(([e,t])=>{let n=K(e.x,e.y.oneMinus()).mul(C).sub(.5),r=ln(n),i=Wn(n.sub(r),K(0),K(1)),a=U(1).div(q(t,.5)),o=H(0).toVar(),s=U(0).toVar(),c=(e,n,i)=>{let c=Zn(Wn(r.add(K(e,n)),K(0),w)),l=Dn(f.texture,c),u=Y(l.a.sub(t)).mul(a),d=i.div(U(.004).add(u.mul(u).mul(120)));o.addAssign(l.rgb.mul(d)),s.addAssign(d)},l=i.x,u=i.y,d=l.oneMinus(),p=u.oneMinus();return c(0,0,d.mul(p)),c(1,0,l.mul(p)),c(0,1,d.mul(u)),c(1,1,l.mul(u)),o.div(s)}),it=Mn(([e,t,n])=>{let r=qe(k.mul(cn(t,1)).xyz),i=e.sub(r.xy.div(r.w).mul(.5).add(.5)).mul(Tn(.72,U(.006).div(q(.001,L)))).toVar(),a=In(i.div(v)),o=n.toVar();return nr(a.greaterThanEqual(1).and(r.w.greaterThanEqual(.01)),()=>{i.mulAssign(Tn(1,U(11).div(a)));let r=H(0).toVar(),s=U(0).toVar(),c=U(1).div(t.z.negate());or(7,({i:t})=>{let n=e.add(i.mul(U(t).sub(3).mul(.16667))),a=G(.01,.15,Y(xe(n).mul(c).sub(1))).oneMinus();r.addAssign(ze.sample(ye(n)).level(De).rgb.mul(a)),s.addAssign(a)}),o.assign(J(n,r.div(q(s,1)),G(1,3.5,a).mul(.76)))}),o}),ot=Mn(([e])=>{let t=H(0).toVar();return nr(ge.z.greaterThanEqual(.01).and(q(Y(ge.x.sub(.5)),Y(ge.y.sub(.5))).lessThanEqual(.49)),()=>{let n=U(0).toVar();for(let e=0;e<5;e++){let t=K(Math.cos(e*1.257)*.004,Math.sin(e*1.257)*.004),r=xe(ge.xy.add(t));n.addAssign(Gn(392,r).mul(.2))}let r=e.sub(ge.xy).mul(K(v.y.div(v.x),1)),i=In(r),a=en(r.y,r.x),o=zt(Y(Fn(a.mul(5).add(.325))),68).mul(Bt(i.mul(-47))),s=e.sub(.5).add(ge.xy.sub(.5).mul(.64)),c=In(s),l=G(.048,.072,c).mul(G(.072,.085,c).oneMinus()),u=H(1,.462,.104).mul(Bt(i.mul(-4.9)).mul(.128).add(Bt(i.mul(-24)).mul(.52))).add(H(1,.77,.47).mul(o).mul(3.4));t.assign(u.add(H(.002,.003,.001).mul(l)).mul(n))}),t}),st=Mn(([e])=>{let t=q(e.sub(.004),H(0)),n=Hn(t,H(.24,.68,.08)),r=J(t,H(n),G(1,4,n).mul(.09)),i=r.mul(r.mul(2.46).add(.04)).div(r.mul(r.mul(2.43).add(.76)).add(.147));return Wn(i,0,1)}),ct=Ee(Mn(()=>{let e=R().mul(2).sub(1),t=Hn(e,e),n=e.mul(U(.935).add(t.mul(.032))),r=n.mul(.5).add(.5).toVar(),i=n.mul(t).mul(U(37e-5).add(F.mul(14e-5))).toVar(),a=ve.y,o=U(0).toVar();nr(ve.x.greaterThan(0),()=>{let t=ve.x.sub(fr),n=ve.x.sub(yr),a=Lt(t.greaterThan(6),n,t),s=Lt(ge.z.greaterThan(.04),Wn(ge.xy,K(-.3),K(1.3)),K(.5)),c=r.sub(s),l=In(c.mul(K(v.y.div(v.x),1))).sub(a.mul(2.76)).mul(11);o.assign(G(-.16,.012,a).mul(Bt(q(0,a).mul(-6.8))));let u=Bt(Y(l).negate()).mul(G(-.04,.06,a)).mul(G(.27,.82,a).oneMinus());r.addAssign(c.mul(u).mul(.024).add(e.mul(o).mul(.011)).sub(e.mul(ve.z).mul(.008))),i.addAssign(c.mul(u).mul(.008).add(e.mul(o).mul(.003)))});let s=ye(r),c=ze.sample(s).level(De),l=H(ze.sample(ye(r.add(i))).level(De).r,c.g,ze.sample(ye(r.sub(i))).level(De).b).toVar(),u=Se(r).toVar();nr(pe.greaterThan(.5),()=>{l.assign(it(r,u,l))}),nr(re.lessThan(.5),()=>{l.assign(Te(l,r,u))});let d=We[0].sample(s).level(De).rgb.mul(.25).add(We[1].sample(s).level(De).rgb.mul(.23)).add(We[2].sample(s).level(De).rgb.mul(.22)).add(We[3].sample(s).level(De).rgb.mul(.3)).add(We[4].sample(s).level(De).rgb.mul(.35)),f=rt(r,u.z.negate()),p=U(0).toVar();nr(a.greaterThan(0),()=>{let e=hn(H(Pn(k).mul(u))),t=hn(A.add(H(.041,.061,.03).mul(ve.z)));p.assign(a.mul(G(.099,.143,In(e.sub(t)).div(q(.001,ve.z))).oneMinus()))});let m=U(.105).add(a.mul(.046)).sub(re.mul(.042)),h=J(H(U(1).sub(re.mul(.18))),H(.42,.17,.074).mul(ve.z),a);l.addAssign(U(1).sub(p.mul(.94)).mul(d.mul(m).add(f.mul(h)))),l.addAssign(a.oneMinus().mul(ot(r)).mul(J(H(1),H(.71,1.26,2.1),re)).add(H(.19,.154,.102).mul(o))),l.mulAssign(U(1).sub(U(.204).sub(re.mul(.095)).mul(t)));let g=st(l.mul(he)).toVar(),_=Hn(g,H(.23,.69,.08));g.assign(J(H(_),g,J(.868,1.086,re))),g.mulAssign(J(H(1),J(H(.78,.996,1.17),H(1.014,1.005,.978),G(.03,.55,_)),re)),g.addAssign(H(.0015,.006,.012).add(H(.006,.012,.013).mul(re)).mul(G(0,.32,_).oneMinus()));let y=q(g,H(0)),b=Lt(re.greaterThan(.5),Ve.sample(s).level(De).a,q(1,u.z.negate())),x=Xn(y),S=Lt(ie.greaterThan(.5),x,y),C=be(z().add(Xt(P.mul(13)).mul(243))).sub(.5),w=S.add(C.mul(U(.025).sub(_.mul(.012)).sub(re.mul(.009))));return cn(w,b)})()),lt=Ee(Nf(R(),ye,g.texture,_.texture,i.erosion,X.age,P)),ut=0,dt=0,ft=-1;function pt(n,i){let o=n===r,s=i===null,l=+!!o,u=!s||ft!==l;A.value.copy(o?Xa:Ja),ee.value=n.sun.shadow.map.depthTexture,j.value.copy(n.sun.shadow.matrix),re.value=+!!o,ne?.(o);let d=a&&te?.visible&&M&&a.opacity<1;te&&!d&&n.scene.add(te),ve.value.copy(o?_e:X.field.value),he.value=o?1.15:1.16,ie.value=+(i===null);let f=t.projectionMatrix.elements;T.value.set(t.projectionMatrixInverse.elements[0],t.projectionMatrixInverse.elements[5]),N.copy(A.value).transformDirection(t.matrixWorldInverse),le.value.copy(N);let p=-N.z;N.applyMatrix4(t.projectionMatrix).multiplyScalar(.5).addScalar(.5),N.z=p,se.value.setFromMatrixPosition(t.matrixWorld).applyMatrix4(j.value),se.value.y=1-se.value.y,ue.setFromMatrix4(j.value),de.setFromMatrix4(t.matrixWorld),ce.value.multiplyMatrices(ue,de);let m=ce.value.elements;m[1]=-m[1],m[4]=-m[4],m[7]=-m[7],fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let h=!1;for(let e=0;e<16;e++)if(fe.elements[e]!==me.elements[e]){h=!0;break}pe.value=h||!o&&X.running&&br.some(e=>e.velocity.value!==0)?1:0;let g=0,_=0;if(s){let[e,t]=Vf[dt&7];g=e*2*v.value.x,_=t*2*v.value.y,f[8]=g,f[9]=_,dt++}if(D.value.set(g,_),e.setRenderTarget(c),e.render(n.scene,t),f[8]=0,f[9]=0,o&&Ie.draw(e,n.scene,t,P.value),d){mt(o,M.background),n.scene.add(te),f[8]=g,f[9]=_,e.setRenderTarget(c);try{M.drawPlayer(n.scene)}finally{f[8]=0,f[9]=0}}mt(o,i,u),ft=s?l:-1,d&&M.composite(a.opacity)}function mt(t,n,r=!1){e.setRenderTarget(u),Oe.render(e),e.setRenderTarget(d),ke.render(e),t&&(e.setRenderTarget(h),Le.render(e)),e.setRenderTarget(f),Ae.render(e);let i=t?h:c,a=i;if(n===null){let t=l[ut],n=l[1-ut];He.value=i.texture,Ue.value=t.texture,O.value=+!!r,e.setRenderTarget(n),tt.render(e),ut=1-ut,a=n}ze.value=a.texture;let o=a;for(let t of p)ae.value.set(1/o.width,1/o.height),oe.value=o.texture,e.setRenderTarget(t),(o===a?Me:Fe).render(e),o=t;e.setRenderTarget(n),ct.render(e)}return{resize(t,n,r){let i=Math.ceil(t*r),a=Math.ceil(n*r);e.setSize(i,a,!1),v.value.set(1/i,1/a),y.value.set(i,a),b.value.set(i-1,a-1);let o=Math.ceil(i/2),s=Math.ceil(a/2);x.value.set(o,s),S.value.set(o-1,s-1),d.setSize(o,s);for(let e of[c,u,g,_,h,...l])e.setSize(i,a);M?.background.setSize(i,a),ft=-1,Ie.track.setSize(Math.ceil(i*.75),Math.ceil(a*.75)),Ie.puddle.setSize(Math.ceil(i*.54),Math.ceil(a*.54));let m=Math.ceil(i/4),T=Math.ceil(a/4);C.value.set(m,T),w.value.set(m-1,T-1),f.setSize(m,T),p.forEach((e,t)=>e.setSize(Math.max(1,i>>t+1),Math.max(1,a>>t+1)))},async prepare(i){e.setRenderTarget(c);let a=_i(e,n.scene),o=te?.visible;te&&(te.visible=!0,n.scene.add(te)),await e.compileAsync(n.scene,t),te&&r.scene.add(te),await e.compileAsync(r.scene,t),te&&(te.visible=!!o),e.setRenderTarget(null),await a,i(1),pt(n,g),await vi(e),i(2),pt(r,_),await vi(e),i(3),M&&(e.setRenderTarget(M.background),ct.render(e),e.setRenderTarget(_),M.composite(1)),e.setRenderTarget(null),lt.render(e),M?.composite(1),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),await vi(e)},draw(i,a){L.value=i-P.value,P.value=i,F.value=a;let o=X.age.value;o===0?pt(n,null):o===1?pt(r,null):(pt(n,g),pt(r,_),e.setRenderTarget(null),lt.render(e)),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)}}}async function Uf(){let e=32e3,t=new OfflineAudioContext(2,Math.ceil(Sr*e),e),n=me(117),r=t.createBuffer(1,e*4,e),i=r.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=n()*2-1;let a=t.createConvolver(),o=t.createBuffer(2,e*3,e);for(let t=0;t<2;t++){let r=o.getChannelData(t);for(let t=0;t<r.length;t++){let i=t/e;r[t]=(n()*2-1)*Math.exp(-i*2.3)*Math.min(1,i*18)}}a.buffer=o;let s=t.createGain();s.gain.value=.29,a.connect(s).connect(t.destination);function c(e,n,r,i,o,s){let c=t.createGain();c.gain.setValueAtTime(1e-5,n),c.gain.linearRampToValueAtTime(o,r),c.gain.exponentialRampToValueAtTime(1e-5,i);let l=t.createStereoPanner();l.pan.value=s,e.connect(c).connect(l),l.connect(t.destination),l.connect(a)}function l(e,n,r,i,a,o,s=0){let l=t.createOscillator();l.frequency.setValueAtTime(i,e),l.frequency.exponentialRampToValueAtTime(a,e+n+r*.19),c(l,e,e+n,e+n+r,o,s),l.start(e),l.stop(e+n+r)}function u(e,i,a,o,s,l,u,d=.68){let f=t.createBufferSource();f.buffer=r,f.loop=!0;let p=t.createBiquadFilter();p.type=`bandpass`,p.Q.value=d,p.frequency.setValueAtTime(o,e),p.frequency.exponentialRampToValueAtTime(s,e+i+a*.37),f.connect(p),c(p,e,e+i,e+i+a,l,u),f.start(e,n()*3),f.stop(e+i+a)}u(0,.59,.21,248,1380,.48,-.61),l(0,.44,.71,211,49,.17,-.35);for(let e=0;e<6;e++){let t=.32+e*.082;u(t,.002,.15,2300,520,.42,e*.32-.8,2),l(t,.004,.22,540,313,.085,e*.32-.8)}l(1.22,.012,.74,74,41,.25),u(1.65,.36,.089,150,2590,.204,.22);for(let[e,t,r]of[[fr,1,1],[yr,.79,.84]]){l(e,.012,3.25,118*t,34,1.14*r),l(e+.026,.021,2.65,188*t,61,.49*r),u(e,.007,2.42,520,44,2.14*r,.12),u(e+.024,.012,1.82,1710,136,.68*r,-.36),u(e,.003,.57,4630,928,.32,.28);for(let t=0;t<12;t++){let r=t*.069+n()*.085,i=n()*1.7-.85;u(e+r,.007,.67,1350+n()*3550,545,.24*Math.exp(-r*4),i,2)}}for(let e of[-1,1]){u(2.3,3.36,11,216,60,1.53,e*.72),u(6.55,4.91,1.54,540,96,.45,e*.8);for(let[t,r]of[36.71,73.416,110,146.83,220,277.18,329.63].entries()){let i=1+e*(.003+n()*.002);l(2.17+t*.23,2.56+t*.38,13,r*i*.982,r*i,.21/(1+t*.71),e*.6),l(6.7+t*.33,4.96-t*.33,.62,r*i,r*i*1.005,.134/(1+t*.56),e*.68)}}for(let[e,t]of[587.33,880,1108.73,659.25].entries()){let n=3.48+e*.92;l(n,.035,4.91,t,t*.998,.074,e*.44-.66),l(n+.16,.06,3.73,t*.5,t*.5,.063,.63-e*.42),l(n,.018,2.1,t*2.038,t*2.026,.019)}return u(10.37,1.54,.201,115,1450,.59,.29),l(10.78,1.07,.18,72,146,.32),t.startRendering()}function Wf(e,t,{frequency:n,gain:r,rate:i,drift:a,q:o=1.25}){let{context:s}=t,c=s.createBufferSource();c.buffer=e,c.loop=!0;let l=s.createGain();l.gain.value=r;let u=s.createBiquadFilter();u.type=`bandpass`,u.frequency.value=n,u.Q.value=o;let d=s.createOscillator();d.frequency.value=i;let f=s.createGain();f.gain.value=a,d.connect(f).connect(u.frequency),d.start(),c.connect(u).connect(l).connect(t),c.start(0,i*19)}function Gf(e,t,{cutoff:n,delay:r,volume:i,length:a,q:o,type:s=`lowpass`}){let{context:c}=t,l=c.currentTime+r,u=c.createBufferSource();u.buffer=e;let d=c.createBiquadFilter();d.type=s,d.Q.value=o,d.frequency.value=n*(.96+Math.random()*.09);let f=c.createGain();f.gain.setValueAtTime(.001,l),f.gain.linearRampToValueAtTime(i,l+.005),f.gain.exponentialRampToValueAtTime(.001,l+a),u.connect(d).connect(f).connect(t),u.start(l,Math.random()*4,a+.01)}function Kf(e,{frequency:t,delay:n,length:r,volume:i,type:a=`triangle`}){let{context:o}=e,s=o.currentTime+n,c=o.createOscillator(),l=o.createGain();c.type=a,c.frequency.value=t,l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(i,s+.012),l.gain.exponentialRampToValueAtTime(5e-4,s+r),c.connect(l).connect(e),c.start(s),c.stop(s+r+.02)}function qf(e,t,n){return(e*Math.cos(n)-t*Math.sin(n))/Math.max(.001,Math.hypot(e,t))}var Jf=19,Yf=130,Xf={engine:118,engineGain:.2,tyre:780,tyreGain:.3,speed:[10,15],wobble:9},Zf={engine:62,engineGain:.1,tyre:620,tyreGain:.62,speed:[11,16],wobble:2},Qf={engine:41,engineGain:.42,tyre:300,tyreGain:.7,speed:[7,10],wobble:3},$f=class{noise;out;vehicles=[];nextVehicle=0;nextHorn;last;constructor(e,t){this.noise=e,this.out=t,this.last=t.context.currentTime,this.nextHorn=this.last+14}spawn(e){let{context:t}=this.out,n=Math.random()<.5?-1:1,r=e.speed[0]+Math.random()*(e.speed[1]-e.speed[0]),i=t.createGain(),a=t.createStereoPanner();i.gain.value=0,i.connect(a).connect(this.out);let o=t.createOscillator(),s=t.createGain(),c=t.createBiquadFilter(),l=e.engine*(.88+Math.random()*.26);o.type=`sawtooth`,o.frequency.value=l,s.gain.value=e.engineGain,c.type=`lowpass`,c.frequency.value=l*5;let u=t.createOscillator(),d=t.createGain();u.frequency.value=5+Math.random()*4,d.gain.value=e.wobble,u.connect(d).connect(o.detune),u.start(),o.onended=()=>u.stop(),o.connect(c).connect(s).connect(i),o.start();let f=t.createBufferSource(),p=t.createGain(),m=t.createBiquadFilter();f.buffer=this.noise,f.loop=!0,m.type=`bandpass`,m.frequency.value=e.tyre,m.Q.value=.7,p.gain.value=e.tyreGain,f.connect(m).connect(p).connect(i),f.start(0,Math.random()*5),this.vehicles.push({z:-n*Yf,velocity:n*r,base:l,engine:o,tyre:f,level:i,pan:a})}update(e,t,n){let r=this.out.context.currentTime,i=Math.min(.25,r-this.last);if(this.last=r,r>=this.nextVehicle){let e=Math.random();this.spawn(e<.62?Xf:e<.91?Zf:Qf),this.nextVehicle=r+(Math.random()<.35?.5+Math.random():2.5+Math.random()*6)}let a=Jf-e;for(let e=this.vehicles.length-1;e>=0;e--){let o=this.vehicles[e];o.z+=o.velocity*i;let s=o.z-t,c=Math.hypot(a,s,ue);if(Math.abs(o.z)>Yf){o.level.gain.setTargetAtTime(0,r,.15),o.engine.stop(r+.8),o.tyre.stop(r+.8),this.vehicles.splice(e,1);continue}let l=Math.min(1,(Yf-Math.abs(o.z))/30);o.level.gain.setTargetAtTime(l*(15/(6+c))**1.5,r,.08),o.pan.pan.setTargetAtTime(qf(a,s,n)*.7,r,.08),o.engine.frequency.setTargetAtTime(o.base*(1-o.velocity*s/c/343),r,.06)}if(r>=this.nextHorn){this.nextHorn=r+22+Math.random()*40;let e=Math.random()<.5?1:2;for(let t=0;t<e;t++)for(let e of[415,523])Kf(this.out,{frequency:e,delay:t*.24,length:.2,volume:.05,type:`square`})}}},ep=25,tp=[2.9,5.1,T-5.1,T-2.9],np=class{line;noise;pan;rolling;motor=[];motorGain;squeal=[];squealGain;previousFront;previousSpeed=0;previousDoors=0;constructor(e,t,n){this.line=e,this.noise=t;let{context:r}=n,i=()=>{let e=r.createGain();return e.gain.value=0,e};this.previousFront=e.front,this.pan=r.createStereoPanner(),this.pan.connect(n),this.rolling=i(),this.rolling.connect(this.pan);for(let[e,n,r,i]of[[85,1.36,.149,5],[320,.41,.21,15],[1260,.115,.115,38],[4450,.042,.081,145]])Wf(t,this.rolling,{frequency:e,gain:n,rate:r,drift:i,q:.85});this.motorGain=i();let a=r.createBiquadFilter();a.type=`lowpass`,a.frequency.value=1500,this.motorGain.connect(a).connect(this.pan);for(let e of[1,.42,.2]){let t=r.createOscillator(),n=r.createGain();t.type=`triangle`,n.gain.value=e,t.connect(n).connect(this.motorGain),t.start(),this.motor.push(t)}this.squealGain=i(),this.squealGain.connect(this.pan);for(let[e,t]of[[2380,.5],[2437,.34],[4790,.12]]){let n=r.createOscillator(),i=r.createGain();n.frequency.value=e,i.gain.value=t,n.connect(i).connect(this.squealGain),n.start(),this.squeal.push(n)}Wf(t,this.squealGain,{frequency:3100,gain:2.2,rate:.9,drift:240,q:5})}update(e,t,n,r){let{line:i}=this,a=this.pan.context.currentTime,o=i.nose.value,c=o-i.heading*s,l=i.x-e,u=Math.min(Math.max(t,Math.min(o,c)),Math.max(o,c))-t,d=Math.abs(u),f=Math.hypot(l,u),p=Math.abs(i.velocity.value),h=p-this.previousSpeed,g=Math.abs(i.front-this.previousFront)>2,_=i.visible&&!g?Math.max(0,1-d/100):0;this.pan.pan.setTargetAtTime(qf(l,u,n)*.72,a,.052);let v=22/(7+f)*(.09+.91*Math.min(1,p/9));this.rolling.gain.setTargetAtTime(v*_,a,.082);let y=h!==0&&p>.15&&p<14.85?Math.min(1,p/1.5)*(1-.55*p/hr):0;this.motorGain.gain.setTargetAtTime(.5*y*_*9/(7+f),a,.09),this.motor.forEach((e,t)=>e.frequency.setTargetAtTime((58+47*p)*[1,2.01,3.98][t],a,.03));let b=h<0?Math.max(0,1-Math.abs(p-1.5)/1.5):0;if(this.squealGain.gain.setTargetAtTime(.24*b**1.4*_*9/(5+f),a,.07),this.squeal.forEach((e,t)=>e.detune.setTargetAtTime(-70*(1.5-p)+t*4,a,.1)),!r&&!g){let e=_/(1+.12*f);this.previousSpeed>0&&p===0&&i.doors===0&&i.arrival===0&&(Gf(this.noise,this.pan,{cutoff:3400,delay:.12,volume:1.1*e,length:1.1,q:.6,type:`highpass`}),Gf(this.noise,this.pan,{cutoff:190,delay:0,volume:1.4*e,length:.3,q:1})),m.rolling!==`medium`&&this.joints(t),this.doors(e)}this.previousFront=i.front,this.previousSpeed=p,this.previousDoors=i.doors}joints(e){let t=Math.min(this.previousFront,this.line.front),n=Math.max(this.previousFront,this.line.front);if(n===t)return;let r=(e-C)*this.line.heading;for(let e=-u;e<=u;e+=ep){let i=Math.abs(r-e),a=n-e;if(i>31||a<0||a>=s)continue;let o=e+T*Math.floor(a/T);for(let e of tp){if(t>=o+e||n<o+e)continue;let r=(.84+Math.random()*.3)/(1+.021*i*i)*Math.min(1,.25+Math.abs(this.line.velocity.value)/12),a=(e,t,n,a,o)=>Gf(this.noise,this.rolling,{cutoff:e,delay:i/343+t,volume:n*r,length:a,q:o});a(234,0,1.56,.222,6),a(1940,.004,.186,.098,5),a(790,.026,.112,.231,14)}}}doors(e){let t=this.line.doors,n=this.previousDoors;if(n===0&&t>0&&(Kf(this.pan,{frequency:784,delay:0,length:.5,volume:.9*e}),Kf(this.pan,{frequency:587,delay:.28,length:.8,volume:.9*e}),Gf(this.noise,this.pan,{cutoff:900,delay:0,volume:.5*e,length:.5,q:.7})),n===1&&t<1)for(let t=0;t<6;t++)Kf(this.pan,{frequency:1175,delay:t*.3,length:.16,volume:.7*e});n>0&&t===0&&Gf(this.noise,this.pan,{cutoff:260,delay:0,volume:1.5*e,length:.22,q:1.2})}},rp=class{ctx;master;street;canopy;passage;music;nextCall=0;cue;puddles;recentSplashes=[];playback;startedAt=0;noise;hum;trains=[];traffic;muted=!1;start(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=this.ctx=new AudioContext;this.master=e.createGain(),this.master.gain.value=this.muted?0:.24,this.master.connect(e.destination),this.street=e.createGain(),this.street.gain.value=1-X.age.value,this.street.connect(this.master),this.canopy=e.createGain(),this.canopy.gain.value=X.age.value,this.canopy.connect(this.master),this.passage=e.createGain(),this.passage.gain.value=0,this.passage.connect(this.master),this.music=e.createGain(),this.music.connect(this.master),Uf().then(e=>this.cue=e),this.loadSteps(e).catch(e=>console.warn(`無法載入積水腳步聲`,e));let t=this.noise=e.createBuffer(1,e.sampleRate*6,e.sampleRate),n=t.getChannelData(0),r=me(39);for(let e=0;e<n.length;e++)n[e]=r()*2-1;m.underground?(this.wind(96,.5,.03,33),this.wind(420,.05,.05,275)):(this.wind(142,.45,.065,33),this.wind(1442,.02,.127,275),this.wind(7450,.008,.225,417)),this.wind(285,.46,.071,109,this.canopy),this.wind(1540,.12,.16,431,this.canopy),this.wind(6840,.036,.238,925,this.canopy),this.wind(74,2.4,.19,32,this.passage),this.wind(690,.37,.32,460,this.passage),this.wind(3500,.11,.28,1980,this.passage),this.trains=br.map(e=>new np(e,t,this.street)),m.underground||(this.traffic=new $f(t,this.street)),this.hum=e.createGain(),this.hum.gain.value=0,this.hum.connect(this.street);for(let t of[99.89,201.5,298,417]){let n=e.createOscillator();n.frequency.value=t,n.connect(this.hum),n.start()}}wind(e,t,n,r,i=this.street){Wf(this.noise,i,{frequency:e,gain:t,rate:n,drift:r})}impact(e,t,n,r,i,a){Gf(this.noise,e,{cutoff:t,delay:n,volume:r,length:i,q:a})}async loadSteps(e){let t=await fetch(`./puddles.wav`);if(!t.ok)throw Error(String(t.status));this.puddles=await e.decodeAudioData(await t.arrayBuffer())}waterStep(e,t,n,r){let i=this.ctx,a=[0,1,2,3,4,5,6,7,8],o=a.filter(e=>!this.recentSplashes.includes(e)),s=o[Math.floor(Math.random()*o.length)];this.recentSplashes.push(s),this.recentSplashes.length>4&&this.recentSplashes.shift();let c=e.duration/a.length,l=i.createBufferSource();l.buffer=e,l.playbackRate.value=.85+.049*t+.09*Math.random();let u=i.createStereoPanner();u.pan.value=.12*Math.sign(r);let d=i.createGain();d.gain.value=n*(t/1.69)**.61*(1.01+.12*Math.random()),l.connect(d).connect(u).connect(this.canopy),l.start(i.currentTime,s*c,c)}step(e,t,n,r){if(!this.master||this.muted)return;let i=Math.min(e,2.65),a=this.puddles?n:0;this.impact(this.master,168,0,(1.18-.41*a)*i,.21,3),this.puddles&&a>0&&this.waterStep(this.puddles,i,a,r);let o=i*(1-a);if(o&&(this.impact(this.master,980,.016,.195*o,.126,1),this.impact(this.master,t?3640:2450,.082,.086*o,.19,0),X.age.value>.05))for(let e=0;e<6;e++)this.impact(this.canopy,1860+Math.random()*4160,.018*e+Math.random()*.02,o*(.038+.063*Math.random()),.024+.08*Math.random(),1.5)}birdsong(e){let t=e.currentTime;this.nextCall=t+3.8+Math.random()*8;let n=Math.random()*1.75-.875,r=1750+Math.random()*990,i=.016+Math.random()*.025;(Math.random()<.42?[1,1.17,.91]:[.87,1.14,1.08,1.22,.97]).forEach((a,o)=>{let s=t+o*.164,c=r*a,l=e.createOscillator(),u=e.createGain(),d=e.createStereoPanner();d.pan.value=n,l.frequency.setValueAtTime(c*.83,s),l.frequency.exponentialRampToValueAtTime(c*1.07,s+.052),l.frequency.exponentialRampToValueAtTime(c*(o%2?.76:.97),s+.141),u.gain.setValueAtTime(0,s),u.gain.linearRampToValueAtTime(i*(1-.095*o),s+.032),u.gain.exponentialRampToValueAtTime(1e-4,s+.142),l.connect(u).connect(d).connect(this.canopy),l.start(s),l.stop(s+.15)})}sequence(e){let t=X.seconds,n=Math.abs(e.currentTime-this.startedAt-t);this.playback&&(t<0||n>.18)&&(this.playback.stop(),this.playback=void 0),this.cue&&!this.playback&&t>=0&&t<this.cue.duration&&(this.playback=e.createBufferSource(),this.playback.buffer=this.cue,this.playback.connect(this.music),this.startedAt=e.currentTime-t,this.playback.start(0,t));let r=X.age.value,i=r*r*(3-2*r);this.music.gain.setTargetAtTime(1-i,e.currentTime,.04),this.street.gain.setTargetAtTime((1-i)*(1-.991*X.field.value.y),e.currentTime,.033),this.canopy.gain.setTargetAtTime(i,e.currentTime,.08),this.passage.gain.setTargetAtTime(Math.sin(r*Math.PI)**2,e.currentTime,.04),i>.82&&e.currentTime>=this.nextCall&&!this.muted&&this.birdsong(e)}position(e,t,n){if(!this.hum||this.ctx?.state!==`running`)return;this.sequence(this.ctx);let r=Math.min((t-4)**2+(e-.48)**2,(t+28.3)**2+(e+.48)**2);this.hum.gain.setTargetAtTime(.0014+.023/(1+r),this.ctx.currentTime,.16);for(let r of this.trains)r.update(e,t,n,this.muted);this.traffic?.update(e,t,n)}toggle(){return this.muted=!this.muted,this.master?.gain.setTargetAtTime(this.muted?0:.24,this.ctx.currentTime,.04),this.muted}pause(){this.ctx?.suspend()}},{clamp:ip,damp:ap,lerp:op,smoothstep:sp}=He;function cp(e,t){let n=ge.map(({x:e,z:t,w:n,d:r,height:i})=>new St(new B(e-n-.09,0,t-r-.09),new B(e+n+.09,i+.09,t+r+.09))),r=[];for(let e of[-1,1])r.push(new St().setFromCenterAndSize(new B(de*e,.68,0),new B(.56,1.36,2*u))),r.push(new St().setFromCenterAndSize(new B(0,.68,(u-.28)*e),new B(2*de,1.36,.26)));let i=new bt,a=new B,o=2.75,s=o,c=s,d=1,f=.81,p=f,m=0,h=0,g=0,_=`fps`,v=0,y=0,b=0,x=0,S=0,C=1,w=1,T=1.563,E=0,D=0,O=!1;e.addEventListener(`wheel`,e=>{e.preventDefault();let t=Math.exp(ip(e.deltaY*.001,-.24,.24));_===`stream`&&(f=ip(f*t,.55,1.75)),_===`tps`&&(s=ip(s*t,1.15,4))},{passive:!1});function k(e){let{origin:t,direction:o}=i;if(O)return Math.min(1.5,o.y<0?(.18-(t.y-D))/o.y:1/0);let s=1/0;o.y>0&&(s=Math.min(s,(2.96-t.y)/o.y)),o.y<0&&(s=Math.min(s,(.18-t.y)/o.y)),o.x&&(s=Math.min(s,(Math.sign(o.x)*(l-.03)-t.x)/o.x));for(let e of n)i.intersectBox(e,a)&&(s=Math.min(s,a.distanceTo(t)));if(t.y+o.y*e<1.45)for(let e of r)i.intersectBox(e,a)&&(s=Math.min(s,a.distanceTo(t)));return s}function A(e,t,n,r){let a=Math.sign(g||Math.sin(r-e))||1;for(let r=0;r<=18;r++){let o=Math.ceil(r/2)*Math.PI/18*(r%2?a:-a);if(i.direction.setFromSphericalCoords(1,Math.PI/2+t,e+o),k(n)>=Math.min(n,.6))return o}return 0}return{get streaming(){return _===`stream`},get firstPerson(){return _===`fps`},nextMode(){_=_===`fps`?`tps`:_===`tps`?`stream`:`fps`,_!==`tps`&&(x=b,C=S=0),document.body.classList.toggle(`fps`,_===`fps`),document.body.classList.toggle(`streaming`,_===`stream`)},restart(){s=c=o,d=1,w=+(_===`fps`),T=1.563,E=0,v=y=S=g=0,C=1},get blend(){return y},get viewYaw(){return b},orbit(t,n){let r=Math.PI/e.clientHeight;m-=t*r,h=ip(h-n*r,-.95,.85)},front(){m=h=0},update(e,n,r,a,o,l,ee,j,te,ne,M){let re=_===`stream`;D=r.position.y,O=a,w=ip(w+(_===`fps`?e:-e)/.76,0,1);let ie=Math.sin(te),ae=-Math.cos(te*2),oe=Math.sin(te*4),se=.0039*Math.sin(n*1.74);T=ap(T,1.563-.603*ee+j*(ae*.026+oe*.004)+se,39,e),E=ap(E,ip(M*.087,-.048,.048)-.013*ne-.014*j*ie,12,e),c=ap(c,s,16,e);let ce=.28*ip((2.5-c)/1.35,0,1),le=2*Math.tan(He.degToRad(t.fov*.5));p=ap(p,f,16,e);let ue=p/le+.09,fe=1.56-(1.69-p*.37),pe=h-Math.atan2(fe,ue),me=i.origin.copy(r.position),N=1.69-.059*Math.min(1,j),P=r.rotation.y+m,F=Math.hypot(ue,fe);if(me.y=D+N-p*.37,re){let t=A(P,pe,F,o);g=v?ap(g,t,18,e):t}else v||(g=0);let he=re?P+g:o;if(C=Math.min(1,C+e/.9),C===1)b=he;else{let e=he-x-S;S+=Math.atan2(Math.sin(e),Math.cos(e)),b=x+S*sp(C,0,1)}v=ip(v+(re?e:-e)/.9,0,1),y=sp(v,0,1);let ge=sp(w,0,1)*(1-y),I=op(1.045+ce,N-p*.37,y)-.32*ee;me.y=D+op(I,T,ge);let L=l+.134+j*(ae*.005+.0037*oe)+se*.41;t.rotation.set(op(op(l,pe,y),L,ge),b+ge*(.007*ie*j+.0014*Math.sin(n*1.22)),ge*(E+.0018*Math.cos(n*.84)),`YXZ`);let _e=ge*(j*.04*ie+.002*Math.sin(n*1.4));me.x+=Math.cos(o)*_e,me.z-=Math.sin(o)*_e;let ve=op(c,F,y)*(1-ge);if(!ve)return t.position.copy(me),d=1,0;i.direction.set(0,0,1).applyQuaternion(t.quaternion),d=Math.min(ap(d,1,9,e),k(ve)/ve),y&&d<1&&(me.y+=y*(1-ge)*.37*p*(1-d),d=Math.min(d,k(ve)/ve)),t.position.copy(me).addScaledVector(i.direction,ve*d),!O&&(Math.abs(t.position.x)>de-.28||Math.abs(t.position.z)>u-.41)&&(t.position.y=Math.max(t.position.y,Math.min(1.45,me.y+i.direction.y*ve)));let ye=sp(1-ge,.25,.98);return Math.min(ye,sp(ve*d,.27,.52))}}}var{damp:lp,clamp:up}=He,dp=e=>m.links?.find(({foot:t,to:n})=>Math.abs(t-e.foot)<1.6&&ci.includes(n)),fp=e=>ni.filter(t=>Math.abs(e-t.foot)<1.6).sort((e,t)=>e.x-t.x),pp=e=>e>0?Math.PI:0,mp=e=>e.turn?-e.turn.side*Math.PI/2:pp(e.direction),hp=e=>/^Key[WASD]$/.test(e),gp=e=>e===`ShiftLeft`||e===`ShiftRight`;function _p(e){let t=.248;e.x=up(e.x,h[0],h[1]),e.y=up(e.y,-w,w);for(let{x:n,z:r,w:i,d:a}of ge){let o=e.x-up(e.x,n-i,n+i),s=e.y-up(e.y,r-a,r+a),c=o*o+s*s;if(c>=t*t||c===0)continue;let l=t/Math.sqrt(c)-1;e.x+=o*l,e.y+=s*l}}function vp(e,t,n,r){let i=cp(e,t),a=r?.cam,o=r?.root??new rt,s=di&&ni.find(e=>dp(e)?.to===di),c=s?fp(s.foot):[],u=c[c.length>>1],d=u?{x:u.x,z:u.foot-u.direction*2.9,yaw:u.direction>0?0:Math.PI,pitch:0}:m.start,f,p=new Pt(d.x,d.z),h,g=new Pt,_=new Pt,v=new Pt,y=new Set,b=new rp,x=e=>document.body.classList.toggle(`help`,e),S=d.pitch,C=d.yaw,w=C,T=new vr,E=C,D=S,O=0,k=!1,A=!1,ee=!1,j=null,te=0,ne=0,M=null,re=0,ie=0,ae,oe=0,se=!1,ce=document.getElementById(`stick`),le=document.getElementById(`stickKnob`),ue=document.getElementById(`btnCrouch`),de=document.getElementById(`btnMute`),fe=document.getElementById(`btnRestart`);function pe(){M=null,re=0,ie=0,ce?.classList.remove(`active`),le&&(le.style.transform=``)}function me(e,t){if(!ce||!le)return;let n=ce.getBoundingClientRect(),r=n.width*.34,i=e-(n.left+n.width*.5),a=t-(n.top+n.height*.5),o=Math.hypot(i,a),s=Math.min(o,r),c=o>0?i/o:0,l=o>0?a/o:0,u=s/r;if(le.style.transform=`translate(${(c*s).toFixed(1)}px,${(l*s).toFixed(1)}px)`,u<.08)re=0,ie=0;else{let e=(u-.08)/.92;re=c*e,ie=-l*e}}function N(e,t){X.seconds>=0&&(e||t)&&(se=!0),E-=up(e,-350,350)*.00192,D=up(D-up(t,-350,350)*.00192,-1.08,.42)}let P=()=>document.pointerLockElement===e;function F(){X.running=!0,b.start(),i.streaming||x(!1)}function he(){k=!1,j!==null&&e.hasPointerCapture(j)&&e.releasePointerCapture(j),j=null,pe()}function ge(){he(),y.clear(),h=void 0,g.set(0,0)}function I(){p.set(d.x,d.z),f=void 0,E=C=d.yaw,D=S=d.pitch,w=C,i.restart(),r?.restart(),T.reset(),O=0,A=!1,ue?.setAttribute(`aria-pressed`,`false`),X.restart(),n.resetCrossing(),F(),ge()}function L(){if(a&&(i.nextMode(),x(!P()||i.streaming),i.firstPerson||i.streaming)){he();for(let e of y)!hp(e)&&!gp(e)&&y.delete(e);[...y].some(hp)?h??=i.viewYaw:g.set(0,0),T.turn=0,X.seconds>=0&&(se=!0),i.streaming?(P()&&document.exitPointerLock(),a.start()):(a.stop(),E=C=w)}}document.getElementById(`mode`).onclick=L,window.addEventListener(`pagehide`,()=>{i.streaming&&L()}),document.addEventListener(`pointerlockchange`,()=>{i.streaming||P()?he():ge(),i.streaming&&P()&&document.exitPointerLock(),x(!P())}),window.addEventListener(`blur`,()=>{ge(),b.pause()}),window.addEventListener(`focus`,()=>{X.running&&pi.station&&!ee&&b.start()}),li(()=>{pi.station?(X.running&&b.start(),e.focus()):(i.streaming&&L(),P()&&document.exitPointerLock(),ge(),b.pause())}),e.addEventListener(`pointerdown`,t=>{if(document.body.classList.contains(`ready`)){if(i.streaming||t.pointerType===`touch`){if(i.streaming){if(t.pointerType!==`mouse`||t.button!==0)return;e.focus()}else F();if(j===null){j=t.pointerId,te=t.clientX,ne=t.clientY;try{e.setPointerCapture(t.pointerId)}catch{}}}else if(t.button===0&&(k=!0,F(),e.focus(),!P()))try{e.requestPointerLock?.()?.catch(()=>{})}catch{}}}),e.addEventListener(`pointermove`,e=>{if(e.pointerId===j){let t=e.clientX-te,n=e.clientY-ne;te=e.clientX,ne=e.clientY,i.streaming?i.orbit(t,n):N(t*1.45,n*1.45)}});let _e=e=>{e.pointerId===j&&(j=null)};if(e.addEventListener(`pointerup`,_e),e.addEventListener(`pointercancel`,_e),e.addEventListener(`lostpointercapture`,_e),e.addEventListener(`dblclick`,()=>{i.streaming&&i.front()}),e.addEventListener(`touchend`,()=>{X.running&&b.start()},{passive:!0}),ce){ce.addEventListener(`pointerdown`,e=>{if(document.body.classList.contains(`ready`)&&M===null){e.stopPropagation(),F(),M=e.pointerId,ce.classList.add(`active`);try{ce.setPointerCapture(e.pointerId)}catch{}me(e.clientX,e.clientY)}}),ce.addEventListener(`pointermove`,e=>{e.pointerId===M&&(e.stopPropagation(),me(e.clientX,e.clientY))});let e=e=>{e.pointerId===M&&pe()};ce.addEventListener(`pointerup`,e),ce.addEventListener(`pointercancel`,e)}window.addEventListener(`pointerup`,()=>{k=!1}),window.addEventListener(`mousemove`,e=>{!i.streaming&&(P()||k)&&N(e.movementX,e.movementY)});function ve(){n.acknowledgeTravel(),i.streaming||F(),X.travel(),e.focus()}document.querySelectorAll(`#cross,#mobileCross,#returnHint`).forEach(e=>e.addEventListener(`click`,ve)),ue?.addEventListener(`click`,()=>{F(),A=!A,ue.setAttribute(`aria-pressed`,String(A))}),de?.addEventListener(`click`,()=>{F();let e=b.toggle();de.setAttribute(`aria-pressed`,String(e))}),fe?.addEventListener(`click`,I),window.addEventListener(`keydown`,e=>{if(!pi.station||e.metaKey||e.ctrlKey||e.altKey||e.repeat||!document.body.classList.contains(`ready`)||e.target instanceof HTMLSelectElement&&e.code.startsWith(`Arrow`))return;if(e.code===`KeyF`){n.toggleReflections();return}if(e.code===`KeyT`){e.preventDefault(),ve();return}if(e.code===`KeyH`){document.body.classList.toggle(`help`);return}if(e.code===`KeyM`){let e=b.toggle();de?.setAttribute(`aria-pressed`,String(e));return}if(e.code===`KeyP`){n.togglePerf();return}if(e.code===`Escape`){ge(),x(!0);return}if(e.code===`KeyV`){L();return}let{streaming:t}=i;if(t&&e.code===`KeyN`){a?.recenter();return}if(!t&&e.code===`KeyR`){I();return}let r=!t&&/^(KeyC|Arrow(Up|Down|Left|Right))$/.test(e.code);(hp(e.code)||gp(e.code)||r)&&(e.preventDefault(),hp(e.code)&&(h=void 0),y.add(e.code),F())}),window.addEventListener(`keyup`,e=>{y.delete(e.code)&&hp(e.code)&&(h=void 0)});let ye=e=>Number(y.has(e));function R(e,n){let{streaming:a}=i,s=X.seconds;s<0&&(se=!1,ae=void 0),N(857*e*(ye(`ArrowRight`)-ye(`ArrowLeft`)),631*e*(ye(`ArrowDown`)-ye(`ArrowUp`)));let c=up(ye(`KeyD`)-ye(`KeyA`)+re,-1,1),u=up(ye(`KeyW`)-ye(`KeyS`)+ie,-1,1),d=Math.hypot(re,ie);if(!a&&!X.manual&&s>.4&&s<4.5&&((c||u)&&(se=!0),!se)){ae===void 0&&(ae=E,oe=D);let e=He.smootherstep(s,.67,4.18),t=-.396-ae;E=ae+Math.atan2(Math.sin(t),Math.cos(t))*e,D=He.lerp(oe,.117,e)}C=lp(C,E,26,e),S=lp(S,D,25,e),O=lp(O,a?0:Math.max(ye(`KeyC`),+!!A),10,e);let m=(ye(`ShiftLeft`)||ye(`ShiftRight`)||d>.85?gr:dr)*(1-O*.58)*(f?.78:1),y=Math.min(1,Math.hypot(c,u)),x=h??(a?i.viewYaw:C),k=Math.sin(x),ee=Math.cos(x);_.set(c*ee-u*k,-u*ee-c*k),_.lengthSq()>0&&_.normalize().multiplyScalar(m*y);let j=a||h!==void 0,te=0,ne=0;if(j){if(_.lengthSq()){let e=(_.y*Math.sin(w)-_.x*Math.cos(w))/_.length();_.multiplyScalar(xr(e))}T.steer(e,0)}else{let t=_.lengthSq()?Math.atan2(-_.x,-_.y)-w:0,n=Math.atan2(Math.sin(t),Math.cos(t));te=T.steer(e,n),w+=te,i.firstPerson||(ne=He.smoothstep(Math.abs(n),.38,1.92)),_.multiplyScalar(1-.96*ne)}if(g.lerp(_,1-Math.exp(-e*(_.lengthSq()?10+2*ne:14))),v.copy(p),p.addScaledVector(g,e),X.age.value>0?(f&&(p.y=f.foot-f.direction),f=void 0):f??=$r(v,p),f){let t=ei(f,p.x,p.y);t?(p.y=t.z,p.x=lp(p.x,t.x,16,e)):f=void 0}!f&&g.lengthSq()>0&&_p(p);let M=p.distanceTo(v),ce=M/Math.max(1e-4,e);if(j&&M>1e-5?T.direction=Math.atan2(p.x-v.x,p.y-v.y)-(w+Math.PI):!j&&y&&(T.direction=0),T.advance(e,M,ce,O,te)){let e=Math.floor(T.cycle/Math.PI)%2?.111:-.111,t=w,r=p.x+e*Math.cos(t)-.17*Math.sin(t),i=p.y-e*Math.sin(t)-.17*Math.cos(t),a=X.age.value>.5?He.smoothstep(Mo(r,i),0,.21):0;a>0&&Lo(r,i,n),b.step(Math.max(ce,Math.abs(T.turn)),Math.abs(p.x)<l-1.25,a,e)}let{weight:le}=T;o.position.set(p.x,f?ii(f,p.y,p.x):0,p.y),o.rotation.y=w+Math.PI;let ue=le+.39*T.run,de=i.update(e,n,o,!!f,C,S,O,ue,T.cycle,c,C-E);b.position(p.x,p.y,i.viewYaw);let fe=i.blend;if(r&&(r.opacity=de,r.update(e,n,T,O,fe>0?{capture:r.cam.capture,lens:t.position,blend:fe}:void 0)),s>=0&&fe<1){let e=(1-fe)*(.51*Cr(s,.68)+Cr(s,fr)+1.26*Cr(s,yr)),n=(1-fe)*X.field.value.z;t.rotation.x+=.032*e+.0026*n*Math.sin(1.9*s),t.rotation.y+=.009*e*Math.cos(63*s),t.rotation.z+=.019*e+.014*n*Math.cos(.79*s),t.position.y+=.058*e}return ue}function z(e){let{at:t}=dp(e),n=fp(e.foot);return{at:t,passed:dp(e).hall?1:ii(e,p.y)/e.rise,hall:!!dp(e).hall,lane:n.length>1?n.indexOf(e)/(n.length-1):.5,across:up((p.x-e.x)/e.half,-1,1),swing:C-mp(e),pitch:S,speed:g.length(),keys:[...y],firstPerson:i.firstPerson,muted:b.muted,locked:P()}}function be(){ee=!0,P()&&document.exitPointerLock(),ge(),b.pause()}function xe({at:t,passed:n,hall:r,lane:a,across:o,swing:s,pitch:c,speed:l,keys:u,firstPerson:d,muted:m,locked:h}){let _=fp(t);f=_[Math.round(a*(_.length-1))];let v=-f.direction;p.set(f.x+o*f.half,f.foot+f.direction*(r?f.run-1.5:Math.min(f.run-1.5,f.run*(1-n)))),E=C=w=pp(v)+s,D=S=c,g.set(0,v*l),ee=!1,i.firstPerson!==d&&L(),b.muted!==m&&de?.setAttribute(`aria-pressed`,String(b.toggle())),y.clear();for(let e of u)y.add(e);e.focus(),F(),h&&e.requestPointerLock?.()?.catch(()=>x(!0))}return{update:R,pose:z,rest:be,arrive:xe,reset(){ee=!1,I(),pi.station||b.pause()},get x(){return p.x},get z(){return p.y},get yaw(){return C},get climbing(){return!!f},get onto(){return f&&{flight:f,passed:ti(f,p.y)/f.run}},get reached(){return f&&ri(f,p.y,p.x)?f:void 0},get streaming(){return i.streaming||i.blend>0}}}var yp=P(0xe9eae7,.3,.05),bp=P(0xf3cf12,.34,.04),xp=P(0xd5d8d5,.55,.08),Sp=P(1382426,.3,.15),Cp=L(2829614,.7,.25),wp=P(0x9a9d9c,.4,.7),Tp=P(1513755,.62,.08),Ep=L(7172467,.7,.3),Dp=P(9278099,.5,.3),Op=L(0xe6e6e0,.5,.04,.42),kp=L(7633018,.6,.02,.3),Ap=L(0xd9b51c,.5,.02,.3),jp=P(0xf0c514,.32,.1),Mp=L(0xfffaf0,.4,.05,5),Np=new Qe({color:1909799,roughness:.1,metalness:.3,transparent:!0,opacity:.66,depthWrite:!1}),Pp=T/2,Fp=Pp-.22,Ip=Pp-.06,Lp=1.9,Rp=1.95,zp={skirt:-.42,low:.34,high:.72,top:1.93},Bp=[[-1.325,1.93],[-1.318,2.05],[-1.26,2.2],[-1.1,2.32],[-.75,2.4],[0,2.43],[.75,2.4],[1.1,2.32],[1.26,2.2],[1.318,2.05],[1.325,1.93]],Vp=.74,Hp=k-Vp,Up=.42,Wp=Hp*Math.PI/2,Gp=Vp+Wp,Kp=300,qp=2.44,Jp=-.42,Yp=e=>(e+Gp)*Kp,Xp=e=>(qp-e)*Kp;function Zp(e,t){let n=Gp*2*Kp,r=2.86*Kp,i=pe(Math.round(n),Math.round(r),i=>{z(i,`#e9eae7`,0,0,n,r);let a=e=>{i.beginPath(),i.moveTo(Yp(-.98-e),0),i.lineTo(Yp(-1-e),Xp(1)),i.quadraticCurveTo(Yp(-.98-e),Xp(.62-e),Yp(-.6),Xp(.6-e)),i.quadraticCurveTo(Yp(0),Xp(.56-e),Yp(.6),Xp(.6-e)),i.quadraticCurveTo(Yp(.98+e),Xp(.62-e),Yp(1+e),Xp(1)),i.lineTo(Yp(.98+e),0),i.closePath()};i.fillStyle=`#f3cf12`,a(.085),i.fill(),i.fillStyle=`#0e1113`,a(0),i.fill();let o=i.createLinearGradient(0,Xp(2),0,Xp(.7));o.addColorStop(0,`#20282b`),o.addColorStop(.5,`#3d474a`),o.addColorStop(1,`#181d1f`),i.fillStyle=o,i.beginPath(),i.roundRect(Yp(-.84),Xp(1.98),1.68*Kp,1.24*Kp,60),i.fill(),i.strokeStyle=`#07090a`,i.lineWidth=9,i.beginPath(),i.moveTo(Yp(0),Xp(.64)),i.lineTo(Yp(.42),Xp(1.14)),i.stroke(),R(i,e,Yp(.6),Xp(1.82),58,`#d9dcda`),z(i,`#a9adab`,0,Xp(.17),n,5),t&&(i.globalCompositeOperation=`multiply`,z(i,`#c4c6c6`,0,0,n,r),i.globalCompositeOperation=`source-over`)});return i.roughness=t?.8:.28,i.metalness=.04,i}function Qp(){let e=700/Lp,t=t=>700-t*e,n=e=>(qp-e)*290.20979020979024,r=pe(700,830,e=>{z(e,`#e9eae7`,0,0,700,830),e.fillStyle=`#f3cf12`,e.beginPath(),e.moveTo(0,n(zp.high)),e.lineTo(t(.52),n(zp.high)),e.lineTo(t(.76),n(zp.low)),e.lineTo(0,n(zp.low)),e.fill(),e.fillStyle=`#1a2023`,e.beginPath(),e.moveTo(0,n(zp.top)),e.lineTo(t(1.72),n(zp.top)),e.bezierCurveTo(t(1.3),n(1.84),t(.92),n(1.35),t(.74),n(zp.high+.02)),e.lineTo(0,n(zp.high+.02)),e.fill(),e.strokeStyle=`#f3cf12`,e.lineWidth=20,e.beginPath(),e.moveTo(0,n(2.2)),e.lineTo(700,n(2.2)),e.stroke()});return r.roughness=.3,r}var $p,em=e=>{for(let t=6;t<Bp.length;t++){let[n,r]=Bp[t-1],[i,a]=Bp[t];if(e>=a&&e<=r)return n+(i-n)*(r-e)/(r-a)}return k},tm=e=>{let t=Math.max(0,e-.3)/1.75,n=e>2.05?.45*(1-Math.sqrt(Math.max(0,1-((e-2.05)/.385)**2))):0;return .62*t**1.6+n},nm=[Jp,-.2,0,.25,.45,.65,.85,1.05,1.25,1.45,1.65,1.8,1.93,2.05,2.15,2.24,2.31,2.36,2.4,2.425];function rm(e,t,n){let r=[],i=[],a=[];nm.forEach((o,s)=>{for(let o=0;o<e;o++){let[c,l,u,d,f]=t(s,o);if(r.push(c,l,u),i.push(d,f),!s||!o)continue;let p=s*e+o,m=p-e;a.push(...n?[m-1,p-1,m,p-1,p,m]:[m-1,m,p-1,p-1,m,p])}});let o=new Tt;return o.setAttribute(`position`,new Fe(r,3)),o.setAttribute(`uv`,new Fe(i,2)),o.setIndex(a),o.computeVertexNormals(),o}var im=(()=>{let e=[...Array.from({length:6},(e,t)=>Vp*t/5),...Array.from({length:8},(e,t)=>Vp+Wp*(t+1)/8)];return[...e.slice(1).reverse().map(e=>-e),...e]})(),am=rm(im.length,(e,t)=>{let n=im[t],r=Math.abs(n),i=nm[e],a=Math.max(0,r-Vp)/Hp,o=em(i)/k,s=Math.min(r,Vp)+Hp*Math.sin(a),c=-.05*Math.min(1,r/Vp)**2-tm(i)-Up*(1-Math.cos(a));return[Math.sign(n)*s*o,i,c,Yp(n)/(Gp*2*Kp),1-Xp(i)/(2.86*Kp)]},!1),om=[-1,1].map(e=>rm(7,(t,n)=>{let r=nm[t],i=-tm(r)-Up-.05,a=i+(-1.9-i)*n/6;return[e*em(r),r,a,1+a/Lp,(r-Jp)/2.86]},e<0));function sm(e,t,n,r,i){let a=be(e,0,0,t?Ip:-Ip,t?0:Math.PI);a.add(new V(am,Zp(i,n&&t&&r.heading<0))),$p??=Qp();for(let e of om)a.add(new V(e,$p));let o=L(0xfff6e2,.2,.1,n&&t?8:.2),s=L(n&&!t?0xff2416:8002584,.2,.1,n&&!t?5:0);for(let e of[-1,1]){let t=be(a,e*.98,.47,-.135,e*.5);_e(t,Sp,0,0,0,.19,.115,.05),_e(t,yp,0,0,.012,.17,.098,.046),_e(t,o,-e*.05,0,.03,.085,.075,.042),_e(t,s,e*.09,0,.026,.05,.06,.036)}N(a,yp,0,-.12,-.12,2.16,.46,.4,.06);for(let e of[-1,1]){I(a,Sp,e*.72,-.1,.084,.42,.24,.012);for(let t=0;t<4;t++)I(a,Dp,e*.72,-.19+t*.06,.094,.4,.03,.012)}N(a,xp,0,-.1,.08,.3,.24,.02,.008),I(a,Cp,0,-.52,-.7,2.1,.3,1.1),F(a,wp,0,-.42,-.2,0,-.42,.1,.09,14)}function cm(e,t){let n=new ut;n.moveTo(-k,zp.skirt),Bp.forEach(([e,t])=>n.lineTo(e,t)),n.lineTo(k,zp.skirt);let r=new V(new Mt(n,{depth:.03,bevelEnabled:!1}),Tp);r.position.z=t*Fp-(t>0?.03:0),e.add(r);for(let n=0;n<3;n++)I(e,Tp,0,.95,t*(Fp+.04+n*.07),2.3,2.5,.04)}function lm(e,t,n,r){let i=(t+n)/2,a=n-t,o=(t,n,r)=>I(e,t,i,(n+r)/2,-.012,a,r-n,.024);o(yp,zp.skirt,zp.low),o(bp,zp.low,zp.high),o(Sp,zp.high,zp.high+.1),o(Sp,zp.top-.13,zp.top),I(e,Op,i,.36,-.1,a,.76,.02);let s=zp.high+.1,c=zp.top-.13,l=a/r;for(let i=0;i<=r;i++){let a=i===0?t+.06:i===r?n-.06:t+l*i;I(e,Sp,a,(s+c)/2,-.012,.12,c-s,.024)}I(e,Np,i,(s+c)/2,-.014,a,c-s,.008)}function um(e,t,n){let r=M/2,i=t+n*r/2,a=-.05,o=(t,n,o)=>I(e,t,i,(n+o)/2,a,r-.012,o-n,.034);o(yp,.01,zp.low),o(bp,zp.low,zp.high),o(Sp,zp.high,zp.high+.08),o(Sp,zp.top-.16,Rp);let s=zp.high+.08,c=zp.top-.16;for(let t of[-1,1])I(e,Sp,i+t*(r/2-.06),(s+c)/2,a,.11,c-s,.034);I(e,Np,i,(s+c)/2,a,r-.22,c-s,.008),I(e,Tp,t+n*.009,Rp/2,-.046,.018,1.91,.036)}function dm(e,t){I(e,yp,t,zp.skirt/2-.01,-.012,M,-zp.skirt,.024),I(e,wp,t,-.012,-.05,M,.024,.13),I(e,Op,t,2,-.12,M,.1,.04);for(let n of[-1,1])I(e,Tp,t+n*(M/2-.015),Rp/2,-.022,.04,Rp,.05),F(e,jp,t+n*(M/2+.1),.25,-.22,t+n*(M/2+.1),2,-.22,.018,8)}function fm(e,t,n){let r=(t+n)/2,i=n-t;I(e,kp,0,-.03,r,2.5,.06,i),I(e,Op,0,2.12,r,2.3,.03,i);for(let a of[-.6,.6]){I(e,Mp,a,2.095,r,.13,.02,i-.4),F(e,jp,a*1.1,1.88,t+.3,a*1.1,1.88,n-.3,.017,6);for(let r=t+.6;r<n-.4;r+=.42)I(e,jp,a*1.1,1.75,r,.02,.16,.1)}for(let t of D)F(e,jp,0,0,t,0,2.1,t,.02,8);for(let[t,n]of[[D[0],D[1]],[D[1],D[2]]])for(let r of[-1,1]){let i=n-t-M-.5,a=(t+n)/2;N(e,Ap,r*1.04,.42,a,.42,.06,i,.02),N(e,Ap,r*1.22,.68,a,.06,.44,i,.02),I(e,Op,r*1.12,.2,a,.2,.38,i)}}function pm(e){I(e,Cp,0,-.46,0,2.2,.22,T-2.6);for(let t=-1;t<=1;t++)I(e,Cp,t?.2:-.2,-.68,t*2.1,1.7,.32,1.6);for(let t of[-5.6,5.6]){I(e,Cp,0,-.62,t,1.7,.22,2.3);for(let n of[-.95,.95]){F(e,wp,-.8,A+.36,t+n,.8,A+.36,t+n,.08,10);for(let r of[-1,1])F(e,Tp,E/2*r,A+.36,t+n,r*(E/2+.13),A+.36,t+n,.36,22)}}}function mm(e,t,n,r){let i=t===0,a=t===ie-1,o=a?-Ip+Lp:-Fp,s=i?Ip-Lp:Fp,c=r.heading>0?`107`:`116`;pm(e),fm(e,o,s),e.add(new V(qr(Bp,o,s),yp));for(let t of[-3.4,3.4]){N(e,xp,0,2.42,t,1.8,(ne-2.34)*1.2,3.2,.05);for(let n=-5;n<=5;n++)I(e,Ep,0,2.42+(ne-2.34)*.6+.002,t+n*.22,1.2,.006,.08)}if(i||a)for(let t of[-1,1])I(e,bp,t*1.262,2.2,(o+s)/2,.03,.07,s-o,0,0,t*.5);for(let i of[-1,1]){let l=be(e,i*k,0,0,i*Math.PI/2),u=Math.min(-i*o,-i*s),d=Math.max(-i*o,-i*s),f=u;for(let t of D.map(e=>-i*e).sort((e,t)=>e-t)){t-M/2>f+.02&&lm(l,f,t-M/2,t-f>3?2:1),dm(l,t);for(let[a,o]of[-1,1].entries())um(i===r.doorSide?be(n[a],i*k,0,e.position.z,i*Math.PI/2):l,t,o);f=t+M/2}d>f+.02&&lm(l,f,d,1),I(l,yp,(u+d)/2,zp.top+.012,-.012,d-u,.05,.026),ve(l,hm(c,t),-i*(a?o+.7:s-.7),.2,.003,.42,.12)}i?sm(e,!0,!0,r,c):cm(e,1),a?sm(e,!1,!0,r,c):cm(e,-1)}var hm=(e,t)=>pe(224,64,n=>{z(n,`#e9eae7`,0,0,224,64),R(n,e+`-`+(t+1),112,34,46,`#3a3e40`,600)}),gm=P(0xe6e8e8,.34,.06),_m=P(0xa9aec0,.4,.18),vm=P(4161494,.36,.06),ym=P(3119685,.4,.05),bm=L(2500650,.7,.25),xm=P(1513755,.62,.08),Sm=L(1907997,.92,.02),Cm=P(0xa9adae,.4,.6),wm=P(0xcdd0ce,.6,.08),Tm=L(5593434,.7,.3),Em=L(0xe3e2da,.5,.04,.42),Dm=L(6055024,.6,.02,.3),Om=L(2973608,.5,.02,.35),km=P(0xe0b62c,.35,.1),Am=L(0xfff6df,.4,.05,5),jm=new Qe({color:2107693,roughness:.1,metalness:.35,transparent:!0,opacity:.55,depthWrite:!1}),Mm=T/2,Nm=Mm-.14,Pm=Mm-.2,Fm=1.25,Im=1.86,Q={low:-.2,blue:.32,line:.47,band:.64,sill:.78,head:1.7,top:1.84},Lm=[[-1.28,1.84],[-1.272,2],[-1.21,2.15],[-1.05,2.27],[-.7,2.34],[0,2.37],[.7,2.34],[1.05,2.27],[1.21,2.15],[1.272,2],[1.28,1.84]],Rm=300,zm=.94,Bm=.34,Vm=zm+Bm*Math.PI/2+.62,Hm=2.42,Um=-.32,Wm=e=>(e+Vm)*Rm,Gm=e=>(Hm-e)*Rm;function Km(e,t,n){let r=pe(Math.round(Vm*2*Rm),Math.round(2.7399999999999998*Rm),e=>{let r=Vm*2*Rm;z(e,`#e6e8e8`,0,0,r,2.7399999999999998*Rm);let i=(t,n,r)=>{e.fillStyle=t,e.beginPath(),e.moveTo(Wm(-Vm),Gm(r[1])),e.bezierCurveTo(Wm(-1.74),Gm(r[1]),Wm(-1.54),Gm(n[1]),Wm(-1.44+.1),Gm(n[1])),e.lineTo(Wm(1.3399999999999999),Gm(n[1])),e.bezierCurveTo(Wm(1.54),Gm(n[1]),Wm(1.74),Gm(r[1]),Wm(Vm),Gm(r[1])),e.lineTo(Wm(Vm),Gm(r[0])),e.bezierCurveTo(Wm(1.74),Gm(r[0]),Wm(1.54),Gm(n[0]),Wm(1.3399999999999999),Gm(n[0])),e.lineTo(Wm(-1.44+.1),Gm(n[0])),e.bezierCurveTo(Wm(-1.54),Gm(n[0]),Wm(-1.74),Gm(r[0]),Wm(-Vm),Gm(r[0])),e.fill()};i(`#3f7fd6`,[-.2,.1],[Q.low,Q.blue]),i(`#2f9a45`,[.175,.22],[Q.line-.025,Q.line+.025]),z(e,`#1b1d1f`,0,Gm(-.2),r,60),e.fillStyle=`#0c0d0e`,e.beginPath(),e.moveTo(Wm(-.82),Gm(Um)),e.lineTo(Wm(-.74),Gm(.24)),e.lineTo(Wm(.74),Gm(.24)),e.lineTo(Wm(.82),Gm(Um)),e.fill();let a=e.createLinearGradient(0,Gm(2.02),0,Gm(.58));a.addColorStop(0,`#15191b`),a.addColorStop(.45,`#3a4549`),a.addColorStop(.6,`#262e31`),a.addColorStop(1,`#121517`),e.fillStyle=a,e.lineJoin=`round`,e.strokeStyle=`#08090a`,e.lineWidth=44,e.beginPath(),e.moveTo(Wm(-.86),Gm(1.93)),e.lineTo(Wm(.86),Gm(1.93)),e.lineTo(Wm(1),Gm(.7)),e.lineTo(Wm(-1),Gm(.7)),e.closePath(),e.stroke(),e.fill(),e.strokeStyle=`#050606`,e.lineWidth=9,e.beginPath(),e.moveTo(Wm(-.05),Gm(.62)),e.lineTo(Wm(.34),Gm(1.2)),e.stroke(),R(e,n,Wm(.62),Gm(1.74),74,`#eceeee`),t&&(e.globalCompositeOperation=`multiply`,z(e,`#b9bcbe`,0,0,r,2.7399999999999998*Rm),e.globalCompositeOperation=`source-over`)});return r.roughness=t?.85:.3,r.metalness=.04,r.name=e?`車頭`:`車尾`,r}function qm(){let e=[Um,-.2,0,.25,.5,.75,1,1.25,1.5,1.75,1.84,1.95,2.05,2.15,2.23,2.29,2.335,2.365],t=e=>{for(let t=6;t<Lm.length;t++){let[n,r]=Lm[t-1],[i,a]=Lm[t];if(e<=r&&e>=a)return n+(i-n)*(r-e)/(r-a)}return k},n=Bm*Math.PI/2,r=[];for(let e=0;e<=6;e++)r.push(zm*e/6);for(let e=1;e<=6;e++)r.push(zm+n*e/6);r.push(Vm);let i=[...r.slice(1).reverse().map(e=>-e),...r],a=[],o=[],s=[];e.forEach((e,r)=>{let c=e>1.9?.42*(1-Math.sqrt(1-((e-1.9)/.47)**2)):0,l=.42*(Math.max(0,e-.3)/1.6)**1.35+c,u=t(e)/k;i.forEach((t,c)=>{let d=Math.abs(t),f=Math.min(1,Math.max(0,(d-zm)/n))*Math.PI/2,p=Math.min(d,zm)+Bm*Math.sin(f),m=-.05*Math.min(1,d/zm)**2-l-Bm*(1-Math.cos(f));if(a.push(Math.sign(t)*p*u,e,d===Vm?-1.25:Math.max(-1.25,m)),o.push(Wm(t)/(Vm*2*Rm),1-Gm(e)/(2.7399999999999998*Rm)),!r||!c)return;let h=r*i.length+c,g=h-i.length;s.push(g-1,g,h-1,h-1,g,h)})});let c=new Tt;return c.setAttribute(`position`,new Fe(a,3)),c.setAttribute(`uv`,new Fe(o,2)),c.setIndex(s),c.computeVertexNormals(),c}function Jm(e,t,n,r,i){let a=be(e,0,0,t?Pm:-Pm,t?0:Math.PI);a.add(new V(qm(),Km(t,n&&t&&r.heading<0,i)));let o=L(0xfff3d8,.2,.1,n&&t?8:0),s=L(n&&!t?0xff1f12:4855059,.2,.1,n&&!t?5:0);for(let e of[-1,1])_e(a,xm,e*.73,.41,-.045,.115,.115,.03),_e(a,Cm,e*.73,.41,-.035,.092,.092,.032),_e(a,xm,e*.44,.41,-.02,.088,.088,.03),_e(a,t?o:s,e*.44,.41,-.01,.068,.068,.03);N(a,bm,0,-.06,-.06,.5,.42,.3,.04),F(a,Cm,0,-.1,-.02,0,-.1,.19,.09,16),_e(a,Cm,.13,.02,.1,.05,.05,.05),I(a,bm,0,-.42,-.55,2.1,.4,.8)}function Ym(e,t){let n=be(e,0,0,(t?1:-1)*Nm,t?0:Math.PI),r=new ut;r.moveTo(-k,Q.low),Lm.forEach(([e,t])=>r.lineTo(e,t)),r.lineTo(k,Q.low);let i=new V(new Mt(r,{depth:.04,bevelEnabled:!1}),gm);i.position.z=-.04,n.add(i),N(n,xm,0,1.24,.004,1.5,1,.02,.01),I(n,vm,0,(Q.low+Q.blue)/2,.003,k*2-.1,Q.blue-Q.low,.006),I(n,ym,0,Q.line,.003,k*2-.1,.05,.006)}function Xm(e,t,n,r){let i=(t+n)/2,a=n-t,o=(t,n,r,o=0)=>I(e,t,i,(n+r)/2,-.012+o,a,r-n,.024);o(vm,Q.low,Q.blue),o(gm,Q.blue,Q.band),o(ym,Q.line-.025,Q.line+.025,.004),o(_m,Q.band,Q.sill),o(_m,Q.head,Q.top),I(e,Em,i,.3,-.1,a,.96,.02);let s=a/r,c=.11;for(let i=0;i<=r;i++){let a=i===0?t+c/2:i===r?n-c/2:t+s*i;I(e,_m,a,(Q.sill+Q.head)/2,-.012,c,Q.head-Q.sill,.024)}for(let n=0;n<r;n++){let i=t+s*(n+.5),a=Q.head-Q.sill,o=s-(r>1?c*1.5:c*2);I(e,jm,i,(Q.sill+Q.head)/2,-.014,o,a,.008);for(let t of[-1,1])I(e,xm,i+t*o/2,(Q.sill+Q.head)/2,-.002,.035,a,.02);for(let t of[Q.sill,Q.head])I(e,xm,i,t,-.002,o,.035,.02)}}function Zm(e,t,n){let r=M/2,i=t+n*r/2,a=-.05,o=(t,n,o,s=0)=>I(e,t,i,(n+o)/2,a+s,r-.012,o-n,.034);o(vm,.01,Q.blue),o(gm,Q.blue,Q.band),o(ym,Q.line-.025,Q.line+.025,.004),o(_m,Q.band,Q.sill),o(_m,Q.head,1.84);let s=Q.head-Q.sill,c=(Q.sill+Q.head)/2;for(let t of[-1,1])I(e,_m,i+t*(r/2-.11),c,a,.2,s,.034),I(e,xm,i+t*(r/2-.215),c,-.038000000000000006,.03,s,.022);I(e,jm,i,c,a,r-.43,s,.008);for(let t of[Q.sill,Q.head])I(e,xm,i,t,-.038000000000000006,r-.43,.03,.022);I(e,xm,t+n*.009,Im/2,-.046,.018,1.82,.036)}function Qm(e,t){I(e,vm,t,Q.low/2-.01,-.012,M,-Q.low,.024),I(e,Cm,t,-.012,-.05,M,.024,.13),I(e,Em,t,1.8900000000000001,-.12,M,.1,.04);for(let n of[-1,1])I(e,xm,t+n*(M/2-.02),Im/2,-.018,.06,Im,.05),F(e,km,t+n*(M/2+.08),.25,-.2,t+n*(M/2+.08),1.95,-.2,.018,8)}function $m(e,t){let n=Mm-.35,r=t?1:-1,i=r>0?-n:-n+.9,a=r>0?n-.9:n,o=(i+a)/2;I(e,Dm,0,-.03,0,2.46,.06,T-1),I(e,Em,0,2.06,o,2.2,.03,a-i);for(let t of[-.52,.52])I(e,Am,t,2.035,o,.14,.02,a-i-.5),F(e,km,t*1.25,1.83,i+.3,t*1.25,1.83,a-.3,.017,6);for(let t of D)F(e,km,0,0,t,0,2.04,t,.02,8);let s=D[1]-D[0]-M-.3;for(let t of[-1,1]){N(e,Om,+t,.42,0,.42,.07,s,.02),N(e,Om,t*1.17,.7,0,.07,.46,s,.02,0,0,t*-.12),I(e,Em,t*1.08,.2,0,.2,.4,s-.1);for(let n of[i+.45,a-.45])N(e,Om,t*.68,.42,n,.95,.07,.42,.02),N(e,Om,t*.68,.72,n+Math.sign(n)*.22,.95,.52,.07,.02)}}function eh(e){I(e,bm,0,-.36,0,2.3,.3,T-2.2);for(let t=-1;t<=1;t++)I(e,bm,t?.25:-.2,-.6,t*2,1.5,.34,1.5);for(let t of[-4.75,4.75]){I(e,bm,0,-.62,t,1.5,.24,.5);for(let n of[-1,1]){F(e,Sm,n*.81,A+.5,t,n*1.07,A+.5,t,.5,24),F(e,Cm,n*1.05,A+.5,t,n*1.08,A+.5,t,.25,16);for(let r of[-.85,.85])F(e,bm,n*.7,-.74,t+r,n*1.12,-.74,t+r,.05,6),F(e,Sm,n*1.1,-.8,t+r,n*1.1,-.68,t+r,.2,18)}}}function th(e,t,n,r){let i=t%2==0,a=i?-Nm:-Pm+Fm,o=i?Pm-Fm:Nm,s=String((r.heading>0?131:172)+(t>>1)*16+t%2);eh(e),$m(e,i),e.add(new V(qr(Lm,a,o),gm));for(let t of[-3.2,3.2]){N(e,wm,0,2.38,t,1.75,ne-2.32,3.6,.04);for(let n of[-1.2,1.2])for(let r=-3;r<=3;r++)I(e,Tm,0,ne+.032,t+n+r*.1,1.1,.006,.05)}for(let t of[-1,1]){let c=be(e,t*k,0,0,t*Math.PI/2),l=Math.min(-t*a,-t*o),u=Math.max(-t*a,-t*o),d=l;D.map(e=>-t*e).sort((e,t)=>e-t).forEach((i,a)=>{Xm(c,d,i-M/2,a?2:1),Qm(c,i);for(let[a,o]of[-1,1].entries())Zm(t===r.doorSide?be(n[a],t*k,0,e.position.z,t*Math.PI/2):c,i,o);d=i+M/2}),Xm(c,d,u,1),I(c,gm,(l+u)/2,Q.top+.015,-.012,u-l,.05,.026),I(c,bm,(l+u)/2,-.36,-.06,u-l,.32,.06);let f=pe(160,80,e=>{z(e,`#3f7fd6`,0,0,160,80),R(e,s,80,42,62,`#e6e8e8`)});ve(c,f,-t*(i?a+.5:o-.5),.1,.006,.36,.18)}i?(Jm(e,!0,t===0,r,s),Ym(e,!1)):(Jm(e,!1,t===ie-1,r,s),Ym(e,!0))}var nh=P(0xc9cccd,.33,.55),rh=P(0xa7abac,.4,.6),ih=P(1859524,.35,.08),ah=P(9146255,.6,.3),oh=P(1645598,.6,.1),sh=L(3355439,.75,.35),ch=L(0xdfded5,.5,.04,.42),lh=L(7172726,.6,.02,.3),uh=L(2974374,.5,.02,.35),dh=P(0xd8dad9,.2,.8),fh=L(0xf6f9ff,.4,.05,5),ph=new Qe({color:2372666,roughness:.1,metalness:.35,transparent:!0,opacity:.5,depthWrite:!1}),mh=T-.62,hh=M/2-.04,gh=[[.25,.47],[.11,.18]],_h=[[-1.59,2.04],[-1.585,2.14],[-1.54,2.24],[-1.4,2.35],[-1.1,2.43],[-.6,2.475],[0,ne],[.6,2.475],[1.1,2.43],[1.4,2.35],[1.54,2.24],[1.585,2.14],[1.59,2.04]],vh=320,yh=2.5,bh=e=>512+e*vh,$=e=>(yh-e)*vh;function xh(e,t){let n=t*.7,r=t*1.37;e.beginPath(),e.moveTo(bh(n),$(1.98)),e.lineTo(bh(t*1.24),$(1.96)),e.quadraticCurveTo(bh(t*1.33),$(1.94),bh(t*1.35),$(1.7)),e.lineTo(bh(r),$(1.02)),e.quadraticCurveTo(bh(t*1.36),$(.78),bh(t*1.08),$(.74)),e.lineTo(bh(n),$(.72)),e.closePath();let i=e.createLinearGradient(0,$(2),0,$(.7));i.addColorStop(0,`#2b363b`),i.addColorStop(.42,`#7c9097`),i.addColorStop(.5,`#47565c`),i.addColorStop(1,`#222b2f`),e.fillStyle=i,e.fill(),e.strokeStyle=`#050607`,e.lineWidth=7,e.stroke(),e.strokeStyle=`#08090a`,e.lineWidth=6,e.beginPath(),e.moveTo(bh(t*.98),$(.68)),e.lineTo(bh(t*1.22),$(1.32)),e.stroke()}function Sh(e){e.beginPath(),e.moveTo(bh(-1.33),$(2.3)),e.lineTo(bh(-1.6),0),e.lineTo(bh(1.6),0),e.lineTo(bh(1.33),$(2.3)),e.quadraticCurveTo(bh(1.44),$(1.6),bh(1.42),$(.95)),e.quadraticCurveTo(bh(1.38),$(.72),bh(1.1),$(.69)),e.lineTo(bh(-1.1),$(.69)),e.quadraticCurveTo(bh(-1.38),$(.72),bh(-1.42),$(.95)),e.quadraticCurveTo(bh(-1.44),$(1.6),bh(-1.33),$(2.3))}function Ch(e,t){let n=pe(1024,864,e=>{z(e,`#d9dcdd`,0,0,1024,864),e.fillStyle=`#24282b`,Sh(e),e.fill();for(let t of[-1,1])e.fillStyle=`#1c62cc`,e.beginPath(),e.moveTo(bh(t*1.6),$(.47)),e.lineTo(bh(t*.58),$(.47)),e.quadraticCurveTo(bh(t*.2),$(.42),512,$(.04)),e.quadraticCurveTo(bh(t*.22),$(.24),bh(t*.62),$(.25)),e.lineTo(bh(t*1.6),$(.25)),e.fill(),e.beginPath(),e.moveTo(bh(t*1.6),$(.18)),e.lineTo(bh(t*.66),$(.18)),e.quadraticCurveTo(bh(t*.3),$(.15),bh(t*.08),$(.01)),e.quadraticCurveTo(bh(t*.3),$(.09),bh(t*.66),$(.11)),e.lineTo(bh(t*1.6),$(.11)),e.fill(),xh(e,t),e.fillStyle=`#c9ced1`,e.strokeStyle=`#1d2226`,e.lineWidth=5,e.beginPath(),e.roundRect(Math.min(bh(t*.7),bh(t*1.33)),$(.44),.63*vh,.41*vh,26),e.fill(),e.stroke();e.strokeStyle=`#04050599`,e.lineWidth=6,e.strokeRect(bh(-.55),$(2.05),1.1*vh,2.13*vh),e.strokeStyle=`#3b4146`,e.lineWidth=3,e.strokeRect(bh(-.51),$(2.01),1.02*vh,1.3*vh);let n=e.createLinearGradient(0,$(1.9),0,$(.74));n.addColorStop(0,`#5c6c72`),n.addColorStop(.45,`#8fa1a6`),n.addColorStop(1,`#3a464a`),e.fillStyle=n,e.beginPath(),e.roundRect(bh(-.41),$(1.92),.82*vh,1.17*vh,22),e.fill(),e.strokeStyle=`#060708`,e.lineWidth=9,e.stroke(),z(e,`#7f868a`,bh(-.57),$(.95),6,210),t&&(e.globalCompositeOperation=`multiply`,e.fillStyle=`#4a4e52`,Sh(e),e.fill(),e.globalCompositeOperation=`source-over`)});return n.roughness=t?.92:.27,n.metalness=.05,n.color.setScalar(t?.62:1),n.name=e?`車頭`:`車尾`,n}function wh(){let e=[-.18,0,.25,.5,.75,1,1.25,1.5,1.75,2.04,2.14,2.24,2.35,2.43,2.475,2.487],t=e=>{if(e<=2.04)return k;for(let t=7;t<_h.length;t++){let[n,r]=_h[t-1],[i,a]=_h[t];if(e<=r&&e>=a)return n+(i-n)*(r-e)/(r-a)}return .05},n=[],r=[],i=[];e.forEach((e,a)=>{let o=t(e),s=.27*(Math.max(0,e-.5)/2)**1.5;for(let t=0;t<=24;t++){let c=t/24*2-1,l=Math.abs(c),u=Math.sign(c),d=u*o*.92*l/.72,f=-.1*(l/.72)**2-s;if(l>.72){let e=Math.min(1,(l-.72)/.2)*Math.PI/2;d=u*o*(.92+.08*Math.sin(e)),f=-.1-s-.3*(1-Math.cos(e))}if(l>.99&&(f=-.82),n.push(d,e,f),r.push(bh(d)/1024,1-$(e)/864),!a||!t)continue;let p=a*25+t,m=p-24-1;i.push(m-1,m,p-1,p-1,m,p)}});let a=new Tt;return a.setAttribute(`position`,new Fe(n,3)),a.setAttribute(`uv`,new Fe(r,2)),a.setIndex(i),a.computeVertexNormals(),a}function Th(e,t,n){let r=be(e,0,0,t?T/2:-T/2,t?0:Math.PI);r.add(new V(wh(),Ch(t,t&&n.heading<0)));let i=pe(512,144,e=>{z(e,`#140807`,0,0,512,144),z(e,`#e8351e`,14,14,92,116,10),R(e,`R`,60,76,104,`#140807`),n.terminal.length>2?R(e,n.terminal,310,76,60,`#ff4a2c`):R(e,[...n.terminal].join(` `),312,76,112,`#ff4a2c`);for(let t=0;t<512;t+=6)z(e,`#14080788`,t,0,1.6,144);for(let t=0;t<144;t+=6)z(e,`#14080788`,0,t,512,1.6)},2.6),a=pe(160,72,e=>{z(e,`#0b0b0a`,0,0,160,72),R(e,n.run,80,39,62,`#ffa726`)},1.8);for(let e of[i,a])e.roughness=.95,e.color.setScalar(.12);ve(r,i,-1,1.84,-.14,.54,.152,0,-.13,-.1),ve(r,a,-1.12,.98,-.068,.2,.09,0,-.08);let o=t?L(0xfff3d8,.2,.1,9):L(0xb9bdbd,.15,.5),s=t?L(5903635,.2,.2):L(0xff1f12,.2,.1,6),c=L(0xff8a1a,.3,.1,2.2);for(let e of[-1,1])_e(r,oh,e*.9,.245,-.055,.145,.145,.03),_e(r,o,e*.9,.245,-.045,.115,.115,.035),_e(r,oh,e*1.17,.245,-.075,.12,.12,.03),_e(r,s,e*1.17,.245,-.065,.092,.092,.032),_e(r,oh,+e,2.16,-.28,.085,.085,.03),_e(r,c,+e,2.16,-.262,.06,.06,.03),N(r,rh,e*1.03,-.48,-.32,1.02,.42,.5,.05);N(r,oh,0,2.2,-.24,.2,.14,.06,.01,-.2),I(r,L(0xd0150f,.3,.1,1.4),0,2.2,-.205,.13,.085,.01,-.2),N(r,oh,0,-.2,-.26,2.98,.13,.56,.05),I(r,rh,0,-.185,.024,2.7,.02,.02),I(r,sh,0,-.5,-.6,2.3,.5,.6),N(r,nh,0,-.5,-.02,.5,.24,.34,.04),F(r,sh,0,-.5,.1,0,-.5,.19,.07,14)}function Eh(e){I(e,sh,0,-.17,0,2.86,.3,mh-.3);for(let t=-2;t<=2;t++)I(e,sh,t%2?.4:-.35,-.5,t*2.1,1.9,.5,1.6);for(let t of[-7.4,7.4]){for(let n of[-1.02,1.02])I(e,sh,n,-.62,t,.16,.24,3.1);I(e,sh,0,-.55,t,1.9,.24,.5);for(let n of[-1.1,1.1]){F(e,sh,-.8,-.667,t+n,.8,-.667,t+n,.07,8);for(let r of[-.75,.75])F(e,rh,r-.06,-.667,t+n,r+.06,-.667,t+n,.43,20)}}}function Dh(e,t,n){let r=1.24,i=.84;I(e,oh,t,1.66,-.005,n+.08,.05,.03),I(e,oh,t,r-i/2,-.005,n+.08,.05,.03);for(let a of[-1,1])I(e,oh,t+a*n/2,r,-.005,.06,i,.03);I(e,ph,t,r,-.012,n,i,.008)}function Oh(e,t,n,r){let i=(t+n)/2,a=n-t,o=r?a-1.62:0;if(I(e,nh,i,.395,-.012,a,.85,.024),I(e,nh,i,1.86,-.012,a,.4,.024),I(e,ch,i,.395,-.11,a,.85,.02),I(e,ch,i,1.86,-.11,a,.4,.02),r){for(let t of[-1,1]){let n=(a-o)/2;I(e,nh,i+t*(o+n)/2,1.24,-.012,n,.86,.024),I(e,ch,i+t*(o+n)/2,1.24,-.11,n,.86,.02)}Dh(e,i,o)}else I(e,nh,i,1.24,-.012,a,.86,.024),I(e,ch,i,1.24,-.11,a,.86,.02);for(let[t,n]of gh)I(e,ih,i,(t+n)/2,.002,a,n-t,.005);for(let t of[.55,.62,.69])I(e,rh,i,t,.002,a,.014,.006)}function kh(e,t,n,r){let i=M/2,a=t+n*i/2;I(e,nh,a,.36,-.055,i-.006,.76,.034),I(e,nh,a,1.83,-.055,i-.006,.2,.034);for(let t of[-1,1])I(e,nh,a+t*(i/2-.065),1.24,-.055,.13,1,.034);I(e,ph,a,1.24,-.058,i-.25,1,.008);for(let t of[-1,1])I(e,oh,a+t*(i/2-.135),1.24,-.045,.022,.99,.022);for(let t of[.75,1.73])I(e,oh,a,t,-.045,i-.25,.022,.022);I(e,oh,t+n*.008,.96,-.05,.015,1.9,.04);for(let[t,n]of gh)I(e,ih,a,(t+n)/2,-.036,i-.02,n-t,.004);ve(e,r[n<0?0:1],a,1.6,-.034,.22,.16)}function Ah(e,t){let n=M/2;I(e,nh,t,1.99,-.012,M,.14,.024),I(e,P(0xe2b714,.5),t,2,.002,M-.1,.055,.004),I(e,ch,t,1.99,-.12,M,.14,.04),I(e,rh,t,-.018,-.05,M+.04,.034,.13);for(let r of[-1,1])I(e,oh,t+r*(n-.006),.96,-.024,.014,1.93,.05),F(e,dh,t+r*(n+.06),.3,-.2,t+r*(n+.06),2,-.2,.018,8),I(e,P(9417408,.15,.1),t+r*(n+.05),.78,-.42,.02,.72,.44)}function jh(e,t,n){let r=mh/2,i=-r+(n?1.9:0),a=r-(t?1.9:0),o=a-i,s=(a+i)/2;I(e,lh,0,-.03,0,3.08,.06,mh),I(e,ch,0,2.12,s,2.96,.03,o);for(let t of[-.72,.72])I(e,fh,t,2.095,s,.16,.02,o-.4),F(e,dh,t*1.15,1.86,i+.3,t*1.15,1.86,a-.3,.017,6);for(let t=0;t<j;t++){let n=(t-(j-1)/2)*O;F(e,dh,0,0,n,0,2.1,n,.019,8)}for(let t=1;t<j;t++){let n=(t-j/2)*O;for(let t of[-1,1]){N(e,uh,t*1.24,.43,n,.44,.07,2.9,.02),N(e,uh,t*1.43,.72,n,.07,.48,2.9,.02,0,0,t*-.12),I(e,ch,t*1.36,.2,n,.2,.4,2.8);for(let r=-3;r<=3;r++)F(e,dh,t*.83,1.86,n+r*.42,t*.83,1.68,n+r*.42,.008,5),F(e,dh,t*.83,1.61,n+r*.42-.008,t*.83,1.61,n+r*.42+.008,.052,14)}}}function Mh(e,t,n,r,i){let a=t===0,o=t===ie-1,s=mh/2,c=.5,l=-s+(o?c:0),u=s-(a?c:0);Eh(e),jh(e,a,o),e.add(new V(qr(_h,l,u),ah));for(let t of[-5.2,5.2]){N(e,rh,0,2.5,t,1.7,.12,3.1,.04);for(let n=-7;n<=7;n++)I(e,sh,0,2.563,t+n*.19,1.5,.008,.06)}for(let t of[-.98,.98])I(e,rh,t,2.45,(l+u)/2,.06,.05,u-l);let d=pe(128,128,e=>{z(e,`#c9cccd`,0,0,128,128),R(e,String(m.terminal?.leadSouth?ie-t:t+1),64,68,104,`#1d2a3c`)}),f=pe(640,120,e=>{z(e,`#120706`,0,0,640,120),i.terminal.length>2?R(e,i.terminal,320,64,84,`#ff4a2c`):R(e,`${[...i.terminal].join(` `)}  ${i.english}`,320,64,78,`#ff4a2c`);for(let t=0;t<640;t+=6)z(e,`#12070688`,t,0,1.6,120);for(let t=0;t<120;t+=6)z(e,`#12070688`,0,t,640,1.6)},1.9);for(let t of[-1,1]){let a=be(e,t*k,0,0,t*Math.PI/2),o=Math.min(-t*l,-t*u),s=Math.max(-t*l,-t*u),c=o;for(let o=0;o<j;o++){let s=(o-(j-1)/2)*O;Oh(a,c,s-M/2,o>0),Ah(a,s);for(let[o,c]of[-1,1].entries())t===i.doorSide?kh(be(n[o],t*k,0,e.position.z,t*Math.PI/2),s,c,r.moving):kh(a,s,c,r.fixed);c=s+M/2}Oh(a,c,s,!1),I(a,rh,(o+s)/2,-.1,-.02,s-o,.15,.04),I(a,nh,(o+s)/2,2.05,-.012,s-o,.05,.024),ve(a,f,O,1.86,.003,.74,.14),ve(a,d,-O-.9,1.7,.003,.16,.16)}for(let t of[-1,1]){if(a&&t>0||o&&t<0){I(e,oh,0,1.05,t*(s-1.9),3,2.1,.06);continue}let n=new ut;n.moveTo(-1.58,-.1),_h.forEach(([e,t])=>n.lineTo(e*.995,t)),n.lineTo(1.58,-.1);let r=new qe;r.moveTo(-.55,0).lineTo(.55,0).lineTo(.55,1.95).lineTo(-.55,1.95).closePath(),n.holes.push(r);let i=new V(new Mt(n,{depth:.05,bevelEnabled:!1}),rh);i.position.z=t*s-.025,e.add(i);for(let n of[-.72,.72])I(e,oh,n,1.02,t*(s+.15),.1,2.1,.32);I(e,oh,0,2.05,t*(s+.15),1.54,.1,.32),I(e,oh,0,-.03,t*(s+.15),1.54,.08,.32)}a&&Th(e,!0,i),o&&Th(e,!1,i)}function Nh(){return[[`小心手指`,`#f3c312`],[`請勿倚靠`,`#f3c312`]].map(([e,t])=>pe(220,160,n=>{z(n,t,0,0,220,160),n.fillStyle=`#1b1c1b`,n.beginPath(),n.moveTo(110,16),n.lineTo(162,98),n.lineTo(58,98),n.fill(),R(n,`!`,110,74,58,t),R(n,e,110,130,42,`#1b1c1b`)}))}async function Ph(e,t,n){let r=new it,i=[new it,new it],a={fixed:Nh(),moving:Nh()};for(let e=0;e<ie;e++){let t=be(r,0,0,-T*(e+.5));m.rolling===`medium`?th(t,e,i,n):m.rolling===`circular`?mm(t,e,i,n):Mh(t,e,i,a,n)}let o=await Ks(e,r,t,n),s=[];for(let[r,a]of[-1,1].entries())s.push({model:await Ks(e,i[r],t,n),dir:a});for(let e of[o,...s.map(e=>e.model)])e.traverse(e=>{e.castShadow=!1,m.bends&&(e.frustumCulled=!1)}),n.heading<0&&(e.rotation.y=Math.PI);return()=>{let e=n.nose.value;o.visible=n.visible,o.position.set(n.x,0,e);for(let{model:t,dir:r}of s)t.visible=n.visible,t.position.set(n.x,0,e-n.heading*n.doorSide*r*n.doors*hh)}}async function Fh(e,t){let n=[];for(let r of br)r.idle||n.push(await Ph(e,t,r));return()=>{for(let e of n)e()}}var Ih=m.infoBoard?.style!==void 0,Lh=Ih?`#ff4030`:`#ff9a1f`,Rh=Ih?`#ff4030`:`#58e27a`,zh=1536,Bh=320,Vh=15;function Hh(e,t){if(e.idle)return{status:`停用`,message:`本月台暫停使用，請至對面月台候車`};let{arrival:n,doors:r}=e;if(n>Vh){let e=Math.ceil(n);return{status:`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`,message:`列車進站時請勿靠近月台門`}}return n>0?{status:`進站中`,message:`列車進站，請退至候車線後方`}:{status:`停靠中`,message:r>0&&!t?`車門關閉中，請勿強行進出`:`請先讓車上旅客下車`}}function Uh(e,t){let n=document.createElement(`canvas`);n.width=zh,n.height=Bh;let r=n.getContext(`2d`),i=new lt(n);i.colorSpace=Ct,i.anisotropy=8;let a=new ze({map:i,color:new dt().setScalar(2)}),o=new wt(we.width-.05,we.height-.05);for(let n of we.z)for(let r of[-1,1]){let i=new V(o,a);i.position.set(t.platform+t.side*we.x,we.y+we.height/2,n+r*(we.face+.002)),r<0&&(i.rotation.y=Math.PI),e.add(i)}let s=``,c=0,l=!0;return()=>{t.doors!==c&&(l=t.doors>c),c=t.doors;let{status:e,message:n}=Hh(t,l);if(s!==e+n){s=e+n,z(r,`#0b0908`,0,0,zh,Bh),t.terminal.length>2?(R(r,`往 `+t.terminal,500,62,88,Lh),R(r,t.english,500,142,56,Lh)):(R(r,`往 `+t.terminal,290,92,118,Lh),R(r,t.english,745,98,78,Lh)),R(r,e,1250,92,e.includes(`:`)?136:118,e.includes(`:`)?Lh:`#ff5a36`),R(r,n,768,232,98,Rh);for(let e=0;e<zh;e+=6)z(r,`#00000077`,e,0,1.8,Bh);for(let e=0;e<Bh;e+=6)z(r,`#00000077`,0,e,zh,1.8);i.needsUpdate=!0}}}function Wh(e){let t=br.map(t=>Uh(e,t));return()=>{for(let e of t)e()}}function Gh(e,t){if(m.underground)return e=>{};let n=me(4338),r=2300,i=new Float32Array(r*3);for(let e=0;e<r;e++)i.set([(n()*2-1)*l,n()*3.4+.13,(n()*2-1)*u],e*3);let a=new wt(1,1),o=new pt;o.index=a.index,o.attributes={position:a.attributes.position,uv:a.attributes.uv},o.setAttribute(`origin`,new xt(i,3)),o.instanceCount=r;let s=qt(0),c=qt(t.position.clone().normalize()),d=qt(t.shadow.matrix),f=t.shadow.map.depthTexture,p=Rt(`vec3`,`vDustShadowUV`),h=Rt(`float`,`vDustLight`),g=new Ut;g.transparent=!0,g.depthWrite=!1,g.blending=2,g.fog=!1,g.vertexNode=Mn(()=>{let e=Cn(`origin`,`vec3`),t=U(Sn),n=s.mul(.45).add(t.mul(2.684)),r=e.add(H(Fn(n).mul(.22),$n(n.mul(1.5)).mul(.092),$n(n.mul(.57)).mul(.46))),i=r.sub(Qn),a=In(i),o=d.mul(cn(r,1)).xyz;p.assign(H(o.x,o.y.oneMinus(),o.z));let l=U(.031).add(zt(q(0,Hn(hn(i),c)),9).mul(.65));h.assign(l.mul(G(3,10,a).oneMinus()).mul(G(.15,1.15,a)).mul(U(.7).add($n(n.mul(5)).mul(.3))).mul(so(oo,r)));let u=Wn(U(3.6).div(q(.15,a)),1.3,6),f=Ln.mul(En.mul(cn(r,1))),m=vn.xy.mul(u).mul(2).div(fn).mul(f.w);return cn(f.xy.add(m),f.z,f.w)})(),g.fragmentNode=Mn(()=>{let e=G(0,.5,In(un().sub(.5))).oneMinus(),t=W(f,p.xy).compare(p.z),n=e.mul(h).mul(t);return cn(1,.821,.59,n)})();let _=new V(o,g);return _.frustumCulled=!1,e.add(_),e=>{s.value=e}}function Kh(e){let t=new Tt;t.setAttribute(`position`,new Fe([0,0,-.051,-.015,.003,-.023,.015,.004,-.023,-.021,.009,.004,0,0,.004,.021,.008,.004,-.013,.01,.026,.012,.008,.026,0,.018,.042],3)),t.setIndex([0,1,4,0,4,2,1,3,4,2,4,5,3,6,4,4,7,5,6,8,4,4,8,7]),t.computeVertexNormals();let n=new Qe({side:2,roughness:.79});n.userData={organic:!0,finish:`windfall`};let r=me(7884),i=ed().roofHoles.flatMap(e=>Array.from({length:Math.ceil(e.rx*e.rz)},()=>{let t=r()*Math.PI*2,n=Math.sqrt(r())*.8,i=e.x+n*e.rx*Math.cos(t);return{x:i,z:e.z+n*e.rz*Math.sin(t),top:m.ceilingY(i)+.5,phase:r(),speed:.056+r()*.116,span:(r()-.3)*2.2,size:.38+r()*.57}})),a=new st(t,n,i.length);a.instanceMatrix.setUsage(Me),a.frustumCulled=!1,a.receiveShadow=!0;let o=[9598771,9015330,0xaa5b17,6190877,0xb4903a].map(e=>new dt(e));i.forEach((e,t)=>a.setColorAt(t,o[t%o.length])),e.add(a);let s=new rt;return e=>{i.forEach(({x:t,z:n,top:r,phase:i,speed:o,span:c,size:l},u)=>{let d=(i+o*e)%1,f=d*37+i*100,p=Math.sin(1.48*e+n*.21);s.position.set(t-c*d+.35*Math.cos(f*.76)*d+p*.34*d,(1-d)*r-.16+.11*Math.cos(f*1.29),n+.5*Math.sin(f*.81)*d-.76*d),s.rotation.set(f*1.22,.58*f,Math.sin(f)*1.37+p),s.scale.setScalar(l),s.updateMatrix(),a.setMatrixAt(u,s.matrix)}),a.instanceMatrix.needsUpdate=!0}}var{sin:qh,cos:Jh,abs:Yh,PI:Xh}=Math;function Zh(e){let t=me(91147),n=(e,n)=>e+(n-e)*t(),r=[],i=[],a=[],o=[],s=new dt;function c(e,t,n,a,c=1,l=0,u=.95){return s.setHex(a),i.push(s.r*c,s.g*c,s.b*c),r.push(e,t,n),o.push(u,l),r.length/3-1}let l=new Map;function d(e,r,i){let o=Math.floor(r*2);for(let t=o-1;t<=o+1;t++){let n=l.get(t);if(n)for(let t of n){let n=Math.hypot(t.x-e,t.z-r)-t.r;i=Math.min(i,n*.97)}}if(i<.033)return 0;l.has(o)||l.set(o,[]),l.get(o).push({x:e,z:r,r:i});let s=6.28*t(),u=mo+n(.004,.014),d=[6328360,7973430,3702582,6722098,3439417,0x9fac2c][Math.floor(6*t())],f=c(e,u,r,0xadc454,.86,0,1.65),p=i>.074?42:15,m=n(.015,.07),h=n(.81,.99);for(let o=0;o<=p;o++){let l=s+(m+o/p*(2-2*m))*Xh,g=t()<.026,_=i*(g?.85:n(.966,1.022)),v=u+i*(.047+.025*qh(5*l)+.047*Jh(3*l)),y=Jh(l)*_,b=qh(l)*_*h,x=c(e+.62*y,u+i*(o%3?.004:-.021),r+.62*b,d,o%3?.64:1.06);c(e+y,v,r+b,g?9988899:d,n(.83,1.4),0,.56),o>0&&a.push(f,x,x-2,x-2,x,x-1,x-1,x,x+1)}return i}function f(e,n,r,i,o,s){let l=t()>.47,u=o?l?0xfffbec:0xc79fee:l?0xfffdf4:0xffbc16,d=o?0:.26;for(let t=0;t<s;t++){let l=t*2.4,f=t/s,p=Jh(l)*i,m=qh(l)*i,h=o?.21:.41,g=o?1-.49*f:1,_=i*(o?.32+.67*f:.32+.14*Jh(l)),v=c(e,n,r,0xffb910,.82,d);for(let t of[-1,1])c(e+p*g*.53+m*h*t,n+_*.36,r+m*g*.53-p*h*t,u,.85,d);c(e+p*g*.67,n+_*.26,r+m*g*.67,u,.62,d),c(e+p*g,n+_,r+m*g,u,1.48,d,.36),a.push(v,v+1,v+3,v,v+3,v+2,v+1,v+4,v+3,v+3,v+4,v+2)}let f=c(e,n+i*(o?.66:.29),r,0xffdf21,1.46,d);for(let t=0;t<=7;t++){let o=t*2*Xh/7,s=c(e+.31*i*Jh(o),n+.13*i,r+.31*i*qh(o),0xf19709,.95,d);t&&a.push(f,s,s-1)}}function p(e,r,i,a){let o=d(e,r,.101);o>.065&&f(e,mo+.019,r,o*n(.67,1.02),!0,19);let s=t()*6.28;for(let o=1;o<=i;o++){let c=Math.sqrt(o),l=s+o*2.399+n(-.3,.3),u=e+.153*Jh(l)*c*(a?1:.61),p=r+.219*qh(l)*c,m=n(.052,.159)*(1-o/i*.57);if(!vo.some(([e,t])=>u>=e+(e===yo[0]?.12:.06)+m&&u<=t-(t===yo[1]?.12:.06)-m))continue;let h=d(u,p,m);h>.052&&o>4&&t()>.927&&f(u,mo+.016,p,h*.65,!0,14)}}for(let e of[-1,1])for(let r=1-u;r<u;r+=n(1.8,4.5))e===_r.side&&r<cs||(p(bo(e,n(9.2,9.85)),r,21,!0),t()<.53&&p(bo(e,n(6.6,7.05)),r+1.36,13,!1));for(let[e,t]of[[-6.9,4.2],[-8.96,3.4],[6.8,13.9],[8.94,10.3],[9.27,16.7]])p(bo(e<0?-1:1,Yh(e)),t,18,!1);for(let e=0;e<2600;e++){let e=n(-de,de),t=n(1-u,u-1),r=Mo(e,t);if(r>.014||r<-.41)continue;let i=n(.47,1.32);for(let r=0;r<7;r++){let r=e+n(-.16,.16),o=t+n(-.23,.23),s=n(.084,.267)*i,l=r+n(-.045,.045),u=c(r,0,o,3634977);c(r+.006,0,o+.003,5869840),c(l,s,o,9026337,.8,.26),c(l+.0025,s,o+.002,6657830,.8,.26),a.push(u,u+1,u+2,u+1,u+2,u+3),f(l,s,o,n(.011,.029)*i,!1,6)}}let m=new Tt;m.setIndex(a),m.setAttribute(`position`,new Fe(r,3)),m.setAttribute(`uv`,new Fe(o,2)),m.setAttribute(`color`,new Fe(i,3)),m.computeVertexNormals();let h=new Qe({roughness:.56,vertexColors:!0,side:2});h.userData={organic:!0,sway:!0,finish:`pond`};let g=new V(m,h);g.castShadow=g.receiveShadow=!0,e.add(g)}function Qh(){let e=document.createElement(`canvas`);e.width=640,e.height=320;let t=e.getContext(`2d`);t.fillStyle=`#e7e7d7`,t.fillRect(0,0,640,320),t.strokeStyle=`#73969c4d`;for(let e=-10;e<=20;e++)for(let n=0;n<25;n++)t.beginPath(),t.ellipse(e*46+Math.sin(n*.23)*45,n*14,26,14,.68,0,Math.PI*2),t.stroke();t.fillStyle=`#c4202c`,t.fillRect(0,0,640,27),t.fillStyle=`#23222b`,t.font=`bold 41px "Microsoft JhengHei", "PingFang TC", "Noto Sans TC", sans-serif`,t.fillText(`單 程 票`,30,80),t.font=`bold 55px "Microsoft JhengHei", "PingFang TC", "Noto Sans TC", sans-serif`,t.fillText(`${[...m.zh].join(` `)}　→　${[...m.zh].join(` `)}`,30,164),t.font=`28px "Microsoft JhengHei", "PingFang TC", "Noto Sans TC", sans-serif`,t.fillText(`限當日使用　　出站收回`,30,226),t.fillText(`2126.12.24　16:12　　${m.zh}站`,30,286),t.beginPath(),t.arc(544,79,32,0,Math.PI*2),t.lineWidth=5,t.strokeStyle=t.fillStyle=`#b63e27`,t.stroke(),t.textAlign=`center`,t.fillText(`驗`,544,89);let n=new lt(e);return n.colorSpace=Ct,n.anisotropy=4,n}function $h(){let e=new wt(1,.5,10,2),t=new pt;t.index=e.index,t.attributes=e.attributes;let n=me(172446),r=new Float32Array(864);for(let e=0;e<216;e++){let t=(e%2?1:-1)*(2.9+2.3*n()),i=(e/216*2-1)*(w-1)+n();r.set([t,i,n(),n()],e*4)}r.set([3.86,18,.78,.95],0),t.setAttribute(`seed`,new xt(r,4)),t.instanceCount=216;let i=Qh(),a=Rt(`vec2`,`vTicketUV`),o=Rt(`vec3`,`vTicketLighting`),s=e=>{let t=$n(e),n=Fn(e);return Kn(n,t,t.negate(),n)},c=new Ut;return c.side=2,c.fog=!1,c.vertexNode=Mn(()=>{let e=Cn(`seed`,`vec4`),t=X.field,n=Wn(e.y.sub(t.w).mul(.021),-.5,.64),r=t.x.sub(.86).sub(n.mul(.48)).sub(e.w.mul(2.16)),i=G(0,U(1.83).add(e.z.mul(1.7)),r),c=q(0,t.x.sub(yr).add(n.mul(.37)).add(e.z.mul(.28))),l=e.z.mul(161).add(r.mul(U(.45).add(e.w.mul(.8)))),u=i.mul(U(.36).add(e.z.mul(2.29)).add($n(l).mul(.175))),d=q(0,u.sub(c.mul(c).mul(2.98))).toVar(),f=i.mul(G(0,.96,c).oneMinus()),p=H(e.x.add(f.mul($n(l).mul(.22).add(Fn(l.mul(1.87)).mul(.13)))),d.add(.013),e.y.add(f.mul(Fn(l).mul(.54).sub(r.mul(.275))))).toVar(),m=t.x.sub(5.12);nr(Sn.equal(0),()=>{p.x.assign(e.x.add($n(m.mul(1.08)).mul(.286))),p.y.assign(U(.014).add(q(0,U(1.49).add($n(m.mul(.67)).mul(.45)).mul(G(0,1.46,r)).sub(c.mul(c).mul(2.98))))),p.z.assign(e.y.sub(m.mul(.117)).sub(q(0,m.sub(.97)).mul(.43))),d.assign(p.y.sub(.014))});let h=G(0,.53,r).mul(G(.24,1.16,c).oneMinus()).mul(G(.25,.69,Kt(Qn,p))),g=G(0,.15,d),_=g.mul($n(l.mul(3)).mul(.34).add(.21)),v=H(vn.x,vn.y,_.mul(vn.x).mul(vn.x).add(vn.x.mul(vn.y).mul(g).mul(.078))).toVar(),y=H(_.mul(vn.x).mul(-2),vn.x.mul(g).mul(-.078),1).toVar(),b=s(l.mul(3).add(e.w.mul(7))).toVar(),x=s(U(-1.57).add(g.mul(U(1.37).add($n(l.mul(1.81)).mul(1.23))))).toVar(),S=s(l.add(e.z.mul(32))).toVar();nr(Sn.equal(0),()=>{b.assign(s(U(.26).add(m.mul(.55)))),x.assign(s(U(-1.57).add(g.mul(U(1.42).add($n(m.mul(3.7)).mul(.29)))))),S.assign(s(U(.15).add(m.mul(.53)).add(q(0,m.sub(.85)).mul(1.47))))}),v.xy.assign(b.mul(v.xy)),y.xy.assign(b.mul(y.xy)),v.yz.assign(x.mul(v.yz)),y.yz.assign(x.mul(y.yz)),v.xz.assign(S.mul(v.xz)),y.xz.assign(S.mul(y.xz));let C=p.add(v.mul(U(.103).add(e.w.mul(.088))).mul(h)),w=H(Ja.x,Ja.y,Ja.z),T=zt(Y(Hn(hn(y),w)),2);return o.assign(H(.145,.287,.364).add(H(1.41,.51,.109).mul(T).mul(t.z)).mul(J(.4,1,g))),a.assign(un()),Ln.mul(En.mul(cn(C,1)))})(),c.fragmentNode=Mn(()=>{let e=W(i,a).rgb,t=H(.26,.29,.3).mul(U(.59).add(e.mul(.4))),n=Lt($t,e,t);return cn(n.mul(o),1)})(),new V(t,c)}function eg(){let e=12e3,t=me(516),n=new Float32Array(e*3);for(let r=0;r<e;r++)n.set([t()*21-10.5,t(),(t()*2-1)*w],r*3);let r=new wt(1,1),i=new pt;i.index=r.index,i.attributes={position:r.attributes.position,uv:r.attributes.uv},i.setAttribute(`origin`,new xt(n,3)),i.instanceCount=e;let a=Rt(`float`,`vEmberBright`),o=Rt(`float`,`vEmberSlant`),s=new Ut;return s.transparent=!0,s.blending=2,s.depthWrite=!1,s.fog=!1,s.vertexNode=Mn(()=>{let e=Cn(`origin`,`vec3`),t=X.field,n=t.x,r=U(Sn),i=r.mul(2.413),s=G(3.9,4.6,Y(e.x)),c=n.sub(.78).sub(e.y.mul(3.42)),l=Wn(c.mul(.19),0,1),u=G(10.93,12.93,n),d=l.mul(l).mul(U(3).sub(l.mul(2))).add(u),f=e.y.mul(U(3.6).add(s.mul(15))).mul(d),p=H(e.x,f,e.z).add(d.mul(H($n(i.add(c)).mul(.43).add(u.mul(2.1)),Fn(i.add(c.mul(.81))).mul(.26),$n(i.add(c.mul(.65))).mul(.53).sub(n.mul(.232)).sub(u.mul(4))))),m=Kt(p,Qn),h=U(.61).add($n(r.mul(.98).add(n.mul(1.22))).mul(.39)),g=t.y.mul(G(6,23,m).oneMinus()).mul(G(.21,1,m)).mul(G(.02,.49,f));a.assign(g.mul(h).mul(h).mul(U(1.14).add(e.y.mul(5.2)))),o.assign(U(1).sub(u.mul(.79)));let _=Wn(e.y.mul(37).add(7).div(q(m,.2)),3.1,26),v=Ln.mul(En.mul(cn(p,1))),y=vn.xy.mul(_).mul(2).div(fn).mul(v.w);return cn(v.xy.add(y),v.z,v.w)})(),s.fragmentNode=Mn(()=>{let e=un().sub(.5),t=In(e),n=In(e.mul(K(1,o))),r=G(.011,.129,n).oneMinus(),i=H(1,.283,.038).mul(Bt(t.mul(-8)).mul(.24).add(r.mul(2.3)));return cn(i,a.mul(G(.33,.5,t).oneMinus()))})(),new V(i,s)}function tg(e){let t=new it;for(let e of[$h(),eg()])e.frustumCulled=!1,t.add(e);return e.add(t),()=>t.visible=X.seconds>.46&&X.seconds<13.69}var ng=!Ts,rg=22,ig=e=>e.rise>0?.56:.76;function ag(e){let t=document.getElementById(`crossing`),n,r=fi;fi&&document.body.classList.remove(`help`);let i=()=>fi?window.parent:n?.contentWindow??void 0;function a(e){if(n||fi)return;let t=new URLSearchParams(location.search);t.delete(`year`),t.set(`station`,e),t.set(`from`,pi.station),t.set(`within`,pi.station),n=document.createElement(`iframe`),n.className=`platform`,n.allow=`autoplay; camera; fullscreen`,n.inert=!0,n.src=location.pathname+`?`+t.toString(),document.body.append(n)}function o(e){n&&(n.classList.toggle(`active`,e),n.inert=!e)}function s(){r=!0,t.classList.remove(`show`),e.rest()}function c(t){let r=dp(t),c=i(),l=e.pose(t);fi&&r.to!==di?ui(r.to):(a(r.to),c?.platform?(s(),fi||(o(!0),oi(r.to,pi.station)),c.platform.arrive(l)):!fi&&n?.contentDocument?.getElementById(`loading`)?.classList.contains(`failed`)&&ui(r.to))}return window.platform={arrive(t){r=!1,fi||(o(!1),oi(pi.station,n&&new URL(n.src).searchParams.get(`station`)||void 0)),window.focus(),e.arrive(t)},rest:s,openMap:ai},li(()=>{pi.station||!r||fi||(n?.contentWindow?.platform?.rest(),r=!1,o(!1),window.focus(),e.reset())}),{get resting(){return r},cross:c,update(){if(!ng||X.age.value>0||e.streaming)return;let n=m.links&&ni.find(t=>dp(t)&&Math.hypot(e.x-t.x,e.z-t.foot)<rg);n&&a(dp(n).to);let{reached:r}=e,o=r&&dp(r);t.classList.toggle(`show`,!!o&&!o.hall);let{onto:s}=e,l=s&&dp(s.flight);r&&o&&!o.hall?c(r):s&&l&&!l.hall&&s.passed>ig(s.flight)&&i()?.platform&&(!fi||l.to===di)&&c(s.flight)}}}var og=e=>si.find(({code:t})=>t===/^[A-Z]+/.exec(e)[0]),sg={zh:{board:`路網示意圖`,boardAsk:`要回到路線圖嗎？`,boardGo:`回路線圖`,boardStay:`留在這裡`,train:e=>`往${e.terminal}的列車`,trainAsk:`要上車嗎？會回到路線圖`,trainGo:`上車`,trainStay:`留在月台`,hall:`大廳層`,hallAsk:`要出站嗎？會回到路線圖`,hallGo:`出站`,lower:e=>`${e} 月台`,lowerAsk:`這一層還沒有場景，要出站回到路線圖嗎？`,stairsStay:`留在這裡`,link:e=>`${og(e).zh}月台`,linkAsk:`要走過去嗎？`,linkGo:`前往`,change:e=>`轉乘${og(e).zh}`,changeAsk:`要轉乘，還是出站回到路線圖？`},en:{board:`Route map`,boardAsk:`Return to the metro map?`,boardGo:`Open map`,boardStay:`Stay here`,train:e=>`Train to ${e.english}`,trainAsk:`Board and return to the metro map?`,trainGo:`Board`,trainStay:`Stay`,hall:`Concourse`,hallAsk:`Leave the station and return to the metro map?`,hallGo:`Leave`,lower:e=>`Platform ${e}`,lowerAsk:`This level is not built yet. Leave and return to the metro map?`,stairsStay:`Stay here`,link:e=>`${og(e).en} platform`,linkAsk:`Walk over there?`,linkGo:`Go`,change:e=>`${og(e).en} line`,changeAsk:`Transfer, or leave and return to the metro map?`}},cg=1.6;function lg({x:e,z:t,yaw:n}){return Di.some(r=>{if(m.noticesAlong){let i=r.x-e;return Math.abs(t-r.z)<1.25&&Math.abs(i)<2.3&&-Math.sin(n)*Math.sign(i)>.7}let i=r.z-t;return Math.abs(e-r.x)<1.25&&Math.abs(i)<2.3&&-Math.cos(n)*Math.sign(i)>.7})}var ug=Array.from({length:ce},(e,t)=>se(t)+C),dg=c===void 0?Math.min(4.5,f-.4):f-.8;function fg({x:e,z:t}){if(ug.some(e=>Math.abs(t-e)<1))return br.find(t=>t.visible&&t.doors>.98&&t.reachable&&e*t.side>dg)}function pg(e,t){let n=document.getElementById(`exit`),r=document.getElementById(`exitGo`),i=document.getElementById(`exitStay`),a=document.getElementById(`exitLeave`),o,s,c;function l(e){let t=sg[document.documentElement.lang===`en`?`en`:`zh`];if(e===`board`)return[t.board,t.boardAsk,t.boardGo,t.boardStay];if(!(`foot`in e))return[t.train(e),t.trainAsk,t.trainGo,t.trainStay];let n=dp(e);return n?.hall?[t.hall,t.changeAsk,t.change(n.to),t.stairsStay,t.hallGo]:!n&&e.rise<0&&m.downTo?[t.lower(m.downTo),t.lowerAsk,t.hallGo,t.stairsStay]:n?[t.link(n.to),t.linkAsk,t.linkGo,t.stairsStay]:[t.hall,t.hallAsk,t.hallGo,t.stairsStay]}function u(e){if(e===o||(o=e,n.classList.toggle(`show`,!!e),n.inert=!e,!e))return;let t=l(e);for(let[e,n]of[`exitName`,`exitAsk`,`exitGoText`,`exitStayText`,`exitLeaveText`].entries())document.getElementById(n).textContent=t[e]??``;a.hidden=!t[4]}function d(){c&&(c.shut=0),c=void 0}function f(){if(o){if(o===`board`)ai();else if(`foot`in o){let e=dp(o);e?ng?t(o):ui(e.to):ai()}else c=o,u(void 0)}}function p(){s=o,u(void 0),e.focus()}return r.onclick=f,i.onclick=p,a.onclick=ai,window.addEventListener(`keydown`,e=>{!pi.station||!o||e.metaKey||e.ctrlKey||e.altKey||e.repeat||(e.code===`KeyE`?f():e.code===`KeyQ`?p():e.code===`KeyX`&&!a.hidden&&ai())}),li(d),n.inert=!0,(e,t)=>{if(c){if(c.departure===0)return d();if(c.shut=Math.min(1,c.shut+e/cg),c.shut<1)return;X.railSeconds+=c.departure,ai();return}let n=X.age.value%1==0&&X.seconds<0&&!t.streaming,{reached:r}=t,i=r&&dp(r),a=n?t.climbing?i&&!i.hall&&ng?void 0:r:lg(t)?`board`:X.age.value===0?fg(t):void 0:void 0;a!==s&&(s=void 0),u(a===s?void 0:a)}}var mg=new URLSearchParams(location.search),hg=mg.get(`perf`)===`1`,{presentOnly:gg}=m,_g=!gg&&mg.get(`year`)===`2126`,vg=Jd(_g);async function yg(){let e=document.querySelector(`canvas`),t=new gt,n=new De(61,innerWidth/innerHeight,.045,420);n.coordinateSystem=tt,n._reversedDepth=!0;let i;try{i=new r({canvas:e,powerPreference:`high-performance`,reversedDepthBuffer:!0,trackTimestamp:!0}),await i.init()}catch(e){throw new qd(`webgpu`,``,e)}if(!i.backend.isWebGPUBackend)throw new qd(`webgpu`);i.outputColorSpace=je;let a=!1;i.onDeviceLost=()=>{a=!0,vg.fail(new qd(`lost`))},Ef(i);let o=Ts?void 0:(await mi(async()=>{let{createAvatar:e}=await import(`./avatar-BYAaDvrR.js`);return{createAvatar:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]),import.meta.url)).createAvatar(),s=i.backend.device?.limits?.maxTextureDimension2D??4096;ji(Ts?Math.min(4096,s):s);let c=Va(i);vg.progress(2);let l=0;function u(e){return l++,vg.progress(2+2*l),e}let d=e=>Df(e).then(u),[f,p,m,h,g]=await Promise.all([d(`sunrise`),d(`summer`),Ms().then(u),gg?void 0:Ms(!0).then(u),Uo(Er(d))]);vg.progress(39),await gi();let _=await Fd();vg.progress(45),await gi();let v=await zi(_);vg.progress(48),await gi();let y=gg?new it:await Id(_);vg.progress(54),await gi();let b=e=>{},x=b;gg||(Zh(y),await gi(),await bs(y),b=Yo(y),b(0),x=Kh(y),x(0)),await c;let S=Tr();await Ka([v,y],S instanceof lt?[{texture:S,hint:`singleChannel`,colorSpace:`linear`,apply:wr}]:[]),await gi(),Gs(v,m),h&&Gs(y,h,null,g),t.add(v);let C=new gt;C.add(y);let w=await Dl(t,m);vg.progress(58),await gi();let T=new zn(i),E=await tf(t,i,f,await Gd(v),T,e=>vg.progress(62+4*e));vg.progress(72),await gi(),gg&&(C.environment=t.environment);let D=gg?E:await tf(C,i,p,await Gd(y),T,e=>vg.progress(76+4*e),!0);T.dispose(),vg.progress(86),await gi();let O=await Fh(t,m),k=Wh(t),A=e=>{pr(e,X.rate),O(),w(),k()};await Ha();let ee=Gh(t,E),j=gg?b:Gh(C,D),te=tg(t);vg.progress(88),await gi(),await o?.ready;let ne=Hf(i,n,{scene:t,sun:E},{scene:C,sun:D},g,o),M=Mf(i,hg,oe);vg.bindPerf(()=>M.toggle()),document.getElementById(`toggleStats`).onclick=()=>vg.togglePerf(),vg.syncPerf(hg);let re=vp(e,n,vg,o),ie=ag(re),ae=pg(e,ie.cross);_g&&(X.travel(),X.age.value=1);function oe(){let e=window.visualViewport?.width??innerWidth,t=window.visualViewport?.height??innerHeight;n.aspect=e/t,n.fov=n.aspect<1?He.clamp(68+(1-n.aspect)*28,67,84):He.clamp(68-(n.aspect-1)*9,52,67),n.updateProjectionMatrix();let r=Math.min(Ts?1.35:1.6,devicePixelRatio,Math.sqrt((Ts?125e4:35e5)/(e*t))),i=!Ts&&M.pixelRatio||r;ne.resize(e,t,Math.min(i,s/Math.max(e,t)))}let se=innerWidth,ce=innerHeight,le=devicePixelRatio;if(oe(),re.update(0,0),vg.progress(90),await ne.prepare(e=>vg.progress(91+2*e)),o?.root.removeFromParent(),qa(i,[t,C],[f,p,m,...h?[h]:[],g.erosion,g.bank,g.waves]),i.onDeviceLost=()=>{},a)return;(se!==innerWidth||ce!==innerHeight||le!==devicePixelRatio)&&oe(),window.addEventListener(`resize`,oe),window.visualViewport?.addEventListener(`resize`,oe);let ue=performance.now(),de=0,fe=0;function pe(e){let t=Math.max(0,Math.min((e-ue)*.001,.072));if(ue=e,document.hidden||!pi.station||ie.resting){requestAnimationFrame(pe);return}de+=t,X.advance(t,re.z,re.streaming),Ho.value=de,vg.display(de,X.age.value,X.future),fe+=t*X.rate,X.age.value<1&&(A(X.railSeconds),te(),ee(fe)),X.age.value>0&&(j(de),x(de),b(de));let n=re.update(t,de);ae(t,re),ie.update(),M.setFuture(X.age.value>=.5),M.begin(e),ne.draw(de,n),M.end(e),requestAnimationFrame(pe)}pe(ue),vg.progress(100),vg.ready()}yg().catch(e=>{Ha(),console.error(e),vg.fail(e)});