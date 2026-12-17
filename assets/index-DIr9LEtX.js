import{a as e,i as t,n,r,t as i}from"./three-renderer-FUP0_YzV.js";import{A as a,At as o,Bn as s,C as c,En as l,F as u,Ft as d,H as f,Hn as p,I as m,In as h,J as g,L as _,M as v,Mt as y,N as b,O as x,Pn as S,Rn as C,Rt as w,Sn as T,St as E,Tn as D,Tt as O,Un as k,V as A,Vt as j,W as M,Xn as N,Y as P,Yn as ee,_ as F,a as I,at as te,b as ne,cr as L,ct as re,d as ie,dr as ae,dt as oe,er as se,f as ce,g as le,gt as ue,ht as R,i as de,k as fe,kn as pe,kt as me,l as he,lr as ge,mt as _e,o as ve,ot as ye,p as be,pn as xe,pt as Se,q as Ce,rn as we,s as Te,sr as Ee,tt as De,u as Oe,un as ke,x as Ae,yn as je,z as Me,zn as Ne}from"./three-core-Y5-DT6bm.js";import{Ar as Pe,At as z,D as Fe,Et as Ie,Fr as Le,Gr as Re,Hr as ze,Ir as Be,K as Ve,Kt as He,Ln as Ue,M as We,Nt as Ge,Ot as Ke,Pn as qe,Pr as Je,Pt as Ye,R as Xe,Rr as Ze,Sn as Qe,Sr as $e,St as et,Vn as tt,X as nt,Xr as rt,Yr as it,Zn as at,Zr as ot,_i as B,_r as st,_t as ct,ai as lt,br as ut,ci as dt,cr as ft,ct as pt,d as mt,dn as ht,dr as gt,en as _t,er as vt,fi as yt,fr as bt,g as xt,gi as St,hi as Ct,hr as wt,ht as Tt,it as Et,jt as Dt,k as Ot,kt,l as At,mi as jt,mr as Mt,mt as Nt,ni as Pt,nr as Ft,nt as It,oi as Lt,ot as Rt,q as zt,qt as Bt,rt as Vt,tn as Ht,tr as Ut,un as Wt,ur as Gt,v as Kt,vi as V,vr as qt,vt as Jt,w as Yt,wi as Xt,xn as Zt,yi as Qt,yr as $t}from"./three-tsl-DmEdZDsA.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var en=new L;function tn(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;en.copy(t),en[r]=0,en.normalize();let l=.5*o/(o+s),u=1-en.angleTo(e)/c;return Math.sign(en[n])===1?u*l:s/(o+s)+l+l*(1-u)}var nn=class e extends I{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new L,c=new L,l=new L(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new L,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=tn(m,c,`z`,`y`,i,n),f[a+1]=1-tn(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-tn(m,c,`z`,`y`,i,n),f[a+1]=1-tn(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-tn(m,c,`x`,`z`,i,e),f[a+1]=tn(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-tn(m,c,`x`,`z`,i,e),f[a+1]=1-tn(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-tn(m,c,`x`,`y`,i,e),f[a+1]=1-tn(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=tn(m,c,`x`,`y`,i,e),f[a+1]=1-tn(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},rn=new Map,an=[],on=[],sn=[],cn=[],ln=[],un=new Map,dn=8,fn=[];function pn(e){let t=rn.get(e);t||rn.set(e,t={floors:[],obstacles:[],pillars:[],walls:new Map,ways:[]}),an=t.floors,on=t.obstacles,sn=t.pillars,un=t.walls,cn=t.ways}function mn(e){cn.push(e)}function hn(e,t,n,r,i,a){let o={ax:e,az:t,bx:n,bz:r,y0:i,y1:a};for(let i=Math.floor((Math.min(e,n)-1)/dn);i<=Math.floor((Math.max(e,n)+1)/dn);i++)for(let e=Math.floor((Math.min(t,r)-1)/dn);e<=Math.floor((Math.max(t,r)+1)/dn);e++){let t=i+`,`+e,n=un.get(t);n?n.push(o):un.set(t,[o])}return o}function gn(e,t){return un.get(Math.floor(e/dn)+`,`+Math.floor(t/dn))??fn}pn(`swietokrzyska`);function _n(e,t,n,r,i){let a={x0:Math.min(e,t),x1:Math.max(e,t),z0:Math.min(n,r),z1:Math.max(n,r),height:()=>i};return an.push(a),a}function vn(e,t,n,r,i){let a={x0:Math.min(e,t),x1:Math.max(e,t),z0:Math.min(n,r),z1:Math.max(n,r),height:i};return an.push(a),a}var yn=new I;new k(1,12,8);var bn=new Map,xn=new Map,Sn=new L(0,1,0),Cn=new L,wn={polygonOffset:!0,polygonOffsetUnits:-4};function H(e,t,n,r,i,a,o,s,c=0,l=0,u=0){let d=new R(yn,t);return d.position.set(n,r,i),d.scale.set(a,o,s),d.rotation.set(c,l,u),e.add(d),d}function Tn(e,t,n,r,i,a,o,s,c,l=0,u=0,d=0){let f=[a,o,s,c].join(`/`);bn.has(f)||bn.set(f,new nn(a,o,s,1,c));let p=new R(bn.get(f),t);return p.position.set(n,r,i),p.rotation.set(l,u,d),e.add(p),p}function U(e,t,n,r,i,a,o,s,c,l=8){let u=`r`+l;bn.has(u)||bn.set(u,new ne(1,1,1,l));let d=new R(bn.get(u),t);return Cn.set(a-n,o-r,s-i),d.position.set((n+a)/2,(r+o)/2,(i+s)/2),d.scale.set(c,Cn.length(),c),d.quaternion.setFromUnitVectors(Sn,Cn.normalize()),e.add(d),d}function W(e,t=.65,n=.1,r=0){let i=[new be(e).getHex(),t,n,r].join(`/`);return xn.has(i)||xn.set(i,new E({color:e,roughness:t,metalness:n,emissive:e,emissiveIntensity:r})),xn.get(i)}function En(e,t,n,r=0){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`));let a=new he(i);return a.colorSpace=S,a.anisotropy=8,new E({map:a,emissiveMap:r?a:null,emissive:0xffffff,emissiveIntensity:r,roughness:.53})}var Dn=[-3,4.3];function On(e,t,n,r,i=Dn[0],a=Dn[1]){on.push({x:e,z:t,w:n/2,d:r/2,y0:i,y1:a})}function kn(e,t,n,r=Dn[0],i=Dn[1]){sn.push({x:e,z:t,r:n,y0:r,y1:i})}function An(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}var jn=new Map;async function Mn(e){await Promise.all([`asphalt_02`].map(async t=>jn.set(t,await e(t))))}function Nn(e){let t=jn.get(e);if(!t)throw Error(`Texture not loaded: `+e);return t}function Pn(e,t,n,r,i,a,o,s=0){let c=new y(i,a),l=c.attributes.uv;for(let e=0;e<l.count;e++)l.setXY(e,(n+(l.getX(e)-.5)*i)/o,(-r+(l.getY(e)-.5)*a)/o);let u=new R(c,t);return u.rotation.x=-Math.PI/2,u.position.set(n,s,r),e.add(u),u}var Fn;function In(e){Fn=e}function Ln(){if(Fn)return Fn;let e=document.createElement(`canvas`),t=e.width=e.height=2048,n=e.getContext(`2d`),r=An(912);n.fillStyle=`white`,n.fillRect(0,0,t,t);for(let e=0;e<760;e++){let e=r()*t,i=r()*t,a=r()*6.28,o=r()*350+18;n.beginPath(),n.arc(e,i,o,a,a+r()*.47),n.strokeStyle=`rgba(20,15,5,`+(.04+r()*.17)+`)`,n.lineWidth=.4+r()*3,n.stroke()}for(let e=0;e<100;e++){n.save(),n.translate(r()*t,r()*t),n.rotate(r()*.8-.4),n.fillStyle=`rgba(40,25,10,`+(.015+r()*.05)+`)`;for(let e=0;e<11;e++)n.fillRect(-7,e*4,(e>6?13:17)*(.8+r()*.2),r()*3);n.restore()}for(let e=0;e<3700;e++)n.fillStyle=`rgba(20,15,0,`+r()*.6+`)`,n.fillRect(t*r(),t*r(),.5+r()**4*4,.8+r()**3*4);let i=new he(e);return i.wrapS=i.wrapT=l,i.anisotropy=8,Fn=i,Fn}function Rn(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,{c:n,g:n.getContext(`2d`)}}function zn(e,t=8){let n=new he(e);return n.colorSpace=S,n.wrapS=n.wrapT=l,n.anisotropy=t,n}function Bn(){let{c:e,g:t}=Rn(1024,1024),n=An(7121);t.fillStyle=`#bdbdb9`,t.fillRect(0,0,1024,1024);let r=[`#2c2c2c`,`#474645`,`#6f6e6b`,`#d9d8d3`,`#f2f1ec`,`#8d8a84`,`#a19a92`];for(let e=0;e<52e3;e++){t.fillStyle=r[Math.floor(n()**1.4*r.length)];let e=.5+n()**3*2.6;t.globalAlpha=.45+n()*.55,t.beginPath(),t.ellipse(n()*1024,n()*1024,e,e*(.5+n()*.7),n()*3,0,Math.PI*2),t.fill()}return t.globalAlpha=1,zn(e)}function Vn(){let{c:e,g:t}=Rn(1024,1024),n=An(3307),r=204.8;t.fillStyle=`#9fae9f`,t.fillRect(0,0,1024,1024);for(let e=0;e<64;e++)for(let i=0;i<5;i++){let a=214+Math.floor(n()*16);t.fillStyle=`rgb(${a-18},${a},${a-12})`,t.fillRect(e*16+1.5,i*r+1.5,13,201.8),t.fillStyle=`rgba(255,255,255,.09)`,t.fillRect(e*16+2.5,i*r+3,3,198.8)}return zn(e)}function Hn(){let{c:e,g:t}=Rn(512,512),n=An(919);t.fillStyle=`#ffffff`,t.fillRect(0,0,512,512);for(let e=0;e<1800;e++)t.fillStyle=`rgba(${n()<.5?`0,0,0`:`255,255,255`},${.015+n()*.03})`,t.fillRect(n()*512,n()*512,2+n()*30,1+n()*4);return t.fillStyle=`#3a3a3a`,t.fillRect(0,0,5,512),t.fillStyle=`#8a8a8a`,t.fillRect(5,0,2,512),zn(e)}function Un(){let{c:e,g:t}=Rn(512,512),n=An(4471);t.fillStyle=`#a8aba6`,t.fillRect(0,0,512,512);for(let e=0;e<8;e++)for(let r=0;r<8;r++){let i=226+Math.floor(n()*12);t.fillStyle=`rgb(${i},${i},${i-6})`,t.fillRect(e*64+1.5,r*64+1.5,61,61)}return zn(e)}function Wn(e){let{c:t,g:n}=Rn(512,512),r=An(e);n.fillStyle=`#ffffff`,n.fillRect(0,0,512,512);for(let e=0;e<2600;e++)n.fillStyle=`rgba(0,0,0,${.01+r()*.045})`,n.beginPath(),n.arc(r()*512,r()*512,2+r()*22,0,Math.PI*2),n.fill();return zn(t)}function Gn(){let{c:e,g:t}=Rn(512,1024),n=An(2203);t.fillStyle=`#d5d2ca`,t.fillRect(0,0,512,1024);for(let e=0;e<3e3;e++)t.fillStyle=`rgba(30,26,20,${.01+n()*.05})`,t.beginPath(),t.arc(n()*512,n()*1024,2+n()*18,0,Math.PI*2),t.fill();t.fillStyle=`#4b4842`,t.fillRect(0,0,6,1024);for(let e=0;e<6;e++)t.fillRect(0,e*1024/6,512,4);for(let e=0;e<18;e++)t.fillStyle=`#6a665e`,t.fillRect(14,e*1024/18+20,14,18),t.fillRect(484,e*1024/18+20,14,18);return zn(e)}function Kn(e,t,n,r=0,i=``){let a=new E({map:e,color:t,roughness:n,metalness:r});return i&&(a.userData.finish=i),a}function G(e,t,n,r,i,a,o,s,c,l,u,d){let f=new y(a,o),p=f.attributes.uv;for(let e=0;e<p.count;e++)p.setXY(e,(u+(p.getX(e)-.5)*a)/c,(d+(p.getY(e)-.5)*o)/l);let m=new R(f,t);return m.position.set(n,r,i),m.rotation.y=s,e.add(m),m}function qn(){let{c:e,g:t}=Rn(512,512),n=An(6151);t.fillStyle=`#7d8a82`,t.fillRect(0,0,512,512);for(let e=0;e<8;e++)for(let r=0;r<8;r++){let i=Math.floor(n()*14);t.fillStyle=`rgb(${30+i},${74+i},${58+i})`,t.fillRect(e*64+2,r*64+2,60,60),t.fillStyle=`rgba(255,255,255,.06)`,t.fillRect(e*64+4,r*64+4,56,5)}return zn(e)}function Jn(){let{c:e,g:t}=Rn(256,256);for(let e=0;e<8;e++){let n=t.createLinearGradient(0,e*32,0,(e+1)*32);n.addColorStop(0,`#d4d6d4`),n.addColorStop(.45,`#f2f3f1`),n.addColorStop(.85,`#a9adab`),n.addColorStop(1,`#7b7f7e`),t.fillStyle=n,t.fillRect(0,e*32,256,32)}return zn(e)}function Yn(e){let{c:t,g:n}=Rn(640,640),r=An(e);n.fillStyle=`#a7a39b`,n.fillRect(0,0,640,640);for(let e=0;e<40;e++)for(let t=-1;t<20;t++){let i=t*32+e%2*16,a=e*16,o=226+Math.round((r()-.5)*26);n.fillStyle=`rgb(${o},${o-4+Math.round(r()*6)},${o-6})`,n.fillRect(i+1,a+1,30,14),n.fillStyle=`rgba(255,255,255,.07)`,n.fillRect(i+1,a+1,30,2),n.fillStyle=`rgba(0,0,0,.06)`,n.fillRect(i+1,a+13,30,2)}for(let e=0;e<900;e++)n.fillStyle=`rgba(40,34,26,${.01+r()*.03})`,n.beginPath(),n.arc(r()*640,r()*640,3+r()*30,0,Math.PI*2),n.fill();return zn(t)}var Xn=7.45,Zn=.75,Qn=-1.1,$n=-1.4,er=9.25,tr=4.7,nr=52.5,rr=4.85,ir=1.84,ar=2.1,or=.5,sr=2.55,cr=[-32,-24,-16,-8,0,8,16,24,32],lr=.5,ur=36.6,dr=52.5,fr=2.45,pr=7.9,mr=4.8,hr={north:54,south:62.5},gr=[37,45.5,54,62.5,71],_r=1.47,vr=.248,yr=[19.49,19.44,19.44,19.44,19.44,19.49],br=.3,xr=yr.reduce((e,t)=>e+t,0),Sr=14.85,Cr=[{x:-3.2,z:-13.5,w:2.6,l:4.2},{x:6.2,z:23.5,w:2.7,l:3.7},{x:5.9,z:-28.5,w:2.5,l:3.4}],wr=6.2,Tr={swietokrzyska:{id:`swietokrzyska`,name:`Świętokrzyska`,layout:`island`,platformHalf:6,platformEnd:60,trackX:7.45,stopFront:58.6,boxEnd:78,wallX:9.25,ductInner:4.85,phase:0,south:`wilanowska`,north:`mlociny`,start:{x:-2.35,z:13.4,yaw:.07},light:`light-swietokrzyska.bin`},wilanowska:{id:`wilanowska`,name:`Wilanowska`,layout:`island`,platformHalf:5.5,platformEnd:71.25,trackX:6.95,stopFront:69.85,boxEnd:89.25,wallX:8.75,ductInner:4.35,phase:11.25,south:`wilanowska`,north:`swietokrzyska`,start:{x:-2.35,z:13.4,yaw:.07},light:`light-wilanowska.bin`},mlociny:{id:`mlociny`,name:`Młociny`,layout:`side`,platformHalf:3.75,platformEnd:60,trackX:2.3,stopFront:58.6,boxEnd:71,wallX:8.25,ductInner:.45,phase:0,south:`swietokrzyska`,north:`mlociny`,terminates:`north`,start:{x:-6.1,z:13.4,yaw:.07},light:`light-mlociny.bin`}},K=Tr.swietokrzyska,Er={trackX:yt(K.trackX).setGroup(Pe),platformHalf:yt(K.platformHalf).setGroup(Pe),platformSide:yt(1).setGroup(Pe),platformEnd:yt(K.platformEnd).setGroup(Pe),boxEnd:yt(K.boxEnd).setGroup(Pe),phase:yt(K.phase).setGroup(Pe)},Dr=[];function Or(e){Dr.push(e)}function kr(e){let t=K;if(t.id!==e){K=Tr[e],Er.trackX.value=K.trackX,Er.platformHalf.value=K.platformHalf,Er.platformSide.value=K.layout===`side`?-1:1,Er.platformEnd.value=K.platformEnd,Er.boxEnd.value=K.boxEnd,Er.phase.value=K.phase;for(let e of Dr)e(K,t)}}function Ar(){let e=new URLSearchParams(location.search).get(`station`);return e===`wilanowska`||e===`mlociny`?e:`swietokrzyska`}var jr=+Sr,Mr=Sr*Sr/2,Nr=34,Pr={south:18.2,north:68.2},Fr=Sr*74-Sr*jr,Ir=Fr/25;function Lr(e){if(e<-jr)return[-Mr-Sr*(-e-jr),Sr];if(e<0)return[-.5*e*e,-1*e];if(e<26)return[0,0];let t=e-26;return t<jr?[.5*t*t,+t]:[Mr+Sr*(t-jr),Sr]}function Rr(e,t){let n=((e+(t>0?Pr.south:Pr.north))%100+100)%100-Nr,[r,i]=Lr(n),a=t*(K.stopFront+r),o=a-t*xr,s=Math.min(1,Math.max(0,(n-1.6)/2.4)),c=Math.min(1,Math.max(0,(22.8-n)/2.4)),l=n>0&&n<26?Math.min(s,c):0,u=Math.min(Math.abs(a),Math.abs(o))<302||a*o<0;return{tau:n,front:a,tail:o,speed:i,velocity:t*i,doors:l,visible:u}}var zr=yt(new ge(-1e4,-1e4,-1e4,-1e4)).setGroup(Pe),Br=yt(new Ee).setGroup(Pe),Vr={south:Rr(0,1),north:Rr(0,-1)},Hr={track:null,z:0},Ur=240,Wr=11,Gr=Math.round(Fr/Ir),Kr={south:{active:!1,wrapped:!1,left:0,shift:0,shown:0},north:{active:!1,wrapped:!1,left:0,shift:0,shown:0}},qr={south:0,north:0},Jr=()=>Kr.south.active||Kr.north.active;function Yr(){for(let e of Object.values(Kr))Object.assign(e,{active:!1,wrapped:!1,left:0,shift:0});Hr.track=null}function Xr(e,t,n){let r=Rr(t,n),i=Kr[e];if(qr[e]=0,!i.active){if(Hr.track!==e||r.tau<26||r.speed===0)return i.shown=r.front,r;Object.assign(i,{active:!0,wrapped:!1,left:Gr,shift:0})}!i.wrapped&&r.tau<0&&(i.wrapped=!0,i.shift+=n*Fr);let a=r.front+i.shift,o=Hr.track===e?Hr.z+a-i.shown:Hr.z;if(Hr.track===e&&i.left>0&&n*o>Ur){let o=i.left>Wr?1:Wr;i.left-=o,qr[e]=-n*o*Ir,i.shift+=qr[e];let s=K[e];if(o===Wr&&s!==K.id){let i=r.front;kr(s),r=Rr(t,n),qr[e]+=r.front-i}a=r.front+i.shift}return i.wrapped&&i.left===0&&r.tau>=0&&(i.active=!1,i.shift=0,a=r.front),i.shown=a,{...r,front:a,tail:a-n*xr,visible:!0}}function Zr(e,t){let n=K.id;Vr.south=Xr(`south`,e,1),Vr.north=Xr(`north`,e,-1),K.id!==n&&!Kr.south.active&&(Vr.south=Rr(e,1));let r=Vr.south,i=Vr.north;zr.value.set(r.visible?Math.min(r.front,r.tail):-1e4,r.visible?Math.max(r.front,r.tail):-1e4,i.visible?Math.min(i.front,i.tail):-1e4,i.visible?Math.max(i.front,i.tail):-1e4),Br.value.set(r.visible?r.velocity*t:0,i.visible?i.velocity*t:0)}var Qr=W(1844278,.82,.02),$r=W(3042485,.62,.02),ei=W(9198212,.42,.3),ti=W(7829103,.92,.02),ni=W(1909794,.85,.03),ri=W(0xc6c3b9,.7,.02),ii=W(0xe2b300,.55,.02),ai=W(3817024,.9,.02);ai.shadowSide=2;var oi=W(0x9ea3a3,.35,.8),si=null;function ci(){if(!si){let e=Bn();si={light:Kn(e,0xe6e7e3,.3,0,`granite`),dark:Kn(e,4936784,.28,0,`granite`),studs:Kn(e,0xc9cbc6,.36,0,`studs`),ribs:Kn(e,0xc3c6c1,.34,0,`ribs`)}}return si}function li(e,t,n,r,i,a=!1,o=0){let s=ci();return Pn(e,a?s.dark:s.light,t,n,r,i,1.2,o)}function ui(e){let t=ci(),n=[-5.22,-4.2,-3.3,-3.05,-2.75,-1.5,1.5,2.75,3.05,3.3,4.2,5.22],r=ur-1.2,i=[...new Set([-60,-r,r,60,...cr.flatMap(e=>[e-1.5,e+1.5])])].sort((e,t)=>e-t),a=(e,n)=>{let i=Math.abs(e);return i>3.3&&i<4.2?t.dark:i>2.75&&i<3.05&&Math.abs(n)<r?t.ribs:i<1.5&&cr.some(e=>Math.abs(n-e)<1.5)?t.dark:t.light};for(let t=0;t<n.length-1;t++){let r=n[t],o=n[t+1],s=(r+o)/2,c=i[0];for(let t=1;t<i.length;t++){let n=a(s,(i[t-1]+i[t])/2);(t+1<i.length?a(s,(i[t]+i[t+1])/2):null)!==n&&(Pn(e,n,s,(c+i[t])/2,o-r,i[t]-c,1.2),c=i[t])}}for(let n of[-1,1])Pn(e,t.studs,n*5.42,0,.4,120,1.2),Pn(e,ii,n*5.66,0,.08,120,1),H(e,ri,n*5.85,-.15,0,.3,.3,120),H(e,ti,n*5.45,-.17,0,.5,.296,120),H(e,ni,n*5.25,($n-.32)/2,0,.1,-.32-$n,120);H(e,ti,0,-.17,0,10.4,.296,120)}function di(e){let t=Kn(Wn(31),2896960,.9,0);for(let n of[-1,1]){let r=rr,i=er,a=n*(r+i)/2,o=G(e,t,a,$n,0,i-r,156,0,3,3,a,0);o.rotation.set(-Math.PI/2,0,0),o.userData.part=`trackBed`,H(e,ti,a,$n-.302,0,i-r,.6,156)}}function fi(e){let t=Kn(Hn(),2378047,.5,0);for(let n of[-1,1]){let r=n*er;G(e,ni,r,$n/2,0,120,-$n,-n*Math.PI/2,1,1,0,0),G(e,t,r,2,0,120,4,-n*Math.PI/2,1.2,4,0,0).userData.part=`trackWall`;for(let t of[-1,1]){let i=t*138/2;G(e,ai,r,($n+3)/2,i,18,3-$n,-n*Math.PI/2,1,1,0,0),G(e,ai,n*rr,($n+3)/2,i,18,3-$n,n*Math.PI/2,1,1,0,0),H(e,ai,n*(rr+er)/2,3.25,i,er-rr,.5,18),G(e,Qr,n*(6+er)/2,3.5,t*60,er-6,1,t>0?Math.PI:0,1,1,0,0)}}}function pi(e,t=[],n=Qr){let r=new C;r.moveTo(-er,-60),r.lineTo(er,-60),r.lineTo(er,60),r.lineTo(-er,60),r.closePath();for(let[e,t]of mi){let n=new me;n.moveTo(-fr+.2,e),n.lineTo(-fr+.2,t),n.lineTo(fr-.2,t),n.lineTo(fr-.2,e),n.closePath(),r.holes.push(n)}r.holes.push(...t);let i=new b(r,{depth:.7,bevelEnabled:!1,curveSegments:1});i.rotateX(Math.PI/2),i.translate(0,4.7,0);let a=new R(i,n);return a.userData.part=`ceiling`,e.add(a),a}var mi=[[-46.6,-39.4],[39.4,46.6]];function hi(e){for(let t of[-1,1]){H(e,$r,0,3.5,t*(nr+60)/2,12,1,60-nr);for(let n of[-1,1]){let r=n*(rr+.03),i=n*5.95,a=t*59.94;for(let t of[r,i,(r+i)/2])U(e,oi,t,0,a,t,1.1,a,.025,8);for(let t of[.35,.72,1.1])U(e,oi,r,t,a,i,t,a,.018,8);On(n*(rr+6)/2,a,6-rr,.3)}}}function gi(e,t,n,r){let i=new me;for(let a=0;a<=64;a++){let o=a/64*Math.PI*2,s=Math.min(t-.01,Math.max(e+.01,Math.cos(o)*sr)),c=Math.min(r-.01,Math.max(n+.01,Math.sin(o)*sr));a===0?i.moveTo(s,c):i.lineTo(s,c)}return i}function _i(e,t){let{trackX:n,ductInner:r,wallX:i,boxEnd:a}=t,o=Kn(Gn(),0x9b9890,.88,0);o.side=1;let s=W(5066578,.9,.02),c=W(1908512,.8,.1),l=W(2829614,.6,.4),u=W(0xffe3b8,.3,0,1.9);for(let d of[-1,1])for(let f of[-1,1]){let p=f*n,m=-f*t.phase,h=(f>0?r:-i)-p,g=(f>0?i:-r)-p,_=$n-or,v=3-or,y=new C;y.moveTo(h,_),y.lineTo(g,_),y.lineTo(g,v),y.lineTo(h,v),y.closePath(),y.holes.push(gi(h,g,_,v));let b=new C;b.absarc(0,0,sr+.03,0,Math.PI*2,!1),b.holes.push(gi(h,g,_,v));for(let[t,n,r]of[[y,-d,-.005],[b,d,.005]]){let i=new R(new Ne(t,32),s);i.position.set(p,or,d*(a+r)),i.scale.z=n,e.add(i)}let x=Ir/6,S=Ir/24,w=d>0?a:-300,T=d>0?300:-a,E=[w];for(let e=Math.floor((w-m)/x)+1;e*x+m<T-.01;e++)e*x+m>w+.01&&E.push(e*x+m);E.push(T);for(let t=0;t+1<E.length;t++){let n=E[t+1]-E[t],r=(E[t]+E[t+1])/2,i=new ne(sr,sr,n,40,1,!0),a=i.attributes.uv;for(let e=0;e<a.count;e++)a.setXY(e,(r-m+(a.getY(e)-.5)*n)/S,a.getX(e));i.rotateX(Math.PI/2);let s=new R(i,o);s.position.set(p,or,r),e.add(s)}let D=p-f*ir,O=Ir/2;for(let t=Math.ceil((-300-m)/O);(t+.25)*O+m<300;t++){let n=(t+.25)*O+m;Math.sign(n)!==d||Math.abs(n)<a+2||Math.abs(n)>297||(H(e,l,D-f*.11,ar,n,.2,.16,.34),H(e,u,D,ar,n,.02,.1,.26))}let k=Math.sqrt(sr**2-($n-or)**2);G(e,ai,p,$n,d*(a+300)/2,k*2+.02,300-a,0,1,1,0,0).rotation.set(-Math.PI/2,0,0);let A=new R(new ie(sr+.02,24),W(329222,.95,0));A.position.set(p,or,d*299.99),A.rotation.y=d>0?Math.PI:0,e.add(A);let j=p-f*(sr-.16);for(let t=0;t<3;t++)U(e,c,j,.9+t*.13,d*a,j,.9+t*.13,d*300,.03,6)}}function vi(e){let t=vr;_n(-5.75+t,5.75-t,-60+t,60-t,0),_n(-1.5+t,1.5-t,59,63.4-t,0),ui(e),di(e),fi(e),pi(e),hi(e),_i(e,Tr.swietokrzyska);for(let t of[-1,1])H(e,ni,0,($n-.32)/2,t*59.95,10.6,-.32-$n,.1),H(e,ei,0,2,t*(dr+.1),fr*2,4,.2)}var yi=W(0xf3f6ff,.3,0,6),bi=W(0xd9dbd8,.45,.45),xi=W(0xa9adad,.32,.82),Si=W(6119522,.5,.6),Ci=W(9080463,.48,.7),wi=W(2040098,.8,.1),Ti=W(0xe9eae6,.5,.05),Ei=W(1316634,.12,.4),Di=W(0x9e2d26,.55,.25);function Oi(e,t,n){let r=new ne(lr,lr,3.84,48,1,!0),i=r.attributes.uv;for(let e=0;e<i.count;e++)i.setY(e,i.getY(e)*3.84);let a=new R(r,n);a.position.set(0,2.08,t),a.userData.part=`column`,e.add(a),U(e,xi,0,0,t,0,.16,t,lr+.012,48),kn(0,t,lr+.02)}function ki(e,t,n){let r=new C,i=(e,t,n,r)=>{let i=t-n,a=[];for(let e=0;e<4;e++){let t=(e===0||e===3?1:-1)*i,r=(e<2?1:-1)*i;for(let i=0;i<=6;i++){let o=(e+i/6)*Math.PI/2;a.push([t+Math.cos(o)*n,r+Math.sin(o)*n])}}r&&a.reverse(),a.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.closePath()};i(r,e,n,!1);let a=new me;return i(a,e-t,Math.max(.02,n-t),!0),r.holes.push(a),r}function Ai(e,t){let n=ki(1.25,.14,.32),r=new b(n,{depth:.085,bevelEnabled:!1,curveSegments:6});r.rotateX(Math.PI/2);let i=new R(r,bi);i.position.set(0,3.405,t),i.userData.part=`lampFrame`,e.add(i);let a=new Ne(ki(1.235,.11,.305),6);a.rotateX(Math.PI/2);let o=new R(a,yi);o.position.set(0,3.318,t),o.userData.part=`lampFrame`,e.add(o);for(let n of[-1,1])for(let r of[-1,1])U(e,Si,n*.95,3.405,t+r*.95,n*.95,4,t+r*.95,.006,5)}function ji(e,t,n,r){let i=3.86,a=3.38;for(let o=n;o<r-.01;o+=4){let n=new A;n.userData.part=`truss`,e.add(n);let s=Math.min(4,r-o);for(let e of[i,a])H(n,ei,t,e,o+s/2,.075,.075,s-.004);for(let e=0;e<=s;e++){let r=o+e;if(H(n,ei,t,3.62,r,.05,.48,.05),e<s){let o=e%2==0,s=new L(t,o?a:i,r),c=new L(t,o?i:a,r+1);U(n,ei,s.x,s.y,s.z,c.x,c.y,c.z,.022,6)}}U(n,Si,t,i,o+s/2,t,4,o+s/2,.012,6),H(n,bi,t,3.3049999999999997,o+s/2,.15,.07,s-.02);for(let e of[-1,1])U(n,yi,t+e*.036,3.25,o+.04,t+e*.036,3.25,o+s-.04,.016,10)}}function Mi(e){for(let t of[-1,1]){let n=t*3.1;for(let t=-52;t<52;t+=4){let r=new A;r.userData.part=`tray`,e.add(r),H(r,Ci,n,3.82,t+2,.32,.012,3.98);for(let e of[-1,1])H(r,Ci,n+e*.155,3.855,t+2,.012,.07,3.98);for(let e=0;e<3;e++)U(r,wi,n-.1+e*.1,3.85,t,n-.1+e*.1,3.85,t+4,.022,6);for(let e of[-1,1])U(r,Si,n+e*.17,3.81,t+.3,n+e*.17,4,t+.3,.006,5);H(r,Si,n,3.805,t+.3,.36,.018,.03)}for(let n=-44;n<=44;n+=8){let r=new A;r.userData.part=`speaker`,e.add(r);let i=t*1.9;if(H(r,Ti,i,3.86,n+4,.22,.26,.16),H(r,W(2763821,.6,.1),i,3.86,n+4-.081,.17,.2,.004),U(r,Si,i,3.99,n+4,i,4,n+4,.03,8),n/8%2==0){U(r,Ti,t*4.6,3.93,n,t*4.6,4,n,.07,16);let e=new R(new k(.065,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2),Ei);e.position.set(t*4.6,3.93,n),r.add(e)}}for(let n=-60;n<60;n+=4){U(e,Di,t*8.5,3.82,n,t*8.5,3.82,n+4,.045,10).userData.part=`pipe`;let r=t*(er-.03);U(e,wi,r,3.6,n,r,3.6,n+4,.02,6).userData.part=`pipe`;for(let r of[1,3])H(e,Si,t*(er-.022),3.6,n+r,.044,.05,.025).userData.part=`pipe`;U(e,Si,t*8.5,3.86,n+2,t*8.5,4,n+2,.01,5).userData.part=`pipe`}}for(let t of[-1,1])for(let n of[-4.2,-1.4,1.4,4.2]){let r=t*(nr+60)/2;H(e,bi,n,2.988,r,.24,.024,60-nr-1.2),H(e,yi,n,2.974,r,.16,.006,60-nr-1.4)}}function Ni(e){let t=Kn(Vn(),0xffffff,.22,0);for(let n of cr)Oi(e,n,t),Ai(e,n);for(let t of[-1,1])ji(e,t*6.02,-nr,nr);Mi(e)}var Pi=`#121820`,q=`Arial, "Segoe UI", "Helvetica Neue", "DejaVu Sans", "Liberation Sans", sans-serif`;function J(e,t,n,r,i,a,o=0){e.fillStyle=t,o===0?e.fillRect(n,r,i,a):(e.beginPath(),e.roundRect(n,r,i,a,o),e.fill())}function Y(e,t,n,r,i,a=Pi,o=700,s=q,c=0,l=`center`){for(e.fillStyle=a,e.textAlign=l,e.textBaseline=`middle`,e.font=o+` `+i+`px `+s;c&&i>6&&e.measureText(t).width>c;)i*=.96,e.font=o+` `+i+`px `+s;return e.fillText(t,n,r),i}function Fi(e,t,n,r,i=0){let a=new A;return a.position.set(t,n,r),a.rotation.y=i,e.add(a),a}function Ii(e,t,n,r,i,a,o,s=0,c=0,l=0){let u=new R(new y(a,o),t);return u.position.set(n,r,i),u.rotation.set(c,s,l,`YXZ`),e.add(u),u}var Li=[-3,9],Ri=W(0xb4b8b8,.28,.85),zi=W(9343891,.38,.8),Bi=W(1118996,.55,.05),Vi=W(3816766,.7,.2),Hi=W(0xc2c0b5,.35,.75),Ui=W(0x9a3d84,.4,.3),Wi=W(7304310,.45,.5),Gi=W(1844263,.1,.5);W(0xd9d7cf,.6,.02);var Ki=tr/31,qi=(Ji()-ur)/30;function Ji(){return 46.4}function Yi(e,t,n,r){let i=r-n,a=(n+r)/2,o=.248,s=n+.06+.03+o,c=r-.06-.03-o,l=e=>Math.max(0,Math.min(tr,Ki*(.5+(e-ur)/qi)));vn(s,c,t*(ur-.4),t*(Ji()+.25),e=>l(t*e));for(let e of[n+.06,r-.06]){let n=ur-.32,r=Ji()+.32;On(e,t*(n+r)/2,.05,r-n,...Li)}for(let n=0;n<31;n++){let r=(n+1)*Ki,o=ur+n*qi,s=n<30?o+qi:dr-3,c=t*(o+s)/2;H(e,W(0xb8bab5,.55,.02),a,(r-.004)/2,c,i,r-.004,Math.abs(s-o)),n!==30&&(li(e,a,c,i,Math.abs(s-o)-.002,!1,r),H(e,Vi,a,r-.005,t*(o+.03),i-.01,.014,.06))}let u=Ki/qi;for(let i of[n+.06,r-.06]){let n=.9,r=.9+(Ji()-ur)*u;U(e,Ri,i,n,t*(ur-.3),i,n,t*ur,.022,10),U(e,Ri,i,n,t*ur,i,r,t*Ji(),.022,10),U(e,Ri,i,r,t*Ji(),i,r,t*(Ji()+.3),.022,10);for(let n=0;n<=6;n++){let r=ur+n*(Ji()-ur)/6,o=.9+(r-ur)*u;U(e,Ri,i,o-.07,t*r,i+Math.sign(a-i)*-.05,o-.07,t*r,.008,5)}}}var Xi=[];function Zi(){return Xi.splice(0)}var Qi=.5,$i=.4,ea=1;function ta(e,t,n,r,i=ur,a=tr,o=!1){let s=(n+r)/2,c=i+2,l=a/Math.tan(Math.PI/6),u=c+l,d=e=>Math.max(0,Math.min(a,(e-c)*Math.tan(Math.PI/6))),f=i-.05,p=f+Math.round((u+1.45-f)/$i)*$i;Xi.push({cx:s,e:t,lower:c,upper:u,start:f,end:p,height:a,down:o}),H(e,Hi,s,.015,t*(f+.2),1.4,.03,.5),H(e,Hi,s,a+.015,t*(p+.2),1.4,.03,.5);let m=.248,h=vn(s-ea/2+.03+m,s+ea/2-.03-m,t*(i-.6),t*(p+.45),e=>d(t*e)+.02);h.carry=(o?-t:t)*Qi,h.carry0=Math.min(t*(f+.35),t*(p+.45)),h.carry1=Math.max(t*(f+.35),t*(p+.45));for(let e of[-1,1]){let n=s+e*.6799999999999999,r=i-.5,a=u+1.4+.26;On(n,t*(r+a)/2,.27,a-r,...Li)}let g=[i-.25,c,u,u+1.4];for(let n of[-1,1]){let r=s+n*.54,i=s+n*.6799999999999999;for(let n=0;n<3;n++){let a=g[n],o=g[n+1],s=d(a),c=d(o),l=Math.hypot(o-a,c-s),u=Math.atan2(c-s,o-a),f=t*(a+o)/2;H(e,Ri,r,(s+c)/2+.05,f,.025,.22,l,-t*u),H(e,zi,i,(s+c)/2+.02,f,.26,.04,l,-t*u),H(e,Ri,i,(s+c)/2+.52,f,.05,.9,l,-t*u),U(e,Bi,i,s+.99,t*a,i,c+.99,t*o,.04,10)}for(let[n,r,o]of[[g[0],0,-1],[g[3],a,1]])U(e,Bi,i,r+.99,t*n,i,r+.62,t*(n+o*.24),.04,10),Tn(e,Ri,i,r+.45,t*(n+o*.1),.05,.9,.42,.02)}let _=Math.hypot(l,a),v=Math.atan2(a,l);H(e,W(5593434,.6,.5),s,a/2-.5,t*(c+l/2),r-n,.7,_,-t*v)}function na(e,t){let n=En(1024,256,e=>{J(e,`#ffffff`,0,0,1024,256),J(e,`#0f5aa8`,0,0,1024,10),Y(e,`Wyjście`,512,100,92,`#0f5aa8`),Y(e,`Exit`,512,190,62,`#0f5aa8`)},.9),r=new A;r.position.set(0,tr+2.55,t*47.6),r.rotation.y=t>0?Math.PI:0,r.userData.part=`hangingSign`,e.add(r),H(r,W(0xeeeeea,.4,.1),0,0,-.04,2.06,.54,.08);let i=new R(new y(2,.5),n);i.position.z=.002,r.add(i);let a=En(1024,256,e=>{J(e,`#ffffff`,0,0,1024,256),J(e,`#0f5aa8`,0,0,1024,10),e.fillStyle=`#0f5aa8`,e.beginPath(),e.moveTo(96,210),e.lineTo(36,140),e.lineTo(76,140),e.lineTo(76,46),e.lineTo(116,46),e.lineTo(116,140),e.lineTo(156,140),e.closePath(),e.fill(),Y(e,`Peron`,200,100,92,`#0f5aa8`,700,void 0,380,`left`),Y(e,`Platform`,200,190,62,`#0f5aa8`,700,void 0,380,`left`),J(e,`#0f5aa8`,600,40,5,180),Y(e,`Kabaty`,640,100,72,`#0f5aa8`,700,void 0,360,`left`),Y(e,`Młociny`,640,190,72,`#0f5aa8`,700,void 0,360,`left`)},.9),o=new R(new y(2,.5),a);o.position.z=-.082,o.rotation.y=Math.PI,r.add(o);for(let e of[-1,1])U(r,W(6119522,.5,.6),e*.7,.27,-.04,e*.7,pr-tr-2.55,-.04,.012,6)}function ra(e,t){let n=t,r=.12,i=n>0?[-fr+.2,-.12]:[r,fr-.2],a=n>0?[r,fr-.2]:[-fr+.2,-.12];Yi(e,t,i[0],i[1]),ta(e,t,a[0],a[1]),H(e,Ri,0,.55,t*(ur+1),r*2,1.1,2),On(0,t*(ur+46.6)/2,.3,46.6-ur,...Li);for(let n of[-1,1]){let r=new A;r.userData.part=`stairWall`,e.add(r),H(r,ei,n*(fr-.1),2,t*(ur+dr)/2,.2,4,dr-ur)}for(let e of[-1,1])On(e*(fr-.1),t*(ur+dr)/2,.22,dr-ur);On(0,t*(dr+.1),fr*2,.22),na(e,t)}function ia(e){return En(2048,540,t=>{let n=2048/11.4*.05,r=e,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296;J(t,`#a9aca7`,0,0,2048,540);for(let e=0;e<2048;e+=n*3)for(let r=0;r<540;r+=n*3){let a=228+Math.floor(i()*12);J(t,`rgb(${a},${a},${a-5})`,e+1,r+1,n*3-2,n*3-2)}let a=2048/12;for(let e=0;e<12;e++){let r=90+(e<6?e:11-e)*34;for(let o=e*a;o<(e+1)*a-1;o+=n)for(let e=390-r;e<390;e+=n){let n=e<390-r*.45,a=i()*22;J(t,n?`rgb(${30+a},${86+a},${168+a})`:`rgb(${38+a},${128+a},${92+a})`,o+.8,e+.8,7.382456140350877,7.382456140350877)}}})}function aa(e,t,n,r,i,a,o){let s=new A;s.position.set(t,0,n),s.rotation.y=r>0?Math.PI:0,e.add(s);for(let e of[-1,1])H(s,Ui,e*(i/2+.04),a/2,.03,.08,a,.06);H(s,Ui,0,a+.04,.03,i+.16,.08,.06),H(s,Wi,0,a/2,.015,i,a,.03),H(s,Ri,i/2-.12,1.05,.04,.04,.2,.03),U(s,Ri,i/2-.12,1.05,.04,i/2-.26,1.05,.07,.012,6);let c=En(512,160,e=>{J(e,`#f4f4ef`,0,0,512,160),o.forEach((t,n)=>Y(e,t,256,52+n*58,n?38:44,`#20252a`,n?600:700,void 0,480))}),l=new R(new y(.48,.15),c);l.position.set(0,1.62,.034),s.add(l)}function oa(e,t,n,r=0,i=Math.PI){let a=new A;a.position.set(t,r,n),a.rotation.y=i,e.add(a);let o=1.1,s=2.15;for(let e of[-1,1])H(a,Ui,e*.6200000000000001,s/2,.04,.14,s,.08);H(a,Ui,0,2.2199999999999998,.04,1.3800000000000001,.14,.08);for(let e of[-1,1])H(a,Ri,e*o/4,s/2,.02,o/2-.005,s,.03),H(a,Gi,e*o/4,1.35,.037,.22,.9,.004);H(a,Ri,.8700000000000001,1.1,.02,.14,.3,.025),U(a,W(0xf5f2e0,.3,.1,1.2),.8700000000000001,1.12,.033,.8700000000000001,1.12,.04,.025,12);let c=En(256,256,e=>{J(e,`#0f5aa8`,0,0,256,256,24),e.strokeStyle=`#fff`,e.lineWidth=10,e.strokeRect(58,40,140,176),e.fillStyle=`#fff`,e.beginPath(),e.moveTo(100,100),e.lineTo(128,64),e.lineTo(156,100),e.closePath(),e.fill(),e.beginPath(),e.moveTo(100,156),e.lineTo(128,192),e.lineTo(156,156),e.closePath(),e.fill()},.6),l=new R(new y(.3,.3),c);l.position.set(0,2.51,.02),a.add(l)}function sa(e){let t=2.6,n=Kn(Un(),0xffffff,.3,0);li(e,0,61.6,3,3.2);for(let r of[-1,1])G(e,n,r*3/2,t/2,63.25,6.5,t,-r*Math.PI/2,.6,.6,0,0);H(e,ca,0,2.7,63.25,3.02,.2,6.5);for(let t of[61.2,63.4,65.6])H(e,yi,0,2.5940000000000003,t,.9,.012,.3);G(e,n,0,t/2,66.5,3,t,Math.PI,.6,.6,0,0),H(e,Hi,0,.012,63.35,2.9,.024,.3);for(let t of[-1.42,-.47,.47,1.42])H(e,Ri,t,.5,64.4,.06,1,2),U(e,Bi,t,1,63.3,t,1,65.4,.035,8);H(e,W(724238,.9,0),0,-.4,64.9,2.96,.8,3.2);for(let t=0;t<6;t++)for(let n of[-.95,0,.95])H(e,zi,n,-.12-t*.23,63.6+t*.4,.8,.02,.38);On(0,64.9,3,3)}var ca=W(3042485,.62,.02);function la(e,t){let n=ia(t>0?411:977),r=t*59.999,i=rr*2,a=(a,o,s,c)=>{let l=new y(o-a,c-s),u=l.attributes.uv;for(let e=0;e<u.count;e++){let n=t>0?o-u.getX(e)*(o-a):a+u.getX(e)*(o-a),r=s+u.getY(e)*(c-s);u.setXY(e,t>0?(i/2-n)/i:(n+i/2)/i,r/3)}let d=new R(l,n);d.position.set((a+o)/2,(s+c)/2,r),d.rotation.y=t>0?Math.PI:0,d.userData.part=`endWall`,e.add(d)};t>0?(a(-i/2,-1.5,0,3),a(1.5,i/2,0,3),a(-1.5,1.5,2.6,3),sa(e),oa(e,-3.6,59.99)):(a(-i/2,i/2,0,3),aa(e,-2.9,-59.999,-1,.95,2.1,[`Pomieszczenie służbowe`,`Wstęp wzbroniony`]),aa(e,2.9,-59.999,-1,.95,2.1,[`Pomieszczenie techniczne`,`Wstęp wzbroniony`]))}function ua(e,t){let n=t*138/2,r=rr*2,i=W(3816509,.95,0);H(e,i,0,3.25,n,r,.5,18).userData.part=`backfill`,H(e,i,0,$n-.1,n,r,.2,18).userData.part=`backfill`,H(e,i,0,($n+3+.5)/2,t*78.1,r,3.5-$n,.2).userData.part=`backfill`}function da(e){for(let t of[-1,1])ra(e,t),la(e,t),ua(e,t)}function fa(e){let t=new A;t.userData.part=`escalatorSteps`;let n=new I(ea,.26,.396),r=new I(ea,.006,.03),i=W(0xd8b500,.5,.1),o=e.map(e=>{let o=Math.round((e.end-e.start)/$i),s=new P(n,zi,o),c=new P(r,i,o);for(let e of[s,c])e.instanceMatrix.setUsage(a),e.frustumCulled=!1,t.add(e);return{spec:e,count:o,treads:s,edges:c}}),s=new _e,c=e=>{for(let{spec:t,count:n,treads:r,edges:i}of o){let{cx:a,e:o,lower:c,start:l,height:u,down:d}=t,f=e*Qi%$i,p=d?$i-f:f;for(let e=0;e<n;e++){let t=l+e*$i+p,n=Math.max(0,Math.min(u,(t+$i/2-c)*Math.tan(Math.PI/6)));s.makeTranslation(a,n+.02-.13,o*(t+$i/2)),r.setMatrixAt(e,s),s.makeTranslation(a,n+.022,o*(t+.03)),i.setMatrixAt(e,s)}r.instanceMatrix.needsUpdate=!0,i.instanceMatrix.needsUpdate=!0}};return c(0),{group:t,update:c}}var pa=`#0f4f9e`,ma=`#c8102e`,ha=W(0xe8e9e6,.42,.25);W(0x9fa4a6,.35,.75);var ga=W(6119522,.5,.6),_a=W(855824,.4,.3);function va(e){return e.setValues(wn),e}function ya(e,t,n,r,i=`M1`,a=pa){J(e,a,t,n,r,r,r*.14),Y(e,i,t+r/2,n+r*.53,r*.52,`#ffffff`,700)}function ba(e,t,n,r,i){e.fillStyle=i,J(e,i,t+r*.18,n+r*.22,r*.64,r*.56,r*.08),J(e,`#ffffff`,t+r*.26,n+r*.3,r*.48,r*.2,r*.03),e.fillRect(t+r*.48,n+r*.06,r*.04,r*.16),e.fillRect(t+r*.36,n+r*.06,r*.28,r*.03),e.beginPath(),e.arc(t+r*.32,n+r*.84,r*.06,0,7),e.arc(t+r*.68,n+r*.84,r*.06,0,7),e.fill()}function xa(e,t,n,r,i){J(e,i,t+r*.12,n+r*.2,r*.76,r*.56,r*.1),J(e,`#ffffff`,t+r*.2,n+r*.28,r*.6,r*.2,r*.03),e.fillStyle=i,e.beginPath(),e.arc(t+r*.3,n+r*.82,r*.08,0,7),e.arc(t+r*.7,n+r*.82,r*.08,0,7),e.fill()}function Sa(e,t,n,r,i,a){e.save(),e.translate(t,n),e.rotate(i),e.fillStyle=a,e.beginPath(),e.moveTo(r*.5,0),e.lineTo(0,-r*.42),e.lineTo(0,-r*.16),e.lineTo(-r*.5,-r*.16),e.lineTo(-r*.5,r*.16),e.lineTo(0,r*.16),e.lineTo(0,r*.42),e.closePath(),e.fill(),e.restore()}function Ca(e){let t=va(En(4096,144,e=>{J(e,`#f4f5f2`,0,0,4096,144),J(e,pa,0,128,4096,10),Y(e,`Świętokrzyska`,2048,66,96,pa,700,q,1400)},.25));for(let n of[-1,1])for(let r=-60;r<59.99;r+=12){let i=new R(new y(12,.42),t);i.position.set(n*(er-.006),2.35,r+6),i.rotation.y=-n*Math.PI/2,i.userData.part=`wallStrip`,e.add(i)}}function wa(){return va(En(2048,512,e=>{J(e,`#fbfbf8`,0,0,2048,512),ya(e,60,52,236),Y(e,`Świętokrzyska`,1120,172,190,pa,700,q,1580),J(e,pa,0,342,2048,8),J(e,`#5f6468`,0,350,2048,162),Y(e,`Wyjścia / Exits`,60,430,52,`#ffffff`,700,q,420,`left`),Y(e,`ul. Świętokrzyska · ul. Zielna · ul. Królewska`,520,430,58,`#ffffff`,600,q,1150,`left`),ba(e,1730,365,132,`#ffffff`),xa(e,1880,365,132,`#ffffff`)},1.1))}function Ta(e,t,n,r,i,a,o,s=0,c=.16,l=o,u=4){let d=new A;d.position.set(t,a,n),d.rotation.y=s,d.userData.part=`hangingSign`,e.add(d),H(d,ha,0,0,0,r+.06,i+.06,c);for(let e of[-1,1]){let t=e>0?o:l;if(!t)continue;let n=new R(new y(r,i),t);n.position.z=e*(c/2+.003),n.rotation.y=e>0?0:Math.PI,d.add(n)}for(let e of[-1,1])U(d,ga,e*r*.35,i/2+.03,0,e*r*.35,u-a,0,.012,6);return d}function Ea(e,t,n){return va(En(1536,384,r=>{J(r,pa,0,0,1536,384),ya(r,40,40,150,`M1`,`#ffffff`),r.save(),r.fillStyle=pa,r.font=`700 78px ${q}`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(`M1`,115,120),r.restore(),Sa(r,n?300:1400,150,190,n?Math.PI:0,`#ffffff`),Y(r,e,840,140,150,`#ffffff`,700,q,860),J(r,`#ffffff`,40,262,1456,4),Y(r,`Następna stacja: `+t,768,322,62,`#ffffff`,600,q,1400)},.9))}function Da(e){let t=document.createElement(`canvas`);t.width=768,t.height=192;let n=t.getContext(`2d`),r=new he(t);r.colorSpace=S,r.anisotropy=8,r.userData.live=!0,r.generateMipmaps=!0;let i=``,a=`"Consolas", "DejaVu Sans Mono", "Liberation Mono", monospace`,o=e=>Math.max(1,Math.ceil(e/60))+` min`,s=(t,s)=>{let c=[o(t),o(s)],l=c.join(`|`);if(l!==i){i=l,J(n,`#050605`,0,0,768,192),c.forEach((t,r)=>{let i=52+r*90;Y(n,t,36,i,64,`#c7e639`,700,a,210,`left`),n.fillStyle=`#c7e639`,n.fillRect(262,i-13,34,8),n.fillRect(262,i+5,34,8),n.beginPath(),n.moveTo(292,i-24),n.lineTo(318,i),n.lineTo(292,i+24),n.closePath(),n.fill(),Y(n,e,340,i,64,`#c7e639`,700,a,400,`left`)}),n.fillStyle=`rgba(5,6,5,.78)`;for(let e=0;e<768;e+=6)n.fillRect(e,0,2,192);for(let e=0;e<192;e+=6)n.fillRect(0,e,768,2);r.needsUpdate=!0}};return s(80,260),{texture:r,draw:s}}function Oa(e,t,n,r,i=4,a=0){let o=new E({map:r.texture,emissiveMap:r.texture,emissive:0xffffff,emissiveIntensity:1.6,roughness:.3,...wn}),s=new A;s.position.set(t,2.78,n),s.rotation.y=a,s.userData.part=`departures`,e.add(s),H(s,_a,0,0,0,1.36,.4,.14);for(let e of[-1,1]){let t=new R(new y(1.2,.3),o);t.position.z=e*.073,t.rotation.y=e>0?0:Math.PI,s.add(t)}U(s,ga,0,.2,0,0,i-2.78,0,.025,8)}function ka(){return va(En(1536,256,e=>{J(e,ma,0,0,1536,256),J(e,`#ffffff`,28,28,200,200,26),Y(e,`M2`,128,132,118,ma,700),Sa(e,330,128,150,-Math.PI/4,`#ffffff`),Y(e,`Dojście do M2 schodami do góry`,440,128,70,`#ffffff`,700,q,1060,`left`)},.9))}function Aa(e){let t=new E({map:En(256,64,e=>{J(e,ma,0,0,256,64)}).map,roughness:.5,...wn});t.userData.finish=`decal`;let n=En(256,256,e=>{J(e,ma,0,0,256,256,36),Y(e,`M2`,128,136,130,`#ffffff`,700)});n.setValues({roughness:.5,...wn}),n.userData.finish=`decal`;for(let r of[-1,1]){let i=r*2.15;for(let n=-34;n<ur-2;n+=1){if(Math.abs((n+34)%8-4)<.6)continue;let r=new R(new y(.12,.6),t);r.rotation.x=-Math.PI/2,r.position.set(i,.0012,n+.3),r.userData.part=`decal`,e.add(r)}for(let t=-30;t<ur-2;t+=8){let r=new R(new y(.42,.42),n);r.rotation.set(-Math.PI/2,0,Math.PI),r.position.set(i,.0012,t),r.userData.part=`decal`,e.add(r)}}}function ja(e,t,n){let r=new A;r.position.set(n*(lr+.02),0,t),r.rotation.y=n>0?Math.PI/2:-Math.PI/2,r.userData.part=`helpPoint`,e.add(r),H(r,W(0xf2c300,.45,.1),0,1.42,.07,.34,.62,.14);let i=va(En(272,496,e=>{J(e,`#f2c300`,0,0,272,496),Y(e,`TELEFON`,136,44,40,`#111`,700,q,250),Y(e,`ALARMOWY`,136,88,40,`#111`,700,q,250),J(e,`#1a1a1a`,56,120,160,100,10);for(let t=0;t<4;t++)for(let n=0;n<3;n++)J(e,`#3a3a3a`,76+n*44,134+t*21,30,12,3);Y(e,`PRZYCISK`,136,262,34,`#111`,700,q,250),Y(e,`ALARMOWY`,136,300,34,`#111`,700,q,250),e.strokeStyle=`#111`,e.lineWidth=5,e.beginPath(),e.arc(136,372,46,0,7),e.stroke(),Y(e,`Emergency`,136,460,32,`#111`,600,q,250)})),a=new R(new y(.32,.58),i);a.position.set(0,1.42,.1405),r.add(a);let o=1.71-.75*.58;U(r,W(0xd21f1b,.35,.1),0,o,.14,0,o,.175,.045,20),H(r,W(0x9fa4a6,.35,.75),0,1.42,-.01,.12,.5,.06)}function Ma(e,t,n,r){let i=new A;i.position.set(n*(lr+.02),0,t),i.rotation.y=n>0?Math.PI/2:-Math.PI/2,i.userData.part=`timetable`,e.add(i),H(i,W(0xf1f1ee,.4,.1),0,1.5,.03,.46,.66,.06);let a=va(En(768,1104,e=>{J(e,`#ffffff`,0,0,768,1104),J(e,pa,0,0,768,138),ya(e,27,21,96,`M1`,`#ffffff`),e.save(),e.fillStyle=pa,e.font=`700 48px ${q}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`M1`,75,71),e.restore(),Y(e,`Rozkład jazdy`,450,51,51,`#ffffff`,700,q,570),Y(e,`kierunek `+r,450,105,42,`#ffffff`,600,q,570),Y(e,`Świętokrzyska`,384,186,48,pa,700,q,700),Y(e,`dni robocze`,230,246,32,`#333`,600,q,320),Y(e,`soboty, niedziele i święta`,580,246,32,`#333`,600,q,330);let t=(e,t,n)=>{let r=[];for(let i=e*n%t;i<60;i+=t)r.push(String(i).padStart(2,`0`));return r},n=e=>Array.from({length:Math.ceil(e.length/8)},(t,n)=>e.slice(n*8,n*8+8).join(` `)),i=276;for(let r=5;r<=23;r++){let a=n(t(r,r<7||r>21?8:r<10||r>14&&r<19?4:5,7)),o=n(t(r,r<8||r>21?10:6,5)),s=Math.max(a.length,o.length);J(e,r%2?`#eef2f8`:`#ffffff`,24,i,720,s*22+2),Y(e,String(r),60,i+1+s*22/2,28,pa,700,q),a.forEach((t,n)=>Y(e,t,100,i+1+11+n*22,20,`#222`,500,q,310,`left`)),o.forEach((t,n)=>Y(e,t,424,i+1+11+n*22,20,`#222`,500,q,310,`left`)),i+=s*22+2}})),o=new R(new y(.42,.6),a);o.position.set(0,1.5,.061),i.add(o)}var Na=va(En(512,256,e=>{J(e,`#0b8a43`,0,0,512,256),e.fillStyle=`#ffffff`,e.strokeStyle=`#ffffff`,e.lineCap=`round`,e.lineWidth=22,e.beginPath(),e.arc(314,58,22,0,7),e.fill(),e.beginPath(),e.moveTo(300,92),e.lineTo(282,160),e.stroke(),e.beginPath(),e.moveTo(282,160),e.lineTo(330,200),e.lineTo(324,232),e.stroke(),e.beginPath(),e.moveTo(282,160),e.lineTo(250,210),e.lineTo(216,214),e.stroke(),e.beginPath(),e.moveTo(260,116),e.lineTo(300,92),e.lineTo(346,124),e.lineTo(370,104),e.stroke(),J(e,`#ffffff`,448,30,46,196),Sa(e,110,136,170,-Math.PI/2,`#ffffff`)},1.4));function Pa(e,t,n,r){Ta(e,t,n,.62,.31,3.35,Na,r,.08,null)}function Fa(e){let t=e<0?-e:100-e;return[t,t+100]}function Ia(e){e.south.draw(...Fa(Vr.south.tau)),e.north.draw(...Fa(Vr.north.tau))}function La(e){Ca(e);let t=wa();for(let n of[-28,-12,4,20])Ta(e,0,n,3.2,.8,3,t);let n=Ea(`Młociny`,`Ratusz Arsenał`,!0),r=Ea(`Młociny`,`Ratusz Arsenał`,!1),i=Ea(`Kabaty`,`Centrum`,!0),a=Ea(`Kabaty`,`Centrum`,!1);for(let t of[-30,-6,18])for(let o of[-1,1]){let s=o>0?n:i,c=o>0?r:a,l=new A;l.position.set(o*4.85,2.92,t),l.rotation.y=-o*Math.PI/2,l.userData.part=`hangingSign`,e.add(l),H(l,ha,0,0,0,2.06,.58,.12);let u=new R(new y(2,.5),s);u.position.z=.063,l.add(u);let d=new R(new y(2,.5),c);d.position.z=-.063,d.rotation.y=Math.PI,l.add(d);for(let e of[-1,1])U(l,ga,e*.7,.29,0,e*.7,1.08,0,.012,6)}let o={south:Da(`KABATY`),north:Da(`MŁOCINY`)};for(let t of[-40,-14,10,30])Oa(e,-4.3,t,o.south),Oa(e,4.3,t,o.north);let s=ka();for(let t of[-20,12])Ta(e,0,t,2.4,.4,3.3,s,Math.PI,.16,null);for(let t of[-1,1])Ta(e,t*3.7,32.5,2.4,.4,2.95,s,Math.PI,.16,null);Aa(e);for(let[t,n]of[[-8,1],[16,-1]])ja(e,t,n);for(let t of[-24,0,24])Ma(e,t,-1,`Kabaty`),Ma(e,t,1,`Młociny`);for(let t of[-1,1])for(let n of[-1,1])Pa(e,n*3.7,t*50.5,t>0?0:Math.PI);return o}var Ra=`Georgia, "Times New Roman", "DejaVu Serif", serif`,za=832,Ba=1112,Va=[e=>{J(e,`#2f6f9f`,0,0,za,Ba),J(e,`#f3efe4`,0,640,za,472),e.fillStyle=`#ffffff`;for(let[t,n]of[[230,420],[420,480],[610,390]])J(e,`#f9f8f3`,t-70,640-n,140,n,40),J(e,`#e2433b`,t-50,640-n+60,100,70,8);Y(e,`Kefir`,za/2,760,120,`#1f3f5c`,700,Ra,760),Y(e,`na dzień dobry`,za/2,870,66,`#1f3f5c`,400,Ra,760),Y(e,`Mleczarnia Bocianie Gniazdo`,za/2,1040,40,`#2f6f9f`,700,q,760)},e=>{J(e,`#16141c`,0,0,za,Ba),e.fillStyle=`#d8a33a`;for(let t=0;t<7;t++)e.beginPath(),e.arc(za/2,470,360-t*48,Math.PI,0),e.lineWidth=6,e.strokeStyle=`#d8a33a`,e.stroke();J(e,`#2f8a5f`,210,300,140,200),J(e,`#2f8a5f`,480,300,140,200),Y(e,`Zielone okna`,za/2,640,96,`#f1e6cc`,700,Ra,760),Y(e,`premiera 16 stycznia`,za/2,740,50,`#d8a33a`,400,Ra,760),Y(e,`Teatr Pod Kasztanem`,za/2,1010,46,`#f1e6cc`,700,q,760)},e=>{J(e,`#f2c94c`,0,0,za,Ba),e.fillStyle=`#ffffff`,e.beginPath(),e.arc(600,240,110,0,7),e.fill(),J(e,`#3f8fb5`,0,520,za,260),e.fillStyle=`#2d6b3e`;for(let t=0;t<9;t++)e.beginPath(),e.moveTo(t*100-20,520),e.lineTo(t*100+40,380-t%3*30),e.lineTo(t*100+100,520),e.fill();Y(e,`Lato nad jeziorem`,za/2,860,76,`#1d3c4f`,700,q,760),Y(e,`zarezerwuj już dziś`,za/2,950,52,`#1d3c4f`,400,q,760),Y(e,`Biuro Podróży Jaskółka`,za/2,1050,40,`#1d3c4f`,700,q,760)},e=>{J(e,`#eef3ee`,0,0,za,Ba),e.fillStyle=`#4f9a62`;for(let t=0;t<6;t++)J(e,`#4f9a62`,140+t*95,600-t*70,70,120+t*70,10);e.beginPath(),e.ellipse(650,220,60,34,-.6,0,7),e.fill(),Y(e,`Oszczędności,`,za/2,820,72,`#1e3d2a`,700,q,760),Y(e,`które rosną spokojnie`,za/2,900,56,`#1e3d2a`,400,q,760),Y(e,`Bank Ziarenko`,za/2,1040,48,`#4f9a62`,700,q,760)},e=>{J(e,`#1d2b4a`,0,0,za,Ba),e.strokeStyle=`#f4e9d0`,e.lineWidth=14,e.beginPath(),e.arc(za/2,400,230,0,7),e.stroke(),e.lineWidth=18,e.beginPath(),e.moveTo(za/2,400),e.lineTo(za/2,250),e.moveTo(za/2,400),e.lineTo(526,460),e.stroke();for(let t=0;t<12;t++){let n=t*Math.PI/6;J(e,`#f4e9d0`,za/2+Math.cos(n)*195-6,400+Math.sin(n)*195-6,12,12)}Y(e,`Noc w muzeum`,za/2,760,90,`#f4e9d0`,700,Ra,760),Y(e,`wstęp wolny`,za/2,860,54,`#e9a23b`,400,Ra,760),Y(e,`Muzeum Zegarów Miejskich`,za/2,1030,44,`#f4e9d0`,700,q,760)},e=>{J(e,`#c4553a`,0,0,za,Ba),[`#f2e8cf`,`#2f4858`,`#f6ae2d`,`#86bbd8`,`#f2e8cf`,`#33658a`].forEach((t,n)=>J(e,t,150+n*92,220+n%2*40,76,420-n%2*40,6)),J(e,`#3b2219`,110,640,612,20),Y(e,`Czytaj w drodze`,za/2,800,84,`#fbf3e4`,700,Ra,760),Y(e,`Księgarnia Przecinek`,za/2,1010,48,`#fbf3e4`,700,q,760)}],Ha=[e=>{J(e,`#0f4f9e`,0,0,za,Ba),e.fillStyle=`#ffffff`,e.beginPath(),e.arc(za/2,330,60,0,7),e.fill(),J(e,`#ffffff`,za/2-70,400,140,230,30),J(e,`#ffffff`,za/2-190,560,120,30,10),Y(e,`Ustąp miejsca`,za/2,790,80,`#ffffff`,700,q,760),Y(e,`osobom, które go potrzebują`,za/2,880,46,`#ffffff`,400,q,760)},e=>{J(e,`#24301f`,0,0,za,Ba),e.fillStyle=`#e8d9b0`,e.beginPath(),e.ellipse(za/2,470,210,150,0,0,Math.PI),e.fill(),J(e,`#e8d9b0`,za/2-210,400,420,70),e.strokeStyle=`#e8d9b0`,e.lineWidth=20,e.beginPath(),e.arc(646,470,60,-1.2,1.2),e.stroke(),e.strokeStyle=`#a9c47f`,e.lineWidth=8;for(let t of[-60,0,60])e.beginPath(),e.moveTo(za/2+t,360),e.bezierCurveTo(za/2+t+40,300,za/2+t-40,260,za/2+t,200),e.stroke();Y(e,`Herbaciarnia Imbir`,za/2,800,70,`#e8d9b0`,700,q,760),Y(e,`na rozgrzewkę`,za/2,890,50,`#a9c47f`,400,q,760)}],Ua=W(0xa5aaab,.3,.85),Wa=W(1053203,.4,.3),Ga=[];function Ka(e){if(!Ga.length)for(let e of Va){let t=En(za,Ba,e);t.setValues(wn),Ga.push(t)}return Ga[(e%Ga.length+Ga.length)%Ga.length]}var qa=[];function Ja(e){if(!qa.length)for(let e of Va){let t=En(za,Ba,e,.85);t.setValues(wn),qa.push(t)}return qa[(e%qa.length+qa.length)%qa.length]}var Ya=za/Ba;function Xa(e,t){let n=1.21*Ba/za;H(e,Ua,0,.8306057692307692,.02,1.3,.045,.04),H(e,Ua,0,-.8306057692307692,.02,1.3,.045,.04),H(e,Ua,-.627,0,.02,.045,1.7072115384615385,.04),H(e,Ua,.627,0,.02,.045,1.7072115384615385,.04);let r=new R(new y(1.21,n),Ka(t));r.position.z=.012,e.add(r)}function Za(e){let t=Va.map(e=>{let t=En(za,Ba,e);return t.setValues(wn),t}),n=Ha.map(e=>{let t=En(za,Ba,e,.9);return t.setValues({...wn,roughness:.18}),t.userData.screen=!0,t});for(let r of[-1,1]){let i=r>0?0:3;for(let a=-51;a<=51;a+=6,i++){let o=new A;if(o.position.set(r*(er-.002),1.25,a),o.rotation.y=-r*Math.PI/2,o.userData.part=i%3==2?`screen`:`poster`,e.add(o),i%3==2){let e=.92*Ba/za;H(o,Wa,0,0,.03,1,1.3096153846153848,.06);let t=new R(new y(.92,e),n[(i+(r>0?0:1))%n.length]);t.position.z=.062,o.add(t)}else{let e=1.21*Ba/za;H(o,Ua,0,.8306057692307692,.02,1.3,.045,.04),H(o,Ua,0,-.8306057692307692,.02,1.3,.045,.04),H(o,Ua,-.627,0,.02,.045,1.7072115384615385,.04),H(o,Ua,.627,0,.02,.045,1.7072115384615385,.04);let n=new R(new y(1.21,e),t[i%t.length]);n.position.z=.012,o.add(n)}}}}var Qa=tr,$a=pr,eo=Qa+.008,to=[Qa-.1,9],no=vr,[ro,io]=mi[1],ao=fr-.2,oo=Kn(qn(),0xffffff,.24,0),so=Kn(Vn(),3232432,.16,0),co=W(5921884,.88,.02),lo=W(0x9a3d84,.4,.3),uo=W(0xb4b8b8,.28,.85),fo=W(5593435,.4,.6),po=W(0xa3a9ac,.38,.35),mo=W(0xe2b900,.5,.1),ho=W(0xd9dbd8,.45,.45),go=W(6119522,.5,.6),_o=W(1909794,.6,.05),vo=W(2830131,.5,.2),yo=W(3816509,.95,0),bo=W(0xe8e9e6,.42,.25),xo=W(0xd0281e,.5,0,1.4),So=W(922648,.2,.3,.35),Co=new E({color:0xa9c2c4,roughness:.05,metalness:.2,transparent:!0,opacity:.16,depthWrite:!1}),wo=null;function To(){return wo??=Kn(ci().light.map,9146510,.26,0,`granite`)}var Eo=[{e:-1,gate:hr.north,gateStart:-3.4,lift:!1,exits:[`ul. Królewska`,`ul. Świętokrzyska`],walls:[{s:-1,Z:36,kind:`posters`,n:2},{s:-1,Z:41.6,kind:`shop`,name:`E-papierosy`,w:4},{s:-1,Z:47.6,kind:`vacant`,w:4},{s:-1,Z:51.8,kind:`posters`,n:1},{s:-1,Z:58.6,kind:`wc`,w:3.2},{s:-1,Z:64,kind:`machines`,n:3},{s:-1,Z:70.5,kind:`posters`,n:2},{s:1,Z:38.4,kind:`posters`,n:3},{s:1,Z:46.6,kind:`machines`,n:3},{s:1,Z:51.8,kind:`posters`,n:1},{s:1,Z:60,kind:`posters`,n:3},{s:1,Z:69.5,kind:`posters`,n:3}]},{e:1,gate:hr.south,gateStart:-2.3,lift:!0,exits:[`ul. Zielna`,`ul. Świętokrzyska`],walls:[{s:-1,Z:37,kind:`posters`,n:2},{s:-1,Z:43,kind:`shop`,name:`1 Minute`,w:3.6},{s:-1,Z:50,kind:`posters`,n:2},{s:-1,Z:58,kind:`machines`,n:3},{s:-1,Z:66.5,kind:`posters`,n:2},{s:-1,Z:72.5,kind:`posters`,n:2},{s:1,Z:36.4,kind:`posters`,n:1},{s:1,Z:40.6,kind:`shop`,name:`KluczBut`,sub:`Dorabianie kluczy · Naprawa obuwia`,w:3.6},{s:1,Z:44.6,kind:`atm`},{s:1,Z:49.6,kind:`posters`,n:2},{s:1,Z:57.4,kind:`wc`,w:3.2},{s:1,Z:65,kind:`posters`,n:2},{s:1,Z:71.5,kind:`posters`,n:3}]}],Do=[[-8.2,-5.2],[5.2,8.2]];function Oo(e,t,n,r,i=Qa,a=.002){let o=new A;return o.position.set(t*(er-a),i,n*r),o.rotation.y=-t*Math.PI/2,e.add(o),o}function ko(e,t,n,r,i,a,o){let s=new R(new y(a,o),t);return s.position.set(n,r,i),e.add(s),s}function Ao(e,t,n,r=0){let i=En(e,t,n,r);return i.setValues(wn),i}function jo(e,t,n,r,i){e.fillStyle=i,e.beginPath(),e.moveTo(t,n-r*.5),e.lineTo(t+r*.42,n),e.lineTo(t+r*.16,n),e.lineTo(t+r*.16,n+r*.5),e.lineTo(t-r*.16,n+r*.5),e.lineTo(t-r*.16,n),e.lineTo(t-r*.42,n),e.closePath(),e.fill()}function Mo(e,t,n,r,i,a,o,s,c=null){let l=new A;l.position.set(t,n,r),l.rotation.y=s,l.userData.part=`hallSign`,e.add(l),H(l,bo,0,0,0,i+.06,a+.06,.12),ko(l,o,0,0,.063,i,a),c&&(ko(l,c,0,0,-.063,i,a).rotation.y=Math.PI);for(let e of[-1,1])U(l,go,e*i*.35,a/2+.03,0,e*i*.35,$a-n,0,.012,6);return l}function No(e,t){let{e:n}=t,r=n*110/2,i=To(),a=(t,r,a,o)=>Pn(e,i,(t+r)/2,n*(a+o)/2,r-t,o-a,1.2,eo);a(-er,er,33,ro),a(-er,-ao,ro,io),a(ao,er,ro,io),a(-er,er,io,77);let o=n>0?[-ao,-.12]:[.12,ao];a(o[0],o[1],io-.2,io),H(e,yo,0,(3.5+Qa-.01)/2,n*69,er*2,Qa-.01-3.5,18).userData.part=`backfill`,H(e,co,0,$a+.3,r,er*2+.4,.6,44.4).userData.part=`hallRoof`;for(let t of[-1,1])G(e,oo,t*er,(Qa+$a)/2,r,44,$a-Qa,-t*Math.PI/2,1.2,1.2,0,0).userData.part=`hallWall`,H(e,_o,t*(er-.01),Qa+.06,r,.02,.12,44);G(e,oo,0,(Qa+$a)/2,n*33,er*2,$a-Qa,n>0?0:Math.PI,1.2,1.2,0,0),H(e,_o,0,Qa+.06,n*33.01,er*2,.12,.02);let s=Qa+2.6,c=[-er,...Do.flat(),er];for(let t=0;t<c.length-1;t++){let r=c[t],i=c[t+1],a=t%2==1,o=a?s:Qa;G(e,oo,(r+i)/2,(o+$a)/2,n*77,i-r,$a-o,n>0?Math.PI:0,1.2,1.2,(r+i)/2,(o+$a)/2),a||H(e,_o,(r+i)/2,Qa+.06,n*76.99,i-r,.12,.02)}for(let[t,r]of Do)Lo(e,n,t,r,s);let l=W(4014661,.3,.2);for(let t of[-1,1])H(e,l,t*(ao+.04),Qa-.02,n*(ro+io-.1)/2,.1,.26,io-ro+.1),Po(e,t*(ao+.05),n*(ro-.05),t*(ao+.05),n*io),On(t*(ao+.06),n*(ro+io-.1)/2,.16,io-ro+.1,...to);H(e,l,0,Qa-.02,n*(ro-.04),ao*2+.2,.26,.1),Po(e,-ao-.05,n*(ro-.05),ao+.05,n*(ro-.05)),On(0,n*(ro-.06),ao*2+.2,.16,...to);for(let r of[-7,-2.9,2.9,7]){let i=[[t.gate-.4,t.gate+.4]];t.lift&&r<0&&r>-5&&i.push([59.6,62.6]),Io(e,r,n,33.5,76.5,i)}}function Po(e,t,n,r,i){let a=Math.hypot(r-t,i-n),o=Math.atan2(r-t,i-n),s=new A;s.position.set((t+r)/2,Qa+.11,(n+i)/2),s.rotation.y=o,e.add(s),H(s,Co,0,.45,0,.012,.88,a-.04),U(s,uo,0,1,-a/2,0,1,a/2,.025,10);let c=Math.max(1,Math.round(a/1.2));for(let e=0;e<=c;e++)H(s,uo,0,.5,-a/2+e*a/c,.04,1,.04)}var Fo=new y(.1,1.44);function Io(e,t,n,r,i,a){for(let o=r;o+1.5<=i;o+=1.6){if(a.some(([e,t])=>o+1.5>e&&o<t))continue;let r=n*(o+.75);H(e,ho,t,$a-.42,r,.14,.07,1.5).userData.part=`hallLamp`;let i=new R(Fo,yi);i.position.set(t,$a-.456,r),i.rotation.x=Math.PI/2,e.add(i);for(let n of[-1,1])U(e,go,t,$a-.385,r+n*.55,t,$a,r+n*.55,.006,5)}}function Lo(e,t,n,r,i){let a=r-n,o=(n+r)/2,s=78.2,c=.3,l=.17,u=84.8;Pn(e,To(),o,t*155.2/2,a,1.2000000000000028,1.2,eo);for(let n=0;n<20;n++){let r=s+n*c,i=Qa+(n+1)*l;H(e,W(4935762,.5,.05),o,(Qa+i)/2,t*(r+(u-r)/2),a,i-Qa,u-r)}let d=e=>e<s?i:i+(e-s)*l/c,f=d(u)+.2;for(let i of[-1,1]){let a=i>0?r:n;G(e,oo,a,(Qa+f)/2,t*161.8/2,7.799999999999997,f-Qa,-i*Math.PI/2,1.2,1.2,0,0),U(e,uo,a-i*.06,Qa+.9,t*s,a-i*.06,Qa+.9+20*l,t*84.2,.022,8)}H(e,co,o,i+.15,t*155.2/2,a+.1,.3,1.2000000000000028);let p=6.599999999999994,m=d(u)-i,h=Math.hypot(p,m);H(e,co,o,(i+d(u))/2+.15,t*163/2,a+.1,.3,h,-t*Math.atan2(m,p)),H(e,yi,o,(i+d(u))/2-.05,t*163/2,.12,.02,h-.4,-t*Math.atan2(m,p)),G(e,oo,o,(Qa+f)/2,t*u,a,f-Qa,t>0?Math.PI:0,1.2,1.2,0,0)}function Ro(e,t,n,r,i,a=!1,o=!1){let s=Math.hypot(r-t,i-n),c=Math.atan2(r-t,i-n),l=new A;l.position.set((t+r)/2,Qa,(n+i)/2),l.rotation.y=c,e.add(l);let u=$a-Qa,d=o?2.45:0;if(H(l,Co,0,(d+u)/2,0,.012,u-d-.1,s),H(l,lo,0,o?2.45:.05,0,.07,o?.07:.1,s),H(l,lo,0,u-.04,0,.07,.08,s),o)return;H(l,lo,0,2.45,0,.07,.07,s);let f=Math.max(1,Math.round(s/1.45));for(let e=0;e<=f;e++)H(l,lo,0,u/2,-s/2+e*s/f,.07,u,.07);for(let e of[1.05,1.55])H(l,mo,0,e,0,.02,.06,s);if(a)for(let e of[-1,1])U(l,uo,e*.04,.9,s/2-.18,e*.04,1.3,s/2-.18,.014,6);On((t+r)/2,(n+i)/2,Math.abs(r-t)+.08,Math.abs(i-n)+.08,...to)}function zo(e,t,n){let r=$a-Qa,i=new ne(.35,.35,r,40,1,!0),a=i.attributes.uv;for(let e=0;e<a.count;e++)a.setY(e,a.getY(e)*r);let o=new R(i,so);o.position.set(t,Qa+r/2,n),o.userData.part=`hallColumn`,e.add(o),H(e,fo,t,Qa+.04,n,.74,.08,.74),kn(t,n,.38,...to)}function Bo(e,t){let{e:n,gate:r}=t,i=n*r,a=mr-.35,o=.26,s=.6,c=[o,s,o,s,o,s,o,s,o,.9,o],l=t.gateStart;Ro(e,-a,i,l,i);for(let t=0;t<c.length;t++){let a=c[t],o=l+a/2;if(t%2==0){H(e,po,o,Qa+.5,i,a,1,1.3).userData.part=`gate`,H(e,fo,o,Qa+1.006,i,a+.01,.012,1.31),H(e,W(0xf0c419,.4,.1,.5),o,Qa+1.014,i+n*.42,.16,.006,.2);for(let t of[-1,1])H(e,xo,o,Qa+.86,i+t*.656,.06,.06,.006);On(o,i,a+.02,1.32,...to)}else{let t=a/2-.02;for(let n of[-1,1])H(e,Co,o+n*(a/4-.005),Qa+.72,i,t,.5,.016);On(o,i,a,.08,...to);let s=o<0?(Do[0][0]+Do[0][1])/2:(Do[1][0]+Do[1][1])/2;mn([[o,Qa,n*(r-.9)],[o,Qa,i],[o,Qa,n*(r+1.3)],[s*.35,Qa,n*73],[s,Qa,n*76.4],[s,Qa,n*78.2],[s,Qa+20*.17,n*84.2]])}l+=a}Ro(e,l,i,l+.95,i,!0),Ro(e,l+.95,i,a,i),Ro(e,t.gateStart,i,l,i,!1,!0);let u=Ao(1536,256,e=>{J(e,`#123d8a`,0,0,1536,256),ya(e,40,40,176,`M1`,`#ffffff`),Y(e,`M1`,128,134,92,`#123d8a`,700),Y(e,`Świętokrzyska`,860,134,140,`#ffffff`,700,q,1180)},.8),d=new A;d.position.set(-1,Qa+2.75,i+n*.03),d.rotation.y=n>0?0:Math.PI,e.add(d),H(d,W(1195402,.5,.1),0,0,.01,3.06,.52,.02),ko(d,u,0,0,.021,3,.5)}function Vo(e,t){let{e:n,gate:r,exits:i}=t,a=Ao(1536,384,e=>{J(e,`#ffffff`,0,0,1536,384),jo(e,130,150,170,`#121820`),Y(e,`Wyjście`,300,112,104,`#121820`,700,q,560,`left`),Y(e,`Exit`,300,214,72,`#121820`,600,q,560,`left`),J(e,`#121820`,860,60,6,264),Y(e,i[0],920,140,76,`#121820`,600,q,580,`left`),Y(e,i[1],920,250,76,`#121820`,600,q,580,`left`)},.9);Mo(e,-1,Qa+2.55,n*(r-2.2),2.4,.6,a,n>0?Math.PI:0),i.forEach((t,r)=>{let[i,a]=Do[r],o=Ao(1024,256,e=>{J(e,`#ffffff`,0,0,1024,256),jo(e,110,128,150,`#121820`),Y(e,t,230,128,86,`#121820`,600,q,760,`left`)},.9);Mo(e,(i+a)/2,Qa+2.35,n*72.5,1.8,.45,o,n>0?Math.PI:0)})}function Ho(e,t){let n=t.w??4,r=e(t.Z);r.userData.part=`shopFront`;for(let e of[-1,1])H(r,vo,e*(n/2-.06),1.3,.06,.12,2.6,.12);H(r,vo,0,2.85,.06,n,.5,.12),ko(r,Ao(1024,128,e=>{J(e,`#2b2f33`,0,0,1024,128),t.kind===`vacant`?Y(e,`Lokal do wynajęcia`,512,66,64,`#f2f2ee`,600,q,940):(Y(e,t.name,512,t.sub?50:66,t.sub?62:74,`#f2f2ee`,700,q,940),t.sub&&Y(e,t.sub,512,104,30,`#c9cdd0`,600,q,940))},.5),0,2.85,.121,n-.1,(n-.1)/8),t.kind===`vacant`?(H(r,W(0xe9e7df,.8,0),0,1.3,.03,n-.24,2.5,.02),ko(r,Ao(512,320,e=>{J(e,`#ffffff`,0,0,512,320),J(e,`#123d8a`,0,0,512,16),Y(e,`Lokal`,256,120,84,`#123d8a`,700,q,460),Y(e,`do wynajęcia`,256,220,64,`#123d8a`,700,q,460)}),0,1.45,.041,.8,.5)):(G(r,Kn(Jn(),0xffffff,.45,.4),0,1.3,.03,n-.24,2.5,0,1,.6,0,0),H(r,fo,0,.04,.06,n-.24,.08,.06),H(r,fo,0,2.58,.1,n-.12,.12,.2))}function Uo(e,t){let n=e(t.Z);n.userData.part=`toilets`;let r=W(7304310,.45,.5),i=e=>Ao(256,256,t=>{J(t,`#123d8a`,0,0,256,256,18),t.fillStyle=`#ffffff`,t.beginPath(),t.arc(128,62,26,0,7),t.fill(),e?(t.beginPath(),t.moveTo(128,92),t.lineTo(176,180),t.lineTo(80,180),t.closePath(),t.fill(),t.fillRect(100,178,18,50),t.fillRect(138,178,18,50)):(J(t,`#ffffff`,96,94,64,90,10),t.fillRect(100,180,22,50),t.fillRect(134,180,22,50))});for(let[e,t]of[[-1,!0],[1,!1]]){let a=e*.8;for(let e of[-1,1])H(n,lo,a+e*.5,1.07,.04,.08,2.14,.08);H(n,lo,a,2.18,.04,1.08,.08,.08),H(n,r,a,1.06,.02,.92,2.12,.03),ko(n,i(t),a,1.62,.037,.28,.28)}let a=Ao(768,256,e=>{J(e,`#ffffff`,0,0,768,256),Y(e,`WC`,200,132,140,`#121820`,700),Y(e,`Toalety`,520,132,92,`#121820`,600,q,400)},.6);H(n,bo,0,2.62,.04,1.56,.54,.08),ko(n,a,0,2.62,.081,1.5,.5)}function Wo(e,t){let n=t.n??3,r=Ao(512,160,e=>{J(e,`#2b2f33`,0,0,512,160),Y(e,`Bilety`,256,62,66,`#ffffff`,700),Y(e,`Tickets`,256,124,40,`#c9cdd0`,600)},.6);for(let i=0;i<n;i++){let a=e(t.Z+(i-(n-1)/2)*.95,void 0,.25);a.userData.part=`ticketMachine`,H(a,W(0x9aa1a5,.35,.6),0,.9,0,.74,1.8,.46),H(a,vo,0,1.68,.232,.7,.22,.01),ko(a,r,0,1.68,.238,.66,.2),H(a,So,0,1.25,.232,.46,.36,.01),H(a,fo,-.2,.95,.232,.12,.2,.02),H(a,fo,.15,.95,.232,.2,.08,.02),H(a,fo,0,.45,.236,.5,.14,.03)}}function Go(e,t){let n=e(t.Z);n.userData.part=`atm`,H(n,W(3949127,.4,.5),0,1.25,.1,.9,1.9,.2),ko(n,Ao(512,128,e=>{J(e,`#3c4247`,0,0,512,128),t.name?(Y(e,t.name,256,52,56,`#ffffff`,700,q,470),Y(e,`Bankomat`,256,106,32,`#c9cdd0`,600,q,470)):Y(e,`Bankomat`,256,66,64,`#ffffff`,700)},.6),0,2,.201,.8,.2),H(n,So,0,1.45,.2,.4,.3,.01),H(n,fo,0,1.08,.24,.5,.04,.14),H(n,fo,0,1.1,.2,.26,.2,.02)}function Ko(e,t,n,r){let i=n.n??1;for(let a=0;a<i;a++){let o=Oo(e,n.s,t,n.Z+(a-(i-1)/2)*1.7,Qa+1.45);o.userData.part=`poster`,Xa(o,r+a)}}function qo(e,t){let n=t*122.3/2;G(e,oo,-3.6,(Qa+$a)/2,t*59.9,2.2,$a-Qa,t>0?Math.PI:0,1.2,1.2,0,0),G(e,oo,-3.6,(Qa+$a)/2,t*62.4,2.2,$a-Qa,t>0?0:Math.PI,1.2,1.2,0,0),G(e,oo,-2.5,(Qa+$a)/2,n,2.5,$a-Qa,Math.PI/2,1.2,1.2,0,0),G(e,oo,-4.7,(Qa+$a)/2,n,2.5,$a-Qa,-Math.PI/2,1.2,1.2,0,0),oa(e,-3.6,t*59.89,Qa,t>0?Math.PI:0),On(-3.6,n,2.24,2.54,...to)}function Jo(e,t){let{e:n}=t;No(e,t);for(let t of gr)for(let r of[-1,1])zo(e,r*mr,n*t);let r=[33,...gr.filter(e=>e<=t.gate)];for(let t of[-1,1])for(let i=0;i<r.length-1;i++){let a=r[i]+(i?.35:0),o=r[i+1]-.35;Ro(e,t*mr,n*a,t*mr,n*o)}Bo(e,t),Vo(e,t),t.lift&&qo(e,n);let i=n>0?1:4;for(let r of t.walls){let t=(t,i=Qa,a=.002)=>Oo(e,r.s,n,t,i,a);r.kind===`shop`||r.kind===`vacant`?Ho(t,r):r.kind===`wc`?Uo(t,r):r.kind===`machines`?Wo(t,r):r.kind===`atm`?Go(t,r):Ko(e,n,r,i++)}for(let t of[-3.4,3.4]){let r=new A;r.position.set(t,Qa+1.45,n*33.002),r.rotation.y=n>0?0:Math.PI,e.add(r),Xa(r,i++)}let a=mr-.06-no,o=ao+.1+no;_n(-a,a,n*(33.02+no),n*(ro-.1-no),Qa);for(let e of[-1,1])_n(e*a,e*o,n*(ro-.1-no),n*io,Qa);_n(-a,a,n*io,n*(t.gate-.04-no),Qa)}function Yo(e){for(let t of Eo)Jo(e,t)}var Xo=W(0xc9c6bb,.2,.9),Zo=W(6116941,.5,.55),Qo=W(6964530,.82,.32),$o=W(1842462,.8,.05),es=W(9210498,.9,.02),ts=W(0xc0471f,.55,.05),ns=W(0xd8d2c0,.3,.05),rs=W(4013888,.6,.55),is=600,as=Ir/50,os=Ir/7;function ss(e,t,n){let r=[];for(let i=Math.ceil((-(300-t)-n)/e-.5);(i+.5)*e+n<300-t;i++)r.push((i+.5)*e+n);return r}function cs(e,t){for(let n of[-1,1]){let r=t+n*Zn;H(e,Xo,r,Qn-.004,0,.062,.008,is),H(e,Zo,r,Qn-.028,0,.07,.04,is),H(e,Qo,r,Qn-.095,0,.017,.1,is),H(e,Qo,r,Qn-.158,0,.15,.026,is)}}function ls(e,t,n,r){let i=Qn-.172;for(let r of ss(as,.2,n))for(let n of[-1,1]){let a=t+n*Zn;H(e,es,a,(i-.018+$n)/2,r,.66,i-.018-$n,.27),H(e,$o,a,i-.009,r,.19,.018,.2);for(let t of[-1,1])H(e,Zo,a+t*.1,i+.012,r,.05,.03,.13)}H(e,rs,t,$n+.006,0,.3,.012,r*2)}function us(e,t,n,r,i){let a=t*n+i*_r,o=Qn+.26;H(e,ts,a,o,0,.3,.022,is),H(e,ts,a+i*.14,o-.07,0,.02,.14,is),H(e,Zo,a-i*.02,o-.11,0,.08,.06,is);for(let t of ss(os,1,r))H(e,Zo,a+i*.17,($n+o)/2,t,.06,o-$n,.08),H(e,Zo,a+i*.07,o+.02,t,.22,.02,.08),H(e,ns,a+i*.17,o-.2,t,.08,.12,.1)}function ds(e,t){for(let n of[-1,1]){let r=n*t.trackX,i=-n*t.phase;cs(e,r),ls(e,r,i,t.boxEnd),us(e,n,t.trackX,i,t.layout===`side`?-n:n)}}var fs=W(9064326,.3,.35),ps=W(0xa9adad,.3,.85),ms=W(2500907,.6,.2),hs=[`Młociny`,`Wawrzyszew`,`Stare Bielany`,`Słodowiec`,`Marymont`,`Pl. Wilsona`,`Dw. Gdański`,`Ratusz Arsenał`,`Świętokrzyska`,`Centrum`,`Politechnika`,`Pole Mokotowskie`,`Racławicka`,`Wierzbno`,`Wilanowska`,`Służew`,`Ursynów`,`Stokłosy`,`Imielin`,`Natolin`,`Kabaty`];function gs(e,t){return En(Math.round(e*400/4)*4,Math.round(t*400/4)*4,e=>{let t=e.canvas.width,n=e.canvas.height;J(e,`#8a4f86`,0,0,t,n),e.fillStyle=`#2b1730`;for(let r=10;r<n-6;r+=13)for(let n=10+r/13%2*6.5;n<t-6;n+=13)e.beginPath(),e.arc(n,r,3.6,0,7),e.fill()})}var _s=null;function vs(e,t){if(!_s){_s={seat:gs(2,.42),back:gs(2,.42)};for(let e of Object.values(_s))e.roughness=.32,e.metalness=.3}let n=new A;n.position.set(0,0,t),n.userData.part=`bench`,e.add(n);let r=Math.atan2(.11,.39),i=Math.hypot(.11,.39);for(let e of[-1,1]){H(n,_s.seat,e*.32,.455,0,.4,.03,2),H(n,fs,e*.525,.43,0,.03,.07,2);let t=H(n,_s.back,e*.065,.665,0,.03,i,2);t.rotation.z=e*r;for(let t of[-1,1])H(n,fs,e*.32,.44,t*.99,.4,.02,.02),H(n,fs,e*.065,.665,t*.99,.03,i,.02).rotation.z=e*r}H(n,fs,0,.86,0,.05,.03,2),H(n,fs,0,.47,0,.07,.07,2);for(let e of[-1,1]){let t=e*.62;U(n,fs,0,.015,t,0,.44,t,.045,16),U(n,fs,0,0,t,0,.015,t,.14,24),H(n,fs,0,.43,t,1,.04,.08)}return On(0,t,1.12,2.1),n}function ys(e,t,n){let r=new A;r.position.set(t,0,n),r.userData.part=`bin`,e.add(r),U(r,ps,0,0,0,0,.78,0,.19,24),U(r,ms,0,.78,0,0,.8,0,.2,24),U(r,ps,0,.8,0,0,.86,0,.17,24),H(r,ms,0,.7,.185,.18,.07,.02),kn(t,n,.22)}function bs(e,t=`Świętokrzyska`){J(e,`#ffffff`,0,0,1024,1536),J(e,pa,0,0,1024,150),ya(e,40,25,100,`M1`,`#ffffff`),e.save(),e.fillStyle=pa,e.font=`700 52px ${q}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`M1`,90,77),e.restore(),Y(e,`Linia M1`,190,58,58,`#ffffff`,700,q,780,`left`),Y(e,`Schemat linii · Line diagram`,190,112,34,`#ffffff`,500,q,780,`left`),J(e,pa,291,210,18,60*(hs.length-1)),hs.forEach((n,r)=>{let i=210+r*60,a=n===t;e.fillStyle=`#ffffff`,e.strokeStyle=a?`#111`:pa,e.lineWidth=6,e.beginPath(),e.arc(300,i,a?20:14,0,7),e.fill(),e.stroke(),Y(e,n,344,i,a?38:31,a?`#111`:`#1d2a3a`,a?700:500,q,520,`left`)});let n=210+hs.indexOf(`Świętokrzyska`)*60;J(e,`#c8102e`,60,n-8,180,16),J(e,`#c8102e`,60,n-46,70,70,10),Y(e,`M2`,95,n-10,40,`#ffffff`,700);let r=210+hs.indexOf(t)*60;J(e,`#111111`,680,r-26,250,52,8),Y(e,`Jesteś tutaj`,805,r-9,26,`#ffffff`,700,q,230),Y(e,`You are here`,805,r+14,18,`#ffffff`,500,q,230),Y(e,`kierunek Młociny ↑`,880,210,26,pa,600,q,260),Y(e,`kierunek Kabaty ↓`,880,210+60*(hs.length-1),26,pa,600,q,260)}function xs(e){J(e,`#ffffff`,0,0,1024,1536),J(e,pa,0,0,1024,150),Y(e,`Informacja dla pasażerów`,512,62,56,`#ffffff`,700,q,940),Y(e,`Passenger information`,512,116,34,`#ffffff`,500,q,940),[[`Nie zbliżaj się do krawędzi peronu`,(e,t,n)=>{J(e,`#f2c300`,t,n,120,120,14),J(e,`#111`,t+16,n+88,88,10),e.fillStyle=`#111`,e.beginPath(),e.arc(t+60,n+30,11,0,7),e.fill(),e.fillRect(t+54,n+42,12,40)}],[`Przed opuszczeniem pociągu prosimy pamiętać o zabraniu bagażu`,(e,t,n)=>{J(e,pa,t,n,120,120,14),J(e,`#fff`,t+28,n+44,64,52,6),e.strokeStyle=`#fff`,e.lineWidth=7,e.strokeRect(t+46,n+28,28,18)}],[`Żółty telefon alarmowy i przycisk alarmowy`,(e,t,n)=>{J(e,`#f2c300`,t,n,120,120,14),J(e,`#111`,t+34,n+22,52,76,8),e.fillStyle=`#d21f1b`,e.beginPath(),e.arc(t+60,n+78,12,0,7),e.fill()}],[`Możliwość przesiadki do pociągów linii metra M2`,(e,t,n)=>{J(e,`#c8102e`,t,n,120,120,14),Y(e,`M2`,t+60,n+64,56,`#fff`,700)}]].forEach(([t,n],r)=>{let i=230+r*300;n(e,70,i);let a=[],o=``;e.font=`600 44px ${q}`;for(let n of t.split(` `)){let t=o?o+` `+n:n;e.measureText(t).width>700&&o?(a.push(o),o=n):o=t}a.push(o),a.forEach((t,n)=>Y(e,t,230,i+30+n*54,44,`#1d2a3a`,600,q,740,`left`))})}function Ss(e,t){let n=new A;n.position.set(0,0,t),n.rotation.y=Math.PI/2,n.userData.part=`infoCase`,e.add(n);let r=1.92;for(let e of[-1,1])H(n,ps,e*.67,1.06,0,.06,2.04,.2);H(n,ps,0,2.05,0,1.4,.06,.2),H(n,ps,0,1.06-r/2-.03,0,1.4,.06,.2),H(n,ms,0,1.06,0,1.28,r,.1);for(let e of[-1,1])H(n,ps,e*.45,.04,0,.12,.08,.5);[bs,xs].map(e=>{let t=En(1024,1536,e,.32);return t.setValues(wn),t}).forEach((e,t)=>{let r=new R(new y(1.24,1.88),e);r.position.set(0,1.06,t?-.052:.052),r.rotation.y=t?Math.PI:0,n.add(r)}),On(0,t,.32,1.48)}function Cs(e,t){let n=En(480,680,e=>{J(e,`#d9d4c6`,0,0,480,680),Y(e,`Poranek Miejski`,240,60,58,`#121820`,700,`Georgia, "Times New Roman", serif`,440),J(e,`#121820`,18,104,444,3),Y(e,`bezpłatny dziennik · wydanie warszawskie`,240,128,20,`#121820`,500,q,440),J(e,`#121820`,18,146,444,5),Y(e,`Bulwary znów pełne spacerowiczów`,240,196,34,`#121820`,700,`Georgia, "Times New Roman", serif`,440),J(e,`#7d8a8f`,24,236,260,170),J(e,`#4d5a5d`,24,336,260,70);let t=41,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296;for(let t=300;t<456;t+=20)for(let r=240;r<400;r+=15)n()>.1&&J(e,`#504a40`,t,r,14,4+n()*5);for(let t=24;t<456;t+=20)for(let r=424;r<660;r+=15)n()>.1&&J(e,`#504a40`,t,r,14,4+n()*5)});n.setValues({roughness:.85});let r=new R(new y(.29,.41),n);r.rotation.set(-Math.PI/2,0,.2),r.position.set(.27,.473,t+.4),e.add(r)}function ws(e,t,n,r){let i=new A;i.position.set(t,.016,n),i.rotation.set(0,r,.22),e.add(i);let a=W(2437713,.71,0),o=W(6838342,.48,.12);U(i,ps,0,0,0,0,.761,0,.006);for(let e=0;e<9;e++){let t=e*2*Math.PI/9,n=.034*Math.cos(t),r=.034*Math.sin(t);U(i,a,n*.17,.077,r*.17,n*.84,.626,r*.84,.014,6),U(i,a,n*.84,.626,r*.84,n,.718+Math.cos(t*7)*.013,r,.017,6)}U(i,o,0,.59,0,0,.617,0,.047);let s=new Oe([new L(0,.744,0),new L(0,.84,0),new L(.012,.871,0),new L(.057,.88,0),new L(.081,.863,0),new L(.081,.834,0)]);i.add(new R(new N(s,16,.012,8,!1),o))}function Ts(e){for(let t of[-28,-12,-4,12,28])vs(e,t);for(let t of[-20,4,20])Ss(e,t);for(let t of[-1,1])for(let n of[-1,1])ys(e,n*2.78,t*(ur+1.4));Cs(e,-12),ws(e,.52,-3.2,-.3)}var Es=new WeakSet;function Ds(){return new Promise(e=>setTimeout(e,0))}async function Os(e,t){let n=new Set;t.traverse(e=>{if(!(e instanceof R))return;let t=e.material.map;(t instanceof he||t instanceof le)&&n.add(t)});let r=0;for(let t of n){if(Es.has(t))continue;Es.add(t),e.initTexture(t);let n=t.image,i=n?.width??t.mipmaps?.[0]?.width??0,a=n?.height??t.mipmaps?.[0]?.height??0;r+=i*a,r>=4194304&&(r=0,await Ds())}await ks(e)}async function ks(e){let t=e.backend;t.device?.queue&&await t.device.queue.onSubmittedWorkDone()}var As=Tr.wilanowska,js=As.platformHalf,X=As.platformEnd,Ms=As.wallX,Ns=As.ductInner,Ps=4.2,Fs=3.4,Is=5.62,Ls=5.76,Rs=8,zs=1.5,Bs=3.8,Vs=-3.8+.14-Ps/Math.tan(Math.PI/6)-2,Hs=-3.8+.14+1.66,Us=2.25,Ws=1.73,Gs=1.7,Ks=.15,qs=.3,Js=Ps/2,Ys=X-1,Xs=X+1,Zs=Ys-13*qs,Qs=Xs+13*qs,$s=Gs,ec=e=>e<0?X+10.75:X+12.95,tc=88,nc=e=>e<0?96.6:95.4,rc=13,ic=7.4,ac=e=>e<0?[90.6,94.6]:[89.6,93.6],oc=2.5,sc=-10,cc=-13.2,lc=7.4,uc=-17.4,dc=6.300000000000001,fc=-20,pc=.2,mc=6.800000000000001,hc=e=>-e*2.77,gc=W(0xf1f1ec,.5,.02),_c=W(1842464,.85,.03),vc=W(0xe8e4da,.82,.01),yc=W(0xd6d2c7,.9,.01),bc=W(0xb4b8b8,.28,.85),xc=W(5593435,.4,.6),Sc=W(0xa3a9ac,.38,.35),Cc=W(0x9a3d84,.4,.3),wc=W(0xe2b900,.5,.1),Tc=W(0xe2b300,.55,.02),Ec=W(0xc6c3b9,.7,.02),Dc=W(3817024,.9,.02),Oc=W(0xd9dbd8,.45,.45),kc=W(2830131,.5,.3),Ac=W(0xd0281e,.5,0,1.4),jc=new E({color:0xa9c2c4,roughness:.05,metalness:.2,transparent:!0,opacity:.16,depthWrite:!1}),Mc=W(0xf3f6ff,.3,0,6),Nc=W(0xf3f6ff,.3,0,2.6),Pc=W(0xf3f6ff,.3,0,1.6),Fc=null;function Ic(){if(!Fc){let e=ci();Fc={light:e.light,dark:e.dark,red:Kn(Bn(),9061942,.3,0,`granite`)}}return Fc}function Lc(e,t,n,r=[],i=0){let a=new C(n.map(([e,t])=>new Ee(e,-t)));for(let e of r)a.holes.push(new me(e.map(([e,t])=>new Ee(e,-t))));let o=new Ne(a),s=o.attributes.uv,c=o.attributes.position;for(let e=0;e<s.count;e++)s.setXY(e,c.getX(e)/1.2,c.getY(e)/1.2);let l=new R(o,t);return l.rotation.x=-Math.PI/2,l.position.y=i,e.add(l),l}function Rc(e,t){let n=e.length,r=e.map((r,i)=>{let a=e[(i+1)%n],o=a[0]-r[0],s=a[1]-r[1],c=Math.hypot(o,s),l=-s/c,u=o/c;return{px:r[0]+l*t,pz:r[1]+u*t,dx:o,dz:s}});return r.map((e,t)=>{let i=r[(t+n-1)%n],a=e.dx*i.dz-e.dz*i.dx,o=((i.px-e.px)*i.dz-(i.pz-e.pz)*i.dx)/a;return[e.px+e.dx*o,e.pz+e.dz*o]})}var zc=(e,t,n)=>[[-e,t],[e,t],[e,n],[-e,n]];function Bc(e){let t=Ic(),n=2*X/8;for(let r=0;r<8;r++){let i=-X+r*n,a=i+n,o=[[0,i+.5],[3.22,i+.5+5],[3.22,a-.5-5],[0,a-.5],[-3.22,a-.5-5],[-3.22,i+.5+5]],s=Rc(o,.18),c=zc(1.5,i+6.2,a-6.2),l=zc(1.35,i+6.35,a-6.35);Lc(e,t.light,zc(3.47,i,a),[o]),Lc(e,t.dark,o,[s]),Lc(e,t.red,s,[c]),Lc(e,t.dark,c,[l]),Lc(e,t.light,l)}for(let n of[-1,1])Pn(e,t.dark,n*3.5450000000000004,0,.15,X*2,1.2),Pn(e,t.red,n*4.17,0,1.1,X*2,1.2),Pn(e,ci().studs,n*(js-.58),0,.4,X*2,1.2),Pn(e,Tc,n*(js-.34),0,.08,X*2,1),H(e,Ec,n*(js-.15),-.15,0,.3,.3,X*2),H(e,ti,n*(js-.55),-.17,0,.5,.296,X*2),H(e,ni,n*(js-.75),($n-.32)/2,0,.1,-.32-$n,X*2);H(e,ci().ribs,0,.002,0,.3,.004,X*2-1),H(e,ti,0,-.17,0,2*js-1,.296,X*2);for(let t of[-1,1])H(e,ni,0,($n-.32)/2,t*(X-.05),2*js-.9,-.32-$n,.1)}function Vc(e){let t=Kn(Wn(31),2896960,.9,0);for(let n of[-1,1]){let r=n*(Ns+Ms)/2;G(e,t,r,$n,0,Ms-Ns,As.boxEnd*2,0,3,3,r,0).rotation.set(-Math.PI/2,0,0),H(e,ti,r,$n-.302,0,Ms-Ns,.6,As.boxEnd*2)}}function Hc(e){let t=Kn(Hn(),5908009,.5,0),n=Kn(Un(),0xd9b9a9,.35,0);for(let r of[-1,1]){let i=r*Ms;if(G(e,ni,i,$n/2,0,X*2,-$n,-r*Math.PI/2,1,1,0,0),G(e,t,i,Fs/2,0,X*2,Fs,-r*Math.PI/2,1.2,4,0,0).userData.part=`trackWall`,r>0)G(e,n,i,6.1,0,X*2,3.8,-r*Math.PI/2,1.2,1.2,0,0);else{for(let t of[-1,1])G(e,n,i,6.1,t*(X+oc)/2,X-oc,3.8,-r*Math.PI/2,1.2,1.2,0,0);G(e,n,i,7.7,0,2*oc,.5999999999999996,-r*Math.PI/2,1.2,1.2,0,0)}for(let t of[-1,1]){let n=t*(X+As.boxEnd)/2,a=As.boxEnd-X;G(e,Dc,i,($n+3)/2,n,a,3-$n,-r*Math.PI/2,1,1,0,0),G(e,Dc,r*Ns,($n+3)/2,n,a,3-$n,r*Math.PI/2,1,1,0,0),H(e,Dc,r*(Ns+Ms)/2,3.25,n,Ms-Ns,.5,a),G(e,_c,r*(Ns+Ms)/2,(3+Fs)/2,t*X,Ms-Ns,Fs-3,t>0?Math.PI:0,1,1,0,0)}}let r=Kn(Hn(),7098254,.55,0);for(let t of[-1,1]){let i=t*X,a=t*(X+pc),o=t>0?Math.PI:0,s=t>0?0:Math.PI;for(let c of[-1,1]){let l=$s;G(e,n,c*(l+Ns)/2,Fs/2,i,Ns-l,Fs,o,1.2,1.2,0,0),G(e,r,c*7.32/2,6.1,i,3.92,3.8,o,1.2,4,0,0),G(e,r,c*(Is+Ms)/2,7.4,i,Ms-Is,1.1999999999999993,o,1.2,4,0,0),G(e,n,c*7.32/2,5.800000000000001,a,3.92,3.2,s,1.2,1.2,0,0),G(e,n,c*(Is+Ms)/2,7.1000000000000005,a,Ms-Is,.5999999999999996,s,1.2,1.2,0,0),H(e,gc,c*l,4.75,t*(X+pc/2),.02,5.300000000000001,pc),H(e,gc,c*Is,5.5,t*(X+pc/2),.02,2.6000000000000005,pc),H(e,gc,c*(Is+Ms)/2,mc,t*(X+pc/2),Ms-Is,.02,pc),On(c*7.32/2,t*(X+pc/2),3.92,pc,3.6,9)}G(e,r,0,7.7,i,2*$s,.5999999999999996,o,1.2,4,0,0),H(e,gc,0,ic,t*(X+pc/2),2*$s,.02,pc)}}function Uc(e){let t=Ic(),n=vr;for(let r of[-1,1]){H(e,gc,r*(Is+Ms)/2,3.795,0,Ms-Is,.7900000000000005,X*2),G(e,_c,r*(Is+Ms)/2,3.396,0,Ms-Is,X*2,0,1,1,0,0).rotation.set(Math.PI/2,0,0);let i=new R(new y(.08,X*2-1),Mc);i.position.set(r*5.92,3.39,0),i.rotation.x=Math.PI/2,e.add(i),Pn(e,t.light,r*(Ls+Ms)/2,0,Ms-Ls+.1,X*2,1.2,Ps),_n(r*(5.819999999999999+n),r*(Ms-n),-(X+.6),X+.6,Ps);for(let t of[-1,1])Wc(e,r*Ls,t*Bs,r*Ls,t*X)}H(e,gc,0,3.795,0,2*Is,.7900000000000005,2*Ws),G(e,_c,0,3.396,0,2*Is,2*Ws,0,1,1,0,0).rotation.set(Math.PI/2,0,0),Pn(e,t.light,0,0,11.42,2*Ws,1.2,Ps),_n(-(Ms-n),Ms-n,Hs,1.9999999999999998,Ps);for(let r of[-1,1]){let i=-r*5.529999999999999/2,a=2.07;H(e,xc,0,4.180000000000001,i,.86,.04,a);for(let o of[-1,1])H(e,gc,o*7.87/2,3.795,i,3.37,.7900000000000005,a),G(e,_c,o*7.87/2,3.396,i,3.37,a,0,1,1,0,0).rotation.set(Math.PI/2,0,0),Pn(e,t.light,o*7.96/2,i,3.46,a,1.2,Ps),H(e,xc,o*4.07/2,4.180000000000001,i,.42999999999999994,.04,a),Wc(e,o*1.95,-r*3.75,o*Ls,-r*3.75),_n(o*(1.94+n),o*(Ms-n),-r*(3.6999999999999997-n),r*Hs,Ps)}H(e,gc,0,1.9400000000000002,0,2*Us-.3,3.8800000000000003,7.319999999999999),On(0,0,2*Us-.3,7.319999999999999,-3,3);for(let t of[-1,1]){let n=new R(new y(.08,2*Bs-.6),Mc);n.position.set(t*3.75,3.39,0),n.rotation.x=Math.PI/2,e.add(n)}}function Wc(e,t,n,r,i){let a=Math.hypot(r-t,i-n),o=Math.atan2(r-t,i-n),s=new A;s.position.set((t+r)/2,Ps,(n+i)/2),s.rotation.y=o,e.add(s),H(s,jc,0,.55,0,.012,.86,a),U(s,bc,0,1.08,-a/2,0,1.08,a/2,.025,10),H(s,bc,0,.06,0,.05,.06,a);let c=Math.max(1,Math.round(a/zs));for(let e=0;e<=c;e++){let t=-a/2+e*a/c;U(s,bc,0,0,t,0,1.08,t,.022,8)}On((t+r)/2,(n+i)/2,Math.abs(r-t)+.1,Math.abs(i-n)+.1,3.6,9)}function Gc(e){G(e,yc,0,Rs,0,2*Ms,2*X,0,1,1,0,0).rotation.set(Math.PI/2,0,0);let t=Math.round(2*X/zs);for(let n=1;n<t;n++)H(e,vc,0,7.7,-X+n*zs,2*Ms,.5999999999999996,.3);for(let n=1;n<t;n+=3)Jc(e,-X+(n+.5)*zs,7.41,Rs)}var Kc=new y(1.5,.16),qc=new y(1.5,.1);function Jc(e,t,n,r,i=10){for(let a=0;a<i;a++)Yc(e,(a-(i-1)/2)*1.65,t,n,r)}function Yc(e,t,n,r,i){let a=r+.1,o=(r,i,a,o,s)=>{let c=new R(r,i);c.position.set(t,a,n+o),c.rotation.x=s,e.add(c)};o(Kc,yi,r,0,Math.PI/2),o(Kc,Pc,a,0,-Math.PI/2),o(qc,Nc,(r+a)/2,.08,0),o(qc,Nc,(r+a)/2,-.08,Math.PI);for(let o of[-1,1])H(e,Oc,t+o*.765,(r+a)/2,n,.03,.1,.17),U(e,xc,t+o*.6,a,n,t+o*.6,i,n,.006,4)}function Xc(e){for(let t of[-1,1]){for(let n of[-1.125,1.125])ta(e,t,n-1.075,n+1.075,Vs,Ps,n*t>0);On(0,t*(Vs-.5+Hs)/2,.9,Hs-Vs+.5,-3,9),Qc(e,t),oa(e,hc(t),t*X,0,t>0?Math.PI:0),oa(e,hc(t),t*(X+pc+2.2),Ps,t>0?0:Math.PI);let n=Kn(Un(),0xd9b9a9,.35,0);for(let r of[-1,1])G(e,n,hc(t)+r*1,5.800000000000001,t*(X+pc+1.1),2.2,3.2,r*Math.PI/2,1.2,1.2,0,0);G(e,n,hc(t),5.800000000000001,t*(X+pc+2.2),2,3.2,t>0?0:Math.PI,1.2,1.2,0,0),On(hc(t),t*(X+pc+1.1),2.1,2.3,3.6,9);for(let n of[-1,1]){let r=n*(Ns+.03),i=n*(js-.05),a=t*(X-.06);for(let t of[r,i,(r+i)/2])U(e,xc,t,0,a,t,1.1,a,.025,8);for(let t of[.35,.72,1.1])U(e,xc,r,t,a,i,t,a,.018,8);On(n*(Ns+js)/2,a,js-Ns,.3)}el(e,t);let r=t*(ac(t)[0]+ac(t)[1])/2;rl(e,0,t*ec(t),t>0?0:Math.PI,Ms,-2.9,4,[-6,6],ic,e=>{let n=e<0?-1:1;return[[n*4,Ps,t*89.5],[n*11.8,Ps,r],[n*15.5,Ps,r]]}),dl(e,t*2.4,6.65,t*(ec(t)-3.5),t>0?Math.PI:0,[`Wyjście`,`Exit`],ic,t>0?`Al. Wilanowska`:`Al. Niepodległości`,`up`)}}function Zc(e){return e<Ys?Math.max(0,Math.min(Js,Ks*(.5+(e-Zs)/qs))):e<Xs?Js:Math.max(Js,Math.min(Ps,Js+Ks*(.5+(e-Xs)/qs)))}function Qc(e,t){let n=vr,r=2*Gs;vn(-1.615+n,1.615-n,t*(Zs-.4),t*(Qs+.3),e=>Zc(t*e));let i=W(0xb8bab5,.55,.02),a=W(3816766,.7,.2);for(let[n,o,s]of[[Zs,0,Xs],[Xs,Js,Qs+.3]])for(let c=0;c<14;c++){let l=o+(c+1)*Ks,u=n+c*qs,d=c<13?u+qs:s;l>4.19||(H(e,i,0,(l-.004)/2,t*(u+d)/2,r,l-.004,d-u),li(e,0,t*(u+d)/2,r,d-u-.002,!1,l)),H(e,a,0,l-.005,t*(u+.03),3.39,.014,.06)}let o=Kn(Un(),0xd9b9a9,.35,0);for(let n of[-1,1])On(n*1.64,t*(Zs-.3+Qs+.3)/2,.05,Qs-Zs+.6,-3,3.9),$c(e,n*Gs,t,Zs,0,Ys,Js),$c(e,n*Gs,t,Ys,Js,X,Js),G(e,o,n*$s,Fs/2,t*(X+Qs)/2,Qs-X,Fs,-n*Math.PI/2,1.2,1.2,0,0),U(e,bc,n*1.64,3,t*X,n*1.64,3,t*Xs,.022,10),U(e,bc,n*1.64,3,t*Xs,n*1.64,5.1000000000000005,t*Qs,.022,10)}function $c(e,t,n,r,i,a,o){let s=Math.hypot(a-r,o-i),c=-n*Math.atan2(o-i,a-r),l=new A;l.position.set(t,(i+o)/2+.55,n*(r+a)/2),l.rotation.x=c,e.add(l),H(l,jc,0,0,0,.012,.8,s),U(e,bc,t,i+1,n*r,t,o+1,n*a,.025,10);let u=Math.max(1,Math.round(s/1.3));for(let s=0;s<=u;s++){let c=r+(a-r)*s/u,l=i+(o-i)*s/u;U(e,bc,t,l,n*c,t,l+1,n*c,.02,8)}On(t,n*(r+a)/2,.1,Math.abs(a-r)+.1,Math.min(i,o)-.3,9)}function el(e,t){let n=vr,r=Ic(),i=X+pc,a=nc(t),o=ec(t),s=Kn(Un(),0xd9b9a9,.35,0);for(let a of[-1,1])H(e,gc,a*($s+Ms)/2,3.795,t*(X+Qs)/2,Ms-$s,.7900000000000005,Qs-X),Pn(e,r.light,a*($s+Ms)/2,t*(X+Qs)/2,Ms-$s,Qs-X,1.2,Ps),_n(a*(1.78+n),a*(Ms-n),t*(i+n),t*(Qs+.1),Ps),Wc(e,a*1.72,t*i,a*1.72,t*Qs);H(e,gc,0,3.795,t*(Qs+tc)/2,2*Ms,.7900000000000005,tc-Qs),Pn(e,r.light,0,t*(Qs+tc)/2,2*Ms,tc-Qs,1.2,Ps),Pn(e,r.light,0,t*(tc+a)/2,26,a-tc,1.2,Ps);for(let n=Qs+2;n<a-1;n+=4.2){let i=n<87.7?2*Ms:26;Pn(e,r.red,0,t*n,i,.6,1.2,4.2010000000000005)}_n(-(Ms-n),Ms-n,t*(Qs-.1),t*(o-.12-n),Ps);for(let n of[-1,1]){G(e,s,n*Ms,5.800000000000001,t*(X+tc)/2,tc-X,3.2,-n*Math.PI/2,1.2,1.2,0,0),G(e,s,n*(Ms+rc)/2,5.800000000000001,t*tc,rc-Ms,3.2,t>0?0:Math.PI,1.2,1.2,0,0);let[r,i]=ac(t);for(let[o,c]of[[tc,r],[i,a]])G(e,s,n*rc,5.800000000000001,t*(o+c)/2,c-o,3.2,-n*Math.PI/2,1.2,1.2,0,0);G(e,s,n*rc,7.1000000000000005,t*(r+i)/2,i-r,.5999999999999996,-n*Math.PI/2,1.2,1.2,0,0),tl(e,n,t,r,i,6.800000000000001)}G(e,s,0,5.800000000000001,t*a,26,3.2,t>0?Math.PI:0,1.2,1.2,0,0),G(e,yc,0,ic,t*(i+tc)/2,2*Ms,tc-i,0,1,1,0,0).rotation.set(Math.PI/2,0,0),G(e,yc,0,ic,t*(tc+a)/2,26,a-tc,0,1,1,0,0).rotation.set(Math.PI/2,0,0);for(let n=i+1.2;n<87.6;n+=1.5)H(e,vc,0,7.25,t*n,2*Ms,.2999999999999998,.25);for(let n=i+3.45;n<87;n+=3)Jc(e,t*n,7.11,ic);for(let n=89.5;n<a-.5;n+=3)Jc(e,t*n,7.11,ic,15);H(e,xc,0,7.180000000000001,t*tc,2*Ms,.44,.36);for(let n of[-1,1])H(e,xc,n*(Ms-.04),5.580000000000001,t*87.9,.08,2.76,.12);let c=W(0xcac4bb,.45,.05);for(let n of[-1,1])for(let r of[X+7,X+14.5])H(e,c,n*4.6,5.800000000000001,t*r,.6,3.2,.6),On(n*4.6,t*r,.6,.6,3.6,9);nl(e,t)}function tl(e,t,n,r,i,a){let o=Kn(Un(),0xd9b9a9,.35,0),s=Ic(),c=14.2,l=.16,u=.3,d=n*(r+i)/2,f=i-r;Pn(e,s.light,t*27.2/2,d,1.1999999999999993,f,1.2,Ps);let p=W(9211788,.55,.03);for(let n=0;n<12;n++){let r=c+n*u,i=Ps+(n+1)*l;H(e,p,t*(r+(18.4-r)/2),(Ps+i)/2,d,18.4-r,i-Ps,f)}let m=e=>e<c?a:a+(e-c)*l/u,h=m(18.4)+.3;for(let a of[-1,1]){let s=n*(a<0?r:i);G(e,o,t*31.4/2,(Ps+h)/2,s,5.399999999999999,h-Ps,n*a>0?Math.PI:0,1.2,1.2,0,0)}G(e,yc,t*27.2/2,a,d,1.1999999999999993,f,0,1,1,0,0).rotation.set(Math.PI/2,0,0);let g=Math.hypot(4.199999999999999,m(18.4)-a),_=Math.atan2(m(18.4)-a,4.199999999999999),v=new R(new y(g,f),yc);v.position.set(t*32.599999999999994/2,(a+m(18.4))/2,d),v.rotation.x=Math.PI/2,v.rotateOnWorldAxis(new L(0,0,1),t*_),e.add(v);let b=new R(new y(g-.4,.1),Mc);b.position.copy(v.position),b.position.y-=.02,b.quaternion.copy(v.quaternion),e.add(b);let x=6.12;G(e,o,t*18.4,(x+h)/2,d,f,h-x,t>0?-Math.PI/2:Math.PI/2,1.2,1.2,0,0)}function nl(e,t){let n=nc(t),r=(n,r)=>(i,a=Ps,o=.002)=>{let s=new A;return s.position.set(n*(r-o),a,t*i),s.rotation.y=-n*Math.PI/2,e.add(s),s},i=(r,i=Ps,a=.002)=>{let o=new A;return o.position.set(r,i,t*(n-a)),o.rotation.y=t>0?Math.PI:0,e.add(o),o};t>0?(Wo(r(-1,Ms),{s:-1,Z:85.9,kind:`machines`,n:1}),Go(r(-1,rc),{s:-1,Z:88.75,kind:`atm`,name:`Planet Cash`}),Ho(i,{s:1,Z:-2.6,kind:`shop`,name:`Hubiz`,w:3.2}),Ho(i,{s:1,Z:3.9,kind:`shop`,name:``,w:2.2}),Go(i,{s:1,Z:6.4,kind:`atm`,name:`Euronet`})):(Wo(r(1,Ms),{s:1,Z:84.2,kind:`machines`,n:1}),Wo(r(-1,rc),{s:-1,Z:89.4,kind:`machines`,n:1}),Wo(r(1,rc),{s:1,Z:95.6,kind:`machines`,n:1}),Ho(i,{s:1,Z:-.3,kind:`shop`,name:`Hubiz`,w:3.2}));let a=t>0?Math.PI:0;for(let n of[-1,1]){let r=n<0==t>0?`right`:`left`,i=t>0&&n>0;dl(e,n*8.2,6.7,t*91,a,[`Wyjście`,`Exit`],ic,i?`WC`:``,r)}}function rl(e,t,n,r,i,a,o,s,c,l){let u=new A;u.position.set(t,Ps,n),u.rotation.y=r,e.add(u);let d=Math.round(Math.cos(r)),f=Math.round(Math.sin(r)),p=(e,r,i,a)=>{On(t+e*d+r*f,n-e*f+r*d,d===0?a:i,d===0?i:a,3.6,9)},m=2.2,h=.26,g=1.2,_=[];for(let e=0;e<o;e++)_.push(h,.6);_.push(h,.9,h);let v=W(0xf0c419,.4,.1,.5),b=a;for(let e=0;e<_.length;e++){let r=_[e],i=b+r/2;if(e%2==0){H(u,Sc,i,.5,0,r,1,1.3).userData.part=`gate`,H(u,xc,i,1.006,0,r+.01,.012,1.31),H(u,v,i,1.014,.42,.16,.006,.2);for(let e of[-1,1])H(u,Ac,i,.86,e*.656,.06,.06,.006);p(i,0,r+.02,1.32)}else{let e=r/2-.02;for(let t of[-1,1])H(u,jc,i+t*(r/4-.005),.72,0,e,.5,.016);if(p(i,0,r,.08),l){let e=(e,r)=>[t+e*d+r*f,Ps,n-e*f+r*d],r=e(i,1.3);mn([e(i,-1),e(i,0),r,...l(r[0],r[2])])}}b+=r}let x=b,S=b+g;for(let[e,t]of[[-i,a],[S,i]])t-e<.05||(H(u,jc,(e+t)/2,1.05,0,t-e,1.98,.012),H(u,Cc,(e+t)/2,.05,0,t-e,.1,.07),p((e+t)/2,0,t-e,.1));H(u,jc,(x+S)/2,1.05,0,1.0999999999999999,1.98,.02);for(let e of[1.05,1.55])H(u,wc,(x+S)/2,e,-.012,1.06,.06,.004);H(u,xc,x+.12,1.05,-.02,.03,.3,.03),p((x+S)/2,0,g,.1),H(u,Cc,0,m,0,2*i,.07,.07);for(let e of[-i+.04,a,x,S,i-.04,...s])H(u,Cc,e,m/2,0,.07,m,.07);let C=En(1600,256,e=>{J(e,pa,0,0,1600,256),al(e,40,40,176),Y(e,`Wilanowska`,260,132,132,`#ffffff`,700,q,1300,`left`)},.9);C.setValues(wn);let w=a+2.05,T=new R(new y(3.2,.51),C);T.position.set(w,2.5500000000000003,-.05),T.rotation.y=Math.PI,u.add(T),H(u,Cc,w,2.5500000000000003,0,3.3,.6,.05);for(let e of[-1,1])U(u,xc,w+e*1.4,2.85,0,w+e*1.4,c-Ps,0,.012,6)}function il(e){let t=vr,n=Ic(),r=Kn(Un(),0xd9b9a9,.35,0),i=-Ms;Pn(e,n.light,(i+cc)/2,0,i-cc,2*oc,1.2,Ps),_n(-9.88+t,i+.35,-(oc-t),oc-t,Ps);let a=(e=>e>cc?lc:lc+(cc-e)*.5)(fc)+.2;for(let t of[-1,1])G(e,r,(i+fc)/2,(Ps+a)/2,t*oc,i-fc,a-Ps,t>0?Math.PI:0,1.2,1.2,0,0);G(e,yc,(i+cc)/2,lc,0,i-cc,2*oc,0,1,1,0,0).rotation.set(Math.PI/2,0,0);let o=4.199999999999999,s=2.1000000000000005,c=new R(new y(Math.hypot(o,s),2*oc),yc);c.position.set(-15.299999999999999,8.450000000000001,0),c.rotation.set(Math.PI/2,0,0),c.rotateOnWorldAxis(new L(0,0,1),-Math.atan2(s,o)),e.add(c),G(e,yc,-18.7,9.5,0,2.6000000000000014,2*oc,0,1,1,0,0).rotation.set(Math.PI/2,0,0);for(let t of[-1,1])Yc(e,-11.925,t*1.25,7.11,lc),Yc(e,-18.5,t*1.25,9.21,9.5);let l=new R(new y(Math.hypot(o,s)-.6,.2),Mc);l.position.set(-15.299999999999999,8.430000000000001,0),l.quaternion.copy(c.quaternion),e.add(l);let u=W(0xb8bab5,.55,.02),d=W(3816766,.7,.2);for(let t=0;t<14;t++){let n=cc-t*.3,r=Ps+(t+1)*.15;H(e,u,(n+fc)/2,(r-.004)/2+Ps/2,0,n-fc,r-Ps-.004,2*oc),t<13&&li(e,(n+n-.3)/2,0,.298,2*oc,!1,r),H(e,d,n-.03,r-.005,0,.06,.014,2*oc-.01)}Pn(e,n.light,-18.7,0,2.6000000000000014,2*oc,1.2,dc),G(e,r,fc,7.9,0,2*oc,3.2,Math.PI/2,1.2,1.2,0,0),Ho((t,n=dc,r=.002)=>{let i=new A;return i.position.set(fc+r,n,t),i.rotation.y=Math.PI/2,e.add(i),i},{s:1,Z:.4,kind:`shop`,name:`1 Minute`,w:2.6}),Wo((t,n=Ps,r=.002)=>{let i=new A;return i.position.set(t,n,-(oc-r)),e.add(i),i},{s:1,Z:-11.5,kind:`machines`,n:1}),rl(e,sc,0,-Math.PI/2,oc,-2.4,2,[],lc,(e,t)=>[[-13,Ps,t*.6],[uc,dc,t*.6],[-19.3,dc,t*.6]]),dl(e,-7.3,6.800000000000001,0,Math.PI/2,[`Wyjście`,`Exit`],Rs,`ul. Puławska`,`up`)}function al(e,t,n,r){ya(e,t,n,r,`M1`,`#ffffff`),Y(e,`M1`,t+r/2,n+r*.53,r*.52,pa,700)}function ol(e,t,n,r,i,a){e.fillStyle=a,e.beginPath(),e.moveTo(t+i*r,n),e.lineTo(t+i*r*.35,n-r*.55),e.lineTo(t+i*r*.35,n-r*.2),e.lineTo(t-i*r*.6,n-r*.2),e.lineTo(t-i*r*.6,n+r*.2),e.lineTo(t+i*r*.35,n+r*.2),e.lineTo(t+i*r*.35,n+r*.55),e.closePath(),e.fill()}function sl(e,t){let n=En(1024,192,n=>{J(n,`#1d4f9c`,0,0,1024,192),ol(n,t<0?90:934,96,62,t,`#ffffff`),Y(n,e,512,100,96,`#ffffff`,600,q,700)},.6);return n.setValues(wn),n}function cl(e){for(let t of[-1,1]){let n=t>0?`Młociny`:`Kabaty`,r=sl(n,t>0?-1:1),i=sl(n,t>0?1:-1);for(let n of[-58,-22,22,58]){let a=t*6.67;H(e,xc,a,3.13,n,2.3,.46,.05);for(let t of[-1,1])U(e,xc,a+t*.9,3.36,n,a+t*.9,Fs,n,.015,6);for(let[t,o]of[[r,Math.PI],[i,0]]){let r=new R(new y(2.24,.42),t);r.position.set(a,3.13,n+(o?-.027:.027)),r.rotation.y=o,e.add(r)}}}}function ll(e){let t=En(1024,192,e=>{J(e,`#ffffff`,0,0,1024,192),J(e,`#1d4f9c`,0,182,1024,10),Y(e,`Wilanowska`,512,98,104,`#1d4f9c`,700,q,920)},.5);t.setValues(wn);for(let n of[-1,1])for(let r of[-64,-32,0,32,64]){H(e,bc,n*(Ms-.03),2.35,r,.05,.5,2.6);let i=new R(new y(2.5,.47),t);i.position.set(n*(Ms-.057),2.35,r),i.rotation.y=-n*Math.PI/2,e.add(i)}}function ul(e){let t=1.7,n=t*Ya,r=0;for(let i of[-1,1])for(let a of[-48,-16,16,48])for(let o of[-1,0,1]){let s=a+i*3+o*(n+.3);H(e,xc,i*(Ms-.07),1.55,s,.14,1.8199999999999998,n+.12);let c=new R(new y(n,t),Ja(r++));c.position.set(i*(Ms-.142),1.55,s),c.rotation.y=-i*Math.PI/2,e.add(c)}}function dl(e,t,n,r,i,a,o,s=``,c=`up`){let l=s!==``,u=l?1536:768,d=l?3:2,f=En(u,192,e=>{J(e,`#ffffff`,0,0,u,192),e.save(),e.translate(96,97),e.rotate(c===`left`?-Math.PI/2:c===`right`?Math.PI/2:0),e.fillStyle=`#121820`,e.beginPath(),e.moveTo(0,-67),e.lineTo(54,-5),e.lineTo(20,-5),e.lineTo(20,67),e.lineTo(-20,67),e.lineTo(-20,-5),e.lineTo(-54,-5),e.closePath(),e.fill(),e.restore(),Y(e,a[0],200,80,76,`#121820`,700,q,540,`left`),Y(e,a[1],200,146,46,`#121820`,500,q,540,`left`),l&&(J(e,`#121820`,760,30,6,132),Y(e,s,812,97,80,`#121820`,600,q,690,`left`))},.55);f.setValues(wn);let p=new A;p.position.set(t,n,r),p.rotation.y=i,p.userData.part=`hangingSign`,e.add(p),H(p,kc,0,0,0,d+.06,.54,.07);let m=new R(new y(d,.5),f);m.position.set(0,0,.037),p.add(m);for(let e of[-1,1])U(p,xc,e*d*.4,.27,0,e*d*.4,o-n,0,.012,6)}function fl(e,t,n){for(let n of[-1,1])U(e,bc,n*2.4,0,t,n*2.4,3.05,t,.05,12),kn(n*2.4,t,.08);H(e,bc,0,3.05,t,4.9,.08,.08),dl(e,0,2.65,t,n>0?Math.PI:0,[`Wyjście`,`Exit`],3.01)}function pl(e,t){let n=e=>{let t=En(1600,384,t=>{J(t,`#1d4f9c`,0,0,1600,230),al(t,36,34,160),Y(t,`Wilanowska`,240,118,128,`#ffffff`,700,q,1300,`left`),J(t,`#ffffff`,0,230,1600,154);let[n,r]=e>0?[`Al. Wilanowska`,`Al. Niepodległości`]:[`Al. Niepodległości`,`Al. Wilanowska`];ol(t,70,307,40,-1,`#1d4f9c`),Y(t,n,130,310,64,`#1d4f9c`,600,q,620,`left`),J(t,`#1d4f9c`,797,250,6,114),Y(t,r,1470,310,64,`#1d4f9c`,600,q,620,`right`),ol(t,1530,307,40,1,`#1d4f9c`)},.4);return t.setValues(wn),t},r=En(1024,1536,e=>bs(e,`Wilanowska`),.3);r.setValues(wn);let i=En(1024,1536,e=>{J(e,`#eef0ea`,0,0,1024,1536),e.strokeStyle=`#c9ccc4`,e.lineWidth=34;for(let[t,n,r,i]of[[120,0,260,1536],[560,0,640,1536],[0,420,1024,520],[0,1050,1024,980],[860,0,930,1536]])e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke();e.fillStyle=`#dfe6d8`,J(e,`#dfe6d8`,300,600,200,300,12),J(e,pa,584,700,40,240,8)},.3);i.setValues(wn);for(let n of[-1,1])U(e,bc,0,0,t+n*1.6,0,3.3,t+n*1.6,.045,16);H(e,bc,0,3.3,t,.1,.08,3.3);for(let a of[-1,1]){let o=a*Math.PI/2,s=new R(new y(3,.72),n(a));s.position.set(a*.06,2.75,t),s.rotation.y=o,e.add(s);for(let[n,s]of[[-1,r],[0,i],[1,r]]){let r=new R(new y(.88,1.32),s);r.position.set(a*.06,1.45,t+a*n*.98),r.rotation.y=o,e.add(r)}}H(e,xc,0,2,t,.1,2.3,3.1),On(0,t,.4,3.4)}function ml(e){for(let t of[-41,-34,-26,23,30,38,45])vs(e,t);for(let t of[-50,52])ys(e,0,t);for(let t of[-19,18])pl(e,t);for(let t of[-1,1])fl(e,t*(Vs-1.4),t)}async function hl(e){let t=vr;_n(-(js-.25)+t,js-.25-t,-X+t,X-t,0),Bc(e),Vc(e),Hc(e),await Ds(),Uc(e),Gc(e),Xc(e),il(e),_i(e,As),await Ds(),ds(e,As),cl(e),ll(e),ul(e),ml(e)}var gl=new L(.55,.245,-.8).normalize();new be(15.8,9.18,4.77);var _l=new L(.729,1,.534).normalize(),vl=new be(9.6,9.26,8.12),yl=new L(69,20,392),bl=new L(-20.5,-1.45,-98),xl=.5,Sl=new L(2.6,1.57,4);function Cl(e,t,n,r){let i=Ve(pt(n.y,-1,1)),a=zt(n.z,n.x).sub(Math.atan2(t.z,t.x)),o=z(0);if(r){let t=B(a.mul(.15915494).add(.595),i.mul(.31830989).add(.5));return lt(e,t).level(o).rgb}let s=Math.asin(t.y),c=z(s-.0399).mul(ot(s,1.55,i).oneMinus()),l=B(a.mul(.15915494).add(.60034),i.sub(c).mul(.31830989).add(.5));return lt(e,l).level(o).rgb}var wl=.45,Tl=new be(.95,1,1.07);`${wl.toFixed(4)}${Tl.r.toFixed(3)}${Tl.g.toFixed(3)}${Tl.b.toFixed(3)}`;function El(e){return V(Tl.r,Tl.g,Tl.b).mul(z(1).add(at(e.y,0).mul(2)).mul(wl/3))}function Dl(e){let t=e.y;return V(Tl.r,Tl.g,Tl.b).mul(wl*7/9).mul(z(.5).add(t.mul(.4)).add(t.mul(t).mul(.1)))}var Ol=new be(Tl.r*wl/3,Tl.g*wl/3,Tl.b*wl/3),kl=.0021,Al=[[500,4],[220,1.5],[100,.45]],jl={x0:-110,x1:120,z0:-165,z1:145},Ml=280;function Nl(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n+1,0x55fdc781);return r=Math.imul(r^r>>>13,0x4bf19f61),r^=r>>>16,(r>>>0)/0xffffffff*2-1}var Pl=e=>e*e*e*(e*(e*6-15)+10);function Fl(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Pl(e-r),o=Pl(t-i),s=Nl(r,i,n),c=Nl(r+1,i,n),l=Nl(r,i+1,n),u=Nl(r+1,i+1,n);return s+(c-s)*a+(l-s)*o+(s-c-l+u)*a*o}function Il(e,t){let n=Math.max(jl.x0-e,0,e-jl.x1),r=Math.max(jl.z0-t,0,t-jl.z1),i=Math.min(1,Math.hypot(n,r)/Ml);return i*i*(3-2*i)}function Ll(e,t){let n=Il(e,t);if(n===0)return 0;let r=0;return Al.forEach(([n,i],a)=>{r+=i*Fl(e/n+a*17.3,t/n-a*9.1,a)}),r*n}var Rl=new Map,zl=new Map,Bl=(e,t)=>(e+16384)*32768+(t+16384);function Vl(e,t){let n=Bl(e,t),r=Rl.get(n);return r===void 0&&Rl.set(n,r=Ll(e*8,t*8)),r}function Hl(e,t){let n=Bl(e,t),r=zl.get(n);if(!r){let i=e*8,a=t*8,o=1.5;zl.set(n,r=[(Ll(i+o,a)-Ll(i-o,a))/(2*o),(Ll(i,a+o)-Ll(i,a-o))/(2*o)])}return r}function Ul(e,t){let n=Math.floor(e/8),r=Math.floor(t/8),i=e/8-n,a=t/8-r;return i+a<=1?[n,r,1-i-a,n+1,r,i,n,r+1,a]:[n+1,r+1,i+a-1,n,r+1,1-i,n+1,r,1-a]}function Wl(e,t){let n=Math.floor(e/8),r=Math.floor(t/8),i=e/8-n,a=t/8-r;return i+a<=1?Vl(n,r)*(1-i-a)+Vl(n+1,r)*i+Vl(n,r+1)*a:Vl(n+1,r+1)*(i+a-1)+Vl(n,r+1)*(1-i)+Vl(n+1,r)*(1-a)}function Gl(e,t){let[n,r,i,a,o,s,c,l,u]=Ul(e,t),d=Hl(n,r),f=Hl(a,o),p=Hl(c,l),m=d[0]*i+f[0]*s+p[0]*u,h=d[1]*i+f[1]*s+p[1]*u,g=Math.hypot(m,1,h);return[-m/g,1/g,-h/g]}var Kl=(e,t)=>wr+Wl(e,t);function ql(e,t=!0){let n=1/0,r=-1/0,i=0,a=0,o=e.length/2;for(let s=0;s<o;s++){if(i+=e[2*s]/o,a+=e[2*s+1]/o,!t&&s===o-1){let t=Wl(e[2*s],e[2*s+1]);n=Math.min(n,t),r=Math.max(r,t);break}let c=(s+1)%o,l=e[2*s],u=e[2*s+1],d=e[2*c],f=e[2*c+1],p=Math.max(1,Math.ceil(Math.hypot(d-l,f-u)/2));for(let e=0;e<p;e++){let t=Wl(l+(d-l)*e/p,u+(f-u)*e/p);n=Math.min(n,t),r=Math.max(r,t)}}return{lo:n,hi:r,mid:Wl(i,a)}}function Jl(e,t,n,r){let i={x0:Math.min(e,t),x1:Math.max(e,t),z0:Math.min(n,r),z1:Math.max(n,r),height:(e,t)=>Kl(t,e)};return an.push(i),i}var Yl=2.05,Xl=12.25,Zl={running:!1,railSeconds:0,seconds:-1,future:!1,manual:!1,age:yt(0),field:yt(new ge(-1,0,0,0)).setGroup(Pe),focus:yt(new L(Xn-1.2,1.3,0)).setGroup(Pe),focusRadius:1.45,rate:1,restart(){this.railSeconds=0,this.running=!0},advance(e){this.running&&(this.railSeconds+=e),this.rate=+!!this.running,Zr(this.railSeconds,this.rate)}},Ql=new URLSearchParams(location.search),$l=Ql.get(`mobile`)===`1`||typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent),eu=Ql.get(`nobc`)===`1`;function tu(e,t){let n=Re(e,t);return n.setupShadowFilter=(e,t)=>{let n=t.shadowCoord;return n.x.greaterThanEqual(0).and(n.x.lessThanEqual(1)).and(n.y.greaterThanEqual(0)).and(n.y.lessThanEqual(1)).and(n.z.lessThanEqual(1)).select(t.filterFn(t),z(0))},n.setupRenderTarget=(e,t)=>{let n=new x(e.mapSize.width,e.mapSize.height);n.name=`ShadowDepthTexture`,n.compareFunction=t.renderer.reversedDepthBuffer?518:515;let r=t.createRenderTarget(e.mapSize.width,e.mapSize.height,{count:0});return r.depthTexture=n,{shadowMap:r,depthTexture:n}},n}function nu(e){let t=yt(_l),n=Ct(wt,`vSkyDir`),r=new Fe;r.side=1,r.depthWrite=!1,r.fog=!1,r.vertexNode=xt(()=>{let e=ht(Et).mul(wt),t=Vt.mul(Qt(e,1));return Qt(t.xy,0,t.w)})(),r.fragmentNode=xt(()=>{let r=bt(n),i=Ie(r,t),a=at(Cl(e,_l,r,!0),V(0)),o=ot(.46,.93,a.r.div(at(.001,a.b))),s=Ut(V(.097,.41,1.04),V(.012,.146,.69),ot(.02,.75,r.y)).mul(z(.67).add(vt(2,a.b).mul(1.34))),c=Ut(s,a.mul(V(1.83,2.02,2.26)),o).add(V(1,.94,.82).mul(z(.006).div(i.mul(i).add(.002)).add(ot(.005,.008,i).oneMinus().mul(35))));return Qt(vt(c,V(42)),1)})();let i=new R(new k(1,48,24),r);return i.frustumCulled=!1,i.renderOrder=1e3,i}function ru(){let e=Ct(wt,`vSkyDir`),t=new Fe;t.side=1,t.depthWrite=!1,t.fog=!1,t.vertexNode=xt(()=>{let e=ht(Et).mul(wt),t=Vt.mul(Qt(e,1));return Qt(t.xy,0,t.w)})(),t.fragmentNode=xt(()=>Qt(El(bt(e)),1))();let n=new R(new k(1,32,16),t);return n.frustumCulled=!1,n.renderOrder=1e3,n.name=`overcast`,n}function iu(){let e=new At(256,{type:f,minFilter:ye,colorSpace:re,depthBuffer:!1,generateMipmaps:!1});e.texture.isPMREMTexture=!0,e.texture.mipmapsAutoUpdate=!1;let t=[];for(let n=e.width;n>=8;n>>=1)t.push({width:n,height:n});return e.texture.mipmaps=t,e}async function au(e,t,n,r,i,a,o,s,c=!1,l=()=>{}){let u=c?new be(.0042,.0052,.0047):new be(.034,.038,.046),d=new be(.006,.014,.022),p=e.fog=new _(u,.0062);e.background=new be(0,0,0);let m=!1;e.onBeforeRender=(e,n,i)=>{m&&r(i,t.getRenderTarget());let a=c?0:Zl.field.value.y;p.color.lerpColors(u,d,a),p.density=c?.0105:.0062+.003*a;let o=K.id===`mlociny`?Math.min(1,Math.max(0,(i.position.y-wr-Wl(i.position.x,i.position.z)+.6)/.8)):0;o>0&&(p.color.lerp(Ol,o),p.density+=(kl-p.density)*o)};let h=new fe(c?vl:new be(0,0,0),+!!c);h.position.copy(c?_l:gl).multiplyScalar(128),h.castShadow=!0;let{shadow:g}=h,v=t.backend.device?.limits.maxTextureDimension2D??8192,y=Math.min($l?4096:8192,v);g.mapSize.set(y,y/2),Object.assign(g.camera,{left:-62,right:62,bottom:-40,top:40,near:2,far:260}),g.camera.updateProjectionMatrix(),g.normalBias=.008,g.bias=-13e-6,g.radius=1.58,g.autoUpdate=!1,g.needsUpdate=!0,g.shadowNode=tu(h,g),t.shadowMap.enabled=!0,t.shadowMap.type=1,e.add(h,h.target),c&&n&&e.add(nu(n));let b=o.map(()=>new At(384,{type:f})),x=new F(.05,385,b[0]);x.position.copy(Sl);let S=iu();t.initRenderTarget(S),e.environment=S.texture,e.environmentIntensity=0,t.setRenderTarget(b[0]),a(0),await i.compileCubemapShader();let C=t.compileAsync(e,x.children[0]);return t.setRenderTarget(null),await Promise.all([C,Os(t,e)]),a(1),o.forEach((n,r)=>{o.forEach((e,t)=>e.visible=r===t),l(r),x.renderTarget=b[r],x.update(t,e)}),o.forEach((e,t)=>e.visible=t===s),m=!0,await ks(t),a(2),i.fromCubemap(b[s].texture,S),e.environmentIntensity=.88,await ks(t),{sun:h,reflect:e=>{i.fromCubemap(b[e].texture,S),h.shadow.needsUpdate=!0}}}var ou=wr;function su(e,t,n=0,r=``,i=``,a=!0,o=!0,s=!0){let c=1/0,l=-1/0,u=1/0,d=-1/0;for(let t=0;t+1<e.length;t+=2)c=Math.min(c,e[t]),l=Math.max(l,e[t]),u=Math.min(u,e[t+1]),d=Math.max(d,e[t+1]);return{f:e,w:t,x0:c-t,x1:l+t,z0:u-t,z1:d+t,lanes:n,oneway:r,turn:i,kerbL:a,kerbR:o,own:s}}function cu(e,t,n){let r=1/0;for(let i=0;i+3<e.length;i+=2){let a=e[i],o=e[i+1],s=e[i+2]-a,c=e[i+3]-o,l=s*s+c*c||1e-9,u=Math.max(0,Math.min(1,((t-a)*s+(n-o)*c)/l));r=Math.min(r,Math.hypot(t-a-s*u,n-o-c*u))}return r}function lu(e,t,n){let r=!1;for(let i=0,a=e.length-2;i<e.length;a=i,i+=2){let o=e[i],s=e[i+1],c=e[a],l=e[a+1];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}var uu=e=>e===`yes`||e===`1`||e===`-1`;function du(e,t,n,r){let i=fu(e,t,n,r,()=>!1);for(;!i.next().done;);}function*fu(e,t,n,r,i){let a=r.markY??ou+.024,o=ou+.12,s=r.tint,c=()=>s?r.kerb.paint(s.kerb):r.kerb,l=()=>s?r.paint.paint(s.paint):r.paint,u=()=>s?r.galv.paint(s.galv):r.galv,d=()=>s?r.dark.paint(s.dark):r.dark,f=(t,n,r,i)=>e.some(e=>e!==r&&t>e.x0&&t<e.x1&&n>e.z0&&n<e.z1&&cu(e.f,t,n)<e.w/2+i),p=(e,n,r,i,a,o)=>t.some(t=>{let s=t[1]-e,c=t[2]-n;return Math.abs(s*r+c*i)<o&&Math.abs(c*r-s*i)<a/2+1.5}),m=(e,t)=>(r.junctions??[]).some(([n,r])=>Math.abs(e-n)<7&&Math.abs(t-r)<7&&Math.hypot(e-n,t-r)<7);for(let t of e){if(i()&&(yield),!t.own)continue;let{w:e}=t,n=[];for(let e=0;e+1<t.f.length;e+=2){let r=n[n.length-1];(!r||Math.hypot(t.f[e]-r[0],t.f[e+1]-r[1])>.05)&&n.push([t.f[e],t.f[e+1]])}if(n.length<2)continue;let a=e=>{let t=Math.hypot(n[e+1][0]-n[e][0],n[e+1][1]-n[e][1]);return[(n[e+1][0]-n[e][0])/t,(n[e+1][1]-n[e][1])/t]};for(let i of[-1,1]){if(i<0?!t.kerbL:!t.kerbR)continue;let s=i*(e/2+.075),l=n.map((e,t)=>{let r=a(t>0?t-1:t),i=t<n.length-1?a(t):a(t-1),o=-r[1]-i[1],c=r[0]+i[0],l=Math.hypot(o,c);l<.001?(o=-i[1],c=i[0]):(o/=l,c/=l);let u=Math.min(2,1/Math.max(.5,o*-i[1]+c*i[0]));return[e[0]+o*s*u,e[1]+c*s*u]});for(let n=0;n+1<l.length;n++){let[i,s]=l[n],[u,d]=l[n+1],m=Math.hypot(u-i,d-s);if(m<.05)continue;let h=(u-i)/m,g=(d-s)/m,[_,v]=a(n);if(h*_+g*v<.2)continue;let y=-g,b=h,x=Math.max(1,Math.ceil(m/1.5));for(let n=0;n<x;n++){let a=n*m/x,l=(n+1)*m/x,u=i+h*a,d=s+g*a,S=i+h*l,C=s+g*l,w=(u+S)/2,T=(d+C)/2;if(f(w,T,t,.3)||f(u,d,t,.3)||f(S,C,t,.3)||p(w,T,_,v,e,2.6)||r.noKerb?.(w,T))continue;let E=.075,D=(e,t,n,r)=>[e+y*E*n,r,t+b*E*n],O=a/2,k=l/2,A=c();A.quad(D(u,d,-1,o),D(S,C,-1,o),D(S,C,1,o),D(u,d,1,o),[0,1,0],[[O,0],[k,0],[k,.08],[O,.08]]);for(let e of[-1,1])A.quad(D(u,d,e,ou),D(S,C,e,ou),D(S,C,e,o),D(u,d,e,o),[y*e,0,b*e],[[O,0],[k,0],[k,.06],[O,.06]]);for(let[e,t,n]of[[u,d,-1],[S,C,1]])A.quad(D(e,t,-1,ou),D(e,t,1,ou),D(e,t,1,o),D(e,t,-1,o),[h*n,0,g*n])}}}}for(let t of e){if(i()&&(yield),!t.own)continue;let{f:e,w:n,lanes:r}=t;if(r<2)continue;let o=uu(t.oneway),s=[];for(let e=1;e<r;e++){let t=-n/2+e*n/r;s.push([t,!o&&r>=4&&Math.abs(t)<.01])}let c=0;for(let r=0;r+3<e.length;r+=2){let i=e[r],o=e[r+1],u=e[r+2],d=e[r+3],h=Math.hypot(u-i,d-o);if(h<.05)continue;let g=(u-i)/h,_=(d-o)/h;for(let[e,r]of s){let s=[];if(r)for(let e=0;e<h;e+=2)s.push([e,Math.min(h,e+2)]);else for(let e=(9-c%9)%9;e<h;e+=9)s.push([e,Math.min(h,e+3)]);for(let[r,c]of s){let s=(r+c)/2,u=i+g*s-_*e,d=o+_*s+g*e;c-r<.4||f(u,d,t,.5)||p(u,d,g,_,n,4.5)||m(u,d)||l().ribbon([i+g*r,o+_*r,i+g*c,o+_*c],.12,a,e,!1)}}c+=h}}let h=(e,t,n,r,i)=>{let o=-r,s=n,c=(i,a)=>[e+n*i+o*a,t+r*i+s*a],u=(e,t,n,r)=>{let[i,o]=c(e,t),[s,u]=c(n,r);l().ribbon([i,o,s,u],.15,a,0,!1)},d=(e,t,n,r)=>{l().flat([c(e-r*.35,t+n*.35),c(e+r*.35,t-n*.35),c(e+n,t+r)],a)};if(u(-2,0,0,0),i===`through`)u(0,0,1.2,0),d(1.2,0,1,0);else{let e=i===`left`?-1:1,t=Math.SQRT1_2;u(0,0,.9,e*.9),d(.9,e*.9,t,e*t)}};for(let t of e){if(i()&&(yield),!t.own||!t.turn||!uu(t.oneway))continue;let e=t.turn.split(`|`),n=e.length,r=[];for(let e=0;e+1<t.f.length;e+=2)r.push([t.f[e],t.f[e+1]]);t.oneway===`-1`&&r.reverse();let a=14,o=-1;for(let e=r.length-1;e>0;e--){let t=Math.hypot(r[e][0]-r[e-1][0],r[e][1]-r[e-1][1]);if(t>=a){o=e;break}a-=t}if(o<0)continue;let[s,c]=r[o],[l,u]=r[o-1],d=Math.hypot(s-l,c-u),f=(s-l)/d,p=(c-u)/d,m=s-f*a,g=c-p*a;for(let r=0;r<n;r++){let i=-t.w/2+(r+.5)*t.w/n;for(let t of e[r].split(`;`)){let e=/left/.test(t)?`left`:/right/.test(t)?`right`:t===`through`?`through`:``;e&&h(m-p*i,g+f*i,f,p,e)}}}for(let[e,n,r,o,s,c]of t){i()&&(yield);let t=-s,u=o;if(e===`zebra`)for(let e=-c/2+.45;e<=c/2-.2;e+=1)l().ribbon([n+t*e-o*2,r+u*e-s*2,n+t*e+o*2,r+u*e+s*2],.5,a,0,!1);else if(e===`cycle`)for(let e of[-1,1])for(let i=-c/2+.3;i<=c/2-.2;i+=1){let c=n+o*e+t*i,d=r+s*e+u*i;l().ribbon([c-o*.25,d-s*.25,c+o*.25,d+s*.25],.5,a,0,!1)}}for(let[e,o,s,c,f,p]of n){i()&&(yield);let n=p===`-1`?-1:1,m=s*n,h=c*n,g=-h,_=m,v=t.find(t=>Math.hypot(t[1]-e,t[2]-o)<8),y=v?(v[1]-e)*m+(v[2]-o)*h-3:-1.5;if(uu(p)){let t=e+m*y,n=o+h*y,r=f/2-.15;l().ribbon([t-g*r,n-_*r,t+g*r,n+_*r],.5,a,0,!1)}for(let t of[-1,1]){let n=e+m*y+g*t*(f/2+.6),i=o+h*y+_*t*(f/2+.6);u().pole(n,i,.07,ou,ou+3.5,8),r.post?.(n,i,.1,3);let a=uu(p)||t>0?-m:m,s=uu(p)||t>0?-h:h,c=n+a*.2,l=i+s*.2,v=Math.atan2(s,-a)-Math.PI/2;d().box(c,ou+2.95,l,.32,1,.26,v);for(let[e,t]of[[.32,4855058],[0,4864528],[-.32,1195294]])r.boxes.paint(t).box(c+a*.135,ou+2.95+e,l+s*.135,.2,.2,.02,v)}}}var Z=wr,pu=[-9.4,11.5],mu=[48,88],hu=260,gu=new M(1,1);function _u(e,t,n,r){let i=[],a=e=>r?e[t]>=n:e[t]<=n;for(let r=0;r<e.length;r++){let o=e[r],s=e[(r+1)%e.length],c=a(o),l=a(s);if(c&&i.push(o),c!==l){let e=(n-o[t])/(s[t]-o[t]);i.push([o[0]+(s[0]-o[0])*e,o[1]+(s[1]-o[1])*e])}}return i}function vu(e,[t,n,r,i]){let a=e=>_u(_u(e,0,t,!0),0,n,!1);return[_u(e,0,t,!1),_u(e,0,n,!0),_u(a(e),1,r,!1),_u(a(e),1,i,!0)].filter(e=>e.length>=3)}var yu=[[pu[0],pu[1],-mu[1],-mu[0]],[pu[0],pu[1],mu[0],mu[1]]],bu=class{mat;pos=new xu;nor=new xu;uv=new xu;col=null;color=[1,1,1];ox=0;oz=0;holes=yu;constructor(e,t=!1){this.mat=e,t&&(this.col=new xu)}drape=!1;lift=null;paint(e){let t=new be(e);return this.color=[t.r,t.g,t.b],this}tri(e,t,n,r,i=[0,0],a=[0,0],o=[0,0]){if(this.lift!==null){let s=this.lift;this.put([e[0],e[1]+s,e[2]],[t[0],t[1]+s,t[2]],[n[0],n[1]+s,n[2]],r,r,r,r,i,a,o)}else if(!this.drape)this.put(e,t,n,r,r,r,r,i,a,o);else if(Math.abs(r[1])>.999&&Math.abs(e[1]-t[1])<1e-5&&Math.abs(e[1]-n[1])<1e-5)this.laid(e,t,n,r,i,a,o);else{let s=e=>[e[0],e[1]+Wl(e[0],e[2]),e[2]];this.put(s(e),s(t),s(n),r,r,r,r,i,a,o)}}laid(e,t,n,r,i,a,o){let s=e[1],c=r[1]>0?1:-1,l=(e,t)=>{let n=[];for(let r=0;r<e.length;r++){let i=e[r],a=e[(r+1)%e.length],o=t(i),s=t(a);if(o>=0&&n.push(i),o>=0!=s>=0){let e=o/(o-s);n.push([i[0]+(a[0]-i[0])*e,i[1]+(a[1]-i[1])*e,i[2]+(a[2]-i[2])*e,i[3]+(a[3]-i[3])*e])}}return n},u=[[e[0],e[2],0,0],[t[0],t[2],1,0],[n[0],n[2],0,1]],d=Math.floor(Math.min(e[0],t[0],n[0])/8),f=Math.floor(Math.max(e[0],t[0],n[0])/8),p=Math.floor(Math.min(e[2],t[2],n[2])/8),m=Math.floor(Math.max(e[2],t[2],n[2])/8),h=e=>{let t=Gl(e[0],e[1]),n=1-e[2]-e[3];return[[e[0],s+Wl(e[0],e[1]),e[1]],[t[0]*c,t[1]*c,t[2]*c],[i[0]*n+a[0]*e[2]+o[0]*e[3],i[1]*n+a[1]*e[2]+o[1]*e[3]]]};for(let e=d;e<=f;e++){let t=e*8,n=t+8;for(let e=p;e<=m;e++){let i=e*8,a=i+8,o=l(u,e=>e[0]-t);if(o.length>=3&&(o=l(o,e=>n-e[0])),o.length>=3&&(o=l(o,e=>e[1]-i)),o.length>=3&&(o=l(o,e=>a-e[1])),!(o.length<3))for(let e of[!0,!1]){let n=l(o,n=>e?t+i+8-n[0]-n[1]:n[0]+n[1]-t-i-8);for(let e=1;e+1<n.length;e++){let t=n[0],i=n[e],a=n[e+1];if(Math.abs((i[0]-t[0])*(a[1]-t[1])-(i[1]-t[1])*(a[0]-t[0]))<1e-7)continue;let[o,s,c]=h(t),[l,u,d]=h(i),[f,p,m]=h(a);this.put(o,l,f,s,u,p,r,c,d,m)}}}}}put(e,t,n,r,i,a,o,s,c,l){let u=t[0]-e[0],d=t[1]-e[1],f=t[2]-e[2],p=n[0]-e[0],m=n[1]-e[1],h=n[2]-e[2],g=d*h-f*m,_=f*p-u*h,v=u*m-d*p,y=g*o[0]+_*o[1]+v*o[2]<0,b=y?n:t,x=y?t:n,S=y?a:i,C=y?i:a,w=y?l:c,T=y?c:l,E=this.ox,D=this.oz,O=this.pos,k=this.nor,A=this.uv;if(O.push3(e[0]-E,e[1],e[2]-D),O.push3(b[0]-E,b[1],b[2]-D),O.push3(x[0]-E,x[1],x[2]-D),this.col){let e=this.color;for(let t=0;t<3;t++)this.col.push3(e[0],e[1],e[2])}k.push3(r[0],r[1],r[2]),k.push3(S[0],S[1],S[2]),k.push3(C[0],C[1],C[2]),A.push2(s[0],s[1]),A.push2(w[0],w[1]),A.push2(T[0],T[1])}flat(e,t,n=4){let r=[e];for(let e of this.holes)r=r.flatMap(t=>vu(t,e));for(let e of r)for(let r=1;r+1<e.length;r++){let i=[e[0],e[r],e[r+1]];this.tri([i[0][0],t,i[0][1]],[i[1][0],t,i[1][1]],[i[2][0],t,i[2][1]],[0,1,0],[i[0][0]/n,i[0][1]/n],[i[1][0]/n,i[1][1]/n],[i[2][0]/n,i[2][1]/n])}}quad(e,t,n,r,i,a){let[o,s,c,l]=a??[[0,0],[1,0],[1,1],[0,1]];this.tri(e,t,n,i,o,s,c),this.tri(e,n,r,i,o,c,l)}polygon(e,t,n=1,r=!1,i=!1){let a=[];for(let t=0;t+1<e.length;t+=2)a.push(new Ee(e[t],e[t+1]));if(a.length<3)return;let o=s.triangulateShape(a,[]),c=r?[0,-1,0]:[0,1,0];for(let[e,r,s]of o){let o=[a[e],a[r],a[s]];i?this.flat(o.map(e=>[e.x,e.y]),t,n):this.tri([o[0].x,t,o[0].y],[o[1].x,t,o[1].y],[o[2].x,t,o[2].y],c,[o[0].x/n,o[0].y/n],[o[1].x/n,o[1].y/n],[o[2].x/n,o[2].y/n])}}ribbon(e,t,n,r=0,i=!0){for(let i=0;i+3<e.length;i+=2){let a=e[i],o=e[i+1],s=e[i+2],c=e[i+3],l=Math.hypot(s-a,c-o);if(l<.001)continue;let u=-(c-o)/l,d=(s-a)/l,f=r-t/2,p=r+t/2;this.flat([[a+u*f,o+d*f],[s+u*f,c+d*f],[s+u*p,c+d*p],[a+u*p,o+d*p]],n)}if(i&&!r)for(let r=0;r+1<e.length;r+=2)this.disc(e[r],e[r+1],t/2,n)}disc(e,t,n,r,i=10){let a=[];for(let r=0;r<i;r++)a.push([e+n*Math.cos(r/i*Math.PI*2),t+n*Math.sin(r/i*Math.PI*2)]);this.flat(a,r)}walls(e,t,n,r=3,i=!1,a){let o=e.length/2,s=0;for(let t=0;t<o;t++){let n=(t+1)%o;s+=e[2*t]*e[2*n+1]-e[2*n]*e[2*t+1]}let c=0;for(let l=0;l<o;l++){let u=(l+1)%o,d=e[2*l],f=e[2*l+1],p=e[2*u],m=e[2*u+1],h=Math.hypot(p-d,m-f);if(h<.001)continue;let g=(m-f)/h,_=-(p-d)/h;s<0&&(g=-g,_=-_),i&&(g=-g,_=-_);let v=c/r,y=(c+h)/r,b=t/r,x=n/r;this.quad([d,t,f],[p,t,m],[p,n,m],[d,n,f],[g,0,_],a?[a,a,a,a]:[[v,b],[y,b],[y,x],[v,x]]),c+=h}}box(e,t,n,r,i,a,o=0){let s=Math.cos(o),c=Math.sin(o),l=(t,r,i)=>[e+t*s+r*c,i,n-t*c+r*s],u=r/2,d=a/2,f=t-i/2,p=t+i/2,m=[[-u,-d],[u,-d],[u,d],[-u,d]],h=[];for(let[e,t]of m){let n=l(e,t,0);h.push(n[0],n[2])}this.walls(h,f,p,1),this.polygon(h,p),this.polygon(h,f,1,!0)}pole(e,t,n,r,i,a=8){let o=[];for(let r=0;r<a;r++)o.push(e+n*Math.cos(r/a*Math.PI*2),t+n*Math.sin(r/a*Math.PI*2));this.walls(o,r,i,1),this.polygon(o,i)}cone(e,t,n,r,i,a=7){let o=n/(i-r),s=Math.hypot(1,o),c=[];for(let l=0;l<a;l++){let u=l/a*Math.PI*2,d=(l+1)/a*Math.PI*2,f=(u+d)/2;c.push(e+n*Math.cos(u),t+n*Math.sin(u)),this.tri([e+n*Math.cos(u),r,t+n*Math.sin(u)],[e+n*Math.cos(d),r,t+n*Math.sin(d)],[e,i,t],[Math.cos(f)/s,o/s,Math.sin(f)/s])}this.polygon(c,r,1,!0)}blob(e,t,n,r,i,a,o=gu){let s=o.attributes.position;for(let o=0;o<s.count;o+=3){let c=[0,1,2].map(c=>{let l=s.getX(o+c),u=s.getY(o+c),d=s.getZ(o+c),f=1+.13*Math.sin(a*7.1+l*3.1+d*2.3+u*1.7);return[e+l*r*f,t+u*i*f,n+d*r*f]}),l=(c[0][0]+c[1][0]+c[2][0])/3-e,u=(c[0][1]+c[1][1]+c[2][1])/3-t,d=(c[0][2]+c[1][2]+c[2][2])/3-n,f=Math.hypot(l,u,d)||1;this.tri(c[0],c[1],c[2],[l/f,u/f,d/f])}}mesh(){let e=new Te;e.setAttribute(`position`,new ve(this.pos.done(),3)),e.setAttribute(`normal`,new ve(this.nor.done(),3)),e.setAttribute(`uv`,new ve(this.uv.done(),2)),this.col&&e.setAttribute(`color`,new ve(this.col.done(),3));let t=new R(e,this.mat);return t.position.set(this.ox,0,this.oz),t.name=`outdoor`,t}},xu=class{a=new Float32Array(1024);length=0;room(e){if(this.length+e<=this.a.length)return;let t=new Float32Array(Math.max(this.a.length*2,this.length+e));t.set(this.a.subarray(0,this.length)),this.a=t}push3(e,t,n){this.room(3);let r=this.a,i=this.length;r[i]=e,r[i+1]=t,r[i+2]=n,this.length=i+3}push2(e,t){this.room(2);let n=this.a,r=this.length;n[r]=e,n[r+1]=t,this.length=r+2}done(){return this.a.slice(0,this.length)}};function Su(e,t,n=0,r=null){let i=new E({color:e,roughness:t,metalness:n,map:r});return i.userData.outdoor=!0,i}function Cu(e,t,n=!1){let r=document.createElement(`canvas`);r.width=r.height=128;let i=r.getContext(`2d`);i.fillStyle=e,i.fillRect(0,0,128,128),i.fillStyle=t,n?i.fillRect(0,34,128,58):i.fillRect(30,30,68,70),i.fillStyle=`rgba(255,255,255,.08)`,i.fillRect(0,118,128,10);let a=new he(r);return a.wrapS=a.wrapT=l,a.colorSpace=S,a.anisotropy=8,a}async function wu(e){let t=await(await fetch(`./mlociny-area.json`)).json(),n=new A;n.name=`outdoor`,n.userData.unbatched=!0,e.add(n),n.add(ru());let r=(e,t=!1)=>{let n=new bu(e,t);return n.drape=!0,n},i=(e,t,n,r)=>{let i=Wl(e,t);sn.push({x:e,z:t,r:n,y0:Z+i-.5,y1:Z+i+r})},a=(e,t,n,r,i)=>{let{lo:a,hi:o}=ql([e,t,n,r],!1);hn(e,t,n,r,Z+a-.5,Z+o+i)},o=r(Su(9341828,.92,0,Yn(5))),s={grass:r(Su(6123333,.95,0,Wn(11))),wood:r(Su(5004344,.95,0,Wn(12))),parking:r(Su(6448487,.9,0,Wn(13))),pitch:r(Su(5929032,.9)),paving:r(Su(0xa3a097,.85,0,Yn(14)))},c=r(Su(5264214,.88,0,Wn(21))),l=r(Su(0x9d9991,.86,0,Yn(22))),u=r(Su(8342083,.86,0,Wn(23))),d=r(Su(4867647,.95,0,Wn(24))),f=r(Su(9343636,.35,.8)),p=r(Su(0xffffff,.85,0,Cu(`#d5ccbc`,`#3a4550`))),m=r(Su(0xffffff,.7,0,Cu(`#b4b7ba`,`#2f3a44`,!0))),h=r(Su(0xc8c1b3,.85,0,Cu(`#c8c1b3`,`#4a545c`))),g=r(Su(7304312,.5,.5)),_=r(Su(0xc3c6c8,.5,.3)),v=r(Su(5921886,.9)),y=r(Su(5062710,.95)),b=r(Su(5929026,.9)),x=r(Su(2961716,.6,.3)),S=new E({color:0xa9c2c4,roughness:.05,metalness:.2,transparent:!0,opacity:.2,depthWrite:!1});S.userData.outdoor=!0;let C=r(S),[w,T]=pu,[D,O]=mu,k=[[-260,w,-260,hu],[T,hu,-260,hu],[w,T,-260,-O],[w,T,-D,D],[w,T,O,hu]];for(let[e,t,n,r]of k)o.quad([e,Z,n],[t,Z,n],[t,Z,r],[e,Z,r],[0,1,0],[[e/4,n/4],[t/4,n/4],[t/4,r/4],[e/4,r/4]]),Jl(e,t,n,r);let j={wood:.006,grass:.008,pitch:.01,parking:.012,paving:.014};for(let[e,n]of t.areas)s[e]?.polygon(n,Z+(j[e]??.008),4,!1,!0);for(let[e,n,r,i,,,,a]of t.roads){if(r!==`0`&&r!==``)continue;let t=e===`footway`||e===`path`||e===`pedestrian`?l:e===`cycleway`?u:c;(t!==l||a!==`crossing`)&&t.ribbon(i,n,Z+(t===c?.02:t===u?a===`crossing`?.022:.027:.03))}for(let[e,n,r]of t.lines)if(e===`tram`){if(n!==`0`&&n!==``)continue;d.ribbon(r,2.7,Z+.016);for(let e of[-1,1])f.ribbon(r,.075,Z+.06,e*.7175,!1)}else{let t=e===`wall`?1.2:e===`guard_rail`?.75:1.6;for(let e=0;e+3<r.length;e+=2){let n=r[e],i=r[e+1],o=r[e+2],s=r[e+3],c=Math.hypot(o-n,s-i);a(n,i,o,s,t);for(let e=0;e<=Math.floor(c/2.5);e++){let r=Math.min(1,e*2.5/c);x.pole(n+(o-n)*r,i+(s-i)*r,.035,Z,Z+t,5)}for(let e of[Z+.15,Z+t-.05])x.ribbon([n,i,o,s],.04,e,0,!1)}}for(let[e,n,r,a]of t.buildings){let t=e>1.5,o=t?e+Math.min(.6,n-e):n,s=t?_:r===`roof`?g:r===`apartments`||r===`residential`?p:r===`retail`||r===`commercial`?m:h;if(t){s.walls(a,Z+e,Z+o),_.polygon(a,Z+o,4),_.polygon(a,Z+e,4,!0);for(let t=0;t+1<a.length;t+=2)_.pole(a[t],a[t+1],.25,Z,Z+e,12),i(a[t],a[t+1],.25,e)}else{let t=ql(a);s.lift=v.lift=t.mid,s.walls(a,Z+e,Z+o),t.mid-t.lo>.005&&e<.5&&s.walls(a,Z+e-(t.mid-t.lo)-.12,Z+e,3,!1,[.1,.02]),v.polygon(a,Z+o,4),s.lift=v.lift=null;let n=a.length/2;for(let e=0;e<n;e++){let r=(e+1)%n;hn(a[2*e],a[2*e+1],a[2*r],a[2*r+1],Z+t.lo-.5,Z+t.mid+o)}}}for(let e of t.shelters){if(e.length<8)continue;let t=e.length/2,n=0,r=0;for(let i=0;i<t;i++){let a=(i+1)%t,o=Math.hypot(e[2*a]-e[2*i],e[2*a+1]-e[2*i+1]);o>n&&(n=o,r=i)}g.walls(e,Z+2.45,Z+2.6,1),v.polygon(e,Z+2.6),g.polygon(e,Z+2.45,1,!0);for(let n=0;n<t;n++)g.pole(e[2*n],e[2*n+1],.05,Z,Z+2.45,6),i(e[2*n],e[2*n+1],.07,2.5);let o=(r+1)%t,s=e[2*r],c=e[2*r+1],l=e[2*o],u=e[2*o+1];C.quad([s,Z+.1,c],[l,Z+.1,u],[l,Z+2.4,u],[s,Z+2.4,c],[0,0,1]),C.quad([s,Z+.1,c],[l,Z+.1,u],[l,Z+2.4,u],[s,Z+2.4,c],[0,0,-1]),a(s,c,l,u,2.4)}let M=r(Su(0xbcb9b1,.8,0,Wn(25))),N=r(Su(0xe8e6df,.62)),P=r(Su(9278101,.42,.6)),ee=r(Su(2829357,.7,.4)),F=r(Su(0x9a7350,.75)),I=r(Su(4870227,.5,.3)),te=r(Su(0xffffff,.65),!0);te.mat.vertexColors=!0;let ne=t.areas.filter(e=>e[0]===`parking`).map(e=>e[1]);du(Ou(t),t.crossings??[],t.signals??[],{kerb:M,paint:N,galv:P,dark:x,boxes:te,post:i,noKerb:(e,t)=>ne.some(n=>lu(n,e,t))});let L=1;for(let[e,n,r]of t.points){let a=(L=L*16807%0x7fffffff)/0x7fffffff,[o,s]=ju(t,n,r),c=-s,l=o,u=Math.atan2(-s,o),d=(e,t)=>[n+e*o+t*c,r+e*s+t*l];if(e===`tree`){let e=7+5*a;y.pole(n,r,.14+.06*a,Z,Z+e*.55,6),b.blob(n,Z+e*.68,r,1.9+1.2*a,2.4+1.4*a,L),i(n,r,.2,3)}else if(e===`lamp`){P.pole(n,r,.085,Z,Z+4,8),P.pole(n,r,.062,Z+4,Z+8.6,8);let[e,a]=Mu(t,n,r),o=Math.atan2(-a,e);P.box(n+e*.6,Z+8.55,r+a*.6,1.2,.07,.07,o),x.box(n+e*1.35,Z+8.5,r+a*1.35,.62,.1,.26,o),i(n,r,.1,3)}else if(e===`bench`){let e=Au(t,n,r,!0),a=e.d<8?e:Au(t,n,r),[o,s]=a.dir,c=-s,l=o,u=Math.atan2(-s,o),d=a.side,f=(e,t)=>[n+e*o+t*c,r+e*s+t*l],p=u;for(let e of[-.16,-.04,.08]){let[t,n]=f(0,e*d);F.box(t,Z+.45,n,1.8,.035,.1,p)}for(let e of[.62,.78]){let[t,n]=f(0,.2*d);F.box(t,Z+e,n,1.8,.09,.03,p)}for(let e of[-.75,.75]){let[t,n]=f(e,0),[r,i]=f(e,.21*d);ee.box(t,Z+.22,n,.06,.44,.44,p),ee.box(r,Z+.63,i,.05,.42,.05,p)}i(n,r,.55,.6)}else if(e===`bin`)I.pole(n,r,.22,Z,Z+.78,12),P.pole(n,r,.235,Z+.74,Z+.82,12),i(n,r,.25,1);else if(e===`bollard`)x.pole(n,r,.08,Z,Z+.9,8),i(n,r,.1,1);else if(e===`bike`)for(let e of[-.9,0,.9]){for(let t of[-.35,.35]){let[n,r]=d(e,t);P.pole(n,r,.025,Z,Z+.76,6)}let[t,n]=d(e,0);P.box(t,Z+.77,n,.05,.05,.75,u),i(t,n,.4,1)}else e===`manhole`?ee.disc(n,r,.32,Z+.035,14):e===`grit`?(te.paint(6121040).box(n,Z+.3,r,.9,.6,.55,u),te.box(n,Z+.63,r,.96,.06,.6,u),i(n,r,.5,.7)):e===`cabinet`&&(te.paint(0xa5a8a4).box(n,Z+.65,r,.75,1.3,.35,u),i(n,r,.4,1.3))}for(let e of[M,N,P,ee,F,I,te])e.pos.length&&n.add(e.mesh());for(let e of[o,...Object.values(s),c,l,u,d,f,p,m,h,g,_,v,y,b,x,C])e.pos.length&&n.add(e.mesh());Tu(n,t,i)}function Tu(e,t,n){let r=t.stops.find(e=>e[0]===`Metro Młociny 04`&&e[2]===`bus_stop`);if(!r)return;let[,,,,i,a]=r,o=Su(9080723,.4,.6),s=new R(new ne(.04,.04,3,10),o),c=Wl(i,a);s.position.set(i,Z+c+1.5,a),e.add(s),n(i,a,.07,3);let l=En(512,640,e=>{J(e,`#ffffff`,0,0,512,640),J(e,pa,0,0,512,150),xa(e,20,6,140,`#ffffff`),Y(e,`04`,380,78,96,`#ffffff`,700,q,230),Y(e,`Metro`,256,220,64,`#121820`,700,q,470),Y(e,`Młociny`,256,296,64,`#121820`,700,q,470),J(e,`#121820`,40,352,432,4),J(e,`#121820`,60,392,392,200,16),Y(e,`250`,256,494,140,`#ffffff`,700,q,360)},.2);l.userData.outdoor=!0;let u=new A;u.position.set(i,Z+c+2.45,a),e.add(u);for(let e of[-1,1]){let t=new R(new y(.48,.6),l);t.position.z=e*.056,t.rotation.y=e>0?0:Math.PI,u.add(t)}let d=new R(new I(.5,.62,.1),o);u.add(d),u.rotation.y=Math.PI/2}var Eu=/^(secondary|tertiary|unclassified|residential|service|living_street|busway)$/,Du=null;function Ou(e){if(Du?.area===e)return Du.ways;let t=[];for(let[n,r,i,a,o,s,c]of e.roads)i!==`0`&&i!==``||!Eu.test(n)||r<3||t.push(su(a,r,o??0,s??``,c??``));return Du={area:e,ways:t},t}var ku=/^(footway|path|pedestrian|cycleway)$/;function Au(e,t,n,r=!1){let i=1/0,a={dir:[1,0],d:1/0,w:0,side:1};for(let[o,s,c,l,,,,u]of e.roads)if((c===`0`||c===``)&&(!r||ku.test(o)&&u!==`crossing`))for(let e=0;e+3<l.length;e+=2){let r=l[e],o=l[e+1],c=l[e+2]-r,u=l[e+3]-o,d=c*c+u*u;if(d<1e-6)continue;let f=((t-r)*c+(n-o)*u)/d,p=Math.max(0,Math.min(1,f)),m=Math.hypot(t-r-c*p,n-o-u*p),h=m+(f<0||f>1?1.5:0)+ +(d<9);if(h<i){i=h;let e=Math.sqrt(d),l=c*(n-o)-u*(t-r);a={dir:[c/e,u/e],d:m,w:s,side:l>=0?1:-1}}}return a}function ju(e,t,n){return Au(e,t,n).dir}function Mu(e,t,n){let r=1/0,i=[1,0];for(let{f:a}of Ou(e))for(let e=0;e+3<a.length;e+=2){let o=a[e],s=a[e+1],c=a[e+2]-o,l=a[e+3]-s,u=c*c+l*l||1e-9,d=Math.max(0,Math.min(1,((t-o)*c+(n-s)*l)/u)),f=o+c*d-t,p=s+l*d-n,m=Math.hypot(f,p);m<r&&m>.01&&(r=m,i=[f/m,p/m])}return i}var Nu=wr;function Pu(e){let t=e.back.path,n=t[0],r=t[1],i=Math.hypot(t[2]-n,t[3]-r),a=(t[2]-n)/i,o=(t[3]-r)/i,s=o,c=-a;return{ox:n,oz:r,at:(e,t)=>[n+e*a+t*s,r+e*o+t*c],ry:Math.atan2(-o,a)}}var Fu={u0:-21,u1:15,e0:-7.3,e1:-2},Iu={u0:-21.5,u1:15.5,e0:2,e1:10.2},Lu={u0:-21,u1:15,e0:-12.5,e1:-7.3},Ru={u0:-21.5,u1:15.5,e0:2,e1:4.2},zu=[{u0:-10,u1:-5.6,back:-7.1,depth:1.5,shield:!0},{u0:2.5,u1:6.9,back:-7.1,depth:2.2,bikes:!0},{u0:-13.6,u1:-9.2,back:4.5,depth:1.5,shield:!0},{u0:-9.2,u1:-4.8,back:4.5,depth:1.5,board:!0}],Bu=[[-15,-6.9],[10,-6.9],[-16,7.4],[4,7.4]],Vu=[];{let e=11,t=()=>(e=e*16807%0x7fffffff)/0x7fffffff;for(let e of[17.5,23.5])for(let n=-19;n<=14;n+=5.5)Vu.push([n+(e>20?2.5:0),e,2.6+.6*t(),13+5*t()])}var Hu=2.5,Uu=(e,t)=>e.u0+.5+t*.85;function Wu(e){let{at:t}=Pu(e),n=(e,n,r,i,a)=>{let[o,s]=t(e,n),[c,l]=t(r,i),u=ql([o,s,c,l],!1);hn(o,s,c,l,Nu+u.lo-.5,Nu+u.hi+a)};for(let e of zu){let t=e.back+e.depth;if(n(e.u0,e.back,e.u1,e.back,Hu),n(e.u0,e.back,e.u0,t-.2,Hu),n(e.u1,e.back,e.u1,t-.2,Hu),!e.bikes)n(e.u0+.5,e.back+.45,e.u1-.5,e.back+.45,.5);else for(let t=0;t<5;t++)n(Uu(e,t),e.back+.4,Uu(e,t),e.back+1.15,.85)}let r=(e,t,n)=>{let r=Wl(e,t);sn.push({x:e,z:t,r:n,y0:Nu+r-.5,y1:Nu+r+3})};for(let[e,n]of Bu){let[i,a]=t(e,n);r(i,a,.1)}for(let[e,n,i]of Vu){let[a,o]=t(e,n);r(a,o,i-.2)}}function Gu(){let e=En(128,160,e=>{let t=t=>{e.beginPath(),e.moveTo(8+t,8+t),e.lineTo(120-t,8+t),e.lineTo(120-t,84),e.quadraticCurveTo(120-t,132-t*.6,64,154-t*1.4),e.quadraticCurveTo(8+t,132-t*.6,8+t,84),e.closePath()};t(0),e.fillStyle=`#dfe3e6`,e.fill(),t(7),e.fillStyle=`#3d6c9e`,e.fill()});return e.alphaTest=.5,e.side=2,e.userData.outdoor=!0,e}function Ku(e){let{ox:t,oz:n,at:r,ry:i}=Pu(e),a=(e,r=!0)=>{e.vertexColors=r;let i=new bu(e,r);return i.ox=t,i.oz=n,i.holes=[],i.drape=!0,i},o=a(Su(0xffffff,.9)),s=a(Su(0xffffff,.5,.15)),c=new E({color:0xb4c6c8,roughness:.05,metalness:.2,transparent:!0,opacity:.22,depthWrite:!1});c.userData.outdoor=!0;let l=a(c,!1),u=(e,t,n,a,o,s,c)=>{let[l,u]=r(t,n);e.box(l,a+s/2,u,o,s,c,i)},d=(e,t,n,r)=>u(e,(t.u0+t.u1)/2,(t.e0+t.e1)/2,n,t.u1-t.u0,r-n,t.e1-t.e0),f=(e,t,n,i,a,o)=>{let[s,c]=r(e,t),[u,d]=r(n,i),f=d-c,p=-(u-s);for(let e of[1,-1])l.quad([s,a,c],[u,a,d],[u,o,d],[s,o,c],[f*e,0,p*e])};o.paint(0xa9a69e),d(o,Fu,Nu-.02,Nu+.15),d(o,{...Iu,e0:Ru.e1},Nu-.02,Nu+.15),o.paint(0xc6c4bd),d(o,{...Fu,e0:Fu.e1-.25},Nu-.02,Nu+.16),d(o,{...Iu,e0:Iu.e1-.25},Nu-.02,Nu+.16),d(o,{...Ru,e1:Ru.e0+.2},Nu-.02,Nu+.16),o.paint(6177585),d(o,Lu,Nu-.02,Nu+.07),d(o,{...Ru,e0:Ru.e0+.2},Nu-.02,Nu+.07);let p=7,m=()=>(p=p*16807%0x7fffffff)/0x7fffffff,h=[5204794,6126144,4151861,7227986],g=(e,t,n,r,i,a,o=7)=>{for(let s=0;s<o;s++){let c=s/o*Math.PI*2,l=(s+1)/o*Math.PI*2,u=(c+l)/2,d=a-i,f=r+.7*d,p=Math.hypot(d,f);e.tri([t+r*Math.cos(c),i,n+r*Math.sin(c)],[t+r*Math.cos(l),i,n+r*Math.sin(l)],[t,a,n],[Math.cos(u)*d/p,f/p,Math.sin(u)*d/p])}};for(let e of[Lu,{...Ru,e0:Ru.e0+.3}]){let t=Math.round((e.u1-e.u0)*(e.e1-e.e0)/2.2);for(let n=0;n<t;n++){let[t,n]=r(e.u0+.5+m()*(e.u1-e.u0-1),e.e0+.4+m()*(e.e1-e.e0-.8));m()<.25?(o.paint(5206596),g(o,t,n,.28+.15*m(),Nu+.07,Nu+.8+.5*m(),6)):(o.paint(h[Math.floor(m()*h.length)]),o.blob(t,Nu+.3,n,.3+.25*m(),.25+.15*m(),p%100,gu))}}s.paint(0xb9bdc0);for(let e of zu){let t=e.back+e.depth,n=e.u1-e.u0,r=Math.max(2,Math.round(n/1.1)+1);for(let t=0;t<r;t++)u(s,e.u0+n*t/(r-1),e.back,Nu,.06,Hu,.06);if(u(s,e.u0,t-.05,Nu,.06,Hu,.06),u(s,e.u1,t-.05,Nu,.06,Hu,.06),u(s,(e.u0+e.u1)/2,(e.back+t)/2,Nu+Hu,n+.2,.14,e.depth+.2),f(e.u0,e.back,e.u1,e.back,Nu+.12,Nu+Hu-.05),f(e.u0,e.back,e.u0,t-.2,Nu+.12,Nu+Hu-.05),f(e.u1,e.back,e.u1,t-.2,Nu+.12,Nu+Hu-.05),e.bikes){s.paint(0x9aa0a4);for(let t=0;t<5;t++){let n=Uu(e,t);for(let t of[e.back+.4,e.back+1.15])u(s,n,t,Nu,.05,.8,.05);u(s,n,e.back+.775,Nu+.78,.05,.05,.8)}s.paint(0xb9bdc0)}else{o.paint(0xb58456),u(o,(e.u0+e.u1)/2,e.back+.25,Nu+.42,n-1,.05,.36),s.paint(7304312);for(let t of[e.u0+.7,e.u1-.7])u(s,t,e.back+.25,Nu,.05,.42,.3);s.paint(0xb9bdc0)}e.board&&(s.paint(0xf1f2f0),u(s,e.u0+1.2,e.back+.04,Nu+.6,1.1,1.5,.03),u(s,e.u0+2.4,e.back+.04,Nu+.6,1.1,1.5,.03),s.paint(0xb9bdc0))}s.paint(8159878);for(let[e,t]of Bu){let[n,i]=r(e,t);s.pole(n,i,.07,Nu,Nu+8,6),u(s,e,t+.5,Nu+7.95,.08,.08,1),u(s,e,t+1,Nu+7.9,.28,.1,.6)}for(let[e,t,n,i]of Vu){let[a,s]=r(e,t);o.paint(4865072).pole(a,s,.14,Nu,Nu+1.6,6);let c=.88+.24*(((a*13.7+s*7.3)%1+1)%1);for(let e=0;e<5;e++){let t=e/5,r=Nu+.9+t*i*.74;o.paint(e%2?3494203:3033140).color=o.color.map(e=>e*c),g(o,a,s,n*(1-.8*t),r,e===4?Nu+i:r+i*.3,9)}}let _=new A;_.name=`loop`;for(let e of[o,s,l])_.add(e.mesh());let v=Gu();for(let e of zu){if(!e.shield)continue;let[t,n]=r(e.u0,e.back+e.depth/2-.1),a=new R(new y(.36,.45),v);a.position.set(t,Nu+Wl(t,n)+1.75,n),a.rotation.y=i+Math.PI/2,_.add(a)}return _}var qu={hatch:{L:4.05,W:1.74,H:1.47,belt:.9,clear:.2,bonnet:.85,screen:.78,roofEnd:3.55,tail:.3,r:.3},sedan:{L:4.6,W:1.8,H:1.44,belt:.88,clear:.19,bonnet:1.05,screen:.82,roofEnd:3.05,tail:.78,r:.31},estate:{L:4.65,W:1.8,H:1.5,belt:.9,clear:.2,bonnet:1,screen:.82,roofEnd:4.25,tail:.3,r:.31},suv:{L:4.45,W:1.84,H:1.66,belt:1,clear:.26,bonnet:.98,screen:.7,roofEnd:4.1,tail:.25,r:.35},van:{L:5.4,W:2.05,H:2.45,belt:1.1,clear:.24,bonnet:.72,screen:.62,roofEnd:5.3,tail:.08,r:.34}},Ju=[`hatch`,`sedan`,`estate`,`suv`,`van`],Yu=e=>qu[e],Xu=e=>qu[e].L,Zu=[[0xb9bdc1,22],[7172727,14],[1908514,18],[0xe9eaeb,16],[2044760,9],[0x9c1d1d,7],[2901301,3],[0xa59a7d,2],[4930349,2],[7311278,3],[0xc5651f,1],[5906222,3]],Qu=[[`hatch`,34],[`sedan`,18],[`estate`,21],[`suv`,19],[`van`,8]],$u=(e,t)=>{let n=0;for(let[,t]of e)n+=t;let r=t*n;for(let[t,n]of e)if((r-=n)<0)return t;return e[e.length-1][0]};function ed(e,t){let n=$u(Qu,e);return[n,n===`van`&&t<.7?0xe9eaeb:$u(Zu,t)]}var td=1778214,nd=1579290,rd=9277846,id=0xe6e4da,ad=0x9e1a1a,od=0xf2f2ee,sd=2763823,cd=new Map;function ld(e,t){let n=e+t,r=cd.get(n);if(r)return r;r=[];let i=qu[e],a=i.L/2,o=i.W/2,s=r,c=(e,t,n,r,i,a)=>{s.push([e,t,n,i,a],[e,n,r,i,a])},l=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},u=(e,t,n,r,i)=>{let a=e.reduce((e,t)=>e+t[0],0)/e.length,o=e.reduce((e,t)=>e+t[1],0)/e.length;for(let u=0;u<e.length;u++){let[d,f]=e[u],[p,m]=e[(u+1)%e.length];s.push([[t,o,a],[t,f,d],[t,m,p],[-1,0,0],r],[[n,o,a],[n,f,d],[n,m,p],[1,0,0],r]);let h=l([0,p-d,-(m-f)]),g=(d+p)/2-a,_=(f+m)/2-o,v=h[1]*_+h[2]*g<0?[0,-h[1],-h[2]]:h;c([t,f,d],[n,f,d],[n,m,p],[t,m,p],v,i(u))}},d=a,f=a-i.bonnet,p=f-i.screen,m=a-i.roofEnd;u([[-a,i.clear+.12],[-a+.08,i.clear],[a-.08,i.clear],[d,i.clear+.14],[d,i.belt-.22],[d-.14,i.belt-.06],[f,i.belt],[m-i.tail+.02,i.belt],[-a+.03,i.belt-.04]],-o,o,t,()=>t);let h=o-.09,g=[[f-.02,i.belt],[m-i.tail,i.belt],[m,i.H],[p,i.H]];if(e===`van`){let e=f-i.screen-.95;u([[f-.02,i.belt],[e,i.belt],[e,i.H],[p,i.H]],-h,h,td,e=>e===2?t:td),u([[e+.01,i.belt-.02],[-a+.03,i.belt-.04],[-a+.03,i.H],[e+.01,i.H]],-o+.02,o-.02,t,()=>t)}else{u(g,-h,h,td,e=>e===2?t:td);let e=(f+m)/2-.1,n=.09;for(let r of[-h-.004,h+.004]){let a=[Math.sign(r),0,0];c([r,i.belt,e-n],[r,i.belt,e+n],[r,i.H-.02,e+n-.08],[r,i.H-.02,e-n-.08],a,t)}}let _=d+.004,v=-a-.004;for(let e of[-1,1]){let t=e*(o-.14),n=e*(o-.44);c([t,i.belt-.26,_],[n,i.belt-.26,_],[n,i.belt-.13,_],[t,i.belt-.13,_],[0,0,1],id),c([t,i.belt-.16,v],[n,i.belt-.16,v],[n,i.belt-.05,v],[t,i.belt-.05,v],[0,0,-1],ad)}c([-.42,i.belt-.27,_],[.42,i.belt-.27,_],[.42,i.belt-.14,_],[-.42,i.belt-.14,_],[0,0,1],sd),c([-.26,i.clear+.2,_],[.26,i.clear+.2,_],[.26,i.clear+.31,_],[-.26,i.clear+.31,_],[0,0,1],od),c([-.26,i.clear+.33,v],[.26,i.clear+.33,v],[.26,i.clear+.44,v],[-.26,i.clear+.44,v],[0,0,-1],od);let y=[a-i.bonnet*.78,-a+(e===`sedan`?.95:.78)];for(let e of y)for(let t of[-1,1]){let n=t*(o-.22),r=t*(o+.012),a=[];for(let t=0;t<8;t++){let n=(t+.5)/8*Math.PI*2;a.push([e+Math.cos(n)*i.r,i.r+Math.sin(n)*i.r])}u(a,Math.min(n,r),Math.max(n,r),nd,()=>nd);let c=r+t*.003,l=a.map(([t,n])=>[c,i.r+(n-i.r)*.55,e+(t-e)*.55]);for(let n=0;n<8;n++)s.push([[c,i.r,e],l[n],l[(n+1)%8],[t,0,0],rd])}return cd.set(n,r),r}function ud(e,t,n,r,i,a,o,s=0,c=0){let l=Math.cos(a),u=Math.sin(a),d=e.drape,f=e.lift;e.drape=!1,e.lift=null;let p=e=>[r+e[0]*l+e[2]*u,o+e[1]+e[2]*s+e[0]*c,i-e[0]*u+e[2]*l];for(let[r,i,a,o,s]of ld(t,n))e.paint(s).tri(p(r),p(i),p(a),[o[0]*l+o[2]*u,o[1],-o[0]*u+o[2]*l]);e.drape=d,e.lift=f}function dd(e,t,n){let r=new bu(n,!0);r.holes=[],ud(r,e,t,0,0,0,0);let i=r.mesh();return i.name=`car`,i}var fd=0xc4262e,pd=0xf2c21e,md=0xf1f1ec,hd=1923240,gd=1513755,_d=9278359,vd=0xa4a9ad;function yd(e,t,n,r,i,a,o,s,c=2.45){let l=Math.hypot(a,o)||1;a/=l,o/=l;let u=o,d=-a,f=s+c;t.paint(vd).pole(r-a*.03,i-o*.03,.03,s,f+.1,6);let p=(e,t,n)=>[r+u*e+a*n,f+t,i+d*e+o*n],m=(t,n,r)=>{e.paint(n);for(let n=1;n+1<t.length;n++)e.tri(p(t[0][0],t[0][1],r),p(t[n][0],t[n][1],r),p(t[n+1][0],t[n+1][1],r),[a,0,o])},h=t=>{e.paint(_d);for(let n=1;n+1<t.length;n++)e.tri(p(t[0][0],t[0][1],-.008),p(t[n+1][0],t[n+1][1],-.008),p(t[n][0],t[n][1],-.008),[-a,0,-o])},g=(e,t,n,r,i,a)=>m([[e,t],[n,t],[n,r],[e,r]],i,a),_=(e,t,n,r,i,a,o)=>{let s=Math.hypot(n-e,r-t)||1,c=-(r-t)/s*i/2,l=(n-e)/s*i/2;m([[e+c,t+l],[e-c,t-l],[n-c,r-l],[n+c,r+l]],a,o)};if(n===`A-7`){let e=[[-.45,.26],[0,-.52],[.45,.26]];m(e,fd,0),m(e.map(([e,t])=>[e*.68,t*.68]),pd,.004),h(e);return}let v=[[-.3,-.3],[.3,-.3],[.3,.3],[-.3,.3]];m(v,hd,0),h(v),m([[-.24,-.2],[.24,-.2],[0,.24]],md,.004);for(let e of[-.12,-.04,.04,.12])g(e-.025,-.17,e+.025,-.13,gd,.008);let y=[];for(let e=0;e<6;e++)y.push([.01+Math.cos(e/6*Math.PI*2)*.026,.09+Math.sin(e/6*Math.PI*2)*.026]);m(y,gd,.008),_(.005,.055,-.01,-.04,.036,gd,.008),_(-.01,-.035,-.05,-.115,.026,gd,.008),_(-.01,-.035,.035,-.115,.026,gd,.008),_(0,.04,-.045,-.01,.02,gd,.008),_(0,.04,.045,0,.02,gd,.008)}var Q=wr,bd=null;function xd(e,t){an.some(n=>e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1)||Cd(e,t,120)}async function Sd(){bd=await(await fetch(`./route-250.json`)).json(),Md(await(await fetch(`./mlociny-area.json`)).json());let e=bd,t=e.out,n=t.path.length/2;Cd(t.path[2*n-2],t.path[2*n-1],160);for(let t of Object.values(e.walks??{})){let e=t.path.filter((e,t)=>t%2==0).concat(t.house.filter((e,t)=>t%2==0)),n=t.path.filter((e,t)=>t%2==1).concat(t.house.filter((e,t)=>t%2==1)),r=Math.min(...e),i=Math.max(...e),a=Math.min(...n),o=Math.max(...n);Cd((r+i)/2,(a+o)/2,Math.max(i-r,o-a)/2+60)}return Wu(e),e}function Cd(e,t,n){let r=bd;Jl(e-n,e+n,t-n,t+n);for(let[i,a]of Object.entries(r.tiles)){let[o,s]=i.split(`,`).map(Number);if((o+1)*r.tile<e-n||o*r.tile>e+n||(s+1)*r.tile<t-n||s*r.tile>t+n)continue;for(let[,e,,,,t]of a.buildings){let n=t.length/2,r=ql(t);for(let i=0;i<n;i++){let a=(i+1)%n;hn(t[2*i],t[2*i+1],t[2*a],t[2*a+1],Q+r.lo-.5,Q+r.hi+Math.max(e,2))}}for(let[e,t]of a.lines)if(!(e===`tram`||e===`rail`||e===`light_rail`||/stream|ditch|canal|drain|river/.test(e)))for(let e=0;e+3<t.length;e+=2){let n=ql(t.slice(e,e+4),!1);hn(t[e],t[e+1],t[e+2],t[e+3],Q+n.lo-.5,Q+n.hi+1.5)}for(let[e,t,n]of a.points){if(e===`signals`)continue;let r=Wl(t,n);sn.push({x:t,z:n,r:e===`tree`?.2:.1,y0:Q+r-.5,y1:Q+r+3})}let c=Kd(r,i);for(let[e,t,n,r]of c.fences){let i=ql([e,t,n,r],!1);hn(e,t,n,r,Q+i.lo-.5,Q+i.hi+1.6)}for(let[e,t]of c.thujas){let n=Wl(e,t);sn.push({x:e,z:t,r:.4,y0:Q+n-.5,y1:Q+n+2})}[...c.cars,...Vd(r,i)].forEach(([e,t,n,r],a)=>{let o=i+`:`+a;Wd.set(o,[...Wd.get(o)??[],...Hd(e,t,n,r)]),Ud.has(o)&&Gd(o)});for(let[e,t]of c.trees){let n=Wl(e,t);sn.push({x:e,z:t,r:.3,y0:Q+n-.5,y1:Q+n+3})}for(let[e,t,n]of c.bushes){let r=Wl(e,t);sn.push({x:e,z:t,r:n*.8,y0:Q+r-.5,y1:Q+r+1.5})}for(let e of c.lines)for(let[t,n]of e){let e=Wl(t,n);sn.push({x:t,z:n,r:.15,y0:Q+e-.5,y1:Q+e+3})}for(let e of a.stops){let t=Dd(r,a,e);for(let[e,n,r,i,a]of t.walls){let t=ql([e,n,r,i],!1);hn(e,n,r,i,Q+t.lo-.5,Q+t.hi+a)}for(let[e,n,r,i]of t.posts){let t=Wl(e,n);sn.push({x:e,z:n,r,y0:Q+t-.5,y1:Q+t+i})}}}}var wd=/^(trunk|primary|secondary|tertiary|unclassified|residential|living_street|busway|trunk_link|primary_link|secondary_link|tertiary_link)$/,Td=/^(primary|secondary|tertiary|unclassified|residential|living_street|busway|primary_link|secondary_link|tertiary_link)$/,Ed=new WeakMap;function Dd(e,t,n){let r=Ed.get(n);return r||(r=kd(e,t,n),Ed.set(n,r)),r}function Od(e,t){let n=bd,r=40,i=null;for(let a of Object.values(n.tiles))for(let n of a.stops){let o=Math.hypot(n[2]-e,n[3]-t);o<r&&(r=o,i=[a,n])}return i?{pole:[i[1][2],i[1][3]],...Dd(n,i[0],i[1])}:null}function kd(e,t,n){let[,,r,i,a,o,s]=n,c=e=>{for(let t=0;t+1<e.length;t+=2)if(Math.abs(e[t]-r)<25&&Math.abs(e[t+1]-i)<25)return!0;for(let t=0;t+3<e.length;t+=2)if(cu([e[t],e[t+1],e[t+2],e[t+3]],r,i)<25)return!0;return!1},l=1/0,u=1,d=0,f=1;for(let t of[e.out,e.back]){let e=t.path;for(let t=0;t+3<e.length;t+=2){let n=e[t],a=e[t+1],o=e[t+2]-n,s=e[t+3]-a,c=o*o+s*s;if(c<1e-6)continue;let p=Math.max(0,Math.min(1,((r-n)*o+(i-a)*s)/c)),m=Math.hypot(r-n-o*p,i-a-s*p);if(m<l){l=m;let e=Math.sqrt(c);u=o/e,d=s/e,f=o*(i-a)-s*(r-n)>=0?1:-1}}}let p=-d*f,m=u*f,h=(e,t)=>[r+u*e+p*t,i+d*e+m*t],g=t.roads.filter(e=>(wd.test(e[0])||e[0]===`service`)&&c(e[3])),_=t.lines.filter(e=>/^(fence|wall|hedge|retaining_wall|guard_rail)$/.test(e[0])&&c(e[1])).map(e=>e[1]),v=t.buildings.filter(e=>c(e[5].concat(e[5][0],e[5][1]))),y=(e,t)=>_.some(n=>{for(let a=0;a+3<n.length;a+=2){let o=n[a],s=n[a+1],c=n[a+2],l=n[a+3],u=(c-o)*(i-s)-(l-s)*(r-o),d=(c-o)*(t-s)-(l-s)*(e-o),f=(e-r)*(s-i)-(t-i)*(o-r),p=(e-r)*(l-i)-(t-i)*(c-r);if(u*d<0&&f*p<0)return!0}return!1}),b=t.roads.filter(e=>/^(footway|cycleway|path|pedestrian|bridleway)$/.test(e[0])&&c(e[3])),x=(e,t)=>!g.some(n=>cu(n[3],e,t)<n[1]/2+.35)&&!b.some(n=>cu(n[3],e,t)<n[1]/2+.2)&&!v.some(n=>lu(n[5],e,t))&&!y(e,t),S=(e,t,n,r)=>{for(let i=0;i<=4;i++)for(let a=0;a<=2;a++)if(!x(...h(e+(t-e)*i/4,n+(r-n)*a/2)))return!1;return!0},C={shelter:null,front:1.4,bench:null,benchO:1.45,bin:null,dir:[u,d],outward:[p,m],at:h,walls:[],posts:[]};if(a===`yes`){for(let e of[1.4,1,3.4,4.6])for(let t of[-3,3])C.shelter===null&&S(t-2.4,t+2.4,e-.1,e+1.6)&&(C.shelter=t,C.front=e);if(C.shelter!==null){let e=C.shelter,t=C.front,n=t+1.5,r=(e,t,n,r)=>{let[i,a]=h(e,t),[o,s]=h(n,r);C.walls.push([i,a,o,s,2.5])};r(e-2.2,n,e+2.2,n),r(e-2.2,t+.2,e-2.2,n),r(e+2.2,t+.2,e+2.2,n)}}if(C.shelter===null&&o===`yes`){for(let e of[1.45,3.4,4.4])for(let t of[-2.5,2.5])C.bench===null&&S(t-1,t+1,e-.35,e+.35)&&(C.bench=t,C.benchO=e);if(C.bench!==null){let[e,t]=h(C.bench,C.benchO);C.posts.push([e,t,.55,.6])}}if(s===`yes`)for(let e of[.7,1.1]){let[t,n]=h(-1,e);!C.bin&&x(t,n)&&(C.bin=[t,n],C.posts.push([t,n,.25,1]))}return C}function Ad(e,t,n){let r=[];for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++){let o=e.tiles[t+i+`,`+(n+a)];if(o)for(let e of o.roads)wd.test(e[0])&&r.push(e)}return r}var jd=null;function Md(e){jd=e}var Nd=()=>jd?.roads??[],Pd=()=>(jd?.areas??[]).map(([e,t])=>{let n=1/0,r=1/0,i=-1/0,a=-1/0;for(let e=0;e<t.length;e+=2)n=Math.min(n,t[e]),i=Math.max(i,t[e]),r=Math.min(r,t[e+1]),a=Math.max(a,t[e+1]);return[e,n,r,i,a,t]}),Fd=()=>jd?.buildings??[],Id=new Map;function Ld(e,t){let n=1/0,r=1/0,i=-1/0,a=-1/0;for(let e=0;e+1<t.length;e+=2)n=Math.min(n,t[e]),i=Math.max(i,t[e]),r=Math.min(r,t[e+1]),a=Math.max(a,t[e+1]);return{f:t,top:Q+ql(t).hi+Math.max(e,2),x0:n,x1:i,z0:r,z1:a}}function Rd(e,t){let n=[],r=bd,i=[`square`];if(r){let n=Math.floor(e/r.tile),a=Math.floor(t/r.tile);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)i.push(n+e+`,`+(a+t))}for(let a of i){let i=Id.get(a);i||(i=a===`square`?(jd?.buildings??[]).map(e=>Ld(e[1],e[3])):(r?.tiles[a]?.buildings??[]).map(e=>Ld(e[1],e[5])),(a!==`square`||jd)&&Id.set(a,i));for(let r of i)e>=r.x0&&e<=r.x1&&t>=r.z0&&t<=r.z1&&n.push(r)}return n}var zd=new Map,Bd=new Map;function Vd(e,t){let n=Bd.get(t);if(n)return n;let r=[],[i,a]=t.split(`,`).map(Number),o=e.tile,s=i*o,c=a*o,l=s+o,u=c+o,d=[],f=(e,t)=>{let n=1/0,r=-1/0,i=1/0,a=-1/0;for(let t=0;t+1<e.length;t+=2)n=Math.min(n,e[t]),r=Math.max(r,e[t]),i=Math.min(i,e[t+1]),a=Math.max(a,e[t+1]);let o=Math.abs(t);r+o>s-10&&n-o<l+10&&a+o>c-10&&i-o<u+10&&d.push([e,t,n-o,r+o,i-o,a+o])};for(let[t,n,o,p,m,h]of e.areas){if(t!==`parking`||p<s||n>l||m<c||o>u)continue;if(!d.length)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let r=e.tiles[i+t+`,`+(a+n)];if(r){for(let[,e,,t]of r.roads)f(t,e/2+.5);for(let e of r.buildings)f(e[5].concat(e[5].slice(0,2)),-1)}}let g=(e,t)=>lu(h,e,t)&&!d.some(([n,r,i,a,o,s])=>e>i&&e<a&&t>o&&t<s&&(r>0?cu(n,e,t)<r:cu(n,e,t)<-r||lu(n,e,t))),_=ef(h),v=0,y=1,b=0,x=0,S=0;for(let e=0;e<_.length;e++){let[t,n]=_[e],[r,i]=_[(e+1)%_.length],a=Math.hypot(r-t,i-n);a>v&&(v=a,y=(r-t)/a,b=(i-n)/a,x=t,S=n)}let C=-b,w=y,T=1/0,E=-1/0,D=0;for(let[e,t]of _){let n=(e-x)*y+(t-S)*b;T=Math.min(T,n),E=Math.max(E,n),D+=(e-x)*C+(t-S)*w}D<0&&(C=-C,w=-w);let O=0;for(let[e,t]of _)O=Math.max(O,(e-x)*C+(t-S)*w);let k=[[2.8,-1]];for(let e=11.3;e+5<O;e+=16)k.push([e+2.5,1],[e+7.5,-1]);let A=tf(nf(h.slice(0,6).join(`,`)));for(let[e,t]of k)for(let n=T+1.5;n<E-1.2;n+=2.5){let i=x+y*n+C*e,a=S+b*n+w*e,o=A()<.66,d=A(),f=A(),p=A()<.25?-1:1;if(!o||i<s||i>=l||a<c||a>=u)continue;let[m,h]=ed(d,f);if(m===`van`&&d>.97)continue;let _=Xu(m)/2+.1,v=.95;if(![[0,0],[v,_],[-.95,_],[v,-_],[-.95,-_]].every(([e,t])=>g(i+y*e+C*t,a+b*e+w*t)))continue;let T=t*p;r.push([i+y*(f-.5)*.3,a+b*(f-.5)*.3,Math.atan2(C*T,w*T)+(d-.5)*.05,Ju.indexOf(m),h])}}return Bd.set(t,r),r}function Hd(e,t,n,r){let i=Xu(Ju[r])/2,a=.9,o=Math.cos(n),s=Math.sin(n),c=Wl(e,t),l=(n,r)=>[e+n*o+r*s,t-n*s+r*o],u=[l(-.9,-i),l(a,-i),l(a,i),l(-.9,i)],d=[];for(let e=0;e<4;e++)d.push(hn(u[e][0],u[e][1],u[(e+1)%4][0],u[(e+1)%4][1],Q+c-.5,Q+c+1.4));return d}var Ud=new Set,Wd=new Map;function Gd(e){for(let t of Wd.get(e)??[])t.y1=t.y0-1}function Kd(e,t){let n=zd.get(t);if(!n){let r=qd(e,t,()=>!1),i;do i=r.next();while(!i.done);n=i.value,zd.set(t,n)}return n}function*qd(e,t,n){let[r,i]=t.split(`,`).map(Number),a=e.tiles[t],o=[],s=[],c=[],l=[],u=new Set,d=[],f=[],p=[],m=new Set,h=Ad(e,r,i).filter(e=>!/^(trunk|trunk_link|motorway)$/.test(e[0])),g=[],_=[],v=[];for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let a=e.tiles[r+t+`,`+(i+n)];if(a){for(let e of a.roads){let t=e[3],n=e[1]/2+3,r=1/0,i=-1/0,a=1/0,o=-1/0;for(let e=0;e+1<t.length;e+=2)r=Math.min(r,t[e]),i=Math.max(i,t[e]),a=Math.min(a,t[e+1]),o=Math.max(o,t[e+1]);g.push([e,r-n,i+n,a-n,o+n])}for(let e of a.stops)v.push([e[2],e[3]]);for(let e of a.buildings){let t=e[5],n=1/0,r=-1/0,i=1/0,a=-1/0;for(let e=0;e+1<t.length;e+=2)n=Math.min(n,t[e]),r=Math.max(r,t[e]),i=Math.min(i,t[e+1]),a=Math.max(a,t[e+1]);_.push([n,r,i,a,t])}}}let y=(e,t,n)=>_.some(([r,i,a,o,s])=>e>r-n&&e<i+n&&t>a-n&&t<o+n&&(lu(s,e,t)||cu(s.concat(s.slice(0,2)),e,t)<n)),b=(e,t,n,r)=>v.some(([n,r])=>Math.hypot(n-e,r-t)<6)||g.some(([i,a,o,s,c])=>e>a&&e<o&&t>s&&t<c&&i!==r&&i[0]!==`steps`&&cu(i[3],e,t)<i[1]/2+n),x=new Map,S=[];for(let e of a.buildings){n()&&(yield);let t=Qd(ef(e[5]));if(t.length<3||!gf(e,Math.abs(Zd(t))))continue;let r=t.reduce((e,t)=>e+t[0],0)/t.length,i=t.reduce((e,t)=>e+t[1],0)/t.length,a=nf(e[5].join(`,`));S.push({x:r,z:i,hb:a,poly:t});let o=40,s=null;for(let e of h){let n=e[3];for(let c=0;c+3<n.length;c+=2){let l=n[c],u=n[c+1],d=n[c+2]-l,f=n[c+3]-u,p=Math.hypot(d,f);if(p<3)continue;let m=d/p,h=f/p,g=(r-l)*m+(i-u)*h;if(g<0||g>p)continue;let _=-(r-l)*h+(i-u)*m,v=Math.abs(_);if(v>=o)continue;let y=_>=0?1:-1,b=-h*y,x=m*y,S=1/0,C=-1/0,w=1/0;for(let[e,n]of t){let t=(e-l)*m+(n-u)*h,r=(e-l)*b+(n-u)*x;S=Math.min(S,t),C=Math.max(C,t),w=Math.min(w,r)}let T=e[1]/2+2.2;o=v,s=w<T+.8?null:{road:e,seg:c,side:y,s0:Math.max(0,S-4),s1:Math.min(p,C+4),cs:(S+C)/2,umin:S,umax:C,hb:a,off:T,ax:l,az:u,dx:m,dz:h,hx:b,hz:x,vmin:w}}}if(!s||s.s1-s.s0<3)continue;let c=s.road[3][0]+`,`+s.road[3][1]+`,`+s.seg+`,`+s.side;x.set(c,[...x.get(c)??[],s])}for(let e of x.values()){n()&&(yield),e.sort((e,t)=>e.cs-t.cs);for(let t=0;t+1<e.length;t++){let n=e[t],r=e[t+1];if(n.s1>r.s0){let e=Math.max(n.umax,Math.min(r.umin,(n.cs+r.cs)/2));n.s1=e,r.s0=e}}for(let t of e){m.add(t.hb);let e=t.hb%10<3?1:t.hb%10<8?0:2,n=t.umax+.3,r=t.umax+3.3;r>t.s1-.3&&(n=t.umin-3.3,r=t.umin-.3);let i=n<t.s0+.3?[[t.s0,t.s1]]:[[t.s0,n],[r,t.s1]];for(let[n,r]of i){if(r-n<.8)continue;let i=null,a=e=>[t.ax+t.dx*e+t.hx*t.off,t.az+t.dz*e+t.hz*t.off],c=(n,r)=>{if(r-n<1)return;let[i,c]=a(n),[l,u]=a(r);if(o.push([i,c,l,u,e]),e===1){let e=Math.floor((r-n)/.8);for(let i=0;i<=e;i++){let a=n+(r-n)*i/Math.max(1,e),o=t.ax+t.dx*a+t.hx*(t.off+.6),c=t.az+t.dz*a+t.hz*(t.off+.6);!y(o,c,.5)&&!b(o,c,.5,t.road)&&s.push([o,c,2.3+(t.hb>>5)%10/10])}}},l=Math.max(1,Math.ceil((r-n)/.5));for(let e=0;e<=l;e++){let o=n+(r-n)*e/l,[s,u]=a(o),d=!y(s,u,.4)&&!b(s,u,.4,t.road);d&&i===null&&(i=o),d&&e!==l||i===null||(c(i,d?o:o-(r-n)/l),i=null)}}if(i.length===2){let e=(n+r)/2,i=t.road[1]/2,a=(n,r=0)=>[t.ax+t.dx*(e+r)+t.hx*n,t.az+t.dz*(e+r)+t.hz*n],o=i;for(let e=i;e<=t.vmin+7&&[-1.5,0,1.5].every(n=>{let[r,i]=a(e,n);return!y(r,i,.25)&&(e<t.off+.5||!b(r,i,.3,t.road))});e+=.5)o=e;if(o>=t.off+5){let[e,n]=a(i),[r,s]=a(o);if(d.push([e,n,r,s]),(t.hb>>4)%100<62){let e=tf(t.hb),[n,r]=ed(e(),e()),i=Xu(n),s=o-t.off-.8-i;if((n!==`van`||e()<.4)&&s>0){let[o,c]=a(t.off+.8+i/2+s*Math.min(1,e()*1.4),(e()-.5)*.3),l=e()<.45?-1:1;f.push([o,c,Math.atan2(t.hx*l,t.hz*l)+(e()-.5)*.06,Ju.indexOf(n),r])}}}}if(t.hb%3==0){let e=t.cs+(t.hb%2?-1:1)*((t.umax-t.umin)/2+2.5),n=t.off+3,r=t.ax+t.dx*e+t.hx*n,i=t.az+t.dz*e+t.hz*n;for(let e=9+(t.hb>>3)%5;e>=6;e-=1.5)if(!y(r,i,e*.2+.3)&&!b(r,i,2.5)){c.push([r,i,0,e]);break}}}}let C=_.filter(([e,t,n,r,i])=>{let a=Math.abs(Zd(ef(i)));return a>35&&a<450&&t-e<40&&r-n<40}).map(([e,t,n,r,i])=>({x0:e,x1:t,z0:n,z1:r,ring:i.concat(i.slice(0,2))})),w=(e,t,n)=>d.some(([r,i,a,o])=>cu([r,i,a,o],e,t)<n);for(let e of S){n()&&(yield);let t=e.poly.flat().concat(e.poly[0]),r=C.filter(t=>t.x1>e.x-50&&t.x0<e.x+50&&t.z1>e.z-50&&t.z0<e.z+50),i=(e,n)=>{let i=cu(t,e,n)-.3;return!r.some(t=>e>t.x0-i&&e<t.x1+i&&n>t.z0-i&&n<t.z1+i&&cu(t.ring,e,n)<i)},a=1/0,l=0,u=0,d=6;for(let t of h){let n=t[3];for(let r=0;r+3<n.length;r+=2){let i=n[r],o=n[r+1],s=n[r+2]-i,c=n[r+3]-o,f=s*s+c*c||1e-9,p=Math.max(0,Math.min(1,((e.x-i)*s+(e.z-o)*c)/f)),m=i+s*p-e.x,h=o+c*p-e.z,g=Math.hypot(m,h);g<a&&(a=g,l=m/(g||1),u=h/(g||1),d=t[1])}}let f=1,g=0,_=0;for(let t=0;t<e.poly.length;t++){let[n,r]=e.poly[t],[i,a]=e.poly[(t+1)%e.poly.length],o=Math.hypot(i-n,a-r);o>_&&(_=o,f=(i-n)/o,g=(a-r)/o)}let v=f,x=g,S=f*l+g*u;for(let[e,t]of[[-f,-g],[-g,f],[g,-f]]){let n=e*l+t*u;n>S&&(S=n,v=e,x=t)}let T=-x,E=v,D=1/0,O=-1/0,k=1/0,A=-1/0;for(let[t,n]of e.poly){let r=(t-e.x)*v+(n-e.z)*x,i=(t-e.x)*T+(n-e.z)*E;D=Math.min(D,r),O=Math.max(O,r),k=Math.min(k,i),A=Math.max(A,i)}let j=tf(e.hb^0x5bd1e995),M=D-9-j()*9,N=k-4-j()*4,P=A+4+j()*4,ee=O+4+j()*4;a<45&&S>.5&&(ee=Math.max(O+1,Math.min(ee,a*S-d/2-2.2)));let F=(t,n)=>[e.x+v*t+T*n,e.z+x*t+E*n],I=j(),te=I<.62?1:I<.85?2:-1,ne=j()<.28?j()<.5?1:3:-1,L=[[ee,P,M,P],[M,P,M,N],[M,N,ee,N]];!m.has(e.hb)&&ee>O+2.5&&L.push([ee,N,ee,P]),te>=0&&L.forEach(([t,n,r,a],c)=>{let l=Math.hypot(r-t,a-n),u=Math.max(1,Math.ceil(l/.5)),d=null,f=(i,u)=>{if(u-i<1.5/l)return;let[d,f]=F(t+(r-t)*i,n+(a-n)*i),[p,m]=F(t+(r-t)*u,n+(a-n)*u);if(o.push([d,f,p,m,te]),c===ne){let o=Math.floor((u-i)*l/.8),c=e.x-(d+p)/2,h=e.z-(f+m)/2,g=Math.hypot(c,h)||1;for(let l=0;l<=o;l++){let d=i+(u-i)*l/Math.max(1,o),[f,p]=F(t+(r-t)*d,n+(a-n)*d),m=f+c/g*.6,_=p+h/g*.6;!y(m,_,.6)&&!b(m,_,2.6)&&s.push([m,_,2.2+(e.hb>>6)%12/10])}}};for(let e=0;e<=u;e++){let o=e/u,[s,c]=F(t+(r-t)*o,n+(a-n)*o),l=!y(s,c,.5)&&!b(s,c,2.5)&&!w(s,c,1.8)&&i(s,c);l&&d===null&&(d=o),l&&e!==u||d===null||(f(d,l?o:o-1/u),d=null)}});let re=3+(e.hb>>3)%4,ie=[];for(let e=0;ie.length<re&&e<re*6;e++){let[e,n]=F(M+1.2+j()*(ee-M-2.4),N+1.2+j()*(P-N-2.4));if(lu(t,e,n)||cu(t,e,n)<2.4||y(e,n,1.3)||b(e,n,2.2)||w(e,n,2)||!i(e,n)||ie.some(([t,r])=>Math.hypot(t-e,r-n)<2.2))continue;ie.push([e,n]);let r=j();r<.42?p.push([e,n,.55+j()*.7]):r<.62?c.push([e,n,2,3.5+j()*2]):r<.72?c.push([e,n,1,7+j()*5]):r<.82?y(e,n,2.2)||c.push([e,n,0,5+j()*5]):s.push([e,n,1.8+j()*1.8])}}if(S.length>=8)for(let e of a.roads){if(!/^(residential|unclassified|living_street|tertiary)$/.test(e[0]))continue;let t=e[3],n=nf(t.slice(0,2).join(`,`))%2?1:-1,r=e[1]/2+.9,i=[],a=6,o=0;for(let s=0;s+3<t.length;s+=2){let c=t[s],u=t[s+1],d=t[s+2]-c,f=t[s+3]-u,p=Math.hypot(d,f);if(p<.05)continue;let m=d/p,h=f/p,g=-h*n,_=m*n;for(;a<=o+p;){let t=a-o;a+=36;let n=!1;for(let a of[0,3,-3]){let o=Math.max(0,Math.min(p,t+a)),s=c+m*o+g*r,d=u+h*o+_*r;if(y(s,d,.8)||b(s,d,.5,e))continue;let f=i[i.length-1];f&&Math.hypot(f[0]-s,f[1]-d)>45&&(l.push(i),i=[]),i.push([s,d,g,_]),n=!0;break}!n&&i.length&&(l.push(i),i=[])}o+=p}i.length&&l.push(i),u.add(e)}return{fences:o,thujas:s,trees:c,lines:l,poled:u,drives:d,cars:f,bushes:p}}function Jd(e,t,n,r){let i=[];for(let a=0;a<e.length;a++){let o=e[a],s=e[(a+1)%e.length],c=t*o[0]+n*o[1]-r,l=t*s[0]+n*s[1]-r;if(c>=0&&i.push(o),c>=0!=l>=0){let e=c/(c-l);i.push([o[0]+(s[0]-o[0])*e,o[1]+(s[1]-o[1])*e])}}return i}function Yd(e,t,n,r,i,a,o){let s=Math.hypot(r-t,i-n);if(s<.1)return;let c=-(i-n)/s,l=(r-t)/s,u=.015,d=e=>[t+(r-t)*e,a-o*4*e*(1-e),n+(i-n)*e];for(let t=0;t<6;t++){let n=d(t/6),r=d((t+1)/6);for(let t of[1,-1])e.quad([n[0],n[1]-u,n[2]],[r[0],r[1]-u,r[2]],[r[0],r[1]+u,r[2]],[n[0],n[1]+u,n[2]],[c*t,0,l*t]);e.quad([n[0]-c*u,n[1],n[2]-l*u],[r[0]-c*u,r[1],r[2]-l*u],[r[0]+c*u,r[1],r[2]+l*u],[n[0]+c*u,n[1],n[2]+l*u],[0,-1,0])}}function Xd(e,t,n,r,i){let a=(e,t,n,r)=>{let i=[];for(let a=0;a<e.length;a++){let o=e[a],s=e[(a+1)%e.length],c=r?o[t]>=n:o[t]<=n,l=r?s[t]>=n:s[t]<=n;if(c&&i.push(o),c!==l){let e=(n-o[t])/(s[t]-o[t]);i.push([o[0]+(s[0]-o[0])*e,o[1]+(s[1]-o[1])*e])}}return i},o=e;return o=a(o,0,t,!0),o.length<3||(o=a(o,0,n,!1),o.length<3)||(o=a(o,1,r,!0),o.length<3)?[]:a(o,1,i,!1)}function Zd(e){let t=0;for(let n=0;n<e.length;n++){let r=e[(n+1)%e.length];t+=e[n][0]*r[1]-r[0]*e[n][1]}return t/2}function Qd(e){let t=[];for(let n of e){let e=t[t.length-1];(!e||Math.hypot(n[0]-e[0],n[1]-e[1])>.02)&&t.push(n)}for(;t.length>2&&Math.hypot(t[0][0]-t[t.length-1][0],t[0][1]-t[t.length-1][1])<=.02;)t.pop();return t}function $d(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++)e[i][1]>n!=e[a][1]>n&&t<(e[a][0]-e[i][0])*(n-e[i][1])/(e[a][1]-e[i][1])+e[i][0]&&(r=!r);return r}var ef=e=>{let t=[];for(let n=0;n+1<e.length;n+=2)t.push([e[n],e[n+1]]);return t};function tf(e){let t=e%0x7ffffffe+1;return()=>(t=t*16807%0x7fffffff)/0x7fffffff}function nf(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function rf(e){let t={area:1/0,ux:1,uz:0,u0:0,u1:0,v0:0,v1:0};for(let n=0;n<e.length;n++){let r=e[(n+1)%e.length],i=Math.hypot(r[0]-e[n][0],r[1]-e[n][1]);if(i<.5)continue;let a=(r[0]-e[n][0])/i,o=(r[1]-e[n][1])/i,s=1/0,c=-1/0,l=1/0,u=-1/0;for(let[t,n]of e){let e=t*a+n*o,r=-t*o+n*a;s=Math.min(s,e),c=Math.max(c,e),l=Math.min(l,r),u=Math.max(u,r)}let d=(c-s)*(u-l);d<t.area&&(t={area:d,ux:a,uz:o,u0:s,u1:c,v0:l,v1:u})}return t}function af(e,t){let n=new A,r=Object.keys(e);for(let t of r)n.add(new R(new y(1,1),e[t]));t(n);let i={};return r.forEach((e,t)=>i[e]=n.children[t].material),i}function of(){let e=Su(0xffffff,.9,0,Wn(5));e.vertexColors=!0;let t=Su(0xffffff,.45,.5);t.vertexColors=!0;let n=e=>(e.vertexColors=!0,e);return{ground:e,metal:t,paint:n(Su(0xffffff,.32,.18)),cloth:n(Su(0xffffff,.85)),smooth:n(Su(0xffffff,.8)),flats:n(Su(0xffffff,.85,0,Cu(`#d8d2c4`,`#3a4550`))),shops:n(Su(0xffffff,.7,0,Cu(`#b9bcbf`,`#2f3a44`,!0))),plain:n(Su(0xffffff,.85,0,Cu(`#e6e1d6`,`#4a545c`))),glass:(()=>{let e=new E({color:0xb4c6c8,roughness:.05,metalness:.2,transparent:!0,opacity:.22,depthWrite:!1});return e.userData.outdoor=!0,e})(),plaster:n(Su(0xffffff,.93,0,sf(128,128,(e,t)=>{e.fillStyle=`#ffffff`,e.fillRect(0,0,128,128);for(let n=0;n<1400;n++){let n=t()<.5?0:255;e.fillStyle=`rgba(${n},${n},${n},${(.025+.035*t()).toFixed(3)})`,e.fillRect(t()*128,t()*128,1+t()*2,1+t()*2)}}))),railing:cf(sf(32,64,e=>{e.fillStyle=`#ffffff`,e.fillRect(12,0,8,64),e.fillRect(0,3,32,5),e.fillRect(0,56,32,5)},!1)),mesh:cf(sf(32,64,e=>{e.fillStyle=`#ffffff`,e.fillRect(12,0,8,64),e.fillRect(0,28,32,8)}),.3)}}function sf(e,t,n,r=!0){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),tf(7));let a=new he(i);return a.wrapS=l,a.wrapT=r?l:ce,a.colorSpace=S,a.anisotropy=8,a}function cf(e,t=.5){let n=new E({color:0xffffff,roughness:.55,metalness:.3,map:e,alphaTest:t,vertexColors:!0});return n.userData.outdoor=!0,n}var lf={land:7829855,grass:6123333,wood:4872758,cemetery:5662270,farmland:8223314,water:4019553,bare:9076070,parking:6448487,pitch:5929032,paving:0xa3a097,road:5264214,foot:0x9d9991,cycle:8342083,track:8022610,line:0xe8e6df,ballast:4867647,rail:9343636,roof:5921886,tiles:8010542,slate:4869458,trunk:7035723,leaves:5929026,hedge:4612154,dark:2961716,pole:7304312,kerb:0xbcb9b1,galv:9278101,pineBark:9068096,pine:4018738,ditch:5200954,slat:0x9a7350,alu:0xb9bdc0},uf={farmland:.004,grass:.008,cemetery:.01,wood:.012,water:.014,bare:.016,parking:.018,pitch:.02,paving:.022},df=[0xffffff,0xf3ecd9,0xeef0ee,0xf6e7c8,0xe4e8ef,0xf2e2d6,0xe6d6b2,0xd9d3c6,0xf0e3b8,0xdde3d0],ff=[8139814,9062962,8010542,5583913,4935509,8601644,4014406,6175276],pf=[0xf3f3ef,0xf3f3ef,0xf3f3ef,3882820,8016434],mf=[2908042,0xb5352d,3111498,0xd99a1e,3817285,0xeeeeea,8072542],hf=/^(house|detached|semidetached_house|terrace|bungalow|farm|cabin)$/,gf=(e,t)=>hf.test(e[2])||(e[2]===`yes`||e[2]===`residential`)&&(e[3]?e[3]<=2:e[1]<=7)&&t<320,_f=new M(1,0),vf=class{data;mats;light;group=new A;tiles=new Map;parkedCars=new Map;taken=Ud;nearestParked(e,t,n){let r=Math.floor(e/this.data.tile)+`,`+Math.floor(t/this.data.tile),i=null,a=n;for(let[n,o]of this.parkedCars)if(n===r||this.near(n,e,t))for(let n of o){if(this.taken.has(n.key+`:`+n.id)||!n.mesh)continue;let r=Math.hypot(n.x-e,n.z-t);r<a&&(a=r,i=n)}return i}near(e,t,n){let[r,i]=e.split(`,`).map(Number),a=this.data.tile;return t>r*a-5&&t<(r+1)*a+5&&n>i*a-5&&n<(i+1)*a+5}take(e){if(this.taken.add(e.key+`:`+e.id),Gd(e.key+`:`+e.id),!e.mesh)return;let t=e.mesh.geometry.attributes.position,n=t.getX(e.from),r=t.getY(e.from),i=t.getZ(e.from);for(let a=e.from;a<e.to;a++)t.setXYZ(a,n,r,i);t.needsUpdate=!0}plates=new Map;constructor(e,t,n){this.data=e,this.mats=t,this.light=n,this.group.name=`route`;for(let e of Object.values(t)){let t=new bu(e,!0);t.quad([0,-90,0],[.01,-90,0],[.01,-90,.01],[0,-90,.01],[0,1,0]),this.group.add(t.mesh())}}job=null;until=0;building=null;update(e,t,n=800,r=4){let i=this.data.tile,a=null,o=1/0,s=1/0;for(let r of Object.keys(this.data.tiles)){let[c,l]=r.split(`,`).map(Number),u=(c+.5)*i,d=(l+.5)*i,f=Math.hypot(u-e,d-t),p=this.tiles.get(r);p&&f>n+300?this.drop(r,p):this.job?.key===r?s=f:!p&&f<n+i*.71&&f<o&&(a=r,o=f)}if(this.job&&s>n+i&&this.abandon(),!this.job){if(!a)return!1;this.job={key:a,steps:this.build(a)},s=o}let c=performance.now();this.until=c+(s<300?Math.max(r,14):r);let l;do l=this.job.steps.next();while(!l.done&&performance.now()<this.until);return l.done?(this.tiles.set(this.job.key,l.value),this.job=null,this.building=null,!0):!1}abandon(){this.building&&this.drop(``,this.building),this.job=null,this.building=null}drop(e,t){this.group.remove(t),t.traverse(e=>{e instanceof R&&e.geometry.dispose()}),this.tiles.delete(e),this.parkedCars.delete(e)}clear(){this.abandon();for(let[e,t]of[...this.tiles])this.drop(e,t)}*build(e){let t=this.data,n=t.tile,r=this.mats,[i,a]=e.split(`,`).map(Number),o=i*n,c=a*n,l=o+n,u=c+n,d=t.tiles[e],f=tf(nf(e)),p=()=>performance.now()>this.until,m=e=>{let n=new bu(e,!0);return n.ox=o,n.oz=c,n.holes=[[-t.square,t.square,-t.square,t.square]],n.drape=!0,n},h=m(r.ground),g=m(r.metal),_=m(r.smooth),v={flats:m(r.flats),shops:m(r.shops),plain:m(r.plain)},y=m(r.plaster),b=m(r.railing),x=m(r.mesh),S=m(r.paint),C=(e,t,n)=>{let r=nf(e.toFixed(2)+t.toFixed(2)),i=.82+r%30/100;h.paint([5204794,5995072,4612154,6979397][r%4]).color=h.color.map(e=>e*i),h.blob(e,Q+n*.7,t,n,n*.8,r%97,_f),r%3&&h.blob(e+n*.5,Q+n*.55,t-n*.3,n*.7,n*.6,r%89,_f)},w=[],T=(t,n,r,i,a,o=.025)=>{let s=w.length;if(this.taken.has(e+`:`+s)){w.push({key:e,id:s,kind:i,colour:a,x:t,z:n,yaw:r,mesh:null,from:0,to:0});return}let c=Ju[i],l=Xu(c)/2-.6,u=Math.cos(r),d=Math.sin(r),f=(Wl(t+d*l,n+u*l)-Wl(t-d*l,n-u*l))/(2*l),p=(Wl(t+u*.75,n-d*.75)-Wl(t-u*.75,n+d*.75))/1.5,m=S.pos.length/3;ud(S,c,a,t,n,r,Q+Wl(t,n)+o,f,p),w.push({key:e,id:s,kind:i,colour:a,x:t,z:n,yaw:r,mesh:null,from:m,to:S.pos.length/3})},E=new A;E.name=`tile `+e,this.building=E,this.group.add(E),h.paint(lf.land).flat([[o,c],[l,c],[l,u],[o,u]],Q);let D=[],O=[];for(let[e,n,r,i,a,d]of t.areas){if(p()&&(yield),i<o-20||n>l+20||a<c-20||r>u+20||(/^(wood|farmland|bare|parking|cemetery)$/.test(e)&&O.push([n,r,i,a,d]),i<o||n>l||a<c||r>u))continue;let t=Xd(ef(d),o,l,c,u);if(t.length<3)continue;let m=t.map(([e,t])=>new Ee(e,t)),g=s.triangulateShape(m,[]);if(h.paint(lf[e]??lf.grass),e===`grass`){let e=.9+nf(d.slice(0,4).join(`,`))%21/100;h.color=h.color.map(t=>t*e)}let _=Q+(uf[e]??.008);for(let[e,n,r]of g){p()&&(yield);let i=[t[e],t[n],t[r]];h.tri([i[0][0],_,i[0][1]],[i[1][0],_,i[1][1]],[i[2][0],_,i[2][1]],[0,1,0],[i[0][0]/4,i[0][1]/4],[i[1][0]/4,i[1][1]/4],[i[2][0]/4,i[2][1]/4])}let v=e===`wood`?1/70:e===`cemetery`?1/220:0;if(v){let n=Math.min(900,Math.round(Math.abs(Zd(t))*v)),r=1/0,i=-1/0,a=1/0,o=-1/0;for(let[e,n]of t)r=Math.min(r,e),i=Math.max(i,e),a=Math.min(a,n),o=Math.max(o,n);for(let s=0,c=0;s<n&&c<n*4;c++){p()&&(yield);let n=r+f()*(i-r),c=a+f()*(o-a);$d(t,n,c)&&(D.push([n,c,e===`wood`?0:1]),s++)}}}yield;let k=new Map,j=[];d.roads.forEach(([e,,,t],n)=>{if(!/^(footway|path|pedestrian|bridleway|steps|cycleway)$/.test(e))for(let e=0;e+1<t.length;e+=2){let r=t[e],i=t[e+1];if(Math.min(Math.abs(r-o),Math.abs(r-l),Math.abs(i-c),Math.abs(i-u))<.5)continue;let a=r.toFixed(1)+`,`+i.toFixed(1),s=k.get(a);s===void 0?k.set(a,n):s!==n&&s>=0&&(j.push([r,i]),k.set(a,-1))}});for(let[e,t,,n]of d.roads){p()&&(yield);let r=e===`footway`||e===`path`||e===`pedestrian`||e===`bridleway`||e===`steps`,i=Q+(r?.025:e===`cycleway`?.026:e===`track`?.027:.03);h.paint(r?lf.foot:e===`cycleway`?lf.cycle:e===`track`?lf.track:lf.road).ribbon(n,t,i)}yield;let M=[],N=(e,t)=>{let[n,r,,i,a=0,o=``,,,s=``,c=``]=e,l=a||(o!==`yes`&&o!==`1`&&o!==`-1`&&r>=5.5&&/^(primary|secondary|tertiary)/.test(n)?2:0),u=Td.test(n);M.push(su(i,r,wd.test(n)?l:0,o,``,u&&s!==`no`,u&&c!==`no`,t&&wd.test(n)))};for(let e of d.roads)(wd.test(e[0])||e[0]===`service`)&&N(e,!0);for(let e of[-1,0,1])for(let n of[-1,0,1]){let r=e||n?t.tiles[i+e+`,`+(a+n)]:void 0;if(r)for(let e of r.roads){if(!wd.test(e[0])&&e[0]!==`service`)continue;let t=e[3],n=!1;for(let e=0;e+1<t.length&&!n;e+=2)n=t[e]>o-15&&t[e]<l+15&&t[e+1]>c-15&&t[e+1]<u+15;n&&N(e,!1)}}let P=d.crossings??[];yield*fu(M,P,[],{kerb:h,paint:h,galv:g,dark:g,boxes:g,tint:{kerb:lf.kerb,paint:lf.line,galv:lf.galv,dark:lf.dark},noKerb:(e,t)=>O.some(([n,r,i,a,o])=>e>n&&e<i&&t>r&&t<a&&lu(o,e,t)),junctions:j,markY:Q+.034},p),yield;for(let[e,t,n,r,i,a]of P)if(e===`zebra`)for(let e of[1,-1]){let o=r*e,s=i*e,c=-s,l=o;yd(_,g,`D-6`,t-o*1.6+c*(a/2+.8),n-s*1.6+l*(a/2+.8),-o,-s,Q)}let ee=Ad(t,i,a).filter(e=>/^(primary|secondary|tertiary)(_link)?$/.test(e[0]));for(let e of d.roads){if(p()&&(yield),!/^(residential|living_street)$/.test(e[0]))continue;let n=e[3],r=n.length/2;if(!(r<2))for(let i of[0,1]){if(i===0&&e[5]===`yes`||i===1&&e[5]===`-1`)continue;let a=i?n[2*r-2]:n[0],o=i?n[2*r-1]:n[1],s=i?n[2*r-4]:n[2],c=i?n[2*r-3]:n[3];if(Math.abs(a/t.tile-Math.round(a/t.tile))*t.tile<.05||Math.abs(o/t.tile-Math.round(o/t.tile))*t.tile<.05)continue;let l=ee.find(e=>cu(e[3],a,o)<1.5);if(!l)continue;let u=a-s,d=o-c,f=Math.hypot(u,d);if(f<2)continue;u/=f,d/=f;let p=Math.min(f,l[1]/2+3.5),m=-d,h=u;yd(_,g,`A-7`,a-u*p+m*(e[1]/2+.7),o-d*p+h*(e[1]/2+.7),-u,-d,Q)}}for(let[e,t]of d.lines)if(p()&&(yield),e===`tram`||e===`rail`||e===`light_rail`){h.paint(lf.ballast).ribbon(t,e===`rail`?3.2:2.7,Q+.029),g.paint(lf.rail);for(let e of[-1,1])g.ribbon(t,.075,Q+.06,e*.7175,!1)}else if(e===`ditch`||e===`drain`)h.paint(lf.ditch).ribbon(t,1.4,Q+.015);else if(/stream|canal|river/.test(e))h.paint(lf.water).ribbon(t,e===`river`||e===`canal`?6:1.6,Q+.015);else if(e===`guard_rail`){g.paint(lf.galv);for(let e=0;e+3<t.length;e+=2){let n=t[e],r=t[e+1],i=t[e+2],a=t[e+3],o=Math.hypot(i-n,a-r);if(o<.05)continue;let s=Math.atan2(-(a-r),i-n),c=Math.max(1,Math.round(o/2));for(let e=0;e<c;e++){let t=e/c,l=(e+1)/c;g.box(n+(i-n)*(t+l)/2,Q+.605,r+(a-r)*(t+l)/2,o/c+.01,.31,.06,s),g.box(n+(i-n)*t,Q+.35,r+(a-r)*t,.1,.7,.1,s)}}}else if(e===`hedge`){h.paint(lf.hedge);for(let e=0;e+3<t.length;e+=2){let n=t[e],r=t[e+1],i=t[e+2],a=t[e+3],o=Math.hypot(i-n,a-r);o<.1||h.box((n+i)/2,Q+.65,(r+a)/2,o,1.3,.8,Math.atan2(a-r,i-n)*-1)}}else{let n=e===`wall`||e===`retaining_wall`?1.4:e===`guard_rail`?.75:1.5;g.paint(lf.dark);for(let e=0;e+3<t.length;e+=2){let r=t[e],i=t[e+1],a=t[e+2],o=t[e+3],s=Math.hypot(a-r,o-i);for(let e=0;e<=Math.floor(s/2.5);e++){let t=Math.min(1,e*2.5/s);g.pole(r+(a-r)*t,i+(o-i)*t,.03,Q,Q+n,4)}for(let e of[Q+.15,Q+n-.05])g.ribbon([r,i,a,o],.04,e,0,!1)}}yield;let F=d.buildings.map(e=>Qd(ef(e[5]))),I=F.map(e=>{let t=1/0,n=-1/0,r=1/0,i=-1/0;for(let[a,o]of e)t=Math.min(t,a),n=Math.max(n,a),r=Math.min(r,o),i=Math.max(i,o);return[t,n,r,i,Math.abs(Zd(e)),e.reduce((e,t)=>e+t[0],0)/e.length,e.reduce((e,t)=>e+t[1],0)/e.length]}),te=new Set;for(let e=0;e<F.length;e++){let[,,,,t,n,r]=I[e];for(let i=0;i<F.length;i++){let[a,o,s,c,l]=I[i];if(!(e===i||l<=t||n<a||n>o||r<s||r>c||!$d(F[i],n,r))){te.add(d.buildings[e][2]===`part`?i:e);break}}}let ne=F.map((e,t)=>t),L=e=>ne[e]===e?e:ne[e]=L(ne[e]),re=(e,t)=>e.some(([e,n])=>{for(let r=0;r<t.length;r++){let[i,a]=t[r],[o,s]=t[(r+1)%t.length],c=o-i,l=s-a,u=c*c+l*l||1e-9,d=Math.max(0,Math.min(1,((e-i)*c+(n-a)*l)/u));if(Math.hypot(e-i-c*d,n-a-l*d)<.3)return!0}return!1});for(let e=0;e<F.length;e++)if(!te.has(e))for(let t=e+1;t<F.length;t++){if(te.has(t))continue;let n=I[e],r=I[t];n[0]>r[1]+.3||r[0]>n[1]+.3||n[2]>r[3]+.3||r[2]>n[3]+.3||(re(F[e],F[t])||re(F[t],F[e]))&&(ne[L(e)]=L(t))}let ie=new Map;F.forEach((e,t)=>{te.has(t)||ie.set(L(t),(ie.get(L(t))??0)+1)});let ae=e=>ie.get(L(e))??1,oe=(e,t,n,r,i,a,o,s,c,l,u=0)=>{let d=(o,s,c)=>[e+n*o+i*c,Q+s,t+r*o+a*c],f=[i,0,a],p=.07;_.paint(l).quad(d(-o/2-p,s-(u?0:p),.025),d(o/2+p,s-(u?0:p),.025),d(o/2+p,s+c+p,.025),d(-o/2-p,s+c+p,.025),f),_.paint(u||2831934).quad(d(-o/2,s,.035),d(o/2,s,.035),d(o/2,s+c,.035),d(-o/2,s+c,.035),f);let m=Math.atan2(-r,n);u||(o>1.05&&_.paint(l).quad(d(-.03,s,.04),d(.03,s,.04),d(.03,s+c,.04),d(-.03,s+c,.04),f),_.paint(0xb5b2aa).box(e+i*.07,Q+s-.06,t+a*.07,o+.18,.05,.14,m))},se=Ad(t,i,a),ce=(e,t)=>{let n=1/0,r=0,i=0;for(let a of se){let o=a[3];for(let a=0;a+3<o.length;a+=2){let s=o[a],c=o[a+1],l=o[a+2]-s,u=o[a+3]-c,d=l*l+u*u||1e-9,f=Math.max(0,Math.min(1,((e-s)*l+(t-c)*u)/d)),p=s+l*f-e,m=c+u*f-t,h=Math.hypot(p,m);h<n&&(n=h,r=p/(h||1),i=m/(h||1))}}return[r,i,n]},le=e=>{let t=0;for(let n=0;n<e.length;n++){let r=(n+1)%e.length;t+=e[n][0]*e[r][1]-e[r][0]*e[n][1]}let n=t<0?-1:1;return e.map((t,r)=>{let i=e[(r+1)%e.length],a=Math.hypot(i[0]-t[0],i[1]-t[1])||1e-9,o=(i[0]-t[0])/a,s=(i[1]-t[1])/a;return{x:t[0],z:t[1],dx:o,dz:s,nx:n*s,nz:-n*o,len:a}})},ue=(e,t,n,r,i,a=!0,o=0)=>{let s=pf[r%pf.length],c=Array.from({length:a?Math.max(1,n-1):n},(e,t)=>.9+3*t).filter((e,n)=>n>=o&&e+1.45<t),l=e.reduce((e,t)=>e+t[0],0)/e.length,u=e.reduce((e,t)=>e+t[1],0)/e.length,[d,f]=ce(l,u),p=le(e),m=-1,h=.3;o||p.forEach((e,t)=>{let n=e.nx*d+e.nz*f;e.len>=2.6&&n>h&&(h=n,m=t)}),p.forEach((e,t)=>{if(e.len<1.6)return;let n=Math.max(1,Math.floor((e.len-.6)/2.7)),a=e.len<2.4?.7:1.2;for(let r of c)for(let i=0;i<n;i++){let o=.6+(e.len-1.2)*(i+.5)/n;t===m&&r<1&&Math.abs(o-e.len/2)<1.25||oe(e.x+e.dx*o,e.z+e.dz*o,e.dx,e.dz,e.nx,e.nz,a,r,1.35,s)}if(t===m){let t=e.len/2,n=e.x+e.dx*t,a=e.z+e.dz*t,o=Math.atan2(-e.dz,e.dx);oe(n,a,e.dx,e.dz,e.nx,e.nz,1,.3,2.1,s,[5914672,3882820,8016434][r%3]),_.paint(0x9a978f).box(n+e.nx*.35,Q+(.3-i-.12)/2,a+e.nz*.35,1.5,.3+i+.12,.7,o),_.paint(7170661).box(n+e.nx*.45,Q+2.62,a+e.nz*.45,1.6,.08,.9,o)}})},R=(e,t,n,r,i,a)=>{let o=[e.nx,0,e.nz],s=(t,n,r)=>[e.x+e.dx*t+e.nx*r,Q+n,e.z+e.dz*t+e.nz*r],c=(e,t,n,r)=>_.quad(s(e,n,.045),s(t,n,.045),s(t,r,.045),s(e,r,.045),o);_.paint(3227722).quad(s(t,r,.03),s(n,r,.03),s(n,i,.03),s(t,i,.03),o),_.paint(0x9aa0a4),c(t-.05,n+.05,r-.1,r),c(t-.05,n+.05,i,i+.06);let l=Math.max(1,Math.round((n-t)/a));for(let e=0;e<=l;e++){let a=t+(n-t)*e/l;c(a-.04,a+.04,r,i)}let u=Math.min(2.3,i-.15);i-u>.4&&c(t,n,u,u+.05);let d=t+(n-t)*(Math.floor(l/2)+.5)/l;_.paint(3949127),c(d-.55,d-.48,r,u),c(d+.48,d+.55,r,u),c(d-.55,d+.55,u-.07,u)},de=(e,t)=>{let n=e.reduce((e,t)=>e+t[0],0)/e.length,r=e.reduce((e,t)=>e+t[1],0)/e.length,[i,a]=ce(n,r);return le(e).filter(e=>e.len>=t).map(e=>({e,sc:e.nx*i+e.nz*a})).sort((e,t)=>t.sc-e.sc)},fe=(e,t,n)=>{let r=Math.min(3.8,t-.15),i=Math.min(.7,r-2.5),a=i>.2?r-i-.12:Math.min(2.4,t-.3);if(a<1.9)return;let o=de(e,3);for(let{e}of o.filter((e,t)=>e.sc>.45||t===0&&e.sc>.1).slice(0,2)){let t=.35,o=e.len-.35;R(e,t,o,.3,a,2.2);let s=(t+o)/2,c=Math.atan2(-e.dz,e.dx);i>.2&&_.paint(mf[(n>>3)%mf.length]).box(e.x+e.dx*s+e.nx*.07,Q+r-i/2,e.z+e.dz*s+e.nz*.07,o-t+.3,i,.14,c)}},pe=(e,t,n)=>{let r=de(e,10)[0];if(!r||r.sc<.1)return;let i=r.e,a=Math.min(9,i.len*.3),o=i.len/2,s=Math.atan2(-i.dz,i.dx),c=Math.max(0,Math.min(.9,t-2.75)),l=Math.min(3.6,t-.25-c-.1);l>=1.9&&R(i,o-a/2,o+a/2,.3,l,1.5),c>.2&&_.paint(mf[(n>>3)%mf.length]).box(i.x+i.dx*o+i.nx*.06,Q+t-.25-c/2,i.z+i.dz*o+i.nz*.06,i.len-.2,c,.12,s)},me=(e,t)=>{let n=e.reduce((e,t)=>e+t[0],0)/e.length,r=e.reduce((e,t)=>e+t[1],0)/e.length,[i,a]=ce(n,r),o=null,s=.2;for(let t of le(e)){let e=t.nx*i+t.nz*a;t.len>=2.9&&e>s&&(s=e,o=t)}if(!o)return;let c=o.len/2;oe(o.x+o.dx*c,o.z+o.dz*c,o.dx,o.dz,o.nx,o.nz,2.4,.3,1.9,9277586,[0xcfd0cc,7031347,9278101][t%3])},he=F.map(e=>ql(e.flat())),ge=new Map;F.forEach((e,t)=>{if(te.has(t))return;let n=ge.get(L(t))??[0,0];n[0]+=he[t].mid,n[1]++,ge.set(L(t),n)});let _e=e=>{let[t,n]=ge.get(L(e));return t/n};for(let e=0;e<d.buildings.length;e++){if(p()&&(yield),te.has(e))continue;let[t,n,r,i,a]=d.buildings[e],o=F[e],c=o.flat();if(o.length<3)continue;let l=Math.abs(Zd(o)),u=df[nf(c.join(`,`))%df.length],f=gf(d.buildings[e],l),m=/^(garage|garages|shed|service|outbuilding|carport|kiosk|hut|greenhouse|roof|part)$/.test(r),b=f&&a!==`flat`||/^(gabled|hipped|pyramidal|half-hipped|gambrel|mansard)$/.test(a),x=/^(retail|commercial|supermarket|office|kindergarten|school|public|civic|church|hospital)$/.test(r),S=!f&&!m&&!x&&!/^(industrial|warehouse|silo|storage_tank)$/.test(r)&&(i||Math.max(1,Math.round(n/3)))<=4,C=/^(retail|commercial|supermarket)$/.test(r)&&(l>=1200||r===`supermarket`),w=/^(retail|commercial)$/.test(r)&&!C&&(i||Math.max(1,Math.round(n/3)))<=3,T=f||m||S||w||C?y:r===`industrial`||r===`warehouse`?v.plain:/^(retail|commercial|supermarket|office|kindergarten|school|public|civic|church|hospital)$/.test(r)?v.shops:i>=3||n>=9?v.flats:v.plain;if(t>1.5){g.paint(lf.pole);for(let[e,n]of o)g.pole(e,n,.12,Q,Q+t,6);h.paint(lf.roof).walls(c,Q+t,Q+t+.4),h.polygon(c,Q+t+.4,4),h.polygon(c,Q+t,4,!0);continue}let E={lo:he[e].lo,mid:_e(e)};T.lift=_.lift=h.lift=E.mid;let D=nf(c.join(`,`)),O=i||Math.max(1,Math.round(n/3)),k=b?f?O<=1?3:(O-2)*3+3.4:Math.max(2.6,i?i*3:Math.min(n,6)-2.2):Math.max(2.2,n);if(f||m||S||w||C?(T.paint(m?[0xd8d4cc,0xc9c4ba,0xe2ddd2][D%3]:C?[0xd5d7d6,0xc4c8ca,0xe3e0d8,0x9fa6aa][D%4]:w?[0xeeeae2,0xe6e1d5,0xd9d6cf,0xf0e7d0,0xcfd3d4][D%5]:u).walls(c,Q+.3,Q+k),T.paint(9407364).walls(c,Q-(E.mid-E.lo)-.12,Q+.3),w?(fe(o,k,D),O>1&&ue(o,k,O,D,E.mid-E.lo,!1,1)):C?pe(o,k,D):f||S?ue(o,k,O,D,E.mid-E.lo,f):/^garages?$/.test(r)&&me(o,D)):(T.paint(u).walls(c,Q,Q+k),E.mid-E.lo>.005&&T.walls(c,Q-(E.mid-E.lo)-.12,Q,3,!1,[.1,.02])),!b){h.paint(lf.roof).polygon(c,Q+k,4),T.lift=_.lift=h.lift=null;continue}let A=rf(o),j=A.u1-A.u0>=A.v1-A.v0,M=(j?A.v1-A.v0:A.u1-A.u0)/2,N=j?A.u0:A.v0,P=j?A.u1:A.v1,ee=l/Math.max(1e-6,(A.u1-A.u0)*(A.v1-A.v0)),I=f&&ae(e)===1&&ee>.85&&P-N<6*M&&D%100<50,ne=f?I?Math.min(4.6,.72*M):Math.min(5.5,.84*M):Math.min(3.2,.9*M),L=j?(A.v0+A.v1)/2:(A.u0+A.u1)/2,re=([e,t])=>{let n=e*A.ux+t*A.uz,r=-e*A.uz+t*A.ux;return j?[r,n]:[n,r]},ie=(e,t,n)=>{let r=j?t:e,i=j?e:t;return[r*A.ux-i*A.uz,n,r*A.uz+i*A.ux]},se=Q+k,ce=(e,t=(N+P)/2)=>se+ne*Math.max(0,Math.min(1-Math.abs(e-L)/M,I?(t-N)/M:1,I?(P-t)/M:1)),le=[[1,0,L]];I&&le.push([1,1,M+N+L],[-1,1,M+N-L],[1,-1,M-P+L],[-1,-1,M-P-L],[0,1,(N+P)/2]);let R=o.map(re),de=j?-A.uz:A.ux,ge=j?A.ux:A.uz,ve=Math.hypot(ne,M),ye=o.reduce((e,t)=>e+t[0],0)/o.length,be=o.reduce((e,t)=>e+t[1],0)/o.length,xe=ff[nf(Math.floor(ye/24)+`,`+Math.floor(be/24))%ff.length];_.paint(xe);let Se=j?A.ux:-A.uz,Ce=j?A.uz:A.ux,we=[];for(let e of[-1,1]){let t=[e*de*ne/ve,M/ve,e*ge*ne/ve];if(!I){we.push([_u(R,0,L,e>0),t]);continue}let n=Jd(R,e,0,e*L);n=Jd(n,e,1,M+N+e*L),n=Jd(n,e,-1,M-P+e*L),we.push([n,t])}I&&(we.push([Jd(Jd(R,-1,-1,-(M+N+L)),1,-1,-(M+N-L)),[-Se*ne/ve,M/ve,-Ce*ne/ve]]),we.push([Jd(Jd(R,-1,1,P-M-L),1,1,P-M+L),[Se*ne/ve,M/ve,Ce*ne/ve]]));for(let[e,t]of we){let n=e.filter((t,n)=>Math.hypot(t[0]-e[(n+1)%e.length][0],t[1]-e[(n+1)%e.length][1])>1e-4);if(!(n.length<3||Math.abs(Zd(n))<.01))for(let[e,r,i]of s.triangulateShape(n.map(([e,t])=>new Ee(e,t)),[])){let a=[n[e],n[r],n[i]].map(([e,t])=>ie(e,t,ce(e,t)));_.tri(a[0],a[1],a[2],t)}}let Te=Math.atan2(-Ce,Se);if(f){let e=I?N+M:N,t=I?P-M:P,n=L+(D%2?.18:-.18)*M,r=e+(t-e)*(.25+.5*((D>>4)%8)/7);if(D%4&&$d(R,n,r)){let e=ce(n,r)-.3,t=se+ne+.7,[i,,a]=ie(n,r,0);_.paint(D%3?9063227:0xcfc8bc).box(i,(e+t)/2,a,.5,t-e,.5,Te),_.paint(7170661).box(i,t+.04,a,.6,.08,.6,Te)}if(O>=2&&M>2.4)for(let e of[-1,1]){let t=(D>>(e>0?6:8))%3;for(let n=0;n<t;n++){let r=L+e*M*.45,i=N+(P-N)*(t===1?.5:.33+.34*n);if(!(!$d(R,r,i)||ce(r,i)-se<.8)&&!(I&&(Math.abs(r-L)+(i-N)<M+.7||Math.abs(r-L)+(P-i)<M+.7)))for(let[t,n,a]of[[.06,.04,3882820],[0,.06,2568506]]){let o=.45+t,s=.33+t,c=[[r-o,i-s],[r+o,i-s],[r+o,i+s],[r-o,i+s]].map(([e,t])=>ie(e,t,ce(e,t)+n));_.paint(a).quad(c[0],c[1],c[2],c[3],[e*de*ne/ve,M/ve,e*ge*ne/ve])}}}}T.paint(u);let De=[[.1,.5],[.1,.5],[.1,.5],[.1,.5]],Oe=0;for(let e=0;e<o.length;e++){let t=(e+1)%o.length;Oe+=o[e][0]*o[t][1]-o[t][0]*o[e][1]}for(let e=0;e<R.length;e++){let t=R[e],n=R[(e+1)%R.length],[r,,i]=ie(t[0],t[1],0),[a,,o]=ie(n[0],n[1],0),s=Math.hypot(a-r,o-i);if(s<.001)continue;let c=Oe<0?-1:1,l=c*(o-i)/s,u=-c*(a-r)/s,d=[0,1];for(let[e,r,i]of le){let a=e*t[0]+r*t[1]-i,o=e*n[0]+r*n[1]-i;a*o<0&&d.push(a/(a-o))}d.sort((e,t)=>e-t);let p=d.map(e=>[t[0]+(n[0]-t[0])*e,t[1]+(n[1]-t[1])*e]);for(let e=0;e+1<p.length;e++){let[t,n]=p[e],[r,i]=p[e+1];Math.hypot(r-t,i-n)<1e-4||Math.max(ce(t,n),ce(r,i))-se<.02||T.quad(ie(t,n,se),ie(r,i,se),ie(r,i,ce(r,i)),ie(t,n,ce(t,n)),[l,0,u],De)}if(f&&!I&&O>=2&&d.length===3){let[e,c]=p[1],f=ce(e,c),m=Math.min(1.2,f-se-1.2),h=.55/s,g=e=>[t[0]+(n[0]-t[0])*e,t[1]+(n[1]-t[1])*e],_=d[1];if(m>.7&&_-h>0&&_+h<1&&Math.min(ce(...g(_-h)),ce(...g(_+h)))>se+.35+m+.15){let[t,,n]=ie(e,c,0);oe(t,n,(a-r)/s,(o-i)/s,l,u,.9,k+.35,m,pf[D%pf.length])}}}T.lift=_.lift=h.lift=null}yield;let ve=zd.get(e);ve||(ve=yield*qd(t,e,p),zd.has(e)||zd.set(e,ve)),yield;for(let[e,t,n,r]of ve.drives){let i=nf(e.toFixed(1)+r.toFixed(1))%10;h.paint(i<6?9407622:i<8?9138019:6973799).ribbon([e,t,n,r],3,Q+.0235,0,!1)}for(let[e,t,n,r,i]of ve.cars)T(e,t,n,r,i,.0235);yield;for(let[n,r,i,a,o]of Vd(t,e))T(n,r,i,a,o,.018);yield;for(let[e,t,n,r,i]of ve.fences){p()&&(yield);let a=Math.hypot(n-e,r-t),o=(n-e)/a,s=(r-t)/a,c=Math.atan2(-s,o),l=-s,u=o,d=(i,o,s,c,d)=>{let f=[[0,0],[a/c,0],[a/c,(s-o)/d],[0,(s-o)/d]];for(let a of[1,-1])i.quad([e,Q+o,t],[n,Q+o,r],[n,Q+s,r],[e,Q+s,t],[l*a,0,u*a],f)},f=(i,o)=>{let s=Math.max(1,Math.round(a/i));for(let i=0;i<=s;i++)o(e+(n-e)*i/s,t+(r-t)*i/s)};if(i===0){let i=[0x9a5a42,0xa8784f,9194042][Math.floor(Math.abs(e*7+t))%3];h.paint(i).box((e+n)/2,Q+.25,(t+r)/2,a,.5,.26,c),b.paint(lf.dark),d(b,.5,1.55,.12,1.05),f(2.6,(e,t)=>{h.paint(i).box(e,Q+.82,t,.4,1.64,.4,c),h.paint(0x9c9a94).box(e,Q+1.68,t,.48,.08,.48,c)})}else if(i===1){let n=Math.floor(Math.abs(e+t*3))%2?3426106:5988452;x.paint(n),d(x,.05,1.5,.1,.2),g.paint(n),f(2.5,(e,t)=>g.pole(e,t,.03,Q,Q+1.55,4))}else h.paint(0xa9a59c).box((e+n)/2,Q+.9,(t+r)/2,a,1.8,.05,c),f(2,(e,t)=>h.paint(0x9d9a92).box(e,Q+.95,t,.14,1.9,.14,c))}for(let[e,t,n]of ve.thujas)p()&&(yield),h.paint(4151854).cone(e,t,.42,Q,Q+n,6);for(let[e,t,n,r]of ve.trees)if(p()&&(yield),n===0){h.paint(lf.trunk).pole(e,t,.16,Q,Q+r*.3,5);let n=.85+.3*(((e*13.7+t*7.3)%1+1)%1);h.paint(3032630).color=h.color.map(e=>e*n),h.cone(e,t,r*.2,Q+r*.12,Q+r*.55,8),h.cone(e,t,r*.155,Q+r*.38,Q+r*.8,8),h.cone(e,t,r*.1,Q+r*.62,Q+r,7)}else h.paint(n===1?0xd9d6cc:lf.trunk).pole(e,t,.1,Q,Q+r*.55,5),h.paint(n===1?8231509:6257989).blob(e,Q+r*.7,t,r*.2,r*.3,e+t,_f);for(let[e,t,n]of ve.bushes)p()&&(yield),C(e,t,n);for(let e of ve.lines){p()&&(yield);for(let[t,n,r,i]of e){h.paint(0x9e9b94).pole(t,n,.12,Q,Q+4.5,6),h.pole(t,n,.09,Q+4.5,Q+9.2,6);let e=Math.atan2(i,-r);g.paint(4869456).box(t,Q+8.9,n,.9,.08,.08,Math.atan2(-i,r)),g.paint(lf.galv).box(t-r*.7,Q+7.4,n-i*.7,1.4,.06,.06,e),g.paint(lf.dark).box(t-r*1.35,Q+7.35,n-i*1.35,.55,.1,.22,e)}g.paint(1908513);for(let t=0;t+1<e.length;t++){let[n,r]=e[t],[i,a]=e[t+1],o=Math.hypot(i-n,a-r),s=-(a-r)/o,c=(i-n)/o;for(let e of[-.4,.4])Yd(g,n+s*e,r+c*e,i+s*e,a+c*e,Q+8.95,.35)}}let ye=(e,t)=>{let n=1/0,r=1,i=0;for(let a of M){let o=a.f;for(let a=0;a+3<o.length;a+=2){let s=o[a],c=o[a+1],l=o[a+2]-s,u=o[a+3]-c,d=l*l+u*u||1e-9,f=Math.max(0,Math.min(1,((e-s)*l+(t-c)*u)/d)),p=s+l*f-e,m=c+u*f-t,h=Math.hypot(p,m);h<n&&h>.01&&(n=h,r=p/h,i=m/h)}}let a=Math.atan2(-i,r);g.paint(lf.galv).pole(e,t,.085,Q,Q+4,8),g.pole(e,t,.062,Q+4,Q+8.6,8),g.box(e+r*.6,Q+8.55,t+i*.6,1.2,.07,.07,a),g.paint(lf.dark).box(e+r*1.35,Q+8.5,t+i*1.35,.62,.1,.26,a)};yield;let be=d.points.filter(e=>e[0]===`lamp`),xe=[];for(let e of d.stops){let n=Dd(t,d,e);n.shelter!==null&&xe.push(n.at(n.shelter,n.front+.75)),n.bench!==null&&xe.push(n.at(n.bench,n.benchO))}for(let e of d.roads){p()&&(yield);let[t,n,,r,,,i]=e;if(i!==`yes`||!wd.test(t)||ve.poled.has(e))continue;let a=12,o=0;for(let e=0;e+3<r.length;e+=2){let t=r[e],i=r[e+1],s=r[e+2],c=r[e+3],l=Math.hypot(s-t,c-i);if(l<.05)continue;let u=(s-t)/l,f=(c-i)/l;for(;a<=o+l;){let e=a-o,r=n/2+1.3,s=t+u*e-f*r,c=i+f*e+u*r;a+=35,be.some(e=>Math.hypot(e[1]-s,e[2]-c)<25)||d.roads.some(e=>(wd.test(e[0])||e[0]===`service`||e[0]===`cycleway`||e[0]===`footway`)&&cu(e[3],s,c)<e[1]/2+.3)||d.buildings.some(e=>lu(e[5],s,c))||j.some(([e,t])=>Math.hypot(e-s,t-c)<8)||xe.some(([e,t])=>Math.hypot(e-s,t-c)<4.5)||ye(s,c)}o+=l}}for(let[e,t,n]of d.points)p()&&(yield),e===`tree`?D.push([t,n,2]):e===`lamp`?ye(t,n):e===`signals`&&(g.paint(lf.dark).pole(t,n,.06,Q,Q+3.4,6),g.box(t,Q+3.1,n,.3,.9,.25));let Se=[];for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++){let r=t.tiles[i+e+`,`+(a+n)];if(r)for(let[e,t,,n]of r.roads){let r=t/2+(wd.test(e)?1.5:.8),i=1/0,a=-1/0,s=1/0,d=-1/0;for(let e=0;e+1<n.length;e+=2)i=Math.min(i,n[e]),a=Math.max(a,n[e]),s=Math.min(s,n[e+1]),d=Math.max(d,n[e+1]);a+r>o&&i-r<l&&d+r>c&&s-r<u&&Se.push([n,r,i-r,a+r,s-r,d+r])}}for(let[e,t,,n]of jd?.roads??[]){let r=t/2+(wd.test(e)?1.5:.8),i=1/0,a=-1/0,s=1/0,d=-1/0;for(let e=0;e+1<n.length;e+=2)i=Math.min(i,n[e]),a=Math.max(a,n[e]),s=Math.min(s,n[e+1]),d=Math.max(d,n[e+1]);a+r>o&&i-r<l&&d+r>c&&s-r<u&&Se.push([n,r,i-r,a+r,s-r,d+r])}let Ce=[],we=e=>{let t=1/0,n=-1/0,r=1/0,i=-1/0;for(let a=0;a+1<e.length;a+=2)t=Math.min(t,e[a]),n=Math.max(n,e[a]),r=Math.min(r,e[a+1]),i=Math.max(i,e[a+1]);n+3>o&&t-3<l&&i+3>c&&r-3<u&&Ce.push([e,e.concat(e.slice(0,2)),t-3,n+3,r-3,i+3])};for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++)for(let r of t.tiles[i+e+`,`+(a+n)]?.buildings??[])we(r[5]);for(let e of jd?.buildings??[])we(e[3]);let Te=(e,t,n)=>Ce.some(([r,i,a,o,s,c])=>e>a&&e<o&&t>s&&t<c&&(lu(r,e,t)||cu(i,e,t)<n)),De=(jd?.areas??[]).filter(([e])=>e===`wood`||e===`grass`),Oe=(e,n)=>Math.abs(e)<t.square+2&&Math.abs(n)<t.square+2&&!De.some(([,t])=>lu(t,e,n));for(let e of F){if(e.length<3)continue;let t=e.flat().concat(e[0]),n=1/0,r=-1/0,i=1/0,a=-1/0;for(let[t,o]of e)n=Math.min(n,t),r=Math.max(r,t),i=Math.min(i,o),a=Math.max(a,o);Se.push([t,-1.5,n-1.5,r+1.5,i-1.5,a+1.5])}let ke=(e,t)=>Se.some(([n,r,i,a,o,s])=>e>i&&e<a&&t>o&&t<s&&(r>0?cu(n,e,t)<r:cu(n,e,t)<-r||$d(ef(n),e,t)));yield;let Ae=[];for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++){let r=t.tiles[i+e+`,`+(a+n)];if(r)for(let e of r.buildings){let t=e[5],n=0,r=0;for(let e=0;e<t.length;e+=2)n+=t[e],r+=t[e+1];Ae.push([n/(t.length/2),r/(t.length/2)])}}let je=t.areas.filter(([e,t,n,r,i])=>!/^(grass)$/.test(e)&&r>o&&t<l&&i>c&&n<u);for(let e=0;e<600;e++){p()&&(yield);let e=o+f()*n,t=c+f()*n,r=f(),i=2+Math.floor(f()*4),a=.7+f()*.9,s=f(),l=f();if(!Ae.some(([n,r])=>Math.abs(n-e)<20&&Math.abs(r-t)<20&&Math.hypot(n-e,r-t)<20)&&!je.some(([,n,r,i,a,o])=>e>n-2&&e<i+2&&t>r-2&&t<a+2&&(lu(o,e,t)||cu(o.concat(o.slice(0,2)),e,t)<2))&&!(Oe(e,t)||Te(e,t,3)||ke(e,t)||Se.some(([n,r,i,a,o,s])=>r>0&&e>i-4&&e<a+4&&t>o-4&&t<s+4&&cu(n,e,t)<r+4))){if(l<.45){let n=3+f()*6,r=[];for(let i=0;i<8;i++){let a=i/8*Math.PI*2,o=n*(.7+f()*.3);r.push([e+Math.cos(a)*o,t+Math.sin(a)*o])}h.paint([8815706,5663036,7172169,8093010][Math.floor(l*8.9)%4]).flat(r,Q+.004)}if(r<.5)for(let n=0;n<i;n++)C(e+(n?(f()-.5)*4:0),t+(n?(f()-.5)*4:0),a*(n?.6+f()*.4:1));else if(r<.75){let n=5+s*6;h.paint(0xd9d6cc).pole(e,t,.09,Q,Q+n*.55,5),h.paint(8231509).blob(e,Q+n*.7,t,n*.2,n*.3,e+t,_f)}else if(r<.87){let n=3+s*4;h.paint(lf.pineBark).pole(e,t,.07,Q,Q+n*.5,5),h.paint(lf.pine).blob(e,Q+n*.55,t,n*.22,n*.3,e-t,_f),h.blob(e+.2,Q+n*.82,t-.1,n*.15,n*.2,e*2-t,_f)}else D.push([e,t,1])}}yield;for(let[e,t,n]of D){if(p()&&(yield),n!==2&&(ke(e,t)||Oe(e,t)||Te(e,t,1.5)))continue;let r=f(),i=.8+.4*f();if(n===0&&f()<.75){let n=15+8*r;h.paint(lf.trunk).pole(e,t,.16+.06*r,Q,Q+n*.45,5),h.paint(lf.pineBark).pole(e,t,.12+.04*r,Q+n*.45,Q+n*.88,5),h.paint(lf.pine).color=h.color.map(e=>e*i);let a=3+Math.floor(f()*3);for(let i=0;i<a;i++){let a=f()*6.283,o=i?1.2+f()*1.3:0;h.blob(e+Math.cos(a)*o,Q+n*(i?.74+.12*f():.9),t+Math.sin(a)*o,2+1.1*f(),1.1+.6*f(),r*100+i,_f)}continue}let a=n===0?12+7*r:7+6*r;h.paint(lf.trunk).pole(e,t,.12+.08*r,Q,Q+a*.6,5),h.paint(lf.leaves).color=h.color.map(e=>e*i);let o=n===0?2.4+1.4*r:1.9+1.2*r;h.blob(e,Q+a*.68,t,o,o*1.1,r*100,n===2?gu:_f);for(let n=0;n<2;n++){let s=f()*6.283,c=i*(.9+.2*f());h.paint(lf.leaves).color=h.color.map(e=>e*c),h.blob(e+Math.cos(s)*o*.55,Q+a*(.6+.15*f()),t+Math.sin(s)*o*.55,o*.7,o*.7,r*100+n+1,_f)}}yield;let Me=m(r.glass);g.paint(lf.pole);for(let[,,e,t]of d.stops)g.pole(e,t,.04,Q,Q+3,8);for(let e of d.stops){p()&&(yield);let n=Dd(t,d,e),[r,i]=n.dir,a=Math.atan2(-i,r),o=(e,t,r,i,o,s,c)=>{let[l,u]=n.at(t,r);e.box(l,i+s/2,u,o,s,c,a)},s=(e,t,r,i)=>{let[a,o]=n.at(e,t),[s,c]=n.at(r,i),l=c-o,u=-(s-a);for(let e of[1,-1])Me.quad([a,Q+.12,o],[s,Q+.12,c],[s,Q+2.45,c],[a,Q+2.45,o],[l*e,0,u*e])},c=(e,t,n)=>{h.paint(lf.slat),o(h,e,t,Q+.42,1.8,.05,.4),n&&o(h,e,t+.22,Q+.55,1.8,.3,.04),g.paint(lf.dark);for(let n of[-.7,.7])o(g,e+n,t+.05,Q,.06,.42,.36)};if(n.shelter!==null){let e=n.shelter,t=n.front,r=t+1.5,i=t<=1.4?.3:t-.6,a=[n.at(e-2.7,i),n.at(e+2.7,i),n.at(e+2.7,r+.4),n.at(e-2.7,r+.4)];(a[1][0]-a[0][0])*(a[2][1]-a[0][1])-(a[1][1]-a[0][1])*(a[2][0]-a[0][0])<0&&a.reverse(),h.paint(lf.foot).flat(a,Q+.02),g.paint(lf.alu);for(let t of[-2.2,-1.1,0,1.1,2.2])o(g,e+t,r,Q,.06,2.5,.06);for(let n of[-2.2,2.2])o(g,e+n,t+.05,Q,.06,2.5,.06);o(g,e,(r+t)/2,Q+2.5,4.6,.14,r-t+.3),s(e-2.2,r,e+2.2,r),s(e-2.2,t+.25,e-2.2,r),s(e+2.2,t+.25,e+2.2,r),c(e,r-.35,!1)}if(n.bench!==null&&c(n.bench,n.benchO,!0),n.bin){let[e,t]=n.bin;g.paint(4870227).pole(e,t,.22,Q,Q+.78,10),g.paint(lf.galv).pole(e,t,.235,Q+.74,Q+.82,10)}}yield;for(let e of[Me,h,g,_,v.flats,v.shops,v.plain,y,b,x,S])if(e.pos.length){let t=e.mesh();if(E.add(t),e===S)for(let e of w)e.to>e.from&&(e.mesh=t);this.until=0,yield}for(let[e,t,n,r]of d.stops)E.add(this.plate(e,t,n,r,this.along(n,r)));return this.parkedCars.set(e,w),E}along(e,t){let n=1/0,r=0;for(let i of[this.data.out,this.data.back,...Object.values(this.data.ways??{})]){let a=i.path;for(let i=0;i+3<a.length;i+=2){let o=(a[i]-e)**2+(a[i+1]-t)**2;o<n&&(n=o,r=Math.atan2(a[i+2]-a[i],a[i+3]-a[i+1]))}}return r}plate(e,t,n,r,i){let a=/\b(\d{2})$/.exec(e)?.[1]??t.slice(-2),o=e.replace(/\s+\d{2}$/,``),s=this.plates.get(e);if(!s){s=En(256,320,e=>{J(e,`#ffffff`,0,0,256,320),J(e,pa,0,0,256,76),xa(e,10,4,68,`#ffffff`),Y(e,a,192,40,46,`#ffffff`,700,q,110);let t=o.split(/(?<=-)|\s+/),n=``,r=140,i=[];for(let e of t){let t=n?n+(n.endsWith(`-`)?``:` `)+e:e;t.length>12&&n?(i.push(n),n=e):n=t}i.push(n);for(let t of i.slice(0,3))Y(e,t,128,r,34,`#121820`,700,q,236),r+=44},.2),s.userData.outdoor=!0;let t=new A;t.add(new R(new y(1,1),s)),this.light(t),s=t.children[0].material,this.plates.set(e,s)}let c=new A;c.position.set(n,Q+Wl(n,r),r),c.rotation.y=i;for(let e of[-1,1]){let t=new R(new y(.4,.5),s);t.position.set(0,2.5,e*.05),t.rotation.y=e>0?0:Math.PI,c.add(t)}return c}},yf=Tr.mlociny,bf=yf.platformHalf,xf=yf.wallX,Sf=yf.platformEnd,Cf=wr,wf=bf,Tf=bf+.2,Ef=5,Df=e=>4.55+.3*(1-Math.cos(2*Math.PI*e/xf))/2,Of=Array.from({length:15},(e,t)=>-56+8*t),kf=Cf/40,Af=.3,jf=Sf+.5,Mf=20*Af,Nf=jf+Mf,Pf=Nf+2,Ff=Pf+Mf,If=e=>e<jf?0:e<Nf?(e-jf)/Af*kf:e<Pf?Cf/2:e<Ff?Cf/2+(e-Pf)/Af*kf:Cf,Lf=[Tf,6.3],Rf=[6.45,8.05],zf=()=>Kn(Hn(),0xcbb48c,.55,0),Bf=W(0xd9d6cf,.5,.15),Vf=W(3093045,.9,.05),Hf=W(0xc9ccce,.35,.5),Uf=W(0xfff0d8,.3,0,6),Wf=W(0xfff3e2,.3,0,9),Gf=W(7106676,.4,.6),Kf=W(0xe2b300,.55,.02),qf=W(0xc6c3b9,.7,.02),Jf=W(0xc2c1bb,.55,.02),Yf=W(3816766,.7,.2),Xf=W(0x9ea3a6,.35,.75),Zf=new E({color:0xa9c2c4,roughness:.05,metalness:.2,transparent:!0,opacity:.16,depthWrite:!1}),Qf=W(3882560,.6,.4),$f=W(0xffe7c0,.4,0,1.9);function ep(e){let t=ci(),n=vr;for(let r of[-1,1])_n(r*(bf+.25+n),r*(xf-n),-(jf+.1),jf+.1,0),H(e,qf,r*(bf+.15),-.15,0,.3,.3,Sf*2),Pn(e,Kf,r*(bf+.34),0,.08,Sf*2,1),Pn(e,t.studs,r*(bf+.58),0,.4,Sf*2,1.2),Pn(e,t.light,r*(bf+.78+xf)/2,0,xf-bf-.78,Sf*2+1,1.2),H(e,ti,r*(bf+.5+xf)/2,-.17,0,xf-bf-.5,.296,Sf*2),H(e,ni,r*(bf+.75),($n-.32)/2,0,.1,-.32-$n,Sf*2);let r=Kn(Wn(31),2896960,.9,0),i=2*(bf+.75);G(e,r,0,$n,0,i,yf.boxEnd*2,0,3,3,0,0).rotation.set(-Math.PI/2,0,0),H(e,ti,0,$n-.302,0,i,.6,yf.boxEnd*2)}function tp(e){let t=zf();for(let n of[-1,1])G(e,t,n*xf,Ef/2,0,Sf*2+1,Ef,-n*Math.PI/2,1.2,1.2,0,0),H(e,ni,n*(xf-.02),.06,0,.04,.12,Sf*2+1)}function np(e){let t=Df(0)-.02,n=[new Ee(.001,$n),new Ee(.42,$n),new Ee(.42,$n+.25),new Ee(.32,$n+.3)];for(let e=0;e<=24;e++){let r=e/24;n.push(new Ee(.32+1.5799999999999998*r**2.4,2.75+(t-2.75)*r))}let r=new De(n,32),i=new ie(1.9,40).rotateX(-Math.PI/2),a=new pe(1.74,1.8599999999999999,40).rotateX(-Math.PI/2);for(let n of Of){let o=new R(r,Hf);o.position.z=n,o.userData.part=`column`,e.add(o);let s=new R(i,Hf);s.position.set(0,t+.001,n),e.add(s);let c=new R(a,Uf);c.position.set(0,t+.005,n),e.add(c)}}function rp(e,t,n,r,i){let a=[],o=[],s=[],c=.03,l=.5,d=(e,t,n,r,i,c,l)=>{a.push(...e,...t,...n,...e,...n,...r);for(let e=0;e<6;e++)o.push(i,c,l),s.push(0,0)};for(let e=r+l/2;e<i;e+=l){let r=e-c/2,i=e+c/2;for(let e=0;e<32;e++){let a=t+(n-t)*e/32,o=t+(n-t)*(e+1)/32,s=Df(a),c=Df(o);d([a,s,r],[a,Ef,r],[o,Ef,r],[o,c,r],0,0,-1),d([a,s,i],[o,c,i],[o,Ef,i],[a,Ef,i],0,0,1),d([a,s,r],[o,c,r],[o,c,i],[a,s,i],0,-1,0)}}let f=new Te;f.setAttribute(`position`,new u(a,3)),f.setAttribute(`normal`,new u(o,3)),f.setAttribute(`uv`,new u(s,2));let p=new R(f,Bf);p.userData.part=`ceiling`,e.add(p),G(e,Vf,(t+n)/2,Ef,(r+i)/2,n-t,i-r,0,1,1,0,0).rotation.set(Math.PI/2,0,0)}function ip(e){rp(e,-xf,xf,-Sf,Sf);for(let t of[-1,1])rp(e,-wf,wf,t>0?Sf:-yf.boxEnd,t>0?yf.boxEnd:-Sf);let t=new ie(.2,16).rotateX(Math.PI/2),n=new ne(.24,.24,.06,16);for(let r of[-7,-5,-2.3,2.3,5,7]){let i=Math.abs(r)===2.3?6:2;for(let a=-Sf+i/2+.25;a<Sf;a+=i){let i=Df(r)+.12,o=new R(t,Wf);o.position.set(r,i,a),e.add(o);let s=new R(n,Gf);s.position.set(r,i+.035,a),e.add(s)}}}function ap(e){let t=va(En(2048,448,e=>{J(e,`#fbfbf8`,0,0,2048,448),ya(e,60,56,236),Y(e,`Młociny`,1100,186,200,pa,700,q,1500),J(e,pa,0,380,2048,68)},1.1)),n=W(6119522,.5,.6);for(let r of[-52,-36,-20,-4,12,28,44]){let i=new A;i.position.set(0,1.45,r),i.userData.part=`nameBoard`,e.add(i),H(i,n,0,0,0,.08,.8,3.3);for(let e of[-1,1]){let n=new R(new y(3.2,.7),t);n.position.x=e*.045,n.rotation.y=e*Math.PI/2,i.add(n)}for(let t of[-1,1])U(e,n,0,$n,r+t*1.45,0,1.05,r+t*1.45,.04,10)}}var op=null;function sp(){return op??=va(En(1024,256,e=>{J(e,`#ffffff`,0,0,1024,256),Sa(e,120,128,150,-Math.PI/2,`#121820`),Y(e,`Wyjście`,240,98,84,`#121820`,700,q,420,`left`),Y(e,`Exit`,240,186,60,`#121820`,600,q,420,`left`),ba(e,690,64,128,`#121820`),xa(e,840,64,128,`#121820`)},.9))}function cp(e){let t=Ea(`Kabaty`,`Wawrzyszew`,!1);for(let n of[-30,0,30])Ta(e,-(bf+.9),n,1.6,.4,3.05,t,-Math.PI/2,.1,null,Df(bf+.9)+.1);let n={south:Da(`KABATY`),north:Da(`MŁOCINY`)};for(let t of[-15,15])Oa(e,-(bf+1.6),t,n.south,Df(bf+1.6)+.1,Math.PI/2);let r=sp();for(let t of[-1,1])for(let n of[-1,1])Ta(e,t*(bf+2.2),n*(Sf-6),1.2,.3,3.1,r,n>0?Math.PI:0,.08,null,Df(bf+2.2)+.1);return n}function lp(e){for(let t of[-1,1]){for(let n of[-40,-20,0,20,40]){let r=vs(e,n);r.position.x=t*(xf-.75),on[on.length-1].x=t*(xf-.75)}for(let n of[-30,10,50])ys(e,t*(xf-.4),n)}}function up(e,t,n){let r=vr,[i,a]=Lf,o=a-i,s=n*(i+a)/2;vn(n*(i+.05+r),n*(a-.05-r),t*(jf-.4),t*(Ff+.3),e=>If(t*e));for(let[n,r,i]of[[jf,0,Pf],[Pf,Cf/2,Ff+.3]])for(let a=0;a<20;a++){let c=r+(a+1)*kf,l=n+a*Af,u=a<19?l+Af:i;H(e,Jf,s,(c-.004)/2,t*(l+u)/2,o,c-.004,u-l),H(e,Yf,s,c-.005,t*(l+.03),o-.01,.014,.06)}let c=n*(i+.06);U(e,Xf,c,.9,t*jf,c,Cf/2+.9,t*Nf,.022,10),U(e,Xf,c,Cf/2+.9,t*Nf,c,Cf/2+.9,t*Pf,.022,10),U(e,Xf,c,Cf/2+.9,t*Pf,c,Cf+.9,t*Ff,.022,10),ta(e,t,Math.min(n*Rf[0],n*Rf[1]),Math.max(n*Rf[0],n*Rf[1]),jf,Cf,n<0)}function dp(e,t,n,r,i){let a=Math.hypot(r-t,i-n),o=Math.abs(i-n)<1e-6;H(e,Zf,(t+r)/2,Cf+.55,(n+i)/2,o?a:.012,.8,o?.012:a),U(e,Xf,t,Cf+1,n,r,Cf+1,i,.025,10);let s=Math.max(1,Math.round(a/1.4));for(let a=0;a<=s;a++){let o=t+(r-t)*a/s,c=n+(i-n)*a/s;U(e,Xf,o,Cf,c,o,Cf+1,c,.02,8)}hn(t,n,r,i,Cf-.3,Cf+3)}var fp=Cf+4.6,pp=W(5067350,.45,.6);function mp(e,t,n,r,i,a=null){let o=Math.abs(i-n)<1e-6,s=o?Math.min(t,r):Math.min(n,i),c=o?Math.max(t,r):Math.max(n,i),l=e=>o?[e,n]:[t,e],u=fp-Cf;for(let[t,n]of a?[[s,a[0]],[a[1],c]]:[[s,c]]){let r=n-t;if(r<.05)continue;let[i,a]=l((t+n)/2),s=e=>o?r:e,c=e=>o?e:r;H(e,Zf,i,Cf+u/2,a,s(.02),u,c(.02)),H(e,pp,i,Cf+2.6,a,s(.07),.07,c(.07)),H(e,ni,i,Cf+.06,a,s(.12),.12,c(.12));let d=Math.max(1,Math.round(r/1.5));for(let n=0;n<=d;n++){let[i,a]=l(t+n*r/d);H(e,pp,i,Cf+u/2,a,.08,u,.08)}let[f,p]=[l(t),l(n)];hn(f[0],f[1],p[0],p[1],Cf-.5,fp)}if(a){let[t,n]=l((a[0]+a[1])/2),r=a[1]-a[0];H(e,pp,t,Cf+2.6,n,o?r:.1,.1,o?.1:r),H(e,Zf,t,(Cf+2.65+fp)/2,n,o?r:.02,fp-Cf-2.65,o?.02:r)}}function hp(e,t){let[n,r]=pu,i=.26,a=.6,o=[i,a,i,a,i,a,i,a,i,a,i,.9,i],s=W(0x9aa0a4,.45,.4),c=W(2764079,.5,.3),l=W(0xf0c419,.4,.1,.5),u=W(0xd0281e,.5,0,1.4),d=-2.6,f=(n,r)=>{H(e,Zf,(n+r)/2,Cf+.6,t,r-n,1.1,.02),U(e,Xf,n,Cf+1.15,t,r,Cf+1.15,t,.025,8),hn(n,t,r,t,Cf-.5,Cf+1.2)};f(n,d);for(let n=0;n<o.length;n++){let r=o[n],i=d+r/2;if(n%2==0){H(e,s,i,Cf+.5,t,r,1,1.3).userData.part=`gate`,H(e,c,i,Cf+1.006,t,r+.01,.012,1.31);for(let n of[-1,1])H(e,l,i,Cf+1.014,t+n*.42,.16,.006,.2),H(e,u,i,Cf+.86,t+n*.656,.06,.06,.006);On(i,t,r+.02,1.32,Cf-.5,Cf+1.1)}else{let e=t<0?-mu[1]:mu[0];mn([[i,Cf,t+1.5],[i,Cf,t],[i,Cf,t-1.3],[1,Cf,e+1.2],[1,Cf,e-3],[1+(t<0?-2:3),Cf,e-14]])}d+=r}f(d,r)}function gp(e,t){let n=ci(),r=zf(),[i,a]=pu,[o,s]=mu,c=(e,n)=>t*(e+n)/2,l=Sf+.15;for(let n of[-1,1])up(e,t,n),H(e,ti,n*(wf+.1),($n+Cf)/2,c(l,Ff),.2,Cf-$n,Ff-l),On(n*(wf+.1),c(l,Ff),.2,Ff-l,-3,Cf-.2),G(e,r,n*xf,Cf/2,c(Sf,Ff),Ff-Sf,Cf,-n*Math.PI/2,1.2,1.2,0,0),dp(e,n*Tf,t*l,n*Tf,t*Ff),dp(e,n*xf,t*l,n*xf,t*Ff),dp(e,n*Tf,t*l,n*xf,t*l),H(e,ti,n*(wf+xf)/2,(Df(xf)+Cf-.3)/2,t*Sf,xf-wf,Cf-.3-Df(xf),.3);H(e,ti,0,4.15,t*(yf.boxEnd+.15),2*Tf,1.7000000000000002,.3);let u=[[i,a,o,l],[-Tf,Tf,l,Ff],[i,-xf,l,Ff],[xf,a,l,Ff],[i,a,Ff,s]];for(let[r,i,a,o]of u)_n(r,i,t*a,t*o,Cf),Pn(e,n.light,(r+i)/2,c(a,o),i-r,o-a,1.2,Cf),H(e,ti,(r+i)/2,Cf-.15,c(a,o),i-r,.3,o-a);H(e,W(3882818,.6,.3),(i+a)/2,fp+.25,c(o,s),a-i+.4,.5,s-o+.4),G(e,W(0xe9e8e3,.8,0),(i+a)/2,fp-.002,c(o,s),a-i,s-o,0,1,1,0,0).rotation.set(Math.PI/2,0,0);let d=new y(a-i-2,.1).rotateX(Math.PI/2);for(let n=o+1.5;n<s;n+=3){let r=new R(d,Wf);r.position.set((i+a)/2,fp-.01,t*n),e.add(r)}let f=[-2.5,4.5];mp(e,i,t*o,a,t*o,t>0?f:null),mp(e,i,t*s,a,t*s,t<0?f:null),mp(e,i,t*o,i,t*s),mp(e,a,t*o,a,t*s);let p=t<0?82.5:55;hp(e,t*p),Ta(e,1,t<0?-(p-3):p+3,1.2,.3,Cf+2.75,sp(),0,.08,null,fp);let m=va(En(1536,256,e=>{J(e,pa,0,0,1536,256),ya(e,40,40,176,`M1`,`#ffffff`),Y(e,`M1`,128,134,92,pa,700),Y(e,`Metro Młociny`,880,134,130,`#ffffff`,700,q,1180)},.8)),h=t<0?-s:o,g=new A;g.position.set((f[0]+f[1])/2,fp+.25,h-.26),g.rotation.y=Math.PI,e.add(g);let _=new R(new y(3,.5),m);g.add(_)}function _p(e){let t=Kn(Wn(17),7302760,.9,0),n=3.3,r=300-yf.boxEnd;for(let i of[-1,1]){let a=i*(yf.boxEnd+300)/2;H(e,t,0,($n+n)/2,a,2*yf.ductInner,n-$n,r),G(e,t,0,n,a,2*Tf,r,0,3,3,0,0).rotation.set(Math.PI/2,0,0),G(e,Kn(Wn(31),2896960,.9,0),0,$n,a,2*Tf,r,0,3,3,0,0).rotation.set(-Math.PI/2,0,0);for(let o of[-1,1]){G(e,t,o*Tf,($n+n)/2,a,r,n-$n,-o*Math.PI/2,3,3,0,0);let s=new R(new y(Tf-yf.ductInner,n-$n),W(329222,.95,0));s.position.set(o*(Tf+yf.ductInner)/2,($n+n)/2,i*299.99),s.rotation.y=i>0?Math.PI:0,e.add(s);let c=o*(yf.trackX-ir),l=Ir/2,u=-o*yf.phase;for(let t=Math.ceil((-300-u)/l);(t+.25)*l+u<300;t++){let n=(t+.25)*l+u;Math.sign(n)!==i||Math.abs(n)<yf.boxEnd+2||Math.abs(n)>297||(H(e,Qf,c-o*.11,ar,n,.2,.16,.34),H(e,$f,c,ar,n,.02,.1,.26))}let d=o*(Tf-.08);for(let t=0;t<3;t++)U(e,ni,d,.9+t*.13,i*yf.boxEnd,d,.9+t*.13,i*300,.03,6)}}}async function vp(e){ep(e),tp(e),np(e),await Ds(),ip(e),ap(e);let t=cp(e);lp(e),await Ds();for(let t of[-1,1])gp(e,t);return await wu(e),await Sd(),_p(e),await Ds(),ds(e,yf),t}async function yp(e){let t=new A;t.name=e,pn(e),Zi();let n;return e===`swietokrzyska`?(vi(t),await Ds(),Ni(t),da(t),Yo(t),await Ds(),ds(t,Tr[e]),await Ds(),n=La(t),Ts(t),Za(t)):e===`mlociny`?n=await vp(t):await hl(t),{raw:t,boards:n,escalators:Zi()}}var bp=4,xp=4160;function Sp(e){xp=Math.max(1024,Math.min(4160,e))}var Cp=new WeakMap,wp=1;function Tp(e){let t=[...e].sort((e,t)=>t.w*t.h-e.w*e.h||Math.max(t.w,t.h)-Math.max(e.w,e.h)),n=[],r=(e,t)=>{let n=[];for(let r of e)t.x>=r.x+r.w||t.x+t.w<=r.x||t.y>=r.y+r.h||t.y+t.h<=r.y?n.push(r):(t.x>r.x&&n.push({x:r.x,y:r.y,w:t.x-r.x,h:r.h}),t.x+t.w<r.x+r.w&&n.push({x:t.x+t.w,y:r.y,w:r.x+r.w-(t.x+t.w),h:r.h}),t.y>r.y&&n.push({x:r.x,y:r.y,w:r.w,h:t.y-r.y}),t.y+t.h<r.y+r.h&&n.push({x:r.x,y:t.y+t.h,w:r.w,h:r.y+r.h-(t.y+t.h)}));let r=[];for(let e=0;e<n.length;e++){let t=n[e],i=!1;for(let r=0;r<n.length;r++){if(e===r)continue;let a=n[r];if(t.x>=a.x&&t.y>=a.y&&t.x+t.w<=a.x+a.w&&t.y+t.h<=a.y+a.h){i=!0;break}}i||r.push(t)}return r};for(let e of t){let t=e.w+8,i=e.h+8,a=null,o=null,s=1/0,c=1/0;for(let e of n)for(let n of e.free)if(t<=n.w&&i<=n.h){let t=n.y+i;(t<s||t===s&&n.x<c)&&(s=t,c=n.x,a=e,o=n)}a||(a={free:[{x:0,y:0,w:xp,h:xp}],placements:[],maxX:0,maxY:0},n.push(a),o=a.free[0]);let l={x:o.x,y:o.y,w:t,h:i};a.placements.push({tex:e.tex,x:l.x+bp,y:l.y+bp,w:e.w,h:e.h}),l.x+t>a.maxX&&(a.maxX=l.x+t),l.y+i>a.maxY&&(a.maxY=l.y+i),a.free=r(a.free,l)}return n.map(e=>({placements:e.placements,width:Math.min(xp,Math.max(16,Math.ceil(e.maxX/16)*16)),height:Math.min(xp,Math.max(16,Math.ceil(e.maxY/16)*16))}))}function Ep(e){let t=e.filter(e=>!Cp.has(e));if(!t.length)return;let n=Tp(t.map(e=>{let t=e.image;return{tex:e,w:t.width,h:t.height}}));for(let e of n){let t=document.createElement(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`),r=new he(t);r.colorSpace=S,r.anisotropy=8;let i=wp++;for(let{tex:t,x:a,y:o,w:s,h:c}of e.placements){let l=t.image,u=bp;n.drawImage(l,0,0,s,c,a,o,s,c),n.drawImage(l,0,0,s,1,a,o-u,s,u),n.drawImage(l,0,c-1,s,1,a,o+c,s,u),n.drawImage(l,0,0,1,c,a-u,o,u,c),n.drawImage(l,s-1,0,1,c,a+s,o,u,c),n.drawImage(l,0,0,1,1,a-u,o-u,u,u),n.drawImage(l,s-1,0,1,1,a+s,o-u,u,u),n.drawImage(l,0,c-1,1,1,a-u,o+c,u,u),n.drawImage(l,s-1,c-1,1,1,a+s,o+c,u,u),Cp.set(t,{atlas:r,id:i,x:a,y:o,w:s,h:c,aw:e.width,ah:e.height})}}}function Dp(e){if(!(e instanceof E))return!1;let t=e.map;if(!(t instanceof he)||t.userData.live||t.colorSpace!==`srgb`||!t.flipY)return!1;let n=t.image;return!(!n||n.width+8>xp||n.height+8>xp||e.normalMap||e.roughnessMap||e.aoMap||e.alphaMap||e.metalnessMap||e.transparent||e.alphaTest||e.vertexColors||e.userData.organic||e.emissiveMap&&(e.emissiveMap!==t||e.emissive.getHex()!==0xffffff)||!e.emissiveMap&&e.emissiveIntensity>0&&e.emissive.getHex()!==0)}function Op(e){let t=e.attributes.uv;if(!t)return!1;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e);if(n<-.001||n>1.001||r<-.001||r>1.001)return!1}return!0}async function kp(e){let{meshes:t,material:n,tint:r,atlasSlots:i,emissiveAttr:a}=e,o=0,s=0;for(let{geometry:e}of t)o+=e.attributes.position.count,s+=e.index?.count??e.attributes.position.count;let c=new Float32Array(o*3),l=new Int16Array(o*3),u=r?new Uint8Array(o*2):new Float32Array(o*2),d=r?new Uint16Array(o*3):n.vertexColors?new Float32Array(o*3):null,f=a?new Float32Array(o):null,p=o>65535?new Uint32Array(s):new Uint16Array(s),m=new L,h=new Se,g=0,_=0,v=1e5;for(let{geometry:e,matrixWorld:n,material:o}of t){g>=v&&(await Ds(),v=g+1e5),e.attributes.normal||e.computeVertexNormals();let{position:t,normal:s,uv:y,color:b}=e.attributes,x=o,{color:S,roughness:C,metalness:w}=x,T=i?.get(x.map),E=Math.round(C*10),D=Math.round(w*10);h.getNormalMatrix(n);for(let e=0;e<t.count;e++){let i=(g+e)*3;if(m.fromBufferAttribute(t,e).applyMatrix4(n).toArray(c,i),m.fromBufferAttribute(s,e).applyNormalMatrix(h),l[i]=Math.round(m.x*32767),l[i+1]=Math.round(m.y*32767),l[i+2]=Math.round(m.z*32767),r)a?(u[(g+e)*2]=Math.round(C*255),u[(g+e)*2+1]=Math.round(w*255)):(u[(g+e)*2]=Math.round(E*25.5),u[(g+e)*2+1]=Math.round(D*25.5));else if(y&&T){let t=Math.max(0,Math.min(1,y.getX(e))),n=Math.max(0,Math.min(1,y.getY(e)));u[(g+e)*2]=(T.x+t*T.w)/T.aw,u[(g+e)*2+1]=(T.ah-T.y-T.h+n*T.h)/T.ah}else y&&(u[(g+e)*2]=y.getX(e),u[(g+e)*2+1]=y.getY(e));f&&(f[g+e]=x.emissiveIntensity),d&&(r?(d[i]=Math.round(S.r*65535),d[i+1]=Math.round(S.g*65535),d[i+2]=Math.round(S.b*65535)):b?m.fromBufferAttribute(b,e).toArray(d,i):d.fill(1,i,i+3))}let O=e.index?.count??t.count,k=n.determinant()<0;for(let t=0;t<O;t+=3){p[_++]=g+(e.index?.getX(t)??t);let n=g+(e.index?.getX(t+1)??t+1),r=g+(e.index?.getX(t+2)??t+2);p[_++]=k?r:n,p[_++]=k?n:r}g+=t.count}let y=new Te;return y.setIndex(new ve(p,1)),y.setAttribute(`position`,new ve(c,3)),y.setAttribute(`normal`,new ve(l,3,!0)),y.setAttribute(`uv`,new ve(u,2,r)),d&&y.setAttribute(`color`,new ve(d,3,r)),f&&y.setAttribute(`emissiveGain`,new ve(f,1)),new R(y,n)}async function Ap(e){let t=new Map,n=new A,r=[],i=new Set,a=new Set;e.updateMatrixWorld(!0);let o=e.children.filter(e=>e.userData.unbatched);for(let t of o)e.remove(t);e.traverseVisible(e=>{if(!(e instanceof R))return;let t=e.material;if(e instanceof P||Array.isArray(t)){let t=e.clone(!1);t.matrix.copy(e.matrixWorld),t.matrixAutoUpdate=!1,n.add(t)}else if(r.push(e),Dp(t)){let n=t.map;Op(e.geometry)?i.add(n):a.add(n)}});for(let e of a)i.delete(e);Ep([...i]);for(let e of r){let n=e.material,r=n instanceof E&&!n.map&&!n.emissiveIntensity&&!n.transparent&&!n.vertexColors&&!n.normalMap&&!n.alphaMap&&!n.userData.finish&&!n.userData.organic,a=Dp(n)&&i.has(n.map)?Cp.get(n.map):void 0;if(a){let r=n,i=!!(r.emissiveMap&&r.emissiveIntensity>0),o=[`atlas`,a.id,r.userData.finish||``,r.side,r.polygonOffset,r.polygonOffsetUnits,r.roughness,r.metalness,r.color.getHex(),+!!i].join(`/`);if(!t.has(o)){let e=new E({map:a.atlas,color:r.color.clone(),roughness:r.roughness,metalness:r.metalness,side:r.side,polygonOffset:r.polygonOffset,polygonOffsetFactor:r.polygonOffsetFactor,polygonOffsetUnits:r.polygonOffsetUnits,emissiveMap:i?a.atlas:null,emissive:i?0xffffff:0,emissiveIntensity:+!!i});e.userData={...r.userData,atlasEmissive:i},t.set(o,{meshes:[],material:e,tint:!1,atlasSlots:new Map,emissiveAttr:i})}let s=t.get(o);s.atlasSlots.set(r.map,a),s.meshes.push(e);continue}if(n instanceof E&&!n.map&&n.emissiveIntensity>0&&n.emissive.getHex()===n.color.getHex()&&!n.emissiveMap&&!n.transparent&&!n.vertexColors&&!n.normalMap&&!n.alphaMap&&!n.userData.finish&&!n.userData.organic){let r=`paintEm/`+n.side;if(!t.has(r)){let e=new E({side:n.side,vertexColors:!0,emissive:0xffffff,emissiveIntensity:1});e.userData={finish:`paint`,paintEmissive:!0},t.set(r,{meshes:[],material:e,tint:!0,emissiveAttr:!0})}t.get(r).meshes.push(e);continue}let o=r?`paint/`+n.side+`/`+n.shadowSide:n.uuid;if(!t.has(o)){let e=r?new E({side:n.side,shadowSide:n.shadowSide,vertexColors:!0}):n;r&&(e.userData.finish=`paint`),t.set(o,{meshes:[],material:e,tint:r})}t.get(o).meshes.push(e)}await Ds();let s=performance.now();for(let e of t.values())n.add(await kp(e)),performance.now()-s>16&&(await Ds(),s=performance.now());for(let e of o)n.add(e);return n.traverse(e=>{e instanceof R&&(e.castShadow=!e.material.transparent&&e.name!==`overcast`,e.receiveShadow=!0,e.matrixAutoUpdate=!1)}),n}var jp=-.5;new L(.66,.28,.19);var Mp=yt(-1e3).setGroup(Pe),Np=yt(!0),Pp={x:6.5,z:62},{sin:Fp,cos:Ip,abs:Lp,max:Rp,min:zp}=Math,Bp=new Map;function Vp(e,t,n,r,i){let a=n/r;for(let o=Math.floor(t-r-.7/a);o<=t+r+.7/a;o++)Bp.has(o)||Bp.set(o,[]),Bp.get(o).push([e,t,n,a,i])}for(let[e,t]of Cr.entries()){let n=An(611+e);for(let e=0;e<9;e++){let r=e/9*Math.PI*2+n()*.5,i=t.x+Math.cos(r)*(t.w*1.25+.35+n()*.7),a=t.z+Math.sin(r)*(t.l*1.15+.3+n()*.8);Lp(i)>5.5||(Vp(i,a,.45+n()*.5,.8+n()*1.1,(n()-.5)*.4),Vp(i+(n()-.5)*.8,a+(n()-.5)*1.4,.25+n()*.2,.4+n()*.4,(n()-.5)*.3))}}{let e=An(733);for(let t=0;t<22;t++){let n=(t%2?1:-1)*(e()<.5?4.6+e()*.8:1.2+e()*1.6),r=-55+110*e();Lp(r)>35.1&&Lp(n)<2.45+.6||Vp(n,r,.35+e()*.55,.7+e()*1.6,(e()-.5)*.3)}}function Hp(e,t){let n=Xe(t.x).greaterThan(Pp.x-.25).or(Xe(t.y).greaterThan(Pp.z-.5)),r=t.div(B(2*Pp.x,2*Pp.z)).add(.5);return ze(n,z(-.62),lt(e,r).r.sub(.5).mul(1.244))}Array.from({length:6},()=>new L(0,0,-10));var Up=new Me,Wp=new _e,Gp=new _e;function Kp(e){let t=e.geometry,n=e.material,r=t.index,i=t.attributes.position.array,a=r.count/3,o=r.array,s=new Uint32Array(1280),c=new Uint16Array(a);for(let e=0;e<a;e++){let t=o[e*3]*3,r=o[e*3+1]*3,l=o[e*3+2]*3,u=(i[t]+i[r]+i[l])/3,d=Math.min(i[t+2],i[r+2],i[l+2]),f=Math.max(i[t+2],i[r+2],i[l+2]),p=Math.max(0,Math.min(127,64-Math.floor((d+f)/8))),m=Math.max(i[t+1],i[r+1],i[l+1])<jp-.02,h=0;a>=5e4&&(h=u<-9.15?1:u<-6?2:u<0?3:u<6?4:u<9.15?5:6,m&&n.userData.finish===`paint`&&(h=u<0?7:8),f-d>9&&(h=9)),c[e]=h*128+p,s[c[e]]+=3}let l=o instanceof Uint16Array?new Uint16Array(o.length):new Uint32Array(o.length),u=new Uint32Array(s.length+1);for(let e=0;e<s.length;e++)u[e+1]=u[e]+s[e];let d=u.slice();for(let e=0;e<a;e++){let t=c[e],n=d[t];l[n]=o[3*e],l[n+1]=o[3*e+1],l[n+2]=o[3*e+2],d[t]+=3}let f=new ve(l,1),m=[],h=new L;for(let r=0;r<10;r++){let a=r*128;if(u[a]===u[a+128])continue;let o=new Te;o.attributes=t.attributes,o.setIndex(f);let c=[],d=new de;for(let e=a;e<a+128;e++){if(!s[e])continue;let t=new de,r=u[e],a=u[e+1];for(let e=r;e<a;e++)t.expandByPoint(h.fromArray(i,3*l[e]));n.userData.organic&&t.expandByScalar(.07),d.union(t),c.push({box:t,start:r,end:a})}o.boundingBox=d,o.boundingSphere=d.getBoundingSphere(new p),o.setDrawRange(u[a],u[a+128]-u[a]);let g=new R(o,n);g.castShadow=e.castShadow,g.receiveShadow=e.receiveShadow,g.matrixAutoUpdate=!1,m.push({mesh:g,box:d,spans:c})}return m}function qp(e){return e.max.y>=Mp.value&&Up.intersectsBox(e)}async function Jp(e){let t=[],n=[],r=[10,6,4].map(e=>{let t=new ne(.0105,.013,.0055,e);return t.setDrawRange(0,t.groups[2].start),t});for(let r of[...e.children]){if(!(r instanceof R))continue;if(r instanceof P){r.userData.studs&&(r.computeBoundingBox(),n.push(r));continue}let i=r.geometry;if(i.index&&i.index.count>24e3&&!r.material.transparent){e.remove(r);for(let n of Kp(r))e.add(n.mesh),t.push(n);i.index.count>18e4&&await Ds()}else{i.computeBoundingBox();let e=i.boundingBox.clone();r.material.userData.organic&&e.expandByScalar(.07),t.push({mesh:r,box:e,spans:[]})}}e.updateMatrixWorld(!0),e.matrixWorldAutoUpdate=!1,e.traverse(e=>{e instanceof R&&(e.matrixWorldAutoUpdate=!1)});for(let{mesh:e,box:n}of t){let t=e.material;e.frustumCulled=!1;let r=t.opts?.sourceMap;e.static=!(t.map?.userData.live||t.emissiveMap?.userData.live||r?.userData.live),t.transparent||(n.min.x>9.2||n.max.x<-9.2?e.renderOrder=3:t.userData.finish===`floor`||t.userData.finish===`edge`?e.renderOrder=-3:t.userData.finish===`paint`?e.renderOrder=n.max.y<-.5?1:-2:t.userData.organic&&(e.renderOrder=2))}return(e,i)=>{if(Wp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i?.scissorTest){let{x:e,y:t,z:n,w:r}=i.scissor,{width:a,height:o}=i;Gp.set(a/n,0,0,(a-2*e-n)/n,0,o/r,0,(2*t+r-o)/r,0,0,1,0,0,0,0,1),Wp.premultiply(Gp)}Up.setFromProjectionMatrix(Wp,ae,e.reversedDepth);let a=e.projectionMatrix.elements[5]*Math.max(1,(i?.height??1080)/1080),o=Mp.value<-500;for(let t of n){let n=t.boundingBox;if(t.visible=o&&qp(n),!t.visible)continue;let i=a/n.distanceToPoint(e.position);t.geometry=r[i>.23?0:i>.077?1:2]}for(let{mesh:e,box:n,spans:r}of t){if(e.visible=qp(n),!e.visible||!r.length)continue;let t=0,i=r.length-1;for(;t<=i&&!qp(r[t].box);)t++;if(t>i)e.visible=!1;else{for(;i>t&&!qp(r[i].box);)i--;e.geometry.setDrawRange(r[t].start,r[i].end-r[t].start)}}}}function Yp(e){let t=z(0);for(let n of Cr){let r=n.x-4*_l.x/_l.y,i=n.z-4*_l.z/_l.y,a=B(e.x.sub(r).div(n.w+1.2),e.z.sub(i).div(n.l+1.2));t=at(t,ot(1.9,.55,Ht(a)))}return t}var Xp=yt(0).setGroup(Pe);function Zp(e,t,n,r,i,a,o,s){let c=Xe(gt).toVar(),l=ze(c.x.greaterThan(.7),B(e.z,e.y.negate()),B(e.x,e.y.negate())),u=ze(c.y.greaterThan(.68),e.xz,l).toVar(),d=lt(i.erosion,u.mul(.143)).r.toVar(),f=lt(i.erosion,u.mul(.851)).rgb.toVar(),p=lt(i.erosion,u.mul(B(2.64,.149))).r.toVar(),m=lt(a,u.mul(.7)).r.toVar(),h=lt(i.moss,u.mul(.39)).rgb.mul(V(1.08,1.77,.94)),g=V(.098,.233,.019).mul(z(.26).add(f.r.mul(.85)).add(m.mul(2.24))),_=Ut(h,g,.43).toVar(),v=d.mul(.58).add(f.r.mul(.35)).add(p.mul(.26)).add(f.b.mul(.076)).add(.052).add(m.mul(.63)).toVar(),y=lt(i.erosion,u.mul(.151)).g.toVar(),b=t.toVar(),x=ot(.08,.52,r).toVar(),S=ot(.77,1.08,v.add(x.mul(.078))).toVar();if(o){let a=Xe(e.x),o=Yp(e),s=ot(.21,1.23,Xe(a.sub(5.6))).oneMinus().mul(.6).add(o.mul(.7)),c=Hp(i.bank,u).toVar(),l=ot(.015,.35,Xe(c)).oneMinus(),p=d.mul(.57).add(f.r.mul(.46)).add(m.mul(.69)).add(s.mul(.29)).add(l.mul(.31)),h=ot(.623,.851,p).mul(z(.18).add(o.mul(.82))),g=lt(i.litter,u.mul(.364)).rgb,v=V(.16,.15,.13).mul(z(.7).add(f.r.mul(.5))),x=Ut(Ut(v,_,o),g,ot(.7,.95,d).mul(.47).mul(o)),C=ot(-.022,.091,c),w=Ut(b.mul(1.27).mul(z(.57).add(f.r)),x,h.mul(z(1).sub(C.mul(.81)))).mul(z(1).sub(y.mul(.81))).toVar(),T=m.mul(.002).add(f.r.mul(.0014)).add(S.mul(85e-5)).sub(y.mul(.002)).add(h.mul(.006)).add(Ke(w,V(.3,.62,.08)).mul(.006)).sub(y.mul(.009)).mul(z(1).sub(C.mul(.7)));return r.mulAssign(z(.24).mul(S.oneMinus())),n.assign(.9),t.assign(w),T}let C=Xe(e.y),w=Pt(.68,c.y),T=ot(.05,.89,C).oneMinus(),E=lt(i.oxide,u.mul(B(.445,.42))).rgb.toVar(),D=ot(.47,.99,v),O=Ut(b,V(Ke(b,V(.26,.6,.14))),.43),k=ut(at(O,V(.001)),V(.84)).mul(V(.89,.93,.887)).toVar(),A=pt(z(.07).add(x.mul(.84)).add(Pt(2.8,e.y).mul(.26)),0,.89).toVar();s&&(S.mulAssign(.47),A.assign(.3),k.mulAssign(1.14));let j=Ut(V(.115,.124,.103).mul(m.mul(4).add(.5)),E,A),M=Ut(k,j,S.mul(.94)).mul(pt(z(.89).add(m.mul(.22)).add(f.r.mul(.26)).sub(D.mul(.35)).sub(y.mul(.25)),.14,1.05)),N=Yp(e),P=ot(.92,1.21,v.add(T.mul(.348)).add(w.mul(.141))),ee=Ut(_.mul(V(.3,.34,.3)),_,N),F=Ut(M,ee,P.mul(z(.45).add(N.mul(.49)))).toVar(),I=Xe(e.x),te=vt(I.sub(6),z(er).sub(I)),ne=ot(.002,.03,te);Kt(ne.greaterThan(0).and(e.y.lessThan(-1.07)),()=>{let t=Xe(I.sub(Xn)),n=Xe(t.sub(Zn)).lessThan(.083).and(e.y.greaterThan(-1.28)),r=V(0).toVar();Kt(n,()=>{let e=Ut(V(.17,.062,.019),V(.51,.24,.078),f.r.mul(.66).add(f.b.mul(.24)));r.assign(Ut(e,E,.48).mul(z(.74).add(m).add(d.mul(.24))))}).Else(()=>{let n=ot(.54,.87,f.r.mul(.66).add(d.mul(.41)).add(m.mul(.22))),i=Pt(Xe(Ge(e.z.div(.7)).sub(.5)),.2).mul(Pt(Xe(t.sub(Zn)),.33)),a=b.mul(V(1.47,1.34,1.14)),o=Ut(b.mul(V(1.37,1.01,.76)),E,.18).mul(z(.58).add(p.mul(.66)).add(f.b.mul(.16)));r.assign(Ut(Ut(a,o,i),_.mul(V(.84,1.17,.71)),n.mul(.72)))}),F.assign(Ut(F,r,ne))});let L=m.mul(.002).add(f.r.mul(.0014)).add(S.mul(85e-5)).sub(y.mul(.002));return r.mulAssign(z(.24).mul(S.oneMinus())),n.assign(pt(z(.66).add(f.r.mul(.27)).sub(x.mul(.14)),.47,1)),t.assign(F),L}function Qp(e,t){let n=ct(st),r=Jt(st),i=Tt(r,e),a=Tt(e,n),o=Ke(n,i),s=it(o).mul(i.mul(ct(t)).add(a.mul(Jt(t))));return bt(e.sub(s.div(at(Xe(o),1e-6))))}var $p={pl:{touch:{crouch:`Kucnij`,mute:`Wycisz`,restart:`Od początku`,perf:`Wydajność`,language:`Zmień język na angielski`,busFast:`Szybciej (autobus)`,busOff:`Wysiądź z autobusu`},canvas:"Stacje metra Świętokrzyska, Wilanowska i Młociny. Kliknij, aby zacząć. Rozglądaj się myszą. Do pociągu wsiada się przez otwarte drzwi: pociąg w kierunku Kabat jedzie na południe (ze stacji Młociny na Świętokrzyską, ze Świętokrzyskiej na Wilanowską), a pociąg w kierunku Młocin – na północ. Na Młocinach z przystanku 03 odjeżdżają autobusy 150 i 750 do Łomianek (z przystanku Łomianki-Szkoła strzałki prowadzą na ulicę Spokojną 19), a z przystanku 04 autobus 250 do pętli Kołłątaja. Do autobusu wsiada się przez otwarte drzwi, klawisz F przyspiesza jazdę, a E pozwala wysiąść. Klawisz E przy zaparkowanym samochodzie pozwala nim pojechać (WASD, spacja – hamulec). Kółko myszy przybliża widok. Klawisze: WASD – ruch, Shift – bieg, C – kucanie, R – od początku, M – mapa, N – wyciszenie, P – wydajność, ` – ukrycie paska sterowania, L – język, Esc – zwolnienie myszy.",title:e=>`Lychee Come Home · `+e,webgpu:`Nie można uruchomić WebGPU. Użyj przeglądarki obsługującej WebGPU i włącz akcelerację sprzętową.`,hdr:`Ta scena wymaga karty graficznej obsługującej renderowanie HDR.`,lost:`Podczas uruchamiania utracono połączenie z kartą graficzną. Odśwież stronę, aby spróbować ponownie.`,compression:`Do wyświetlania skompresowanych tekstur karta graficzna potrzebuje funkcji:`,load:`Nie udało się wczytać stacji. Odśwież stronę, aby spróbować ponownie.`},en:{touch:{crouch:`Crouch`,mute:`Mute`,restart:`Restart`,perf:`Stats`,language:`Switch language to Polish`,busFast:`Faster (bus)`,busOff:`Get off the bus`},canvas:"Świętokrzyska, Wilanowska and Młociny metro stations. Click to start. Look around with the mouse. Walk through the open doors of a train to ride it: trains to Kabaty run south (from Młociny to Świętokrzyska, from Świętokrzyska to Wilanowska), and trains to Młociny run north. At Młociny, buses 150 and 750 leave stand 03 for Łomianki (from the Łomianki-Szkoła stop, arrows lead to Spokojna 19), and bus 250 leaves stand 04 for the Kołłątaja loop. Walk through an open door to board, press F to speed up the ride and E to get off. Press E by a parked car to drive it (WASD, Space to brake). The mouse wheel zooms. Use WASD to move, Shift to run, C to crouch, R to restart, M for the map, N to mute, P to toggle stats, ` to hide the controls bar, L to switch language, and Esc to release the mouse.",title:e=>`Lychee Come Home · `+e,webgpu:`WebGPU could not start. Use a WebGPU-capable browser with hardware acceleration enabled.`,hdr:`This scene requires a GPU that supports HDR rendering.`,lost:`The graphics context was lost during startup. Reload the page to try again.`,compression:`Your GPU needs this feature to display compressed textures:`,load:`Could not load the station. Reload the page to try again.`}},em={language:`swietokrzyska.language`,ride:`swietokrzyska.rideUsed`,guide:`swietokrzyska.guideHidden`},tm=class extends Error{reason;detail;constructor(e,t=``,n){super(e+` `+t,{cause:n}),this.reason=e,this.detail=t}};function nm(){$l&&document.body.classList.add(`mobile`);let e=document.getElementById(`touchUI`),t=document.getElementById(`btnCrouch`),n=document.getElementById(`btnMute`),r=document.getElementById(`btnRestart`),i=document.getElementById(`btnPerf`),a=document.getElementById(`btnLanguage`),o=document.getElementById(`boardHint`),s=document.getElementById(`terminusHint`),c=e=>{let t=document.getElementById(e),[n,r]=[...t.querySelectorAll(`span`)];return(e,i)=>{t.classList.toggle(`show`,!!e),e&&(n.textContent!==e&&(n.textContent=e),r.textContent!==(i??e)&&(r.textContent=i??e))}},l=!1;try{l=localStorage.getItem(em.ride)===`1`}catch{}let u=document.getElementById(`loading`),d=u.querySelector(`.line`),f=$p.en,p,m,h=Tr[Ar()].name;u.querySelector(`strong`).textContent=h;function g(){f=document.documentElement.lang===`pl`?$p.pl:$p.en,t.setAttribute(`aria-label`,f.touch.crouch),n.setAttribute(`aria-label`,f.touch.mute),r.setAttribute(`aria-label`,f.touch.restart),i.setAttribute(`aria-label`,f.touch.perf),a.setAttribute(`aria-label`,f.touch.language),document.getElementById(`btnBusFast`).setAttribute(`aria-label`,f.touch.busFast),document.getElementById(`btnBusOff`).setAttribute(`aria-label`,f.touch.busOff),a.textContent=f===$p.pl?`EN`:`PL`,document.querySelector(`canvas`).setAttribute(`aria-label`,f.canvas),document.title=f.title(h),p&&(document.getElementById(`status`).textContent=p===`load`?f.load:[f[p.reason],p.detail].filter(Boolean).join(` `))}g(),window.addEventListener(`languagechange`,g);function _(){let e=document.documentElement.lang===`pl`?`en`:`pl`;document.documentElement.lang=e;try{localStorage.setItem(em.language,e)}catch{}g()}return a.onclick=_,{station(e){h=e,document.title=f.title(e)},ready(){e.setAttribute(`aria-hidden`,String(!$l)),document.body.classList.add(`ready`)},boardHint(e,t){if(t&&!l){l=!0;try{localStorage.setItem(em.ride,`1`)}catch{}}o.classList.toggle(`show`,e&&!l)},terminusHint(e){s.classList.toggle(`show`,e)},busHint:c(`busHint`),busCaption:c(`busCaption`),bindPerf(e){m=e,i.onclick=()=>{let t=e();i.setAttribute(`aria-pressed`,String(t))}},syncPerf(e){i.setAttribute(`aria-pressed`,String(e))},toggleLanguage:_,togglePerf(){let e=m?.();typeof e==`boolean`&&i.setAttribute(`aria-pressed`,String(e))},progress(e){d.style.setProperty(`--progress`,String(e/100)),d.setAttribute(`aria-valuenow`,String(Math.round(e)))},fail(e){p instanceof tm&&p.reason===`lost`||(p=e instanceof tm?e:`load`,u.classList.add(`failed`),g())}}}var rm,im,am,om={env:{emscripten_notify_memory_growth:function(e){am=new Uint8Array(im.exports.memory.buffer)}}},sm=class{init(){return rm||(rm=typeof fetch<`u`?fetch(`data:application/wasm;base64,`+cm).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,om)).then(this._init):WebAssembly.instantiate(Buffer.from(cm,`base64`),om).then(this._init),rm)}_init(e){im=e.instance,om.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!im)throw Error(`ZSTDDecoder: Await .init() before decoding.`);let n=e.byteLength,r=im.exports.malloc(n);am.set(e,r),t||=Number(im.exports.ZSTD_findDecompressedSize(r,n));let i=im.exports.malloc(t),a=im.exports.ZSTD_decompress(i,t,r,n),o=am.slice(i,i+a);return im.exports.free(r),im.exports.free(i),o}},cm=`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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ`;function lm(){return{vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null}}var um=class{constructor(e,t,n,r){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=r,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+2**32*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,r=0;for(;this._dataView.getUint8(this._offset)!==t&&r<e;)r++,this._offset++;return r<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,r)}};new Uint8Array([0]);var dm=[171,75,84,88,32,50,48,187,13,10,26,10];function fm(e){return new TextDecoder().decode(e)}function pm(e){let t=new Uint8Array(e.buffer,e.byteOffset,dm.length);if(t[0]!==dm[0]||t[1]!==dm[1]||t[2]!==dm[2]||t[3]!==dm[3]||t[4]!==dm[4]||t[5]!==dm[5]||t[6]!==dm[6]||t[7]!==dm[7]||t[8]!==dm[8]||t[9]!==dm[9]||t[10]!==dm[10]||t[11]!==dm[11])throw Error(`Missing KTX 2.0 identifier.`);let n=lm(),r=17*Uint32Array.BYTES_PER_ELEMENT,i=new um(e,dm.length,r,!0);n.vkFormat=i._nextUint32(),n.typeSize=i._nextUint32(),n.pixelWidth=i._nextUint32(),n.pixelHeight=i._nextUint32(),n.pixelDepth=i._nextUint32(),n.layerCount=i._nextUint32(),n.faceCount=i._nextUint32(),n.levelCount=i._nextUint32(),n.supercompressionScheme=i._nextUint32();let a=i._nextUint32(),o=i._nextUint32(),s=i._nextUint32(),c=i._nextUint32(),l=i._nextUint64(),u=i._nextUint64(),d=Math.max(n.levelCount,1)*3*8,f=new um(e,dm.length+r,d,!0);for(let t=0,r=Math.max(n.levelCount,1);t<r;t++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new um(e,a,o,!0);p._skip(4);let m=p._nextUint16(),h=p._nextUint16(),g=p._nextUint16(),_=p._nextUint16(),v={vendorId:m,descriptorType:h,versionNumber:g,colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},y=(_/4-6)/4;for(let e=0;e<y;e++){let t={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};t.channelType&64?(t.sampleLower=p._nextInt32(),t.sampleUpper=p._nextInt32()):(t.sampleLower=p._nextUint32(),t.sampleUpper=p._nextUint32()),v.samples[e]=t}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(v);let b=new um(e,s,c,!0);for(;b._offset<c;){let e=b._nextUint32(),t=b._scan(e),r=fm(t);if(n.keyValue[r]=b._nextUint8Array(e-t.byteLength-1),r.match(/^ktx/i)){let e=fm(n.keyValue[r]);n.keyValue[r]=e.substring(0,e.lastIndexOf(`\0`))}let i=e%4?4-e%4:0;b._skip(i)}if(u<=0)return n;let x=new um(e,l,u,!0),S=x._nextUint16(),C=x._nextUint16(),w=x._nextUint32(),T=x._nextUint32(),E=x._nextUint32(),D=x._nextUint32(),O=[];for(let e=0,t=Math.max(n.levelCount,1);e<t;e++)O.push({imageFlags:x._nextUint32(),rgbSliceByteOffset:x._nextUint32(),rgbSliceByteLength:x._nextUint32(),alphaSliceByteOffset:x._nextUint32(),alphaSliceByteLength:x._nextUint32()});let k=l+x._offset,A=k+w,j=A+T,M=j+E;return n.globalData={endpointCount:S,selectorCount:C,imageDescs:O,endpointsData:new Uint8Array(e.buffer,e.byteOffset+k,w),selectorsData:new Uint8Array(e.buffer,e.byteOffset+A,T),tablesData:new Uint8Array(e.buffer,e.byteOffset+j,E),extendedData:new Uint8Array(e.buffer,e.byteOffset+M,D)},n}var mm={COPY_DST:8,UNIFORM:64,STORAGE:128},hm={COPY_SRC:1,COPY_DST:2,TEXTURE_BINDING:4,STORAGE_BINDING:8},gm=`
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
`,_m=`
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
`,vm=`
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
`,ym=new WeakMap;function bm(e,t){let n=ym.get(e);if(n||(n={},ym.set(e,n)),!n[t]){let r=t===`bc5`?gm:t===`bc7`?_m:vm,i=e.createShaderModule({label:`bc-decode-${t}`,code:r});n[t]=e.createComputePipelineAsync({label:`bc-decode-${t}-pipe`,layout:`auto`,compute:{module:i,entryPoint:`main`}})}return n[t]}async function xm(e,t,n,r){let i=await bm(e,t),a=i.getBindGroupLayout(0);if(t===`bc6h`){let t=n[0],r=Math.max(1,t.width>>1),o=Math.max(1,t.height>>1),s=Math.ceil(t.width/4),c=e.createTexture({label:`bc6h-decoded-${r}x${o}`,size:[r,o,1],mipLevelCount:1,format:`rgba16float`,usage:hm.TEXTURE_BINDING|hm.STORAGE_BINDING}),l=e.createBuffer({size:t.data.byteLength,usage:mm.STORAGE|mm.COPY_DST});e.queue.writeBuffer(l,0,t.data);let u=e.createBuffer({size:16,usage:mm.UNIFORM|mm.COPY_DST});e.queue.writeBuffer(u,0,new Uint32Array([r,o,s,0]));let d=e.createBindGroup({layout:a,entries:[{binding:0,resource:{buffer:l}},{binding:1,resource:c.createView()},{binding:2,resource:{buffer:u}}]}),f=e.createCommandEncoder({label:`bc6h-decode`}),p=f.beginComputePass();return p.setPipeline(i),p.setBindGroup(0,d),p.dispatchWorkgroups(Math.ceil(r/8),Math.ceil(o/8),1),p.end(),e.queue.submit([f.finish()]),l.destroy(),u.destroy(),{gpuTexture:c,width:r,height:o,format:`rgba16float`,mipLevelCount:1}}let o=r&&n.length>1?1:0,s=n.slice(o),c=s[0].width,l=s[0].height,u=t===`bc7`,d=e.createTexture({label:`${t}-decoded-${c}x${l}`,size:[c,l,1],mipLevelCount:s.length,format:`rgba8unorm`,usage:hm.TEXTURE_BINDING|hm.STORAGE_BINDING|(u?hm.COPY_SRC:0)}),f=[],p=e.createCommandEncoder({label:`${t}-decode-chain`}),m=p.beginComputePass();m.setPipeline(i);for(let t=0;t<s.length;t++){let n=s[t],r=Math.ceil(n.width/4),i=e.createBuffer({size:n.data.byteLength,usage:mm.STORAGE|mm.COPY_DST});e.queue.writeBuffer(i,0,n.data);let o=e.createBuffer({size:16,usage:mm.UNIFORM|mm.COPY_DST});e.queue.writeBuffer(o,0,new Uint32Array([n.width,n.height,r,0])),f.push(i,o);let c=e.createBindGroup({layout:a,entries:[{binding:0,resource:{buffer:i}},{binding:1,resource:d.createView({baseMipLevel:t,mipLevelCount:1})},{binding:2,resource:{buffer:o}}]});m.setBindGroup(0,c),m.dispatchWorkgroups(Math.ceil(n.width/8),Math.ceil(n.height/8),1)}m.end();let h=d,g=`rgba8unorm`;if(u){let t=e.createTexture({label:`bc7-srgb-${c}x${l}`,size:[c,l,1],mipLevelCount:s.length,format:`rgba8unorm-srgb`,usage:hm.TEXTURE_BINDING|hm.COPY_DST});for(let e=0;e<s.length;e++){let n=s[e];p.copyTextureToTexture({texture:d,mipLevel:e},{texture:t,mipLevel:e},[n.width,n.height,1])}h=t,g=`rgba8unorm-srgb`}e.queue.submit([p.finish()]),h!==d&&d.destroy();for(let e of f)e.destroy();return{gpuTexture:h,width:c,height:l,format:g,mipLevelCount:s.length}}var Sm=new sm,Cm=new Map([[141,w],[143,xe],[146,we]]),wm=!0,Tm=null;function Em(e){wm=!eu&&e.hasFeature(`texture-compression-bc`),Tm=e.backend.device??null}async function Dm(e){let t=`./textures/`+e+`.ktx2`,[n]=await Promise.all([fetch(t).then(e=>{if(!e.ok)throw Error(`Cannot load `+t);return e.arrayBuffer()}),Sm.init()]),r=pm(new Uint8Array(n)),{pixelWidth:i,pixelHeight:a,vkFormat:o}=r,s=Cm.get(o);if(!s||r.supercompressionScheme!==2)throw Error(`Unsupported KTX2 format: `+e);let c=o===143,u=r.levels.map(({levelData:t,uncompressedByteLength:n},r)=>{let o=Math.max(1,i>>r),s=Math.max(1,a>>r),c=16*Math.ceil(o/4)*Math.ceil(s/4);if(n!==c)throw Error(`KTX2 block count mismatch: `+e);let l=Sm.decode(t,c);if(l.length!==c)throw Error(`KTX2 decompression failed: `+e);return{data:l,width:o,height:s}});if(!wm&&Tm){let t=await xm(Tm,o===141?`bc5`:c?`bc6h`:`bc7`,u,$l||!wm),n=new v(t.gpuTexture);n.image={width:t.width,height:t.height},n.name=e,n.colorSpace=c?re:o===146?S:``,n.wrapS=l,n.generateMipmaps=!1,n.flipY=!1,c?(n.minFilter=te,n.magFilter=te):(n.wrapT=l,n.minFilter=t.mipLevelCount>1?ye:te,n.magFilter=te,n.anisotropy=$l?4:8);let r=n.dispose.bind(n);return n.dispose=()=>{t.gpuTexture.destroy(),r()},n}let d=new le(u,i,a,s);return d.name=e,d.colorSpace=c?re:o===146?S:``,d.wrapS=l,c?d.minFilter=te:(d.wrapT=l,d.anisotropy=8),d.needsUpdate=!0,d}var Om={BC1:`BC1`,BC1_SRGB:`BC1_SRGB`,BC4:`BC4`,BC5:`BC5`,BC7:`BC7`,BC7_SRGB:`BC7_SRGB`,ASTC_4x4:`ASTC_4x4`,ASTC_4x4_SRGB:`ASTC_4x4_SRGB`,ETC2_RGB8:`ETC2_RGB8`,ETC2_RGB8_SRGB:`ETC2_RGB8_SRGB`,EAC_R11:`EAC_R11`},km={BC:`texture-compression-bc`,ASTC:`texture-compression-astc`,ETC2:`texture-compression-etc2`},Am={[km.BC]:[Om.BC1,Om.BC1_SRGB,Om.BC4,Om.BC5,Om.BC7,Om.BC7_SRGB],[km.ASTC]:[Om.ASTC_4x4,Om.ASTC_4x4_SRGB],[km.ETC2]:[Om.ETC2_RGB8,Om.ETC2_RGB8_SRGB,Om.EAC_R11]};function jm(e){if(!e||!e.features||typeof e.features.has!=`function`)throw TypeError(`detectCapabilities: adapter.features (Set-like) is required`);let t=t=>e.features.has(t),n=t(km.BC),r=t(km.ASTC),i=t(km.ETC2),a=[];return n&&a.push(...Am[km.BC]),r&&a.push(...Am[km.ASTC]),i&&a.push(...Am[km.ETC2]),{bc:n,astc:r,etc2:i,supportedFormats:a}}function Mm(e,t,n,r,i,a){if(n instanceof ImageData&&!a){if(t.format===`rg8unorm`){let a=n.data,o=new Uint8Array(r*i*2);for(let e=0;e<r*i;e++)o[e*2]=a[e*4],o[e*2+1]=a[e*4+1];e.queue.writeTexture({texture:t},o,{bytesPerRow:r*2},[r,i,1]);return}if(t.format===`r8unorm`){let a=n.data,o=new Uint8Array(r*i);for(let e=0;e<r*i;e++)o[e]=a[e*4];e.queue.writeTexture({texture:t},o,{bytesPerRow:r},[r,i,1]);return}e.queue.writeTexture({texture:t},n.data,{bytesPerRow:r*4},[r,i,1])}else e.queue.copyExternalImageToTexture({source:n,flipY:a},{texture:t},[r,i,1])}var Nm=256,Pm=32,Fm=/@binding\(3\)\s+var\s+\w+\s*:\s*sampler\s*;/,Im=256,Lm=8,Rm=2<<20;function zm(e,t,n){let r=Math.min(Lm,Math.max(1,Math.round(t/Rm))),i=Math.ceil(e/r/n)*n,a=[];for(let t=0;t<e;t+=i)a.push({y0:t,rows:Math.min(i,e-t)});return a}function Bm(e){let t=new Uint8Array(e);for(let n=0;n<e;n+=4096)t[n]=0;return t}var Vm=class{static requiredFeature=null;static async create(){if(typeof navigator>`u`||!navigator.gpu)throw Error(`WebGPU not available in this browser`);let e=await navigator.gpu.requestAdapter();if(!e)throw Error(`No WebGPU adapter`);let t=[];this.requiredFeature&&e.features.has(this.requiredFeature)&&t.push(this.requiredFeature),e.features.has(`shader-f16`)&&t.push(`shader-f16`),e.features.has(`timestamp-query`)&&t.push(`timestamp-query`);let n=await e.requestDevice({requiredFeatures:t});return new this({device:n,adapter:e,ownsDevice:!0})}device;adapter;ownsDevice;disableF16;_pipelineReady;_prepPipelineReady=null;_opaquePipelineReady=null;_opaqueUsesSampler=!1;_cachedSrcTex=null;_cachedSrcW=0;_cachedSrcH=0;_cachedSrcSource=null;_cachedSrcFlipY=!1;_cachedDst=null;_cachedStagings=[];_cachedParams=null;_lastParamsKey=null;_cachedBindGroups=[];_cachedBindGroupsPipeline=null;_cachedPrepPlanes=null;_cachedPrepBindGroup=null;_resourcesBusy=!1;_usesSampler=!1;_sampler=null;_chainSig=null;_chainTextures=[];_chainPrepPlanes=[];_chainPrepBindGroups=[];_chainParams=null;_chainBindGroups=[];_chainBandBindGroups=[];_chainDst=null;_chainStagings=[];_chainBusy=!1;constructor({device:e,adapter:t,ownsDevice:n=!1,disableF16:r=!1}){this.device=e,this.adapter=t,this.ownsDevice=n,this.disableF16=r,this._buildPipeline()}_buildPipeline(){let e=this.device,t=this._useF16,n=t?this.wgslSourceFastF16():this.wgslSource();this._usesSampler=Fm.test(n);let r=e.createShaderModule({label:`${this.label}-encoder${t?`-f16`:``}`,code:n});this._pipelineReady=e.createComputePipelineAsync({label:`${this.label}-encoder-pipeline${t?`-f16`:``}`,layout:`auto`,compute:{module:r,entryPoint:`encode`}});let i=this.wgslPrepSource();if(i){let t=e.createShaderModule({label:`${this.label}-prep`,code:i});this._prepPipelineReady=e.createComputePipelineAsync({label:`${this.label}-prep-pipeline`,layout:`auto`,compute:{module:t,entryPoint:`encode`}}),this._prepPipelineReady.catch(()=>{})}let a=t?this.wgslSourceOpaqueF16():null;if(a){this._opaqueUsesSampler=Fm.test(a);let t=e.createShaderModule({label:`${this.label}-encoder-opaque-f16`,code:a});this._opaquePipelineReady=e.createComputePipelineAsync({label:`${this.label}-encoder-opaque-pipeline-f16`,layout:`auto`,compute:{module:t,entryPoint:`encode`}}),this._opaquePipelineReady.catch(()=>{})}this._pipelineReady.catch(()=>{})}async _pipelineFor(e){return e&&this._opaquePipelineReady?{pipeline:await this._opaquePipelineReady,usesSampler:this._opaqueUsesSampler,isOpaque:!0}:{pipeline:await this._pipelineReady,usesSampler:this._usesSampler,isOpaque:!1}}async ready(){await this._pipelineReady,this._prepPipelineReady&&await this._prepPipelineReady,this._opaquePipelineReady&&await this._opaquePipelineReady}destroy(){if(this._cachedSrcTex?.destroy(),this._cachedPrepPlanes)for(let e of this._cachedPrepPlanes)e.destroy();this._cachedPrepPlanes=null,this._cachedPrepBindGroup=null,this._cachedDst?.destroy();for(let e of this._cachedStagings)e.destroy();this._cachedParams?.destroy(),this._cachedSrcTex=null,this._cachedSrcSource=null,this._cachedDst=null,this._cachedStagings=[],this._cachedParams=null,this._cachedBindGroups=[];for(let e of this._chainTextures)e.destroy();this._chainTextures=[];for(let e of this._chainPrepPlanes)for(let t of e)t.destroy();this._chainPrepPlanes=[],this._chainPrepBindGroups=[],this._chainParams?.destroy(),this._chainDst?.destroy();for(let e of this._chainStagings)e.destroy();this._chainParams=null,this._chainDst=null,this._chainStagings=[],this._chainBindGroups=[],this._chainBandBindGroups=[],this._chainSig=null,this.ownsDevice&&this.device.destroy()}get workgroupSize(){return[8,8,1]}get supportsSrgb(){return!0}get srcTextureFormat(){return`rgba8unorm`}wgslSourceFastF16(){return null}wgslSourceOpaqueF16(){return null}get _useF16(){return!this.disableF16&&this.wgslSourceFastF16()!==null&&this.device.features.has(`shader-f16`)}wgslPrepSource(){return null}prepPlanes(e,t){return[]}prepDispatch(e,t){return[e,t]}_createPrepPlanes(e,t){return this.prepPlanes(e,t).map((e,t)=>this.device.createTexture({label:`${this.label}-prep-${t}`,size:[e.width,e.height,1],format:e.format,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}))}_createPrepBindGroup(e,t,n,r,i=0){return this.device.createBindGroup({label:`${this.label}-prep-bg`,layout:e.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:n[0].createView()},{binding:2,resource:{buffer:r,offset:i,size:Pm}},{binding:3,resource:n[1].createView()}]})}get supportsSampling(){let e=this.constructor.requiredFeature;return!e||this.device.features.has(e)}async encodeToBytes(e,{flipY:t=!1,withGpuTime:n=!1,opaque:r=!1}={}){let i=this.device,a=e.width,o=e.height;if(!a||!o)throw Error(`${this.label}Encoder: source has no dimensions`);let s=a+3&-4,c=o+3&-4,l=s>>2,u=c>>2,d=l*u*this.bytesPerBlock,{pipeline:f,usesSampler:p}=await this._pipelineFor(r),m=this._prepPipelineReady?await this._prepPipelineReady:null,h=!this._resourcesBusy;h&&(this._resourcesBusy=!0);let g,_,v,y=[],b=[],x=null;try{let r=!0;h&&this._cachedSrcTex&&this._cachedSrcW===s&&this._cachedSrcH===c?(g=this._cachedSrcTex,r=!1):(g=i.createTexture({label:`${this.label}-src`,size:[s,c,1],format:this.srcTextureFormat,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}),h&&(this._cachedSrcTex?.destroy(),this._cachedSrcTex=g,this._cachedSrcW=s,this._cachedSrcH=c));let S=null,C=!1;if(m){if(h&&!r&&this._cachedPrepPlanes)S=this._cachedPrepPlanes;else if(S=this._createPrepPlanes(s,c),C=!0,h){if(this._cachedPrepPlanes)for(let e of this._cachedPrepPlanes)e.destroy();this._cachedPrepPlanes=S,this._cachedPrepBindGroup=null}else x=S}!r&&e instanceof ImageBitmap&&this._cachedSrcSource===e&&this._cachedSrcFlipY===t||Mm(i,g,e,a,o,t),h&&(this._cachedSrcSource=e instanceof ImageBitmap?e:null,this._cachedSrcFlipY=t);let w=!0;h&&this._cachedDst&&this._cachedDst.size>=d?(_=this._cachedDst,w=!1):(_=i.createBuffer({label:`${this.label}-dst`,size:d,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),h&&(this._cachedDst?.destroy(),this._cachedDst=_));let[T,E]=this.workgroupSize,D=zm(u,d,E),O=l*this.bytesPerBlock;for(let e=0;e<D.length;e++){let t=D[e].rows*O,n=h?this._cachedStagings[e]:void 0;(!n||n.size<t)&&(n=i.createBuffer({label:`${this.label}-staging-${e}`,size:t,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),h?(this._cachedStagings[e]?.destroy(),this._cachedStagings[e]=n):b.push(n)),y.push(n)}let k=new Uint32Array(Lm*Im/4);D.forEach((e,t)=>{k.set([l,u,a,o,e.y0],t*Im/4)});let A=`${l},${u},${a},${o},${D.length}`;h?(this._cachedParams||(this._cachedParams=i.createBuffer({label:`${this.label}-params`,size:Lm*Im,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this._lastParamsKey=null),v=this._cachedParams,this._lastParamsKey!==A&&(i.queue.writeBuffer(v,0,k),this._lastParamsKey=A)):(v=i.createBuffer({label:`${this.label}-params`,size:Lm*Im,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),i.queue.writeBuffer(v,0,k)),h&&(r||w||C||this._cachedBindGroupsPipeline!==f)&&(this._cachedBindGroups=[],this._cachedBindGroupsPipeline=f);let j=[];for(let e=0;e<D.length;e++){let t=h?this._cachedBindGroups[e]:void 0;if(!t){let n=[{binding:0,resource:S?S[0].createView():g.createView()},{binding:1,resource:{buffer:_}},{binding:2,resource:{buffer:v,offset:e*Im,size:Pm}}];S?n.push({binding:3,resource:S[1].createView()}):p&&(this._sampler??=i.createSampler({label:`${this.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),n.push({binding:3,resource:this._sampler})),t=i.createBindGroup({label:`${this.label}-bg-${e}`,layout:f.getBindGroupLayout(0),entries:n}),h&&(this._cachedBindGroups[e]=t)}j.push(t)}let M=h&&!C&&!r?this._cachedPrepBindGroup:null;m&&S&&!M&&(M=this._createPrepBindGroup(m,g.createView(),S,v),h&&(this._cachedPrepBindGroup=M));let N=n?this._createTiming():null,P=performance.now(),ee=[];for(let e=0;e<D.length;e++){let{y0:t,rows:n}=D[e],r=e===0,a=e===D.length-1,o=i.createCommandEncoder({label:`${this.label}-encode-${e}`});if(r&&m&&M){let e=o.beginComputePass(N?{timestampWrites:{querySet:N.querySet,beginningOfPassWriteIndex:0}}:void 0);e.setPipeline(m),e.setBindGroup(0,M);let[t,n]=this.prepDispatch(l,u);e.dispatchWorkgroups(Math.ceil(t/T),Math.ceil(n/E),1),e.end()}let s=N&&(r||a)?{querySet:N.querySet,...r&&!m?{beginningOfPassWriteIndex:0}:{},...a?{endOfPassWriteIndex:1}:{}}:void 0,c=o.beginComputePass(s?{timestampWrites:s}:void 0);c.setPipeline(f),c.setBindGroup(0,j[e]),c.dispatchWorkgroups(Math.ceil(l/T),Math.ceil(n/E),1),c.end(),o.copyBufferToBuffer(_,t*O,y[e],0,n*O),N&&a&&(o.resolveQuerySet(N.querySet,0,2,N.resolve,0),o.copyBufferToBuffer(N.resolve,0,N.staging,0,16)),i.queue.submit([o.finish()]),ee.push(y[e].mapAsync(GPUMapMode.READ,0,n*O))}let F=Bm(d);for(let e=0;e<D.length;e++){let{y0:t,rows:n}=D[e];await ee[e],F.set(new Uint8Array(y[e].getMappedRange(0,n*O)),t*O),y[e].unmap()}return{width:a,height:o,paddedWidth:s,paddedHeight:c,data:F,encodeMs:performance.now()-P,gpuMs:N?await this._readTimingMs(N):void 0}}finally{if(h)this._resourcesBusy=!1;else{g?.destroy(),_?.destroy();for(let e of b)e.destroy();if(v?.destroy(),x)for(let e of x)e.destroy()}}}async encodeMipChainToBytes(e,{withGpuTime:t=!1,opaque:n=!1}={}){let r=this.device;if(e.length===0)throw Error(`${this.label}Encoder: encodeMipChainToBytes needs at least one level`);let{pipeline:i,usesSampler:a,isOpaque:o}=await this._pipelineFor(n),s=this._prepPipelineReady?await this._prepPipelineReady:null,c=performance.now();e.forEach((e,t)=>{if(!e.width||!e.height)throw Error(`${this.label}Encoder: mip level ${t} has no dimensions`);if(e.data.length<e.width*e.height*4)throw Error(`${this.label}Encoder: mip level ${t} has ${e.data.length} bytes, expected ${e.width*e.height*4}`)});let{geoms:l,byteSpan:u,bands:d}=this._chainGeometry(e),f=l.map(e=>`${e.width}x${e.height}`).join()+(o?`|opaque`:``),p=!this._chainBusy;p&&(this._chainBusy=!0);let m,h,g,_,v,y,b,x=[],S=!1;try{let n=!0;if(p&&this._chainDst&&this._chainDst.size>=u?(b=this._chainDst,n=!1):(b=r.createBuffer({label:`${this.label}-chain-dst`,size:u,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),p&&(this._chainDst?.destroy(),this._chainDst=b)),p&&!n&&this._chainSig===f&&this._chainParams)m=this._chainTextures,_=this._chainParams,v=this._chainBindGroups,y=this._chainBandBindGroups,h=this._chainPrepPlanes,g=this._chainPrepBindGroups;else{let e=l.map((e,t)=>r.createTexture({label:`${this.label}-chain-src-${t}`,size:[e.paddedWidth,e.paddedHeight,1],format:`rgba8unorm`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING}));m=e,_=this._createChainParams(l,d),a&&(this._sampler??=r.createSampler({label:`${this.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}));let t=b,n=_,o=s?l.map(e=>this._createPrepPlanes(e.paddedWidth,e.paddedHeight)):[];h=o,g=s?l.map((t,r)=>this._createPrepBindGroup(s,e[r].createView(),o[r],n,r*Nm)):[];let c=(c,u)=>{let d=l[c],f=[{binding:0,resource:s?o[c][0].createView():e[c].createView()},{binding:1,resource:{buffer:t,offset:d.dstOffset,size:d.byteLen}},{binding:2,resource:{buffer:n,offset:u*Nm,size:Pm}}];return s?f.push({binding:3,resource:o[c][1].createView()}):a&&f.push({binding:3,resource:this._sampler}),r.createBindGroup({label:`${this.label}-chain-bg-${c}`,layout:i.getBindGroupLayout(0),entries:f})};if(v=l.map((e,t)=>c(t,t)),y=d.map((e,t)=>c(0,l.length+t)),p){for(let e of this._chainTextures)e.destroy();for(let e of this._chainPrepPlanes)for(let t of e)t.destroy();this._chainParams?.destroy(),this._chainTextures=m,this._chainPrepPlanes=o,this._chainPrepBindGroups=g,this._chainParams=_,this._chainBindGroups=v,this._chainBandBindGroups=y,this._chainSig=f}else S=!0}for(let t=0;t<e.length;t++){let n=e[t];r.queue.writeTexture({texture:m[t]},n.data,{bytesPerRow:n.width*4},[n.width,n.height,1])}return await this._submitChainAndRead(i,l,u,d,v,y,b,p,x,t,c,s&&g?{pipeline:s,bindGroups:g}:null)}finally{p?this._chainBusy=!1:b?.destroy();for(let e of x)e.destroy();if(S){if(m)for(let e of m)e.destroy();if(h)for(let e of h)for(let t of e)t.destroy();_?.destroy()}}}async encodeMipChainFromTexture(e,{withGpuTime:t=!1,opaque:n=!1}={}){let r=this.device,{pipeline:i,usesSampler:a}=await this._pipelineFor(n),o=this._prepPipelineReady?await this._prepPipelineReady:null,s=performance.now(),c=[];for(let t=0;t<e.mipLevelCount;t++)c.push({width:Math.max(1,e.width>>t),height:Math.max(1,e.height>>t)});let{geoms:l,byteSpan:u,bands:d}=this._chainGeometry(c),f=!this._chainBusy;f&&(this._chainBusy=!0);let p,m=[],h,g=null;try{f&&this._chainDst&&this._chainDst.size>=u?p=this._chainDst:(p=r.createBuffer({label:`${this.label}-chain-dst`,size:u,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),f&&(this._chainDst?.destroy(),this._chainDst=p,this._chainSig=null)),h=this._createChainParams(l,d),a&&(this._sampler??=r.createSampler({label:`${this.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}));let n=p,c=h;g=o?l.map(e=>this._createPrepPlanes(e.paddedWidth,e.paddedHeight)):null;let _=g,v=o&&_?l.map((t,n)=>this._createPrepBindGroup(o,e.createView({baseMipLevel:n,mipLevelCount:1}),_[n],c,n*Nm)):null,y=(t,o)=>{let s=l[t],u=[{binding:0,resource:_?_[t][0].createView():e.createView({baseMipLevel:t,mipLevelCount:1})},{binding:1,resource:{buffer:n,offset:s.dstOffset,size:s.byteLen}},{binding:2,resource:{buffer:c,offset:o*Nm,size:Pm}}];return _?u.push({binding:3,resource:_[t][1].createView()}):a&&u.push({binding:3,resource:this._sampler}),r.createBindGroup({label:`${this.label}-chain-bg-${t}`,layout:i.getBindGroupLayout(0),entries:u})},b=l.map((e,t)=>y(t,t)),x=d.map((e,t)=>y(0,l.length+t));return await this._submitChainAndRead(i,l,u,d,b,x,p,f,m,t,s,o&&v?{pipeline:o,bindGroups:v}:null)}finally{f?this._chainBusy=!1:p?.destroy();for(let e of m)e.destroy();if(h?.destroy(),g)for(let e of g)for(let t of e)t.destroy()}}_chainGeometry(e){let t=0,n=e.map(({width:e,height:n})=>{let r=e+3&-4,i=n+3&-4,a=r>>2,o=i>>2,s=a*o*this.bytesPerBlock,c=t;return t=Math.ceil((t+s)/Nm)*Nm,{width:e,height:n,paddedWidth:r,paddedHeight:i,blocksX:a,blocksY:o,byteLen:s,dstOffset:c}}),r=n[n.length-1],i=n[0];return{geoms:n,byteSpan:r.dstOffset+r.byteLen,bands:zm(i.blocksY,i.byteLen,this.workgroupSize[1])}}_createChainParams(e,t){let n=e.length+t.length,r=this.device.createBuffer({label:`${this.label}-chain-params`,size:n*Nm,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),i=new Uint32Array(n*Nm/4);e.forEach((e,t)=>i.set([e.blocksX,e.blocksY,e.width,e.height,0],t*Nm/4));let a=e[0];return t.forEach((t,n)=>i.set([a.blocksX,a.blocksY,a.width,a.height,t.y0],(e.length+n)*Nm/4)),this.device.queue.writeBuffer(r,0,i),r}async _submitChainAndRead(e,t,n,r,i,a,o,s,c,l,u,d=null){let f=this.device,p=l?this._createTiming():null,[m,h]=this.workgroupSize,g=t[0],_=g.blocksX*this.bytesPerBlock,v=r.map((e,t)=>{let i=g.dstOffset+e.y0*_;return{start:i,len:(t===r.length-1?n:i+e.rows*_)-i}}),y=v.map(({len:e},t)=>{let n=s?this._chainStagings[t]:void 0;return(!n||n.size<e)&&(n=f.createBuffer({label:`${this.label}-chain-staging-${t}`,size:e,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),s?(this._chainStagings[t]?.destroy(),this._chainStagings[t]=n):c.push(n)),n}),b=[];for(let n=0;n<r.length;n++){let s=n===0,c=n===r.length-1,l=f.createCommandEncoder({label:`${this.label}-encode-chain-${n}`});if(s&&d){let e=l.beginComputePass(p?{timestampWrites:{querySet:p.querySet,beginningOfPassWriteIndex:0}}:void 0);e.setPipeline(d.pipeline);for(let n=0;n<t.length;n++){let r=t[n];e.setBindGroup(0,d.bindGroups[n]);let[i,a]=this.prepDispatch(r.blocksX,r.blocksY);e.dispatchWorkgroups(Math.ceil(i/m),Math.ceil(a/h),1)}e.end()}let u=p&&(s||c)?{querySet:p.querySet,...s&&!d?{beginningOfPassWriteIndex:0}:{},...c?{endOfPassWriteIndex:1}:{}}:void 0,_=l.beginComputePass(u?{timestampWrites:u}:void 0);if(_.setPipeline(e),_.setBindGroup(0,a[n]),_.dispatchWorkgroups(Math.ceil(g.blocksX/m),Math.ceil(r[n].rows/h),1),c)for(let e=1;e<t.length;e++){let n=t[e];_.setBindGroup(0,i[e]),_.dispatchWorkgroups(Math.ceil(n.blocksX/m),Math.ceil(n.blocksY/h),1)}_.end(),l.copyBufferToBuffer(o,v[n].start,y[n],0,v[n].len),p&&c&&(l.resolveQuerySet(p.querySet,0,2,p.resolve,0),l.copyBufferToBuffer(p.resolve,0,p.staging,0,16)),f.queue.submit([l.finish()]),b.push(y[n].mapAsync(GPUMapMode.READ,0,v[n].len))}let x=t.map(e=>({width:e.width,height:e.height,paddedWidth:e.paddedWidth,paddedHeight:e.paddedHeight,data:Bm(e.byteLen)}));for(let e=0;e<r.length;e++){let{start:n,len:i}=v[e];await b[e];let a=y[e].getMappedRange(0,i);if(e<r.length-1)x[0].data.set(new Uint8Array(a),n-g.dstOffset);else{let e=g.dstOffset+g.byteLen-n;x[0].data.set(new Uint8Array(a,0,e),n-g.dstOffset);for(let e=1;e<t.length;e++){let r=t[e];x[e].data.set(new Uint8Array(a,r.dstOffset-n,r.byteLen))}}y[e].unmap()}return{levels:x,encodeMs:performance.now()-u,gpuMs:p?await this._readTimingMs(p):void 0}}_createTiming(){let e=this.device;return e.features.has(`timestamp-query`)?{querySet:e.createQuerySet({type:`timestamp`,count:2}),resolve:e.createBuffer({label:`${this.label}-ts-resolve`,size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),staging:e.createBuffer({label:`${this.label}-ts-staging`,size:16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ})}:null}async _readTimingMs(e){await e.staging.mapAsync(GPUMapMode.READ);let[t,n]=new BigUint64Array(e.staging.getMappedRange().slice(0));if(e.staging.unmap(),e.staging.destroy(),e.resolve.destroy(),e.querySet.destroy(),n!==void 0&&t!==void 0&&n>t)return Number(n-t)/1e6}},Hm=`// BC1 (DXT1) compute shader encoder.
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
`,Um=`// bc1 encoder — f16 variant (requires the shader-f16 feature).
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
`,Wm=class extends Vm{static requiredFeature=km.BC;static textureFormats=[Om.BC1,Om.BC1_SRGB];get label(){return`bc1`}get bytesPerBlock(){return 8}get supportsSrgb(){return!0}wgslSource(){return Hm}wgslSourceFastF16(){return Um}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`bc1-rgba-unorm-srgb`:`bc1-rgba-unorm`}},Gm=`// BC4 (RGTC1) compute shader encoder.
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
`,Km=`// bc4 "fast" encoder — f16 variant (requires the shader-f16 feature).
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
`,qm=class extends Vm{static requiredFeature=km.BC;static textureFormats=[Om.BC4];get label(){return`bc4`}get bytesPerBlock(){return 8}get supportsSrgb(){return!1}get srcTextureFormat(){return`r8unorm`}wgslSource(){return Gm}wgslSourceFastF16(){return Km}gpuTextureFormat(){return`bc4-r-unorm`}},Jm=`// BC5 (RGTC2) compute shader encoder.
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
`,Ym=`// bc5 "fast" encoder — f16 variant (requires the shader-f16 feature).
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
`,Xm=class extends Vm{static requiredFeature=km.BC;static textureFormats=[Om.BC5];get label(){return`bc5`}get bytesPerBlock(){return 16}get supportsSrgb(){return!1}get srcTextureFormat(){return`rg8unorm`}wgslSource(){return Jm}wgslSourceFastF16(){return Ym}gpuTextureFormat(){return`bc5-rg-unorm`}},Zm=`// BC7 (BPTC) compute shader encoder — modes 6 and 4.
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
`,Qm=`// bc7 encoder — f16 variant (requires the shader-f16 feature). The host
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
`,$m=class extends Vm{static requiredFeature=km.BC;static textureFormats=[Om.BC7,Om.BC7_SRGB];get label(){return`bc7`}get bytesPerBlock(){return 16}get supportsSrgb(){return!0}wgslSource(){return Zm}wgslSourceFastF16(){return Qm}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`bc7-rgba-unorm-srgb`:`bc7-rgba-unorm`}},eh=`// ASTC 4×4 LDR compute shader encoder.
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
`,th=`// astc4x4 encoder — f16 variant (requires the shader-f16 feature). Same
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
`,nh=`// astc4x4 encoder for OPAQUE sources — f16 (requires the shader-f16 feature).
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
`,rh=class extends Vm{static requiredFeature=km.ASTC;static textureFormats=[Om.ASTC_4x4,Om.ASTC_4x4_SRGB];get label(){return`astc4x4`}get bytesPerBlock(){return 16}get supportsSrgb(){return!0}wgslSource(){return eh}wgslSourceFastF16(){return th}wgslSourceOpaqueF16(){return nh}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`astc-4x4-unorm-srgb`:`astc-4x4-unorm`}},ih=`// ETC2 RGB8 compute shader encoder.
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
`,ah=`// ETC2 RGB8 compute shader encoder.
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
`,oh=class extends Vm{static requiredFeature=km.ETC2;static textureFormats=[Om.ETC2_RGB8,Om.ETC2_RGB8_SRGB];get label(){return`etc2`}get bytesPerBlock(){return 8}get supportsSrgb(){return!0}wgslSource(){return ih}wgslSourceFastF16(){return ah}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`etc2-rgb8unorm-srgb`:`etc2-rgb8unorm`}},sh=`// EAC R11 (unsigned) compute shader encoder — f32 module.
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
`,ch=`// EAC R11 (unsigned) compute shader encoder — EXACT-VALUE f16 module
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
`,lh=class extends Vm{static requiredFeature=km.ETC2;static textureFormats=[Om.EAC_R11];get label(){return`eac-r11`}get bytesPerBlock(){return 8}get supportsSrgb(){return!1}get srcTextureFormat(){return`r8unorm`}wgslSource(){return sh}wgslSourceFastF16(){return ch}gpuTextureFormat(){return`eac-r11unorm`}};function uh(e,t,n={}){let{colorSpace:r=`srgb`,preferredFormat:i,quality:a=`high`}=n,o=r===`srgb`&&t!==`singleChannel`,s=jm(e),c={format:o?Om.BC1_SRGB:Om.BC1,encoderClass:Wm,astcNormalRemap:!1},l={format:o?Om.ETC2_RGB8_SRGB:Om.ETC2_RGB8,encoderClass:oh,astcNormalRemap:!1};if(i===`bc1`){if(t!==`color`)console.warn(`[gputex] preferredFormat 'bc1' ignored for hint '${t}' \u2014 BC1 is for opaque colour: it has no real alpha channel and is unsuitable for normal maps and single-channel data.`);else if(s.bc)return c}if(a===`low`&&t===`color`){if(s.bc)return c;if(s.etc2)return l}if(t===`singleChannel`){if(s.bc)return{format:Om.BC4,encoderClass:qm,astcNormalRemap:!1};if(s.etc2)return{format:Om.EAC_R11,encoderClass:lh,astcNormalRemap:!1}}return s.bc?t===`normal`?{format:Om.BC5,encoderClass:Xm,astcNormalRemap:!1}:{format:o?Om.BC7_SRGB:Om.BC7,encoderClass:$m,astcNormalRemap:!1}:s.astc?{format:o?Om.ASTC_4x4_SRGB:Om.ASTC_4x4,encoderClass:rh,astcNormalRemap:t===`normal`}:s.etc2&&t===`color`?l:{format:null,encoderClass:null,astcNormalRemap:!1}}function dh(e,t){return 32-Math.clz32(Math.max(e,t))}var fh=`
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
`,ph=new WeakMap;function mh(e){let t=ph.get(e);return t||(t=e.createComputePipelineAsync({label:`gputex-mipgen-pipeline`,layout:`auto`,compute:{module:e.createShaderModule({label:`gputex-mipgen`,code:fh}),entryPoint:`downsample`}}),ph.set(e,t),t.catch(()=>ph.delete(e))),t}async function hh(e,t,{flipY:n=!1}={}){let r=t.width,i=t.height;if(!r||!i)throw Error(`generateGpuMipChain: source has no dimensions`);let a=dh(r,i),o=e.createTexture({label:`gputex-mip-chain`,size:[r,i,1],format:`rgba8unorm`,mipLevelCount:a,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING});e.queue.copyExternalImageToTexture({source:t,flipY:n},{texture:o},[r,i,1]);let s=await mh(e),c=e.createCommandEncoder({label:`gputex-mipgen`}),l=c.beginComputePass();l.setPipeline(s);for(let t=0;t+1<a;t++){let n=e.createBindGroup({label:`gputex-mipgen-bg-${t}`,layout:s.getBindGroupLayout(0),entries:[{binding:0,resource:o.createView({baseMipLevel:t,mipLevelCount:1})},{binding:1,resource:o.createView({baseMipLevel:t+1,mipLevelCount:1})}]});l.setBindGroup(0,n);let a=Math.max(1,r>>t+1),c=Math.max(1,i>>t+1);l.dispatchWorkgroups(Math.ceil(a/8),Math.ceil(c/8),1)}return l.end(),e.queue.submit([c.finish()]),o}Om.BC1,Om.BC1_SRGB,Om.BC4,Om.BC5,Om.BC7,Om.BC7_SRGB,Om.ASTC_4x4,Om.ASTC_4x4_SRGB,Om.ETC2_RGB8,Om.ETC2_RGB8_SRGB,Om.EAC_R11,Om.BC1_SRGB,Om.BC7_SRGB,Om.ASTC_4x4_SRGB,Om.ETC2_RGB8_SRGB;var gh=[`map`,`emissiveMap`,`roughnessMap`,`metalnessMap`,`aoMap`,`alphaMap`],_h=256,vh=20,yh=`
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
`,bh={COPY_SRC:4,COPY_DST:8,UNIFORM:64,STORAGE:128},xh={COPY_DST:2,TEXTURE_BINDING:4,RENDER_ATTACHMENT:16},Sh=null,Ch=new Map,wh=null,Th=null,Eh=null;function Dh(e){return e.backend.device??null}function Oh(e,t){let n=Ch.get(t);return n||(n=new t({device:e,ownsDevice:!1}),Ch.set(t,n)),n}function kh(e){if(!wh){let t=e.createShaderModule({label:`gputex-repack256`,code:yh});wh=e.createComputePipelineAsync({label:`gputex-repack256-pipeline`,layout:`auto`,compute:{module:t,entryPoint:`main`}})}return wh}function Ah(e){let t=Dh(e);if(!t)return Promise.resolve();Sh=t;let n=[kh(t)];for(let{hint:e,colorSpace:r}of[{hint:`color`,colorSpace:`srgb`},{hint:`colorWithAlpha`,colorSpace:`srgb`},{hint:`singleChannel`,colorSpace:`linear`}]){let i=uh(t,e,{colorSpace:r,quality:`high`});i.encoderClass&&n.push(Oh(t,i.encoderClass).ready())}return Promise.allSettled(n).then(()=>void 0)}async function jh(){let e=Sh;Sh=null,wh=null;try{e?.queue&&await e.queue.onSubmittedWorkDone()}catch{}for(let e of Ch.values())e.destroy();Ch.clear(),Th?.destroy(),Th=null,Eh?.destroy(),Eh=null}function Mh(e,t){t.wrapS=e.wrapS,t.wrapT=e.wrapT,t.anisotropy=e.anisotropy,t.repeat.copy(e.repeat),t.offset.copy(e.offset),t.center.copy(e.center),t.rotation=e.rotation,t.matrixAutoUpdate=e.matrixAutoUpdate,t.name=e.name}function Nh(e,t,n,r){return t&&t.size>=n?t:(t?.destroy(),e.createBuffer({label:r,size:n,usage:bh.STORAGE|bh.COPY_SRC}))}async function Ph(e,t,n,r,i,a,o){let s=n.width,c=n.height,l;a?l=await hh(e,n,{flipY:i}):(l=e.createTexture({label:`gputex-src-0`,size:[s,c,1],format:`rgba8unorm`,mipLevelCount:1,usage:xh.COPY_DST|xh.RENDER_ATTACHMENT|xh.TEXTURE_BINDING}),e.queue.copyExternalImageToTexture({source:n,flipY:i},{texture:l},[s,c,1]));let u=null,d=null,f=null;try{let{pipeline:n,usesSampler:i}=await t._pipelineFor(o),a=t._prepPipelineReady?await t._prepPipelineReady:null,p=[];for(let e=0;e<l.mipLevelCount;e++)p.push({width:Math.max(1,s>>e),height:Math.max(1,c>>e)});let{geoms:m,byteSpan:h,bands:g}=t._chainGeometry(p);Th=Nh(e,Th,h,`gputex-gpu-dst`);let _=Th;u=t._createChainParams(m,g),i&&(t._sampler??=e.createSampler({label:`${t.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`})),f=a?m.map(e=>t._createPrepPlanes(e.paddedWidth,e.paddedHeight)):null;let v=a&&f?m.map((e,n)=>t._createPrepBindGroup(a,l.createView({baseMipLevel:n,mipLevelCount:1}),f[n],u,n*_h)):null,y=(r,a)=>{let o=m[r],s=[{binding:0,resource:f?f[r][0].createView():l.createView({baseMipLevel:r,mipLevelCount:1})},{binding:1,resource:{buffer:_,offset:o.dstOffset,size:o.byteLen}},{binding:2,resource:{buffer:u,offset:a*_h,size:vh}}];return f?s.push({binding:3,resource:f[r][1].createView()}):i&&s.push({binding:3,resource:t._sampler}),e.createBindGroup({label:`${t.label}-gpu-bg-${r}`,layout:n.getBindGroupLayout(0),entries:s})},b=m.map((e,t)=>y(t,t)),x=g.map((e,t)=>y(0,m.length+t)),S=0,C=m.map((e,n)=>{let r=e.blocksX*t.bytesPerBlock,i=!!(r&255),a=i?r+255&-256:r,o=i?S:e.dstOffset;return i&&(S+=a*e.blocksY),{level:n,width:e.paddedWidth,height:e.paddedHeight,blocksY:e.blocksY,rowBytes:r,alignedRowBytes:a,srcOffset:e.dstOffset,alignedOffset:o,needsRepack:i}}),w=C.filter(e=>e.needsRepack),T=null,E=[];if(w.length>0){T=await kh(e),Eh=Nh(e,Eh,S,`gputex-gpu-aligned`),d=e.createBuffer({label:`gputex-repack-params`,size:w.length*_h,usage:bh.UNIFORM|bh.COPY_DST});let t=new Uint32Array(w.length*_h/4);w.forEach((e,n)=>{t.set([e.srcOffset>>3,e.alignedOffset>>3,e.rowBytes>>3,e.alignedRowBytes>>3,e.blocksY],n*_h/4)}),e.queue.writeBuffer(d,0,t);let n=T.getBindGroupLayout(0);E=w.map((t,r)=>e.createBindGroup({label:`gputex-repack-bg-${r}`,layout:n,entries:[{binding:0,resource:{buffer:_}},{binding:1,resource:{buffer:Eh}},{binding:2,resource:{buffer:d,offset:r*_h,size:vh}}]}))}let D=e.createTexture({label:`gputex-${r}-${s}x${c}`,size:[s,c,1],mipLevelCount:m.length,format:r,usage:xh.TEXTURE_BINDING|xh.COPY_DST}),[O,k]=t.workgroupSize,A=m[0];for(let r=0;r<g.length;r++){let i=r===0,o=r===g.length-1,s=e.createCommandEncoder({label:`gputex-gpu-chain-${r}`});if(i&&a&&v){let e=s.beginComputePass();e.setPipeline(a);for(let n=0;n<m.length;n++){let r=m[n];e.setBindGroup(0,v[n]);let[i,a]=t.prepDispatch(r.blocksX,r.blocksY);e.dispatchWorkgroups(Math.ceil(i/O),Math.ceil(a/k),1)}e.end()}let c=s.beginComputePass();if(c.setPipeline(n),c.setBindGroup(0,x[r]),c.dispatchWorkgroups(Math.ceil(A.blocksX/O),Math.ceil(g[r].rows/k),1),o)for(let e=1;e<m.length;e++){let t=m[e];c.setBindGroup(0,b[e]),c.dispatchWorkgroups(Math.ceil(t.blocksX/O),Math.ceil(t.blocksY/k),1)}if(c.end(),o){if(T&&w.length>0){let e=s.beginComputePass();e.setPipeline(T);for(let t=0;t<w.length;t++){let n=w[t];e.setBindGroup(0,E[t]),e.dispatchWorkgroups(Math.ceil((n.rowBytes>>3)/8),Math.ceil(n.blocksY/8),1)}e.end()}for(let e of C)s.copyBufferToTexture({buffer:e.needsRepack?Eh:_,offset:e.alignedOffset,bytesPerRow:e.alignedRowBytes,rowsPerImage:e.blocksY},{texture:D,mipLevel:e.level},[e.width,e.height,1])}e.queue.submit([s.finish()])}return{gpuTexture:D,bytes:m.reduce((e,t)=>e+t.byteLen,0)}}finally{if(l.destroy(),u?.destroy(),d?.destroy(),f)for(let e of f)for(let t of e)t.destroy()}}async function Fh(e,t=[]){let n=Sh;if(!n)return;let r=new Map,i=e=>{let t=r.get(e);return t||(t={texture:e,refs:[],appliers:[],needsAlpha:!1},r.set(e,t)),t};for(let t of e)t.traverse(e=>{if(!(e instanceof R))return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)if(e instanceof E)for(let t of gh){let n=e[t];if(!(n instanceof he))continue;let r=i(n);r.refs.push({material:e,slot:t}),(t===`alphaMap`||t===`map`&&(e.transparent||e.alphaTest>0||e.alphaToCoverage||e.aoMap===n))&&(r.needsAlpha=!0)}});for(let e of t){let t=i(e.texture);t.explicitHint=e.hint,t.explicitColorSpace=e.colorSpace,t.appliers.push(e.apply)}let a=0;for(let e of r.values()){let t=e.texture;if(t.userData.live)continue;let r=t.image;if(!r||typeof r.width!=`number`||typeof r.height!=`number`)continue;let{width:i,height:o}=r;if(i<16||o<16||i%4!=0||o%4!=0)continue;let s=e.explicitHint??(e.needsAlpha?`colorWithAlpha`:`color`),c=e.explicitColorSpace??(t.colorSpace===`srgb`?`srgb`:`linear`),l=uh(n,s,{colorSpace:c,quality:`high`});if(!l.format||!l.encoderClass)continue;let u=Oh(n,l.encoderClass);if(!u.supportsSampling)continue;let d=c===`srgb`&&u.supportsSrgb,f=u.gpuTextureFormat({colorSpace:d?`srgb`:`linear`}),p=t.generateMipmaps!==!1,m,h;try{({gpuTexture:m,bytes:h}=await Ph(n,u,r,f,t.flipY,p,s===`color`))}catch(e){console.warn(`[compress] GPU-direct compression failed, keeping RGBA8:`,e);continue}let g=new v(m);g.image={width:i,height:o},g.colorSpace=c===`srgb`&&u.supportsSrgb?S:re,g.minFilter=p?ye:te,g.magFilter=te,g.generateMipmaps=!1,g.flipY=!1,Mh(t,g),g.userData.gputexFormat=l.format,g.userData.compressedBytes=h;let _=g.dispose.bind(g);g.dispose=()=>{m.destroy(),_()};for(let{material:t,slot:n}of e.refs)t[n]=g;for(let t of e.appliers)t(g);t.dispose(),r.width=0,r.height=0,a+=i*o,a>=1048576&&(a=0,await Ds())}}function Ih(e,t,n=[]){let r=e.backend,i=new Set(n),a=new Set;for(let e of t)e.traverse(e=>{if(!(e instanceof R))return;e.geometry&&a.add(e.geometry);let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t){if(!e)continue;for(let t of Object.values(e))t&&t.isTexture&&i.add(t);let t=e.opts;if(t)for(let e of Object.values(t))e&&e.isTexture&&i.add(e)}});for(let e of a){!e.boundingSphere&&e.attributes.position&&e.computeBoundingSphere();for(let t of[...Object.values(e.attributes),e.index]){if(!t||!(`array`in t)||!t.array||t.array.byteLength===0||t.usage===35048)continue;let e=r.getBufferAttribute(t);r.get(e)?.buffer&&(t.array=new t.array.constructor(0))}}for(let e of i)if(r.get(e)?.texture){if(e instanceof le&&Array.isArray(e.mipmaps))for(let t of e.mipmaps)t.data&&t.data.byteLength>0&&(t.data=new Uint8Array);else if(e instanceof c||e instanceof Ae){let t=e.image?.data;if(t&&t.byteLength>0){let n=t.constructor;e.image.data=new n(0)}}}}var Lh=72,Rh=172,zh=26,Bh=200;function Vh(e,t){let n=document.getElementById(`perf`),r=document.getElementById(`perfFps`),i=document.getElementById(`perfMode`),a=document.getElementById(`perfFrame`),o=document.getElementById(`perfGpu`),s=document.getElementById(`perfCpu`),c=document.getElementById(`perfDraws`),l=document.getElementById(`perfHeapRow`),u=document.getElementById(`perfHeap`),d=document.getElementById(`perfRes`),f=document.getElementById(`perfRef60`),p=document.getElementById(`perfFill`),m=document.getElementById(`perfLine`),h=e.backend,g=!!h.trackTimestamp,_=performance.memory;_||(l.hidden=!0,u.hidden=!0);let v=t,y=!1,b=!0,x=0,S=0,C=0,w=0,T=0,E=0,D=null,O=!1,k=0,A=0,j=new Float32Array(Lh),M=0,N=0;function P(){document.body.classList.toggle(`perf`,v),n.setAttribute(`aria-hidden`,String(!v)),g&&(h.trackTimestamp=v),v||(w=0,T=0,E=0,S=0)}P();function ee(e){return e>=1e6?(e/1e6).toFixed(2)+`M`:e>=1e3?Math.round(e/1e3)+`K`:String(e)}function F(e,t){let n=(zh-Math.min(24,16.67/e*23)).toFixed(1);if(f.setAttribute(`y1`,n),f.setAttribute(`y2`,n),N<2)return;let r=Rh/71,i=Lh-N,a=[];for(let t=0;t<N;t++){let n=(M-N+t+Lh)%Lh,o=j[n],s=((i+t)*r).toFixed(1),c=(zh-Math.max(1,Math.min(24.5,o/e*23))).toFixed(1);a.push(`${s},${c}`)}let o=a.join(` `),s=(i*r).toFixed(1),c=Rh.toFixed(1);m.setAttribute(`points`,o),p.setAttribute(`points`,`${s},${zh} ${o} ${c},${zh}`);let l=t>25?`#f57c5e`:t>17.5?`#ffce91`:`#85dba0`,u=t>25?`#f57c5e28`:t>17.5?`#ffce9128`:`#85dba028`;m.setAttribute(`stroke`,l),p.setAttribute(`fill`,u)}function I(t){let n=w>0?T/w:0,l=w>0?E/w:0,f=n>0?1e3/n:0;r.textContent=f>0?`${Math.round(f)} FPS`:`-- FPS`;let p=y?Np.value?` · SSR`:` · Planar`:``;i.textContent=`WebGPU · TRAA${p}`,a.textContent=n>0?`${n.toFixed(1)} ms`:`—`,o.textContent=D===null?`—`:`${D.toFixed(2)} ms`,s.textContent=`${l.toFixed(2)} ms`,c.textContent=`${k} / ${ee(A)}`,_&&(u.textContent=`${(_.usedJSHeapSize/1048576).toFixed(0)} MiB`);let m=e.domElement.width,h=e.domElement.height;d.textContent=`${m}×${h}`;let g=33.4;for(let e=0;e<N;e++){let t=j[(M-N+e+Lh)%Lh];t>g&&(g=t)}F(Math.min(66.7,g*1.15),n),w=0,T=0,E=0,C=t}return{setVisible(e){v=e,P()},toggle(){return v=!v,P(),v},setFuture(e){y=e},begin(t){if(v){if(S>0){let e=t-S;e>0&&e<500&&(T+=e,w++,j[M]=e,M=(M+1)%Lh,N<Lh&&N++)}S=t,x=performance.now(),b=e.info.autoReset,e.info.autoReset=!1,e.info.reset()}},end(t){v&&(E+=performance.now()-x,k=e.info.render.drawCalls,A=e.info.render.triangles,e.info.autoReset=b,g&&!O&&(O=!0,e.resolveTimestampsAsync(`render`).then(e=>{typeof e==`number`&&Number.isFinite(e)&&e>=0&&(D=D===null?e:D*.8+e*.2)}).catch(()=>{}).finally(()=>{O=!1})),t-C>=Bh&&I(t))}}}async function Hh(e){let t=await fetch(`./`+e),n=new Uint16Array(await t.arrayBuffer());if(!t.ok||n.length!==yl.x*yl.y*yl.z*24)throw Error(`Cannot load the indirect light map`);let r=new Ae(n,yl.x*6,yl.y,yl.z);return r.format=j,r.type=f,r.minFilter=r.magFilter=te,r.needsUpdate=!0,r}var Uh=class extends i{setup(e){let t=e.scene?.environment;if(!t)return null;let n=qt.negate().reflect(ft),r=Ut(n,ft,$e(Je)).normalize().transformDirection(Rt),i=Mt(t,r,Je).mul(Qe);return e.context.radiance.addAssign(i),null}},Wh=z(0),Gh=new Map;function Kh(e,t){let n=Lt(e,t),r=Gh.get(e);return r||Gh.set(e,r=[]),r.push(n),n}function qh(e){for(let t of Gh.values())for(let n of t)n.value=e}var Jh=(e,t)=>Ue(e,t);function Yh(e,t,n,r){let i=bl.y+yl.y*xl,a=Math.min(-bl.z,bl.z+yl.z*xl),o=ot(a-1.2,a-.2,Xe(t.z)),s=z(0).mul(ot(i-.8,i-.1,t.y)),c=at(o,s).toVar(),l=n.y.mul(.5).add(.5),u=V(.0016,.0017,.0019),d=Ut(u,Ut(V(.125,.098,.082),V(.48,.57,.73),l),s),f=d.toVar(),p=r?Ut(u,Ut(V(.125,.098,.082),V(.48,.57,.73),l.oneMinus()),s):null,m=r?p.toVar():null;return Kt(c.lessThan(1),()=>{let i=V(bl.x,bl.y,bl.z),a=V(yl.x,yl.y,yl.z),o=n.mul(n),s=ze(n.x.greaterThanEqual(0),z(0),z(1)),l=ze(n.y.greaterThanEqual(0),z(2),z(3)),u=ze(n.z.greaterThanEqual(0),z(4),z(5)),h=t.add(n.mul(.185)).sub(i).div(xl),g=pt(h,V(0),a.sub(1)).add(.5).div(a),_=t=>Kh(e,V(t.add(g.x).div(6),g.y,g.z)).level(Wh).rgb,v=_(s).mul(o.x).add(_(l).mul(o.y)).add(_(u).mul(o.z));if(f.assign(Ut(v,d,c)),r){let r=t.sub(n.mul(.185)).sub(i).div(xl),d=pt(r,V(0),a.sub(1)).add(.5).div(a),f=t=>Kh(e,V(t.add(d.x).div(6),d.y,d.z)).level(Wh).rgb,h=f(z(1).sub(s)).mul(o.x).add(f(z(5).sub(l)).mul(o.y)).add(f(z(9).sub(u)).mul(o.z));m.assign(Ut(h,p,c))}}),{front:f.mul(Math.PI),back:r?m.mul(Math.PI):null}}function Xh(e,t,n){let r=V(0).toVar(),i=z(1).add(ot(Er.platformEnd.add(2),Er.boxEnd,Xe(e.z)).mul(1.6));for(let[a,o,s]of[[Er.trackX.negate(),zr.x,zr.y],[Er.trackX,zr.z,zr.w]]){let c=Xe(e.x.sub(a));if(n){let n=Pt(c,1.335).mul(Pt(-.2,e.y)).mul(Pt(e.y,2.25)).mul(Pt(o.add(.35),e.z)).mul(Pt(e.z,s.sub(.35)));r.addAssign(V(.33,.325,.31).add(V(.17,.165,.155).mul(t.y)).mul(n))}else{let n=ot(1.42,1.62,c).mul(ot(2.1,4.2,c).oneMinus()),l=ot(o.sub(.4),o.add(1.6),e.z).mul(ot(s.sub(1.6),s.add(.4),e.z).oneMinus()),u=ot(-1.6,.1,e.y).mul(ot(2.4,3.8,e.y).oneMinus()),d=bt(V(z(a).sub(e.x),z(1.35).sub(e.y),0)),f=at(0,Ke(t,d)).mul(.7).add(.3);r.addAssign(V(.13,.135,.14).mul(n.mul(l).mul(u).mul(f).mul(i)))}}let a=ot(Er.boxEnd.add(.4),Er.boxEnd.add(1.6),Xe(e.z)),o=Ir/2,s=z(Ir/8).sub(it(e.x).mul(Er.phase)),c=Dt(e.z.sub(s).div(o).add(.5)).mul(o).add(s),l=it(e.x).mul(Er.trackX.sub(ir+.01));for(let n of[c,c.add(it(e.z.sub(c)).mul(o))]){let i=V(l,ar,n).sub(e),o=at(0,Ke(t,bt(i)));r.addAssign(V(.6,.49,.35).mul(o).mul(a).div(Ke(i,i).add(.5)))}return r}var Zh=xt(([e])=>{let t=Zl.field.x,n=V(1).toVar();return Kt(t.greaterThanEqual(0),()=>{let r=pt(e.z.sub(Zl.field.w).mul(.021),-.53,.61),i=ot(.52,.596,t.sub(r)).mul(ot(Xl+.28,Xl+.38,t.add(r.mul(.78))).oneMinus()),a=Zl.field.z,o=Ft(Dt(e.z.mul(.25)),3),s=Pt(1.5,o),c=Pt(3.2,e.y).mul(Pt(e.y,3.4)),l=Ut(V(1),V(.061,.118,.18),i);n.assign(l.mul(Ut(V(1),Ut(V(.045),V(1.1,2.77,3.21),s.mul(a)),i.mul(c))))}),n}),Qh=class extends t{opts;sampledMap;leafOpt=null;constructor(e,t=null){super(),this.opts=e,this.sampledMap=t}start(e){this.leafOpt=null,super.start(e)}direct(e,t){super.direct(e,t)}indirectSpecular(e){if(this.opts.outdoor){e.context.iblIrradiance.assign(Dl(Gt).mul(Math.PI*this.opts.outdoor)),super.indirectSpecular(e);return}let{field:t,weather:n,moving:r}=this.opts,{front:i,back:a}=Yh(t,$t,Gt,!!this.leafOpt);e.context.iblIrradiance.assign(n?i.mul(1.28):i.add(Xh($t,Gt,!!r))),super.indirectSpecular(e),this.leafOpt&&a&&e.context.reflectedLight.indirectDiffuse.addAssign(a.mul(this.leafOpt.transmission).mul(.46/Math.PI))}finish(e){if(super.finish(e),this.opts.weather)return;let{reflectedLight:t,outgoingLight:n}=e.context,r=Zl.field.x;Kt(r.greaterThanEqual(0),()=>{let e=$t,i=pt(e.z.sub(Zl.field.w).mul(.021),-.53,.61),a=ot(.46,1,r.sub(i)).mul(ot(Xl,Xl+.46,r.add(i.mul(.46))).oneMinus()),o=Zl.field.z,s=kt(Xe(r.sub(Yl+.21).sub(i.mul(.75))).mul(-9)).add(kt(Xe(r.sub(Xl).sub(i.mul(.39))).mul(-7)).mul(.84)),c=t.directDiffuse.add(t.directSpecular),l=t.indirectDiffuse.add(t.indirectSpecular),u=l.mul(V(.036,.119,.211)).mul(z(.53).add(o.mul(.62))).toVar(),d=rt(r.mul(3.04).add(e.z.mul(.23)));u.addAssign(c.mul(V(.26,.088,.028).mul(o).mul(z(1).add(d.mul(.071))).add(V(.012,.035,.058))));let f=V(it(e.x).mul(5.9),3.27,Dt(e.z.sub(4).div(12)).mul(12).add(10)).sub(e),p=V(f.x,f.y,it(f.z).mul(at(0,Xe(f.z).sub(1.28)))),m=at(0,Ke(bt(p.add(1e-4)),Gt));u.addAssign(V(.057,.238,.385).mul(m).mul(et.rgb).mul(o).div(z(1).add(Ke(p,p).mul(.15))));let h=Zl.focus.sub(e),g=at(0,Ke(bt(h),Gt));u.addAssign(V(1,.36,.09).mul(g).mul(et.rgb).mul(o).mul(1.9).div(z(1).add(Ke(h,h).mul(.055))));let _=Ut(l.add(c),u,a);n.assign(_.add(s.mul(c.mul(V(1.4,.96,.72)).add(et.rgb.mul(V(.63,.45,.26))))))})}},$h=class e extends r{source;opts;cacheKey;refl=null;reflClipped=null;sampledMap=null;pavingSlope=null;agedRelief=null;constructor(e,t){if(super(),this.source=e,this.opts=t,this.cacheKey=[t.outdoor??0,!!t.moving,!!t.weather,t.organic,!!e.userData.sway,!!e.userData.swim,t.aged,t.finish,t.packedRoughness,t.packedAO,t.hasEmissive,!!e.userData.atlasEmissive,!!e.userData.paintEmissive,!!t.clipFloor,!!t.reflection].join(`-`),this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.normalMap=e.normalMap,this.normalScale.copy(e.normalScale),this.roughnessMap=t.packedRoughness?null:e.roughnessMap,this.aoMap=t.packedAO?null:e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.userData.atlasEmissive?null:e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.transparent=e.transparent,this.opacity=e.opacity,this.depthWrite=e.depthWrite,this.depthTest=e.depthTest,this.side=e.side,this.shadowSide=e.shadowSide,this.vertexColors=e.vertexColors,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.userData={...e.userData},t.packedAO&&e.map&&(this.aoNode=Ut(z(1),et.a,Jh(`aoMapIntensity`,`float`))),!t.weather&&t.hasEmissive&&!e.userData.atlasEmissive){let t=e.userData.paintEmissive?et.rgb.mul(nt(`emissiveGain`,`float`)):Zt;this.emissiveNode=t.mul(Zh($t))}if([`groundcover`,`crown`,`riverGrass`,`pond`,`windfall`].includes(t.finish)){let e=V(t.sunVec.x,t.sunVec.y,t.sunVec.z);this.receivedShadowPositionNode=$t.add(e.mul(.019)).sub(Gt.mul(.008))}}getReflection(t){return t?this.reflClipped??=new e(this.source,{...this.opts,clipFloor:!0,reflection:!0}):this.refl??=new e(this.source,{...this.opts,clipFloor:!1,reflection:!0})}customProgramCacheKey(){return super.customProgramCacheKey()+`|`+this.cacheKey}setupObserver(e){let t=super.setupObserver(e);return t.hasNode=!1,t}setupEnvironment(e){return this.opts.outdoor||this.opts.reflection&&(this.opts.finish===`groundcover`||this.opts.finish===`crown`)?null:e.scene?.environment?new Uh:null}setupLightingModel(){return new Qh(this.opts,this.sampledMap)}setupDiffuseColor(e){this.opts.clipFloor&&Kt($t.y.lessThan(Mp),()=>{mt()}),this.sampledMap=null;let t=this.colorNode;this.opts.sourceMap&&(this.opts.packedAO||this.opts.packedRoughness||this.opts.finish===`groundcover`||this.opts.finish===`crown`||this.userData.atlasEmissive)&&(this.sampledMap=Jh(`map`,`texture`).toVar(),this.colorNode=Qt(Jh(`color`,`color`).mul(this.sampledMap.rgb),this.sampledMap.a),!this.opts.weather&&this.userData.atlasEmissive&&(this.emissiveNode=this.sampledMap.rgb.mul(nt(`emissiveGain`,`float`)).mul(Zh($t)))),super.setupDiffuseColor(e),this.colorNode=t}setupVariants(e){let{finish:t,floor:n,aged:r,moving:i,weather:a,organic:o,abrasions:s,aggregate:c,packedRoughness:l}=this.opts,u=(t===`paint`?jt().x:l&&this.sampledMap?Jh(`roughness`,`float`).mul(this.sampledMap.a):tt).toVar(),d=(t===`paint`?jt().y:qe).toVar();if(this.pavingSlope=null,this.agedRelief=null,n){let e=$t.xz,n=B(t===`granite`?.6:t===`studs`?.4:.3,.6),r=e.div(n),i=Dt(r),a=Ge(r).sub(.5),o=z(.5).sub(Xe(a)),l=vt(Ye(r),B(.28)),d=Ge(Ge(Ke(i,B(.06711,.5306))).mul(52.982)),f=ot(B(.0015).sub(l.mul(.5)),B(.005).add(l.mul(.5)),o).oneMinus(),p=ot(B(.001),B(.008).add(l.mul(.45)),o).oneMinus().mul(ot(B(.024),B(.097),l).oneMinus()),m=at(f.x,f.y),h=lt(s,e.mul(.126)).r,g=lt(c,e.mul(.525)).g,_=lt(c,e.mul(.089)).g,v=ot(0,.5,Xe(Xe(e.x).sub(Er.platformHalf.sub(Er.platformSide.mul(.55))))).oneMinus().mul(Pt($t.y,2)),y=pt(h.mul(1.05).sub(.05),.45,1);et.rgb.mulAssign(z(.94).add(d.mul(.1)).mul(y)),et.rgb.mulAssign(Ut(.97,1.06,ot(.06,.29,_))),et.rgb.mulAssign(z(1).sub(v.mul(.12))),et.rgb.mulAssign(z(1).sub(m.mul(.55)));let b=V(it(a.x).mul(p.x),0,it(a.y).mul(p.y)).toVar();if(t===`studs`){let t=e.div(.06),n=Ge(t).sub(.5),r=ot(.12,.45,at(Ye(t).x,Ye(t).y)).oneMinus(),i=ot(.36,.2,Ht(n)).mul(r);b.addAssign(V(n.x,0,n.y).mul(i).mul(4.2)),et.rgb.mulAssign(z(1).sub(i.mul(.18)))}if(t===`ribs`){let t=e.x.div(.05),n=Ge(t).sub(.5),r=ot(.12,.45,Ye(t)).oneMinus();b.addAssign(V(n.mul(ot(.42,.3,Xe(n))).mul(r).mul(3.6),0,0))}u.assign(pt(u.add(d.mul(.04)).add(m.mul(.4)).add(Xe(g.sub(.09)).mul(.18)).add(h.oneMinus().mul(.3)),.1,.9)),this.pavingSlope=b}else if(r){let e=Xe(gt),t=i?$t.z.sub(i):$t.z,n=ze(e.x.greaterThan(.7),B(t,$t.y),B($t.x,$t.y)),r=ze(e.y.greaterThan(.62),B($t.x,t),n).toVar(),a=lt(c,r.mul(.78)).g,o=lt(c,r.mul(B(.21,.094))).g,l=lt(s,r.mul(.4)).r,f=ot(.018,.51,Xe($t.y)).oneMinus(),p=pt(z(.86).add(vt(.31,a).mul(.84)).add(o.sub(.11).mul(.66)),.54,1.23),m=ot(.21,.52,a.mul(1.2).add(o.mul(.3)));et.rgb.mulAssign(p.mul(z(.74).add(l.mul(.26)))),et.rgb.mulAssign(z(1).sub(f.mul(z(.14).add(o.mul(.46))))),et.rgb.assign(Ut(et.rgb,V(.106,.056,.027),m.mul(.4).mul(z(1).sub(d.mul(.6))))),u.assign(pt(u.add(m.mul(.25)).add(l.oneMinus().mul(.22)),.08,.98))}if(t===`pond`&&a){let e=lt(a.erosion,$t.xz.mul(4.47)).rb,t=ot(.64,.88,e.x.add(e.y.mul(.09)));et.rgb.mulAssign(V(z(.69).add(e.x.mul(.48)).add(e.y.mul(.12))).add(V(.37,-.45,-.26).mul(t))),u.assign(z(.37).add(e.x.mul(.26)))}a&&!o&&(this.agedRelief=Zp($t,et.rgb,u,d,a,c,n,t===`enamel`).toVar()),this.roughnessNode=u,this.metalnessNode=d,super.setupVariants(e)}setupNormal(){let e=super.setupNormal();if(this.pavingSlope){let t=ht(Et);e=bt(e.add(t.mul(this.pavingSlope).mul(.184)))}return this.agedRelief&&!this.opts.reflection&&(e=Qp(e,this.agedRelief)),e}};function eg(e,t,n=null,r){let i=Ln(),a=Nn(`asphalt_02`),o=r?_l:gl,s=new Map;e.traverse(e=>{if(!(e instanceof R)||!(e.material instanceof E))return;let c=e.material,l=s.get(c);if(!l){let e=c.userData.finish||``,u=[`granite`,`studs`,`ribs`].includes(e),d=!!c.userData.organic||!!c.alphaTest&&c.side===2,f=!!(c.emissiveIntensity&&c.emissive.getHex()),p=!r&&!c.map&&!c.transparent&&!f,m=!!c.map&&c.roughnessMap===c.map,h=!!c.map&&c.aoMap===c.map;l=new $h(c,{field:t,abrasions:i,aggregate:a,sunVec:o,moving:n,weather:r,finish:e,organic:d,aged:p,floor:u,packedRoughness:m,packedAO:h,baseRoughness:c.roughness,baseAOIntensity:c.aoMapIntensity,sourceMap:c.map,hasEmissive:f,outdoor:typeof c.userData.outdoor==`number`?c.userData.outdoor:+!!c.userData.outdoor}),s.set(c,l)}e.material=l})}function tg(e,t=!1,n=!1){let r=!n&&e;return new D(1,1,{depthBuffer:t,samples:0,format:r?ke:j,type:r?se:f})}var ng=[[0,.5-1/3],[.25,.5-2/3],[-.25,.5-1/9],[.5-1/8,.5-4/9],[.5-5/8,.5-7/9],[.5-3/8,.5-2/9],[.5-7/8,.5-5/9],[.5-1/16,.5-8/9]];function rg(e,t,n){let r=e.hasFeature(`rg11b10ufloat-renderable`),i=tg(r,!0,!0);i.depthTexture=new x(1,1,m);let a=[tg(r),tg(r)],o=new D(1,1,{depthBuffer:!1,samples:0,format:T,type:m,minFilter:O,magFilter:O}),s=new D(1,1,{depthBuffer:!1,samples:0,format:je,type:f,minFilter:O,magFilter:O}),c=Array.from({length:5},()=>tg(r)),l=yt(new Ee),u=yt(new Ee(1,1)),d=yt(new Ee(0,0)),p=yt(new Ee(1,1)),h=yt(new Ee(0,0)),g=yt(new Ee(1,1)),_=yt(t.projectionMatrixInverse),v=yt(new Ee(0,0)),y=yt(1),b=yt(t.matrixWorld),S=yt(1),C=yt(new Ee),w=lt(i.texture),E=new _e,k=yt(1),A=new _e,j=yt(0),M=yt(0),N=yt(1.08),P=yt(A),ee=yt(0),F=e=>{let t=e.y.greaterThan(-1.05).and(e.y.lessThan(2.62)),n=t.and(Xe(e.x.add(Er.trackX)).lessThan(1.42)).and(e.z.greaterThan(zr.x)).and(e.z.lessThan(zr.y)),r=t.and(Xe(e.x.sub(Er.trackX)).lessThan(1.42)).and(e.z.greaterThan(zr.z)).and(e.z.lessThan(zr.w));return ze(n,Br.x,ze(r,Br.y,z(0)))},I=e=>B(e.x,e.y.oneMinus()),te=()=>B(jt().x,jt().y.oneMinus()),ne=()=>B(Ze.x,Xt.y.sub(Ze.y)),re=e=>Ge(Ge(Ke(e,B(.06711056,.00583715))).mul(52.9829189)),ie=e=>{let t=pt(Dt(B(e.x,e.y.oneMinus()).mul(u)),B(0),d);return dt(o.texture,_t(t)).r},ae=xt(([e])=>{let t=ie(e);return V(e.mul(2).sub(1).mul(g).mul(t),t.negate())}),oe=xt(([e,t])=>{let n=z(1).toVar(),r=t.z.negate();return Kt(r.lessThanEqual(40),()=>{let i=Dt(B(e.x,e.y.oneMinus()).mul(u)),a=e.mul(2).sub(1).mul(g),s=l.mul(2).mul(g),c=e=>{let n=pt(i.add(B(e.x,e.y.negate())),B(0),d),c=dt(o.texture,_t(n)).r;return V(a.add(e.mul(s)).mul(c).sub(t.xy),r.sub(c))},f=c(B(1,0)),p=c(B(-1,0)).negate(),m=c(B(0,1)),h=c(B(0,-1)).negate(),_=ze(Xe(f.z).lessThan(Xe(p.z)),f,p),v=ze(Xe(m.z).lessThan(Xe(h.z)),m,h),y=bt(Tt(_,v)),b=re(ne()).mul(6.283),x=B(Nt(b),rt(b)).toVar(),S=z(0).toVar(),C=vt(128,z(.38).div(r.mul(l.y))).mul(1/324),w=Wt(-.73737,.67549,-.67549,-.73737);Yt(18,({i:e})=>{let t=z(e).add(.5),n=Le(x.mul(z(1.5).add(C.mul(t).mul(t)))),r=c(n),i=Ke(r,r),a=at(0,Ke(y,r).mul(Bt(at(i,1e-8))).sub(.075));S.addAssign(a.mul(at(0,z(1).sub(i.mul(3))))),x.assign(w.mul(x))}),n.assign(pt(z(1).sub(S.mul(.128)),.34,1))}),n}),se=xt(([e,t])=>{let n=B(e.x,e.y.oneMinus()).mul(p).sub(.5),r=Dt(n),i=pt(n.sub(r),B(0),B(1)),a=z(1).div(at(t,.15)),o=z(0).toVar(),c=z(0).toVar(),l=(e,n,i)=>{let l=_t(pt(r.add(B(e,n)),B(0),h)),u=dt(s.texture,l),d=Xe(u.g.sub(t)).mul(a),f=i.div(z(.002).add(d.mul(d).mul(180)));o.addAssign(u.r.mul(f)),c.addAssign(f)},u=i.x,d=i.y,f=u.oneMinus(),m=d.oneMinus();return l(0,0,f.mul(m)),l(1,0,u.mul(m)),l(0,1,f.mul(d)),l(1,1,u.mul(d)),o.div(c)}),ce=xt(([e,t,n])=>{let r=Ke(e,V(.33)),i=e.toVar(),a=n.z.negate();return Kt(r.lessThan(1).and(a.lessThanEqual(40)),()=>{let n=se(t,a);i.assign(e.mul(Ut(n,1,ot(.35,1,r))))}),i});function le(e){let t=new Fe;return t.depthTest=!1,t.depthWrite=!1,t.fog=!1,t.fragmentNode=e,new We(t)}let ue=z(0),R=le(xt(()=>{let e=lt(i.depthTexture,jt()).r,t=_.mul(Qt(0,0,e,1));return Qt(t.z.negate().div(t.w),0,0,1)})()),de=le(xt(()=>{let e=te(),t=ae(e),n=oe(e,t);return Qt(n,t.z.negate(),0,1)})()),fe=e=>le(xt(()=>{let t=jt(),n=n=>{let r=w.sample(t.add(n.mul(C))).level(ue).rgb;return e?at(vt(r,V(9)).sub(.69),V(0)):r},r=n(B(0)).mul(4).toVar();for(let[e,t]of[[1,-1],[1,1],[-1,-1],[-1,1]])r.addAssign(n(B(e*.95,t*.95)).mul(2).add(n(B(e*2.16,t*2.16))));return Qt(r.div(16),1)})()),pe=fe(!0),me=fe(!1),he=lt(i.texture),ge=lt(i.texture),ve=lt(a[0].texture),ye=c.map(e=>lt(e.texture)),be=e=>{let t=e.r.sub(e.b),n=e.b.add(t.mul(.5)),r=e.g.sub(n),i=n.add(r.mul(.5));return V(i,t,r)},xe=e=>{let t=e.x.sub(e.z.mul(.5)),n=e.z.add(t),r=t.sub(e.y.mul(.5)),i=r.add(e.y);return at(V(i,n,r),V(0))},Se=e=>{let t=Ke(e,V(.2126,.7152,.0722));return e.div(z(1).add(at(t,0)))},Ce=e=>{let t=Ke(e,V(.2126,.7152,.0722));return e.div(at(z(1).sub(t),.001))},we=e=>{let t=e.mul(u),n=Dt(t.sub(.5)).add(.5),r=t.sub(n),i=r.mul(r),a=i.mul(r),o=i.sub(a.mul(.5)).sub(r.mul(.5)),s=a.mul(1.5).sub(i.mul(2.5)).add(1),c=a.mul(.5).sub(r.mul(.5)),d=z(1).sub(o).sub(s).sub(c),f=s.add(d),p=n.sub(1).mul(l),m=n.add(2).mul(l),h=n.add(d.div(f)).mul(l),g=ve.sample(B(h.x,p.y)).level(ue).rgb.mul(f.x.mul(o.y)),_=ve.sample(B(p.x,h.y)).level(ue).rgb.mul(o.x.mul(f.y)),v=ve.sample(B(h.x,h.y)).level(ue).rgb.mul(f.x.mul(f.y)),y=ve.sample(B(m.x,h.y)).level(ue).rgb.mul(c.x.mul(f.y)),b=ve.sample(B(h.x,m.y)).level(ue).rgb.mul(f.x.mul(c.y)),x=f.x.mul(o.y).add(o.x.mul(f.y)).add(f.x.mul(f.y)).add(c.x.mul(f.y)).add(f.x.mul(c.y));return at(g.add(_).add(v).add(y).add(b).div(x),V(0))},Te=le(xt(()=>{let e=te(),t=pt(Dt(B(e.x,e.y.oneMinus()).mul(u)),B(0),d),n=e=>ge.sample(B(e).add(.5).mul(l)).level(ue).rgb,r=n(t),i=r.toVar();return Kt(y.lessThan(.5),()=>{let a=V(0).toVar(),s=V(0).toVar(),c=z(1e9).toVar(),u=B(0).toVar();for(let e=-1;e<=1;e++)for(let r=-1;r<=1;r++){let i=pt(t.add(B(r,e)),B(0),d),l=dt(o.texture,_t(i)).r;Kt(l.lessThan(c),()=>{c.assign(l),u.assign(B(r,-e))});let f=be(Se(n(i)));a.addAssign(f),s.addAssign(f.mul(f))}let f=a.div(9),p=ut(at(s.div(9).sub(f.mul(f)),V(0)),V(.5)),m=f.sub(p.mul(1.25)),h=f.add(p.mul(1.25)),_=e.add(u.mul(l)),y=_.mul(2).sub(1).sub(v),x=V(y.mul(g).mul(c),c.negate()),S=b.mul(Qt(x,1)).xyz.toVar();S.z.subAssign(F(S).mul(ee));let C=P.mul(Qt(S,1)),w=C.xy.div(at(C.w,1e-4)).mul(.5).add(.5),T=v.mul(.5),E=_.sub(T).sub(w),D=e.sub(E),O=D.x.greaterThan(0).and(D.y.greaterThan(0)).and(D.x.lessThan(1)).and(D.y.lessThan(1)).and(C.w.greaterThan(.01));Kt(O,()=>{let e=we(I(D)),t=pt(be(Se(e)),m,h),n=be(Se(r)),a=Ht(E.div(l)),o=Ut(.08,.22,pt(a.mul(.25),0,1)),s=Ut(t,n,o);i.assign(Ce(xe(s)))})}),Qt(i,1)})()),De=xt(([e,t,n])=>{let r=b.mul(Qt(t,1)).xyz.toVar();r.z.subAssign(F(r).mul(ee));let i=P.mul(Qt(r,1)),a=e.sub(i.xy.div(i.w).mul(.5).add(.5)).mul(vt(.72,z(.006).div(at(.001,ee)))).toVar(),o=Ht(a.div(l)),s=n.toVar();return Kt(o.greaterThanEqual(1).and(i.w.greaterThanEqual(.01)),()=>{a.mulAssign(vt(1,z(11).div(o)));let r=V(0).toVar(),i=z(0).toVar(),c=z(1).div(t.z.negate());Yt(7,({i:t})=>{let n=e.add(a.mul(z(t).sub(3).mul(.16667))),o=ot(.01,.15,Xe(ie(n).mul(c).sub(1))).oneMinus();r.addAssign(he.sample(I(n)).level(ue).rgb.mul(o)),i.addAssign(o)}),s.assign(Ut(n,r.div(at(i,1)),ot(1,3.5,o).mul(.76)))}),s}),Oe=xt(([e])=>{let t=at(e.sub(.004),V(0)),n=Ke(t,V(.24,.68,.08)),r=Ut(t,V(n),ot(1,4,n).mul(.09)),i=r.mul(r.mul(2.46).add(.04)).div(r.mul(r.mul(2.43).add(.76)).add(.147));return pt(i,0,1)}),ke=le(xt(()=>{let e=te().mul(2).sub(1),t=Ke(e,e),n=e.mul(z(.935).add(t.mul(.032))),r=n.mul(.5).add(.5).toVar(),i=n.mul(t).mul(z(37e-5).add(M.mul(14e-5))).toVar(),a=I(r),o=he.sample(a).level(ue),s=V(he.sample(I(r.add(i))).level(ue).r,o.g,he.sample(I(r.sub(i))).level(ue).b).toVar(),c=ae(r).toVar();Kt(k.greaterThan(.5),()=>{s.assign(De(r,c,s))}),s.assign(ce(s,r,c));let l=ye[0].sample(a).level(ue).rgb.mul(.25).add(ye[1].sample(a).level(ue).rgb.mul(.23)).add(ye[2].sample(a).level(ue).rgb.mul(.22)).add(ye[3].sample(a).level(ue).rgb.mul(.3)).add(ye[4].sample(a).level(ue).rgb.mul(.35));s.addAssign(l.mul(.105)),s.mulAssign(z(1).sub(z(.204).mul(t)));let u=Oe(s.mul(N)).toVar(),d=Ke(u,V(.23,.69,.08));u.assign(Ut(V(d),u,.868)),u.addAssign(V(.0015,.006,.012).mul(ot(0,.32,d).oneMinus()));let f=at(u,V(0)),p=at(1,c.z.negate()),m=Be(f),h=ze(S.greaterThan(.5),m,f),g=re(ne().add(Ge(j.mul(13)).mul(243))).sub(.5),_=h.add(g.mul(z(.025).sub(d.mul(.012))));return Qt(_,p)})()),Ae=0,Me=0,Ne=!1,Pe=new L,Ie=new L,Re=new L;N.value=2.4,S.value=1;function Ve(n){t.getWorldDirection(Re);let r=t.position.distanceToSquared(Pe)>.36||Re.dot(Ie)<.94;Pe.copy(t.position),Ie.copy(Re);let u=!Ne||r,d=t.projectionMatrix.elements;g.value.set(t.projectionMatrixInverse.elements[0],t.projectionMatrixInverse.elements[5]),E.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let f=!1;for(let e=0;e<16;e++)if(E.elements[e]!==A.elements[e]){f=!0;break}k.value=f||Zl.running&&(Vr.south.speed*Zl.rate!==0||Vr.north.speed*Zl.rate!==0)?1:0;let[p,m]=ng[Me&7],h=p*2*l.value.x,_=m*2*l.value.y;d[8]=h,d[9]=_,Me++,v.value.set(h,_),e.setRenderTarget(i),e.render(n.scene,t),d[8]=0,d[9]=0,e.setRenderTarget(o),R.render(e),e.setRenderTarget(s),de.render(e);let b=a[Ae],x=a[1-Ae];ge.value=i.texture,ve.value=b.texture,y.value=+!!u,e.setRenderTarget(x),Te.render(e),Ae=1-Ae,Ne=!0,he.value=x.texture;let S=x;for(let t of c)C.value.set(1/S.width,1/S.height),w.value=S.texture,e.setRenderTarget(t),(S===x?pe:me).render(e),S=t;e.setRenderTarget(null),ke.render(e)}return{resize(t,n){let r=$l?1.35:1.6,f=$l?125e4:35e5,m=Math.min(r,window.devicePixelRatio,Math.sqrt(f/(t*n))),g=Math.ceil(t*m),_=Math.ceil(n*m);e.setSize(g,_,!1),l.value.set(1/g,1/_),u.value.set(g,_),d.value.set(g-1,_-1);let v=Math.ceil(g/2),y=Math.ceil(_/2);p.value.set(v,y),h.value.set(v-1,y-1),s.setSize(v,y);for(let e of[i,o,...a])e.setSize(g,_);Ne=!1,c.forEach((e,t)=>e.setSize(Math.max(1,g>>t+1),Math.max(1,_>>t+1)))},async prepare(r){e.setRenderTarget(i);let a=Os(e,n.scene);await e.compileAsync(n.scene,t),e.setRenderTarget(null),await a,r(1),Ve(n),await ks(e),r(2),Ne=!1,A.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)},shift(e,t=0){(e||t)&&(A.multiply(new _e().makeTranslation(-t,0,-e)),Pe.z+=e,Pe.x+=t)},draw(e,r){ee.value=e-j.value,j.value=e,M.value=r,Ve(n),A.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)}}}var ig=1.36,ag=1.34,og=W(0xecebe6,.33,.18),sg=W(0xc6161c,.36,.2),cg=W(0xf0b90b,.38,.15),lg=W(1316375,.35,.3),ug=W(2763821,.7,.45),dg=W(1908512,.62,.5),fg=W(5591628,.45,.8),pg=W(0xd9dcd8,.5,.1),mg=W(4935506,.8,.05),hg=W(3426170,.78,0),gg=W(0xb6babb,.25,.9),_g=W(0xf4f6ff,.3,0,2.4),vg=W(1447704,.85,.05),yg=new E({color:2241594,roughness:.08,metalness:.35,transparent:!0,opacity:.36,depthWrite:!1}),bg=W(1120797,.08,.4),xg=[-7.35,-2.45,2.45,7.35],Sg=.65,Cg=1.96,wg=1.5;function Tg(e){return En(512,96,t=>{J(t,`#070707`,0,0,512,96),Y(t,e,256,50,64,`#ff3a14`,700,q,470),t.fillStyle=`rgba(7,7,7,.8)`;for(let e=0;e<512;e+=4)t.fillRect(e,0,1.6,96);for(let e=0;e<96;e+=4)t.fillRect(0,e,512,1.6)},2.2)}function Eg(e){return En(256,80,t=>{J(t,`#ecebe6`,0,0,256,80),Y(t,String(e),128,42,54,`#16181a`,700,q,230)})}function Dg(e,t,n){let r=[e,...xg.flatMap(e=>[e-Sg-n,e+Sg+n]),t],i=[];for(let e=0;e<r.length;e+=2)r[e+1]-r[e]>.001&&i.push([r[e],r[e+1]]);return i}function Og(e,t,n,r,i,a,o=.04){for(let[s,c]of Dg(i,a,.02))H(e,t,0,(n+r)/2,(s+c)/2,o,r-n,c-s)}function kg(e,t,n,r,i,a,o){let s=Fi(e,t*ag,0,0),c=r,l=n;H(s,sg,0,-.17,(c+l)/2,.04,.3,l-c),Og(s,sg,-.02,.36,c,l),Og(s,cg,.36,.48,c,l),Og(s,og,.48,.95,c,l),Og(s,og,1.86,Cg,c,l),H(s,og,0,2.11,(c+l)/2,.04,.2999999999999998,l-c),Og(s,lg,.95,1.01,c,l,.05),Og(s,lg,1.8,1.86,c,l,.05);let u=Dg(c,l,.02);u.forEach(([e,t],n)=>{if(n===0&&a||n===u.length-1&&i){let r=n===0?e:t-wg,i=n===0?e+wg:t;H(s,lg,.004,1.405,(r+i)/2,.045,.8,i-r),n===0?e+=wg:t-=wg}if(t-e<.2)return;for(let n of[e+.04,t-.04])H(s,lg,0,1.405,n,.05,.8,.08);let r=Math.max(1,Math.round((t-e)/1.6)),o=(t-e-.08)/r;for(let t=0;t<r;t++){let n=e+.04+o*(t+.5);t&&H(s,lg,0,1.4,e+.04+o*t,.05,.82,.07),H(s,yg,0,1.405,n,.012,.8,o-.07)}});for(let e of xg){for(let t of[-1,1])H(s,lg,.012,Cg/2,e+t*.665,.03,Cg,.03);H(s,lg,.012,1.972,e,.03,.03,1.36)}Ii(s,Eg(o),t*.021,.72,c+1.1,.5,.156,t*Math.PI/2)}function Ag(e,t,n,r,i){let a=pg,o=mg,s=hg,c=t/2-(n?wg:0),l=-t/2+(r?wg:0),u=c-l,d=(c+l)/2;H(e,o,0,-.06,0,ig*2-.1,.12,t-.02),H(e,a,0,2.2,0,ig*2-.12,.06,t-.04);for(let t of[-.56,.56])H(e,i?_g:pg,t,2.165,d,.16,.012,u-.6);for(let n of[-1,1]){let r=n*1.29;for(let[n,i]of Dg(-t/2+.02,t/2-.02,.02))H(e,a,r,.47,(n+i)/2,.03,.94,i-n),H(e,a,r,2.03,(n+i)/2,.03,.3,i-n);U(e,gg,n*.62,1.92,l+.2,n*.62,1.92,c-.2,.016,8);for(let[t,r]of Dg(l,c,.25)){let i=t+.15,a=r-.15;if(!(a-i<.6)){H(e,s,n*1.04,.44,(i+a)/2,.46,.08,a-i),H(e,s,n*1.24,.72,(i+a)/2,.08,.48,a-i),H(e,gg,n*1.04,.2,(i+a)/2,.38,.4,a-i-.2);for(let t of[i,a])U(e,gg,n*.8400000000000001,0,t,n*.8400000000000001,1.92,t,.018,8)}}}for(let t of xg)U(e,gg,0,0,t,0,2.17,t,.02,8)}function jg(e,t,n){let r=t-n;H(e,ug,0,-.42,(t+n)/2,2.3,.38,r-6.4);for(let r of[t-2.75,n+2.75]){H(e,dg,0,-.68,r,2.05,.3,2.9);for(let t of[-1.05,1.05]){U(e,dg,-Zn-.12,-.68,r+t,Zn+.12,-.68,r+t,.07,10);for(let n of[-1,1])U(e,fg,n*(Zn-.02),-.68,r+t,n*(Zn+.05),-.68,r+t,.42,20)}for(let t of[-1,1])H(e,dg,t*1.45,Qn+.095,r,.26,.05,.4)}}function Mg(e,t,n){H(e,og,0,1.13,t-n*.03,ig*2-.04,2.3,.06),H(e,lg,0,1,t-n*.065,.76,1.95,.01),n>0&&H(e,vg,0,1.08,t+br/2,1.9,2.2,br)}function Ng(e,t,n,r){let i=Fi(e,0,0,t);H(i,sg,0,.18,.05,ig*2-.02,.76,.1),H(i,cg,0,.42,.104,ig*2-.02,.12,.01);let a=new A;a.position.set(0,.62,.05),a.rotation.x=-.09,i.add(a),H(a,sg,0,.7,0,ig*2-.02,1.4,.1),H(a,lg,-.34,.76,.052,1.62,1.12,.01),H(a,yg,-.34,.72,.058,1.5,.9,.01),H(a,lg,.86,.74,.052,.52,1.2,.01),H(a,yg,.86,.76,.058,.4,.78,.01),Ii(a,r,-.34,1.2,.06,.92,.17),Tn(i,og,0,2.3,-.12,ig*2-.02,.52,.44,.14);for(let e of[-1,1])H(i,n===`head`?W(0xfff3d6,.2,.1,7):W(0xc9c4b4,.2,.1),e*1.02,.08,.104,.16,.1,.02),H(i,n===`tail`?W(0xff2a14,.3,.1,4):W(4853256,.3,.1),e*.78,.08,.104,.1,.07,.02);H(i,dg,0,-.5,0,1.9,.3,.14),H(i,gg,0,-.62,.12,.36,.22,.2)}function Pg(e,t,n=!0){let r=new A;r.userData.part=`train`;let i=Tg(n?e:``),a=Tg(``);n||(i.emissiveIntensity=0,a.emissiveIntensity=0);let o=0,s=[];return yr.forEach((e,c)=>{let l=e-br,u=-(o+e/2);o+=e;let d=Fi(r,0,0,u),f=l/2,p=-l/2,m=c===0,h=c===yr.length-1;for(let e of[-1,1])kg(d,e,f,p,m,h,t+c);Tn(d,og,0,2.38,0,ig*2-.01,.36,l,.17),Ag(d,l,m,h,n),jg(d,f,p),m?Ng(d,f,n?`head`:`off`,i):Mg(d,f,1),h?Ng(Fi(d,0,0,p,Math.PI),0,n?`tail`:`off`,a):Mg(d,p,-1),m&&H(d,lg,0,1.1,f-wg,ig*2-.1,2.2,.05),h&&H(d,lg,0,1.1,p+wg,ig*2-.1,2.2,.05);for(let e of xg)for(let t of[-1,1])s.push({z:u+e,s:t})}),{root:r,doors:s}}var Fg=(()=>{let e=0;return yr.map((t,n)=>{let r=t-br,i=-(e+t/2);return e+=t,{front:i+r/2-(n===0?1.525:.06),back:i-r/2+(n===yr.length-1?1.525:.06),doors:xg.map(e=>i+e)}})})(),Ig=1.2750000000000001,Lg=.81,Rg=1.05,zg=new I(Sg,1.94,.04).translate(0,.97,0),Bg=new I(.45,.86,.012).translate(0,1.4,.022),Vg=Bg.clone().translate(0,0,-.044);function Hg(e,t,n,r,i){let a=Math.min(1,i*4)*.045,o=Math.max(0,i*1.12-.12)*.62,s=n*(1.345+a);return e.makeTranslation(s,0,t+r*(Sg/2+o)),e.multiply(new _e().makeRotationY(n>0?Math.PI/2:-Math.PI/2))}async function Ug(e,t,n){let{root:r,doors:i}=Pg(e,t),o=await Ap(r);o.traverse(e=>{e instanceof R&&(e.castShadow=!1,e.material=e.material.clone())});let s=i.length*2,c=new P(zg,sg.clone(),s),l=new P(Bg,bg.clone(),s),u=new P(Vg,bg.clone(),s);for(let e of[c,l,u])e.frustumCulled=!1,e.instanceMatrix.setUsage(a),o.add(e);await Fh([o]);let d=yt(0).setGroup(Pe);eg(o,n,d);let f=new _e,p=-1,m=``,h=e=>{if(e===p&&K.id===m)return;p=e,m=K.id;let t=K.layout===`side`?-1:1,n=0;for(let{z:r,s:a}of i)for(let i of[-1,1])Hg(f,r,a,i,a===t?e:0),c.setMatrixAt(n,f),l.setMatrixAt(n,f),u.setMatrixAt(n,f),n++;for(let e of[c,l,u])e.instanceMatrix.needsUpdate=!0};return h(0),{cars:o,z:d,place:h}}async function Wg(e,t){let n=await Ug(`KABATY`,2041,t),r=await Ug(`MŁOCINY`,2061,t);e.add(n.cars,r.cars);let i=(e,t,n,r)=>{e.cars.visible=t.visible,t.visible&&(e.cars.position.set(n,0,t.front),e.cars.rotation.y=r>0?0:Math.PI,e.z.value=t.front,e.place(t.doors))};return Object.assign(()=>{i(n,Vr.south,-K.trackX,1),i(r,Vr.north,K.trackX,-1)},{south:n,north:r,probes:t})}var Gg=.5,Kg=class{ctx;master;hallBus;ruinBus;passage;music;nextCall=0;cue;puddles;recentSplashes=[];playback;startedAt=0;noise;hum;rails=[];muted=!1;sky=0;open=0;road;fx;duck;muffler;tyre;start(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=this.ctx=new AudioContext;this.master=e.createGain(),this.master.gain.value=this.muted?0:.24,this.duck=e.createGain(),this.muffler=e.createBiquadFilter(),this.muffler.type=`lowpass`,this.muffler.frequency.value=2e4,this.master.connect(this.duck).connect(this.muffler).connect(e.destination),this.fx=e.createGain(),this.fx.gain.value=this.muted?0:.5,this.fx.connect(e.destination),this.hallBus=e.createGain(),this.hallBus.gain.value=1-Zl.age.value,this.hallBus.connect(this.master),this.ruinBus=e.createGain(),this.ruinBus.gain.value=Zl.age.value,this.ruinBus.connect(this.master),this.passage=e.createGain(),this.passage.gain.value=0,this.passage.connect(this.master),this.music=e.createGain(),this.music.connect(this.master);let t=(this.noise=e.createBuffer(1,e.sampleRate*6,e.sampleRate)).getChannelData(0),n=An(39);for(let e=0;e<t.length;e++)t[e]=n()*2-1;this.wind(142,1.12,.065,33),this.wind(1442,.049,.127,275),this.wind(7450,.02,.225,417),this.wind(74,2.4,.19,32,this.passage),this.wind(690,.37,.32,460,this.passage),this.wind(3500,.11,.28,1980,this.passage);for(let t of[-Xn,Xn]){let n=e.createGain();n.gain.value=0;let r=e.createStereoPanner();n.connect(r).connect(this.hallBus),this.wind(85,1.36,.149,5,n),this.wind(320,.41,.21,15,n),this.wind(1260,.115,.115,38,n),this.wind(4450,.042,.081,145,n);let i=e.createGain();i.gain.value=0;let a=e.createOscillator();a.type=`triangle`,a.frequency.value=2930+t*21;let o=e.createOscillator(),s=e.createGain();o.frequency.value=.37,s.gain.value=46,o.connect(s).connect(a.frequency),a.connect(i).connect(r),a.start(),o.start(),this.rails.push({bus:n,pan:r,squeal:i,x:t,signalled:!1})}this.hum=e.createGain(),this.hum.gain.value=0,this.hum.connect(this.hallBus);for(let t of[99.89,201.5,298,417]){let n=e.createOscillator();n.frequency.value=t,n.connect(this.hum),n.start()}}wind(e,t,n,r,i=this.hallBus){let a=this.ctx,o=a.createBufferSource();o.buffer=this.noise,o.loop=!0;let s=a.createGain();s.gain.value=t;let c=a.createBiquadFilter();c.type=`bandpass`,c.frequency.value=e,c.Q.value=this.rails.some(e=>e.bus===i)?.85:1.25;let l=a.createOscillator();l.frequency.value=n;let u=a.createGain();u.gain.value=r,l.connect(u).connect(c.frequency),l.start(),o.connect(c).connect(s).connect(i),o.start(0,n*19)}impact(e,t,n,r,i,a){let o=this.ctx,s=o.currentTime+n,c=o.createBufferSource();c.buffer=this.noise;let l=o.createBiquadFilter();l.type=`lowpass`,l.Q.value=a,l.frequency.value=t*(.96+Math.random()*.09);let u=o.createGain();u.gain.setValueAtTime(.001,s),u.gain.linearRampToValueAtTime(r,s+.005),u.gain.exponentialRampToValueAtTime(.001,s+i),c.connect(l).connect(u).connect(e),c.start(s,Math.random()*4,i+.01)}async loadSteps(e){let t=await fetch(`./puddles.wav`);if(!t.ok)throw Error(String(t.status));this.puddles=await e.decodeAudioData(await t.arrayBuffer())}waterStep(e,t,n,r){let i=this.ctx,a=[0,1,2,3,4,5,6,7,8],o=a.filter(e=>!this.recentSplashes.includes(e)),s=o[Math.floor(Math.random()*o.length)];this.recentSplashes.push(s),this.recentSplashes.length>4&&this.recentSplashes.shift();let c=e.duration/a.length,l=i.createBufferSource();l.buffer=e,l.playbackRate.value=.85+.049*t+.09*Math.random();let u=i.createStereoPanner();u.pan.value=.12*Math.sign(r);let d=i.createGain();d.gain.value=Gg*n*(t/1.69)**.61*(1.01+.12*Math.random()),l.connect(d).connect(u).connect(this.ruinBus),l.start(i.currentTime,s*c,c)}step(e,t,n,r){if(!this.master||this.muted)return;let i=Math.min(e,2.65),a=this.puddles?n:0;this.impact(this.master,168,0,Gg*(1.18-.41*a)*i,.21,3),this.puddles&&a>0&&this.waterStep(this.puddles,i,a,r);let o=Gg*i*(1-a);if(o&&(this.impact(this.master,980,.016,.195*o,.126,1),this.impact(this.master,t?3640:2450,.082,.086*o,.19,0),Zl.age.value>.05))for(let e=0;e<6;e++)this.impact(this.ruinBus,1860+Math.random()*4160,.018*e+Math.random()*.02,o*(.038+.063*Math.random()),.024+.08*Math.random(),1.5)}birdsong(e){let t=e.currentTime;this.nextCall=t+3.8+Math.random()*8;let n=Math.random()*1.75-.875,r=1750+Math.random()*990,i=(.016+Math.random()*.025)*(.25+.75*this.sky);(Math.random()<.42?[1,1.17,.91]:[.87,1.14,1.08,1.22,.97]).forEach((a,o)=>{let s=t+o*.164,c=r*a,l=e.createOscillator(),u=e.createGain(),d=e.createStereoPanner();d.pan.value=n,l.frequency.setValueAtTime(c*.83,s),l.frequency.exponentialRampToValueAtTime(c*1.07,s+.052),l.frequency.exponentialRampToValueAtTime(c*(o%2?.76:.97),s+.141),u.gain.setValueAtTime(0,s),u.gain.linearRampToValueAtTime(i*(1-.095*o),s+.032),u.gain.exponentialRampToValueAtTime(1e-4,s+.142),l.connect(u).connect(d).connect(this.ruinBus),l.start(s),l.stop(s+.15)})}doorSignal(e,t){let n=this.ctx,r=.05/(1+.012*t*t);for(let t=0;t<3;t++)[880,698.46].forEach((i,a)=>{let o=n.currentTime+t*.62+a*.24,s=n.createOscillator(),c=n.createGain();s.frequency.value=i,c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(r,o+.012),c.gain.setTargetAtTime(0,o+.17,.03),s.connect(c).connect(e.pan),s.start(o),s.stop(o+.4)})}rail(e,t,n,r,i){let a=this.ctx,o=Math.min(t.front,t.tail),s=Math.max(t.front,t.tail),c=r<o?o-r:r>s?s-r:0,l=e.x-n,u=Math.hypot(l,c),d=(l*Math.cos(i)-c*Math.sin(i))/Math.max(.5,u);e.pan.pan.setTargetAtTime(Math.max(-1,Math.min(1,d))*.72,a.currentTime,.052);let f=t.visible?t.speed*Zl.rate:0,p=(.15+.85*Math.min(1,f/12))*12/(7+u);e.bus.gain.setTargetAtTime(t.visible?p*Math.max(0,1-u/140):0,a.currentTime,.082);let m=t.tau<0&&f>.4&&f<5?Math.sin(Math.PI*(f-.4)/4.6):0;e.squeal.gain.setTargetAtTime(this.muted?0:.006*m/(1+.004*u*u),a.currentTime,.12);let h=t.tau>19.4&&t.tau<20.4;h&&!e.signalled&&!this.muted&&Zl.rate>0&&this.doorSignal(e,u),e.signalled=h||e.signalled&&t.tau<26}sequence(e){let t=Zl.seconds,n=Math.abs(e.currentTime-this.startedAt-t);this.playback&&(t<0||n>.18)&&(this.playback.stop(),this.playback=void 0),this.cue&&!this.playback&&t>=0&&t<this.cue.duration&&(this.playback=e.createBufferSource(),this.playback.buffer=this.cue,this.playback.connect(this.music),this.startedAt=e.currentTime-t,this.playback.start(0,t));let r=Zl.age.value,i=r*r*(3-2*r);this.music.gain.setTargetAtTime(1-i,e.currentTime,.04),this.hallBus.gain.setTargetAtTime((1-i)*(1-.991*Zl.field.value.y)*(1-.85*this.open),e.currentTime,.033),this.ruinBus.gain.setTargetAtTime(i,e.currentTime,.08),this.passage.gain.setTargetAtTime(Math.sin(r*Math.PI)**2,e.currentTime,.04),i>.82&&e.currentTime>=this.nextCall&&!this.muted&&this.birdsong(e)}ride(e,t){let n=this.ctx;if(!n||!this.master||!this.noise)return;if(!this.road){if(!e)return;let t=n.createGain();t.connect(this.master);let r=(e,r,i=`bandpass`)=>{let a=n.createBufferSource();a.buffer=this.noise,a.loop=!0;let o=n.createBiquadFilter();o.type=i,o.frequency.value=e,o.Q.value=r;let s=n.createGain();return s.gain.value=0,a.connect(o).connect(s).connect(t),a.start(0,Math.random()*5),{gain:s,filter:o}},i=r(78,1.4).gain,a=r(420,.6,`lowpass`),o=n.createOscillator();o.type=`triangle`,o.frequency.value=120;let s=n.createGain();s.gain.value=0,o.connect(s).connect(t),o.start(),this.road={engine:i,whine:s,motor:o,tyres:a.gain,tyreTone:a.filter}}let r=this.road,i=n.currentTime,a=Math.min(1,t/14);r.engine.gain.setTargetAtTime(e*(.55+.5*a),i,.25),r.tyres.gain.setTargetAtTime(e*1.6*a*a,i,.2),r.tyreTone.frequency.setTargetAtTime(260+520*a,i,.3),r.motor.frequency.setTargetAtTime(110+38*t,i,.25),r.whine.gain.setTargetAtTime(e*.0035*Math.min(1,t/2)*(1.2-a*.6),i,.2)}position(e,t,n,r=0){if(this.open=r,!this.hum||this.ctx?.state!==`running`)return;this.sequence(this.ctx);let i=Math.min(...cr.map(n=>(t-n)**2+e*e));this.hum.gain.setTargetAtTime((.0014+.023/(1+i))*(1-r),this.ctx.currentTime,.16),this.rail(this.rails[0],Vr.south,e,t,n),this.rail(this.rails[1],Vr.north,e,t,n);let a=Math.min(...Cr.map(n=>Math.hypot(e-n.x,t-n.z)));this.sky=1/(1+a*a/90)}toggle(){return this.muted=!this.muted,this.master?.gain.setTargetAtTime(this.muted?0:.24,this.ctx.currentTime,.04),this.fx?.gain.setTargetAtTime(this.muted?0:.5,this.ctx.currentTime,.04),this.muted}burst(e,t,n,r,i,a,o=0,s){let c=this.ctx,l=c.currentTime+o,u=c.createBufferSource();u.buffer=this.noise;let d=c.createBiquadFilter();d.type=e,d.Q.value=n,d.frequency.setValueAtTime(t,l),s&&d.frequency.exponentialRampToValueAtTime(s,l+i+a);let f=c.createGain();f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(r,l+i),f.gain.exponentialRampToValueAtTime(1e-4,l+i+a),u.connect(d).connect(f).connect(this.fx),u.start(l,Math.random()*4,i+a+.05)}drop(e,t,n,r,i,a,o=0){let s=this.ctx,c=s.currentTime+o,l=s.createOscillator(),u=s.createGain();l.type=e,l.frequency.setValueAtTime(t,c),l.frequency.exponentialRampToValueAtTime(n,c+i+a),u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(r,c+i),u.gain.exponentialRampToValueAtTime(1e-4,c+i+a),l.connect(u).connect(this.fx),l.start(c),l.stop(c+i+a+.05)}screech(e){let t=this.ctx;if(t&&this.fx&&this.noise){if(!this.tyre){if(e<=0)return;let n=this.tyre=t.createGain();n.gain.value=0,n.connect(this.fx);let r=t.createBiquadFilter();r.type=`bandpass`,r.frequency.value=1650,r.Q.value=3,r.connect(n);for(let[e,n]of[[1180,`square`],[1730,`sawtooth`]]){let i=t.createOscillator(),a=t.createOscillator(),o=t.createGain();i.type=n,i.frequency.value=e,a.frequency.value=7+e/400,o.gain.value=e*.035,a.connect(o).connect(i.frequency),i.connect(r),i.start(),a.start()}let i=t.createBufferSource();i.buffer=this.noise,i.loop=!0;let a=t.createBiquadFilter();a.type=`bandpass`,a.frequency.value=2600,a.Q.value=1.2;let o=t.createGain();o.gain.value=.9,i.connect(a).connect(o).connect(n),i.start(0,Math.random()*4)}this.tyre.gain.setTargetAtTime(this.muted?0:.05*Math.min(1,e),t.currentTime,e>0?.03:.12)}}crash(e,t,n=1){if(!this.ctx||!this.fx||!this.noise||n<.02)return;if(e===`boar`){this.thud(.9*n),this.squeal(n);return}if(e===`knife`){this.stab();return}if(e===`plane`)return;let r=Math.min(1,Math.max(.45,t/12))*n,i=e===`bus`;if(this.drop(`sine`,i?95:125,i?34:44,.95*r,.004,i?.5:.36),this.burst(`lowpass`,i?1300:2300,.7,.75*r,.003,i?.34:.26),this.burst(`bandpass`,i?2400:3900,2.2,.32*r,.002,.12,.01),this.burst(`lowpass`,380,.8,.5*r,.01,.4,.03),!i)for(let e=0;e<7;e++)this.burst(`bandpass`,5200+Math.random()*3800,9,.06*r*Math.random()+.02,.002,.05+Math.random()*.08,.05+Math.random()*.32)}rocket(e=1){!this.ctx||!this.fx||!this.noise||e<.02||(this.voice(`sine`,700,2600,1800,.8,.035*e,.05,1.1),this.burst(`highpass`,3e3,.6,.05*e,.05,1,0,6e3))}pop(e=1){if(!this.ctx||!this.fx||!this.noise||e<.02)return;let t=.18;this.drop(`sine`,110,38,.5*e,.004,.6,t),this.burst(`lowpass`,2400,.7,.45*e,.002,.45,t,300);for(let t=0;t<7;t++)this.burst(`highpass`,4e3+Math.random()*3e3,1,.05*e,.001,.04,.43+Math.random()*1.1)}song(){let e=this.ctx;if(!e||!this.master)return()=>{};let t=e.currentTime+.6,n=.9375,r=e.createGain();r.gain.setValueAtTime(0,e.currentTime),r.gain.linearRampToValueAtTime(1,t+1.5);let i=e.createDelay(1),a=e.createGain(),o=e.createGain(),s=e.createBiquadFilter();i.delayTime.value=n/2,a.gain.value=.32,o.gain.value=.3,s.type=`lowpass`,s.frequency.value=2600,r.connect(this.master),r.connect(i),i.connect(s).connect(a).connect(i),s.connect(o).connect(this.master);let c=e=>440*2**((e-69)/12),l=(t,n,i,a,o,s,l=0)=>{let u=e.createOscillator(),d=e.createGain();if(u.type=o,u.frequency.value=c(t),d.gain.setValueAtTime(1e-4,n),d.gain.linearRampToValueAtTime(a,n+s),d.gain.exponentialRampToValueAtTime(a*.55,n+s+.35),d.gain.setValueAtTime(a*.55,n+Math.max(s+.35,i-.1)),d.gain.exponentialRampToValueAtTime(1e-4,n+i+.7),l){let t=e.createBiquadFilter();t.type=`lowpass`,t.frequency.value=l,u.connect(t).connect(d)}else u.connect(d);d.connect(r),u.start(n),u.stop(n+i+.8)},u={Am:[45,57,60,64],F:[41,53,57,60],C:[48,55,60,64],G:[43,55,59,62],Dm:[50,53,57,62],E:[40,52,56,59],Em:[40,52,55,59]},d=[`Am`,`F`,`C`,`G`,`Am`,`Dm`,`E`,`E`,`F`,`G`,`Em`,`Am`,`Dm`,`Am`,`E`,`Am`],f=[[[76,2],[74,1],[72,1]],[[69,3],[72,1]],[[67,2],[64,1],[67,1]],[[74,4]],[[76,1],[76,1],[77,1],[76,1]],[[74,2],[72,1],[69,1]],[[71,2],[68,1],[71,1]],[[76,4]],[[72,2],[69,1],[72,1]],[[74,2],[71,1],[74,1]],[[76,2],[71,2]],[[72,2],[69,2]],[[77,2],[76,1],[74,1]],[[72,2],[71,1],[69,1]],[[68,2],[71,2]],[[69,4]]];d.forEach((e,r)=>{let i=t+r*4*n,[a,...o]=u[e];l(a,i,2*n,.14,`sine`,.02),l(a,i+2*n,2*n,.1,`sine`,.02);for(let e of o)l(e,i,4*n,.035,`triangle`,.9,900);let s=0;for(let[e,t]of f[r])l(e,i+s*n,t*n*.95,.16,`triangle`,.02,3200),l(e+12,i+s*n,t*n*.9,.025,`sine`,.02),s+=t});let p=t+d.length*4*n;for(let e of u.Am)l(e,p,5,.06,`triangle`,.4,1200);return l(69,p,5,.1,`triangle`,.02,2600),()=>{let t=e.currentTime;r.gain.cancelScheduledValues(t),r.gain.setValueAtTime(r.gain.value,t),r.gain.linearRampToValueAtTime(0,t+.8),o.gain.cancelScheduledValues(t),o.gain.setValueAtTime(o.gain.value,t),o.gain.linearRampToValueAtTime(0,t+.8),setTimeout(()=>{r.disconnect(),o.disconnect()},1500)}}thud(e){this.ctx&&this.fx&&this.noise&&(this.drop(`sine`,88,46,.5*e,.004,.2),this.burst(`lowpass`,520,.7,.42*e,.003,.16))}sting(){let e=this.ctx;if(!e||!this.fx||!this.noise)return;this.drop(`sine`,64,31,.9,.02,3.2),this.drop(`triangle`,128,62,.18,.02,1.8),this.burst(`bandpass`,3400,1.1,.55,.18,1.6,0,140),this.burst(`lowpass`,900,.6,.35,.01,.9,0,90);let t=e.currentTime,n=e.createBiquadFilter();n.type=`lowpass`,n.frequency.setValueAtTime(520,t),n.frequency.exponentialRampToValueAtTime(160,t+5);let r=e.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.16,t+.35),r.gain.setTargetAtTime(1e-4,t+2.6,1.1),n.connect(r).connect(this.fx);for(let r of[55,58.27,82.41,87.31]){let i=e.createOscillator();i.type=`sawtooth`,i.frequency.value=r,i.detune.value=(Math.random()-.5)*14,i.connect(n),i.start(t),i.stop(t+7)}}voice(e,t,n,r,i,a,o,s,c=0){let l=this.ctx,u=l.currentTime+c,d=l.createOscillator(),f=l.createBiquadFilter(),p=l.createGain();d.type=e,d.frequency.setValueAtTime(t,u),d.frequency.exponentialRampToValueAtTime(n,u+o+s),f.type=`bandpass`,f.frequency.value=r,f.Q.value=i,p.gain.setValueAtTime(1e-4,u),p.gain.linearRampToValueAtTime(a,u+o),p.gain.exponentialRampToValueAtTime(1e-4,u+o+s),d.connect(f).connect(p).connect(this.fx),d.start(u),d.stop(u+o+s+.05)}bark(e=1){if(!(!this.ctx||!this.fx||!this.noise||e<.03))for(let t of[0,.2+Math.random()*.06]){let n=1+(Math.random()-.5)*.12;this.voice(`sawtooth`,720*n,430*n,1350,1.6,.5*e,.012,.13,t),this.voice(`square`,1440*n,900*n,2600,2.5,.08*e,.01,.09,t),this.burst(`bandpass`,1700,1.4,.22*e,.006,.09,t)}}grunt(e=1,t=!1){if(!this.ctx||!this.fx||!this.noise||e<.03)return;if(t){this.voice(`sawtooth`,1100,1500,1600,2,.12*e,.04,.3);return}let n=1+Math.floor(Math.random()*3);for(let t=0;t<n;t++){let n=t*.24;this.voice(`sawtooth`,105,78,320,2.2,.5*e,.02,.2,n),this.burst(`bandpass`,260,3,.35*e,.02,.18,n)}}squeal(e=1){!this.ctx||!this.fx||!this.noise||e<.03||(this.voice(`sawtooth`,620,980,1300,2.4,.3*e,.03,.5),this.burst(`highpass`,2200,.8,.25*e,.005,.12,.45))}blade(){this.ctx&&this.fx&&this.noise&&(this.burst(`bandpass`,6200,4,.12,.04,.18,0,9e3),this.drop(`sine`,3150,3100,.05,.005,1.1,.1),this.drop(`sine`,4720,4700,.03,.005,.8,.1))}stab(){this.ctx&&this.fx&&this.noise&&(this.drop(`sine`,150,55,.7,.004,.22),this.burst(`lowpass`,900,.8,.45,.003,.12),this.burst(`bandpass`,2400,.9,.18,.04,.35,.1,1400))}dark(e,t=0){let n=this.ctx;if(!n||!this.fx||!this.noise)return;if(!this.dread){if(e<=0&&t<=0)return;let r=n.createGain(),i=n.createGain();r.gain.value=0,i.gain.value=0,r.connect(this.fx),i.connect(this.fx);let a=n.createBiquadFilter();a.type=`lowpass`,a.frequency.value=180,a.connect(r);for(let e of[38.9,41.2,43.7,58.3]){let t=n.createOscillator();t.type=`sawtooth`,t.frequency.value=e,t.connect(a),t.start()}let o=n.createBufferSource();o.buffer=this.noise,o.loop=!0;let s=n.createBiquadFilter();s.type=`bandpass`,s.frequency.value=700,s.Q.value=3;let c=n.createOscillator(),l=n.createGain();c.frequency.value=.23,l.gain.value=420,c.connect(l).connect(s.frequency);let u=n.createGain();u.gain.value=.5,o.connect(s).connect(u).connect(r),o.start(0,Math.random()*4),c.start();let d=n.createOscillator(),f=n.createBiquadFilter();d.type=`square`,d.frequency.value=100,f.type=`bandpass`,f.frequency.value=400,f.Q.value=1.5,d.connect(f).connect(i),d.start(),this.dread={out:r,buzz:i}}let r=n.currentTime;this.dread.out.gain.setTargetAtTime(this.muted?0:.32*e,r,.25),this.dread.buzz.gain.setTargetAtTime(this.muted?0:.05*t,r,.02)}shriek(){this.ctx&&this.fx&&this.noise&&(this.burst(`bandpass`,2800,.7,.6,.01,.9,0,900),this.drop(`sawtooth`,196,98,.35,.01,1.4),this.drop(`sawtooth`,207.6,104,.3,.01,1.4),this.drop(`sine`,55,28,.9,.01,2))}blast(e=1){if(!this.ctx||!this.fx||!this.noise||e<.02)return;let t=Math.min(1,e);this.drop(`sine`,62,18,+t,.01,3.4),this.drop(`triangle`,120,30,.4*t,.01,1.6),this.burst(`lowpass`,2400,.6,.9*t,.005,3.8,0,70),this.burst(`lowpass`,600,.7,.8*t,.02,5,.05,40);for(let e=0;e<14;e++)this.burst(`bandpass`,900+Math.random()*3e3,3,.12*t*Math.random()+.03,.002,.08+Math.random()*.2,.2+Math.random()*2.6)}fire(e,t=-1){let n=this.ctx;if(!n||!this.fx||!this.noise)return;if(!this.roar){if(e<=0&&t<0)return;let r=n.createGain(),i=n.createGain();r.gain.value=0,i.gain.value=0,r.connect(this.fx),i.connect(this.fx);let a=n.createBufferSource();a.buffer=this.noise,a.loop=!0;let o=n.createBiquadFilter();o.type=`lowpass`,o.frequency.value=520,a.connect(o).connect(r);let s=n.createBufferSource();s.buffer=this.noise,s.loop=!0,s.playbackRate.value=.7;let c=n.createBiquadFilter();c.type=`bandpass`,c.frequency.value=2600,c.Q.value=.8;let l=n.createGain();l.gain.value=.25,s.connect(c).connect(l).connect(r),a.start(0,Math.random()*4),s.start(0,Math.random()*4);let u=n.createBufferSource();u.buffer=this.noise,u.loop=!0;let d=n.createBiquadFilter();d.type=`bandpass`,d.frequency.value=900,d.Q.value=.6,u.connect(d).connect(i);let f=n.createOscillator(),p=n.createGain();f.type=`sine`,f.frequency.value=2300,p.gain.value=.08,f.connect(p).connect(i),u.start(0,Math.random()*4),f.start(),this.roar={fire:r,jet:i,jb:d,whine:f}}let r=n.currentTime,i=this.roar;i.fire.gain.setTargetAtTime(this.muted?0:.5*Math.min(1,e),r,.3),i.jet.gain.setTargetAtTime(this.muted||t<0?0:.18+.3*t,r,.2),i.jb.frequency.setTargetAtTime(500+900*Math.max(0,t),r,.3),i.whine.frequency.setTargetAtTime(1600+1400*Math.max(0,t),r,.3)}dread;roar;muffle(e){let t=this.ctx;t&&this.duck&&this.muffler&&(this.duck.gain.setTargetAtTime(e?.4:1,t.currentTime,e?.3:.5),this.muffler.frequency.setTargetAtTime(e?420:2e4,t.currentTime,e?.3:.6))}pause(){this.ctx?.suspend()}},qg={current:null},$={x:0,z:0,feet:0,yaw:0,speed:0,seated:!1,down:!1,aboard:!1,carried:new Ee,held:!1,look:null,flying:!1,planeNear:!1,pickNear:!1,cutscene:!1,calm:new URLSearchParams(location.search).has(`calm`)},Jg=[`intro`,`metro`,`leash`,`bus`,`poop`,`home`,`reunion`,`done`],Yg=new URLSearchParams(location.search),Xg=Yg.get(`stage`),Zg=!$.calm&&Yg.get(`story`)!==`0`,Qg={intro:[``,``],metro:[`Lychee odjechała pociągiem do Młocin. Jedź za nią: wsiądź do pociągu w kierunku Młocin.`,`Lychee rode off on a train to Młociny. Follow her: take a train towards Młociny.`],leash:[`Wyjdź na ulicę i szukaj śladów Lychee przy przystankach autobusowych.`,`Go up to the street and look for Lychee's trail by the bus stops.`],bus:[`Ślady prowadzą do autobusu. Jedź autobusem 150 lub 750 do Łomianek i wysiądź na przystanku Łomianki-Szkoła.`,`The trail leads to the bus. Take bus 150 or 750 to Łomianki and get off at Łomianki-Szkoła.`],poop:[`Czy Lychee tu była? Szukaj jej śladów w okolicy przystanku.`,`Was Lychee here? Look for her trail around the stop.`],home:[`Lychee jest blisko domu! Idź na Spokojną 19, za strzałkami.`,`Lychee is near home! Go to Spokojna 19, following the arrows.`],reunion:[``,``],done:[`Lychee jest w domu.`,`Lychee is home.`]},$g={bus:[`Najpierw znajdź jakiś ślad Lychee.`,`Find a sign of Lychee first.`],car:[`Najpierw znajdź jakiś ślad Lychee.`,`Find a sign of Lychee first.`],house:[`Jeszcze nie… Najpierw poszukaj śladów Lychee w okolicy.`,`Not yet… Look around for signs of Lychee first.`]},e_=Xg&&Jg.includes(Xg)?Xg:`intro`,t_=[],n_=0,r_=0;function i_(e,[t,n]){if(!e)return;let[r,i]=e.querySelectorAll(`:scope > [lang]`);r&&(r.textContent=t),i&&(i.textContent=n)}function a_(){let e=document.getElementById(`goal`);if(!e)return;let t=Qg[e_];i_(e,t),e.classList.toggle(`show`,Zg&&!!t[0]),e.classList.remove(`fresh`),e.offsetWidth,e.classList.add(`fresh`)}var o_={get on(){return Zg},get stage(){return e_},reached(e){return Jg.indexOf(e_)>=Jg.indexOf(e)},can(e){return Zg?e===`house`?this.reached(`home`):this.reached(`bus`):!0},deny(e){let t=performance.now();t-r_<2500||(r_=t,this.say($g[e],2.6))},say(e,t=3.5){let n=document.getElementById(`storyHint`);i_(n,e),n?.classList.add(`show`),n_=performance.now()+t*1e3},fence:null,fenced(e,t){let n=this.fence;return!!n&&!this.can(`house`)&&Math.hypot(e-n.x,t-n.z)<n.r},go(e){if(e!==e_){e_=e,a_();for(let t of t_)t(e)}},onStage(e){t_.push(e)},tick(){n_&&performance.now()>n_&&(n_=0,document.getElementById(`storyHint`)?.classList.remove(`show`))}};window.story=o_;var s_=[[0,1.58,.01],[0,1.44,0],[-.2,1.39,0],[.2,1.39,0],[-.23,1.1,.02],[.23,1.1,.02],[-.24,.83,.06],[.24,.83,.06],[0,.95,0],[-.1,.9,0],[.1,.9,0],[-.1,.49,.03],[.1,.49,.03],[-.1,.08,-.02],[.1,.08,-.02],[0,1.19,0]],c_=[.11,.07,.07,.07,.055,.055,.05,.05,.1,.08,.08,.07,.07,.06,.06,.11],l_=s_.map((e,t)=>t===8||t===15?.5:1),u_=[[0,1,1],[1,15,1],[15,8,1],[1,2,1],[1,3,1],[2,3,1],[2,4,1],[4,6,1],[3,5,1],[5,7,1],[8,9,1],[8,10,1],[9,10,1],[9,11,1],[11,13,1],[10,12,1],[12,14,1],[15,2,1],[15,3,1],[15,9,1],[15,10,1],[2,9,1],[3,10,1],[2,10,.5],[3,9,.5]],d_=[[0,15,.3],[0,2,.2],[0,3,.2],[11,15,.42],[12,15,.42],[13,9,.4],[14,10,.4],[6,2,.2],[7,3,.2],[11,12,.13],[13,14,.13],[6,15,.12],[7,15,.12]],f_=1.5,p_=class{mat;group=new A;p=s_.map(()=>new L);q=s_.map(()=>new L);v=s_.map(()=>new L);gy=s_.map(()=>0);walls=s_.map(()=>[]);landed=s_.map(()=>!0);parts=[];rest;r;boneLen;limitLen;hit=null;held=!1;site=!1;pins=new Map;t=0;onThud=null;lastThud=0;still=0;frozen=!1;constructor(e,t,n,r=1.69){this.mat=t;let i=r/1.69;this.rest=s_.map(([e,t,n])=>[e*i,t*i,n*i]),this.r=c_.map(e=>e*i),this.boneLen=u_.map(([e,t])=>this.len(e,t)),this.limitLen=d_.map(([,,e])=>e*i);let a=this.group;a.name=`ragdoll`,a.visible=!1,e.add(a);let o=(e,n,r,i)=>{let o=new bu(t,!0);o.holes=[],i(o,this.len(e,n));let s=o.mesh();s.frustumCulled=!1,s.matrixAutoUpdate=!0,a.add(s),this.parts.push({mesh:s,a:e,b:n,kind:r})},s=(e,t,n,r,a)=>o(e,t,`bone`,(e,t)=>{e.paint(n).box(0,0,0,r*i,t+.02,r*i*1.05),a?.(e,t)});for(let[e,t,r]of[[2,4,6],[3,5,7]])s(e,t,n.coat,.1),s(t,r,n.coat,.09,(e,t)=>e.paint(n.skin).box(0,-t/2-.05*i,0,.08*i,.1*i,.07*i));for(let[e,t,r]of[[9,11,13],[10,12,14]])s(e,t,n.legs,.14),s(t,r,n.legs,.12,(e,t)=>e.paint(n.shoes).box(0,-t/2-.02*i,.06*i,.11*i,.08*i,.26*i));o(1,8,`torso`,e=>{e.paint(n.coat).box(0,0,0,.4*i,.48*i,.24*i),e.paint(n.skin).box(0,.27*i,0,.09*i,.07*i,.09*i)}),o(9,10,`pelvis`,e=>e.paint(n.legs).box(0,0,0,.36*i,.2*i,.22*i)),o(0,1,`head`,e=>{e.paint(n.skin).box(0,0,.005*i,.18*i,.22*i,.2*i),e.paint(n.hair).box(0,.1*i,-.015*i,.19*i,.05*i,.21*i),e.box(0,.02*i,-.09*i,.19*i,.17*i,.04*i),e.paint(1447446).box(-.042*i,.025*i,.101*i,.03*i,.018*i,.01*i),e.box(.042*i,.025*i,.101*i,.03*i,.018*i,.01*i)})}len(e,t){let n=this.rest;return Math.hypot(n[e][0]-n[t][0],n[e][1]-n[t][1],n[e][2]-n[t][2])}get pelvis(){return this.p[8]}get middle(){let e=new L;for(let t of this.p)e.add(t);return e.divideScalar(this.p.length)}get head(){return this.p[0]}get floor(){return this.gy[8]}get speed(){return Math.max(...this.v.map(e=>e.length()))}get boneError(){return Math.max(...u_.map(([e,t],n)=>Math.abs(this.p[e].distanceTo(this.p[t])-this.boneLen[n])))}throw(e,t,n,r,i){this.hit=e,this.t=0,this.lastThud=0,this.still=0,this.group.visible=!0;let a=Math.cos(i),o=-Math.sin(i),s=-Math.sin(i),c=-Math.cos(i),l=(Math.random()-.5)*.2;for(let i=0;i<s_.length;i++){let[u,d,f]=this.rest[i],p=s_[i][1];this.p[i].set(t+a*u+s*f,r+d,n+o*u+c*f);let m,h;e.kind===`bus`?(m=1.08+.04*p,h=.1*e.v+(p>1?.8:.3)):(m=p<.95?1.05:Math.max(.12,1.05-(p-.95)*1.5),h=p<.95?.16*e.v*(1-p)+.4:.05),this.v[i].set(e.fx*e.v*m+e.fz*e.v*l*p,h,e.fz*e.v*m-e.fx*e.v*l*p),this.landed[i]=!0}this.survey();let u=0;for(let e=0;e<s_.length;e++)u=Math.max(u,this.gy[e]+this.r[e]-this.p[e].y);for(let e of this.p)e.y+=u;let d=e.body();if(d){let e={front:0,left:0,right:0},t=Math.cos(d.yaw),n=Math.sin(d.yaw);for(let r=0;r<s_.length;r++){let i=this.p[r].x-d.x,a=this.p[r].z-d.z,o=this.p[r].y-d.y,s=this.r[r],c=i*t-a*n,l=i*n+a*t;for(let[t,n,r,i,a,u]of d.boxes)c<t-s||c>n+s||o<r-s||o>i+s||l<a-s||l>u+s||(e.front=Math.max(e.front,u+s-l),e.left=Math.max(e.left,c-(t-s)),e.right=Math.max(e.right,n+s-c))}let r=0,i=0;e.front<=Math.min(e.left,e.right)+.3?(r=n*e.front,i=t*e.front):e.left<e.right?(r=-t*e.left,i=n*e.left):(r=t*e.right,i=-n*e.right);for(let e of this.p)e.x+=r+Math.sign(r)*.01,e.z+=i+Math.sign(i)*.01}this.pose()}survey(){for(let e=0;e<s_.length;e++){let t=this.p[e],n=Kl(t.x,t.z),r=t.y>n-1.5?n:-1/0;for(let n of an){if(t.x<n.x0||t.x>n.x1||t.z<n.z0||t.z>n.z1)continue;let i=n.height(t.z,t.x);i>r&&i<t.y-this.r[e]+.04&&(r=i)}this.gy[e]=r===-1/0?Math.min(this.gy[e],t.y-this.r[e]):r,this.walls[e]=gn(t.x,t.z)}}step(e){this.frozen||e<=0||(this.t+=e,this.simulate(e),this.pose(),this.t>f_&&this.speed<.3?this.still+=e:this.still=0)}get resting(){return this.still>1}simulate(e){let t=e/8,n=this.t<f_?this.hit?.body()??null:null;this.survey();let r=new L,i=new L,a=new L,o=new L,s=new L,c=this.r;for(let e=0;e<8;e++){for(let e=0;e<s_.length;e++)this.q[e].copy(this.p[e]),this.v[e].y-=9.81*t,this.p[e].addScaledVector(this.v[e],t);let l=(8-e-1)*t,u=n?n.x-n.vx*l:0,d=n?n.z-n.vz*l:0,f=[];for(let e=0;e<3;e++){u_.forEach(([e,t,n],r)=>this.keep(e,t,this.boneLen[r],n,!1)),d_.forEach(([e,t],n)=>this.keep(e,t,this.limitLen[n],1,!0)),a.subVectors(this.p[10],this.p[9]).normalize(),i.subVectors(this.p[1],this.p[8]).normalize(),o.crossVectors(a,i).normalize();for(let[e,t,n]of[[9,11,13],[10,12,14]]){s.addVectors(this.p[e],this.p[n]).multiplyScalar(.5);let i=r.subVectors(this.p[t],s).dot(o);i<.02&&this.bend(t,e,n,o,.02-i)}a.subVectors(this.p[3],this.p[2]).normalize(),o.crossVectors(a,i).normalize();for(let[e,t,n]of[[2,4,6],[3,5,7]]){s.addVectors(this.p[e],this.p[n]).multiplyScalar(.5);let i=r.subVectors(this.p[t],s).dot(o);i>-.01&&this.bend(t,e,n,o,-.01-i)}for(let e=0;e<s_.length;e++){let t=this.p[e],r=c[e];for(let n of this.walls[e]){if(t.y+r<n.y0||t.y-r>n.y1)continue;let e=n.bx-n.ax,i=n.bz-n.az,a=e*e+i*i,o=a>0?Math.min(1,Math.max(0,((t.x-n.ax)*e+(t.z-n.az)*i)/a)):0,s=t.x-(n.ax+e*o),c=t.z-(n.az+i*o),l=Math.hypot(s,c);l>=r||l===0||(t.x+=s/l*(r-l),t.z+=c/l*(r-l))}n&&this.box(t,r,n,u,d)&&(f[e]=!0),t.y<this.gy[e]+r&&(t.y=this.gy[e]+r)}for(let[e,t]of this.pins)this.p[e].copy(t)}let p=0;for(let e=0;e<s_.length;e++)this.p[e].y<=this.gy[e]+c[e]+.02&&p++;let m=p>=3?Math.exp(-2.2*t):1;for(let e=0;e<s_.length;e++){let r=this.p[e],i=this.v[e],a=c[e],o=i.y;if(i.subVectors(r,this.q[e]).divideScalar(t),f[e]&&n&&(i.x=n.vx+(i.x-n.vx)*.9,i.z=n.vz+(i.z-n.vz)*.9),r.y<=this.gy[e]+a+1e-4){let n=Math.hypot(i.x,i.z),r=Math.min(n,6.5*t);n>0&&(i.x-=i.x/n*r,i.z-=i.z/n*r),i.y=o<0?Math.min(i.y,-o*.12):Math.min(i.y,o),!this.landed[e]&&(e===8||e===15||e===0)&&o<-2.2&&this.t-this.lastThud>.12&&(this.lastThud=this.t,this.onThud?.(Math.min(1,-o/7))),this.landed[e]=!0}else r.y>this.gy[e]+a+.05&&(this.landed[e]=!1);i.x*=m,i.z*=m,i.multiplyScalar(1-.03*t);let s=(this.hit?.v??10)*1.4+5;i.lengthSq()>s*s&&i.setLength(s)}}}bend(e,t,n,r,i){this.p[e].addScaledVector(r,i*2/3),this.p[t].addScaledVector(r,-i/3),this.p[n].addScaledVector(r,-i/3)}keep(e,t,n,r,i){let a=this.p[e],o=this.p[t],s=o.x-a.x,c=o.y-a.y,l=o.z-a.z,u=Math.hypot(s,c,l);if(u<1e-6||i&&u>=n)return;let d=l_[e],f=l_[t],p=(u-n)/u/(d+f)*r;a.x+=s*p*d,a.y+=c*p*d,a.z+=l*p*d,o.x-=s*p*f,o.y-=c*p*f,o.z-=l*p*f}box(e,t,n,r,i){let a=Math.cos(n.yaw),o=Math.sin(n.yaw),s=e.x-r,c=e.z-i,l=e.y-n.y,u=s*a-c*o,d=s*o+c*a,f=!1,p=l;for(let[e,r,i,a,o,s]of n.boxes){if(u<e-t||u>r+t||p<i-t||p>a+t||d<o-t||d>s+t)continue;let n=a+t-p,c=s+t-d,l=d-(o-t),m=r+t-u,h=u-(e-t),g=Math.min(n,c,l,m,h);g===n?p+=n:g===c?d+=c:g===l?d-=l:g===m?u+=m:u-=h,f=!0}return f?(e.set(r+u*a+d*o,n.y+p,i-u*o+d*a),!0):!1}pose(){let e=new L,t=new L,n=new L,r=new L,i=new _e,a=new L,o=this.p;for(let s of this.parts)s.kind===`torso`?(e.subVectors(o[1],o[8]),r.subVectors(o[3],o[2]),a.copy(o[2]).add(o[3]).add(o[9]).add(o[10]).multiplyScalar(.25)):s.kind===`pelvis`?(e.subVectors(o[15],o[8]),r.subVectors(o[10],o[9]),a.addVectors(o[9],o[10]).multiplyScalar(.5).addScaledVector(e.clone().normalize(),.03)):s.kind===`head`?(e.subVectors(o[0],o[1]),r.subVectors(o[3],o[2]),a.copy(o[0])):(e.subVectors(o[s.a],o[s.b]),r.subVectors(o[3],o[2]),(s.a===9||s.a===10||s.a===11||s.a===12)&&r.subVectors(o[10],o[9]),a.addVectors(o[s.a],o[s.b]).multiplyScalar(.5)),e.normalize(),t.copy(r).addScaledVector(e,-r.dot(e)),t.lengthSq()<1e-8&&t.set(1,0,0),t.normalize(),n.crossVectors(t,e),i.makeBasis(t,e,n),s.mesh.quaternion.setFromRotationMatrix(i),s.mesh.position.copy(a)}freeze(){this.frozen=!0}wake(){this.frozen&&(this.frozen=!1,this.still=0)}lift(e,t,n){let r=0;for(let i=0;i<this.p.length;i++){let a=this.p[i],o=n+this.r[i];Math.abs(a.x-e)>o||Math.abs(a.z-t)>o||(a.x-e)**2+(a.z-t)**2>o*o||(r=Math.max(r,a.y+this.r[i]-this.gy[i]))}return r}nudge(e,t,n,r,i){let a=!1;for(let o=0;o<this.p.length;o++){let s=this.p[o],c=n+this.r[o];(s.x-e)**2+(s.z-t)**2>c*c||(a||this.wake(),a=!0,this.v[o].x=this.v[o].x*.5+r*.35,this.v[o].z=this.v[o].z*.5+i*.35,this.v[o].y=Math.max(this.v[o].y,.9))}return a}near(e,t,n){let r=this.p[8];return Math.abs(r.x-e)<n+1.4&&Math.abs(r.z-t)<n+1.4}dispose(){this.group.parent?.remove(this.group),this.group.traverse(e=>{e instanceof R&&e.geometry.dispose()})}},m_=new class{list=[];parent=null;mat=null;audio=null;eye=new Ee;init(e,t){this.parent=e,this.mat=t}get count(){return this.list.length}far(e,t){return 1/(1+((e-this.eye.x)**2+(t-this.eye.y)**2)/250)}knock(e,t,n,r,i,a,o){if(!this.parent||!this.mat)return;for(;this.list.length>=30;){let e=0,t=-1;this.list.forEach((n,r)=>{let i=this.eye.distanceTo(new Ee(n.pelvis.x,n.pelvis.z))-(n.site?1e5:0);i>t&&(t=i,e=r)}),this.list.splice(e,1)[0].dispose()}let s=new p_(this.parent,this.mat,e,t);s.onThud=e=>this.audio?.thud(e*this.far(s.pelvis.x,s.pelvis.z)),s.throw(n,r,i,a,o),this.list.push(s),this.audio?.crash(n.kind,n.v,this.far(r,i))}update(e,t,n){this.eye.set(t,n);for(let r=this.list.length-1;r>=0;r--){let i=this.list[r];!i.site&&Math.hypot(i.pelvis.x-t,i.pelvis.z-n)>320?(i.dispose(),this.list.splice(r,1)):i.frozen||i.held||(i.step(Math.min(e,.05)),i.resting&&i.freeze())}}clear(){for(let e of this.list)e.dispose();this.list.length=0}spots(){return this.list.filter(e=>e.t>.6).map(e=>e.middle)}get bodies(){return this.list}lift(e,t,n){let r=0;for(let i of this.list)i.t>.3&&i.near(e,t,n)&&(r=Math.max(r,i.lift(e,t,n)));return r}nudge(e,t,n,r,i){for(let a of this.list)a.t>.3&&a.near(e,t,n)&&a.nudge(e,t,n,r,i)}remove(e){let t=this.list.indexOf(e);t>=0&&this.list.splice(t,1),e.dispose()}stats(){return this.list.map(e=>({at:e.pelvis.toArray().map(e=>+e.toFixed(2)),frozen:e.frozen,t:+e.t.toFixed(2),bones:+e.boneError.toFixed(3)}))}},h_={coat:3100527,legs:2964053,skin:0xe2bc9f,hair:3811870,shoes:1710618},g_=.85,__=6.6,v_=7.4;function y_(e){let t=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};return 1-.72*t(.15,.7,e)+.32*t(3.8,5,e)}var b_=new class{active=!1;scale=1;audio=null;onUp=null;body=null;walkHere=null;toRoad=null;hit=null;pending=null;back=null;t=0;worded=!1;darkened=!1;place={x:0,z:0,feet:0,yaw:0,ok:!1};focus=new L;orbit=0;base=0;from=new L;screen=null;last=null;canvas=null;init(e,t,n,r){this.walkHere=n,this.toRoad=r,this.body=new p_(e,t,h_),this.body.onThud=e=>this.audio?.thud(e),this.screen=document.getElementById(`wasted`),this.canvas=document.querySelector(`canvas`)}safe(e,t,n,r){Object.assign(this.place,{x:e,z:t,feet:n,yaw:r,ok:!0})}screech(e){this.audio?.screech(this.active?0:e)}start(e,t,n,r,i=null){!this.active&&this.body&&(this.pending={hit:e,x:t,z:n,feet:r,back:i},this.active=!0)}reset(){this.pending=null,this.hit=null,this.active=!1,this.scale=1,this.body&&(this.body.group.visible=!1),this.look(!1,!1,!1),this.audio?.muffle(!1)}look(e,t,n){let r=this.screen;document.body.classList.toggle(`down`,e),r&&(this.hit&&(r.dataset.kind=this.hit.kind),r.classList.toggle(`grey`,e),r.classList.toggle(`word`,t),r.classList.toggle(`dark`,n)),this.canvas&&(this.canvas.style.filter=e?`grayscale(1) contrast(1.12) brightness(.82)`:``)}update(e,t){let n=this.body;if(!n)return;if(this.pending){let{hit:e,x:r,z:i,feet:a,back:o}=this.pending;this.pending=null,this.hit=e,this.back=o,this.t=0,this.worded=!1,this.darkened=!1,this.orbit=0,n.throw(e,r,i,a,t.rotation.y),this.from.copy(t.position),this.focus.copy(n.pelvis);let s=e.fz,c=-e.fx;(this.from.x-this.focus.x)*s+(this.from.z-this.focus.z)*c<0&&(s=-s,c=-c),this.base=Math.atan2(s*.8+e.fx*.6,c*.8+e.fz*.6),this.audio?.crash(e.kind,e.v),this.look(!1,!1,!1),t.zoom!==1&&(t.zoom=1,t.updateProjectionMatrix())}if(!this.active)return;this.t+=e;let r=this.t;this.scale=y_(r),n.step(Math.min(e,.05)*this.scale),r>.15&&this.look(!0,r>g_,r>__),!this.worded&&r>g_&&(this.worded=!0,this.audio?.sting(),this.audio?.muffle(!0)),this.focus.lerp(n.pelvis,1-Math.exp(-e*4)),this.orbit+=e*.16;let i=this.base+this.orbit,a=Math.min(1,r/3),o=a*a*(3-2*a),s=this.focus.y<Kl(this.focus.x,this.focus.z)-1.5,c=s?1.7+1.1*o:2.4+3.2*o,l=s?1.1+.7*o:1.3+1.6*o,u=new L(this.focus.x+Math.sin(i)*c,this.focus.y+l,this.focus.z+Math.cos(i)*c);s||(u.y=Math.max(u.y,Kl(u.x,u.z)+.5)),t.position.lerp(u,1-Math.exp(-e*(r<.4?3.5:2.5)));let d=this.focus.x-t.position.x,f=this.focus.y+.25-t.position.y,p=this.focus.z-t.position.z,m=Math.hypot(d,p)||.001,h=Math.min(1,Math.max(0,(r-.5)/.9)),g=Math.atan2(f,m)+.31*h*h*(3-2*h);if(t.lookAt(t.position.x+d/m*Math.cos(g),t.position.y+Math.sin(g),t.position.z+p/m*Math.cos(g)),!this.darkened&&r>v_){this.darkened=!0;let e=n.pelvis.x,r=n.pelvis.z,i=this.place.ok&&Math.hypot(this.place.x-e,this.place.z-r)<60,a=this.back??(i?this.place:this.offRoad(e,r,t.rotation.y));this.back=null;let o=e-a.x,s=r-a.z,c=Math.hypot(o,s)>1?Math.atan2(-o,-s):a.yaw;this.walkHere?.(a.x,a.z),this.onUp?.(a.x,a.z,a.feet,c),n.group.visible=!1,this.active=!1,this.scale=1,this.last=this.hit?.kind??null,this.hit=null,this.audio?.muffle(!1),this.look(!1,!1,!1)}}offRoad(e,t,n){for(let r of[3,5,7,10,14,18,24])for(let i=0;i<16;i++){let a=i/16*Math.PI*2,o=e+Math.sin(a)*r,s=t+Math.cos(a)*r;if((this.toRoad?.(o,s)??9)>3.4)return{x:o,z:s,feet:Kl(o,s),yaw:n}}return{x:e,z:t,feet:Kl(e,t),yaw:n}}stats(){let e=this.body;return{active:this.active,t:+this.t.toFixed(2),scale:+this.scale.toFixed(2),kind:this.hit?.kind??this.last,pelvis:e.pelvis.toArray().map(e=>+e.toFixed(2)),head:e.head.toArray().map(e=>+e.toFixed(2)),speed:+e.speed.toFixed(2),safe:this.place.ok?[+this.place.x.toFixed(1),+this.place.z.toFixed(1)]:null,bones:e.boneError}}},x_=[.79866,.60178],S_=[.60178,-.79866],C_=(e,t)=>e*S_[0]+t*x_[0],w_=(e,t)=>e*S_[1]+t*x_[1],T_=/^(trunk|primary|secondary|tertiary)(_link)?$/,E_=/^(unclassified|residential|living_street|busway)$/,D_={250:`#d23a2f`,150:`#2a6fd6`},O_=new class{goal=null;el=null;canvas=null;note=null;camera=null;roads=null;lines=[];stops=[];scale=.3;open=!1;init(e){this.camera=e;let t=document.createElement(`div`);t.id=`map`,t.style.cssText=`position:fixed;inset:6vh 8vw;display:none;z-index:40;background:#efede6;border:2px solid #333;border-radius:6px;overflow:hidden;font:12px system-ui,sans-serif;color:#222`;let n=document.createElement(`canvas`);n.style.cssText=`width:100%;height:100%;display:block`;let r=document.createElement(`div`);r.style.cssText=`position:absolute;left:10px;bottom:8px;background:rgba(255,255,255,.85);padding:4px 8px;border-radius:4px`,t.append(n,r),document.body.append(t),this.el=t,this.canvas=n,this.note=r,window.addEventListener(`wheel`,e=>{this.open&&(e.stopImmediatePropagation(),e.preventDefault(),this.zoom(e.deltaY<0?1.25:.8))},{capture:!0,passive:!1}),window.addEventListener(`keydown`,e=>{this.open&&(e.key===`+`||e.key===`=`||e.code===`NumpadAdd`?this.zoom(1.25):(e.key===`-`||e.code===`NumpadSubtract`)&&this.zoom(.8))})}zoom(e){this.scale=Math.min(4,Math.max(.04,this.scale*e))}toggle(e=!this.open){this.el&&(this.open=e,this.el.style.display=e?`block`:`none`,e&&(this.build(),this.frame()))}build(){let e=bd;if(this.roads||!e)return;let t=e=>{let t=[],n=1/0,r=-1/0,i=1/0,a=-1/0;for(let o=0;o+1<e.length;o+=2){let s=C_(e[o],e[o+1]),c=w_(e[o],e[o+1]);t.push(s,c),n=Math.min(n,s),r=Math.max(r,s),i=Math.min(i,c),a=Math.max(a,c)}return{p:t,x0:n,x1:r,y0:i,y1:a}},n={major:[],minor:[],service:[]},r=(e,r)=>{r.length<4||(T_.test(e)?n.major.push(t(r)):E_.test(e)?n.minor.push(t(r)):e===`service`&&n.service.push(t(r)))};for(let t of Object.values(e.tiles))for(let e of t.roads)r(e[0],e[3]);for(let e of Nd())r(e[0],e[3]);this.roads=n;let i=[[e.out,D_[250]],[e.back,D_[250]]];e.ways?.out150&&i.push([e.ways.out150,D_[150]]),e.ways?.back150&&i.push([e.ways.back150,D_[150]]);let a=new Set;for(let[e,n]of i){this.lines.push({colour:n,line:t(e.path)});let r=e.path,i=0,o=0;for(let t of[...e.stops].sort((e,t)=>e[2]-t[2])){for(;o+3<r.length;){let e=Math.hypot(r[o+2]-r[o],r[o+3]-r[o+1]);if(i+e>=t[2])break;i+=e,o+=2}let e=Math.hypot(r[o+2]-r[o],r[o+3]-r[o+1])||1,s=Math.min(1,Math.max(0,(t[2]-i)/e)),c=r[o]+(r[o+2]-r[o])*s,l=r[o+1]+(r[o+3]-r[o+1])*s,u=t[0]+n;this.stops.push({x:C_(c,l),y:w_(c,l),name:a.has(u)?``:t[0],colour:n}),a.add(u)}}}frame=()=>{if(!this.open)return;requestAnimationFrame(this.frame);let e=this.canvas,t=this.camera,n=Math.min(2,window.devicePixelRatio||1),r=e.clientWidth,i=e.clientHeight;(e.width!==Math.round(r*n)||e.height!==Math.round(i*n))&&(e.width=Math.round(r*n),e.height=Math.round(i*n));let a=e.getContext(`2d`);a.setTransform(n,0,0,n,0,0),a.fillStyle=`#efede6`,a.fillRect(0,0,r,i);let o=K.id===`mlociny`&&!!bd;if(this.note.textContent=o?`M – zamknij / close · kółko, + − – przybliżenie / zoom · `+(this.scale>=1?Math.round(100/this.scale)+` m`:(100/this.scale/1e3).toFixed(1)+` km`)+` = 100 px`:`Mapa jest tylko na Młocinach i w drodze do Łomianek. / The map covers Młociny and the way to Łomianki only. M – zamknij / close`,!o||!this.roads)return;let s=C_(t.position.x,t.position.z),c=w_(t.position.x,t.position.z),l=this.scale,u=s-r/2/l,d=s+r/2/l,f=c-i/2/l,p=c+i/2/l,m=e=>r/2+(e-s)*l,h=e=>i/2+(e-c)*l,g=(e,t,n)=>{a.beginPath();for(let t of e)if(!(t.x1<u||t.x0>d||t.y1<f||t.y0>p)){a.moveTo(m(t.p[0]),h(t.p[1]));for(let e=2;e<t.p.length;e+=2)a.lineTo(m(t.p[e]),h(t.p[e+1]))}a.strokeStyle=t,a.lineWidth=n,a.lineJoin=`round`,a.lineCap=`round`,a.stroke()},_=(e,t)=>Math.max(t,e*l);g(this.roads.service,`#cfcabe`,_(3,.6)),g(this.roads.minor,`#b9b3a6`,_(6,1)),g(this.roads.major,`#9a9283`,_(10,1.6));for(let{colour:e,line:t}of this.lines)g([t],e,_(3,2.5));a.font=`11px system-ui,sans-serif`;for(let e of this.stops)e.x<u-50||e.x>d+50||e.y<f-50||e.y>p+50||(a.beginPath(),a.arc(m(e.x),h(e.y),4,0,Math.PI*2),a.fillStyle=`#fff`,a.fill(),a.lineWidth=2,a.strokeStyle=e.colour,a.stroke(),e.name&&l>=.25&&(a.fillStyle=`#222`,a.fillText(e.name,m(e.x)+6,h(e.y)-5)));if(this.goal){let e=m(C_(this.goal.x,this.goal.z)),t=h(w_(this.goal.x,this.goal.z));a.beginPath(),a.arc(e,t,9,0,Math.PI*2),a.fillStyle=`rgba(255,196,40,.9)`,a.fill(),a.lineWidth=2.5,a.strokeStyle=`#7a4a00`,a.stroke(),a.fillStyle=`#5a3200`,a.beginPath(),a.arc(e,t+2,3,0,Math.PI*2),a.fill();for(let n of[-.9,-.3,.3,.9])a.beginPath(),a.arc(e+Math.sin(n)*5,t-2.5-Math.cos(n)*2,1.4,0,Math.PI*2),a.fill()}let v=t.rotation.y,y=-Math.sin(v),b=-Math.cos(v),x=C_(y,b),S=w_(y,b);a.beginPath(),a.moveTo(r/2+x*16,i/2+S*16),a.lineTo(r/2-S*6,i/2+x*6),a.lineTo(r/2+S*6,i/2-x*6),a.closePath(),a.fillStyle=`rgba(20,20,20,.55)`,a.fill(),a.beginPath(),a.arc(r/2,i/2,6,0,Math.PI*2),a.fillStyle=`#ff2d2d`,a.fill(),a.lineWidth=2,a.strokeStyle=`#fff`,a.stroke(),a.fillStyle=`rgba(255,255,255,.85)`,a.fillRect(8,8,150,50),a.lineWidth=4,a.strokeStyle=D_[250],a.beginPath(),a.moveTo(16,22),a.lineTo(40,22),a.stroke(),a.strokeStyle=D_[150],a.beginPath(),a.moveTo(16,42),a.lineTo(40,42),a.stroke(),a.fillStyle=`#222`,a.fillText(`250`,46,26),a.fillText(`150, 750`,46,46),a.font=`bold 13px system-ui,sans-serif`,a.fillText(`N ↑`,r-36,22);let C=`© OpenStreetMap contributors`;a.font=`10px system-ui,sans-serif`;let w=a.measureText(C).width;a.fillStyle=`rgba(255,255,255,.8)`,a.fillRect(r-w-14,i-19,w+8,14),a.fillStyle=`#333`,a.fillText(C,r-w-10,i-8)}},{damp:k_,clamp:A_}=oe,j_=e=>Math.atan2(Math.sin(e),Math.cos(e)),M_=()=>o_.on&&o_.stage===`intro`&&K.id===`swietokrzyska`?{x:2.4,z:12.6,yaw:-.45,pitch:-.03}:{...K.start,pitch:-.03},N_=vr,P_=1.75,F_=[],I_=[],L_=[],R_=Lg-N_,z_=Ig-N_,B_=Rg-N_-.02,V_=()=>Math.abs(K.trackX-K.platformHalf)+.25+N_;function H_(e,t,n,r){if(!e.visible)return;let i=-t*K.trackX,a=V_(),o=K.layout===`side`?-1:1,s=(r,a,o,s,c,l)=>{let u=i+t*a,d=i+t*o,f=e.front+t*s,p=e.front+t*c;r.push({x0:Math.min(u,d),x1:Math.max(u,d),z0:Math.min(f,p),z1:Math.max(f,p),track:n,inward:l})},c=e.doors*(Sg-.03)-N_;for(let n of Fg){let l=n.back+N_,u=n.front-N_;s(F_,-R_,R_,l,u);for(let d of n.doors)s(F_,-z_,z_,Math.max(l,d-B_),Math.min(u,d+B_)),L_.push({x:i,z:e.front+t*d,r:.02,y0:-3,y1:4.3}),c>0&&r&&s(I_,o*(z_-.02),o*(a+.05),d-c,d+c,-t*o)}}var U_=(e,t)=>t.x>=e.x0-1e-6&&t.x<=e.x1+1e-6&&t.y>=e.z0-1e-6&&t.y<=e.z1+1e-6,W_=()=>0;function G_(e,t){let n=1/0,r=e.x,i=e.y,a=-1/0,o=(o,s,c)=>{let l=A_(e.x,o.x0,o.x1),u=A_(e.y,o.z0,o.z1),d=s(u,l);if(Math.abs(d-t)>.35)return;let f=(l-e.x)**2+(u-e.y)**2;(f<n-1e-9||f<=n+1e-9&&d>a)&&(n=f,r=l,i=u,a=d)};for(let e of an)o(e,e.height,e);for(let e of[F_,I_])for(let t of e)o(t,W_,null);return n===1/0?t:(e.set(r,i),a)}function K_(e,t){let n=!0,r=t+P_;for(let{x:i,z:a,r:o,y0:s,y1:c}of[...sn,...L_,...ln]){if(t>=c||r<=s)continue;let l=e.x-i,u=e.y-a,d=o+N_,f=l*l+u*u;if(f>=d*d||f===0)continue;let p=d/Math.sqrt(f)-1;e.x+=l*p,e.y+=u*p,n=!1}for(let{x:i,z:a,w:o,d:s,y0:c,y1:l}of on){if(t>=l||r<=c)continue;let u=e.x-A_(e.x,i-o,i+o),d=e.y-A_(e.y,a-s,a+s),f=u*u+d*d;if(f>=N_*N_||f===0)continue;let p=N_/Math.sqrt(f)-1;e.x+=u*p,e.y+=d*p,n=!1}for(let{ax:i,az:a,bx:o,bz:s,y0:c,y1:l}of gn(e.x,e.y)){if(t>=l||r<=c)continue;let u=o-i,d=s-a,f=u*u+d*d,p=f>0?A_(((e.x-i)*u+(e.y-a)*d)/f,0,1):0,m=e.x-(i+u*p),h=e.y-(a+d*p),g=m*m+h*h;if(g>=N_*N_||g===0)continue;let _=N_/Math.sqrt(g)-1;e.x+=m*_,e.y+=h*_,n=!1}return n}function q_(e,t){for(let n=0;n<6;n++)if(t=G_(e,t),K_(e,t))return t;return t=G_(e,t),K_(e,t)?t:NaN}function J_(e,t,n){let r=new Ee(e,t),i=q_(r,n);return Number.isNaN(i)?null:{x:r.x,z:r.y,feet:i}}function Y_(e,t,n){let r=new Ee(M_().x,M_().z),i=new Ee,a=new Ee,o=new Ee,s=new Set,c=new Kg;b_.audio=c,O_.init(t),m_.audio=c,Or((e,t)=>{if(!N)return;let n=e.trackX-t.trackX;r.x+=N===`south`?-n:n,$.carried.x+=N===`south`?-n:n});let l=!1;try{l=localStorage.getItem(em.guide)===`1`}catch{}let u=e=>document.body.classList.toggle(`help`,e&&!l);u(document.body.classList.contains(`help`));let d=()=>{l=!l,document.body.classList.toggle(`help`,!l);try{localStorage.setItem(em.guide,l?`1`:`0`)}catch{}},f=M_().pitch,p=M_().yaw,m=1.564,h=0,g=0,_=!1,v=0,y=new L,b=p,x=f,S=0,C=0,w=0,T=!1,E=!1,D=null,O=0,k=0,A=null,j=0,M=0,N=null,P=null,ee=e=>K.terminates!==e||N===e||P===e,F={south:Vr.south.front,north:Vr.north.front},I=document.getElementById(`stick`),te=document.getElementById(`stickKnob`),ne=document.getElementById(`btnCrouch`),re=document.getElementById(`btnMute`),ie=document.getElementById(`btnRestart`);function ae(){A=null,j=0,M=0,I?.classList.remove(`active`),te&&(te.style.transform=``)}function oe(e,t){if(!I||!te)return;let n=I.getBoundingClientRect(),r=n.width*.34,i=e-(n.left+n.width*.5),a=t-(n.top+n.height*.5),o=Math.hypot(i,a),s=Math.min(o,r),c=o>0?i/o:0,l=o>0?a/o:0,u=s/r;if(te.style.transform=`translate(${(c*s).toFixed(1)}px,${(l*s).toFixed(1)}px)`,u<.08)j=0,M=0;else{let e=(u-.08)/.92;j=c*e,M=-l*e}}let se=1;e.addEventListener(`wheel`,e=>{e.preventDefault(),se=A_(se*Math.exp(-e.deltaY*.0015),1,4)},{passive:!1});function ce(e,n){let r=t.zoom;b-=A_(e,-350,350)*.00192/r,x=A_(x-A_(n,-350,350)*.00192/r,-1.42,1.42)}let le=()=>document.pointerLockElement===e;function ue(){Zl.running=!0,c.start(),u(!1)}let R=()=>{s.clear(),T=!1,D=null,ae(),i.set(0,0)};function de(){b_.reset();let e=M_();r.set(e.x,e.z),b=p=e.yaw,x=f=e.pitch,m=1.564,h=S=C=w=g=0,E=!1,ne?.setAttribute(`aria-pressed`,`false`),N=P=null,_=!1,qg.current?.reset(),Yr(),Zl.restart(),ue(),R()}document.addEventListener(`pointerlockchange`,()=>{R(),u(!le())}),window.addEventListener(`blur`,()=>{R(),c.pause()}),window.addEventListener(`focus`,()=>{Zl.running&&c.start()}),e.addEventListener(`pointerdown`,t=>{if(document.body.classList.contains(`ready`)){if(t.pointerType===`touch`){if(ue(),D===null){D=t.pointerId,O=t.clientX,k=t.clientY;try{e.setPointerCapture(t.pointerId)}catch{}}}else if(t.button===0&&(T=!0,ue(),e.focus(),!le()))try{e.requestPointerLock?.()?.catch(()=>{})}catch{}}}),e.addEventListener(`pointermove`,e=>{if(e.pointerType===`touch`&&e.pointerId===D){let t=e.clientX-O,n=e.clientY-k;O=e.clientX,k=e.clientY,ce(t*1.45,n*1.45)}});let fe=e=>{e.pointerId===D&&(D=null)};if(e.addEventListener(`pointerup`,fe),e.addEventListener(`pointercancel`,fe),e.addEventListener(`touchend`,()=>{Zl.running&&c.start()},{passive:!0}),I){I.addEventListener(`pointerdown`,e=>{if(document.body.classList.contains(`ready`)&&A===null){e.stopPropagation(),ue(),A=e.pointerId,I.classList.add(`active`);try{I.setPointerCapture(e.pointerId)}catch{}oe(e.clientX,e.clientY)}}),I.addEventListener(`pointermove`,e=>{e.pointerId===A&&(e.stopPropagation(),oe(e.clientX,e.clientY))});let e=e=>{e.pointerId===A&&ae()};I.addEventListener(`pointerup`,e),I.addEventListener(`pointercancel`,e)}window.addEventListener(`pointerup`,()=>{T=!1}),window.addEventListener(`mousemove`,e=>{(le()||T)&&!$.held&&!$.flying&&ce(e.movementX,e.movementY)}),ne?.addEventListener(`click`,()=>{ue(),E=!E,ne.setAttribute(`aria-pressed`,String(E))}),re?.addEventListener(`click`,()=>{ue();let e=c.toggle();re.setAttribute(`aria-pressed`,String(e))}),ie?.addEventListener(`click`,de),window.addEventListener(`keydown`,e=>{if(!(e.metaKey||e.ctrlKey||e.altKey||e.repeat||!document.body.classList.contains(`ready`))){if(e.code===`Backquote`||e.code===`KeyH`||e.key==="`"||e.key===`~`)e.preventDefault(),d();else if(e.code===`KeyM`)O_.toggle();else if(e.code===`KeyN`){let e=c.toggle();re?.setAttribute(`aria-pressed`,String(e))}else e.code===`KeyP`?n.togglePerf():e.code===`KeyL`?n.toggleLanguage():e.code===`Escape`?(O_.toggle(!1),R(),u(!0)):e.code===`KeyR`?!$.flying&&!$.held&&de():e.code===`KeyE`?b_.active||$.planeNear||$.pickNear||$.flying||qg.current?.leave():/^(Key[WASDC]|ShiftLeft|ShiftRight|Arrow(Up|Down|Left|Right))$/.test(e.code)&&(e.preventDefault(),s.add(e.code),ue())}}),window.addEventListener(`keyup`,e=>s.delete(e.code));let pe=e=>Number(s.has(e));function me(e,n){let i=qg.current,a=i.eye(y,n),o=i.takeOut();if(o){_=!1,r.set(o.x,o.z),b=p=o.yaw;let e=Kl(r.x,r.y);return g=q_(r,e),Number.isNaN(g)&&(g=e),m=g+1.563,null}return v=Math.max(0,v-e),p=k_(p,b,v>0?2.2:26,e),f=k_(f,x,25,e),C=k_(C,0,12,e),r.set(y.x,y.z),g=y.y-1.563,m=y.y,t.position.copy(y),t.rotation.set(f+.0014*Math.sin(n*1.22),a+p,.0018*Math.cos(n*.84),`YXZ`),c.position(r.x,r.y,a+p,1),c.ride(1,i.speed),Hr.track=null,C}b_.onUp=(e,n,a,o)=>{r.set(e,n);let s=q_(r,a);g=Number.isNaN(s)?a:s,b=p=o,x=f=-.03,m=g+1.563,h=S=C=w=0,i.set(0,0),se=1,t.zoom=1,t.updateProjectionMatrix(),R()};let he=e=>{$.x=r.x,$.z=r.y,$.feet=g,$.yaw=p,$.speed=e,$.seated=_,$.down=b_.active,$.aboard=!!N};return(e,s)=>{if(b_.active)return he(0),0;let l=k_(t.zoom,se,9,e);if(Math.abs(l-t.zoom)>1e-4&&(t.zoom=Math.abs(l-se)<.001?se:l,t.updateProjectionMatrix()),$.held||ce(857*e*(pe(`ArrowRight`)-pe(`ArrowLeft`)),631*e*(pe(`ArrowDown`)-pe(`ArrowUp`))),_){let t=me(e,s);if(he(0),t!==null)return t}let u=+!$.held,d=u*A_(pe(`KeyD`)-pe(`KeyA`)+j,-1,1),y=u*A_(pe(`KeyW`)-pe(`KeyS`)+M,-1,1),T=Math.hypot(j,M);for(let t of an)if(!(!t.carry||r.y<t.carry0||r.y>t.carry1||r.x<t.x0-1e-6||r.x>t.x1+1e-6)&&Math.abs(t.height(r.y,r.x)-g)<.09){r.y+=t.carry*e;break}for(let e of[`south`,`north`]){if(N===e){let t=Vr[e].front-F[e];r.y+=t,$.carried.y+=t}F[e]=Vr[e].front}F_.length=I_.length=L_.length=0,H_(Vr.south,1,`south`,ee(`south`)),H_(Vr.north,-1,`north`,ee(`north`));for(let t of I_){let n=Vr[t.track];if(n.doors>=1||n.tau<13||!U_(t,r))continue;let i=t.inward<0?t.x0:t.x1,a=t.inward<0?t.x1:t.x0,o=Math.abs(r.x-i)<Math.abs(r.x-a)?i+t.inward*.03:a-t.inward*.03;r.x+=A_(o-r.x,-1.6*e,1.6*e)}$.held&&$.look&&(b=p=$.look.yaw,x=f=$.look.pitch),p=k_(p,b,26,e),f=k_(f,x,25,e),w=k_(w,Math.max(pe(`KeyC`),+!!E),10,e);let D=(pe(`ShiftLeft`)||pe(`ShiftRight`)||T>.85?5.4:1.69)*(1-w*.58),O=Math.min(1,Math.hypot(d,y)),k=Math.sin(p),A=Math.cos(p);a.set(d*A-y*k,-y*A-d*k),a.lengthSq()>0&&a.normalize().multiplyScalar(D*O),i.lerp(a,1-Math.exp(-e*(a.lengthSq()?10:14))),o.copy(r),r.addScaledVector(i,e);let I=q_(r,g);Number.isNaN(I)?(r.copy(o),i.set(0,0),q_(r,g)):g=I;let te=o_.fence;if(te&&o_.fenced(r.x,r.y)){let e=r.x-te.x,t=r.y-te.z,n=Math.hypot(e,t)||1;r.set(te.x+e/n*te.r,te.z+t/n*te.r),i.set(0,0),o_.deny(`house`)}let ne=qg.current;if(ne){ne.push(r,N_,g);let t=ne.board(r.x,r.y,g);if(t!==null){_=!0,p=j_(p-t),b=0,x=Math.min(x,.05),v=2.4,i.set(0,0);let n=me(e,s)??C;return he(0),n}}N=g<1?F_.find(e=>U_(e,r))?.track??null:null,P=N&&K.terminates===N?N:P&&I_.some(e=>e.track===P&&U_(e,r))?P:null,Hr.track=N,Hr.z=r.y,n.boardHint(!N&&I_.some(e=>Math.abs(r.y-(e.z0+e.z1)/2)<3.5&&Math.abs(r.x-(e.x0+e.x1)/2)<3),Jr());let L=K.terminates?Vr[K.terminates]:null;n.terminusHint(!N&&!!L&&L.doors>.5&&g<.5&&Math.abs(Math.abs(r.x)-K.platformHalf)<2.2&&Math.sign(r.x)===(K.terminates===`north`?1:-1)&&Math.abs(r.y-(L.front+L.tail)/2)<62);let re=r.distanceTo(o),ie=re/Math.max(1e-4,e),ae=.632+.086*ie,oe=Math.floor(S/Math.PI);if(S+=re*Math.PI/ae,Math.floor(S/Math.PI)!==oe){let e=oe%2?.111:-.111;c.step(ie,!0,0,e)}c.position(r.x,r.y,p,K.id===`mlociny`?A_((g+1.563-wr-Wl(r.x,r.y)+.6)/.8,0,1):0),c.ride(0,0),he(ie),C=k_(C,A_(ie/1.67,0,1.39),12,e);let le=C*.3,ue=Math.sin(S),R=-Math.cos(S*2),de=le*.04*ue+.002*Math.sin(s*1.4),fe=.0039*Math.sin(s*1.74),ge=g+1.563-.603*w+le*(R*.026+Math.sin(S*4)*.004)+fe;if(m=k_(m,ge,39,e),h=k_(h,A_((p-b)*.087,-.048,.048)-.013*d-.014*le*ue,12,e),t.rotation.set(f+le*(R*.005+.0037*Math.sin(S*4))+fe*.41,p+.007*ue*le+.0014*Math.sin(s*1.22),h+.0018*Math.cos(s*.84),`YXZ`),t.position.set(r.x+A*de,m,r.y-k*de),N){let e=Math.min(1,Vr[N].speed*Zl.rate/14);t.position.y+=e*(.0022*Math.sin(s*17.3)+.0016*Math.sin(s*9.1+1.3)+.0024*Math.sin(s*2.3)),t.rotation.z+=e*(.0032*Math.sin(s*1.9)+9e-4*Math.sin(s*7.7))}return C}}var X_=0xb4622c,Z_=9325088,Q_=0xd59a62,$_=0xe3c49a,e1=0xc2bcb2,t1=1315344;function n1(e,t,n,r,i,a,o,s,c=.16){let l=gu.attributes.position;for(let u=0;u<l.count;u+=3){let d=[0,1,2].map(e=>{let d=l.getX(u+e),f=l.getY(u+e),p=l.getZ(u+e),m=1+c*Math.sin(s*5.3+d*7.1+p*5.9+f*4.3);return[t+d*i*m,n+f*a*m,r+p*o*m]}),f=(d[0][0]+d[1][0]+d[2][0])/3-t,p=(d[0][1]+d[1][1]+d[2][1])/3-n,m=(d[0][2]+d[1][2]+d[2][2])/3-r,h=Math.hypot(f,p,m)||1;e.tri(d[0],d[1],d[2],[f/h,p/h,m/h])}}function r1(e,t,n,r,i){e.tri(t,n,r,i),e.tri(n,t,r,i.map(e=>-e))}function i1(e,t,n,r,i,a,o,s){e.paint(s),n1(e,t,n*.62,r-o*.3,i,n*.42,i+o*.4,t*31+r*17,.1),n1(e,t,n*.2,r,a,n*.22,a*1.15,t*13+r*7,.06),e.paint(Z_),n1(e,t,.016,r+.012,a*1.1,.018,a*1.5,3,.04)}function a1(e){let t=new A;t.name=`lychee`,t.rotation.order=`YXZ`;let n=new L(0,.22,-.15),r=new A;r.position.copy(n),r.rotation.order=`YXZ`,t.add(r);let i=new A;i.position.copy(n).multiplyScalar(-1),r.add(i);let a=new bu(e,!0);a.holes=[],a.paint(X_),n1(a,0,.27,.02,.085,.09,.2,1),n1(a,0,.3,-.1,.08,.075,.11,2),a.paint(Z_),n1(a,0,.335,-.02,.06,.03,.17,3,.25),a.paint(Q_),n1(a,0,.23,.13,.07,.085,.08,4,.2),a.paint($_),n1(a,0,.2,.17,.045,.06,.045,5,.25),n1(a,0,.2,-.02,.06,.03,.14,6,.3),a.paint(X_),n1(a,0,.35,.17,.062,.075,.07,7,.18),a.paint(t1);for(let e=0;e<10;e++){let t=e/10*Math.PI*2,n=(e+1)/10*Math.PI*2,r=.052,i=(e,t)=>[Math.sin(e)*r,.365+Math.cos(e)*r*.8+t,.19+Math.cos(e)*r*.35];a.quad(i(t,-.009),i(n,-.009),i(n,.009),i(t,.009),[Math.sin((t+n)/2),0,Math.cos((t+n)/2)])}a.paint(0x9a9a9a).box(0,.31,.225,.014,.014,.006),i.add(a.mesh());let o=[];for(let[t,n,r]of[[.05,.14,1],[-.05,.14,1],[.05,-.15,0],[-.05,-.15,0]]){let a=new A;a.position.set(t,.22,n);let s=new bu(e,!0);s.holes=[],i1(s,0,.22,0,r?.026:.032,.02,r?.012:.03,r?X_:Z_);let c=s.mesh();c.position.y=-.22,a.add(c),i.add(a),o.push(a)}let s=new A;s.position.set(0,.4,.2),s.rotation.order=`YXZ`;let c=new bu(e,!0);c.holes=[],c.paint(X_),n1(c,0,.02,.04,.058,.055,.06,8,.12),c.paint(Q_),n1(c,.04,-.005,.045,.03,.035,.035,9,.2),n1(c,-.04,-.005,.045,.03,.035,.035,10,.2),c.paint(e1),n1(c,0,-.008,.095,.028,.025,.045,11,.08),c.paint(0xd6d0c6),n1(c,0,-.026,.088,.022,.012,.035,12,.1),c.paint(t1),n1(c,0,.004,.137,.012,.01,.009,13,.02);for(let e of[-1,1])c.paint(1708556),n1(c,e*.027,.03,.088,.009,.008,.006,14,0),c.paint(0xe8e4dc).box(e*.025,.033,.095,.003,.003,.002);s.add(c.mesh());let l=[];for(let t of[1,-1]){let n=new A;n.position.set(t*.035,.06,.02),n.rotation.order=`ZXY`;let r=new bu(e,!0);r.holes=[];let i=[-t*.004,0,0],a=[t*.062,0,-.006],o=[t*.05,.05,-.008],c=[t*.01,.05,-.004];r.paint(Z_),r1(r,i,a,o,[0,0,1]),r1(r,i,o,c,[0,0,1]),r.paint($_),r1(r,[t*.01,.006,.002],[t*.05,.006,.001],[t*.03,.046,.001],[0,0,1]),r.paint(Q_),r1(r,a,[t*.078,.022,-.01],o,[0,0,1]),n.add(r.mesh());let u=new A;u.position.set(t*.03,.05,-.006);let d=new bu(e,!0);d.holes=[],d.paint(Z_),r1(d,[-t*.02,0,.002],[t*.02,0,-.002],[t*.002,.058,-.006],[0,0,1]),d.paint(Q_),r1(d,[t*.02,0,-.002],[t*.03,.016,-.004],[t*.002,.058,-.006],[0,0,1]),u.add(d.mesh()),n.add(u),n.rotation.z=-t*.28,n.rotation.x=-.15,t<0&&(u.rotation.x=1.15),s.add(n),l.push(n)}i.add(s);let u=new A;u.position.set(0,.31,-.2);let d=new bu(e,!0);d.holes=[];for(let e=0;e<4;e++){let t=e/3,n=.55+t*1.2,r=.17*t,i=Math.sin(n)*r*.95+.01,a=-Math.cos(n)*r*.55-.025;d.paint(X_),n1(d,0,i,a,.026+.012*Math.sin(t*3),.04,.045,20+e,.22),d.paint(e===3?$_:Q_),n1(d,0,i-.018,a-.012,.022+.01*Math.sin(t*3),.03,.04,30+e,.3)}return u.add(d.mesh()),i.add(u),{group:t,body:r,frame:i,head:s,legs:o,ears:l,tail:u,ring:new L(0,.305,.232)}}function o1(e,t=16,n=4){let r=(t+1)*n,i=new Float32Array(r*3),o=new Float32Array(r*3),s=new Float32Array(r*3).fill(.012),c=new Float32Array(r*2),l=[];for(let e=0;e<t;e++)for(let t=0;t<n;t++){let r=e*n+t,i=e*n+(t+1)%n,a=r+n,o=i+n;l.push(r,a,i,i,a,o)}let u=new Te;u.setAttribute(`position`,new ve(i,3).setUsage(a)),u.setAttribute(`normal`,new ve(o,3).setUsage(a)),u.setAttribute(`color`,new ve(s,3)),u.setAttribute(`uv`,new ve(c,2)),u.setIndex(l);let d=new R(u,e);d.name=`leash`,d.frustumCulled=!1;let f=Array.from({length:t+1},()=>new L),p=new L,m=new L,h=new L,g=new L(0,1,0);return{mesh:d,set(e,r=.0065){for(let n=0;n<=t;n++)e(n/t,f[n]);for(let e=0;e<=t;e++){p.subVectors(f[Math.min(t,e+1)],f[Math.max(0,e-1)]).normalize(),m.crossVectors(p,Math.abs(p.y)>.95?h.set(1,0,0):g).normalize(),h.crossVectors(p,m);for(let t=0;t<n;t++){let a=t/n*Math.PI*2,s=Math.cos(a),c=Math.sin(a),l=(e*n+t)*3,u=m.x*s+h.x*c,d=m.y*s+h.y*c,p=m.z*s+h.z*c;i[l]=f[e].x+u*r,i[l+1]=f[e].y+d*r,i[l+2]=f[e].z+p*r,o[l]=u,o[l+1]=d,o[l+2]=p}}u.attributes.position.needsUpdate=!0,u.attributes.normal.needsUpdate=!0}}}var s1=1.9;function c1(e,t,n){let r=a1(t);e.add(r.group);let i=o1(t);e.add(i.mesh);let a=[],o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=`heel`,x=null,S=0,C=0,w=!1,T=!1,E=null,D=()=>0,O=new L,k=new L;function A(){let e=$.yaw,t=-Math.sin(e),r=-Math.cos(e),i=Math.cos(e),f=-Math.sin(e),p=null;for(let[e,a]of[[-.85,0],[-.6,-.55],[-.6,.55],[0,-.7],[0,.7],[.8,0]]){if(p=n($.x+t*e+i*a,$.z+r*e+f*a,$.feet),p&&Math.abs(p.feet-$.feet)<.2)break;p=null}p||={x:$.x,z:$.z,feet:$.feet},o=p.x,s=p.z,c=p.feet,a=[{x:o,z:s,y:c,s:0}];let m=Math.hypot($.x-o,$.z-s);m>.01&&a.push({x:$.x,z:$.z,y:$.feet,s:m}),u=0,d=0,l=Math.atan2($.x-o,$.z-s),b=`heel`,T=!0}let j=()=>a[a.length-1].s;function M(e){let t=a.length-1;for(;t>0&&a[t-1].s>e;)t--;let n=a[Math.max(0,t-1)],r=a[t],i=r.s>n.s?Math.max(0,Math.min(1,(e-n.s)/(r.s-n.s))):1;return{x:n.x+(r.x-n.x)*i,z:n.z+(r.z-n.z)*i,y:n.y+(r.y-n.y)*i,hx:r.x-n.x,hz:r.z-n.z}}function N(){if(!E)return;let e=Math.hypot(o-$.x,s-$.z);E.bark(1/(1+e*e/120))}return{group:r.group,set audio(e){E=e},set ground(e){D=e},useMaterial(e){for(let t of[r.group,i.mesh])t.traverse(t=>{t instanceof R&&(t.material=e)})},get x(){return o},get z(){return s},get y(){return c},get mode(){return b},away:!1,puppet:null,bark(){N()},chase(e){b===`chase`?x=e:(b=`chase`,x=e,S=0,C=0)},stats(){return{x:+o.toFixed(2),z:+s.toFixed(2),y:+c.toFixed(3),v:+d.toFixed(2),sit:+f.toFixed(2),mode:b,shown:r.group.visible,trail:a.length,gap:+Math.hypot(o-$.x,s-$.z).toFixed(2)}},update(e){g+=e;let t=this.puppet;if(this.away&&!t){r.group.visible=!1,i.mesh.visible=!1,T=!1;return}t&&(r.group.visible=!0,i.mesh.visible=!1,o=t.x,c=t.y,s=t.z,l=t.yaw,d=t.v,b=`heel`,p=0,f=0,T=!1);let n=!t&&$.seated;if(r.group.visible=!n,i.mesh.visible=!t&&!n&&!$.down&&b===`heel`,n){w=!0;return}let E=0;if(t)E=t.v;else{if((!T||w)&&(w=!1,A()),$.carried.lengthSq()>0&&Math.hypot(o-$.x,s-$.z)<10){for(let e of a)e.x+=$.carried.x,e.z+=$.carried.y;o+=$.carried.x,s+=$.carried.y}if(b===`heel`&&(Math.hypot(o-$.x,s-$.z)>14||Math.abs(c-$.feet)>3.5)&&A(),b===`heel`){let t=a[a.length-1],n=Math.hypot($.x-t.x,$.z-t.z);n>4?A():(n>.15||Math.abs($.feet-t.y)>.12)&&a.push({x:$.x,z:$.z,y:$.feet,s:t.s+n});let r=j()+Math.hypot($.x-a[a.length-1].x,$.z-a[a.length-1].z),i=Math.hypot($.x-o,$.z-s);i<1.1&&r-u>i+.6&&Math.abs($.feet-c)<.15&&(a=[{x:o,z:s,y:c,s:0},{x:$.x,z:$.z,y:$.feet,s:i}],u=0);let f=j()+Math.hypot($.x-a[a.length-1].x,$.z-a[a.length-1].z),m=$.speed>.3?1.35:.8,h=Math.max(0,Math.min(8.5,(f-m-u)*2.6));d+=Math.max(-9*e,Math.min(6*e,h-d)),d<0&&(d=0),u=Math.min(u+d*e,Math.max(u,f-.55));let g=M(u);if(o=g.x,s=g.z,c=g.y,Math.hypot(g.hx,g.hz)>.001&&d>.05){let t=Math.atan2(g.hx,g.hz);l+=Math.atan2(Math.sin(t-l),Math.cos(t-l))*Math.min(1,e*9)}for(;a.length>2&&a[1].s<u-2;)a.shift();E=d,d<.08&&$.speed<.3?p+=e:p=0}else if(b===`chase`){S+=e;let t=x?.();if(!t||S>6||Math.hypot(t.x-$.x,t.z-$.z)>40)b=`back`;else{let n=t.x-o,r=t.z-s,i=Math.hypot(n,r),a=i>1.6?9:2;d+=Math.max(-12*e,Math.min(9*e,a-d)),i>.3&&(o+=n/i*d*e,s+=r/i*d*e);let u=Math.atan2(n,r);l+=Math.atan2(Math.sin(u-l),Math.cos(u-l))*Math.min(1,e*10),c=D(o,s),C-=e,C<=0&&(N(),C=.45+Math.random()*.45)}E=d,p=0}if(b===`back`){let t=$.x-o,n=$.z-s,r=Math.hypot(t,n);d+=Math.max(-9*e,Math.min(6*e,Math.min(7,r*2)-d)),r>.3&&(o+=t/r*d*e,s+=n/r*d*e);let i=Math.atan2(t,n);l+=Math.atan2(Math.sin(i-l),Math.cos(i-l))*Math.min(1,e*8),c=D(o,s),E=d,p=0,r<1.4&&(a=[{x:o,z:s,y:c,s:0},{x:$.x,z:$.z,y:$.feet,s:r}],u=0,b=`heel`)}}if($.down&&!t&&(p+=e),f+=(+(p>1.4)-f)*Math.min(1,e*(p>1.4?3:8)),p>1.4){let t=Math.atan2($.x-o,$.z-s);l+=Math.atan2(Math.sin(t-l),Math.cos(t-l))*Math.min(1,e*2.5)}let P=Math.min(1,Math.max(0,(E-2.6)/1.6));m+=E*e/(.34+.3*P)*Math.PI*2;let ee=Math.min(1,E/.6)*(.5+.35*P)*(1-f),F=[0,Math.PI,Math.PI,0],I=[0,.35,Math.PI*.9,Math.PI*1.25];for(let e=0;e<4;e++){let t=r.legs[e],n=Math.sin(m+F[e]*(1-P)+I[e]*P)*ee;t.rotation.x=n,t.scale.y=1}_=Math.abs(Math.sin(m))*.012*ee+Math.sin(m*2)*.006*P;let te=.42*f;r.body.rotation.x=-te+Math.sin(m*2)*.03*P,r.body.position.y=.22-.05*f+_;let ne=.22-.05*f+.29*Math.sin(te);for(let e of[0,1])r.legs[e].rotation.x=r.legs[e].rotation.x*(1-f)+te*f,r.legs[e].scale.y=1+(ne/.22-1)*f;for(let e of[2,3])r.legs[e].rotation.x=r.legs[e].rotation.x*(1-f)-(.7-te)*f;let L=0,re=.1;if(f>.3){let e=$.x-o,t=$.z-s;L=Math.atan2(Math.sin(Math.atan2(e,t)-l),Math.cos(Math.atan2(e,t)-l)),L=Math.max(-1,Math.min(1,L)),re=-.5+te}else b!==`heel`&&(re=-.05);v+=(L-v)*Math.min(1,e*5),y+=(re-y)*Math.min(1,e*5),r.head.rotation.y=v,r.head.rotation.x=y+(b===`chase`?Math.max(0,Math.sin(g*14))*.12*(C>.3):0);for(let e of r.ears)e.rotation.x=-.15+Math.sin(m*2+1)*.08*ee;if(h+=e*(f>.5?13:b===`chase`?6:9),r.tail.rotation.y=Math.sin(h)*(f>.5?.55:.35),r.tail.rotation.x=b===`chase`?-.3:0,r.group.position.set(o,c,s),r.group.rotation.y=l,r.group.updateMatrixWorld(!0),i.mesh.visible){O.copy(r.ring),r.frame.localToWorld(O);let e=$.yaw;k.set($.x+Math.cos(e)*.22-Math.sin(e)*.18,$.feet+.86,$.z-Math.sin(e)*.22-Math.cos(e)*.18);let t=O.distanceTo(k),n=Math.sqrt(Math.max(0,s1*s1-t*t))*.5;i.set((e,t)=>{t.lerpVectors(k,O,e),t.y-=4*e*(1-e)*n,t.y<c+.008&&(t.y=c+.008)})}}}}var l1=.07;function u1(e,t){let n=.025+.021*t,r=.07,i=e=>r-.002*t+.03*t*e*e,a=e=>r-.018*t+.046*t*e*e,o=e=>.091-e*n*6*(e*n),s=(t,r,i,a)=>{e.paint(t);for(let t=0;t<8;t++){let s=-1+2*t/8,c=-1+2*(t+1)/8,l=s*n,u=c*n,d=o(s)+a,f=o(c)+a,p=[l,i(s),d],m=[u,i(c),f],h=[u,r(c),f],g=[l,r(s),d];e.tri(p,m,h,[0,0,1]),e.tri(p,h,g,[0,0,1])}},c=.0032;s(0xe6dfc8,e=>Math.max(i(e)-c,a(e)+c+2e-4),e=>a(e)+c,t?-.0012:-.004),s(2825500,e=>(i(e)+a(e))/2+.0011,e=>(i(e)+a(e))/2-.0011,t?-6e-4:-.003),s(2825500,e=>i(e)+c,e=>i(e)-c,0),s(2825500,e=>a(e)+c,e=>a(e)-c,0)}function d1(e,t){let n=new bu(t,!0);n.holes=[],n.paint(e.skin).blob(0,.115,.01,.085,.118,3,gu);for(let e of[-.032,.032])n.paint(2761760).box(e,.13,.104,.022,.014,.012);n.paint(e.hood?e.coat:e.hair).blob(0,.15,-.03,.093,.095,5,gu);let r=n.pos.length;u1(n,0);let i=n.mesh(),a=new bu(t,!0);u1(a,1);let o=i.geometry.attributes.position.array.slice();return o.set(a.pos.done(),r),i.geometry.morphAttributes.position=[new ve(o,3)],i.updateMorphTargets(),i.morphTargetInfluences[0]=0,i.name=`head`,i.rotation.order=`YXZ`,f1.set(i,{yaw:0,pitch:0,smile:0,rate:.45+Math.random()*.4,delay:.4+Math.random()*2.6,noticed:0,glance:0,glanceAt:2+Math.random()*6,idle:0,shown:-1,full:0,fired:!1,fixed:!1}),i}var f1=new Map,p1={on:null},m1={on:!1};function h1(e){let t=f1.get(e);t&&(t.smile=1,t.fixed=!0,t.fired=!0,w1(e,t))}var g1=new L,_1=new L,v1=new L,y1=new L,b1=new _e,x1=e=>e*e*(3-2*e);function S1(e,t){t.getWorldPosition(g1),t.getWorldDirection(_1);let n=t.zoom,r=m1.on?40:26+9*(n-1),i=null,a=1e9,o=[];for(let[t,s]of f1){let c=t,l=!0;for(;c.parent;)c.visible||(l=!1),c=c.parent;if(!(c instanceof h)){f1.delete(t);continue}if(!l||!t.visible)continue;let u=t.parent;v1.copy(t.position).applyMatrix4(u.matrixWorld),v1.y+=.12;let d=v1.distanceTo(g1);d<r?(o.push([t,s,d]),y1.subVectors(v1,g1).normalize(),Math.acos(Math.min(1,y1.dot(_1)))<(.045+.25/Math.max(d,1))/Math.sqrt(n)&&d<a&&(a=d,i=s)):C1(t,s,e)}for(let[t,n]of o){let r=t.parent;b1.copy(r.matrixWorld).invert(),y1.copy(g1).applyMatrix4(b1).sub(t.position),n.noticed+=e;let a=n.yaw,o=n.pitch;if(n.noticed>n.delay||m1.on){let t=Math.atan2(y1.x,y1.z);t=Math.max(-1.45,Math.min(1.45,t));let r=Math.hypot(y1.x,y1.z),s=Math.max(-.5,Math.min(.42,Math.atan2(y1.y,r))),c=m1.on?3:n.rate*(n===i?1.7:1),l=(t-a)*Math.min(1,e*1.4);a+=Math.max(-c*e,Math.min(c*e,l)),o+=Math.max(-c*e,Math.min(c*e,(s-o)*Math.min(1,e*1.4)))}n.yaw=a,n.pitch=o,n===i?(n.smile=Math.min(1,n.smile+e/9),n.smile>=1&&(n.full+=e,n.full>1.2&&!n.fired&&(n.fired=!0,p1.on?.(t)))):n.fixed||(n.smile=Math.max(0,n.smile-e/24),n.full=0),w1(t,n)}}function C1(e,t,n){t.noticed=0,t.glanceAt-=n,t.glanceAt<=0&&(t.glanceAt=3+Math.random()*7,t.glance=Math.random()<.55?0:(Math.random()-.5)*1.1),t.yaw+=Math.max(-.4*n,Math.min(.4*n,(t.glance-t.yaw)*Math.min(1,n*1.2))),t.pitch+=(0-t.pitch)*Math.min(1,n),t.fixed||(t.smile=Math.max(0,t.smile-n/24)),w1(e,t)}function w1(e,t){let n=x1(t.smile)**1.5;e.rotation.set(-t.pitch,t.yaw,n*.16*Math.sign(t.yaw||1)),Math.abs(n-t.shown)>.001&&(e.morphTargetInfluences[0]=n,t.shown=n)}function T1(e,t){let n=e&&f1.get(e.userData.head),r=t&&f1.get(t.userData.head);n&&r&&(Object.assign(r,{yaw:n.yaw,pitch:n.pitch,smile:n.smile,noticed:n.noticed,delay:n.delay,rate:n.rate,full:n.full,fired:n.fired,fixed:n.fixed}),w1(t.userData.head,r))}var E1=wr,D1=[2830134,2042429,4869973,7035461,0xb8a888,4016698,8003364,3100527,9408394,1710618,5913948,0x9a6b3c,3365973,0xc9c3b6],O1=[2964053,1908514,4869458,3886958,5917498,2369066],k1=[0xe8c4a8,0xdeb596,0xf0d2bc,0xc99a7a,0xd8ad8e],A1=[2760214,4863268,8018490,0xb8a27a,9079432,0xd0d0cc,1709588,7027236],j1=[1710618,2827296,5591114,0xd8d8d4];function M1(e){let t=t=>t[Math.floor(e()*t.length)%t.length],n=e()<.25;return{H:1.58+e()*.3,wide:.88+e()*.28,coat:t(D1),legs:t(O1),skin:t(k1),hair:t(n?[9079432,0xd0d0cc,0xb8b4ac]:A1),shoes:t(j1),long:e()<.3,hood:e()<.1,bag:e()<.35?t(D1):-1}}var N1=[],P1=[];function F1(e,t,n,r=0){let i=n+.34*t.H,a=.2*t.wide;return e.paint(t.coat).box(0,(n+i)/2,-r/2,a*2,i-n,.24*t.wide),t.long&&e.box(0,n-.14,0,a*2+.02,.3,.25*t.wide),e.paint(t.skin).box(0,i+.035,-r,.09,.07,.09),t.bag>=0&&e.paint(t.bag).box(0,(n+i)/2+.03,-.16*t.wide-r,a*1.5,.32,.12),i}function I1(e,t,n,r,i=0){let a=d1(t,n);return a.position.set(0,r+l1,-i),e.add(a),e.userData.head=a,a}function L1(e,t,n,r,i=0){let a=r*(.2*t.wide+.055),o=.36*t.H;i?(e.paint(t.coat).box(a,n-o*.28,-.02,.095,o*.56,.1),e.box(a,n-o*.56,i/2,.095,.09,i),e.paint(t.skin).box(a,n-o*.56,i+.05,.08,.07,.1)):(e.paint(t.coat).box(a,n-o/2,0,.095,o,.1),e.paint(t.skin).box(a,n-o-.05,0,.08,.1,.07))}function R1(e,t,n,r){let i=r*.09*t.wide;e.paint(t.legs).box(i,(n+.07)/2,0,.13,n-.07,.15),e.paint(t.shoes).box(i,.04,.035,.11,.08,.26)}function z1(e,t){let n=new bu(t,!0);n.holes=[];let r=.48*e.H;for(let t of[-1,1])R1(n,e,r,t);let i=F1(n,e,r);for(let t of[-1,1])L1(n,e,i,t);let a=new A,o=n.mesh();return o.position.set(0,0,0),a.add(o),I1(a,e,t,i),a.name=`person`,a}function B1(e,t,n){let r=new bu(t,!0);r.holes=[];let i=.25*e.H;for(let t of[-1,1]){let a=t*.09*e.wide;r.paint(e.legs).box(a,n+.07,i/2,.14,.14,i),r.box(a,n/2,i-.02,.13,n,.14),r.paint(e.shoes).box(a,.04,i+.06,.11,.08,.26)}let a=F1(r,e,n+.02,.03);for(let t of[-1,1])L1(r,e,a,t,.26);let o=new A;return o.add(r.mesh()),I1(o,e,t,a,.03),o.name=`passenger`,o}var V1=class{L;speed;group=new A;legs=[];arms=[];phase=Math.random()*6.28;constructor(e,t,n){this.L=e,this.speed=n;let r=.48*e.H,i=new bu(t,!0);i.holes=[];let a=F1(i,e,r);this.group.add(i.mesh()),I1(this.group,e,t,a);for(let n of[-1,1]){let i=new bu(t,!0);i.holes=[],R1(i,e,r,n);let o=i.mesh();o.geometry.translate(0,-r,0),o.position.y=r,this.legs.push(o);let s=new bu(t,!0);s.holes=[],L1(s,e,a,n);let c=s.mesh();c.geometry.translate(0,-a,0),c.position.y=a,this.arms.push(c),this.group.add(o,c)}this.group.rotation.order=`YXZ`}stride(e){this.phase+=e/.7*Math.PI;let t=Math.sin(this.phase)*.42;this.legs[0].rotation.x=t,this.legs[1].rotation.x=-t,this.arms[0].rotation.x=-t*.6,this.arms[1].rotation.x=t*.6}still(){for(let e of[...this.legs,...this.arms])e.rotation.x=0}},H1=/^(footway|path|pedestrian)$/;function U1(e,t,n,r,i,a){let o=new A;o.name=`people`,e.add(o);let s=Math.random,c=r.map(([e,r,i])=>{let a=B1(M1(s),n,.48);return a.position.set(e,r,i-.02),a.visible=!1,t.add(a),a}),l=e=>{for(let t=0;t<e;t++){let e=c.filter(e=>!e.visible);if(!e.length)return;e[Math.floor(s()*e.length)].visible=!0}},u=e=>{let t=0;for(let n=0;n<e;n++){let e=c.filter(e=>e.visible);if(!e.length)break;e[Math.floor(s()*e.length)].visible=!1,t++}return t},d=new Map,f=[],p=(e,t)=>E1+Wl(e,t)+.03,m=e=>{o.remove(e),e.traverse(e=>{e instanceof R&&e.geometry.dispose()})};function h(e,t,r,i=1.15+s()*.35){let a=new V1(e,n,i);a.group.rotation.y=Math.atan2(t[1][0]-t[0][0],t[1][1]-t[0][1]),o.add(a.group),f.push({w:a,path:t,q:0,u:0,end:r,life:0})}function g(e,t,r){let i=[],a=(e,n)=>{let[r,a]=t.at(e,n);return Math.hypot(e,n)<.6||t.bin&&Math.hypot(t.bin[0]-r,t.bin[1]-a)<.6||t.shelter!==null&&Math.abs(e-t.shelter)<2.6&&n>t.front-.35?!1:!i.some(e=>Math.hypot(e.x-r,e.z-a)<.75)};for(let e=0;i.length<r&&e<r*12;e++){let e=(s()-.5)*9,r=.45+s()*(t.shelter===null?1.6:Math.max(.2,t.front-.85));if(!a(e,r))continue;let[c,l]=t.at(e,r),u=M1(s),d=z1(u,n),f=-t.outward[0]-t.dir[0]*(s()*1.2),m=-t.outward[1]-t.dir[1]*(s()*1.2);d.position.set(c,p(c,l),l),d.rotation.y=Math.atan2(f,m)+(s()-.5)*.8,o.add(d),i.push({mesh:d,x:c,z:l,L:u})}d.set(e,{people:i,frame:t})}function _(e,t){let n=Math.floor(e/a),r=Math.floor(t/a),o=[];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let a=i[n+e+`,`+(r+t)];if(a)for(let e of a.roads)H1.test(e[0])&&e[3].length>=4&&o.push(e[3])}return o}let v=1;return{group:o,fill:l,empty:u,people(){let e=[];for(let t of d.values())for(let n of t.people)e.push({x:n.x,z:n.z,feet:p(n.x,n.z),yaw:n.mesh.rotation.y+Math.PI,L:n.L,take:()=>{m(n.mesh);let e=t.people.indexOf(n);e>=0&&t.people.splice(e,1)}});for(let t of f){let n=t.w.group,r=t.w.speed;e.push({x:n.position.x,z:n.position.z,feet:n.position.y,yaw:n.rotation.y+Math.PI,L:t.w.L,vx:Math.sin(n.rotation.y)*r,vz:Math.cos(n.rotation.y)*r,take:()=>{m(n);let e=f.indexOf(t);e>=0&&f.splice(e,1)}})}return e},get counts(){return{waiting:[...d.values()].reduce((e,t)=>e+t.people.length,0),moving:f.length,seated:c.filter(e=>e.visible).length}},clear(){for(let e of d.values())for(let t of e.people)m(t.mesh);d.clear();for(let e of f)m(e.w.group);f.length=0},stops(e){for(let[t,n]of d)if(!e.has(t)){for(let e of n.people)m(e.mesh);d.delete(t)}for(let[t,n]of e)d.has(t)||g(t,n.frame,n.n)},boardAt(e,t,n){let r=d.get(e);if(r)for(let e of[...r.people]){let n=1e9,i=t[0];for(let r of t){let t=Math.hypot(r[0]-e.x,r[1]-e.z);t<n&&(n=t,i=r)}n>6||(m(e.mesh),r.people.splice(r.people.indexOf(e),1),h(e.L,[[e.x,e.z],i],`board`,1.6))}let i=u(n),a=t[0][0]-t[t.length-1][0],o=t[0][1]-t[t.length-1][1],c=Math.hypot(a,o)||1,l=a/c,f=o/c,p=-f,g=l;for(let e=0;e<i;e++){let n=t[1+e%Math.max(1,t.length-1)]??t[0],i=s()<.5?1:-1,a;if(r){let e=r.frame,t=Math.max(.6,Math.min(.95,e.front-.4)),o=(n[0]-e.pole[0])*e.dir[0]+(n[1]-e.pole[1])*e.dir[1];a=[n,e.at(o,t),e.at(o+i*6,t),e.at(o+i*60,t+.3)]}else a=[n,[n[0]+p*1.2,n[1]+g*1.2],[n[0]+p*1.6+l*i*6,n[1]+g*1.6+f*i*6],[n[0]+p*2+l*i*60,n[1]+g*2+f*i*60]];h(M1(s),a,`vanish`,1.1+s()*.4+e*.02)}},update(e,t,n){if(v-=e,v<=0&&(v=2+s()*3,f.filter(e=>e.end===`back`).length<6)){let e=_(t,n).filter(e=>{let t=0;for(let n=0;n+3<e.length;n+=2)t+=Math.hypot(e[n+2]-e[n],e[n+3]-e[n+1]);return t>30});if(e.length){let r=e[Math.floor(s()*e.length)],i=[];for(let e=0;e+1<r.length;e+=2)i.push([r[e],r[e+1]]);s()<.5&&i.reverse();let a=i.map((e,t)=>{let n=i[Math.max(0,t-1)],r=i[Math.min(i.length-1,t+1)],a=Math.hypot(r[0]-n[0],r[1]-n[1])||1;return[e[0]-(r[1]-n[1])/a*.4,e[1]+(r[0]-n[0])/a*.4]}),o=Math.hypot(a[0][0]-t,a[0][1]-n);o>60&&o<170&&h(M1(s),a,`back`)}}for(let r=f.length-1;r>=0;r--){let i=f[r];i.life+=e;let a=i.w.speed*e;for(;a>0&&i.q<i.path.length-1;){let[e,t]=i.path[i.q],[n,r]=i.path[i.q+1],o=Math.hypot(n-e,r-t)||1e-6,s=o*(1-i.u);a<s?(i.u+=a/o,a=0):(a-=s,i.q++,i.u=0)}let o=i.q>=i.path.length-1,[s,c]=i.path[Math.min(i.q,i.path.length-1)],[u,d]=i.path[Math.min(i.q+1,i.path.length-1)],h=s+(u-s)*i.u,g=c+(d-c)*i.u,_=Math.hypot(h-t,g-n);if(o||_>230||i.life>120||i.end===`vanish`&&_>50&&i.q>=2){if(o&&i.end===`board`&&l(1),o&&i.end===`back`&&_<45&&i.life<100){i.path.reverse(),i.q=0,i.u=0;continue}m(i.w.group),f.splice(r,1);continue}let v=i.w.group;if(v.position.set(h,p(h,g),g),Math.hypot(u-s,d-c)>.001){let t=Math.atan2(u-s,d-c);v.rotation.y+=Math.atan2(Math.sin(t-v.rotation.y),Math.cos(t-v.rotation.y))*Math.min(1,e*8)}i.w.stride(i.w.speed*e)}}}}function W1(e){let t=new bu(e,!0);t.holes=[],t.paint(1776411).box(0,0,0,.03,.036,.13),t.paint(0xdfe2e5);let n=.065,r=.34;t.tri([-.004,.022,n],[-.004,-.026,n],[-.004,.016,r],[-1,0,0]),t.tri([.004,-.026,n],[.004,.022,n],[.004,.016,r],[1,0,0]),t.tri([-.004,.022,n],[.004,.022,n],[-.004,.016,r],[0,1,0]),t.tri([.004,.022,n],[.004,.016,r],[-.004,.016,r],[0,1,0]),t.tri([.004,-.026,n],[-.004,-.026,n],[0,.016,r],[0,-1,0]);let i=t.mesh();return i.name=`knife`,i}function G1(){let e=null,t=0;function n(e){let t=new L;e.getWorldPosition(t);let n=null,r=.7;for(let e of P1)for(let i of e()){let e=Math.hypot(i.x-t.x,i.z-t.z);e<r&&Math.abs(i.feet+i.L.H*.86-t.y)<.45&&(r=e,n=i)}return n}p1.on=r=>{if(e||$.calm||$.seated||$.down||$.held||b_.active||m1.on)return;let i=n(r);if(t++,!i)return;let a=r.parent?.parent;if(!a)return;let o=r.material;i.take();let s=new V1(i.L,o,6),c=s.group.userData.head;c&&h1(c);let l=W1(o),u=s.arms[0],d=.36*i.L.H,f=-(.2*i.L.wide+.055);l.position.set(f,-d-.07,.03),l.rotation.x=.9,l.scale.setScalar(.001),u.add(l),a.add(s.group),e={w:s,knife:l,parent:a,x:i.x,z:i.z,feet:i.feet,yaw:Math.atan2($.x-i.x,$.z-i.z),v:0,phase:`draw`,t:0,trail:[{x:$.x,z:$.z,y:$.feet}],i:0,away:0,at:K.id},b_.audio?.blade()};function r(){e&&=(e.parent.remove(e.w.group),e.w.group.traverse(e=>{e instanceof R&&e.geometry.dispose()}),null)}let i=(e,t,n,r,i=10)=>{let a=Math.atan2(t-e.x,n-e.z);e.yaw+=Math.atan2(Math.sin(a-e.yaw),Math.cos(a-e.yaw))*Math.min(1,r*i)};return{get active(){return!!e},stats(){if(!e)return{active:!1,tried:t};let n=e;return{active:!0,tried:t,phase:n.phase,armX:+n.w.arms[0].rotation.x.toFixed(2),v:+n.v.toFixed(2),x:+n.x.toFixed(2),z:+n.z.toFixed(2),feet:+n.feet.toFixed(2),toPlayer:+Math.hypot(n.x-$.x,n.z-$.z).toFixed(2),trail:n.trail.length,i:n.i}},provoke(e){p1.on?.(e)},update(t){let n=e;if(!n)return;if(K.id!==n.at){r();return}n.t+=t;let a=n.w.arms[0],o=n.trail[n.trail.length-1];if((Math.hypot($.x-o.x,$.z-o.z)>.3||Math.abs($.feet-o.y)>.15)&&n.trail.push({x:$.x,z:$.z,y:$.feet}),$.carried.lengthSq()>0){if(Math.hypot(n.x-$.x,n.z-$.z)<3){n.x+=$.carried.x,n.z+=$.carried.y;for(let e of n.trail)e.x+=$.carried.x,e.z+=$.carried.y}else n.phase=`leave`}let s=$.x-n.x,c=$.z-n.z,l=Math.hypot(s,c),u=$.feet-n.feet;if(n.phase===`draw`){i(n,$.x,$.z,t,6);let e=Math.min(1,n.t/1.1);n.knife.scale.setScalar(Math.max(.001,Math.min(1,e*2))),a.rotation.x=-.9*e,n.w.still(),a.rotation.x=-.9*e,n.t>1.1&&(n.phase=`chase`,n.t=0)}else if(n.phase===`chase`){$.seated||$.down?(n.away+=t,n.away>3&&(n.phase=`leave`)):n.away=0;let e,r,o;if(l<2.6&&Math.abs(u)<.35)e=$.x,r=$.z,o=$.feet,n.i=Math.max(n.i,n.trail.length-2);else{for(;n.i<n.trail.length-1&&Math.hypot(n.trail[n.i].x-n.x,n.trail[n.i].z-n.z)<.45;)n.i++;let t=n.trail[n.i];e=t.x,r=t.z,o=t.y}let s=0;for(let e=n.i;e<n.trail.length-1;e++)s+=Math.hypot(n.trail[e+1].x-n.trail[e].x,n.trail[e+1].z-n.trail[e].z);(s>20||n.t>30)&&(n.phase=`leave`),n.v=Math.min(3.7,n.v+2*t),i(n,e,r,t);let c=Math.hypot(e-n.x,r-n.z),d=Math.min(c,n.v*t);c>.001&&(n.x+=(e-n.x)/c*d,n.z+=(r-n.z)/c*d),n.feet+=(o-n.feet)*Math.min(1,t*9),n.w.stride(d*.55),a.rotation.x=-.75+Math.sin(n.w.phase)*.15,l<.85&&Math.abs(u)<.45&&!$.seated&&!$.down&&!b_.active&&(n.phase=`stab`,n.t=0)}else if(n.phase===`stab`){if(i(n,$.x,$.z,t,14),n.w.still(),a.rotation.x=n.t<.16?-.75-1.6*(n.t/.16):-2.35+2.1*Math.min(1,(n.t-.16)/.12),n.t>.22&&!b_.active){let e=Math.sin(n.yaw),t=Math.cos(n.yaw),r=$.feet<wr+Wl($.x,$.z)-1.5;b_.start({kind:`knife`,v:1.6,fx:e,fz:t,body:()=>null},$.x,$.z,$.feet,r?{x:$.x,z:$.z,feet:$.feet,yaw:$.yaw}:null),n.phase=`over`,n.t=0}}else if(n.phase===`over`){if(n.w.still(),a.rotation.x=-.25,n.t>2&&!b_.active){r();return}}else if(n.knife.visible=!1,a.rotation.x=0,n.v=1.3,n.yaw+=Math.atan2(Math.sin(Math.atan2(-s,-c)-n.yaw),Math.cos(Math.atan2(-s,-c)-n.yaw))*Math.min(1,t*3),n.x+=Math.sin(n.yaw)*n.v*t,n.z+=Math.cos(n.yaw)*n.v*t,n.w.stride(n.v*t),l>30||n.t>25){r();return}n.w.group.position.set(n.x,n.feet,n.z),n.w.group.rotation.set(n.phase===`chase`?.12:0,n.yaw,0)}}}var K1=new L(-.032,.13,.104),q1=new L(.032,.13,.104),J1=new L(0,.13,1);function Y1(){let e=document.createElement(`canvas`);e.id=`demon`,e.style.cssText=`position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none;z-index:30`,document.body.appendChild(e);let t=e.getContext(`2d`),n=null,r=-1,i=0,a=35+Math.random()*30,o=0,s=new L,c=new L,l=new L,u=new L,d=new L,f=new L,p=new L,m=new WeakMap;new URLSearchParams(location.search).has(`demon`)&&(a=6);function h(n){t.globalCompositeOperation=`source-over`,t.fillStyle=`rgba(0,0,0,${n})`,t.fillRect(0,0,e.width,e.height)}function g(t,n){return u.copy(t).applyMatrix4(n.matrixWorldInverse),u.z>-.2?null:(l.copy(t).project(n),{x:(l.x*.5+.5)*e.width,y:(-l.y*.5+.5)*e.height,d:-u.z})}let _=t=>e.height/2/Math.tan(t.fov*Math.PI/360)*t.zoom;function v(e,n,r,i,a){t.shadowColor=i,t.shadowBlur=a,t.fillStyle=i;for(let i of[e,n])t.beginPath(),t.ellipse(i.x,i.y,r*1.25,r*.8,0,0,Math.PI*2),t.fill();t.shadowBlur=0}function y(e,n,r){t.save(),t.translate(e,n),t.scale(r,r);let i=t.createRadialGradient(0,-20,10,0,0,150);i.addColorStop(0,`#4a4642`),i.addColorStop(.6,`#1e1c1b`),i.addColorStop(1,`#000`),t.fillStyle=i,t.beginPath(),t.moveTo(0,-170),t.bezierCurveTo(95,-165,120,-40,92,60),t.bezierCurveTo(70,150,30,190,0,196),t.bezierCurveTo(-30,190,-70,150,-92,60),t.bezierCurveTo(-120,-40,-95,-165,0,-170),t.fill();for(let e of[-1,1])t.fillStyle=`#000`,t.beginPath(),t.ellipse(e*42,-42,30,22,e*.35,0,Math.PI*2),t.fill(),t.shadowColor=`#ff1a0a`,t.shadowBlur=25,t.fillStyle=`#ff2a14`,t.beginPath(),t.ellipse(e*40,-40,7,5,0,0,Math.PI*2),t.fill(),t.shadowBlur=0;t.fillStyle=`#050303`,t.beginPath(),t.moveTo(-84,50),t.quadraticCurveTo(0,95,84,50),t.quadraticCurveTo(0,175,-84,50),t.fill(),t.fillStyle=`#d9d2bf`;for(let e=0;e<15;e++){let n=-1+2*e/14,r=n*78,i=50+(1-n*n)*22,a=50+(1-n*n)*62;t.beginPath(),t.moveTo(r-4,i),t.lineTo(r+4,i),t.lineTo(r,i+14+(1-n*n)*8),t.fill(),t.beginPath(),t.moveTo(r-4,a),t.lineTo(r+4,a),t.lineTo(r,a-12-(1-n*n)*8),t.fill()}t.restore()}return{set audio(e){n=e},get active(){return r>=0},start(){r<0&&(r=0,s.set(0,0,0))},stats(){return{active:r>=0,t:+r.toFixed(2),under:+i.toFixed(1),next:+a.toFixed(1)}},update(u,b){let x=$.feet<wr+Wl($.x,$.z)-3;if(i=x&&!$.down?i+u:0,r<0){if($.calm||!x||$.down)return;if(i>a)r=0,s.set(0,0,0);else return}r+=u,(e.width!==innerWidth||e.height!==innerHeight)&&(e.width=innerWidth,e.height=innerHeight),e.style.display=`block`,t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,e.width,e.height),b.updateMatrixWorld(),b.getWorldPosition(d);let S=r<2.4?+(Math.sin(r*37)*Math.sin(r*13.3)>.15-r*.25):0;if(n?.dark(+(r>2.4&&r<10.2),r<2.4?S:0),m1.on=r>1.5&&r<10.5,r<2.4){h(S?.92:.1+r*.15);return}if(r>10.2){let t=Math.max(0,1-(r-10.2)/.6);h(t),t<=0&&(r=-1,e.style.display=`none`,a=70+Math.random()*60,i=0,m1.on=!1);return}h(1);let C=_(b);for(let e of f1.keys()){let t=e,n=!0;for(;t;){if(!t.visible){n=!1;break}t=t.parent}if(!n||(e.getWorldPosition(s),s.distanceTo(d)>34))continue;c.copy(J1).applyMatrix4(e.matrixWorld).sub(s).normalize();let i=l.subVectors(d,s).normalize().dot(c);if(i<-.05)continue;let a=m.get(e)??Math.random()*6;if(a-=u,a<-.14&&(a=2+Math.random()*7),m.set(e,a),a<0)continue;let o=g(f.copy(K1).applyMatrix4(e.matrixWorld),b),h=o&&g(p.copy(q1).applyMatrix4(e.matrixWorld),b);if(!o||!h)continue;let _=Math.max(2,.018*C/o.d);v(o,h,_,`rgba(236,232,210,${(.92*(Math.min(1,(r-2.4)/1.2)*Math.min(1,.35+i))).toFixed(3)})`,_*5)}if(r>4.5){let t=Math.min(1,(r-4.5)/4.6),i=t*t*(3-2*t),a=-Math.sin($.yaw),s=-Math.cos($.yaw),c=22-20.8*i,l=$.x+a*c,u=$.z+s*c,d=$.feet+2.35-.5*i,m=Math.cos($.yaw)*.17,h=-Math.sin($.yaw)*.17,_=g(f.set(l-m,d,u-h),b),x=_&&g(p.set(l+m,d,u+h),b);if(_&&x&&v(_,x,Math.max(3,.05*C/_.d),`rgba(255,40,20,.97)`,26),r>9.1&&r<9.6){o===0&&(o=1,n?.shriek());let t=e.height/420*(1+(r-9.1)*1.2);y(e.width/2+(Math.random()-.5)*14,e.height/2+(Math.random()-.5)*14,t)}r>9.6&&(o=0)}}}}var X1=null;function Z1(){if(X1)return X1;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,4,64,64,62);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.45,`rgba(255,255,255,.75)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);for(let e=0;e<9;e++){let n=e/9*Math.PI*2,r=26+Math.random()*12,i=64+Math.cos(n)*r,a=64+Math.sin(n)*r,o=t.createRadialGradient(i,a,1,i,a,22);o.addColorStop(0,`rgba(255,255,255,.35)`),o.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=o,t.fillRect(0,0,128,128)}return X1=new he(e),X1.colorSpace=S,X1}var Q1=class{opts;mesh;max;pos;vel;size;grow;life;age;c0;c1;a0;col;fade;next=0;m=new _e;s=new L;p=new L;q=new d;qq=new d;spin=new d;z=new L(0,0,1);constructor(e,t,r={}){this.opts=r,this.max=t,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.size=new Float32Array(t),this.grow=new Float32Array(t),this.life=new Float32Array(t),this.age=new Float32Array(t).fill(1e9),this.c0=new Float32Array(t*3),this.c1=new Float32Array(t*3),this.a0=new Float32Array(t);let i=new y(1,1);this.col=new Ce(new Float32Array(t*3),3).setUsage(a),this.fade=new Ce(new Float32Array(t),1).setUsage(a),i.setAttribute(`tint`,this.col),i.setAttribute(`fade`,this.fade);let o=new n({transparent:!0,depthWrite:!1,blending:r.additive?2:1,side:2}),s=lt(Z1(),jt());o.colorNode=Qt(nt(`tint`,`vec3`),1),o.opacityNode=s.a.mul(nt(`fade`,`float`)),this.mesh=new P(i,o,t),this.mesh.instanceMatrix.setUsage(a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=r.additive?3:2,this.mesh.name=r.additive?`fire`:`smoke`,this.m.makeScale(0,0,0);for(let e=0;e<t;e++)this.mesh.setMatrixAt(e,this.m);e.add(this.mesh)}emit(e,t,n,r,i,a,o,s,c,l,u,d=1){let f=this.next;this.next=(this.next+1)%this.max,this.pos.set([e,t,n],f*3),this.vel.set([r,i,a],f*3),this.size[f]=o,this.grow[f]=s,this.life[f]=c,this.age[f]=0,this.a0[f]=d,this.c0.set([l.r,l.g,l.b],f*3),this.c1.set([u.r,u.g,u.b],f*3)}get live(){let e=0;for(let t=0;t<this.max;t++)this.age[t]<this.life[t]&&e++;return e}update(e,t){let n=Math.exp(-(this.opts.drag??.8)*e),r=this.opts.lift??0,i=this.opts.wind??[0,0],a=this.col.array,o=this.fade.array;t.getWorldQuaternion(this.q);for(let t=0;t<this.max;t++){if(this.age[t]>=this.life[t]){o[t]!==0&&(o[t]=0,this.m.makeScale(0,0,0),this.mesh.setMatrixAt(t,this.m));continue}this.age[t]+=e;let s=Math.min(1,this.age[t]/this.life[t]),c=t*3;for(let e=0;e<3;e++)this.vel[c+e]*=n;this.vel[c]+=i[0]*e,this.vel[c+1]+=r*e,this.vel[c+2]+=i[1]*e;for(let t=0;t<3;t++)this.pos[c+t]+=this.vel[c+t]*e;let l=this.size[t]+this.grow[t]*this.age[t];for(let e=0;e<3;e++)a[c+e]=this.c0[c+e]+(this.c1[c+e]-this.c0[c+e])*s;o[t]=this.a0[t]*Math.min(1,s*8)*(1-s)*(1-s*.3),this.spin.setFromAxisAngle(this.z,t*1.7+this.age[t]*.3),this.s.set(l,l,l),this.p.set(this.pos[c],this.pos[c+1],this.pos[c+2]),this.m.compose(this.p,this.qq.copy(this.q).multiply(this.spin),this.s),this.mesh.setMatrixAt(t,this.m)}this.mesh.instanceMatrix.needsUpdate=!0,this.col.needsUpdate=!0,this.fade.needsUpdate=!0}},$1=new be,e0=new be,t0=class{fire;smoke;group=new A;constructor(e,t=900,n=2600){this.group.name=`burning`,e.add(this.group),this.fire=new Q1(this.group,t,{additive:!0,drag:1.6,lift:6}),this.smoke=new Q1(this.group,n,{drag:.5,lift:1.6,wind:[.6,.25]})}flames(e,t,n,r,i,a=1,o=0,s=0,c=0){for(let l=0;l<i;l++){let i=Math.random()*Math.PI*2,l=Math.random()*r;$1.setRGB(3.2,1.7+Math.random()*.6,.5),e0.setRGB(.9,.12,.02),this.fire.emit(e+Math.cos(i)*l,t+Math.random()*r*.3,n+Math.sin(i)*l,o+(Math.random()-.5)*1.5,s+1+Math.random()*2.5,c+(Math.random()-.5)*1.5,(1.2+Math.random()*1.6)*a,.8*a,.5+Math.random()*.7,$1,e0,.9)}}smoulder(e,t,n,r,i=1,a=.06,o=9,s=0,c=0,l=0){for(let u=0;u<r;u++){let r=a+Math.random()*.05;$1.setRGB(r,r*.95,r*.9),e0.setRGB(r+.2,r+.19,r+.18),this.smoke.emit(e+(Math.random()-.5)*2*i,t,n+(Math.random()-.5)*2*i,s+(Math.random()-.5),c+2+Math.random()*2,l+(Math.random()-.5),(2.5+Math.random()*2)*i,(1.4+Math.random())*i,o*(.7+Math.random()*.5),$1,e0,.75)}}blast(e,t,n,r){for(let i=0;i<26;i++){let i=Math.random()*Math.PI*2,a=(Math.random()-.3)*1.2,o=r*(.15+Math.random()*.35);$1.setRGB(2.6,1.25+Math.random()*.4,.3),e0.setRGB(.7,.12,.02),this.fire.emit(e+(Math.random()-.5)*r*.4,t+Math.random()*r*.3,n+(Math.random()-.5)*r*.4,Math.cos(i)*Math.cos(a)*o,Math.sin(a)*o+r*.25,Math.sin(i)*Math.cos(a)*o,r*(.55+Math.random()*.4),r*.6,1.1+Math.random()*.8,$1,e0,.8)}for(let i=0;i<160;i++){let i=Math.random()*Math.PI*2,a=Math.random()*Math.PI*.5,o=r*(.8+Math.random()*1.6),s=Math.cos(i)*Math.cos(a)*o,c=Math.sin(a)*o*.9+r*.2,l=Math.sin(i)*Math.cos(a)*o;$1.setRGB(3,1.5+Math.random()*.6,.4),e0.setRGB(.8,.12,.02),this.fire.emit(e,t,n,s,c,l,r*(.25+Math.random()*.35),r*.35,.9+Math.random()*1.3,$1,e0,1)}for(let i=0;i<90;i++){let i=Math.random()*Math.PI*2,a=r*(.3+Math.random()*.9);$1.setRGB(.05,.045,.04),e0.setRGB(.28,.27,.26),this.smoke.emit(e,t+r*.3,n,Math.cos(i)*a,r*(.4+Math.random()*.8),Math.sin(i)*a,r*(.35+Math.random()*.3),r*.22,9+Math.random()*8,$1,e0,.85)}}update(e,t){this.fire.update(e,t),this.smoke.update(e,t)}},n0=wr,r0=new L(6,-2.1,1.2);new L(-6,-2.1,1.2);function i0(e){let t=new A;t.name=`airliner`,t.rotation.order=`YXZ`;let n=new bu(e,!0);n.holes=[];let r=0xe6e8e9,i=2902906,a=1843754,o=0xb5b8bc,s=2761760,c=(e,t,n)=>e>0&&Math.sin(n*.45+t*1.3)+Math.sin(n*.23-e)>.9,l=[[18.3,.05,-.25],[17.7,.72,-.18],[16.7,1.32,-.08],[15.2,1.78,0],[13.6,1.96,0],[-9,1.96,0],[-12,1.76,.25],[-15,1.26,.72],[-17.6,.62,1.22],[-18.7,.18,1.48]];for(let e=0;e+1<l.length;e++){let[t,o,u]=l[e],[d,f,p]=l[e+1];for(let e=0;e<16;e++){let l=e/16*Math.PI*2,m=(e+1)/16*Math.PI*2,h=(l+m)/2,g=(e,t,n,r)=>[Math.sin(r)*t,n+Math.cos(r)*t,e],_=Math.cos(h),v=(t+d)/2,y=_<-.3?0x9ca1a6:r;_>.02&&_<.16&&(y=i),_>.26&&_<.4&&v<13.6&&v>-11&&(y=a),v>14.5&&v<16.8&&_>.35&&_<.75&&Math.abs(Math.sin(h))<.75&&(y=a),c(Math.sin(h),_,v)&&(y=s),n.paint(y);let b=(o-f)/Math.max(.01,t-d);n.quad(g(t,o,u,l),g(t,o,u,m),g(d,f,p,m),g(d,f,p,l),[Math.sin(h),_,b].map(e=>e/Math.hypot(1,b)))}}let u=(e,t,r,i,a,o,s,c,l,u,d)=>{let f=Math.sign(o-e)||1,p=[e,t+a/2,r],m=[e,t+a/2,i],h=[o,s+u/2,c],g=[o,s+u/2,l],_=[e,t-a/2,r],v=[e,t-a/2,i],y=[o,s-u/2,c],b=[o,s-u/2,l];n.paint(d(!0)).quad(p,h,g,m,[0,1,0]),n.paint(d(!1)).quad(_,v,b,y,[0,-1,0]),n.paint(d(!0)).quad(p,_,y,h,[0,0,1]),n.quad(m,g,b,v,[0,0,-1]),n.quad(h,y,b,g,[f,0,0])};for(let e of[1,-1]){u(e*1.7,-.95,4.2,-2.6,.5,e*17.2,.55,-6.6,-8.3,.12,t=>e>0&&t?s:t?o:0xa7aaae),u(e*.5,1.35,-15.1,-18.3,.3,e*6.4,1.9,-18.1,-19.5,.08,()=>o);let t=e*6,i=-2.1,a=[[6.6,.9],[6.1,1.05],[3,1],[1.5,.62]];for(let o=0;o+1<a.length;o++){let[c,l]=a[o],[u,d]=a[o+1];for(let a=0;a<12;a++){let f=a/12*Math.PI*2,p=(a+1)/12*Math.PI*2,m=(f+p)/2,h=(e,n,r)=>[t+Math.sin(r)*n,i+Math.cos(r)*n,e];n.paint(e>0?a%3?s:4864560:o===2?9277846:r),n.quad(h(c,l,f),h(c,l,p),h(u,d,p),h(u,d,f),[Math.sin(m),Math.cos(m),0])}}n.paint(1118997);for(let e=0;e<12;e++){let r=e/12*Math.PI*2,a=(e+1)/12*Math.PI*2;n.tri([t,i,6.5],[t+Math.sin(r)*.85,i+Math.cos(r)*.85,6.55],[t+Math.sin(a)*.85,i+Math.cos(a)*.85,6.55],[0,0,1])}n.paint(e>0?s:o).box(t,-1.25,3.2,.35,.9,3.2)}let d=(e,t,r)=>{n.paint(t),n.quad([e,1.9,-11.6],[e,1.9,-18.3],[e,8.9,-20.3],[e,8.9,-17.5],[r,0,0])};return d(.18,r,1),d(-.18,r,-1),n.paint(i),n.quad([.19,5.4,-15.6],[.19,5.4,-19.4],[.19,8,-20.1],[.19,8,-17.2],[1,0,0]),n.quad([-.19,5.4,-15.6],[-.19,5.4,-19.4],[-.19,8,-20.1],[-.19,8,-17.2],[-1,0,0]),n.paint(r),n.quad([.18,8.9,-17.5],[.18,8.9,-20.3],[-.18,8.9,-20.3],[-.18,8.9,-17.5],[0,1,0]),n.quad([.18,1.9,-11.6],[.18,8.9,-17.5],[-.18,8.9,-17.5],[-.18,1.9,-11.6],[0,.6,.8]),t.add(n.mesh()),t}function a0(e,t){let n=!1,r=0,i=new L,a=0,o=0,s=0,c=0,l=.7,u=0,d=0,f=0,p=0,m=new Set,h=new L,g=new L,_=new L,v=document.createElement(`div`);v.style.cssText=`position:fixed;left:50%;bottom:9vh;transform:translateX(-50%);padding:.5em 1em;background:#000a;color:#eee;font:600 14px system-ui,sans-serif;border-radius:6px;display:none;z-index:25;pointer-events:none`,v.innerHTML=`<span lang="pl">Mysz – pochylenie i przechylenie · W/S – ciąg · A/D – ster kierunku</span><span lang="en">Mouse – pitch and bank · W/S – throttle · A/D – rudder</span>`,document.body.appendChild(v),window.addEventListener(`keydown`,e=>{n&&m.add(e.code)}),window.addEventListener(`keyup`,e=>m.delete(e.code)),window.addEventListener(`mousemove`,e=>{n&&document.pointerLockElement&&(u=Math.max(-.85,Math.min(.85,u-e.movementY*.0025)),d=Math.max(-1.2,Math.min(1.2,d+e.movementX*.003)),f=p)});let y=e=>+!!m.has(e),b=t=>_.copy(t).applyEuler(e.rotation).add(i),x=[new L(0,-1.9,18),new L(16.8,.5,-7),new L(-16.8,.5,-7),new L(0,-2,0)];return{get flying(){return n},start(t){n=!0,r=3,p=0,i.copy(e.position),a=t,s=0,o=.28,c=48,l=.7,u=.28,d=0,i.y=Math.max(i.y,n0+Wl(i.x,i.z)+6),$.flying=!0,$.seated=!0,v.style.display=`block`,h.set(i.x-Math.sin(a)*45,i.y+14,i.z-Math.cos(a)*45)},stats(){return{on:n,x:+i.x.toFixed(1),y:+i.y.toFixed(1),z:+i.z.toFixed(1),speed:+c.toFixed(1),yaw:+a.toFixed(2),pitch:+o.toFixed(2),roll:+s.toFixed(2),throttle:+l.toFixed(2)}},steer(e,t){u=e,d=t,f=p},place(e,t,n,c){i.set(e,t,n),a=c,o=u=0,s=d=0,r=0},update(m,v){if(!n)return;p+=m,r-=m,l=Math.max(0,Math.min(1,l+(y(`KeyW`)-y(`KeyS`))*.5*m)),p-f>.6&&(d*=Math.exp(-m*.25)),o+=(u-o)*Math.min(1,m*2.2),s+=(d-s)*Math.min(1,m*2.8),a+=(-9.81*Math.tan(s)/Math.max(35,c)*1.4+(y(`KeyA`)-y(`KeyD`))*.32)*m;let S=42+78*l-30*Math.sin(o);c+=(S-c)*Math.min(1,m*.45);let C=Math.cos(o);i.x+=Math.sin(a)*C*c*m,i.y+=Math.sin(o)*c*m,i.z+=Math.cos(a)*C*c*m,e.position.copy(i),e.rotation.set(-o,a,s,`YXZ`),e.updateMatrixWorld(!0),$.x=i.x,$.z=i.z,$.feet=i.y,$.yaw=a+Math.PI;let w=b(r0),T=Math.cos(o)*c*.9;if(t.fx.flames(w.x,w.y,w.z,.5,2,.9,Math.sin(a)*T,Math.sin(o)*c*.9,Math.cos(a)*T),t.fx.smoulder(w.x,w.y,w.z,2,.8,.03,7,0,-1.5,0),_.set(i.x-Math.sin(a)*44,i.y+12-Math.sin(o)*44*.6,i.z-Math.cos(a)*44),h.lerp(_,1-Math.exp(-m*3.5)),h.y=Math.max(h.y,n0+Wl(h.x,h.z)+2),g.set(i.x+Math.sin(a)*25,i.y+2,i.z+Math.cos(a)*25),v.position.copy(h),v.lookAt(g),v.rotation.z+=s*.15,v.zoom!==1&&(v.zoom=1,v.updateProjectionMatrix()),b_.audio?.fire(.3,l),r>0)return;let E=null;for(let e of x){let n=b(e).clone();if(n.y<n0+Wl(n.x,n.z)+.3){E=n;break}for(let e of t.buildings(n.x,n.z))if(n.y<e.top&&lu(e.f,n.x,n.z)){E=n;break}if(E)break}E&&this.crash(E)},crash(e){n=!1,v.style.display=`none`,$.flying=!1,$.seated=!1,b_.audio?.fire(0,-1),t.crashed(e.x,e.y,e.z,a);let r=Math.sin(a),i=Math.cos(a);b_.start({kind:`plane`,v:14,fx:r,fz:i,body:()=>null},e.x-r*6,e.z-i*6,Math.max(e.y,n0+Wl(e.x,e.z))+1,t.back())}}}var o0=wr,s0=(e,t)=>o0+Wl(e,t);function c0(e,t,n){let r=new t0(e),i={x0:-151,x1:-55,z0:69,z1:82,hi:42};for(let e of n.square){let t=e[3],n=1/0,r=-1/0,a=1/0,o=-1/0;for(let e=0;e+1<t.length;e+=2)n=Math.min(n,t[e]),r=Math.max(r,t[e]),a=Math.min(a,t[e+1]),o=Math.max(o,t[e+1]);e[1]>=30&&n<-97&&r>-97&&a<76&&o>76&&(i={x0:n,x1:r,z0:a,z1:o,hi:e[1]})}let a=new L(i.x1-24,0,i.z0-.3);a.y=s0(a.x,a.z)+Math.min(30,i.hi*.7);let o=new L(-.86,0,.51).normalize(),s=a.clone().addScaledVector(o,-1150);s.y=a.y+240;let c=i0(t);c.visible=!1,e.add(c);let l={x:0,z:0,feet:0,yaw:0},d={x:0,z:0,yaw:0,set:!1},f=[],p=a0(c,{buildings:(e,t)=>n.near(e,t),fx:r,crashed:(e,t,n)=>{ee(new L(e,t,n),22),f.push({x:e,y:Math.max(t,s0(e,n)),z:n,t:0}),f.length>4&&f.shift(),te(d.x,d.z,d.yaw)},back:()=>({...l})}),m=new bu(t,!0);m.holes=[],m.paint(1446416).box(a.x,a.y,a.z+1.2,16,7,3),m.paint(2760472).box(a.x-3,a.y-4.5,a.z+.8,9,3,2),m.paint(3877408).box(a.x+5,a.y+3.6,a.z+.9,7,2,2);let h=m.mesh();h.visible=!1,e.add(h);let g=[],_=document.createElement(`div`);_.style.cssText=`position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,#fff6d8,#ffb347 45%,#ff6a0000 80%);opacity:0;z-index:26`,document.body.appendChild(_);let v=document.createElement(`div`);v.style.cssText=`position:fixed;left:50%;top:12vh;transform:translateX(-50%);padding:.55em 1.1em;background:#000b;color:#f2ede4;font:600 15px system-ui,sans-serif;border-radius:6px;display:none;z-index:25;pointer-events:none;text-align:center`,document.body.appendChild(v);let y=0,b=(e,t,n)=>{v.innerHTML=`<span lang="pl">${e}</span><span lang="en">${t}</span>`,v.style.display=`block`,y=n},x=new URLSearchParams(location.search).get(`crash`)===`0`,S=`wait`,C=0,w=0,T=!1,E=`in`,D=new L,O=new L,k=new L,A=new L,j=0,M=0,N={yaw:0,pitch:0},P=e=>{let t=Math.hypot(e.x-$.x,e.z-$.z);return 1/(1+t*t/9e3)};function ee(e,t){r.blast(e.x,e.y,e.z,t),b_.audio?.blast(P(e));let n=Math.hypot(e.x-$.x,e.z-$.z);_.style.transition=`none`,_.style.opacity=String(Math.min(.6,50/(n+20))),requestAnimationFrame(()=>requestAnimationFrame(()=>{_.style.transition=`opacity .9s`,_.style.opacity=`0`})),M=Math.max(M,Math.min(1,90/(n+30)))}function F(e,t){for(let r=0;r<t;r++){let t=Math.random()*Math.PI*2,r=4+Math.random()*12,i=e.x+Math.cos(t)*r,a=e.z+Math.sin(t)*r,o=M1(Math.random);m_.knock(n.colours(o),o.H,{kind:`plane`,v:6+Math.random()*8,fx:Math.cos(t),fz:Math.sin(t),body:()=>null},i,a,s0(i,a),Math.random()*6.28);let s=m_.bodies[m_.bodies.length-1];s&&(s.site=!0)}for(let t of P1)for(let r of t()){let t=r.x-e.x,i=r.z-e.z,a=Math.hypot(t,i);if(a>30||Math.abs(r.feet-e.y)>6)continue;r.take(),m_.knock(n.colours(r.L),r.L.H,{kind:`plane`,v:4+10*(1-a/30),fx:t/(a||1),fz:i/(a||1),body:()=>null},r.x,r.z,r.feet,r.yaw);let o=m_.bodies[m_.bodies.length-1];o&&(o.site=!0)}}function te(e,t,n){A.set(e,s0(e,t),t),c.visible=!0,c.position.set(e,s0(e,t)+2.1,t),c.rotation.set(-.04,n,.22,`YXZ`),c.updateMatrixWorld(!0),j=0}return window.addEventListener(`keydown`,e=>{e.code!==`KeyE`||e.repeat||!$.planeNear||p.flying||b_.active||($.planeNear=!1,v.style.display=`none`,Object.assign(l,{x:$.x,z:$.z,feet:$.feet,yaw:$.yaw}),p.start(Math.atan2(-o.x,-o.z)))}),{fly:p,start(){S===`wait`&&(S=`scene`,C=0,E=`in`,$.held=!0,c.visible=!0)},stats(){return{state:S,phase:E,t:+C.toFixed(2),plane:c.position.toArray().map(e=>+e.toFixed(1)),site:A.toArray().map(e=>+e.toFixed(1)),fire:r.fire.live,smoke:r.smoke.live,held:$.held,near:$.planeNear,flying:p.flying,impact:a.toArray().map(e=>+e.toFixed(1)),fires:f.length}},update(n,i,l){if(!l){T&&(b_.audio?.fire(0,-1),T=!1,$.planeNear=!1);return}if(T=!0,y-=n,y<=0&&(v.style.display=`none`),S===`wait`){if($.calm||x)return;let e=s0($.x,$.z);if($.feet<e-3?w+=n:w>3&&Math.abs($.feet-e)<.8&&!$.seated&&!$.down&&this.start(),S===`wait`)return}C+=n;let m=-1,_=0;if(S===`scene`){if(E===`in`){let n=Math.min(1,C/11.5),i=n**1.25;c.position.lerpVectors(s,a,n),c.position.y=s.y+(a.y-s.y)*i;let l=(s.y-a.y)*1.25*Math.max(n,.01)**.25/1150;c.rotation.set(-Math.atan(l)*.7,Math.atan2(o.x,o.z),.22+.08*Math.sin(C*1.3),`YXZ`),c.updateMatrixWorld(!0),k.copy(r0).applyMatrix4(c.matrixWorld),r.flames(k.x,k.y,k.z,.8,3,1.5,o.x*88,-18,o.z*88),r.smoulder(k.x,k.y,k.z,2,1.3,.025,10,0,-2,0);let d=c.position.distanceTo(k.set($.x,$.feet,$.z));if(m=d<1600?1-d/1600:-1,n>=1){E=`tumble`,ee(a,14),h.visible=!0,D.set(o.x*6,-2,-12),O.set(-.9,.6,2.4);let n=new I(1,1,1),r=n.attributes.position.count;for(let i=0;i<26;i++){let i=n.clone(),o=new be().setHSL(.07,.08,.18+Math.random()*.3);i.setAttribute(`color`,new u(Array.from({length:r*3},(e,t)=>[o.r,o.g,o.b][t%3]),3));let s=new R(i,t);s.scale.set(.6+Math.random()*1.6,.4+Math.random(),.6+Math.random()*1.4),s.position.copy(a).add(new L((Math.random()-.5)*12,(Math.random()-.5)*5,1)),e.add(s),g.push({m:s,v:new L((Math.random()-.5)*10,Math.random()*4,-4-Math.random()*9),w:new L(Math.random()*4,Math.random()*4,Math.random()*4),down:!1})}}}else if(E===`tumble`)D.y-=9.81*n,c.position.addScaledVector(D,n),c.rotation.x+=O.x*n,c.rotation.y+=O.y*n,c.rotation.z+=O.z*n,c.updateMatrixWorld(!0),r.flames(c.position.x,c.position.y,c.position.z,6,6,2.2),r.smoulder(c.position.x,c.position.y,c.position.z,1,2.5,.04,12),c.position.y<s0(c.position.x,c.position.z)+3&&(E=`slide`,ee(c.position.clone(),24),F(c.position,16));else if(E===`slide`){let e=Math.hypot(D.x,D.z),t=Math.max(0,e-11*n);e>.001&&(D.x*=t/e,D.z*=t/e),c.position.x+=D.x*n,c.position.z+=D.z*n,c.position.y=s0(c.position.x,c.position.z)+2.1,c.rotation.x+=(-.04-c.rotation.x)*Math.min(1,n*3),c.rotation.z+=(.22-c.rotation.z)*Math.min(1,n*3),c.rotation.y+=O.y*n*Math.min(1,t/6),t<=0&&(E=`down`,A.set(c.position.x,s0(c.position.x,c.position.z),c.position.z),Object.assign(d,{x:c.position.x,z:c.position.z,yaw:c.rotation.y,set:!0}),te(d.x,d.z,d.yaw))}let i=E===`down`?A:c.position,l=i.x-$.x,f=i.z-$.z,p=i.y+(E===`down`?4:0)-($.feet+1.56),_=Math.atan2(-l,-f),v=Math.max(-.4,Math.min(.9,Math.atan2(p,Math.hypot(l,f))));C<=n*1.5&&(N.yaw=$.yaw,N.pitch=0),N.yaw+=Math.atan2(Math.sin(_-N.yaw),Math.cos(_-N.yaw))*Math.min(1,n*(C<1.5?1.6:3)),N.pitch+=(v-N.pitch)*Math.min(1,n*3),$.look=N,E===`down`&&C>17&&(S=`after`,$.held=!1,$.look=null,b(`Idź na miejsce katastrofy.`,`Go to the crash site.`,7))}for(let e of g){if(e.down)continue;e.v.y-=9.81*n,e.m.position.addScaledVector(e.v,n),e.m.rotation.x+=e.w.x*n,e.m.rotation.y+=e.w.y*n,e.m.rotation.z+=e.w.z*n;let t=s0(e.m.position.x,e.m.position.z)+.3;e.m.position.y<t&&(e.m.position.y=t,e.down=!0)}h.visible&&(r.flames(a.x+(Math.random()-.5)*12,a.y-2+Math.random()*4,a.z+1,2,1,1.4),Math.random()<.4&&r.smoulder(a.x+(Math.random()-.5)*10,a.y+2,a.z+1,1,2,.06,14));for(let e of f)e.t+=n,r.flames(e.x+(Math.random()-.5)*8,e.y,e.z+(Math.random()-.5)*8,3,2,1.6),Math.random()<.5&&r.smoulder(e.x,e.y+3,e.z,1,2,.04,12);if(!p.flying&&c.visible&&E===`down`){j+=n,c.updateMatrixWorld(!0);for(let e=0;e<(j<60?3:2);e++)k.set((Math.random()-.5)*4,0,(Math.random()-.5)*30).applyMatrix4(c.matrixWorld),r.flames(k.x,k.y-1,k.z,2,1,1.6);r.smoulder(A.x+(Math.random()-.5)*8,A.y+3,A.z+(Math.random()-.5)*8,1,2,.04,14);let e=Math.hypot($.x-c.position.x,$.z-c.position.z);$.planeNear=S===`after`&&e<22&&!$.seated&&!$.down,$.planeNear&&b(`E – wsiądź i leć`,`E – get in and fly`,.3),_=Math.max(0,1-Math.hypot($.x-A.x,$.z-A.z)/90)}else $.planeNear=!1;p.flying||b_.audio?.fire(_,m),p.update(n,i),r.update(n,i),M>0&&(i.rotation.x+=(Math.random()-.5)*.03*M,i.rotation.y+=(Math.random()-.5)*.03*M,M=Math.max(0,M-n*.9))}}}function l0(e,t,n=0){let r=An(4338),i=2300,a=new Float32Array(i*3);for(let e=0;e<i;e++)a.set([r()*18-9,r()*3.7+.13,r()*120-60],e*3);let o=new y(1,1),s=new g;s.index=o.index,s.attributes={position:o.attributes.position,uv:o.attributes.uv},s.setAttribute(`origin`,new Ce(a,3)),s.instanceCount=i;let c=yt(0),l=yt(t.position.clone().normalize()),u=yt(t.shadow.matrix),d=t.shadow.map.depthTexture,f=St(`vec3`,`vDustShadowUV`),p=St(`float`,`vDustLight`),m=new Fe;m.transparent=!0,m.depthWrite=!1,m.blending=2,m.fog=!1,m.vertexNode=xt(()=>{let e=nt(`origin`,`vec3`),t=z(He),n=c.mul(.45).add(t.mul(2.684)),r=e.add(V(Nt(n).mul(.22),rt(n.mul(1.5)).mul(.092),rt(n.mul(.57)).mul(.46))),i=r.sub(It),a=Ht(i),o=u.mul(Qt(r,1)).xyz;f.assign(V(o.x,o.y.oneMinus(),o.z));let s=z(.031).add(ut(at(0,Ke(bt(i),l)),9).mul(.65));p.assign(s.mul(ot(3,10,a).oneMinus()).mul(ot(.15,1.15,a)).mul(z(.7).add(rt(n.mul(5)).mul(.3))));let d=pt(z(3.6).div(at(.15,a)),1.3,6),m=Vt.mul(Et.mul(Qt(r,1))),h=wt.xy.mul(d).mul(2).div(Xt).mul(m.w);return Qt(m.xy.add(h),m.z,m.w)})(),m.fragmentNode=xt(()=>{let e=ot(0,.5,Ht(jt().sub(.5))).oneMinus(),t=at(lt(d,f.xy).compare(f.z),z(n)),r=e.mul(p).mul(t);return Qt(1,.821,.59,r)})();let h=new R(s,m);return h.frustumCulled=!1,e.add(h),e=>{c.value=e}}var u0=2.55,d0=6,f0=u0/2,p0=3.3,m0=-2.6,h0=.48,g0=[4.9,.45,-4.15],_0=.6,v0=.36,y0=1.05,b0=2.6,x0=3,S0=.62,C0=2.62,w0=new L(-.92,1.57,2.8),T0=[...[3.75,3,2.25,1.5,.75,0,-.75,-1.5,-2.25,-3,-3.75,-4.5].flatMap(e=>[.45,.95].map(t=>[t,.36,e])),...[-2.3,-3.05].flatMap(e=>[-.45,-.95].map(t=>[t,.36,e])),...[-.92,-.46,0,.46,.92].map(e=>[e,.56,-5.45])],E0=0xf2c200,D0=0xc8231e,O0=1382426,k0=0xb9bdbf,A0=0xd3d6d8,j0=0xe8eaea,M0=5593436,N0=5988715,P0=3824296,F0=0xf2c400;function I0(e,t,n){let r=En(e,t,r=>{r.fillStyle=`#0b0b0a`,r.fillRect(0,0,e,t),n(r)},1.6);return r.userData.outdoor=.065,r}function L0(){let e=new A;e.name=`bus`;let t=new A;e.add(t);let n=new E({color:0xffffff,roughness:.38,metalness:.1,vertexColors:!0});n.userData.outdoor=1;let r=new E({color:0xffffff,roughness:.7,vertexColors:!0});r.userData.outdoor=.45;let i=new E({color:3951180,roughness:.08,metalness:.3,transparent:!0,opacity:.18,depthWrite:!1,side:2});i.userData.outdoor=1;let a=new E({color:0xffffff,emissive:0xfff6e8,emissiveIntensity:2.2,roughness:.5});a.userData.outdoor=1;let o=new bu(n,!0),s=new bu(r,!0),c=new bu(i),l=[p0,m0].map(e=>[e-.66,e+.66]),u=g0.map(e=>[e-_0,e+_0]),d=e=>{let t=[...l,...e<0?u:[]].sort((e,t)=>e[0]-t[0]),n=[],r=-6;for(let[e,i]of t)e>r&&n.push([r,e]),r=Math.max(r,i);return n.push([r,d0]),n},f=(e,t,n,r,i,a,o)=>a.quad([e,r,t],[e,r,n],[e,i,n],[e,i,t],[o,0,0]);for(let e of[-1,1]){let t=e*f0;for(let[n,r]of d(e))o.paint(D0),f(t,n,r,.3,S0,o,e),o.paint(E0),f(t,n,r,S0,y0,o,e),s.paint(A0),f(t-e*.05,n,r,v0,y0,s,-e);for(let[n,r]of l){o.paint(E0),f(t,n,r,.98,y0,o,e),o.paint(O0),f(e*.825,n,r,.3,.98,o,e),o.quad([e*.825,.98,n],[t,.98,n],[t,.98,r],[e*.825,.98,r],[0,-1,0]);for(let i of[n,r])o.quad([e*.825,.3,i],[t,.3,i],[t,.98,i],[e*.825,.98,i],[0,0,i===n?1:-1])}let n=e<0?[[-6,u[2][0]],[u[2][1],u[1][0]],[u[1][1],u[0][0]],[u[0][1],d0]]:[[-6,d0]];for(let[r,i]of n){c.quad([t,y0,r],[t,y0,i],[t,b0,i],[t,b0,r],[e,0,0]),o.paint(O0);let n=Math.max(1,Math.round((i-r)/1.45));for(let a=0;a<=n;a++){let s=r+(i-r)*a/n;f(t+e*.004,s-.05,s+.05,y0,b0,o,e)}f(t+e*.004,r,i,1.02,1.08,o,e)}o.paint(E0),f(t,-6,d0,b0,x0,o,e),o.paint(O0),f(t+e*.004,-6,d0,b0,2.65,o,e)}let p=(e,t,n,r=d0,i=1)=>n.quad([-1.275,e,r],[f0,e,r],[f0,t,r],[-1.275,t,r],[0,0,i]);o.paint(D0),p(.3,.95,o),o.paint(O0),o.box(0,.44,6.05,2.57,.22,.14),c.quad([-1.275,.95,d0],[f0,.95,d0],[f0,2.55,d0],[-1.275,2.55,d0],[0,0,1]),o.paint(O0),p(2.55,2.93,o,5.99),o.paint(E0),p(2.93,x0,o);for(let e of[-1,1])o.paint(O0),o.box(e*1.2349999999999999,1.75,6.01,.08,1.6,.04);o.paint(D0),p(.3,S0,o,-6,-1),o.paint(E0),p(S0,1.15,o,-6,-1),o.paint(O0),p(1.15,2.4,o,-6.002,-1),o.paint(E0),p(2.4,x0,o,-6,-1),o.paint(0xd6d8d8).quad([-1.275,x0,-6],[f0,x0,-6],[f0,x0,d0],[-1.275,x0,d0],[0,1,0]),o.paint(k0),o.box(0,3.17,-3.2,2.1,.34,2.6),o.box(0,3.14,1.2,1.7,.28,2.2),o.paint(O0).quad([-1.275,.3,-6],[f0,.3,-6],[f0,.3,d0],[-1.275,.3,d0],[0,-1,0]);for(let e of[-1,1])o.paint(O0),o.box(e*1.4549999999999998,2.1,6.12,.05,.05,.3),o.box(e*1.575,1.85,6.2,.12,.38,.08);s.paint(M0).quad([-1.275+.05,v0,-5.95],[1.2249999999999999,v0,-5.95],[1.2249999999999999,v0,5.95],[-1.275+.05,v0,5.95],[0,1,0]),s.paint(j0).quad([-1.275,C0,-6],[f0,C0,-6],[f0,C0,d0],[-1.275,C0,d0],[0,-1,0]);for(let e of[-1,1])s.paint(j0),s.box(e*.9749999999999999,2.5300000000000002,0,.5,.18,11.8);s.paint(A0).quad([-1.275,v0,-5.95],[f0,v0,-5.95],[f0,C0,-5.95],[-1.275,C0,-5.95],[0,0,1]);let m=(e,t,n=v0)=>{s.paint(5593437),s.box(e,n+.2,t,.1,.4,.28),s.paint(N0),s.box(e,n+.42,t,.44,.06,.44),s.paint(P0),s.box(e,n+.465,t+.01,.4,.03,.38),s.paint(N0),s.box(e,n+.78,t-.22,.44,.66,.05),s.paint(P0),s.box(e,n+.8,t-.19,.38,.5,.02)};for(let e of[3.75,3,2.25,1.5,.75,0,-.75,-1.5,-2.25,-3,-3.75,-4.5])for(let t of[.45,.95])m(t,e);for(let e of[3.55,2.8,2.05,-2.3,-3.05])for(let t of[-.45,-.95])m(t,e);s.paint(5593437),s.box(0,.45999999999999996,-5.45,2.3,.2,.8);for(let e of[-.92,-.46,0,.46,.92])m(e,-5.45,.56);s.paint(F0);for(let e of[3.4,1.9,-1.1,-2.6,-4.1])for(let t of[-.25,.25])s.pole(t,e,.018,v0,C0,8);for(let e of g0)for(let t of[-1,1])s.pole(-1.095,e+t*.6799999999999999,.018,v0,C0,8);for(let e of[-.55,.55])s.box(e,1.95,-.6,.035,.035,9.6);s.paint(0xd42020);for(let e of[1.9,-1.1,-2.6])s.box(-.25,1.4,e+.02,.06,.08,.05);s.paint(9277844),s.box(.74,1.15,4.3,.96,1.58,.05),s.paint(N0),s.box(.74,.86,5.05,.5,.1,.5),s.box(.74,1.26,4.78,.5,.7,.08),s.paint(2500908),s.box(.7,1.05,5.75,1.1,.28,.45),s.box(-.6,1,5.75,1.25,.18,.35);let h=new R(new ee(.22,.025,6,18),r);h.position.set(.74,1.32,5.35),h.rotation.x=-1.1,t.add(h);for(let e of[-.62,.62]){let n=new R(new I(.11,.02,11.2),a);n.position.set(e,2.608,0),t.add(n)}for(let e of[o,s,c])t.add(e.mesh());let g=`#ffb22a`,_=[[`250`,!1,`Łomianki`,`Kołłątaja`],[`250`,!0,`Metro`,`Młociny`],[`150`,!1,`Dziekanów`,`Leśny`],[`150`,!0,`Metro`,`Młociny`],[`750`,!1,`Palmiry`,``],[`750`,!0,`Metro`,`Młociny`]],v=_.map(([e,,n,r])=>{let i=I0(1024,160,t=>{Y(t,e,140,84,118,g,700,q,230),r?(Y(t,n,620,54,62,g,700,q,720),Y(t,r,620,118,62,g,700,q,720)):Y(t,n,620,84,80,g,700,q,720)}),a=new R(new y(2.3,.34),i);a.position.set(0,2.74,6.005),t.add(a);let o=I0(1024,128,t=>{Y(t,e,110,66,92,g,700,q,200),Y(t,(n+` `+r).trim(),610,66,70,g,700,q,760)}),s=new R(new y(1.6,.2),o);return s.position.set(-1.281,2.4,3.3),s.rotation.y=-Math.PI/2,t.add(s),[a,s]}),b=`→ Łomianki Kołłątaja`,x=`250`;v.forEach((e,t)=>{for(let n of e)n.visible=t===0});let C=[`250`,`150`,`750`].map(e=>{let n=new R(new y(.6,.3),I0(256,128,t=>Y(t,e,128,66,100,g,700,q,230)));return n.position.set(0,2.25,-6.006),n.rotation.y=Math.PI,n.visible=e===`250`,t.add(n),n}),w=document.createElement(`canvas`);w.width=640,w.height=360;let T=new he(w);T.colorSpace=S,T.userData.live=!0;let D=new E({map:T,emissiveMap:T,emissive:0xffffff,emissiveIntensity:.5,roughness:.4});D.userData.outdoor=.065;for(let[e,n]of[[-.35,4.15],[-.35,.1]]){let i=new R(new I(.72,.44,.05),r);i.position.set(e,2.28,n),t.add(i);let a=new R(new y(.66,.37),D);a.position.set(e,2.28,n-.027),a.rotation.y=Math.PI,t.add(a)}let O=w.getContext(`2d`),k=(e,t,n)=>{O.fillStyle=`#f4f5f6`,O.fillRect(0,0,640,360),O.fillStyle=`#163d7a`,O.fillRect(0,0,640,70),Y(O,x,60,37,40,`#ffffff`,700,q,100),Y(O,b,370,37,34,`#ffffff`,600,q,500),n?Y(O,`Koniec trasy`,320,190,54,`#121820`,700,q,600):(Y(O,`Następny przystanek`,320,110,26,`#4a5260`,600,q,600),Y(O,e,320,165,52,`#121820`,700,q,600),O.fillStyle=`#d4d8dc`,O.fillRect(40,205,560,2),t.slice(0,3).forEach((e,t)=>Y(O,e,320,245+t*38,28,`#3a4250`,500,q,560))),T.needsUpdate=!0};k(``,[],!1);let j=[],M=new y(.52,2.1);for(let e of g0)for(let r of[-1,1]){let a=new A;a.position.set(-1.275+.03,0,e-r*_0);let o=new bu(n,!0);o.paint(O0);let s=r*_0/2;o.box(0,1.5575,r*.03,.04,2.3000000000000003,.06),o.box(0,1.5575,r*.57,.04,2.3000000000000003,.06),o.box(0,.36,s,.045,.12,_0),o.box(0,2.5500000000000003,s,.045,.1,_0),o.box(0,1.05,s,.045,.05,_0),a.add(o.mesh());let c=new R(M,i);c.position.set(0,1.45,s),c.rotation.y=Math.PI/2,a.add(c),t.add(a),j.push({pivot:a,dir:r})}let N=[],P=new ne(h0,h0,.3,18).rotateZ(Math.PI/2),F=new ne(.24,.24,.31,10).rotateZ(Math.PI/2),te=new E({color:1710876,roughness:.9});te.userData.outdoor=1;let L=new E({color:0x9a9ea2,roughness:.4,metalness:.6});L.userData.outdoor=1;for(let t of[p0,m0])for(let n of[-1,1]){let r=new A;r.position.set(n*1.075,h0,t),r.add(new R(P,te),new R(F,L)),e.add(r),N.push(r)}let re=0;return{group:e,setDoors(e){let t=Math.min(1,Math.max(0,e));for(let{pivot:e,dir:n}of j)e.rotation.y=t*n*Math.PI/2*.92},roll(e){re+=e/h0;for(let e of N)e.rotation.x=re},screen:k,show(e,t){let n=Math.max(0,_.findIndex(([n,r])=>n===e&&r===t));v.forEach((e,t)=>{for(let r of e)r.visible=t===n}),C.forEach((t,n)=>{t.visible=[`250`,`150`,`750`][n]===e}),x=e,b=`→ `+(_[n][2]+` `+_[n][3]).trim()}}}var R0=wr,z0=/^(primary|secondary|tertiary|unclassified|residential|living_street)(_link)?$/,B0=[2047339,9051421,2829099,0xd8d8d4,3103290,7031434,0x9a7a3a],V0=5;function H0(e,t,n,r,i=r){let a=new L(n[0]-t[0],n[1]-t[1],n[2]-t[2]).normalize(),o=Math.abs(a.y)<.9?new L().crossVectors(a,new L(0,1,0)).normalize():new L(1,0,0),s=new L().crossVectors(a,o).normalize(),c=(e,t,n)=>[e[0]+o.x*t*r/2+s.x*n*i/2,e[1]+o.y*t*r/2+s.y*n*i/2,e[2]+o.z*t*r/2+s.z*n*i/2],l=[c(t,-1,-1),c(t,1,-1),c(t,1,1),c(t,-1,1)],u=[c(n,-1,-1),c(n,1,-1),c(n,1,1),c(n,-1,1)],d=(e,t)=>[e.x*t,e.y*t,e.z*t];e.quad(l[1],u[1],u[2],l[2],d(o,1)),e.quad(l[0],l[3],u[3],u[0],d(o,-1)),e.quad(l[2],u[2],u[3],l[3],d(s,1)),e.quad(l[0],u[0],u[1],l[1],d(s,-1)),e.quad(l[0],l[1],l[2],l[3],d(a,-1)),e.quad(u[0],u[3],u[2],u[1],d(a,1))}function U0(e,t,n){let r=n,i=.045;e.paint(1447446);for(let a=0;a<14;a++){let o=a/14*Math.PI*2,s=(a+1)/14*Math.PI*2,c=(o+s)/2,l=[r+n*Math.cos(o),t+n*Math.sin(o)],u=[r+n*Math.cos(s),t+n*Math.sin(s)],d=[r+(n-i)*Math.cos(o),t+(n-i)*Math.sin(o)],f=[r+(n-i)*Math.cos(s),t+(n-i)*Math.sin(s)];for(let t of[-.022,.022])e.quad([t,d[0],d[1]],[t,l[0],l[1]],[t,u[0],u[1]],[t,f[0],f[1]],[Math.sign(t),0,0]);e.quad([.022,l[0],l[1]],[.022,u[0],u[1]],[-.022,u[0],u[1]],[-.022,l[0],l[1]],[0,Math.cos(c),Math.sin(c)])}e.paint(0x9a9a9a);for(let a of[0,Math.PI/2])H0(e,[0,r+(n-i)*Math.cos(a),t+(n-i)*Math.sin(a)],[0,r-(n-i)*Math.cos(a),t-(n-i)*Math.sin(a)],.012);e.box(0,r,t,.07,.05,.05)}function W0(e,t,n,r,i){let a=new A;a.name=`bikes`,e.add(a);let o=[],s=[],c=Math.random,l=2,u=(e,t)=>R0+Wl(e,t)+.03;function d(e){let n=new A;n.rotation.order=`YXZ`;let r=.245*e.H,i=.25*e.H,a=.13+Math.sqrt((.97*(r+i))**2-.04),o=a-.93,s=new bu(t,!0);s.holes=[],U0(s,-.53,.34),U0(s,.53,.34);let l=[0,.3,.02],u=[0,.34,-.53],d=[0,.34,.53],f=[0,.84+o,-.17],p=[0,.66,.42],m=[0,.86+o*.6,.37];s.paint(B0[Math.floor(c()*B0.length)]),H0(s,l,f,.035),H0(s,l,p,.04),H0(s,f,p,.03),H0(s,u,l,.025);for(let e of[-.05,.05])H0(s,[e,u[1],u[2]],[e*.4,f[1]-.04,f[2]],.02),H0(s,[e,d[1],d[2]],[e*.5,p[1],p[2]],.022);H0(s,p,m,.035),s.paint(5592405),H0(s,m,[0,1+o*.8,.32],.025),H0(s,[-.29,1+o*.8,.3],[.29,1+o*.8,.3],.025),s.paint(1710618),s.box(0,f[1]+.07,f[2]-.03,.15,.05,.26),H0(s,f,[0,f[1]+.05,f[2]-.03],.025),s.box(0,.3,.02,.03,.2,.03);let h=s.mesh();n.add(h);let g=new bu(t,!0);g.holes=[];let _=e.wide,v=[0,a+.03,-.18],y=[0,a+.5,.03];g.paint(e.legs).box(0,a,-.18,.32*_,.16,.22),g.paint(e.coat),H0(g,v,y,.38*_,.22*_),e.bag>=0&&(g.paint(e.bag),H0(g,[0,a+.14,-.32],[0,a+.5,-.12],.28*_,.1));let b=[.27,1+o*.8,.3];for(let t of[-1,1])g.paint(e.coat),H0(g,[t*(.2*_+.03),y[1]-.04,y[2]],[t*b[0],b[1]+.04,b[2]-.03],.09),g.paint(e.skin).box(t*b[0],b[1]+.02,b[2],.08,.07,.09);g.paint(e.skin).box(0,y[1]+.04,y[2]+.02,.09,.08,.09);let x=g.mesh();n.add(x);let S=d1(e,t);S.position.set(0,y[1]+.04+l1-.02,y[2]+.03),n.add(S);let C=[];for(let a=0;a<4;a++){let o=new bu(t,!0);o.holes=[];let s=a%2==0,c=s?r:i;o.paint(e.legs).box(0,0,0,s?.14:.12,c+.02,s?.15:.13),s||o.paint(e.shoes).box(0,-c/2-.02,.06,.1,.07,.24);let l=o.mesh();n.add(l),C.push(l)}return{L:e,g:n,bike:h,man:[x,S,...C],legs:C,thigh:r,shin:i,hipY:a}}let f=new L(0,1,0),p=new L;function m(e){for(let t=0;t<2;t++){let n=e.crank+t*Math.PI,r=t?.11:-.11,i=.3+.17*Math.sin(n),a=.02+.17*Math.cos(n),o=e.hipY,s=-.18,c=Math.hypot(i-o,a-s)||1e-6,l=(i-o)/c,u=(a-s)/c,d=Math.min(c,e.thigh+e.shin-.002),m=Math.max(-1,Math.min(1,(e.thigh**2+d*d-e.shin**2)/(2*e.thigh*d))),h=Math.sqrt(1-m*m),g=-u,_=l;_<0&&(g=-g,_=-_);let v=o+(l*m+g*h)*e.thigh,y=s+(u*m+_*h)*e.thigh,b=(e,t,n,i,a)=>{e.position.set(r,(t+i)/2,(n+a)/2),p.set(0,t-i,n-a).normalize(),e.quaternion.setFromUnitVectors(f,p)};b(e.legs[t*2],o,s,v,y),b(e.legs[t*2+1],v,y,i,a)}}function h(e,t,n){let r=e[3],i=r.length/2,a=[];for(let e=t;e>=0&&e<i;e+=n)a.push([r[2*e],r[2*e+1]]);let o=Math.max(.5,e[1]/2-.8);return a.map((e,t)=>{let n=a[Math.max(0,t-1)],r=a[Math.min(a.length-1,t+1)],i=Math.hypot(r[0]-n[0],r[1]-n[1])||1;return[e[0]-(r[1]-n[1])/i*o,e[1]+(r[0]-n[0])/i*o]})}let g=i.filter(e=>z0.test(e[0])&&!e[2]&&e[3].length>=4),_=(e,t)=>{let i=Math.floor(e/r),a=Math.floor(t/r),o=[...g];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let r=n[i+e+`,`+(a+t)];if(r)for(let e of r.roads)z0.test(e[0])&&!e[2]&&e[3].length>=4&&o.push(e)}return o},v=e=>e[5]===`yes`?[1]:e[5]===`-1`?[-1]:[1,-1];function y(e,t){let n=_(e,t);for(let r=0;r<24;r++){let r=n[Math.floor(c()*n.length)];if(!r)return;let i=r[3],s=i.length/2,l=Math.floor(c()*s),u=Math.hypot(i[2*l]-e,i[2*l+1]-t);if(u<50||u>170)continue;let f=v(r).filter(e=>l+e>=0&&l+e<s),p=f[Math.floor(c()*f.length)];if(!p)continue;let m=h(r,l,p),g=0;for(let e=0;e+1<m.length;e++)g+=Math.hypot(m[e+1][0]-m[e][0],m[e+1][1]-m[e][1]);if(g<25)continue;let _={...d(M1(c)),crank:c()*6.28,path:m,q:0,u:0,top:4+c()*2.5,yaw:0,lean:0,x:m[0][0],z:m[0][1],life:0,road:r,v:0,swing:0};_.v=_.top*.8,_.yaw=Math.atan2(m[1][0]-m[0][0],m[1][1]-m[0][1]),a.add(_.g),o.push(_);return}}function b(e){let t=e.road[3],n=e.path[e.path.length-1],r=Math.sin(e.yaw),i=Math.cos(e.yaw),a=[[t[0],t[1]],[t[t.length-2],t[t.length-1]]].reduce((e,t)=>Math.hypot(t[0]-n[0],t[1]-n[1])<Math.hypot(e[0]-n[0],e[1]-n[1])?t:e),o=[];for(let t of _(a[0],a[1])){if(t===e.road)continue;let n=t[3],s=n.length/2;for(let e=0;e<s;e++)if(!(Math.hypot(n[2*e]-a[0],n[2*e+1]-a[1])>1.5))for(let a of v(t)){let c=e+a;if(c<0||c>=s)continue;let l=n[2*c]-n[2*e],u=n[2*c+1]-n[2*e+1],d=Math.hypot(l,u)||1,f=(l*r+u*i)/d;f<-.3||o.push({road:t,k:e,step:a,w:.3+(1+f)**2})}}if(!o.length)return!1;let s=c()*o.reduce((e,t)=>e+t.w,0),l=o[0];for(let e of o)if(s-=e.w,s<=0){l=e;break}let u=h(l.road,l.k,l.step);return e.path=[[e.x,e.z],...u.slice(1)],e.road=l.road,e.q=0,e.u=0,!0}function x(e){a.remove(e.g),e.g.traverse(e=>{e instanceof R&&e.geometry.dispose()}),o.splice(o.indexOf(e),1)}return{group:a,get count(){return o.length},clear(){for(;o.length;)x(o[0]);for(let e of s)a.remove(e.g),e.g.traverse(e=>{e instanceof R&&e.geometry.dispose()});s.length=0},riders(){return o.map(e=>({x:e.x,z:e.z,hx:Math.sin(e.yaw),hz:Math.cos(e.yaw),v:e.v,L:e.L,feet:u(e.x,e.z),take:t=>{for(let t of e.man)e.g.remove(t),t instanceof R?t.geometry.dispose():t.traverse(e=>{e instanceof R&&e.geometry.dispose()});for(o.splice(o.indexOf(e),1),s.push({g:e.g,vx:t.fx*t.v*.75+Math.sin(e.yaw)*e.v*.3,vz:t.fz*t.v*.75+Math.cos(e.yaw)*e.v*.3,t:0,side:c()<.5?-1:1});s.length>10;){let e=s.shift();a.remove(e.g),e.g.traverse(e=>{e instanceof R&&e.geometry.dispose()})}}}))},update(e,t,n,r){l-=e,l<=0&&(l=2.5+c()*4,o.length<V0&&y(t,n));let i=o.map(e=>({x:e.x,z:e.z,hx:Math.sin(e.yaw),hz:Math.cos(e.yaw),L:1.7,W:.6,v:e.v,o:e}));for(let a of[...o]){a.life+=e;let o=Math.sin(a.yaw),s=Math.cos(a.yaw),c=r.concat(i.filter(e=>e.o!==a)),l=1/0,d=0,f=0;for(let e of c){let t=e.x-a.x,n=e.z-a.z,r=t*o+n*s,i=t*s-n*o;if(r<-1||r>30||(e.v<.5&&r>0&&r<16&&Math.abs(i+a.swing)<e.W/2+.5&&(f=Math.max(f,Math.min(3,i+a.swing+e.W/2+.85))),Math.abs(i)>e.W/2+.45))continue;let c=r-e.L/2-.9;c<l&&(l=c,d=Math.max(0,e.v*(e.hx*o+e.hz*s)))}a.swing+=oe.clamp(f-a.swing,-.7*e,.7*e);let p=1.5+Math.max(0,a.v+a.v*(a.v-d)/(2*Math.sqrt(1.5))),h=1-(a.v/a.top)**4-(l<1/0?(p/Math.max(.2,l))**2:0);h=Math.max(-5,h),a.v=Math.max(0,a.v+h*e);let g=a.v*e;for(;g>0;){if(a.q>=a.path.length-1){if(!b(a))break;continue}let[e,t]=a.path[a.q],[n,r]=a.path[a.q+1],i=Math.hypot(n-e,r-t)||1e-6,o=i*(1-a.u);g<o?(a.u+=g/i,g=0):(g-=o,a.q++,a.u=0)}let _=Math.hypot(a.x-t,a.z-n);if(a.q>=a.path.length-1||_>230||a.life>400){x(a);continue}let[v,y]=a.path[a.q],[S,C]=a.path[a.q+1];a.x=v+(S-v)*a.u+s*a.swing,a.z=y+(C-y)*a.u-o*a.swing;let w=Math.atan2(S-v,C-y),T=Math.atan2(Math.sin(w-a.yaw),Math.cos(w-a.yaw))*Math.min(1,e*3.5);a.yaw+=T,a.lean=oe.damp(a.lean,oe.clamp(-Math.atan(a.v*(e>0?T/e:0)/9.81),-.35,.35),5,e),a.g.position.set(a.x,u(a.x,a.z),a.z),a.g.rotation.set(0,a.yaw,a.lean),a.crank+=a.v*e/2.14/1.9*Math.PI*2,_<70&&m(a)}for(let t of s){if(t.t>3)continue;t.t+=e;let n=Math.hypot(t.vx,t.vz),r=Math.min(n,4.5*e);n>0&&(t.vx-=t.vx/n*r,t.vz-=t.vz/n*r),t.g.position.x+=t.vx*e,t.g.position.z+=t.vz*e,t.g.position.y=u(t.g.position.x,t.g.position.z)+.05;let i=Math.min(1,t.t/.45);t.g.rotation.z=t.side*(Math.PI/2-.06)*i*i,t.g.rotation.y+=t.side*.6*e*(1-i)}for(let e=s.length-1;e>=0;e--){let r=s[e];Math.hypot(r.g.position.x-t,r.g.position.z-n)>320&&(a.remove(r.g),r.g.traverse(e=>{e instanceof R&&e.geometry.dispose()}),s.splice(e,1))}}}}var G0=wr,K0=/^(trunk|primary|secondary|tertiary|unclassified|residential|living_street|service)(_link)?$/,q0=5.4,J0=1.9,Y0=.72,X0=13,Z0=14;function Q0(e,t,n,r,i,a){for(let o=0;o<10;o++){let s=o/10*Math.PI*2,c=(o+1)/10*Math.PI*2,l=(e,a)=>[t+a,n+Math.cos(e)*i,r+Math.sin(e)*i];e.quad(l(s,-a/2),l(c,-a/2),l(c,a/2),l(s,a/2),[0,Math.cos((s+c)/2),Math.sin((s+c)/2)]);for(let i of[-a/2,a/2])e.tri([t+i,n,r],l(s,i),l(c,i),[Math.sign(i),0,0])}}function $0(e){let t=new A;t.name=`hearse`;let n=new bu(e,!0);n.holes=[];let r=789518,i=0xb8bcc0,a=1843752,o=0x9aa0a4;n.paint(r),n.box(0,.62,0,J0,.62,5.300000000000001),n.box(0,.62,q0/2-.5,1.8399999999999999,.5,1),n.box(0,1.33,-.45,1.8199999999999998,.82,3.6),n.paint(a),n.quad([-.85,.95,1.75],[J0/2-.1,.95,1.75],[J0/2-.12,1.72,1.25],[-.83,1.72,1.25],[0,.55,.83]),n.paint(r).box(0,1.73,1,1.7599999999999998,.04,.55);for(let e of[-1,1])n.paint(a).box(e*(J0/2-.02),1.32,1.05,.02,.5,.8),n.paint(o).box(e*(J0/2-.02),1.36,-.7,.02,.52,2.6),n.paint(i).box(e*(J0/2-.01),1.06,-.45,.02,.04,3.6),n.paint(i).box(e*(J0/2-.3),.5,q0/2-.02,.3,.12,.02);n.paint(0xd8d8c8).box(-.62,.72,q0/2,.32,.12,.03),n.box(.62,.72,q0/2,.32,.12,.03),n.paint(9048080).box(-.75,.9,-2.7,.2,.22,.03),n.box(.75,.9,-2.7,.2,.22,.03),n.paint(1118481);for(let e of[1.55,-1.7])for(let t of[-1,1])Q0(n,t*(J0/2-.12),.33,e,.33,.24);let s=n.mesh();t.add(s);let c=new A;c.position.set(0,1.74,-2.68);let l=new bu(e,!0);return l.holes=[],l.paint(r).box(0,-.55,-.03,1.7599999999999998,1.1,.05),l.paint(o).box(0,-.35,-.06,1.4,.45,.02),l.paint(i).box(0,-.85,-.07,.3,.04,.02),c.add(l.mesh()),t.add(c),t.rotation.order=`YXZ`,{g:t,door:c}}function ev(e,t,n,r,i,a){let o=new A;o.name=`hearses`,e.add(o);let s=[],c=new Map,l=a.filter(e=>K0.test(e[0])&&e[3].length>=4),u=(e,t)=>G0+Wl(e,t)+.03,d=(e,t)=>{let n=Math.floor(e/i),a=Math.floor(t/i),o=[...l];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=r[n+e+`,`+(a+t)];if(i)for(let e of i.roads)K0.test(e[0])&&!e[2]&&e[3].length>=4&&o.push(e)}return o};function f(e,t){let n=t;for(let t=0;t<4;t++){let t=e[e.length-1],r=e[e.length-2],i=t[0]-r[0],a=t[1]-r[1],o=Math.hypot(i,a)||1,s=null,c=-.3;for(let e of d(t[0],t[1])){if(e===n)continue;let r=e[3],l=r.length/2;for(let[u,d]of[[0,1],[l-1,-1]]){if(Math.hypot(r[2*u]-t[0],r[2*u+1]-t[1])>6)continue;let f=u+d,p=r[2*f]-r[2*u],m=r[2*f+1]-r[2*u+1],h=Math.hypot(p,m)||1,g=(p*i+m*a)/h/o;if(g>c){c=g,s=[];for(let e=u;e>=0&&e<l;e+=d)s.push([r[2*e],r[2*e+1]]);n=e}}}if(!s)break;e.push(...s.slice(1))}}function p(e){let r=e.pelvis.x,i=e.pelvis.z,a=60,c=null;for(let e of d(r,i)){let t=e[3];for(let n=0;n+3<t.length;n+=2){let o=t[n],s=t[n+1],l=t[n+2]-o,u=t[n+3]-s,d=l*l+u*u;if(d<1e-4)continue;let f=Math.max(0,Math.min(1,((r-o)*l+(i-s)*u)/d)),p=Math.hypot(r-o-l*f,i-s-u*f);p<a&&(a=p,c={road:e,i:n/2,u:f,side:l*(i-s)-u*(r-o)})}}if(!c)return!1;let l=c.road[3],u=l.length/2,p=[];for(let e=0;e<u;e++)p.push([l[2*e],l[2*e+1]]);let m=c.i+c.u;c.side>0&&(p=p.reverse(),m=u-1-m);let h=Math.max(1,c.road[1]/2-1.2),g=p.map((e,t)=>{let n=p[Math.max(0,t-1)],r=p[Math.min(u-1,t+1)],i=Math.hypot(r[0]-n[0],r[1]-n[1])||1;return[e[0]-(r[1]-n[1])/i*h,e[1]+(r[0]-n[0])/i*h]});f(g,c.road);let _=[0];for(let e=1;e<g.length;e++)_.push(_[e-1]+Math.hypot(g[e][0]-g[e-1][0],g[e][1]-g[e-1][1]));let v=Math.floor(m),y=_[Math.min(v,_.length-1)]+(_[Math.min(v+1,_.length-1)]-_[Math.min(v,_.length-1)])*(m-v),b=Math.min(_[_.length-1]-1,y+q0/2-.3),x=Math.max(0,y-90),{g:S,door:C}=$0(t);o.add(S);let w=M1(Math.random);Object.assign(w,{coat:1315860,legs:1315860,shoes:657930,long:!0,hood:!1,bag:-1});let T=new V1(w,n,1.3);return T.group.visible=!1,o.add(T.group),e.wake(),s.push({body:e,mesh:S,door:C,man:T,path:g,cum:_,s:x,stop:b,v:7,phase:`come`,t:0,x:0,z:0,hx:0,hz:1,way:[],open:0}),!0}let m=(e,t)=>{let n=e.cum,r=n.length,i=0;for(;i<r-2&&n[i+1]<t;)i++;let a=Math.max(0,Math.min(1,(t-n[i])/Math.max(1e-6,n[i+1]-n[i])));return[e.path[i][0]+(e.path[i+1][0]-e.path[i][0])*a,e.path[i][1]+(e.path[i+1][1]-e.path[i][1])*a]},h=(e,t,n)=>[e.x+e.hz*t+e.hx*n,e.z-e.hx*t+e.hz*n];function g(e,t){let[n,r]=m(e,e.s),[i,a]=m(e,e.s-1.6),[o,s]=m(e,e.s+1.6),c=o-i,l=s-a,u=Math.hypot(c,l)||1;c/=u,l/=u,e.x=n,e.z=r,e.hx=c,e.hz=l;let d=Wl(n+c*1.6,r+l*1.6),f=Wl(n-c*1.7,r-l*1.7);e.mesh.position.set(n,G0+.03+(d+f)/2,r),e.mesh.rotation.set(-Math.atan2(d-f,3.3),Math.atan2(c,l),0),e.door.rotation.x=-e.open*1.25}function _(e,t,n,r,i=!1){let a=e.man.group,o=t-a.position.x,s=n-a.position.z,c=Math.hypot(o,s);if(c<.12)return e.man.still(),!0;let l=Math.min(c,(i?.9:1.3)*r);a.position.x+=o/c*l,a.position.z+=s/c*l,a.position.y=u(a.position.x,a.position.z);let d=i?Math.atan2(-o,-s):Math.atan2(o,s);return a.rotation.y+=Math.atan2(Math.sin(d-a.rotation.y),Math.cos(d-a.rotation.y))*Math.min(1,r*8),e.man.stride(l),!1}let v=e=>{let t=e.man.group,n=t.rotation.y;return new L(t.position.x+Math.sin(n)*.45,t.position.y+.78,t.position.z+Math.cos(n)*.45)},y=e=>new L().addVectors(e.p[X0],e.p[Z0]).multiplyScalar(.5);function b(e){o.remove(e.mesh,e.man.group);for(let t of[e.mesh,e.man.group])t.traverse(e=>{e instanceof R&&e.geometry.dispose()});s.splice(s.indexOf(e),1)}let x=1;return{group:o,get count(){return s.length},others(){return s.map(e=>({x:e.x,z:e.z,vx:e.hx*e.v,vz:e.hz*e.v,r:J0/2,l:q0/2,pass:0}))},stats(){return s.map(e=>({phase:e.phase,s:+e.s.toFixed(1),stop:+e.stop.toFixed(1),at:[+e.x.toFixed(1),+e.z.toFixed(1)],body:e.body.pelvis.toArray().map(e=>+e.toFixed(2))}))},update(e,t,n){if(x-=e,x<=0){x=1;for(let e of m_.bodies)!e.frozen||e.site||s.some(t=>t.body===e)||c.has(e)||c.set(e,20+Math.random()*20);for(let[e,r]of c){if(!m_.bodies.includes(e)){c.delete(e);continue}let i=r-1;c.set(e,i),i<=0&&s.length<2&&Math.hypot(e.pelvis.x-t,e.pelvis.z-n)<220&&(c.delete(e),p(e)||c.set(e,1e9))}}for(let r of[...s]){r.t+=e;let i=r.cum[r.cum.length-1];if(r.phase===`come`){let t=r.stop-r.s,n=Math.min(9,Math.sqrt(3.2*Math.max(0,t))+.3);if(r.v+=Math.max(-4,Math.min(1.5,(n-r.v)*2))*e,r.s=Math.min(r.stop,r.s+Math.max(0,r.v)*e),r.stop-r.s<.02){r.v=0,r.phase=`walk`,r.t=0,g(r,e);let[t,n]=h(r,1.2999999999999998,.6);r.man.group.position.set(t,u(t,n),n),r.man.group.rotation.y=Math.atan2(-r.hx,-r.hz),r.man.group.visible=!0;let i=y(r.body);r.way=[h(r,1.5499999999999998,-3.5),h(r,-1.25,-3.6),[i.x+(i.x-r.body.pelvis.x)*.5,i.z+(i.z-r.body.pelvis.z)*.5]]}}else if(r.phase===`walk`){if(r.way.length&&_(r,r.way[0][0],r.way[0][1],e)&&r.way.shift(),!r.way.length){let e=r.man.group,t=r.body.pelvis;e.rotation.y=Math.atan2(t.x-e.position.x,t.z-e.position.z),r.body.held=!0,r.body.wake(),r.phase=`drag`,r.t=0}}else if(r.phase===`drag`){let[t,n]=h(r,0,-2.7-1.1),i=_(r,t,n,e,!0),a=v(r);r.body.pins.set(X0,a.clone().add(new L(-.08,0,0))),r.body.pins.set(Z0,a.clone().add(new L(.08,0,0))),r.body.step(Math.min(e,.05)),i&&(r.open=Math.min(1,r.open+e/.8),r.open>=1&&(r.phase=`load`,r.t=0))}else if(r.phase===`load`){let t=Math.min(1,r.t/2.2),n=-3.2+t*3.6,[i,a]=h(r,0,n),o=r.mesh.position.y+Y0+.1;r.body.pins.set(X0,new L(i,o,a).add(new L(-.06,0,0))),r.body.pins.set(Z0,new L(i,o,a).add(new L(.06,0,0))),r.body.step(Math.min(e,.05));let s=r.body.pelvis,c=(s.x-r.x)*r.hx+(s.z-r.z)*r.hz;if(t>=1&&(c>-2||r.t>4)){m_.remove(r.body),r.phase=`back`,r.t=0;let[e,t]=h(r,1.2999999999999998,.6);r.way=[h(r,1.5499999999999998,-3.5),[e,t]]}}else if(r.phase===`back`)r.open=Math.max(0,r.open-e/.8),r.way.length&&_(r,r.way[0][0],r.way[0][1],e)&&r.way.shift(),!r.way.length&&r.open<=0&&(r.man.group.visible=!1,r.phase=`go`,r.t=0);else if(r.v=Math.min(11,r.v+1.4*e),r.s+=r.v*e,r.s>i-1||Math.hypot(r.x-t,r.z-n)>180){b(r);continue}g(r,e)}}}}var tv=wr;function nv(e,t,n,r,i,a,o,s,c=.1){let l=gu.attributes.position;for(let u=0;u<l.count;u+=3){let d=[0,1,2].map(e=>{let d=l.getX(u+e),f=l.getY(u+e),p=l.getZ(u+e),m=1+c*Math.sin(s*4.7+d*6.1+p*4.9+f*3.7);return[t+d*i*m,n+f*a*m,r+p*o*m]}),f=(d[0][0]+d[1][0]+d[2][0])/3-t,p=(d[0][1]+d[1][1]+d[2][1])/3-n,m=(d[0][2]+d[1][2]+d[2][2])/3-r,h=Math.hypot(f,p,m)||1;e.tri(d[0],d[1],d[2],[f/h,p/h,m/h])}}function rv(e,t){let n=t?.38:1,r=new A;r.name=t?`piglet`:`boar`,r.rotation.order=`YXZ`;let i=new bu(e,!0);i.holes=[];let a=t?9068600:3813159,o=t?6176546:2169365,s=t?0x9c7448:4865331;if(i.paint(a),nv(i,0,.5*n,.12*n,.24*n,.26*n,.42*n,1),nv(i,0,.47*n,-.3*n,.21*n,.21*n,.3*n,2),i.paint(s),nv(i,0,.36*n,-.05*n,.17*n,.1*n,.45*n,3),i.paint(o),nv(i,0,.74*n,.1*n,.05*n,.07*n,.4*n,4,.3),t){i.paint(0xd6bb86);for(let e of[-1,1])for(let t=0;t<3;t++){let r=(.42+t*.1)*n;nv(i,e*(.2-t*.03)*n,r,-.07*n,.03*n,.018*n,.5*n,10+t,.05)}}r.add(i.mesh());let c=[];for(let[t,i]of[[.11,.28],[-.11,.28],[.11,-.38],[-.11,-.38]]){let a=new A;a.position.set(t*n,.4*n,i*n);let s=new bu(e,!0);s.holes=[],s.paint(o),nv(s,0,-.15*n,0,.05*n,.17*n,.06*n,t*9+i*5,.05),s.paint(1380622),nv(s,0,-.37*n,.01*n,.032*n,.05*n,.04*n,7,.02),a.add(s.mesh()),r.add(a),c.push(a)}let l=new A;l.position.set(0,.56*n,.48*n),l.rotation.order=`YXZ`;let u=new bu(e,!0);u.holes=[],u.paint(a),nv(u,0,0,.08*n,.16*n,.17*n,.18*n,5),nv(u,0,-.06*n,.26*n,.09*n,.1*n,.17*n,6),u.paint(o),nv(u,0,-.1*n,.4*n,.055*n,.055*n,.06*n,8,.03),u.paint(7232080),nv(u,0,-.1*n,.455*n,.05*n,.048*n,.014*n,9,.01),u.paint(789e3);for(let e of[-1,1])nv(u,e*.08*n,.05*n,.2*n,.013*n,.012*n,.01*n,11,0);u.paint(o);for(let e of[-1,1])u.tri([e*.07*n,.14*n,.02*n],[e*.13*n,.13*n,-.02*n],[e*.11*n,.25*n,-.04*n],[e,.3,-.4]),u.tri([e*.13*n,.13*n,-.02*n],[e*.07*n,.14*n,.02*n],[e*.11*n,.25*n,-.04*n],[-e,-.3,.4]);if(!t){u.paint(0xe8e0cc);for(let e of[-1,1])u.tri([e*.06,-.13,.36],[e*.075,-.12,.38],[e*.085,-.06,.37],[e,0,.3])}l.add(u.mesh()),r.add(l);let d=new A;d.position.set(0,.55*n,-.56*n);let f=new bu(e,!0);return f.holes=[],f.paint(o),nv(f,0,-.1*n,-.02*n,.018*n,.12*n,.018*n,12,.05),d.add(f.mesh()),r.add(d),{group:r,head:l,legs:c,tail:d,small:t,x:0,z:0,yaw:0,v:0,gait:Math.random()*6,ox:0,oz:0,root:Math.random()*6}}function iv(e,t,n,r,i,a){let o=new A;o.name=`boars`,e.add(o);let s=null,c=25+Math.random()*20,l=0,u=b_.audio,d=(e,t)=>tv+Wl(e,t),f=(e,t)=>{let n=r[Math.floor(e/i)+`,`+Math.floor(t/i)];return!!n&&n.buildings.some(n=>lu(n[5],e,t))},p=n.filter(e=>e[0]===`wood`),m=n.filter(e=>e[0]===`grass`||e[0]===`wood`||e[0]===`cemetery`),h=(e,t)=>{let n=Math.hypot(e-$.x,t-$.z);return 1/(1+n*n/200)};function g(){for(let e of[p,m]){let t=e.filter(e=>e[3]>$.x-90&&e[1]<$.x+90&&e[4]>$.z-90&&e[2]<$.z+90);if(t.length)for(let e=0;e<40;e++){let e=t[Math.floor(Math.random()*t.length)],n=e[1]+Math.random()*(e[3]-e[1]),r=e[2]+Math.random()*(e[4]-e[2]),i=Math.hypot(n-$.x,r-$.z);if(!(i<45||i>85||!lu(e[5],n,r)||f(n,r)||a.toLane(n,r)<4))return new Ee(n,r)}}for(let e=0;e<60;e++){let e=Math.random()*Math.PI*2,t=45+Math.random()*40,n=$.x+Math.sin(e)*t,r=$.z+Math.cos(e)*t;if(!f(n,r)&&a.toLane(n,r)>7)return new Ee(n,r)}return null}function _(){let e=g();if(!e)return!1;let n=rv(t,!1);n.x=e.x,n.z=e.y,n.yaw=Math.random()*6.28;let r=[],i=2+Math.floor(Math.random()*3);for(let e=0;e<i;e++){let e=rv(t,!0),i=Math.random()*6.28;e.ox=Math.sin(i)*(1+Math.random()*1.5),e.oz=Math.cos(i)*(1+Math.random()*1.5),e.x=n.x+e.ox,e.z=n.z+e.oz,e.yaw=Math.random()*6.28,r.push(e)}for(let e of[n,...r])o.add(e.group);return s={sow:n,young:r,home:e.clone(),state:`root`,t:0,target:null,rest:3,fx:0,fz:1,grunt:1,tx:0,tz:0,look:0,near:null,under:0},!0}function v(){if(s){for(let e of[s.sow,...s.young])o.remove(e.group),e.group.traverse(e=>{e instanceof R&&e.geometry.dispose()});s=null,c=80+Math.random()*80}}function y(e,t,n,r,i,a){let o=t-e.x,s=n-e.z,c=Math.hypot(o,s);if(e.v+=Math.max(-i*1.5*a,Math.min(i*a,(c<.3?0:r)-e.v)),e.v<0&&(e.v=0),c>.05){let t=Math.atan2(o,s);e.yaw+=Math.atan2(Math.sin(t-e.yaw),Math.cos(t-e.yaw))*Math.min(1,a*(e.v>3?4:2.5))}let l=e.x+Math.sin(e.yaw)*e.v*a,u=e.z+Math.cos(e.yaw)*e.v*a;return f(l,u)?e.yaw+=1.2*a:(e.x=l,e.z=u),c}function b(e,t){let n=e.small?.38:1;e.gait+=e.v*t/(.55*n)*Math.PI;let r=Math.min(1,e.v/.5)*(e.v>3?.7:.4),i=e.v>3?[0,.3,Math.PI,Math.PI+.3]:[0,Math.PI,Math.PI,0];e.legs.forEach((t,n)=>{t.rotation.x=Math.sin(e.gait+i[n])*r}),e.root+=t;let a=e.v<.6?.45+.12*Math.sin(e.root*3.1):e.v>3?-.05:.2;e.head.rotation.x+=(a-e.head.rotation.x)*Math.min(1,t*4),e.tail.rotation.z=Math.sin(e.root*(e.v>3?14:5))*.4;let o=d(e.x,e.z),s=Wl(e.x+Math.sin(e.yaw)*.4*n,e.z+Math.cos(e.yaw)*.4*n),c=Wl(e.x-Math.sin(e.yaw)*.4*n,e.z-Math.cos(e.yaw)*.4*n);e.group.position.set(e.x,o+Math.abs(Math.sin(e.gait))*.03*r*n,e.z),e.group.rotation.set(-Math.atan2(s-c,.8*n),e.yaw,0)}let x=e=>()=>({x:e.x,y:d(e.x,e.z),z:e.z,yaw:e.yaw,vx:Math.sin(e.yaw)*e.v,vz:Math.cos(e.yaw)*e.v,boxes:[[-.24,.24,.2,.8,-.65,.7]]});function S(e){let t=e.sow;if(!$.seated&&!$.down&&!$.held&&Math.abs($.feet-d($.x,$.z))<.9&&Math.hypot($.x-t.x,$.z-t.z)<14)return`player`;let n=null,r=12;for(let e of a.people()){let i=Math.hypot(e.x-t.x,e.z-t.z);i<r&&(r=i,n=e)}return n}function C(e){if(e.target===`player`)return $.seated||$.down?null:{x:$.x,z:$.z};let t=null,n=1.6;for(let r of a.people()){let i=Math.hypot(r.x-e.tx,r.z-e.tz);i<n&&(n=i,t=r)}return t?(e.target=t,e.tx=t.x,e.tz=t.z,{x:t.x,z:t.z}):null}return{group:o,set audio(e){u=e},set dog(e){a.dog=e},get count(){return s?1+s.young.length:0},spawn(){return s&&v(),_()},place(e,t){if(!s)return;let n=e-s.sow.x,r=t-s.sow.z;for(let e of[s.sow,...s.young])e.x+=n,e.z+=r;s.home.set(s.home.x+n,s.home.y+r)},stats(){if(!s)return null;let e=s.sow;return{state:s.state,sow:[+e.x.toFixed(1),+e.z.toFixed(1)],v:+e.v.toFixed(1),young:s.young.length,target:s.target===`player`?`player`:s.target?`person`:null,toPlayer:+Math.hypot(e.x-$.x,e.z-$.z).toFixed(1),dog:a.dog?.mode}},update(e,t){if(!t||$.calm){s&&v();return}if(l=!$.seated&&Math.abs($.feet-d($.x,$.z))<2?l+e:0,s&&(s.under=$.feet<d($.x,$.z)-3?s.under+e:0,s.under>6)){v();return}if(!s){c-=e,c<=0&&l>8&&(_()||(c=10));return}let n=s,r=n.sow;n.t+=e;let i=a.dog,o=Math.hypot(r.x-$.x,r.z-$.z);if(o>160)v();else{if(i&&n.state!==`flee`&&i.mode!==`chase`&&!$.seated&&!$.down&&(o<11||n.state===`charge`&&n.target===`player`&&o<26)&&i.chase(()=>s&&s.state!==`flee`?{x:s.sow.x,z:s.sow.z}:null),i&&n.state!==`flee`&&i.mode===`chase`){for(let e of[r,...n.young])if(Math.hypot(e.x-i.x,e.z-i.z)<3.2){n.state=`flee`,n.t=0;let e=r.x-i.x,t=r.z-i.z,a=Math.hypot(e,t)||1;n.fx=e/a,n.fz=t/a,u?.squeal(h(r.x,r.z));break}}if(n.grunt-=e,n.grunt<=0&&(n.grunt=2+Math.random()*4,u?.grunt(h(r.x,r.z),Math.random()<.3)),n.state===`root`){n.rest-=e,n.look-=e,n.look<=0&&(n.look=.4,n.near=S(n));let t=n.near,i=t===`player`?{x:$.x,z:$.z}:t?{x:t.x,z:t.z}:o<90?{x:$.x,z:$.z}:null;if(i){let t=i.x-n.home.x,r=i.z-n.home.y,a=Math.hypot(t,r)||1;n.home.x+=t/a*.8*e,n.home.y+=r/a*.8*e}Math.hypot(r.x-n.home.x,r.z-n.home.y)>2.5?y(r,n.home.x,n.home.y,.9,1.5,e):y(r,r.x+Math.sin(r.yaw+Math.sin(n.t*.7))*2,r.z+Math.cos(r.yaw+Math.sin(n.t*.7))*2,.35,1,e),t&&n.rest<=0&&Math.random()<e*(t===`player`?.6:.3)&&(n.state=`charge`,n.t=0,n.target=t,t!==`player`&&(n.tx=t.x,n.tz=t.z),u?.squeal(h(r.x,r.z)))}else if(n.state===`charge`){let t=C(n);if(!t||n.t>10||Math.hypot(t.x-r.x,t.z-r.z)>30)n.state=`root`,n.rest=5,n.home.set(r.x,r.z);else if(y(r,t.x,t.z,7.5,5,e)<1&&r.v>2.5){let e=Math.sin(r.yaw),t=Math.cos(r.yaw),i={kind:`boar`,v:Math.max(4,r.v*.8),fx:e,fz:t,body:x(r)};if(n.target===`player`)b_.start(i,$.x,$.z,$.feet);else{let e=n.target;e.take(),m_.knock(a.colours(e.L),e.L.H,i,e.x,e.z,e.feet,e.yaw)}n.state=`root`,n.rest=8,n.home.set(r.x,r.z),r.v=1}}else if(y(r,r.x+n.fx*20,r.z+n.fz*20,8,7,e),n.t>12||o>75){v();return}for(let t of n.young){let i=r.x+t.ox+Math.sin(n.t*.9+t.ox)*.6,a=r.z+t.oz+Math.cos(n.t*.8+t.oz)*.6,o=Math.hypot(i-t.x,a-t.z);y(t,i,a,Math.min(n.state===`root`?2.5:6.5,o*1.6),6,e)}for(let t of[r,...n.young])b(t,e)}}}}var av=wr;function ov(e,t){let n=new A;n.name=`walk home`;let r=new bu(Su(0xe6e2d6,.95),!1);r.drape=!0;let i=t.path,a=i.length/2,o=[0];for(let e=1;e<a;e++)o.push(o[e-1]+Math.hypot(i[2*e]-i[2*e-2],i[2*e+1]-i[2*e-1]));let s=e=>{let t=1;for(;t<a-1&&o[t]<e;)t++;let n=o[t]-o[t-1]||1,r=(e-o[t-1])/n,s=(i[2*t]-i[2*t-2])/n,c=(i[2*t+1]-i[2*t-1])/n;return{x:i[2*t-2]+(i[2*t]-i[2*t-2])*r,z:i[2*t-1]+(i[2*t+1]-i[2*t-1])*r,dx:s,dz:c}},c=(e,t,n,i,a)=>{let o=Math.hypot(n-e,i-t)||1,s=-(i-t)/o*a/2,c=(n-e)/o*a/2;r.flat([[e+s,t+c],[n+s,i+c],[n-s,i-c],[e-s,t-c]],av+.034,1)};for(let e=6;e<o[a-1]-3;e+=12){let{x:t,z:n,dx:r,dz:i}=s(e),a=Math.sin(e*1.7)*.12,o=Math.cos(a),l=Math.sin(a),u=r*o-i*l,d=r*l+i*o,f=-d,p=u;c(t-u*.45,n-d*.45,t+u*.4,n+d*.4,.06),c(t+u*.42,n+d*.42,t+u*.1+f*.22,n+d*.1+p*.22,.06),c(t+u*.42,n+d*.42,t+u*.1-f*.22,n+d*.1-p*.22,.06)}let l=0,u=0;for(let e=0;e<t.house.length/2;e++)l+=t.house[2*e]/(t.house.length/2),u+=t.house[2*e+1]/(t.house.length/2);let d=l-i[2*a-2],f=u-i[2*a-1],p=Math.hypot(d,f)||1,m=-d/p,h=-f/p,g=Math.min(4.2,p*.5),_=i[2*a-2]-m*g,v=i[2*a-1]-h*g;r.pole(_,v,.035,av,av+1.38,6),n.add(r.mesh());let b=t.house,x=b.length/2,S=i[2*a-2],C=i[2*a-1],w=1e9,T=0;for(let e=0;e<x;e++){let t=(e+1)%x,n=(b[2*e]+b[2*t])/2,r=(b[2*e+1]+b[2*t+1])/2,i=Math.hypot(n-S,r-C);i<w&&(w=i,T=e)}let E=(T+1)%x,D=b[2*T],O=b[2*T+1],k=b[2*E],j=b[2*E+1],M=(D+k)/2,N=(O+j)/2,P=Math.hypot(k-D,j-O)||1,ee=-(j-O)/P,F=(k-D)/P,I=0,te=0;for(let e=0;e<x;e++)I+=b[2*e]/x,te+=b[2*e+1]/x;ee*(M-I)+F*(N-te)<0&&(ee=-ee,F=-F);let ne=t.label.match(/^(.*\D)\s*(\d+\w*)$/)??[t.label,t.label,``],L=new R(new y(.42,.3),En(420,300,e=>{e.fillStyle=`#1d3f7a`,e.fillRect(0,0,420,300),e.strokeStyle=`#f2f2ee`,e.lineWidth=10,e.strokeRect(14,14,392,272),Y(e,ne[2],210,130,150,`#f2f2ee`,700,q,360),Y(e,`ul. `+ne[1].trim(),210,245,44,`#f2f2ee`,600,q,360)},.15));L.material.userData.outdoor=!0,L.position.set(M+ee*.04,av+Wl(M,N)+2.2,N+F*.04),L.rotation.y=Math.atan2(ee,F),n.add(L);let re=new R(L.geometry,L.material);re.position.set(_+m*.045,av+Wl(_,v)+1.5,v+h*.045),re.rotation.y=Math.atan2(m,h),n.add(re),e.add(n);let ie={x:i[0],z:i[1]};return{group:n,path:{length:o[a-1],at:s},end:{x:S,z:C},house:{x:l,z:u},gate:{x:_,z:v},near(e,t){return Math.hypot(e-ie.x,t-ie.z)<25?`start`:Math.hypot(e-S,t-C)<18||Math.hypot(e-M,t-N)<12?`house`:null}}}var sv=1447191,cv=0xe9e7df;function lv(e){let t=new A;t.name=`watcher`;let n=new bu(e,!0);n.holes=[],n.paint(sv);for(let e of[-1,1])n.box(e*.09,.82,0,.075,1.64,.08),n.box(e*.09,.02,.05,.08,.04,.2);n.box(0,1.98,-.03,.34,.78,.16),n.box(0,2.34,-.05,.5,.1,.16),n.box(0,1.5,-.02,.38,.5,.2);for(let e=0;e<7;e++)n.box(-.17+e*.057,1.2-e%3*.06,-.02,.05,.26+e%2*.1,.19);n.box(0,2.45,-.06,.09,.16,.09);for(let e of[-1,1]){n.box(e*.27,2,-.03,.075,.62,.075),n.box(e*.31,1.5,-.01,.07,.5,.07),n.box(e*.345,1.02,.01,.06,.56,.06),n.paint(cv),n.box(e*.36,.64,.03,.075,.16,.035);for(let t=0;t<4;t++)n.box(e*(.335+t*.017),.46,.03,.013,.22+t%2*.06,.013);n.paint(sv)}let r=n.mesh();t.add(r);let i=new bu(e,!0);i.holes=[],i.paint(cv).blob(0,.19,0,.13,.22,3,gu);let a=i.mesh();return a.position.set(0,2.52,-.05),a.rotation.order=`YXZ`,t.add(a),{group:t,head:a}}function uv(e,t){let{group:n,head:r}=lv(t);n.visible=!1,e.add(n);let i=12+Math.random()*8,a=0,o=0,s=!1,c=null,l=new L,u=new L;function d(t){n.visible=!1,c?.car&&(n.removeFromParent(),e.add(n)),c=null,o=0,s=!1,i=t}function f(t){c=t,a=0,o=0,s=!1,t.car?(n.removeFromParent(),t.car.add(n),n.position.set(0,t.carTop??1.5,0)):(n.parent!==e&&(n.removeFromParent(),e.add(n)),n.position.set(t.x,t.y,t.z)),n.visible=!0}return{group:n,update(e,t,p,m){if(!p){c&&d(7+Math.random()*7);return}if(!c){if(i-=e,i>0)return;let t=m();if(!t.length){i=4;return}f(t[Math.floor(Math.random()*t.length)]);return}if(c.car&&!c.car.parent){d(8+Math.random()*10);return}n.getWorldPosition(l);let h=t.position,g=Math.hypot(l.x-h.x,l.z-h.z);a+=e,u.copy(l).setY(l.y+1.8).project(t);let _=u.z<1&&Math.abs(u.x)<.95&&Math.abs(u.y)<.95&&g<260;if(_&&(o+=e*(Math.abs(u.x)<.25&&Math.abs(u.y)<.3?1.6:1)*(1+(t.zoom-1)*.35)),g<45||g>320){d(7+Math.random()*9);return}if((o>4||a>45)&&(s=!0),s&&(!_||o>9)){d(9+Math.random()*14);return}let v=c.car?c.car.rotation.y:0,y=Math.atan2(h.x-l.x,h.z-l.z)-v;n.rotation.y+=Math.atan2(Math.sin(y-n.rotation.y),Math.cos(y-n.rotation.y))*Math.min(1,e*.6),r.rotation.y=Math.atan2(Math.sin(y-n.rotation.y),Math.cos(y-n.rotation.y)),r.rotation.z=.28+.04*Math.sin(a*.7),r.rotation.x=Math.atan2(l.y+2.5-h.y,g)*.6},hide:()=>d(30)}}var dv=wr;function fv(e,t,n){let r=e.x.length;if(t<=0||t>=r-1){let i=t<=0?0:r-2,a=t-i;return n.set(e.x[i]+(e.x[i+1]-e.x[i])*a,e.z[i]+(e.z[i+1]-e.z[i])*a)}let i=Math.floor(t),a=t-i,o=Math.max(0,i-1),s=Math.min(r-1,i+2),c=(e,t,n,r)=>t+.5*a*(n-e+a*(2*e-5*t+4*n-r+a*(3*(t-n)+r-e)));return n.set(c(e.x[o],e.x[i],e.x[i+1],e.x[s]),c(e.z[o],e.z[i],e.z[i+1],e.z[s]))}function pv(e){let t=Yu(e),n=t.L/2,r=t.W/2;return[[-r,r,t.clear,t.belt,-n,n],[-r+.08,r-.08,t.belt,t.H,n-t.roofEnd,n-t.bonnet-t.screen*.45]]}var mv=20,hv=1.4,gv=2,_v=2.2,vv=1.3;function yv(e,t,n,r,i,a,o,s,c,l=!1){if(!m_.count&&!e.some(e=>e>.001))return{y:0,pitch:0,roll:0};let u=0;for(let d of[1,-1])for(let f of[1,-1]){let p=t+r*a*d+i*o*f,m=n+i*a*d-r*o*f,h=Math.min(.32,m_.lift(p,m,.16))*(l?.45:1);e[u]+=(h-e[u])*Math.min(1,c*(h>e[u]?l?7:30:l?4:9)),Math.abs(s)>.8&&h>.02&&m_.nudge(p,m,.2,r*s,i*s),u++}let d=(e[0]+e[1])/2,f=(e[2]+e[3])/2,p=(e[0]+e[2])/2,m=(e[1]+e[3])/2;return{y:(d+f)/2,pitch:Math.atan2(d-f,2*a),roll:Math.atan2(p-m,2*o)}}function bv(e,t,n){let r=new A;r.name=`traffic`,e.add(r);let i=new Map,a=[],o=t.map(()=>1+Math.random()*3),s=t.map(e=>{let t=new Map;for(let n=0;n<e.x.length;n+=4){let r=Math.floor(e.x[n]/50)+`,`+Math.floor(e.z[n]/50),i=t.get(r);i||t.set(r,i=[]),i.push(n)}return t}),c=(e,n,r)=>{let i=t[e],a=s[e],o=Math.floor(n/50),c=Math.floor(r/50),l=14400,u=-1;for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++){let s=a.get(o+e+`,`+(c+t));if(s)for(let e of s){let t=(i.x[e]-n)**2+(i.z[e]-r)**2;t<l&&(l=t,u=e)}}return u},l=new Ee,u=new Ee,d=(e,n,r,i)=>(fv(t[e],n,l),Math.hypot(l.x-r,l.y-i));function f(e,o,s,c){let l=s+c,u=i.get(l);u||(u=dd(s,c,n).geometry,i.set(l,u));let d=new R(u,n);d.name=`car`,d.rotation.order=`YXZ`,d.matrixAutoUpdate=!0,r.add(d);let f=t[e],p=Math.floor(o),m=.97+Math.random()*.14;a.push({way:e,s:o,v:Math.min(f.vlim[p]*m,12),L:Xu(s),f:m,mesh:d,off:null,kind:s,W:Yu(s).W,seen:0,react:.8+Math.random()*.4,hold:0,hard:0,seenO:0,swing:0,swingAim:0,swingV:0,bump:[0,0,0,0]})}let p=(e,t,n)=>{let r=Math.sin(e.mesh.rotation.y),i=Math.cos(e.mesh.rotation.y),a=t-e.mesh.position.x,o=n-e.mesh.position.z;return{along:a*r+o*i,side:a*i-o*r,fx:r,fz:i}},m=0;function h(e){r.remove(e.mesh),a.splice(a.indexOf(e),1)}return{group:r,others:[],get count(){return a.length},bodies(){return a.map(e=>({x:e.mesh.position.x,z:e.mesh.position.z,hx:Math.sin(e.mesh.rotation.y),hz:Math.cos(e.mesh.rotation.y),L:e.L,W:e.W,v:e.v}))},list(){return a.map(e=>[e.way,e.s,e.v,e.mesh.position.x,e.mesh.position.z,e.mesh.rotation.y,e.L,+!!e.off,e.swing])},meshes(){return a.map(e=>e.mesh)},clear(){for(;a.length;)h(a[0])},get screech(){return m},hit(e,t,n){for(let r of a){if(r.v<3||r.hold>0)continue;let{along:i,side:o,fx:s,fz:c}=p(r,e,t);if(Math.abs(o)>r.W/2+n||Math.abs(i)>r.L/2+n)continue;r.hold=4+Math.random()*3;let l=pv(r.kind);return{kind:`car`,v:r.v,fx:s,fz:c,body:()=>{if(!a.includes(r))return null;let e=r.mesh.position,t=r.mesh.rotation.y;return{x:e.x,y:e.y,z:e.z,yaw:t,vx:Math.sin(t)*r.v,vz:Math.cos(t)*r.v,boxes:l}}}}return null},push(e,t){for(let n of a){let{along:r,side:i,fx:a,fz:o}=p(n,e.x,e.y),s=n.W/2+t-Math.abs(i),c=n.L/2+t-Math.abs(r);if(s<=0||c<=0)continue;let l=s<c?Math.sign(i||1)*(n.W/2+t):i,u=s<c?r:Math.sign(r||1)*(n.L/2+t);e.set(n.mesh.position.x+u*a+l*o,n.mesh.position.z+u*o-l*a)}},toLane(e,n){let r=1/0;for(let i=0;i<t.length;i++){let a=c(i,e,n),o=t[i];if(!(a<0))for(let t=Math.max(0,a-3);t<=Math.min(o.x.length-1,a+3);t++)r=Math.min(r,Math.hypot(o.x[t]-e,o.z[t]-n))}return r},update(e,n,r,i,s=!1){m=0;let g=t.map((e,t)=>c(t,n,r));for(let s=0;s<t.length;s++){let c=t[s],l=g[s];if(l<0||!c.every[l]||(o[s]-=e,o[s]>0)||(o[s]=c.every[l]*(.4+Math.random()*1.2),a.length>=mv))continue;let u=l-250-Math.random()*120,p=l;for(;p>Math.max(0,u)&&c.ok[p];)p--;if(p>u&&(u=p+3,u>=l||d(s,u,n,r)<110)||u<0||!c.ok[Math.floor(u)]||a.some(e=>e.way===s&&Math.abs(e.s-u)<25)||i.on&&i.way===s&&(u>i.s-i.length-25&&u<i.s+20||u<i.s&&a.filter(e=>e.way===s&&e.s>u&&e.s<i.s).length>=2))continue;let[m,h]=ed(Math.random(),Math.random());m===`van`&&Math.random()<.5||f(s,u,m,h)}let _=t.map((e,t)=>a.filter(e=>e.way===t&&!e.off).sort((e,t)=>t.s-e.s));for(let a=0;a<t.length;a++){let o=t[a],c=o.vlim.length,d=_[a];for(let t=0;t<d.length;t++){let f=d[t],h=Math.min(c-1,Math.max(0,Math.floor(f.s))),g=1/0,_=0;if(t>0){let e=d[t-1];g=e.s-e.L-f.s,_=e.v}if(i.on&&i.way===a&&i.s>f.s){let e=i.s-i.length-f.s;e<g&&(g=e,_=i.v)}let{along:v,side:y}=p(f,n,r);if(f.seen=s&&v>f.L/2-.4&&v<f.L/2+45&&Math.abs(y)<f.W/2+.6?f.seen+e:0,f.seen>f.react){let e=v-f.L/2-1.1;e<g&&(g=e,_=0)}let b=1/0,x=0,S=0,C=1/0;for(let e of this.others){let t=p(f,e.x,e.z),n=e.still||e.vx*t.fx+e.vz*t.fz>.7*Math.hypot(e.vx,e.vz);if(e.pass&&n&&t.along>-f.L/2-e.l-1.5&&t.along<f.L/2+24){let n=t.side+f.swing;if(Math.abs(n)<f.W/2+e.r+.5&&(S=Math.max(S,Math.min(4,Math.max(e.pass,n+f.W/2+e.r+.35))),e.still)){let n=f.W/2+e.r+.3-Math.abs(t.side),r=t.along-f.L/2-e.l-.5;C=Math.min(C,3.5,n>0?Math.max(.8,r*.45/n):3.5);continue}}if(t.along<f.L/2-.4||t.along>f.L/2+45)continue;if(Math.abs(t.side)>f.W/2+e.r+.3){let n=t.side+(e.vx*t.fz-e.vz*t.fx)*3;if(Math.abs(n)>f.W/2+e.r+.3||Math.sign(n)!==Math.sign(t.side)&&Math.abs(t.side)>6)continue}let r=t.along-f.L/2-e.l-1.1;r<b&&(b=r,x=Math.max(0,e.vx*t.fx+e.vz*t.fz))}f.swingAim=f.off?0:S,f.seenO=b<1/0?f.seenO+e:0,f.seenO>f.react&&b<g&&(g=b,_=x);let w=o.vlim[h]*f.f;for(let e=h+2;e<Math.min(c,h+90);e+=2)w=Math.min(w,Math.sqrt((o.vlim[e]*f.f)**2+4*(e-f.s)));w=Math.min(w,C);let T=_v+Math.max(0,f.v*vv+f.v*(f.v-_)/(2*Math.sqrt(hv*gv))),E=hv*(1-(f.v/Math.max(.1,w))**4-(g<1/0?(T/Math.max(.3,g))**2:0));E=Math.max(-7.5,E),f.hold>0&&(E=-8.5,f.v<.05&&(f.hold-=e)),f.v=Math.max(0,f.v+E*e),f.s+=f.v*e;let D=Math.min(.9,.6*f.v),O=oe.clamp(f.swingAim-f.swing,-D*e,D*e);f.swing+=O,f.swingV=e>0?O/e:0,f.hard=E<-4.5&&f.v>1.5?Math.min(1,(-E-4.5)/3):0,f.hard&&(m=Math.max(m,f.hard/(1+(v*v+y*y)/900)));let k=Math.min(c-1,Math.floor(f.s));if(!o.ok[k]||f.s>=c-2){fv(o,f.s-f.L/2,l),fv(o,f.s-f.L/2-2,u);let e=l.x-u.x,t=l.y-u.y,n=Math.hypot(e,t)||1;f.off={x:l.x,z:l.y,dx:e/n,dz:t/n,d:0}}}}for(let t of a)t.off&&(t.off.d+=t.v*e);for(let e=a.length-1;e>=0;e--){let i=a[e],o=g[i.way],s=i.off?i.off.x+i.off.dx*i.off.d:(fv(t[i.way],i.s-i.L/2,l),l.x),c=i.off?i.off.z+i.off.dz*i.off.d:l.y,u=Math.hypot(s-n,c-r);(u>550||i.off&&(u>70||i.off.d>150)||!i.off&&o>=0&&i.s>o+330)&&h(i)}},place(e=1/60){for(let n of a){let r=t[n.way],i,a,o,s;if(n.off)o=n.off.dx,s=n.off.dz,i=n.off.x+o*n.off.d,a=n.off.z+s*n.off.d;else{fv(r,n.s-.9,l),fv(r,n.s-n.L+.9,u),i=(l.x+u.x)/2,a=(l.y+u.y)/2,o=l.x-u.x,s=l.y-u.y;let e=Math.hypot(o,s)||1;o/=e,s/=e,n.swing&&(i+=s*n.swing,a-=o*n.swing)}let c=n.L/2-.8,d=Wl(i+o*c,a+s*c),f=Wl(i-o*c,a-s*c),p=yv(n.bump,i,a,o,s,c,n.W/2-.2,n.v,e);n.mesh.position.set(i,dv+.03+(d+f)/2+p.y,a),n.mesh.rotation.set(-Math.atan2(d-f,2*c)-p.pitch,Math.atan2(o,s)+Math.atan2(n.swingV,Math.max(2,n.v)),p.roll,`YXZ`)}}}}var xv=wr,Sv=2.65,Cv=24;function wv(e,t,n,r,i){let a=[],o=null,s=0,c=!1,l=null,u=new Set;window.addEventListener(`keydown`,e=>{/^(KeyW|KeyS|KeyA|KeyD|Space|ArrowUp|ArrowDown)$/.test(e.code)&&u.add(e.code)}),window.addEventListener(`keyup`,e=>u.delete(e.code)),window.addEventListener(`blur`,()=>u.clear());let d=e=>+!!u.has(e),f=new WeakMap;function p(e,t,n){let r=Yu(Ju[e.kind]),i=r.L/2-.6,a=Math.cos(e.yaw),o=Math.sin(e.yaw),s=(Wl(t+o*i,n+a*i)-Wl(t-o*i,n-a*i))/(2*i),c=(Wl(t+a*.75,n-o*.75)-Wl(t-a*.75,n+o*.75))/1.5,l=f.get(e);l||f.set(e,l=[0,0,0,0]);let u=yv(l,t,n,o,a,i,r.W/2-.2,e.v,1/60);e.mesh.position.set(t,xv+Wl(t,n)+.03+u.y,n),e.mesh.rotation.set(-s-u.pitch,e.yaw,c+u.roll,`YXZ`),e.mesh.updateMatrixWorld(!0)}function m(e,t){let r=n.tiles[Math.floor(e/n.tile)+`,`+Math.floor(t/n.tile)];return!!r&&r.buildings.some(n=>lu(n[5],e,t))||o_.fenced(e,t)}function h(e,t,n,r,i){for(let a of gn(n,r)){if(a.y1<i+.25||a.y0>i+1.2)continue;let o=n-e,s=r-t,c=a.bx-a.ax,l=a.bz-a.az,u=o*l-s*c;if(Math.abs(u)<1e-9)continue;let d=((a.ax-e)*l-(a.az-t)*c)/u,f=((a.ax-e)*s-(a.az-t)*o)/u;if(d>=0&&d<=1&&f>=0&&f<=1)return!0}return!1}function g(e,t,n,r,i,a,o,s){for(let c of sn){let l=c.x-e,u=c.z-t;if(Math.abs(l)>6||Math.abs(u)>6||c.y1<o+.2||c.y0>o+1.2)continue;let d=l*n+u*r,f=l*r-u*n;if(Math.abs(d)<i/2+c.r&&Math.abs(f)<a/2+c.r&&d*s>i/2-1.2)return!0}return!1}function _(e,n){let r=null,i=3.4;for(let t of a){let a=Math.hypot(t.mesh.position.x-e,t.mesh.position.z-n);a<i&&(i=a,r=t)}return t.nearestParked(e,n,i)??r}return{get seated(){return c},get speed(){return o?Math.abs(o.v):0},get driving(){return c},request(){o_.can(`car`)?s=.3:_($.x,$.z)&&o_.deny(`car`)},near(e,t){return!c&&_(e,t)!==null},board(n,i){if(s<=0||c)return null;s=0;let l=_(n,i);if(!l)return null;if(`mesh`in l&&`steer`in l)o=l;else{let n=l;t.take(n);let i={mesh:dd(Ju[n.kind],n.colour,r),kind:n.kind,yaw:n.yaw,v:0,steer:0};e.add(i.mesh),p(i,n.x,n.z),a.push(i),o=i}return c=!0,o.yaw+Math.PI},push(e,t){for(let n of a){if(n===o&&c)continue;let r=Yu(Ju[n.kind]),i=Math.cos(n.yaw),a=Math.sin(n.yaw),s=e.x-n.mesh.position.x,l=e.y-n.mesh.position.z,u=s*i-l*a,d=s*a+l*i,f=r.W/2+t-Math.abs(u),p=r.L/2+t-Math.abs(d);if(f<=0||p<=0)continue;let m=f<p?Math.sign(u||1)*(r.W/2+t):u,h=f<p?d:Math.sign(d||1)*(r.L/2+t);e.set(n.mesh.position.x+m*i+h*a,n.mesh.position.z-m*a+h*i)}},eye(e){let t=o,n=Yu(Ju[t.kind]);return e.set(.37,n.belt+(n.H-n.belt)*.55,n.L/2-n.bonnet-n.screen-.15),t.mesh.localToWorld(e),t.yaw+Math.PI},leave(){if(!c||!o||Math.abs(o.v)>1.2)return;o.v=0;let e=Math.cos(o.yaw),t=Math.sin(o.yaw),n=Yu(Ju[o.kind]),r=o.mesh.position.x+e*(n.W/2+.55),a=o.mesh.position.z-t*(n.W/2+.55);i(r,a),l={x:r,z:a,yaw:o.yaw-Math.PI/2},c=!1},takeOut(){let e=l;return l=null,e},hit(e,t,n){if(!c||!o||Math.abs(o.v)<2)return null;let r=o,i=Yu(Ju[r.kind]),a=Math.cos(r.yaw),s=Math.sin(r.yaw),l=e-r.mesh.position.x,u=t-r.mesh.position.z,d=l*a-u*s,f=l*s+u*a;if(Math.abs(d)>i.W/2+n||Math.abs(f)>i.L/2+n)return null;let p=Math.sign(r.v),m=pv(Ju[r.kind]);return{kind:`car`,v:Math.abs(r.v),fx:s*p,fz:a*p,body:()=>{let e=r.mesh.position;return{x:e.x,y:e.y,z:e.z,yaw:r.yaw,vx:Math.sin(r.yaw)*r.v,vz:Math.cos(r.yaw)*r.v,boxes:m}}}},body(){if(!c||!o)return null;let e=Yu(Ju[o.kind]);return{x:o.mesh.position.x,z:o.mesh.position.z,hx:Math.sin(o.yaw),hz:Math.cos(o.yaw),L:e.L,W:e.W,v:o.v}},reset(){c=!1,o=null,l=null},update(e){if(s=Math.max(0,s-e),!c||!o)return;let t=o,n=d(`KeyW`)||d(`ArrowUp`),r=d(`KeyS`)||d(`ArrowDown`),i=d(`KeyA`)-d(`KeyD`),a=-.35*Math.sign(t.v)-.0016*t.v*Math.abs(t.v);n&&(a+=t.v<-.2?7:3.2),r&&(a-=t.v>.2?7.5:2.2),d(`Space`)&&(a=-Math.sign(t.v)*9);let l=t.v;t.v=oe.clamp(t.v+a*e,-5,Cv),!n&&!r&&Math.sign(t.v)!==Math.sign(l)&&(t.v=0);let u=i*.6/(1+Math.abs(t.v)*.09);t.steer+=oe.clamp(u-t.steer,-2.2*e,2.2*e);let f=t.yaw+t.v*Math.tan(t.steer)/Sv*e,_=Math.sin(f),v=Math.cos(f),y=t.mesh.position.x+_*t.v*e,b=t.mesh.position.z+v*t.v*e,x=Yu(Ju[t.kind]),S=Math.sign(t.v||1)*(x.L/2+.2);if(m(y+_*S,b+v*S)||g(y,b,_,v,x.L,x.W,t.mesh.position.y,Math.sign(t.v||1))){t.v=0;return}let C=t.mesh.position.x,w=t.mesh.position.z,T=Math.sin(t.yaw),E=Math.cos(t.yaw);for(let e of[-1,1]){let n=e*x.W/2;if(h(C+T*S+E*n,w+E*S-T*n,y+_*S+v*n,b+v*S-_*n,t.mesh.position.y)){t.v=0;return}}t.yaw=f,p(t,y,b)}}}var Tv=wr,Ev=6,Dv=u0/2,Ov=Ev-p0,kv=p0-m0,Av=180,jv=50,Mv=9,Nv=30,Pv=1.1,Fv=1.3,Iv=1,Lv=class{x;z;s;length;constructor(e){let t=e.length/2;this.x=new Float64Array(t),this.z=new Float64Array(t),this.s=new Float64Array(t);for(let n=0;n<t;n++)this.x[n]=e[2*n],this.z[n]=e[2*n+1],n&&(this.s[n]=this.s[n-1]+Math.hypot(this.x[n]-this.x[n-1],this.z[n]-this.z[n-1]));this.length=this.s[t-1]}index(e){let t=0,n=this.s.length-2;for(;t<n;){let r=t+n+1>>1;this.s[r]<=e?t=r:n=r-1}return t}at(e,t){let n=this.index(Math.min(Math.max(e,0),this.length)),r=this.s[n+1]-this.s[n]||1;t.tx=(this.x[n+1]-this.x[n])/r,t.tz=(this.z[n+1]-this.z[n])/r;let i=e-this.s[n];return t.x=this.x[n]+t.tx*i,t.z=this.z[n]+t.tz*i,t}};function Rv(e,t){let n=Math.ceil(t.length)+1,r=new Float32Array(n),i=new Float32Array(n),a=new Float32Array(n),o=0;for(let s=0;s<n;s++){let n=t.index(s);for(;o+1<e.seg.length&&e.seg[o+1][0]<=n;)o++;let[,,c,,l]=e.seg[o];a[s]=c,r[s]=Math.max(0,c/2-1.65),i[s]=l/3.6*.85}for(let[,,t,,i]of e.stops){let e=Math.round(t),o=a[Math.min(n-1,Math.max(0,e))],s=Math.max(r[Math.min(n-1,e)],Math.min(i-2.6,o/2-1.3));for(let i=Math.max(0,e-45);i<Math.min(n,e+30);i++){let e=i-t,n=e<-12?oe.smoothstep(e,-45,-12):e<4?1:1-oe.smoothstep(e,4,30);r[i]=oe.lerp(r[i],Math.max(r[i],s),n)}}let s=new Float32Array(n);for(let e=0;e<n;e++){let t=0,i=0;for(let a=Math.max(0,e-10);a<=Math.min(n-1,e+10);a++)t+=r[a],i++;s[e]=t/i}return{off:s,vmax:i}}function zv(e,t,n=1.3){let r=t.length,i=new Float64Array(r);for(let t=0;t<r-1;t++)i[t]=Math.atan2(e.x[t+1]-e.x[t],e.z[t+1]-e.z[t]);i[r-1]=i[r-2];for(let e=6;e<r-6;e++){let r=i[e+6]-i[e-6];r=Math.atan2(Math.sin(r),Math.cos(r));let a=Math.abs(r)/12;a>1e-4&&(t[e]=Math.min(t[e],Math.max(2.5,Math.sqrt(n/a))))}}function Bv(e,t,n){let r=t.length,i=new Float64Array(r),a=new Float64Array(r),o={x:0,z:0,tx:0,tz:0},s={...o},c={...o};for(let n=0;n<r;n++){e.at(n,o),e.at(n-4,s),e.at(n+4,c);let r=c.x-s.x,l=c.z-s.z,u=Math.hypot(r,l)||1;r/=u,l/=u,i[n]=o.x-l*t[n],a[n]=o.z+r*t[n]}for(let e=0;e<2;e++){let e=new Float64Array(r),t=new Float64Array(r);for(let n=0;n<r;n++){let o=Math.min(7,n,r-1-n),s=0,c=0;for(let e=n-o;e<=n+o;e++)s+=i[e],c+=a[e];e[n]=s/(2*o+1),t[n]=c/(2*o+1)}i=e,a=t}for(let[,,l]of n){let n=Math.round(l);if(n<5||n>r-6)continue;e.at(n,o),e.at(n-4,s),e.at(n+4,c);let u=c.x-s.x,d=c.z-s.z,f=Math.hypot(u,d)||1;u/=f,d/=f;let p=t[n]-((i[n]-o.x)*-d+(a[n]-o.z)*u);for(let e=Math.max(0,n-45);e<Math.min(r,n+35);e++){let t=e-l,n=t<-15?oe.smoothstep(t,-45,-15):t<5?1:1-oe.smoothstep(t,5,35);i[e]+=-d*p*n,a[e]+=u*p*n}}return{x:i,z:a}}function Vv(e,t){let n=Math.ceil(t.length)+1,r=new Float32Array(n),i=new Float32Array(n),a=new Uint8Array(n),o=new Float32Array(n),s=0;for(let c=0;c<n;c++){let n=t.index(c);for(;s+1<e.seg.length&&e.seg[s+1][0]<=n;)s++;let[,l,u,d,f]=e.seg[s];r[c]=d?Math.max(0,u/2-1.65):Math.max(.3,u/2-1.2),i[c]=f/3.6,a[c]=+!!/^(primary|secondary|tertiary|unclassified|residential|living_street)(_link)?$/.test(l),o[c]=a[c]?/^(primary|secondary)/.test(l)?5:/^tertiary/.test(l)?8:22:0}let c=new Float32Array(n);for(let e=0;e<n;e++){let t=0,i=0;for(let a=Math.max(0,e-10);a<=Math.min(n-1,e+10);a++)t+=r[a],i++;c[e]=t/i}let l=Bv(t,c,[]);return zv(l,i,2.2),{...l,vlim:i,ok:a,every:o}}var Hv=e=>e.replace(/\s+\d{2}$/,``);async function Uv(e,t,n){let r=bd;if(!r)return null;let i=e=>{let t=new Lv(e.path),n=Rv(e,t),r=Bv(t,n.off,e.stops);return zv(r,n.vmax),{line:t,...n,stops:e.stops,lane:r,src:e}},a=(e,t)=>e.stops.findIndex(e=>e[0]===t),o=[r.out,r.back].map(i),s=[{nums:[`250`],ways:o,stand:[a(o[0],`Metro Młociny 04`),0],off:[[],[a(o[1],`Metro Młociny 03`)]],all:[[],[a(o[1],`Metro Młociny 03`)]],loop:!0,to:[`do Łomianek`,`na Młociny`],toEn:[`to Łomianki`,`to Metro Młociny`]}],c=0;if(r.ways?.out150&&r.ways.back150){let e=[r.ways.out150,r.ways.back150].map(i);c=s.push({nums:[`150`,`750`],ways:e,stand:[a(e[0],`Metro Młociny 03`),a(e[1],`Łomianki-Szkoła 01`)],off:[[a(e[0],`Łomianki-Szkoła 02`)],[]],all:[[],[]],loop:!1,to:[`do Łomianek`,`na Młociny`],toEn:[`to Łomianki`,`to Metro Młociny`]})-1}let l=new URLSearchParams(location.search).get(`line`),u=s.findIndex(e=>l!==null&&e.nums.includes(l)),d=u>=0?u:c,f=d,p=s[f],m=p.nums[0];s[0].stand[0],s[0].off[1][0],o[0].stops.length-1;let h=s.flatMap(e=>e.ways),g=af(of(),t),_=new vf(r,g,t);e.add(_.group);let v=bv(e,h.map(e=>Vv(e.src,e.line)),g.paint),y=r.walks?.home?ov(e,r.walks.home):null;y&&t(y.group);let b=r.walks?.home?(r.walks.home.length/1e3).toFixed(1):``,x=Ku(r);t(x),e.add(x);let S=Pu(r),C=L0();t(C.group),e.add(C.group);let w=C.group.children[0];C.group.rotation.order=`YXZ`;let T=U1(e,w,g.cloth,T0,r.tiles,r.tile);P1.push(()=>K.id===`mlociny`?T.people():[]);let E=new A;E.position.set(0,-80,0);for(let e of[dd(`hatch`,0xb9bdc1,g.paint),z1(M1(Math.random),g.cloth)])e.traverse(e=>{e.frustumCulled=!1}),E.add(e);e.add(E);let D=uv(e,g.cloth);b_.init(e,g.cloth,xd,(e,t)=>v.toLane(e,t));let O=wv(e,_,r,g.paint,xd),k=W0(e,g.cloth,r.tiles,r.tile,Nd().map(([e,t,n,r,i,a])=>[e,t,n===`0`||!n?0:1,r,i,a]));m_.init(e,g.cloth);let j=Nd().map(([e,t,n,r,i,a])=>[e,t,n===`0`||!n?0:1,r,i,a]),M=ev(e,g.paint,g.cloth,r.tiles,r.tile,j),N=e=>({coat:e.coat,legs:e.legs,skin:e.skin,hair:e.hair,shoes:e.shoes}),P=iv(e,g.cloth,[...r.areas,...Pd()],r.tiles,r.tile,{people:()=>et(),colours:N,toLane:(e,t)=>v.toLane(e,t),dog:null}),ee=[];function F(e,t,n,r,i){let a=Ae,o=je,s=te,c=t,l=r,u=n+2,d=Math.min(a,c),f=Math.max(a,c),p=Math.min(o,l),m=Math.max(o,l),h=c-a,g=l-o;for(let t of e){if(t.f===i||t.x1<d||t.x0>f||t.z1<p||t.z0>m)continue;let e=t.f,n=e.length/2;for(let r=0;r<n;r++){let n=e[2*r],i=e[2*r+1],c=e[(2*r+2)%e.length]-n,l=e[(2*r+3)%e.length]-i,d=h*l-g*c;if(Math.abs(d)<1e-9)continue;let f=((n-a)*l-(i-o)*c)/d,p=((n-a)*g-(i-o)*h)/d;if(!(f<.02||f>.98||p<0||p>1)&&t.top>s+(u-s)*f)return!1}}return!0}function I(e,t,n){for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}for(let r of e.slice(0,14)){let[e,i,a,o]=n(r);if(F(t,e,i,a,o))return[r]}return[]}let te=0;function ne(){let e=[],t=[],n=[],i=[],a=[],o=new Map,s=Math.floor(Ae/r.tile),c=Math.floor(je/r.tile);for(let n=-1;n<=1;n++)for(let i=-1;i<=1;i++){let l=r.tiles[s+n+`,`+(c+i)];if(l){for(let[,e,,,t,n]of l.buildings){let r=1e9,i=-1e9,o=1e9,s=-1e9;for(let e=0;e<n.length;e+=2)r=Math.min(r,n[e]),i=Math.max(i,n[e]),o=Math.min(o,n[e+1]),s=Math.max(s,n[e+1]);let c=t===`flat`||e>=12?0:Math.min(5,.45*Math.min(i-r,s-o));a.push({f:n,top:Tv+Wl(n[0],n[1])+e+c,x0:r,x1:i,z0:o,z1:s})}for(let[,t,,,n,r]of l.buildings){if(t<8||n&&n!==`flat`)continue;let i=r.length/2,a=0,s=0,c=0;for(let e=0;e<i;e++)a+=r[2*e]/i,s+=r[2*e+1]/i,c+=Wl(r[2*e],r[2*e+1])/i;let l=Math.hypot(a-Ae,s-je);if(l<60||l>170)continue;let u=a,d=s,f=1e9;for(let e=0;e<i;e++){let t=r[2*e],n=r[2*e+1],i=r[(2*e+2)%r.length]-t,a=r[(2*e+3)%r.length]-n,o=Math.max(0,Math.min(1,((Ae-t)*i+(je-n)*a)/(i*i+a*a||1))),s=t+i*o,c=n+a*o,l=Math.hypot(s-Ae,c-je);l<f&&(f=l,u=s,d=c)}let p=Math.hypot(a-u,s-d)||1,m={x:u+(a-u)/p*.7,y:Tv+c+t,z:d+(s-d)/p*.7};e.push(m),o.set(m,r)}for(let[e,n,r]of l.points){if(e!==`tree`)continue;let i=Math.hypot(n-Ae,r-je);if(i<50||i>120)continue;let a=(n-Ae)/i,o=(r-je)/i,s=Math.random()<.5?-1:1;t.push({x:n+a*.6-o*.32*s,y:Tv+Wl(n,r),z:r+o*.6+a*.32*s})}}}for(let e of v.meshes()){let t=Math.hypot(e.position.x-Ae,e.position.z-je);t<55||t>150||(e.geometry.computeBoundingBox(),n.push({x:e.position.x,y:e.position.y+e.geometry.boundingBox.max.y,z:e.position.z,car:e,carTop:e.geometry.boundingBox.max.y}))}Ne&&ge!==`away`&&(de.at(ye-12-130,Be),i.push({x:Be.x,y:Tv+Wl(Be.x,Be.z)+.03,z:Be.z}));let l=e=>[e.x,e.y,e.z,o.get(e)??null];return[...I(e,a,l),...I(t,a,l),...I(n,a,l),...i]}let re=new Map,ie=0,ae=0,se=``,ce=()=>g0.map(e=>{let t=C.group.localToWorld(new L(-Dv-.45,0,e));return[t.x,t.z]});function le(){let e=new Map;for(let t of s)for(let n=0;n<2;n++)t.ways[n].stops.forEach((r,i)=>{let a=r[0];if(e.has(a)||(t.ways[n].line.at(r[2],Be),Math.abs(Be.x-Ae)>200||Math.abs(Be.z-je)>200||Math.hypot(Be.x-Ae,Be.z-je)>200))return;re.has(a)||re.set(a,Od(Be.x,Be.z));let o=re.get(a);if(!o)return;let s=0x811c9dc5^ie;for(let e of a)s=Math.imul(s^e.charCodeAt(0),16777619);s=(s>>>0)%100;let c=i===t.stand[n]?3+s%4:r[2]<6e3&&n===0||r[2]>t.ways[1].line.length-6e3&&n===1?s%5:s%3;e.set(a,{frame:o,n:c})});return e}let ue=0,R=p.ways[0],de=R.line,fe=R.stops;function pe(e){ue=e,R=p.ways[e],de=R.line,fe=R.stops,C.show(m,e===1)}function me(){let e=-1,t=0,n=60;if(s.forEach((r,i)=>[0,1].forEach(a=>{if(u>=0&&i!==u)return;r.ways[a].line.at(r.ways[a].stops[r.stand[a]][2],Be);let o=Math.hypot(Ae-Be.x,je-Be.z);o<n&&(n=o,e=i,t=a)})),e>=0)return[e,t];let r=s[d];if(!r.loop){if(r.ways[1].line.at(r.ways[1].stops[r.stand[1]][2],Be),Math.hypot(Ae-Be.x,je-Be.z)<1500)return[d,1]}else if(Math.hypot(Ae-S.ox,je-S.oz)<600)return[d,1];return[d,0]}let he=e=>C.screen(Hv(fe[e][0]),fe.slice(e+1,e+4).map(e=>Hv(e[0])),!1),ge=`away`,_e=0,ve=20,ye=0,be=0,xe=0,Se=0,Ce=1,we=0,Te=0,De=0,Oe=0,ke=[0,0,0,0],Ae=0,je=0,Me=0,Ne=!1,Pe=0,z=1,Fe=1,Ie=!1,Le=0,Re=null,ze=null,Be={x:0,z:0,tx:0,tz:0},Ve=(e,t)=>fv(R.lane,e,t),He=new Ee,Ue=new Ee,We=0,Ge=0;function Ke(e){Ve(ye-Ov,He),Ve(ye-Ov-kv,Ue),We=Math.atan2(He.x-Ue.x,He.y-Ue.y),qe&&=(Ge=We,w.rotation.set(0,0,0),!1);let t=Math.sin(We),n=Math.cos(We),r=Wl(He.x,He.y),i=Wl(Ue.x,Ue.y),a=(He.x+Ue.x)/2,o=(He.y+Ue.y)/2,s=1.05,c=Wl(a+n*s,o-t*s)-Wl(a-n*s,o+t*s);C.group.position.set(Ue.x-t*m0+n*Te,Tv+i+(r-i)*-m0/kv,Ue.y-n*m0-t*Te),C.group.rotation.set(-Math.atan2(r-i,kv),We+Math.atan2(Oe,Math.max(2,be)),Math.atan2(c,2*s));let l=yv(ke,a,o,t,n,kv/2,Dv-.3,be,e,!0);l.y&&(C.group.position.y+=l.y,C.group.rotation.x-=l.pitch,C.group.rotation.z+=l.roll);let u=Math.atan2(Math.sin(We-Ge),Math.cos(We-Ge)),d=e>0?be*u/e:0;w.rotation.x=oe.damp(w.rotation.x,-xe*.006,4,e),w.rotation.z=oe.damp(w.rotation.z,oe.clamp(d*.008,-.03,.03),3,e),Ge=We,C.group.updateMatrixWorld(!0)}let qe=!1;function Je(){let[e,t]=me();ie++,f=e,p=s[e],m=p.nums[ie%p.nums.length],ge=`run`,be=0,xe=0,Se=0,Le=0,qe=!0,T.empty(T0.length),T.fill(8+Math.floor(Math.random()*7)),t===1&&p.loop?(pe(0),ye=de.length-300,Ce=fe.length-1):t===1?(pe(1),ye=0,Ce=0):(pe(0),ye=0,Ce=1),he(Ce)}function Ye(){ge=`away`,C.group.position.set(0,-80,0),C.group.updateMatrixWorld(!0)}function Xe(e){if(_e+=e,ge===`away`){_e>=ve&&Je();return}if(ge===`end`){if(Ne||Re){Se=0,Le=Math.min(1,Le+e/1.6);return}if(Se+=e,Le=Se<Mv?Math.min(1,Le+e/1.6):Math.max(0,Le-e/1.6),Se<Mv||Le>0)return;Se=0,p.loop?ue===0?(pe(1),ye=0,Ce=0,ge=`lay`,he(1)):(pe(0),ye=0,Ce=1,ge=`run`,he(1)):(Ye(),ve=Math.max(ve+Av,_e+20));return}if(ge===`lay`){Se+=e,Se>=Nv&&(ge=`stop`,Se=0);return}if(ge===`stop`){Se+=e;let t=Ce===p.stand[ue]?jv:Mv;(Ne&&Pe<1||Re!==null)&&Se>t-3&&(Se=t-3),Le=Se<.8?0:Se<t-2.2?Math.min(1,(Se-.8)/1.4):Math.max(0,1-(Se-(t-2.2))/1.6),Se>=t&&(Le=0,ge=`run`,Ce++,Ne&&Ze(),he(Ce));return}if(we>0){xe=-6.5,be=Math.max(0,be+xe*e),be<.05&&(be=0,xe=0,we-=e);let t=Math.min(be*e,Math.max(0,fe[Ce][2]-ye));ye+=t,C.roll(t);return}let t=fe[Ce][2],r=t-ye,i=Math.max(0,Math.floor(ye)),a=R.vmax,o=a.length-1,s=i<o?a[i]+(a[i+1]-a[i])*(ye-i):a[o];for(let e=i+1;e<Math.min(a.length,i+120);e++)s=Math.min(s,Math.sqrt(a[e]*a[e]+2*Fv*(e-ye)));s=Math.min(s,Math.sqrt(2*Math.max(0,r)));let c=oe.clamp((s-be)/.8,-2.08,Pv);if(r>.01){let e=be*be/(2*r);e>Iv&&(c=Math.min(c,-e))}let l=Qe(r);l.most<1/0&&(c=Math.min(c,(l.most-be)/.8));let u=!1;if(l.gap<1/0){let e=Pv*(1-((3+be*1.1+be*(be-l.lead)/(2*Math.sqrt(Pv*Fv)))/Math.max(.3,l.gap))**2);e<c&&(c=Math.max(-6,e),u=e<-2)}let d=Math.min(.8,.5*be),f=oe.clamp(De-Te,-d*e,d*e);Te+=f,Oe=e>0?f/e:0;let m=(c<xe?u?10:2.5:1.5)*e;xe=oe.clamp(c,xe-m,xe+m),be=Math.max(0,be+xe*e);let h=Math.min(be*e,Math.max(0,r));ye+=h,C.roll(h),(t-ye<.005||be<.03&&t-ye<.02)&&(ye=t,be=0,xe=0,Se=0,Ce===fe.length-1?(ge=`end`,C.screen(``,[],!0),Ne&&n.busCaption(`Koniec trasy. Prosimy opuścić autobus.`,`End of the line. Please leave the bus.`)):(ge=`stop`,Ne&&n.busCaption(`Przystanek: `+Hv(fe[Ce][0]),`Stop: `+Hv(fe[Ce][0])),Ne&&p.off[ue].includes(Ce)&&(Ie=!1,st?.setAttribute(`aria-pressed`,`false`)),he(Ce+1)));let g=ye-fe[p.stand[ue]][2];!Ne&&Ce>p.stand[ue]&&g>350&&g<1e3&&(Ye(),ve=Math.max(ve+Av,_e+20))}function Ze(){n.busCaption(`Następny przystanek: `+Hv(fe[Ce][0]),`Next stop: `+Hv(fe[Ce][0]))}function Qe(e){let t=1/0,n=0,r=0,i=1/0,a=Math.sin(We),o=Math.cos(We);for(let s of ee){let{lx:c,lz:l}=nt(s.x,s.z),u=l-Ev,d=s.still||s.vx*a+s.vz*o>.7*Math.hypot(s.vx,s.vz);if(s.pass&&d&&(e>40||s.still)&&u>-2*Ev-s.l-1.5&&u<30&&Math.abs(c+Te)<Dv+s.r+.4&&(r=Math.max(r,Math.min(4.2,Math.max(s.pass+.2,c+Te+Dv+s.r+.35))),s.still)){let e=Dv+s.r+.3-Math.abs(c),t=u-s.l-.5;i=Math.min(i,3,e>0?Math.max(.8,t*.4/e):3);continue}if(u<-.5||u>45)continue;if(Math.abs(c)>Dv+s.r+.3){let e=c+(s.vx*o-s.vz*a)*3;if(Math.abs(e)>Dv+s.r+.3||Math.sign(e)!==Math.sign(c)&&Math.abs(c)>6)continue}let f=u-s.l-.8;f<t&&(t=f,n=Math.max(0,s.vx*a+s.vz*o))}return De=r,{gap:t,lead:n,most:i}}function $e(){let e=Math.sin(We),t=Math.cos(We),n=be,r=[[-Dv,Dv,.32,3.05,-Ev,Ev]];return{kind:`bus`,v:n,fx:e,fz:t,body:()=>ge===`away`?null:{x:C.group.position.x,y:C.group.position.y,z:C.group.position.z,yaw:We,vx:Math.sin(We)*be,vz:Math.cos(We)*be,boxes:r}}}function et(){let e=T.people();for(let t of N1)e.push(...t());return e.filter(e=>Math.abs(e.x-Ae)<260&&Math.abs(e.z-je)<260)}function tt(e,t){let n=(e,t,n)=>{if(ge!==`run`||be<=3)return null;let{lx:r,lz:i}=nt(e,t);return Math.abs(r)>Dv+n-.15||i<Ev-1.5||i>Ev+n?null:(we=Math.max(we,6+Math.random()*3),$e())},r=(e,t,r)=>n(e,t,r)??v.hit(e,t,r)??O.hit(e,t,r);for(let t of e){let e=r(t.x,t.z,.3);e&&(t.take(),m_.knock(N(t.L),t.L.H,e,t.x,t.z,t.feet,t.yaw))}for(let e of t){let t=null;for(let n of[0,.75,-.75])t??=r(e.x+e.hx*n,e.z+e.hz*n,.3);t&&(e.take(t),m_.knock(N(e.L),e.L.H,t,e.x,e.z,e.feet+.25,Math.atan2(e.hx,e.hz)+Math.PI))}}let nt=(e,t)=>{let n=e-C.group.position.x,r=t-C.group.position.z,i=Math.cos(We),a=Math.sin(We);return{lx:n*i-r*a,lz:n*a+r*i}},rt=(e,t)=>{let n=Math.cos(We),r=Math.sin(We);return{x:C.group.position.x+e*n+t*r,z:C.group.position.z-e*r+t*n}},it=e=>[new L(-Dv-.35,1.58,g0[e]),new L(-Dv+.5,1.96,g0[e]),new L(0,1.96,g0[e]),new L(0,1.96,w0.z-.55),new L(w0.x*.6,1.75,w0.z-.3),w0.clone()],at=(e,t,n)=>{let r=e.slice(1).map((t,n)=>t.distanceTo(e[n])),i=t*r.reduce((e,t)=>e+t,0);for(let t=0;t<r.length;t++){if(i<=r[t]||t===r.length-1)return n.lerpVectors(e[t],e[t+1],Math.min(1,i/(r[t]||1)));i-=r[t]}return n.copy(e[e.length-1])},ot=new L,B={get seated(){return Ne},get speed(){return ge===`run`?be:0},board(e,t,r){if(Ne||ge!==`stop`||Ce!==p.stand[ue]||Le<.8||r<Kl(e,t)-.4)return null;let{lx:i,lz:a}=nt(e,t);if(i<-Dv-.5||i>-Dv+.25)return null;let o=g0.findIndex(e=>Math.abs(a-e)<_0-.12);return o<0?null:o_.can(`bus`)?(Ne=!0,Pe=0,z=1,Fe=o,n.busHint(null),n.busCaption(`Następny przystanek: `+Hv(fe[Ce+1][0]),`Next stop: `+Hv(fe[Ce+1][0])),We+Math.PI):(o_.deny(`bus`),null)},push(e,t,n){if(ge===`away`||n<Kl(e.x,e.y)-.4)return;let{lx:r,lz:i}=nt(e.x,e.y),a=Dv+t-Math.abs(r),o=Ev+t-Math.abs(i);if(a<=0||o<=0)return;let s=a<o?rt(Math.sign(r||1)*(Dv+t),i):rt(r,Math.sign(i||1)*(Ev+t));e.set(s.x,s.z)},eye(e,t){at(it(Fe),Pe,ot);let n=Math.min(1,be/12);return ot.y+=n*(.004*Math.sin(t*13.1)+.003*Math.sin(t*7.3+1)+.006*Math.sin(t*1.7))+.0012*Math.sin(t*31),w.localToWorld(e.copy(ot)),We+Math.PI},leave(){if(!Ne||Pe<1||!(ge===`end`||ge===`stop`&&(Ce===p.stand[ue]||p.off[ue].includes(Ce)))||Le<.8)return;z=-1;let e=rt(-Dv-.6,g0[Fe]);Re={x:e.x,z:e.z,yaw:We+Math.PI/2}},takeOut(){let e=ze;return ze=null,e},reset(){Ne=!1,Pe=0,Re=ze=null,Ie=!1,st?.setAttribute(`aria-pressed`,`false`),document.body.classList.remove(`seated`),_e=0,ve=20,Ye(),f=d,p=s[f],m=p.nums[0],pe(0),_.clear(),n.busHint(null),n.busCaption(null)}};qg.current=B,qg.current={get seated(){return B.seated||O.seated},get speed(){return O.seated?O.speed:B.speed},board(e,t,n){return O.board(e,t,n)??B.board(e,t,n)},push(e,t,n){B.push(e,t,n),O.push(e,t,n),n>Kl(e.x,e.y)-.4&&v.push(e,t)},eye(e,t){return O.seated?O.eye(e,t):B.eye(e,t)},leave(){O.seated?O.leave():B.seated?B.leave():O.request()},takeOut(){return O.takeOut()??B.takeOut()},reset(){O.reset(),B.reset()}},Ye();let st=document.getElementById(`btnBusFast`),ct=()=>{Ne&&(Ie=!Ie,st?.setAttribute(`aria-pressed`,String(Ie)))};window.addEventListener(`keydown`,e=>{e.code!==`KeyF`||e.repeat||e.metaKey||e.ctrlKey||e.altKey||!document.body.classList.contains(`ready`)||ct()}),st?.addEventListener(`click`,ct),document.getElementById(`btnBusOff`)?.addEventListener(`click`,()=>B.leave());function lt(e,t){let n=ge===`away`?ve:Math.max(ve+Av,_e+20),r=s[e],i=r.stand[t],a=r.ways[t].stops[i][2],o=e===f;if(o&&ue===t&&ge===`stop`&&Ce===i)return jv-Se;if(o&&ue===t&&ge===`run`&&Ce<=i)return(a-ye)/7+jv;if(!r.loop)return n-_e+a/7+jv;let c=r.ways[0].stops.length-1;return t===0?o&&ue===1&&ge!==`away`&&ye>1e3?(r.ways[1].line.length-ye)/7+Mv+2+a/7+jv:n-_e+a/7+jv:o?ue===1&&ge===`stop`&&Ce===0?jv-Se:ge===`lay`?Nv-Se+jv:ue===0&&ge===`end`?Math.max(0,Mv-Se)+91-Mv:ue===0&&ge===`run`&&Ce===c&&ye>de.length-1e3?(de.length-ye)/7+91:n-_e+300/7+91:n-_e+300/7+91}return{cloth:g.cloth,home:y,standOf(e){let t=s.findIndex(t=>t.nums.includes(e));if(t<0)return null;let n=s[t].ways[0];return n.line.at(n.stops[s[t].stand[0]][2],Be),{x:Be.x,z:Be.z,tx:Be.tx,tz:Be.tz}},paint:g.paint,colours:N,herds:P,update(e,t){let i=t.position;if(K.id!==`mlociny`){b_.screech(0);return}Ae=i.x,je=i.z,te=i.y;let a=i.y-1.563,o=!Ne&&!O.driving&&!b_.active&&Math.abs(a-Kl(i.x,i.z))<.9,c=Zl.running?et():[];k.riders();let l=m_.spots();ee=M.others(),v.others=ee;let d=v.bodies();ge!==`away`&&d.push({x:C.group.position.x,z:C.group.position.z,hx:Math.sin(We),hz:Math.cos(We),L:12,W:u0,v:ge===`run`?be:0});let h=O.body();h&&d.push(h),o&&d.push({x:i.x,z:i.z,hx:0,hz:1,L:.5,W:.5,v:0});for(let e of c)d.push({x:e.x,z:e.z,hx:0,hz:1,L:.4,W:.4,v:Math.hypot(e.vx??0,e.vz??0)});for(let e of l)d.push({x:e.x,z:e.z,hx:0,hz:1,L:1.8,W:1.8,v:0});if(Zl.running){let t=Ie&&Ne?8:1;for(let n=0;n<t;n++)Xe(e),v.update(e,Ae,je,{on:ge!==`away`,way:f*2+ue,s:ye,v:ge===`run`?be:0,length:12},o),T.update(e,Ae,je),k.update(e,Ae,je,d)}if(ge!==`away`&&(Ke(e),C.setDoors(Le)),v.place(e),Zl.running&&tt(c,k.riders()),m_.update(e,Ae,je),M.update(e,Ae,je),P.update(e,Zl.running),b_.screech(v.screech),o&&Zl.running){let n=null;if(ge===`run`&&be>3&&we<=0){let{lx:e,lz:t}=nt(i.x,i.z);Math.abs(e)<Dv-.05&&t>Ev-1.5&&t<Ev+.3&&(we=6+Math.random()*3,n=$e())}n??=v.hit(i.x,i.z,.31),n?b_.start(n,i.x,i.z,a):(Me-=e,Me<=0&&(Me=.3,v.toLane(i.x,i.z)>3.4&&(ge===`away`||Math.hypot(i.x-C.group.position.x,i.z-C.group.position.z)>Ev+3)&&b_.safe(i.x,i.z,a,t.rotation.y)))}if((ge===`stop`||ge===`end`)&&Le>.3){let e=f+`:`+ue+`:`+Ce;if(se!==e){se=e;let t=ge===`end`||p.all[ue].includes(Ce);T.boardAt(fe[Ce][0],ce(),t?T0.length:[0,0,1,1,1,2][Math.floor(Math.random()*6)])}}else ge===`run`&&(se=``);if(ae-=e,ae<=0&&(ae=.5,T.stops(le())),document.body.classList.toggle(`seated`,Ne||O.driving),O.driving)n.busHint(`W – gaz · S – hamulec, wsteczny · A/D – skręt · E – wysiądź (po zatrzymaniu)`,`W – throttle · S – brake, reverse · A/D – steer · E – get out (when stopped)`);else if(Ne)Pe=Math.min(1,Math.max(0,Pe+z*e/2.2)),z<0&&Pe===0&&Re?(ze=Re,Re=null,Ne=!1,Ie=!1,st?.setAttribute(`aria-pressed`,`false`),n.busCaption(null),n.busHint(null)):ge===`end`&&Pe>=1?n.busHint(`Koniec trasy. E – wysiądź`,`End of the line. Press E to get off.`):ge===`stop`&&p.off[ue].includes(Ce)&&Pe>=1?n.busHint(Hv(fe[Ce][0])+`. E – wysiądź`,Hv(fe[Ce][0])+`. Press E to get off.`):ge===`stop`&&Ce===p.stand[ue]&&Pe>=1?n.busHint(`E – wysiądź · F – szybciej`,`E – get off · F – faster`):n.busHint(Ie?`Jazda ×8 · F – normalna prędkość`:`F – szybciej (×8)`,Ie?`Riding ×8 · F – normal speed`:`F – faster (×8)`);else{let e=-1,a=0;s.forEach((t,n)=>[0,1].forEach(r=>{u>=0&&n!==u||(t.ways[r].line.at(t.ways[r].stops[t.stand[r]][2],Be),e<0&&Math.hypot(i.x-Be.x,i.z-Be.z)<30&&(e=n,a=r))}));let o=e<0&&y?y.near(i.x,i.z):null,c=r.walks?.home;if(o===`start`&&c)n.busHint(`${c.to} – idź za strzałkami (ok. ${b.replace(`.`,`,`)} km)`,`${c.toEn} – follow the arrows (about ${b} km)`);else if(o===`house`&&c)n.busHint(c.label,c.label);else if(e<0&&O.near(i.x,i.z))n.busHint(`E – wsiądź do samochodu`,`E – get in the car`);else if(e<0||t.position.y<=Kl(i.x,i.z))n.busHint(null);else if(ge===`stop`&&f===e&&ue===a&&Ce===p.stand[a]&&Le>.5)o_.can(`bus`)?n.busHint(`Wejdź przez otwarte drzwi, aby wsiąść do autobusu ${m}`,`Walk through an open door to board bus ${m}`):n.busHint(`Autobus ${m}: najpierw znajdź jakiś ślad Lychee`,`Bus ${m}: find a sign of Lychee first`);else{let t=Math.max(1,Math.round(lt(e,a)/60)),r=s[e],i=f===e&&ge!==`away`?m:r.nums.join(`/`);n.busHint(`Autobus ${i} ${r.to[a]}: odjazd za ${t} min`,`Bus ${i} ${r.toEn[a]} leaves in ${t} min`)}}let g=t.position.y>Kl(t.position.x,t.position.z)-1;Zl.running&&(D.update(e,t,g,ne),O.update(e));let x=g?950:420;t.far!==x&&(t.far=x,t.updateProjectionMatrix()),g&&_.update(t.position.x,t.position.z,800,Ie&&Ne?10:4)}}}var Wv=.5,Gv=.28,Kv=Math.random,qv=class{n=[];p=[];get size(){return this.n.length}push(e,t){let n=this.n,r=this.p,i=n.length;for(n.push(e),r.push(t);i>0;){let e=i-1>>1;if(r[e]<=t)break;n[i]=n[e],r[i]=r[e],i=e}n[i]=e,r[i]=t}pop(){let e=this.n,t=this.p,n=e[0],r=e.pop(),i=t.pop();if(e.length){let n=0;for(;;){let r=2*n+1;if(r>=e.length||(r+1<e.length&&t[r+1]<t[r]&&r++,t[r]>=i))break;e[n]=e[r],t[n]=t[r],n=r}e[n]=r,t[n]=i}return n}},Jv=class{X0;Z0;x=[];y=[];z=[];carry=[];nb=[];at=new Map;floors=[];ways=[];spots=[];near=new Map;g=new Float64Array;came=new Int32Array;seen=new Uint32Array;run=0;constructor(e,t){this.X0=e,this.Z0=t}key(e,t){return e*8192+t}lattice(e,t){return[Math.round((e-this.X0)/Wv),Math.round((t-this.Z0)/Wv)]}node(e,t,n,r){let i=this.at.get(this.key(e,t));if(!i)return-1;let a=-1,o=r;for(let e of i){let t=Math.abs(this.y[e]-n);t<=o&&(o=t,a=e)}return a}nearest(e,t=4){let[n,r]=this.lattice(e.x,e.z),i=-1,a=1e9;for(let o=-t;o<=t;o++)for(let s=-t;s<=t;s++){let t=this.at.get(this.key(n+o,r+s));if(t)for(let n of t){let t=Math.abs(this.y[n]-e.y);if(t>1)continue;let r=Math.hypot(this.x[n]-e.x,this.z[n]-e.z)+2*t;r<a&&(a=r,i=n)}}return i}pt(e){return{x:this.x[e],y:this.y[e],z:this.z[e]}}clear(e,t,n){let r=Math.min(e.y,t.y)+.15,i=Math.max(e.y,t.y)+1.75,a=t.x-e.x,o=t.z-e.z,s=a*a+o*o||1e-9,c=(t,n)=>{let r=Math.max(0,Math.min(1,((t-e.x)*a+(n-e.z)*o)/s));return Math.hypot(e.x+a*r-t,e.z+o*r-n)},l=Math.floor(Math.min(e.x,t.x)/4)-1,u=Math.floor(Math.max(e.x,t.x)/4)+1,d=Math.floor(Math.min(e.z,t.z)/4)-1,f=Math.floor(Math.max(e.z,t.z)/4)+1;for(let t=l;t<=u;t++)for(let l=d;l<=f;l++){let u=this.near.get(t*8192+l);if(u){for(let e of u.p)if(e.y1>r&&e.y0<i&&c(e.x,e.z)<e.r+n)return!1;for(let t of u.o){if(t.y1<=r||t.y0>=i)continue;let c=Math.max(1,Math.ceil(Math.sqrt(s)/.1));for(let r=0;r<=c;r++){let i=r/c,s=e.x+a*i,l=e.z+o*i;if(Math.abs(s-t.x)<t.w+n&&Math.abs(l-t.z)<t.d+n)return!1}}}}let p=Math.sqrt(s);for(let s=0;s<=Math.ceil(p/2);s++){let c=Math.min(1,s*2/Math.max(p,1e-6));for(let s of Xv(this,e.x+a*c,e.z+o*c))if(!(s.y1<=r||s.y0>=i)&&Zv(e.x,e.z,t.x,t.z,s.ax,s.az,s.bx,s.bz)<n)return!1}return!0}los(e,t){let n=t.x-e.x,r=t.z-e.z,i=Math.ceil(Math.hypot(n,r)/.2);for(let a=1;a<i;a++){let o=a/i,[s,c]=this.lattice(e.x+n*o,e.z+r*o),l=this.node(s,c,e.y+(t.y-e.y)*o,.3);if(l<0||this.carry[l]&&(t.z-e.z)*this.carry[l]<0)return!1}return this.clear(e,t,.24)}astar(e,t){let n=this.x.length;this.g.length!==n&&(this.g=new Float64Array(n),this.came=new Int32Array(n),this.seen=new Uint32Array(n));let r=++this.run,i=this.g,a=this.came,o=this.seen,s=this.x[t],c=this.z[t],l=this.y[t],u=e=>Math.hypot(this.x[e]-s,this.z[e]-c)+.3*Math.abs(this.y[e]-l),d=new qv;i[e]=0,a[e]=-1,o[e]=r*2,d.push(e,u(e));let f=0;for(;d.size;){let e=d.pop();if(e===t)break;if(o[e]!==r*2+1){if(o[e]=r*2+1,++f>4e4)return null;for(let t of this.nb[e]){if(o[t]===r*2+1)continue;let n=Math.hypot(this.x[t]-this.x[e],this.z[t]-this.z[e])+.3*Math.abs(this.y[t]-this.y[e]),s=i[e]+n*(this.carry[t]?.8:1);o[t]===r*2&&s>=i[t]||(o[t]=r*2,i[t]=s,a[t]=e,d.push(t,s+u(t)))}}}if(o[t]<r*2)return null;let p=[];for(let e=t;e>=0;e=a[e])p.push(e);return p.reverse()}pull(e){let t=[this.pt(e[0])],n=0;for(;n<e.length-1;){let r=n+1;for(;r+1<e.length&&this.los(this.pt(e[n]),this.pt(e[r+1]));)r++;t.push(this.pt(e[r])),n=r}return t}route(e,t){let n=this.nearest(e),r=this.nearest(t);if(n<0||r<0)return null;let i=this.astar(n,r);return i?this.pull(i):null}floorAt(e,t,n){let r=null,i=.6;for(let a of this.floors){if(e<a.x0-.3||e>a.x1+.3||t<a.z0-.3||t>a.z1+.3)continue;let o=Math.abs(a.height(Math.max(a.z0,Math.min(a.z1,t)),Math.max(a.x0,Math.min(a.x1,e)))-n);o<i&&(i=o,r=a)}return r}},Yv=new Map;function Xv(e,t,n){return Yv.get(e)?.get(Math.floor(t/8)*8192+Math.floor(n/8))??[]}function Zv(e,t,n,r,i,a,o,s){let c=(e,t,n,r,i,a)=>(n-e)*(a-t)-(r-t)*(i-e),l=c(i,a,o,s,e,t),u=c(i,a,o,s,n,r),d=c(e,t,n,r,i,a),f=c(e,t,n,r,o,s);if(l>0!=u>0&&d>0!=f>0)return 0;let p=(e,t,n,r,i,a)=>{let o=i-n,s=a-r,c=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/(o*o+s*s||1e-9)));return Math.hypot(n+o*c-e,r+s*c-t)};return Math.min(p(e,t,i,a,o,s),p(n,r,i,a,o,s),p(i,a,e,t,n,r),p(o,s,e,t,n,r))}function Qv(e,t,n,r,i){let a=new Jv(t,r);a.floors=an.filter(e=>e.x1>t&&e.x0<n&&e.z1>r&&e.z0<i),a.ways=cn.slice();let o=(e,t,n,r,i,o)=>{for(let s=Math.floor(e/4);s<=Math.floor(t/4);s++)for(let e=Math.floor(n/4);e<=Math.floor(r/4);e++){let t=s*8192+e,n=a.near.get(t);n||a.near.set(t,n={p:[],o:[]}),o(n).push(i)}};for(let e of sn)e.x>t-2&&e.x<n+2&&e.z>r-2&&e.z<i+2&&o(e.x-e.r,e.x+e.r,e.z-e.r,e.z+e.r,e,e=>e.p);for(let e of on)e.x+e.w>t-2&&e.x-e.w<n+2&&e.z+e.d>r-2&&e.z-e.d<i+2&&o(e.x-e.w,e.x+e.w,e.z-e.d,e.z+e.d,e,e=>e.o);let s=new Map;for(let e=Math.floor(t/8);e<=Math.floor(n/8);e++)for(let t=Math.floor(r/8);t<=Math.floor(i/8);t++){let n=gn(e*8+4,t*8+4);n.length&&s.set(e*8192+t,n)}Yv.set(a,s);let c=(e,t,n)=>a.clear({x:e,y:t,z:n},{x:e,y:t,z:n},Gv),l=(e,t)=>!!e.carry&&t>=e.carry0&&t<=e.carry1;for(let e of a.floors){let o=e.x1-e.x0<1,s=o?Math.round(((e.x0+e.x1)/2-t)/Wv):Math.ceil((Math.max(e.x0,t)-t)/Wv-1e-6),u=o?s:Math.floor((Math.min(e.x1,n)-t)/Wv+1e-6),d=Math.ceil((Math.max(e.z0,r)-r)/Wv-1e-6),f=Math.floor((Math.min(e.z1,i)-r)/Wv+1e-6);for(let n=s;n<=u;n++)for(let i=d;i<=f;i++){let s=o?(e.x0+e.x1)/2:t+n*Wv,u=r+i*Wv,d=e.height(u,s);if(!Number.isFinite(d))continue;let f=a.key(n,i),p=a.at.get(f),m=p?.find(e=>Math.abs(a.y[e]-d)<.2);if(m!==void 0){l(e,u)&&(a.carry[m]=e.carry);continue}if(!c(s,d,u))continue;let h=a.x.length;a.x.push(s),a.y.push(d),a.z.push(u),a.carry.push(l(e,u)?e.carry:0),a.nb.push([]),p?p.push(h):a.at.set(f,[h])}}let u=[];for(let e=0;e<a.x.length;e++){let[t,n]=a.lattice(a.x[e],a.z[e]);a.at.get(a.key(t,n)).some(t=>a.y[t]-a.y[e]>.3&&a.y[t]-a.y[e]<2.1)||u.push(e)}if(u.length<a.x.length){let e={x:a.x,y:a.y,z:a.z,carry:a.carry};a.x=[],a.y=[],a.z=[],a.carry=[],a.nb=[],a.at.clear();for(let t of u){let n=a.x.length;a.x.push(e.x[t]),a.y.push(e.y[t]),a.z.push(e.z[t]),a.carry.push(e.carry[t]),a.nb.push([]);let[r,i]=a.lattice(e.x[t],e.z[t]),o=a.key(r,i),s=a.at.get(o);s?s.push(n):a.at.set(o,[n])}}let d=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];for(let e=0;e<a.x.length;e++){let[t,n]=a.lattice(a.x[e],a.z[e]),r=a.y[e];for(let[i,o]of d){let s=i&&o?Math.SQRT1_2:.5;if(!(i&&o&&(a.node(t+i,n,r,.33)<0||a.node(t,n+o,r,.33)<0)))for(let c of a.at.get(a.key(t+i,n+o))??[]){if(Math.abs(a.y[c]-r)>.62*s+.02)continue;let t=a.carry[e]||a.carry[c];t&&o*t<0||i&&a.carry[e]&&a.carry[c]||a.clear(a.pt(e),a.pt(c),.05)&&a.nb[e].push(c)}}}let f=Tr[e],p=f.layout===`island`;for(let e=0;e<a.x.length;e++){if(Math.abs(a.y[e])>.05||Math.abs(a.z[e])>f.platformEnd-4||a.nb[e].length<8)continue;let t=Math.abs(a.x[e]),n=p?f.platformHalf-t:t-f.platformHalf;if(n<1.1||n>2.9||!p&&t>f.wallX)continue;let r=a.x[e]<0?`south`:`north`;f.terminates!==r&&a.spots.push({n:e,track:r,fx:Math.sign((r===`south`?-f.trackX:f.trackX)-a.x[e])})}return a}function $v(){let e=[];return Fg.forEach((t,n)=>{let r=t.doors.slice().sort((e,t)=>e-t),i=[t.back,...r.flatMap(e=>[e-Sg-.4,e+Sg+.4]),t.front];for(let t=0;t+1<i.length;t+=2){let r=i[t]+.1,a=i[t+1]-.1,o=Math.floor((a-r)/.62);for(let t=0;t<o;t++)for(let i of[-1,1])e.push({car:n,x:i*1.1,z:r+(a-r)*(t+.5)/o,ry:-i*Math.PI/2,seated:!0,fig:null,L:null,held:!1})}for(let t of r)for(let r of[-1,1])e.push({car:n,x:r*.32,z:t+r*.5,ry:Kv()*6.28,seated:!1,fig:null,L:null,held:!1})}),e}function ey(e){e&&(e.parent?.remove(e),e.traverse(e=>{e instanceof R&&e.geometry.dispose()}))}function ty(e,t,n=null){let r=new A,i=new R(new Te,e);return r.add(i),eg(r,t,n),i.material}function ny(e,t,n,r){let i=()=>new E({color:0xffffff,roughness:.85,vertexColors:!0}),a=K.id,o=new Map,s={swietokrzyska:[-10,10,-100,100],wilanowska:[-22,15,-100,100],mlociny:[-14,16,-106,106]},c=ty(i(),r);P1.push(()=>{let e=o.get(K.id);return e?e.people.filter(e=>!e.ride&&(e.walk?.group.visible||e.stand?.visible)).map(t=>({x:t.x,z:t.z,feet:t.y,yaw:t.yaw+Math.PI,L:t.L,take:()=>{e.people.includes(t)&&C(e,t)}})):[]}),N1.push(()=>{let e=o.get(K.id);return!e||K.id!==`mlociny`?[]:e.people.filter(e=>(e.walk?.group.visible||e.stand?.visible)&&e.y>4.7).map(t=>({x:t.x,z:t.z,feet:t.y,yaw:t.yaw+Math.PI,L:t.L,take:()=>{e.people.includes(t)&&C(e,t)}}))}),e.forEach((e,n)=>{pn(e);let r=Qv(e,...s[e]),i=new A;i.name=`metro people`,t[n].add(i),o.set(e,{id:e,grid:r,group:i,mat:c,people:[],taken:new Set,next:1})}),pn(a);let l=[`south`,`north`].map(e=>{let t=n[e],r=new A;return r.name=`passengers`,t.cars.add(r),{t:e,cars:t.cars,group:r,mat:ty(i(),n.probes,t.z),slots:$v(),rolled:!1,open:!1,queue:[]}}),u=(e,t,n)=>{let r=t.seated?B1(n,e.mat,.48):z1(n,e.mat);return r.position.set(t.x,0,t.z),r.rotation.y=t.ry,e.group.add(r),t.fig=r,t.L=n,r},d=e=>{ey(e.fig),e.fig=null,e.L=null},f=(e,t=!1)=>{for(let t of e.slots)d(t),t.held=!1;e.queue.length=0;let n=10+Math.floor(Kv()*15),r=e.slots.filter(e=>e.seated).sort(()=>Kv()-.5),i=e.slots.filter(e=>!e.seated).sort(()=>Kv()-.5);for(let a=0;a<n;a++){let n=Kv()<.82?r.pop():i.pop();n&&(n.held=!0,t?(u(e,n,M1(Kv)),n.held=!1):e.queue.push(n))}};for(let e of l)f(e,!0);let m=new Me,h=new _e,g=new p,_=new L,v=0,y=(e,t,n)=>(g.center.set(e,t+1,n),g.radius=1.2,m.intersectsSphere(g)),b=e=>e===`mlociny`?16:17,x=(e,t)=>{t.walk||(t.walk=new V1(t.L,e.mat,1.3),e.group.add(t.walk.group)),t.stand?.visible&&(T1(t.stand,t.walk.group),t.stand.visible=!1),t.walk.group.visible=!0,t.walk.group.position.set(t.x,t.y+.01,t.z),t.walk.group.rotation.y=t.yaw},S=(e,t)=>{t.stand||(t.stand=z1(t.L,e.mat),e.group.add(t.stand)),t.walk?.group.visible&&(T1(t.walk.group,t.stand),t.walk.group.visible=!1,t.walk.still()),t.stand.visible=!0,t.stand.position.set(t.x,t.y+.01,t.z),t.stand.rotation.y=t.yaw},C=(e,t)=>{t.spot&&e.taken.delete(t.spot),t.slot&&(t.slot.held=!1),ey(t.walk?.group??null),ey(t.stand),e.people.splice(e.people.indexOf(t),1)},w=(e,t)=>({L:e,x:t.x,y:t.y,z:t.z,yaw:0,walk:null,stand:null,path:[],q:0,u:0,speed:1.15+Kv()*.4,stands:Kv()<.7,then:`wait`,delay:0,wait:!1,spot:null,track:null,slot:null,ride:null,from:null,ask:null,blocked:0,life:0}),T=(e,t)=>{let n=e.grid.spots.filter(n=>(!t||n.track===t)&&!e.taken.has(n));for(let t=0;t<30&&n.length;t++){let t=n[Math.floor(Kv()*n.length)];for(let r=0;r<2&&Kv()<.6;r++){let r=n[Math.floor(Kv()*n.length)];Math.abs(e.grid.z[r.n])<Math.abs(e.grid.z[t.n])&&(t=r)}let r=e.grid.x[t.n],i=e.grid.z[t.n];if([...e.taken].every(t=>Math.hypot(e.grid.x[t.n]-r,e.grid.z[t.n]-i)>1.1))return t}return null},D=(e,t,n)=>{t.spot=n,t.track=n.track,e.taken.add(n)},O=(e,t)=>{let n=t.spot;t.x=e.grid.x[n.n],t.z=e.grid.z[n.n],t.y=e.grid.y[n.n];let r=Kv()<.3?(Kv()<.5?1:-1)*(.6+Kv()*.5):(Kv()-.5)*.6;t.yaw=Math.atan2(n.fx,0)+r*Math.sign(n.fx),t.wait=!0,S(e,t)},k=e=>{let t=e.grid.ways;if(!t.length)return;let n=[`south`,`north`].filter(t=>e.grid.spots.some(e=>e.track===t));if(!n.length)return;let r=t=>e.people.filter(e=>e.track===t).length,i=n.reduce((e,t)=>r(e)<=r(t)?e:t);if(r(i)>=b(e.id))return;let a=t[Math.floor(Kv()*t.length)],o=a[a.length-1],s={x:o[0],y:o[1],z:o[2]};if(y(s.x,s.y,s.z)&&Math.hypot(s.x-_.x,s.z-_.z)<45)return;let c=T(e,i);if(!c)return;let l=w(M1(Kv),s);D(e,l,c),l.then=`wait`;let u=a.slice().reverse().map(([e,t,n])=>({x:e,y:t,z:n}));l.ask={to:e.grid.pt(c.n),before:u,after:[]},e.people.push(l)},j=(e,t,n)=>{let r=e.grid.ways;if(!r.length){C(e,t);return}let i=n[n.length-1]??t,a=r[Math.floor(Kv()*r.length)];if(Kv()<.75){let e=1e9;for(let t of r){let n=Math.hypot(t[0][0]-i.x,t[0][2]-i.z)+3*Math.abs(t[0][1]-i.y)+Kv()*25;n<e&&(e=n,a=t)}}t.then=`out`,t.ask={to:{x:a[0][0],y:a[0][1],z:a[0][2]},before:n,after:a.slice(1).map(([e,t,n])=>({x:e,y:t,z:n}))}},M=(e,t)=>{let n=t.ask;t.ask=null;let r=n.before[n.before.length-1]??{x:t.x,y:t.y,z:t.z},i=e.grid.route(r,n.to);if(!i)return!1;t.path=[...n.before.length?n.before:[{x:t.x,y:t.y,z:t.z}],...i,...n.after],t.q=0,t.u=0,t.wait=!1,t.then===`board`&&t.spot&&(e.taken.delete(t.spot),t.spot=null),n.before.length?(t.x=n.before[0].x,t.y=n.before[0].y,t.z=n.before[0].z):(t.x=t.path[0].x,t.y=t.path[0].y,t.z=t.path[0].z);let a=t.path[1]??t.path[0];return t.yaw=Math.atan2(a.x-t.x,a.z-t.z),t.life=0,x(e,t),!0},N=e=>{let t=Vr[e],n=e===`south`?1:-1,r=e===`south`?-1:1,i=K.layout===`island`,a=r*(K.trackX+(i?-.55:.55)),o=r*(i?K.platformHalf-.7:K.platformHalf+.7);return Fg.flatMap((e,r)=>e.doors.map(e=>({car:r,z:t.front+n*e,xi:a,xp:o})))},P=(e,t,n)=>{let r=new L(n?t.x*.38:t.x,0,t.z).applyMatrix4(e.cars.matrixWorld);return{x:r.x,y:0,z:r.z}},ee=(e,t)=>{t.cars.updateMatrixWorld(!0);let n=N(t.t),r=K.terminates===t.t,i=t.slots.filter(e=>e.fig&&!e.held).sort(()=>Kv()-.5),a=r?Math.min(i.length,12):Math.min(i.length,Math.round(i.length*(.15+.3*Kv()))||+!!i.length,7);for(let r=0;r<a;r++){let a=i[r],o=n.filter(e=>e.car===a.car).sort((e,n)=>Math.abs(P(t,a,!1).z-e.z)-Math.abs(P(t,a,!1).z-n.z))[0];if(!o)continue;let s=P(t,a,!0),c=w(a.L,s);c.from=a,a.held=!0,c.delay=.4+r*(.5+Kv()*.5),j(e,c,[s,{x:o.xi,y:0,z:o.z},{x:o.xp,y:0,z:o.z}]),e.people.push(c)}if(!r)for(let r of e.people){if(!r.wait||r.track!==t.t||Kv()>.9)continue;let e=r.x,i=r.z,a=null,o=null,s=1e9;for(let r of n){let n=Math.hypot(r.xp-e,r.z-i);if(n>=s||n>40)continue;let c=t.slots.filter(e=>e.car===r.car&&!e.fig&&!e.held);if(!c.length)continue;let l=e=>Math.abs(P(t,e,!1).z-r.z)+(e.seated?0:1.5);a=r,s=n,o=c.sort((e,t)=>l(e)-l(t))[Math.floor(Kv()*Math.min(3,c.length))]}a&&o&&(o.held=!0,r.slot=o,r.ride=t,r.then=`board`,r.delay=1.6+Kv()*3,r.ask={to:{x:a.xp,y:0,z:a.z},before:[],after:[{x:a.xi,y:0,z:a.z},P(t,o,!0)]})}},F=(e,t)=>{let n=t.ride,r=t.slot,i=u(n,r,t.L);T1(t.walk?.group,i),r.held=!1,t.slot=null,C(e,t)},I=(e,t)=>{if(t.slot&&(t.slot.held=!1),t.slot=null,t.ride=null,t.wait&&t.spot){t.then=`wait`,t.ask=null,t.delay=0;return}t.spot&&=(e.taken.delete(t.spot),null);let n=T(e,t.track??void 0);n?(D(e,t,n),t.then=`wait`,t.ask={to:e.grid.pt(n.n),before:[{x:t.x,y:t.y,z:t.z}],after:[]}):j(e,t,[{x:t.x,y:t.y,z:t.z}])};for(let e of o.values())for(let t of[`south`,`north`]){let n=Math.round(b(e.id)*.8);for(let r=0;r<n;r++){let n=T(e,t);if(!n)break;let r=w(M1(Kv),e.grid.pt(n.n));D(e,r,n),O(e,r),e.people.push(r)}}let te=(e,t,n)=>{let r=t.walk.group;if(t.q>=t.path.length-1)return!0;let i=t.path[t.q],a=t.path[t.q+1],o=a.x-i.x,s=a.z-i.z,c=Math.hypot(o,s)||1,l=_.x-t.x,u=_.z-t.z,d=Math.hypot(l,u);if(d<1.05&&Math.abs(v-t.y)<1.2&&(l*o+u*s)/c>.25*d&&t.blocked<6)return t.blocked+=n,t.walk.still(),!1;t.blocked=Math.max(0,t.blocked-n);let f=t.speed*n,p=f,m=e.grid.floorAt(t.x,t.z,t.y);if(m?.carry&&t.z>=m.carry0&&t.z<=m.carry1&&s*m.carry>0){let e=Math.abs(m.carry)*n;t.stands?(f=e,p=0):f+=e}for(;f>1e-6&&t.q<t.path.length-1;){let e=t.path[t.q],n=t.path[t.q+1],r=Math.hypot(n.x-e.x,n.z-e.z)||1e-6,i=r*(1-t.u);f<i?(t.u+=f/r,f=0):(f-=i,t.q++,t.u=0)}let h=t.path[Math.min(t.q,t.path.length-1)],g=t.path[Math.min(t.q+1,t.path.length-1)];t.x=h.x+(g.x-h.x)*t.u,t.z=h.z+(g.z-h.z)*t.u;let y=e.grid.floorAt(t.x,t.z,t.y);if(t.y=y?y.height(Math.max(y.z0,Math.min(y.z1,t.z)),Math.max(y.x0,Math.min(y.x1,t.x))):h.y+(g.y-h.y)*t.u,Math.hypot(g.x-h.x,g.z-h.z)>.001){let e=Math.atan2(g.x-h.x,g.z-h.z);t.yaw+=Math.atan2(Math.sin(e-t.yaw),Math.cos(e-t.yaw))*Math.min(1,n*7)}return r.position.set(t.x,t.y+.01,t.z),r.rotation.y=t.yaw,p>0?t.walk.stride(p):t.walk.still(),t.q>=t.path.length-1},ne=0;return{update(e,t){for(let e of l)for(let t=0;t<2&&e.queue.length;t++){let t=e.queue.shift();t.held=!1,u(e,t,M1(Kv))}if(!Zl.running)return;t.getWorldPosition(_),v=_.y-1.563,h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),m.setFromProjectionMatrix(h,t.coordinateSystem,t.reversedDepth);let n=o.get(K.id);for(let t of l){let r=Vr[t.t];!r.visible&&Hr.track!==t.t&&!t.rolled&&(f(t),t.rolled=!0);let i=r.doors>.3&&r.tau>0&&r.tau<26;if(i&&!t.open&&(t.rolled=!1,ee(n,t)),t.open=i,i&&K.terminates===t.t){for(let n of t.slots)if(n.fig&&!n.held&&Kv()<e*.6){let e=P(t,n,!1);y(e.x,0,e.z)||d(n)}}if(r.tau>20.5&&r.tau<28)for(let e of[...n.people]){if(e.then!==`board`||e.ride!==t)continue;if(e.ask){I(n,e);continue}let i=e.q>=e.path.length-3;i&&r.tau>22.4?F(n,e):i||I(n,e)}}ln.length=0;for(let e of n.people)!(e.walk?.group.visible||e.stand?.visible)||Math.hypot(e.x-_.x,e.z-_.z)>10||ln.push({x:e.x,z:e.z,r:.22,y0:e.y,y1:e.y+1.75});for(let e of l){let t=Vr[e.t];if(!e.cars.visible||t.speed>.1)continue;let n=Math.cos(e.cars.rotation.y),r=Math.sin(e.cars.rotation.y);for(let t of e.slots){if(!t.fig||t.seated)continue;let i=e.cars.position.x+t.x*n+t.z*r,a=e.cars.position.z-t.x*r+t.z*n;Math.hypot(i-_.x,a-_.z)<10&&ln.push({x:i,z:a,r:.22,y0:0,y1:1.75})}}n.next-=e,n.next<=0&&(n.next=1.6+Kv()*2.4,n.people.length<46&&k(n)),ne=0;for(let t of[...n.people])if(!(t.delay>0&&(t.delay-=e,t.delay>0))){if(t.ask){if(ne++>0)continue;let e=t.from;if(t.from=null,!M(n,t)){e?(e.held=!1,C(n,t)):t.spot&&t.then===`wait`&&!t.walk?C(n,t):t.then===`board`?I(n,t):C(n,t);continue}e&&(e.fig&&t.walk&&T1(e.fig,t.walk.group),d(e),e.held=!1)}else if(!t.wait&&(t.life+=e,t.walk)){if(!te(n,t,e))t.life>240&&!y(t.x,t.y,t.z)&&C(n,t);else if(t.then===`wait`&&t.spot)O(n,t);else if(t.then===`board`&&t.ride){let e=Vr[t.ride.t];e.doors>.05&&e.tau<26?F(n,t):I(n,t)}else t.then===`out`&&y(t.x,t.y,t.z)&&Math.hypot(t.x-_.x,t.z-_.z)<30&&t.life<300?t.walk.still():C(n,t)}}},stats(){let e=o.get(K.id);return{station:K.id,nodes:e.grid.x.length,spots:e.grid.spots.length,ways:e.grid.ways.length,waiting:e.people.filter(e=>e.wait).length,walking:e.people.filter(e=>!e.wait&&!e.ask&&e.delay<=0).length,boarding:e.people.filter(e=>e.then===`board`).length,leaving:e.people.filter(e=>e.then===`out`).length,trains:l.map(e=>({t:e.t,aboard:e.slots.filter(e=>e.fig).length,queued:e.queue.length})),grids:[...o.values()].map(e=>({id:e.id,nodes:e.grid.x.length,spots:e.grid.spots.length,ways:e.grid.ways.length}))}},places:o,rides:l,checkWays(){let e=[];for(let t of o.values())t.grid.ways.forEach((n,r)=>{for(let i=0;i+1<n.length;i++){let a={x:n[i][0],y:n[i][1],z:n[i][2]},o={x:n[i+1][0],y:n[i+1][1],z:n[i+1][2]};i>1&&!t.grid.clear(a,o,.2)&&e.push(`${t.id} way ${r} seg ${i}`)}});return e}}}var ry=wr,iy=(e,t)=>ry+Wl(e,t);function ay(e,t,n=.8){let r=0,i=0;for(let a=0;a+3<t.length;a+=2){let o=t[a],s=t[a+1],c=t[a+2],l=t[a+3],u=Math.hypot(c-o,l-s);if(u<.001)continue;let d=(c-o)/u,f=(l-s)/u,p=-f,m=d;for(let t=r;t<u;t+=n){let n=i++%2?.09:-.09,r=Math.sin(i*2.3)*.04,a=o+d*t+p*(n+r),c=s+f*t+m*(n+r);e.disc(a,c,.045,ry+.028,8);for(let[t,n]of[[-.55,.08],[-.18,.092],[.18,.092],[.55,.08]]){let r=Math.cos(t),i=Math.sin(t);e.disc(a+(d*r+p*i)*n,c+(f*r+m*i)*n,.019,ry+.029,6)}}r=(r-u)%n,r<0&&(r+=n)}}function oy(e,t){let n=new ue({color:723723}),r=new I(.012,.009,.016),i=Array.from({length:t},(t,i)=>{let a=new R(r,n);return e.add(a),{m:a,a:i*2.1,r:.14+i*.05,h:.12+i*.05,w:3.5+i*1.3}});return(e,t,n,r)=>{for(let a of i)a.m.position.set(t+Math.cos(e*a.w+a.a)*a.r,n+a.h+Math.sin(e*a.w*1.7+a.a)*.05,r+Math.sin(e*a.w+a.a)*a.r)}}function sy(e,t,n){let r=new A;r.name=`story`,e.add(r);let i=n.stand,a=n.home,o=null;if(i){let e=-i.tz,t=i.tx;o={x:i.x+e*4.6-i.tx*14,z:i.z+t*4.6-i.tz*14}}let s=null,c=0;if(a){let e=a.path.length;c=Math.max(30,Math.min(e*.35,220,e-70));let t=a.path.at(c);s={x:t.x-t.dz*1.1,z:t.z+t.dx*1.1},o_.fence={x:a.end.x,z:a.end.z,r:14}}let l=new bu(t,!0);l.holes=[],l.drape=!0,l.paint(3811870);let u=null,d=null;if(o){ay(l,[o.x-i.tx*45,o.z-i.tz*45,o.x-i.tx*1.2,o.z-i.tz*1.2]);let e=new bu(t,!0);e.holes=[],e.drape=!0,e.paint(1315860);let n=[];for(let e=0;e<=Math.PI*4.2;e+=.25){let t=.1+e*.018;n.push(o.x+Math.cos(e)*t,o.z+Math.sin(e)*t)}for(let e=0;e<=Math.PI*2;e+=.35)n.push(o.x+.52+Math.cos(e)*.1,o.z+.08+Math.sin(e)*.07);e.ribbon(n,.03,ry+.032),e.paint(9276813).box(o.x+.1,ry+.04,o.z,.05,.02,.025),d=e.mesh(),r.add(d),u=rv(t,!1);let a=o.x+1.3,s=o.z-.6;u.group.position.set(a,iy(a,s)+.27,s),u.group.rotation.set(0,.8,Math.PI/2,`YXZ`),u.legs.forEach((e,t)=>{e.rotation.x=t%2?.35:-.25}),u.head.rotation.x=.2,r.add(u.group)}if(s&&a){let e=[];for(let t=4;t<c-1.5;t+=3){let n=a.path.at(t);e.push(n.x+n.dz*.6,n.z-n.dx*.6)}e.push(s.x,s.z),l.paint(3811870),ay(l,e),l.paint(7029798),l.drape=!1;let t=iy(s.x,s.z);l.blob(s.x,t+.028,s.z,.1,.042,3),l.blob(s.x+.012,t+.07,s.z,.072,.04,5),l.blob(s.x,t+.105,s.z+.006,.04,.034,7)}r.add(l.mesh());let f=o?oy(r,4):null,p=s?oy(r,3):null,m=0,h=null,g=()=>{if(!Zg)O_.goal=null;else if(o_.stage===`leash`&&o)O_.goal={x:o.x,z:o.z};else if(o_.stage===`bus`&&i)O_.goal={x:i.x,z:i.z};else if(o_.stage===`poop`&&a){let e=a.path.at(0);O_.goal={x:e.x,z:e.z}}else O_.goal=o_.stage===`home`&&a?{x:a.end.x,z:a.end.z}:null};return o_.onStage(()=>{g(),n.lychee.away=Zg&&!o_.reached(`reunion`)}),n.lychee.away=Zg&&!o_.reached(`reunion`),g(),a_(),document.body.classList.toggle(`story`,Zg),window.addEventListener(`keydown`,e=>{e.code===`KeyE`&&!e.repeat&&h&&Zg&&(h===`leash`&&o_.stage===`leash`?(o_.go(`bus`),o_.say([`Smycz Lychee… i martwy dzik. Pobiegła dalej, w stronę autobusów do Łomianek.`,`Lychee's leash… and a dead boar. She ran on, towards the buses to Łomianki.`],5),d&&(d.visible=!1)):h===`poop`&&o_.stage===`poop`&&(o_.go(`home`),o_.say([`Fuj! To kupa Lychee. Jest blisko domu!`,`Ew! It's Lychee's poop. She's close to home!`],5)),h=null,$.pickNear=!1)}),{group:r,leashAt:o,poopAt:s,home:a,stats(){return{stage:o_.stage,near:h,leashAt:o,poopAt:s,fence:o_.fence,away:n.lychee.away}},update(e){if(m+=e,o_.tick(),!Zg)return;o_.stage===`intro`&&Zl.running&&K.id!==`swietokrzyska`&&o_.go(`metro`),o_.stage===`metro`&&K.id===`mlociny`&&o_.go(`leash`);let t=K.id===`mlociny`&&$.feet>ry-1.5&&!$.seated,n=null;if(t&&o_.stage===`leash`&&o&&Math.hypot($.x-o.x,$.z-o.z)<2.4&&(n=`leash`),t&&o_.stage===`poop`&&s&&Math.hypot($.x-s.x,$.z-s.z)<2.2&&(n=`poop`),t&&o_.stage===`bus`&&a){let e=a.path.at(0);(Math.hypot($.x-e.x,$.z-e.z)<30||s&&Math.hypot($.x-s.x,$.z-s.z)<40)&&o_.go(`poop`)}t&&o_.stage===`home`&&a&&Math.hypot($.x-a.end.x,$.z-a.end.z)<12&&o_.go(`reunion`),n!==h&&(h=n,$.pickNear=!!n,n===`leash`?o_.say([`E – podnieś smycz`,`E – pick up the leash`],60):n===`poop`?o_.say([`E – przyjrzyj się`,`E – take a closer look`],60):o_.say([``,``],0)),f&&o&&K.id===`mlociny`&&f(m,o.x+1.3,iy(o.x,o.z)+.3,o.z-.6),p&&s&&K.id===`mlociny`&&p(m,s.x,iy(s.x,s.z)+.02,s.z)}}}function cy(e,t,n){let r=[0];for(let t=1;t<e.length;t++)r.push(r[t-1]+Math.hypot(e[t].x-e[t-1].x,e[t].z-e[t-1].z));let i=r[r.length-1];return{total:i,at(a){let o=Math.min(i,Math.max(0,(a-n)*t)),s=1;for(;s<e.length-1&&r[s]<o;)s++;let c=r[s]-r[s-1]||1,l=Math.min(1,(o-r[s-1])/c),u=e[s-1],d=e[s];return{x:u.x+(d.x-u.x)*l,z:u.z+(d.z-u.z)*l,yaw:Math.atan2(d.x-u.x,d.z-u.z),v:o<i&&a>n?t:0,done:o>=i}}}}function ly(e,t,n,r,i){let a=!1,o=!1,s=-1,c=0,l=null,u=null,d=0,f=0,p=!1,m=null,h=null,g=null,_=0,v=new Set,y=(e,t,n,r)=>{v.has(e)||(v.add(e),o_.say([t,n],r))};function b(){let n=0,r=1e9;for(let e=0;e<100;e+=.05){let t=Math.abs(Rr(e,-1).tau-15.2);t<r&&(r=t,n=e)}Zl.railSeconds=n;let i=Rr(n,-1).front,a=0,o=1e9;for(let e of Fg)for(let t of e.doors){let e=i-t;Math.abs(e-($.z-6))<o&&(o=Math.abs(e-($.z-6)),a=e)}_=a;let l=Xn-1.4;h=cy([{x:4.3,z:$.z+20.6},{x:4.6,z:a+3.2},{x:l+.1,z:a+.3},{x:Xn+.15,z:a-1.3}],7.2,.2),g=cy([{x:4,z:$.z+24.6},{x:4.4,z:a+3.8},{x:l+.1,z:a+.5},{x:Xn-.8,z:a-.1}],7.7,.55),u=rv(t,!1),u.group.name=`boar`,e.add(u.group),$.held=!0,s=0,c=performance.now()}function x(){u&&(u.group.parent?.remove(u.group),u.group.traverse(e=>{e instanceof R&&e.geometry.dispose()})),u=null,r.puppet=null,r.useMaterial(t),$.held=!1,$.look=null,s=-2,o_.go(`metro`)}return{get active(){return s>=0},stats(){return{t:+s.toFixed(2),door:+_.toFixed(2),inside:!!m,tau:+Vr.north.tau.toFixed(2),doors:+Vr.north.doors.toFixed(2),boar:u?[+u.group.position.x.toFixed(2),+u.group.position.z.toFixed(2)]:null}},skip(){s>=0?x():o_.stage===`intro`&&o_.go(`metro`)},update(e){if(s===-2)return;if(s<0){o_.on&&o_.stage===`intro`&&Zl.running&&(K.id===`swietokrzyska`?b():(s=-2,o_.go(`metro`)));return}if(s+=e,!u||!h||!g)return;let t=h.at(s),S=g.at(s);!m&&t.done&&S.done&&(m={boar:t.z,dog:S.z,z0:Vr.north.front});let C=m?Vr.north.front-m.z0:0,w=t.z+C,T=S.z+C;u.group.position.set(t.x,0,w),u.group.rotation.set(0,t.yaw,0),d+=t.v*e/.55*Math.PI;let E=t.v>.5?.7:0;u.legs.forEach((e,t)=>{e.rotation.x=Math.sin(d+[0,.3,Math.PI,Math.PI+.3][t])*E}),u.head.rotation.x=-.05,u.tail.rotation.z=Math.sin(s*14)*.4,!a&&t.x>6&&(a=!0,u.group.traverse(e=>{e instanceof R&&(e.material=n)})),!o&&S.x>6&&(o=!0,r.useMaterial(n)),r.puppet={x:S.x,y:0,z:T,yaw:S.done?-Math.PI/2:S.yaw,v:S.v},f-=e,(S.v>0||Vr.north.doors>.05)&&f<=0&&(r.bark(),f=.38+Math.random()*.3);let D=i();!p&&s>.3&&(p=!0,D?.squeal(.8)),t.done&&!v.has(`in`)&&D?.squeal(.5),s>.5&&y(`see`,`Lychee! Stój! Zostaw go!`,`Lychee! Stop! Leave it!`,3),t.done&&S.done&&y(`in`,`Nie, nie, nie… Lychee!`,`No, no, no… Lychee!`,3),Vr.north.tau>26&&y(`gone`,`Pociąg do Młocin… Muszę jechać za nią!`,`The train to Młociny… I have to go after her!`,4);let O=$.x,k=$.feet+1.563,A=$.z,j=(t.x+S.x)/2,M=.35,N=(w+T)/2;m&&(j=Xn-1.4,M=.7,N=_+C);let P={yaw:Math.atan2(-(j-O),-(N-A)),pitch:Math.max(-.5,Math.atan2(M-k,Math.hypot(j-O,N-A)))};l||={...P};let ee=Math.min(1,e*3.2);l.yaw+=Math.atan2(Math.sin(P.yaw-l.yaw),Math.cos(P.yaw-l.yaw))*ee,l.pitch+=(P.pitch-l.pitch)*ee,$.look={yaw:l.yaw,pitch:l.pitch},(Vr.north.tau>31.5||performance.now()-c>3e4)&&x()}}}var uy=(e,t)=>wr+Wl(e,t),dy=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},fy={H:1.78,wide:1.02,coat:3099243,legs:2829363,skin:0xe2bca4,hair:4862756,shoes:1776411,long:!1,hood:!1,bag:-1},py=[[1.5,.18,.12],[1.45,1.05,.1],[.15,1.2,.3],[.2,.45,1.6],[1.3,.2,1.2],[1.5,1.4,1.25]],my=class{audio;sparks;trails;smoke;rockets=[];ca=new be;cb=new be;constructor(e,t){this.audio=t,this.sparks=new Q1(e,1800,{drag:1.1,lift:-3.2}),this.trails=new Q1(e,500,{drag:.3,lift:-.4}),this.smoke=new Q1(e,400,{drag:.6,lift:.15,wind:[.5,.2]})}launch(e,t,n){let r=uy(e,t);this.rockets.push({x:e,y:r,z:t,vy:24+Math.random()*6,burst:r+n,c:py[Math.floor(Math.random()*py.length)]}),this.audio()?.rocket(.5)}update(e,t){for(let t=this.rockets.length-1;t>=0;t--){let n=this.rockets[t];if(n.y+=n.vy*e,n.vy=Math.max(6,n.vy-7*e),this.ca.setRGB(1.5,1.1,.55),this.cb.setRGB(.55,.5,.48),this.trails.emit(n.x,n.y,n.z,(Math.random()-.5)*.6,-1,(Math.random()-.5)*.6,.55,.5,.8,this.ca,this.cb,.9),n.y>=n.burst){let[e,r,i]=n.c,a=80+Math.floor(Math.random()*30);for(let t=0;t<a;t++){let t=Math.random()*2-1,a=Math.random()*Math.PI*2,o=Math.sqrt(1-t*t),s=11+Math.random()*3.5;this.ca.setRGB(e,r,i),this.cb.setRGB(e*.55,r*.5,i*.5),this.sparks.emit(n.x,n.y,n.z,Math.cos(a)*o*s,t*s,Math.sin(a)*o*s,1.5,-.45,1.6+Math.random()*.8,this.ca,this.cb,1)}for(let e=0;e<12;e++){let e=.72+Math.random()*.12;this.ca.setRGB(e,e,e*1.02),this.cb.setRGB(e*.9,e*.9,e*.92),this.smoke.emit(n.x+(Math.random()-.5)*4,n.y+(Math.random()-.5)*4,n.z+(Math.random()-.5)*4,(Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2,3.5,1.4,4+Math.random()*2,this.ca,this.cb,.45)}this.audio()?.pop(.5),this.rockets.splice(t,1)}}this.sparks.update(e,t),this.trails.update(e,t),this.smoke.update(e,t)}get live(){return this.sparks.live}},hy=[[`Reżyseria`,`Directed by`,`Zdzisław Pierożek`,`Zdzisław Little Dumpling`],[`Scenariusz`,`Story`,`Halina Kiełbasa`,`Halina Sausage`],[`Projekt dźwięku`,`Sound design`,`Jan Klarnet`,`John Clarinet`],[`Muzyka`,`Music`,`Bożydar Smutny`,`Bożydar Sad`],[`Główny programista`,`Lead programmer`,`Janusz Klawiatura`,`Janusz Keyboard`],[`Fizyka upadków`,`Falling-over physics`,`Ryszard Upadek`,`Richard Fall`],[`Animacja psa`,`Dog animation`,`Mieczysław Ogonek`,`Mieczysław Little Tail`],[`Konsultant ds. dzików`,`Wild boar consultant`,`Jerzy Chrumek`,`George Oinker`],[`Pilot samolotu`,`Airline pilot`,`Lucjan Korkociąg`,`Lucjan Tailspin`],[`Kierowca autobusu 750`,`Bus 750 driver`,`Wiesław Hamulec`,`Wiesław Brake`],[`Oświetlenie`,`Lighting`,`Lucyna Żarówka`,`Lucyna Light Bulb`],[`Kostiumy`,`Costumes`,`Teresa Guzik`,`Teresa Button`],[`Demon z metra`,`The subway demon`,`Kazimierz Ciemność (jako on sam)`,`Kazimierz Darkness (as himself)`],[`Nożownik nr 1`,`Knife man no. 1`,`Leszek Ostrzałka`,`Leszek Sharpener`],[`Fajerwerki`,`Fireworks`,`Bogdan Petarda`,`Bogdan Firecracker`],[`Sprzątanie po Lychee`,`Cleaning up after Lychee`,`Stefan Szufelka`,`Stefan Dustpan`],[`Catering`,`Catering`,`Krystyna Bigos`,`Krystyna Hunter's Stew`],[`Księgowość`,`Accounting`,`Waldemar Paragon`,`Waldemar Receipt`],[`Ubezpieczenia`,`Insurance`,`Grażyna Polisa`,`Grażyna Policy`],[`Tłumaczenia`,`Translation`,`Piotr Słownik`,`Piotr Dictionary`],[`Testy`,`Testing`,`Zenon Błąd`,`Zenon Error`],[`Kawa`,`Coffee`,`Marianna Fusy`,`Marianna Coffee Grounds`]];function gy(){let e=document.createElement(`div`);e.id=`credits`;let t=document.createElement(`div`);t.className=`roll`;let n=(e,n,r)=>{let i=document.createElement(`div`);i.className=e,i.innerHTML=`<span lang="pl"></span><span lang="en"></span>`,i.children[0].textContent=n,i.children[1].textContent=r,t.appendChild(i)};n(`title`,`Lychee Come Home`,`Lychee Come Home`),n(`sub`,`Gra o psie, który wrócił do domu`,`A game about a dog who came home`);for(let[e,r,i,a]of hy){n(`role`,e,r);let o=document.createElement(`div`);o.className=`name`,o.innerHTML=`<span></span><small lang="en"></small>`,o.children[0].textContent=i,o.children[1].textContent=`(`+a+`)`,t.appendChild(o)}n(`role`,`Specjalne podziękowania`,`Special thanks`),n(`name`,`Lychee (jako ona sama)`,`Lychee (as herself)`),n(`role`,`Dane mapy`,`Map data`),n(`name`,`© współtwórcy OpenStreetMap (ODbL)`,`© OpenStreetMap contributors (ODbL)`),n(`end`,`Koniec`,`The End`),n(`small`,`Żadne zwierzę nie ucierpiało podczas tworzenia tej gry… no, może jeden dzik.`,`No animals were harmed in the making of this game… well, maybe one boar.`),e.appendChild(t);let r=document.createElement(`div`);return r.className=`skip`,r.innerHTML=`<span lang="pl">Spacja – pomiń</span><span lang="en">Space – skip</span>`,e.appendChild(r),document.body.appendChild(e),e}function _y(e,t,n,r,i,a){let o=-1,s=`off`,c=null,l=new my(e,i),u=null,d=null,f=null,p={x:0,z:0},m={x:0,z:0,feet:0,yaw:0},h=0,g=0,_=0,v=0,y=0,b=0,x=new L,S=new L,C=new L,w=new L,T=new Set,E=(e,t,n,r)=>{T.has(e)||(T.add(e),o_.say([t,n],r))};function D(){if(!a)o_.go(`done`);else{if($.held=!0,$.cutscene=!0,m={x:$.x,z:$.z,feet:$.feet,yaw:$.yaw},p={x:a.gate.x,z:a.gate.z},Math.hypot(p.x-m.x,p.z-m.z)<5){let e=Math.hypot(p.x-m.x,p.z-m.z)||1;p={x:m.x+(p.x-m.x)/e*8,z:m.z+(p.z-m.z)/e*8}}n.getWorldPosition(x),S.set(p.x,uy(p.x,p.z)+.3,p.z),o=0,s=`run`,u=document.createElement(`div`),u.id=`fade`,document.body.appendChild(u),document.body.classList.add(`scene`)}}function O(){s=`credits`,v=0,d=gy(),requestAnimationFrame(()=>d?.classList.add(`show`)),f=i()?.song()??null}function k(){s=`back`,o=0,f?.(),f=null,d?.remove(),d=null,c&&=(c.group.parent?.remove(c.group),null),r.puppet=null,$.cutscene=!1,$.held=!1,o_.go(`done`)}return window.addEventListener(`keydown`,e=>{s===`credits`&&(e.code===`Space`||e.code===`Enter`||e.code===`Escape`)&&(e.preventDefault(),k())}),o_.onStage(e=>{e===`reunion`&&s===`off`&&D()}),{get active(){return s!==`off`},stats(){return{phase:s,t:+o.toFixed(2),sparks:l.live,spin:+h.toFixed(2),dog:r.puppet?[+r.puppet.x.toFixed(2),+r.puppet.y.toFixed(2),+r.puppet.z.toFixed(2)]:null}},skip(){s===`credits`?k():s!==`off`&&s!==`back`&&(u&&(u.style.opacity=`1`),O())},update(i){if(s===`off`)return;o+=i,l.update(i,n);let a=m.feet,d=m.x,f=m.z;if(s===`run`){let l=d-p.x,u=f-p.z,m=Math.hypot(l,u)||1,g=Math.min(m-.7,o*6.2),_=p.x+l/m*g,v=p.z+u/m*g;if(r.puppet={x:_,y:uy(_,v),z:v,yaw:Math.atan2(l,u),v:g<m-.7?6.2:0},b-=i,b<=0&&(r.bark(),b=.35+Math.random()*.25),E(`see`,`Lychee! LYCHEE!`,`Lychee! LYCHEE!`,2.5),n.position.set(d,a+1.563,f),S.lerp(w.set(_,uy(_,v)+.35,v),Math.min(1,i*5)),n.lookAt(S),g>=m-.7&&o>1.2){s=`lift`,o=0,c=new V1(fy,t,1),c.group.name=`player`;let n=c.group.userData.head;n&&(f1.delete(n),n.rotation.x=.35,n.morphTargetInfluences&&(n.morphTargetInfluences[0]=.4)),h=Math.atan2(_-d,v-f),c.group.position.set(d,a,f),c.group.rotation.y=h,e.add(c.group),y=h+2.3,C.set(d+Math.sin(y)*3.1,a+1.7,f+Math.cos(y)*3.1),S.set(d,a+1.2,f)}return}if(s===`credits`){v+=i,v>66&&k();return}if(s===`back`){u&&(u.style.opacity=String(1-dy(o/1.2))),o>1.3&&(u?.remove(),u=null,document.body.classList.remove(`scene`),s=`off`);return}if(!c)return;let x=Math.sin(h),T=Math.cos(h),D=e=>{let t=.6;r.puppet={x:d+x*t,y:a+.2+e*1,z:f+T*t,yaw:h+Math.PI,v:e>.9?.7:0}};if(s===`lift`){let e=dy(o/1.1);for(let t of c.arms)t.rotation.x=-.5-.95*e;D(e),o>.2&&o<.3&&E(`up`,`Chodź tu, mała!`,`Come here, girl!`,2.2),o>1.1&&(s=`spin`,o=0,_=.4)}else if(s===`spin`||s===`fade`){let e=s===`spin`?o:o+9.4;g=2.7*dy(e/1.2)*(1-dy((e-8.2)/1.6)),h+=g*i,c.group.rotation.y=h;for(let e of c.arms)e.rotation.x=-1.45;if(c.legs.forEach((e,t)=>{e.rotation.x=Math.sin(h*2.4+t*Math.PI)*.25*Math.min(1,g)}),D(1),e>.6&&E(`spin`,`Już nigdy więcej nie uciekaj!`,`Don't you ever run off again!`,3.2),_-=i,_<=0&&e<11){_=.3+Math.random()*.4;let e=Math.random()*Math.PI*2,t=50+Math.random()*30;l.launch(d+Math.sin(e)*t,f+Math.cos(e)*t,t*(.2+Math.random()*.2))}s===`spin`&&o>9.4&&(s=`fade`,o=0),s===`fade`&&u&&(u.style.opacity=String(dy(o/1.6))),s===`fade`&&o>1.8&&O()}let A=y-(s===`lift`?0:(s===`spin`?o:o+9.4)*.22);w.set(d+Math.sin(A)*4.4,a+1.55,f+Math.cos(A)*4.4);let j=s===`lift`?dy(o/1.1):1;n.position.lerpVectors(C,w,j),S.lerp(new L(d,a+1.4,f),Math.min(1,i*4)),n.lookAt(S)}}}var vy=new URLSearchParams(location.search).get(`perf`)===`1`,yy=nm();async function by(){let t=document.querySelector(`canvas`),n=new h,r=new o(61,innerWidth/innerHeight,.045,420);r.coordinateSystem=ae,r._reversedDepth=!0;let i;try{i=new e({canvas:t,powerPreference:`high-performance`,reversedDepthBuffer:!0,trackTimestamp:!0}),await i.init()}catch(e){throw new tm(`webgpu`,``,e)}if(!i.backend.isWebGPUBackend)throw new tm(`webgpu`);i.outputColorSpace=re;let a=!1;i.onDeviceLost=()=>{a=!0,yy.fail(new tm(`lost`))},Em(i);let s=i.backend.device?.limits?.maxTextureDimension2D??4096;Sp($l?Math.min(4096,s):s);let c=Ah(i);yy.progress(2);let l=0;function u(e){return l++,yy.progress(2+2*l),e}let d=e=>Dm(e).then(u),f=[`swietokrzyska`,`wilanowska`,`mlociny`],p=Ar(),[m]=await Promise.all([Promise.all(f.map(e=>Hh(Tr[e].light).then(u))),Mn(d)]),g=e=>m[f.indexOf(e)];yy.progress(39),await Ds();let _=[];for(let e of f)_.push(await yp(e)),await Ds();yy.progress(45);let v=[];for(let e of _)v.push(await Ap(e.raw)),await Ds();yy.progress(48),await c;let y=Ln();await Fh(v,y instanceof he?[{texture:y,hint:`singleChannel`,colorSpace:`linear`,apply:In}]:[]),await Ds();let b=_.map(e=>fa(e.escalators)),x=v.map((e,t)=>{eg(e,m[t]),eg(b[t].group,m[t]);let r=new A;return r.name=f[t],r.add(e,b[t].group),n.add(r),r});yy.progress(58),await Ds();let S=[];for(let e of v)S.push(await Jp(e));let C=f.indexOf(p);qh(g(p)),kr(p),pn(p);let w=new Ot(i),{sun:T,reflect:D}=await au(n,i,null,(e,t)=>S[C](e,t),w,e=>yy.progress(62+4*e),x,C,!1,e=>qh(m[e]));qh(g(p)),yy.progress(72),await Ds(),yy.progress(86),await Ds();let O=await Wg(n,g(p)),k=ny(f,x,O,g(p));await Ds(),await jh();let j=l0(n,T,.18);yy.progress(88),await Ds();let M=rg(i,r,{scene:n,sun:T}),N=Vh(i,vy);yy.bindPerf(()=>N.toggle()),yy.syncPerf(vy);let P=Y_(t,r,yy),ee=f.indexOf(`mlociny`),F=await Uv(x[ee],e=>eg(e,m[ee]),yy),I=m.map(e=>{let t=new A,n=new R(new Te,new E({color:0xffffff,roughness:.92,vertexColors:!0}));return t.add(n),eg(t,e),n.material}),te=c1(n,I[C],J_);te.audio=b_.audio,te.ground=(e,t)=>Kl(e,t)+.02,F&&(F.herds.dog=te,F.herds.audio=b_.audio);let ne=I[C],L=G1(),ie=Y1(),se=F?c0(x[ee],F.paint,{square:Fd(),near:Rd,colours:F.colours}):null;window.crash=se,ie.audio=b_.audio;let ce=F?sy(x[ee],F.cloth,{stand:F.standOf(`750`),home:F.home,lychee:te}):null;window.clues=ce;let le=f.indexOf(`swietokrzyska`),ue=(()=>{let e=new A,t=new R(new Te,new E({color:0xffffff,roughness:.92,vertexColors:!0}));return e.add(t),eg(e,O.probes,O.north.z),t.material})(),de=ly(x[le],I[le],ue,te,()=>b_.audio),fe=F?_y(x[ee],F.cloth,r,te,()=>b_.audio,F.home):null;fe||o_.onStage(e=>{e===`reunion`&&o_.go(`done`)}),window.intro=de,window.finale=fe,window.lychee=te,window.knives=L,window.demon=ie;function pe(){let e=window.visualViewport?.width??innerWidth,t=window.visualViewport?.height??innerHeight;r.aspect=e/t,r.fov=r.aspect<1?oe.clamp(68+(1-r.aspect)*28,67,84):oe.clamp(68-(r.aspect-1)*9,52,67),r.updateProjectionMatrix(),M.resize(e,t)}let me=innerWidth,ge=innerHeight,_e=devicePixelRatio;if(pe(),Or((e,t)=>{C=f.indexOf(e.id),yy.station(e.name),x.forEach((e,t)=>e.visible=t===C),pn(e.id),qh(g(e.id)),D(C);let n=e.trackX-t.trackX;Hr.track&&M.shift(0,Hr.track===`south`?-n:n)}),P(0,0),yy.progress(90),x.forEach(e=>e.visible=!0),await M.prepare(e=>yy.progress(91+2*e)),x.forEach((e,t)=>e.visible=t===C),Ih(i,[n],m),i.onDeviceLost=()=>{},a)return;(me!==innerWidth||ge!==innerHeight||_e!==devicePixelRatio)&&pe(),window.addEventListener(`resize`,pe),window.visualViewport?.addEventListener(`resize`,pe);let ve=performance.now(),ye=0,be=0;function xe(e){let t=Math.max(0,Math.min((e-ve)*.001,.072));if(ve=e,document.hidden)return;let n=t;t*=b_.scale,ye+=t,$.carried.set(0,0),Zl.advance(t),Xp.value=ye,be+=t*(Zl.running?Zl.rate:1),O(),b[C].update(ye);let i=_[C].boards;i&&Ia(i),j(be),F?.update(t,r);let a=$.flying||$.cutscene?0:P(t,ye),o=f[C]===`mlociny`&&$.feet>4.7&&F?F.cloth:I[C];o!==ne&&(ne=o,te.useMaterial(o)),te.update(t),se?.update(t,r,f[C]===`mlociny`),de.update(t),ce?.update(t),fe?.update(t),b_.update(n,r),k.update(t,r),S1(t,r),L.update(t),ie.update(t,r),M.shift(qr.south+qr.north),N.begin(e),M.draw(ye,a),N.end(e)}function Se(e){try{xe(e)}catch(e){console.error(e)}requestAnimationFrame(Se)}Se(ve),yy.progress(100),yy.ready()}by().catch(e=>{jh(),console.error(e),yy.fail(e)});