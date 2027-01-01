var jp=Object.defineProperty;var De=(s,t,e)=>()=>{if(e)throw e[0];try{return s&&(t=s(s=0)),t}catch(i){throw e=[i],i}};var ba=(s,t)=>{for(var e in t)jp(s,e,{get:t[e],enumerable:!0})};function Mm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function bm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Os(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ef(){let s=Os("canvas");return s.style.display="block",s}function Rr(...s){let t="THREE."+s.shift();Bs?Bs("log",t,...s):console.log(t,...s)}function nf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ht(...s){s=nf(s);let t="THREE."+s.shift();if(Bs)Bs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function zt(...s){s=nf(s);let t="THREE."+s.shift();if(Bs)Bs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Xi(...s){let t=s.join(" ");t in Vu||(Vu[t]=!0,Ht(...s))}function sf(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Hn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ni[s&255]+ni[s>>8&255]+ni[s>>16&255]+ni[s>>24&255]+"-"+ni[t&255]+ni[t>>8&255]+"-"+ni[t>>16&15|64]+ni[t>>24&255]+"-"+ni[e&63|128]+ni[e>>8&255]+"-"+ni[e>>16&255]+ni[e>>24&255]+ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]).toLowerCase()}function Kt(s,t,e){return Math.max(t,Math.min(e,s))}function wm(s,t){return(s%t+t)%t}function wc(s,t,e){return(1-e)*s+e*t}function Nl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Ul(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function af(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function of(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}function Em(){let s={enabled:!0,workingColorSpace:Qn,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(n.r=gn(n.r),n.g=gn(n.g),n.b=gn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(n.r=Ns(n.r),n.g=Ns(n.g),n.b=Ns(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===bi?Ar:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Qn]:{primaries:t,whitePoint:i,transfer:Ar,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:i,transfer:de,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),s}function gn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ns(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Ac(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?wo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}function Lc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function kc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Jn.fromArray(s,r);let o=n.x*Math.abs(Jn.x)+n.y*Math.abs(Jn.y)+n.z*Math.abs(Jn.z),l=t.dot(Jn),c=e.dot(Jn),h=i.dot(Jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function td(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Hn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}function Vm(s,t,e,i,n,r,a,o){let l;if(t.side===fi?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===tn,o),l===null)return null;to.copy(o),to.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(to);return c<e.near||c>e.far?null:{distance:c,point:to.clone(),object:s}}function eo(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,Ya),s.getVertexAttribute("position",l,$a),s.getVertexAttribute("position",c,Za);let h=Vm(s,t,e,i,Ya,$a,Za,ad);if(h){let u=new N;Ir.getBarycoord(ad,Ya,$a,Za,u),n&&(s.getVertexAttribute("uv",o,Ja),s.getVertexAttribute("uv",l,Ka),s.getVertexAttribute("uv",c,ja),h.uv=new it().addScaledVector(Ja,u.x).addScaledVector(Ka,u.y).addScaledVector(ja,u.z)),r&&(s.getVertexAttribute("uv1",o,Ja),s.getVertexAttribute("uv1",l,Ka),s.getVertexAttribute("uv1",c,ja),h.uv1=new it().addScaledVector(Ja,u.x).addScaledVector(Ka,u.y).addScaledVector(ja,u.z)),a&&(s.getVertexAttribute("normal",o,nd),s.getVertexAttribute("normal",l,sd),s.getVertexAttribute("normal",c,rd),h.normal=new N().addScaledVector(nd,u.x).addScaledVector(sd,u.y).addScaledVector(rd,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new N,materialIndex:0};Ir.getNormal(Ya,$a,Za,f.normal),h.face=f,h.barycoord=u}return h}function Ch(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,n(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}function dd(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function Xm(s,t){let e=1-s;return e*e*t}function qm(s,t){return 2*(1-s)*s*t}function Ym(s,t){return s*s*t}function wr(s,t,e,i){return Xm(s,t)+qm(s,e)+Ym(s,i)}function $m(s,t){let e=1-s;return e*e*e*t}function Zm(s,t){let e=1-s;return 3*e*e*s*t}function Jm(s,t){return 3*(1-s)*s*s*t}function Km(s,t){return s*s*s*t}function Er(s,t,e,i,n){return $m(s,t)+Zm(s,e)+Jm(s,i)+Km(s,n)}function jm(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=cf(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=ng(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let f=e;f<n;f+=e){let d=s[f],p=s[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Hr(r,a,e,o,l,c,0),a}function cf(s,t,e,i,n){let r;if(n===pg(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=fd(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=fd(a/i|0,s[a],s[a+1],r);return r&&Xs(r,r.next)&&(Gr(r),r=r.next),r}function is(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Xs(e,e.next)||Te(e.prev,e,e.next)===0)){if(Gr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Hr(s,t,e,i,n,r,a){if(!s)return;!a&&r&&lg(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?tg(s,i,n,r):Qm(s)){t.push(l.i,s.i,c.i),Gr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=eg(is(s),t),Hr(s,t,e,i,n,r,2)):a===2&&ig(s,t,e,i,n,r):Hr(is(s),t,e,i,n,r,1);break}}}function Qm(s){let t=s.prev,e=s,i=s.next;if(Te(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),u=Math.min(o,l,c),f=Math.max(n,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&br(n,o,r,l,a,c,p.x,p.y)&&Te(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tg(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Te(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),v=Math.max(o,l,c),g=Math.max(h,u,f),m=eh(d,p,t,e,i),_=eh(v,g,t,e,i),S=s.prevZ,y=s.nextZ;for(;S&&S.z>=m&&y&&y.z<=_;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=g&&S!==n&&S!==a&&br(o,h,l,u,c,f,S.x,S.y)&&Te(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==n&&y!==a&&br(o,h,l,u,c,f,y.x,y.y)&&Te(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=g&&S!==n&&S!==a&&br(o,h,l,u,c,f,S.x,S.y)&&Te(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==n&&y!==a&&br(o,h,l,u,c,f,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function eg(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Xs(i,n)&&uf(i,e,e.next,n)&&Vr(i,n)&&Vr(n,i)&&(t.push(i.i,e.i,n.i),Gr(e),Gr(e.next),e=s=n),e=e.next}while(e!==s);return is(e)}function ig(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ug(a,o)){let l=df(a,o);a=is(a,a.next),l=is(l,l.next),Hr(a,t,e,i,n,r,0),Hr(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function ng(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=cf(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(hg(c))}n.sort(sg);for(let r=0;r<n.length;r++)e=rg(n[r],e);return e}function sg(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function rg(s,t){let e=ag(s,t);if(!e)return t;let i=df(e,s);return is(i,i.next),is(e,e.next)}function ag(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Xs(s,e))return e;do{if(Xs(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&hf(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Vr(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&og(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function og(s,t){return Te(s.prev,s,t.prev)<0&&Te(t.next,s,s.next)<0}function lg(s,t,e,i){let n=s;do n.z===0&&(n.z=eh(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,cg(n)}function cg(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function eh(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function hg(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function hf(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function br(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&hf(s,t,e,i,n,r,a,o)}function ug(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!dg(s,t)&&(Vr(s,t)&&Vr(t,s)&&fg(s,t)&&(Te(s.prev,s,t.prev)||Te(s,t.prev,t))||Xs(s,t)&&Te(s.prev,s,s.next)>0&&Te(t.prev,t,t.next)>0)}function Te(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Xs(s,t){return s.x===t.x&&s.y===t.y}function uf(s,t,e,i){let n=ro(Te(s,t,e)),r=ro(Te(s,t,i)),a=ro(Te(e,i,s)),o=ro(Te(e,i,t));return!!(n!==r&&a!==o||n===0&&so(s,e,t)||r===0&&so(s,i,t)||a===0&&so(e,s,i)||o===0&&so(e,t,i))}function so(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ro(s){return s>0?1:s<0?-1:0}function dg(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&uf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Vr(s,t){return Te(s.prev,s,s.next)<0?Te(s,t,s.next)>=0&&Te(s,s.prev,t)>=0:Te(s,t,s.prev)<0||Te(s,s.next,t)<0}function fg(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function df(s,t){let e=ih(s.i,s.x,s.y),i=ih(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function fd(s,t,e,i){let n=ih(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Gr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ih(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pg(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}function pd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function md(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}function gg(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function xg(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){let n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}function ds(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(gd(n))n.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(gd(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function li(s){let t={};for(let e=0;e<s.length;e++){let i=ds(s[e]);for(let n in i)t[n]=i[n]}return t}function gd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function vg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ih(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}function Is(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ao(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function pf(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Mg(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Sg(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=pf(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Mg(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function xd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function vd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}function _d(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function Ed(s,t){return s.distance-t.distance}function ah(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)ah(r[a],t,e,!0)}}function Pg(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}function Lg(s){Math.abs(s)>65504&&Ht("DataUtils.toHalfFloat(): Value out of range."),s=Kt(s,-65504,65504),mn.floatView[0]=s;let t=mn.uint32View[0],e=t>>23&511;return mn.baseTable[e]+((t&8388607)>>mn.shiftTable[e])}function Dg(s){let t=s>>10;return mn.uint32View[0]=mn.mantissaTable[mn.offsetTable[t]+(s&1023)]+mn.exponentTable[t],mn.floatView[0]}function Dh(s,t,e,i){let n=Ng(i);switch(e){case Eh:return s*t;case js:return s*t/n.components*n.byteLength;case Qo:return s*t/n.components*n.byteLength;case kn:return s*t*2/n.components*n.byteLength;case tl:return s*t*2/n.components*n.byteLength;case hs:return s*t*3/n.components*n.byteLength;case ti:return s*t*4/n.components*n.byteLength;case el:return s*t*4/n.components*n.byteLength;case ia:case na:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case nl:case rl:return Math.max(s,16)*Math.max(t,8)/4;case il:case sl:return Math.max(s,8)*Math.max(t,8)/2;case al:case ol:case cl:case hl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ll:case aa:case ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Tl:case Al:case Rl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Cl:case Il:return Math.ceil(s/4)*Math.ceil(t/4)*8;case oa:case Pl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ng(s){switch(s){case oi:case Sh:return{byteLength:1,components:1};case Js:case bh:case ge:return{byteLength:2,components:1};case Ko:case jo:return{byteLength:2,components:4};case Qe:case Ks:case pi:return{byteLength:4,components:1};case cs:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Td,lh,Ad,Kr,Rd,$s,tn,fi,Be,as,Zs,ch,hh,uh,Yo,os,Cd,Id,Pd,Ld,$o,jr,Dd,Nd,dh,Qr,Ud,Fd,Od,Bd,zd,kd,Hd,Vd,Gd,po,mo,go,Us,xo,vo,_o,yo,Zo,Wd,Xd,en,fh,ph,mh,gh,xh,vh,_h,yh,vn,zn,ta,ea,Rn,Ai,Mo,fe,Jo,Mh,ie,qd,Bi,oi,Sh,bh,Js,Ks,Qe,pi,ge,Ko,jo,ls,cs,wh,Eh,hs,ti,Yi,nn,js,Qo,kn,tl,el,ia,na,sa,ra,il,nl,sl,rl,al,ol,ll,cl,hl,aa,ul,dl,fl,pl,ml,gl,xl,vl,_l,yl,Ml,Sl,bl,wl,El,Tl,Al,Rl,Cl,Il,oa,Pl,Tr,So,ho,Jc,Kc,jc,Qc,Yd,Ll,$d,bi,Je,Qn,Ar,de,uo,Zd,Jd,Kd,jd,la,Qd,tf,Th,Ah,Rh,Dl,us,Ri,Fs,Sm,Vu,Bs,rf,$i,ni,bc,bo,it,Zi,N,Ec,Gu,Xt,Tc,Wu,Xu,ae,_s,wo,Tm,zs,Am,Rc,je,ne,Eo,me,Cn,Cr,ks,kt,ys,Di,Rm,Cm,wn,Fa,_i,qu,Yu,xn,Hs,Im,$u,Ms,hn,Oa,xr,Pm,Lm,Zu,Ju,Ku,ju,Dm,Ss,Cc,Ic,Pc,mi,Oi,Nm,Vs,lf,Ni,$n,jt,si,ri,Ui,un,Dc,dn,bs,ws,Qu,Nc,Uc,Fc,Oc,Bc,zc,Ir,He,fn,Fi,Ba,Es,Ts,As,En,Tn,Zn,vr,za,ka,Jn,Um,Oe,Ha,Fm,Pe,Pr,Lr,ke,Om,_r,Hc,Ji,Bm,Ti,Vc,Rs,yi,yr,Gi,Va,Ga,ai,Gs,hi,In,Gc,zm,km,Ke,Hm,Pn,pn,Wc,Wa,Xa,ts,Ln,ed,Kn,qa,id,Ya,$a,Za,nd,sd,rd,Ja,Ka,ja,Xc,Qa,ad,to,oe,Ki,Dn,Cs,od,io,ld,Gm,Mr,Sr,Dr,jn,Wm,no,ji,cd,To,Nr,ui,Ur,Fr,Qi,Mi,Ws,Ao,hd,ud,qc,Yc,$c,Ro,Or,Co,Br,Io,zr,Po,kr,th,Lo,es,Ci,nh,qi,ns,mg,Ye,ss,ff,_g,yg,Se,Nn,qs,Do,No,Un,Uo,Fo,Oo,Bo,Si,Fn,zo,ko,Ho,Wr,On,Vo,fo,Go,mf,Ys,Ps,Wo,Xr,qr,Yr,Zc,yd,Md,Xo,oo,lo,Wi,di,An,Sd,bd,Ie,rs,sh,$r,Ls,Ds,Bn,qo,Ph,bg,Lh,wg,Eg,Tg,Ag,Rg,Cg,Ig,co,rh,we,IM,wd,Zr,oh,mn,Jr,Nh=De(()=>{Td=0,lh=1,Ad=2,Kr=1,Rd=2,$s=3,tn=0,fi=1,Be=2,as=0,Zs=1,ch=2,hh=3,uh=4,Yo=5,os=100,Cd=101,Id=102,Pd=103,Ld=104,$o=200,jr=201,Dd=202,Nd=203,dh=204,Qr=205,Ud=206,Fd=207,Od=208,Bd=209,zd=210,kd=211,Hd=212,Vd=213,Gd=214,po=0,mo=1,go=2,Us=3,xo=4,vo=5,_o=6,yo=7,Zo=0,Wd=1,Xd=2,en=0,fh=1,ph=2,mh=3,gh=4,xh=5,vh=6,_h=7,yh=300,vn=301,zn=302,ta=303,ea=304,Rn=1e3,Ai=1001,Mo=1002,fe=1003,Jo=1004,Mh=1005,ie=1006,qd=1007,Bi=1008,oi=1009,Sh=1010,bh=1011,Js=1012,Ks=1013,Qe=1014,pi=1015,ge=1016,Ko=1017,jo=1018,ls=1020,cs=35902,wh=35899,Eh=1021,hs=1022,ti=1023,Yi=1026,nn=1027,js=1028,Qo=1029,kn=1030,tl=1031,el=1033,ia=33776,na=33777,sa=33778,ra=33779,il=35840,nl=35841,sl=35842,rl=35843,al=36196,ol=37492,ll=37496,cl=37488,hl=37489,aa=37490,ul=37491,dl=37808,fl=37809,pl=37810,ml=37811,gl=37812,xl=37813,vl=37814,_l=37815,yl=37816,Ml=37817,Sl=37818,bl=37819,wl=37820,El=37821,Tl=36492,Al=36494,Rl=36495,Cl=36283,Il=36284,oa=36285,Pl=36286,Tr=2300,So=2301,ho=2302,Jc=2303,Kc=2400,jc=2401,Qc=2402,Yd=3200,Ll=0,$d=1,bi="",Je="srgb",Qn="srgb-linear",Ar="linear",de="srgb",uo=7680,Zd=519,Jd=512,Kd=513,jd=514,la=515,Qd=516,tf=517,Th=518,Ah=519,Rh=35044,Dl=35048,us="300 es",Ri=2e3,Fs=2001;Sm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sm.Float16Array=Float16Array);Vu={},Bs=null;rf={[po]:po,[go]:_o,[xo]:xo,[Us]:vo,[mo]:mo,[_o]:go,[yo]:yo,[vo]:Us},$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bc=Math.PI/180,bo=180/Math.PI;it=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*v;g<0&&(f=-f,d=-d,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),S=Math.sin(_);m=Math.sin(m*_)/S,o=Math.sin(o*_)/S,l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+v*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),f=l(i/2),d=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-n)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-n)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ec.copy(this).projectOnVector(t),this.sub(Ec)}reflect(t){return this.sub(Ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ec=new N,Gu=new Zi,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],v=n[0],g=n[3],m=n[6],_=n[1],S=n[4],y=n[7],E=n[2],M=n[5],x=n[8];return r[0]=a*v+o*_+l*E,r[3]=a*g+o*S+l*M,r[6]=a*m+o*y+l*x,r[1]=c*v+h*_+u*E,r[4]=c*g+h*S+u*M,r[7]=c*m+h*y+u*x,r[2]=f*v+d*_+p*E,r[5]=f*g+d*S+p*M,r[8]=f*m+d*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=f*v,t[4]=(h*e-n*l)*v,t[5]=(n*r-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tc.makeScale(t,e)),this}rotate(t){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tc.makeRotation(-t)),this}translate(t,e){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Tc=new Xt,Wu=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xu=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae=Em();wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_s===void 0&&(_s=Os("canvas")),_s.width=t.width,_s.height=t.height;let n=_s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=_s}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Os("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=gn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gn(e[i]/255)*255):e[i]=gn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tm=0,zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Hn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Ac(n[a].image)):r.push(Ac(n[a]))}else r=Ac(n);i.url=r}return e||(t.images[this.uuid]=i),i}};Am=0,Rc=new N,je=class s extends $i{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Ai,n=Ai,r=ie,a=Bi,o=ti,l=oi,c=s.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Hn(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rc).x}get height(){return this.source.getSize(Rc).y}get depth(){return this.source.getSize(Rc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rn:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rn:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=yh;je.DEFAULT_ANISOTROPY=1;ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(d+1)/2,E=(m+1)/2,M=(h+f)/4,x=(u+v)/4,T=(p+g)/4;return S>y&&S>E?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=M/i,r=x/i):y>E?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=M/n,r=T/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=x/r,n=T/r),this.set(i,n,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eo=class extends $i{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ie,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new je({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ie,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new zs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},me=class extends Eo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Cn=class extends je{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=fe,this.minFilter=fe,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Cr=class extends me{constructor(t=1,e=1,i=1,n={}){super(t,e,n),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new Cn(null,t,e,i),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}},ks=class extends je{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=fe,this.minFilter=fe,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},kt=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,u,f,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,f,d,p,v,g)}set(t,e,i,n,r,a,o,l,c,h,u,f,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),a=1/ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rm,t,Cm)}lookAt(t,e,i){let n=this.elements;return _i.subVectors(t,e),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),wn.crossVectors(i,_i),wn.lengthSq()===0&&(Math.abs(i.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),wn.crossVectors(i,_i)),wn.normalize(),Fa.crossVectors(_i,wn),n[0]=wn.x,n[4]=Fa.x,n[8]=_i.x,n[1]=wn.y,n[5]=Fa.y,n[9]=_i.y,n[2]=wn.z,n[6]=Fa.z,n[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],v=i[6],g=i[10],m=i[14],_=i[3],S=i[7],y=i[11],E=i[15],M=n[0],x=n[4],T=n[8],I=n[12],R=n[1],U=n[5],V=n[9],D=n[13],B=n[2],z=n[6],$=n[10],O=n[14],q=n[3],W=n[7],F=n[11],Q=n[15];return r[0]=a*M+o*R+l*B+c*q,r[4]=a*x+o*U+l*z+c*W,r[8]=a*T+o*V+l*$+c*F,r[12]=a*I+o*D+l*O+c*Q,r[1]=h*M+u*R+f*B+d*q,r[5]=h*x+u*U+f*z+d*W,r[9]=h*T+u*V+f*$+d*F,r[13]=h*I+u*D+f*O+d*Q,r[2]=p*M+v*R+g*B+m*q,r[6]=p*x+v*U+g*z+m*W,r[10]=p*T+v*V+g*$+m*F,r[14]=p*I+v*D+g*O+m*Q,r[3]=_*M+S*R+y*B+E*q,r[7]=_*x+S*U+y*z+E*W,r[11]=_*T+S*V+y*$+E*F,r[15]=_*I+S*D+y*O+E*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15],_=l*d-c*f,S=o*d-c*u,y=o*f-l*u,E=a*d-c*h,M=a*f-l*h,x=a*u-o*h;return e*(v*_-g*S+m*y)-i*(p*_-g*E+m*M)+n*(p*S-v*E+m*x)-r*(p*y-v*M+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=e*o-i*a,S=e*l-n*a,y=e*c-r*a,E=i*l-n*o,M=i*c-r*o,x=n*c-r*l,T=h*v-u*p,I=h*g-f*p,R=h*m-d*p,U=u*g-f*v,V=u*m-d*v,D=f*m-d*g,B=_*D-S*V+y*U+E*R-M*I+x*T;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/B;return t[0]=(o*D-l*V+c*U)*z,t[1]=(n*V-i*D-r*U)*z,t[2]=(v*x-g*M+m*E)*z,t[3]=(f*M-u*x-d*E)*z,t[4]=(l*R-a*D-c*I)*z,t[5]=(e*D-n*R+r*I)*z,t[6]=(g*y-p*x-m*S)*z,t[7]=(h*x-f*y+d*S)*z,t[8]=(a*V-o*R+c*T)*z,t[9]=(i*R-e*V-r*T)*z,t[10]=(p*M-v*y+m*_)*z,t[11]=(u*y-h*M-d*_)*z,t[12]=(o*I-a*U-l*T)*z,t[13]=(e*U-i*I+n*T)*z,t[14]=(v*S-p*E-g*_)*z,t[15]=(h*E-u*S+f*_)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,v=a*h,g=a*u,m=o*u,_=l*c,S=l*h,y=l*u,E=i.x,M=i.y,x=i.z;return n[0]=(1-(v+m))*E,n[1]=(d+y)*E,n[2]=(p-S)*E,n[3]=0,n[4]=(d-y)*M,n[5]=(1-(f+m))*M,n[6]=(g+_)*M,n[7]=0,n[8]=(p+S)*x,n[9]=(g-_)*x,n[10]=(1-(f+v))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ys.set(n[0],n[1],n[2]).length(),o=ys.set(n[4],n[5],n[6]).length(),l=ys.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Di.copy(this);let c=1/a,h=1/o,u=1/l;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=u,Di.elements[9]*=u,Di.elements[10]*=u,e.setFromRotationMatrix(Di),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Ri,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Ri)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Fs)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ri,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Ri)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Fs)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ys=new N,Di=new kt,Rm=new N(0,0,0),Cm=new N(1,1,1),wn=new N,Fa=new N,_i=new N,qu=new kt,Yu=new Zi,xn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";Hs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Im=0,$u=new N,Ms=new Zi,hn=new kt,Oa=new N,xr=new N,Pm=new N,Lm=new Zi,Zu=new N(1,0,0),Ju=new N(0,1,0),Ku=new N(0,0,1),ju={type:"added"},Dm={type:"removed"},Ss={type:"childadded",child:null},Cc={type:"childremoved",child:null},Ic=!0,Pc=!0,mi=class s extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new xn,i=new Zi,n=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new kt},normalMatrix:{value:new Xt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=Ic,this.matrixWorldAutoUpdate=Pc,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Zu,t)}rotateY(t){return this.rotateOnAxis(Ju,t)}rotateZ(t){return this.rotateOnAxis(Ku,t)}translateOnAxis(t,e){return $u.copy(t).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zu,t)}translateY(t){return this.translateOnAxis(Ju,t)}translateZ(t){return this.translateOnAxis(Ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Oa.copy(t):Oa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(xr,Oa,this.up):hn.lookAt(Oa,xr,this.up),this.quaternion.setFromRotationMatrix(hn),n&&(hn.extractRotation(n.matrixWorld),Ms.setFromRotationMatrix(hn),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ju),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dm),Cc.child=t,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ju),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,Pm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pc=t}};mi.DEFAULT_UP=new N(0,1,0);Oi=class extends mi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nm={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Oi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},$n={h:0,s:0,l:0};jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ae.workingColorSpace){if(t=wm(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Lc(a,r,t+1/3),this.g=Lc(a,r,t),this.b=Lc(a,r,t-1/3)}return ae.colorSpaceToWorking(this,n),this}setStyle(t,e=Je){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let i=lf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gn(t.r),this.g=gn(t.g),this.b=gn(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ae.workingToColorSpace(si.copy(this),t),Math.round(Kt(si.r*255,0,255))*65536+Math.round(Kt(si.g*255,0,255))*256+Math.round(Kt(si.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(si.copy(this),e);let i=si.r,n=si.g,r=si.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(si.copy(this),e),t.r=si.r,t.g=si.g,t.b=si.b,t}getStyle(t=Je){ae.workingToColorSpace(si.copy(this),t);let e=si.r,i=si.g,n=si.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL($n),Ni.s===0&&(Ni.h=$n.h),$n.s===0&&($n.h=Ni.h);let i=wc(Ni.h,$n.h,e),n=wc(Ni.s,$n.s,e),r=wc(Ni.l,$n.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new jt;jt.NAMES=lf;ri=class extends mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new N,un=new N,Dc=new N,dn=new N,bs=new N,ws=new N,Qu=new N,Nc=new N,Uc=new N,Fc=new N,Oc=new ne,Bc=new ne,zc=new ne,Ir=class s{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ui.subVectors(t,e),n.cross(Ui);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ui.subVectors(n,e),un.subVectors(i,e),Dc.subVectors(t,e);let a=Ui.dot(Ui),o=Ui.dot(un),l=Ui.dot(Dc),c=un.dot(un),h=un.dot(Dc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,dn)===null?!1:dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,dn.x),l.addScaledVector(a,dn.y),l.addScaledVector(o,dn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Oc.setScalar(0),Bc.setScalar(0),zc.setScalar(0),Oc.fromBufferAttribute(t,e),Bc.fromBufferAttribute(t,i),zc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Oc,r.x),a.addScaledVector(Bc,r.y),a.addScaledVector(zc,r.z),a}static isFrontFacing(t,e,i,n){return Ui.subVectors(i,e),un.subVectors(t,e),Ui.cross(un).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),un.subVectors(this.a,this.b),Ui.cross(un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;bs.subVectors(n,i),ws.subVectors(r,i),Nc.subVectors(t,i);let l=bs.dot(Nc),c=ws.dot(Nc);if(l<=0&&c<=0)return e.copy(i);Uc.subVectors(t,n);let h=bs.dot(Uc),u=ws.dot(Uc);if(h>=0&&u<=h)return e.copy(n);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(bs,a);Fc.subVectors(t,r);let d=bs.dot(Fc),p=ws.dot(Fc);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(ws,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Qu.subVectors(r,n),o=(u-h)/(u-h+(d-p)),e.copy(n).addScaledVector(Qu,o);let m=1/(g+v+f);return a=v*m,o=f*m,e.copy(i).addScaledVector(bs,a).addScaledVector(ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},He=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fi):Fi.fromBufferAttribute(r,a),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ba.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ba.copy(i.boundingBox)),Ba.applyMatrix4(t.matrixWorld),this.union(Ba)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(vr),za.subVectors(this.max,vr),Es.subVectors(t.a,vr),Ts.subVectors(t.b,vr),As.subVectors(t.c,vr),!kc(Um,Es,Ts,As,za)))return!1;En.subVectors(Ts,Es),Tn.subVectors(As,Ts),Zn.subVectors(Es,As);let e=[0,-En.z,En.y,0,-Tn.z,Tn.y,0,-Zn.z,Zn.y,En.z,0,-En.x,Tn.z,0,-Tn.x,Zn.z,0,-Zn.x,-En.y,En.x,0,-Tn.y,Tn.x,0,-Zn.y,Zn.x,0];return kc(e,Es,Ts,As,za)?(ka.crossVectors(En,Tn),e=[ka.x,ka.y,ka.z],kc(e,Es,Ts,As,za)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fn=[new N,new N,new N,new N,new N,new N,new N,new N],Fi=new N,Ba=new He,Es=new N,Ts=new N,As=new N,En=new N,Tn=new N,Zn=new N,vr=new N,za=new N,ka=new N,Jn=new N,Um=[1,0,0,0,1,0,0,0,1];Oe=new N,Ha=new it,Fm=0,Pe=class extends $i{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rh,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=t!==void 0?Ul(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):af(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):of(t,this.array)}},Pr=class extends Pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Lr=class extends Pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}},ke=class extends Pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Om=new He,_r=new N,Hc=new N,Ji=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Om.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(_r,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(Hc)),this.expandByPoint(_r.copy(t.center).sub(Hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bm=0,Ti=new kt,Vc=new mi,Rs=new N,yi=new He,yr=new He,Gi=new N,Va=new N,Ga=new N,ai=class s extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mm(t)?Lr:Pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,i){return Ti.makeTranslation(t,e,i),this.applyMatrix4(Ti),this}scale(t,e,i){return Ti.makeScale(t,e,i),this.applyMatrix4(Ti),this}lookAt(t){return Vc.lookAt(t),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new He);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(Va.addVectors(this.boundingBox.min,yi.min),Ga.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Va),this.boundingBox.expandByPoint(Ga)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Va.addVectors(yi.min,yr.min),Ga.addVectors(yi.max,yr.max),yi.expandByPoint(Va),yi.expandByPoint(Ga)):(yi.expandByPoint(yr.min),yi.expandByPoint(yr.max))}yi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Gi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Gi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gi.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(t,c),Gi.add(Rs)),n=Math.max(n,i.distanceToSquared(Gi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Pe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new N,l[I]=new N;let h=new N,u=new N,f=new N,d=new it,p=new it,v=new it,g=new N,m=new N;function _(I,R,U){c[I]=c[R]=c[U]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,U),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,U),u.sub(h),f.sub(h),p.sub(d),v.sub(d);let V=1/(p.x*v.y-v.x*p.y);isFinite(V)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(V),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(V),o[I].add(g),o[R].add(g),o[U].add(g),l[I].add(m),l[R].add(m),l[U].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,R=S.length;I<R;++I){let U=S[I],V=U.start,D=U.count;for(let B=V,z=Math.min(t.count,V+D);B<z;B+=3)_(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new N,E=new N,M=new N,x=new N;function T(I){M.fromBufferAttribute(n,I),x.copy(M);let R=o[I];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),E.crossVectors(x,R);let V=E.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,V)}for(let I=0,R=i.count;I<R;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Gi.fromBufferAttribute(t,e),Gi.normalize(),t.setXYZ(e,Gi.x,Gi.y,Gi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Pe(f,h,u)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rh,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=td(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=td(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};hi=new N,In=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Ul(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix4(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyNormalMatrix(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.transformDirection(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Rr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Rr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):af(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):of(t,this.data.array)}},Gc=new N,zm=new N,km=new Xt,Ke=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Gc.subVectors(i,e).cross(zm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Gc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||km.getNormalMatrix(t),n=this.coplanarPoint(Gc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hm=0,Pn=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=Zs,this.side=tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=Qr,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ke().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new it().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},pn=new N,Wc=new N,Wa=new N,Xa=new N,ts=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Wc.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),Xa.copy(this.origin).sub(Wc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wa),o=Xa.dot(this.direction),l=-Xa.dot(Wa),c=Xa.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Wc).addScaledVector(Wa,f),d}intersectSphere(t,e){if(t.radius<0)return null;pn.subVectors(t.center,this.origin);let i=pn.dot(this.direction),n=pn.dot(pn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=i.x-a.x,_=i.y-a.y,S=i.z-a.z,y=Math.abs(l),E=Math.abs(c),M=Math.abs(h),x,T,I,R,U,V,D,B,z,$,O,q;if(y>=E&&y>=M?(I=l,V=u,z=p,q=m,l>=0?(x=c,T=h,R=f,U=d,D=v,B=g,$=_,O=S):(x=h,T=c,R=d,U=f,D=g,B=v,$=S,O=_)):E>=M?(I=c,V=f,z=v,q=_,c>=0?(x=h,T=l,R=d,U=u,D=g,B=p,$=S,O=m):(x=l,T=h,R=u,U=d,D=p,B=g,$=m,O=S)):(I=h,V=d,z=g,q=S,h>=0?(x=l,T=c,R=u,U=f,D=p,B=v,$=m,O=_):(x=c,T=l,R=f,U=u,D=v,B=p,$=_,O=m)),I===0)return null;let W=x/I,F=T/I,Q=1/I,Z=R-W*V,ht=U-F*V,X=D-W*z,at=B-F*z,yt=$-W*q,At=O-F*q,ot=yt*at-At*X,Ut=Z*At-ht*yt,xe=X*ht-at*Z;if(n){if(ot<0||Ut<0||xe<0)return null}else if((ot<0||Ut<0||xe<0)&&(ot>0||Ut>0||xe>0))return null;let Ft=ot+Ut+xe;if(Ft===0)return null;let Jt=Q*(ot*V+Ut*z+xe*q);return(Ft>0?Jt<0:Jt>0)?null:this.at(Jt/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends Pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ed=new kt,Kn=new ts,qa=new Ji,id=new N,Ya=new N,$a=new N,Za=new N,nd=new N,sd=new N,rd=new N,Ja=new it,Ka=new it,ja=new it,Xc=new ne,Qa=new ne,ad=new N,to=new N,oe=class extends mi{constructor(t=new ai,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Qa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Xc.fromBufferAttribute(a[c],e),o?Qa.addScaledVector(Xc,u):Qa.addScaledVector(Xc.sub(i),u))}i.add(Qa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(r),Kn.copy(t.ray).recast(t.near),!(qa.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(qa,id)===null||Kn.origin.distanceToSquared(id)>(t.far-t.near)**2))&&(ed.copy(r).invert(),Kn.copy(t.ray).applyMatrix4(ed),!(i.boundingBox!==null&&Kn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Kn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,E=S;y<E;y+=3){let M=o.getX(y),x=o.getX(y+1),T=o.getX(y+2);n=eo(this,m,t,i,c,h,u,M,x,T),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=o.getX(g),S=o.getX(g+1),y=o.getX(g+2);n=eo(this,a,t,i,c,h,u,_,S,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,E=S;y<E;y+=3){let M=y,x=y+1,T=y+2;n=eo(this,m,t,i,c,h,u,M,x,T),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=g,S=g+1,y=g+2;n=eo(this,a,t,i,c,h,u,_,S,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};Ki=class extends je{constructor(t=null,e=1,i=1,n,r,a,o,l,c=fe,h=fe,u,f){super(null,a,o,l,c,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dn=class extends Pe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cs=new kt,od=new kt,io=[],ld=new He,Gm=new kt,Mr=new oe,Sr=new Ji,Dr=class extends oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Gm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new He),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cs),ld.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(ld)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cs),Sr.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(Sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(i),t.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Cs),od.multiplyMatrices(i,Cs),Mr.matrixWorld=od,Mr.raycast(t,io);for(let a=0,o=io.length;a<o;a++){let l=io[a];l.instanceId=r,l.object=this,e.push(l)}io.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(n*this.count),n,this.count,js,pi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},jn=new Ji,Wm=new it(.5,.5),no=new N,ji=class{constructor(t=new Ke,e=new Ke,i=new Ke,n=new Ke,r=new Ke,a=new Ke){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ri,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],S=r[13],y=r[14],E=r[15];if(n[0].setComponents(c-a,d-h,m-p,E-_).normalize(),n[1].setComponents(c+a,d+h,m+p,E+_).normalize(),n[2].setComponents(c+o,d+u,m+v,E+S).normalize(),n[3].setComponents(c-o,d-u,m-v,E-S).normalize(),i)n[4].setComponents(l,f,g,y).normalize(),n[5].setComponents(c-l,d-f,m-g,E-y).normalize();else if(n[4].setComponents(c-l,d-f,m-g,E-y).normalize(),e===Ri)n[5].setComponents(c+l,d+f,m+g,E+y).normalize();else if(e===Fs)n[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(jn)}intersectsSprite(t){jn.center.set(0,0,0);let e=Wm.distanceTo(t.center);return jn.radius=.7071067811865476+e,jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(jn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(no.x=n.normal.x>0?t.max.x:t.min.x,no.y=n.normal.y>0?t.max.y:t.min.y,no.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(no)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cd=new kt,To=class s{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];cd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new ji),i[n].setFromProjectionMatrix(cd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ji),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}},Nr=class extends je{constructor(t=[],e=vn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ui=class extends je{constructor(t,e,i=Qe,n,r,a,o=fe,l=fe,c,h=Yi,u=1){if(h!==Yi&&h!==nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ur=class extends ui{constructor(t,e=Qe,i=vn,n,r,a=fe,o=fe,l,c=Yi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fr=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Qi=class s extends ai{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(u,2));function p(v,g,m,_,S,y,E,M,x,T,I){let R=y/x,U=E/T,V=y/2,D=E/2,B=M/2,z=x+1,$=T+1,O=0,q=0,W=new N;for(let F=0;F<$;F++){let Q=F*U-D;for(let Z=0;Z<z;Z++){let ht=Z*R-V;W[v]=ht*_,W[g]=Q*S,W[m]=B,c.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[m]=M>0?1:-1,h.push(W.x,W.y,W.z),u.push(Z/x),u.push(1-F/T),O+=1}}for(let F=0;F<T;F++)for(let Q=0;Q<x;Q++){let Z=f+Q+z*F,ht=f+Q+z*(F+1),X=f+(Q+1)+z*(F+1),at=f+(Q+1)+z*F;l.push(Z,ht,at),l.push(ht,X,at),q+=6}o.addGroup(d,q,I),d+=q,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],f=i[n+1]-h,d=(a-h)/f;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new it:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,n=[],r=[],a=[],o=new N,l=new kt;for(let d=0;d<=t;d++){let p=d/t;n[d]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Kt(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(Kt(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ws=class extends Mi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new it){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ao=class extends Ws{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};hd=new N,ud=new N,qc=new Ch,Yc=new Ch,$c=new Ch,Ro=class extends Mi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new N){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(ud.subVectors(n[0],n[1]).add(n[0]),c=ud);let u=n[o%r],f=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(hd.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=hd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),qc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,g),Yc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,g),$c.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(qc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Yc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),$c.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(qc.calc(l),Yc.calc(l),$c.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new N().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Or=class extends Mi{constructor(t=new it,e=new it,i=new it,n=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new it){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Er(t,n.x,r.x,a.x,o.x),Er(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Co=class extends Mi{constructor(t=new N,e=new N,i=new N,n=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new N){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Er(t,n.x,r.x,a.x,o.x),Er(t,n.y,r.y,a.y,o.y),Er(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Br=class extends Mi{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends Mi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends Mi{constructor(t=new it,e=new it,i=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new it){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(wr(t,n.x,r.x,a.x),wr(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends Mi{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(wr(t,n.x,r.x,a.x),wr(t,n.y,r.y,a.y),wr(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends Mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(dd(o,l.x,c.x,h.x,u.x),dd(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new it().fromArray(n))}return this}},th=Object.freeze({__proto__:null,ArcCurve:Ao,CatmullRomCurve3:Ro,CubicBezierCurve:Or,CubicBezierCurve3:Co,EllipseCurve:Ws,LineCurve:Br,LineCurve3:Io,QuadraticBezierCurve:zr,QuadraticBezierCurve3:Po,SplineCurve:kr}),Lo=class extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new th[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new th[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},es=class extends Lo{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Br(this.currentPoint.clone(),new it(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new zr(this.currentPoint.clone(),new it(t,e),new it(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Or(this.currentPoint.clone(),new it(t,e),new it(i,n),new it(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new kr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new Ws(t,e,i,n,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ci=class extends es{constructor(t){super(t),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new es().fromJSON(n))}return this}};nh=class{static triangulate(t,e,i=2){return jm(t,e,i)}},qi=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];pd(t),md(i,t);let a=t.length;e.forEach(pd);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,md(i,e[l]);let o=nh.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};ns=class s extends ai{constructor(t=new Ci([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ke(n,3)),this.setAttribute("uv",new ke(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:mg,S,y=!1,E,M,x,T;if(m){S=m.getSpacedPoints(h),y=!0,f=!1;let et=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,et),M=new N,x=new N,T=new N}f||(g=0,d=0,p=0,v=0);let I=o.extractPoints(c),R=I.shape,U=I.holes;!qi.isClockWise(R)&&(R=R.reverse());for(let et=0,ft=U.length;et<ft;et++){let ct=U[et];qi.isClockWise(ct)&&(U[et]=ct.reverse())}function D(et){let ct=10000000000000001e-36,Rt=et[0];for(let vt=1;vt<=et.length;vt++){let qt=vt%et.length,Nt=et[qt],Qt=Nt.x-Rt.x,se=Nt.y-Rt.y,he=Qt*Qt+se*se,L=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Rt.x),Math.abs(Rt.y)),Ue=ct*L*L;if(he<=Ue){et.splice(qt,1),vt--;continue}Rt=Nt}}D(R),U.forEach(D);let B=U.length,z=R;for(let et=0;et<B;et++){let ft=U[et];R=R.concat(ft)}function $(et,ft,ct){return ft||zt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ft,ct)}let O=R.length;function q(et,ft,ct){let Rt,vt,qt,Nt=et.x-ft.x,Qt=et.y-ft.y,se=ct.x-et.x,he=ct.y-et.y,L=Nt*Nt+Qt*Qt,Ue=Nt*he-Qt*se;if(Math.abs(Ue)>Number.EPSILON){let te=Math.sqrt(L),ve=Math.sqrt(se*se+he*he),ut=ft.x-Qt/te,Ae=ft.y+Nt/te,Bt=ct.x-he/ve,Wt=ct.y+se/ve,A=((Bt-ut)*he-(Wt-Ae)*se)/(Nt*he-Qt*se);Rt=ut+Nt*A-et.x,vt=Ae+Qt*A-et.y;let b=Rt*Rt+vt*vt;if(b<=2)return new it(Rt,vt);qt=Math.sqrt(b/2)}else{let te=!1;Nt>Number.EPSILON?se>Number.EPSILON&&(te=!0):Nt<-Number.EPSILON?se<-Number.EPSILON&&(te=!0):Math.sign(Qt)===Math.sign(he)&&(te=!0),te?(Rt=-Qt,vt=Nt,qt=Math.sqrt(L)):(Rt=Nt,vt=Qt,qt=Math.sqrt(L/2))}return new it(Rt/qt,vt/qt)}let W=[];for(let et=0,ft=z.length,ct=ft-1,Rt=et+1;et<ft;et++,ct++,Rt++)ct===ft&&(ct=0),Rt===ft&&(Rt=0),W[et]=q(z[et],z[ct],z[Rt]);let F=[],Q,Z=W.concat();for(let et=0,ft=B;et<ft;et++){let ct=U[et];Q=[];for(let Rt=0,vt=ct.length,qt=vt-1,Nt=Rt+1;Rt<vt;Rt++,qt++,Nt++)qt===vt&&(qt=0),Nt===vt&&(Nt=0),Q[Rt]=q(ct[Rt],ct[qt],ct[Nt]);F.push(Q),Z=Z.concat(Q)}let ht;if(g===0)ht=qi.triangulateShape(z,U);else{let et=[],ft=[];for(let ct=0;ct<g;ct++){let Rt=ct/g,vt=d*Math.cos(Rt*Math.PI/2),qt=p*Math.sin(Rt*Math.PI/2)+v;for(let Nt=0,Qt=z.length;Nt<Qt;Nt++){let se=$(z[Nt],W[Nt],qt);Ut(se.x,se.y,-vt),Rt===0&&et.push(se)}for(let Nt=0,Qt=B;Nt<Qt;Nt++){let se=U[Nt];Q=F[Nt];let he=[];for(let L=0,Ue=se.length;L<Ue;L++){let te=$(se[L],Q[L],qt);Ut(te.x,te.y,-vt),Rt===0&&he.push(te)}Rt===0&&ft.push(he)}}ht=qi.triangulateShape(et,ft)}let X=ht.length,at=p+v;for(let et=0;et<O;et++){let ft=f?$(R[et],Z[et],at):R[et];y?(x.copy(E.normals[0]).multiplyScalar(ft.x),M.copy(E.binormals[0]).multiplyScalar(ft.y),T.copy(S[0]).add(x).add(M),Ut(T.x,T.y,T.z)):Ut(ft.x,ft.y,0)}for(let et=1;et<=h;et++)for(let ft=0;ft<O;ft++){let ct=f?$(R[ft],Z[ft],at):R[ft];y?(x.copy(E.normals[et]).multiplyScalar(ct.x),M.copy(E.binormals[et]).multiplyScalar(ct.y),T.copy(S[et]).add(x).add(M),Ut(T.x,T.y,T.z)):Ut(ct.x,ct.y,u/h*et)}for(let et=g-1;et>=0;et--){let ft=et/g,ct=d*Math.cos(ft*Math.PI/2),Rt=p*Math.sin(ft*Math.PI/2)+v;for(let vt=0,qt=z.length;vt<qt;vt++){let Nt=$(z[vt],W[vt],Rt);Ut(Nt.x,Nt.y,u+ct)}for(let vt=0,qt=U.length;vt<qt;vt++){let Nt=U[vt];Q=F[vt];for(let Qt=0,se=Nt.length;Qt<se;Qt++){let he=$(Nt[Qt],Q[Qt],Rt);y?Ut(he.x,he.y+S[h-1].y,S[h-1].x+ct):Ut(he.x,he.y,u+ct)}}}yt(),At();function yt(){let et=n.length/3;if(f){let ft=0,ct=O*ft;for(let Rt=0;Rt<X;Rt++){let vt=ht[Rt];xe(vt[2]+ct,vt[1]+ct,vt[0]+ct)}ft=h+g*2,ct=O*ft;for(let Rt=0;Rt<X;Rt++){let vt=ht[Rt];xe(vt[0]+ct,vt[1]+ct,vt[2]+ct)}}else{for(let ft=0;ft<X;ft++){let ct=ht[ft];xe(ct[2],ct[1],ct[0])}for(let ft=0;ft<X;ft++){let ct=ht[ft];xe(ct[0]+O*h,ct[1]+O*h,ct[2]+O*h)}}i.addGroup(et,n.length/3-et,0)}function At(){let et=n.length/3,ft=0;ot(z,ft),ft+=z.length;for(let ct=0,Rt=U.length;ct<Rt;ct++){let vt=U[ct];ot(vt,ft),ft+=vt.length}i.addGroup(et,n.length/3-et,1)}function ot(et,ft){let ct=et.length;for(;--ct>=0;){let Rt=ct,vt=ct-1;vt<0&&(vt=et.length-1);for(let qt=0,Nt=h+g*2;qt<Nt;qt++){let Qt=O*qt,se=O*(qt+1),he=ft+Rt+Qt,L=ft+vt+Qt,Ue=ft+vt+se,te=ft+Rt+se;Ft(he,L,Ue,te)}}}function Ut(et,ft,ct){l.push(et),l.push(ft),l.push(ct)}function xe(et,ft,ct){Jt(et),Jt(ft),Jt(ct);let Rt=n.length/3,vt=_.generateTopUV(i,n,Rt-3,Rt-2,Rt-1);le(vt[0]),le(vt[1]),le(vt[2])}function Ft(et,ft,ct,Rt){Jt(et),Jt(ft),Jt(Rt),Jt(ft),Jt(ct),Jt(Rt);let vt=n.length/3,qt=_.generateSideWallUV(i,n,vt-6,vt-3,vt-2,vt-1);le(qt[0]),le(qt[1]),le(qt[3]),le(qt[1]),le(qt[2]),le(qt[3])}function Jt(et){n.push(l[et*3+0]),n.push(l[et*3+1]),n.push(l[et*3+2])}function le(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return gg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new th[n.type]().fromJSON(n)),new s(i,t.options)}},mg={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new it(r,a),new it(o,l),new it(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[n*3],d=t[n*3+1],p=t[n*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new it(a,1-l),new it(c,1-u),new it(f,1-p),new it(v,1-m)]:[new it(o,1-l),new it(h,1-u),new it(d,1-p),new it(g,1-m)]}};Ye=class s extends ai{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let _=m*f-a;for(let S=0;S<c;S++){let y=S*u-r;p.push(y,-_,0),v.push(0,0,1),g.push(S/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let S=_+c*m,y=_+c*(m+1),E=_+1+c*(m+1),M=_+1+c*m;d.push(S,y,M),d.push(y,E,M)}this.setIndex(d),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ss=class s extends ai{constructor(t=new Ci([new it(0,.5),new it(-.5,-.5),new it(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ke(n,3)),this.setAttribute("normal",new ke(r,3)),this.setAttribute("uv",new ke(a,2));function c(h){let u=n.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;qi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];qi.isClockWise(_)===!0&&(p[g]=_.reverse())}let v=qi.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];d=d.concat(_)}for(let g=0,m=d.length;g<m;g++){let _=d[g];n.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,m=v.length;g<m;g++){let _=v[g],S=_[0]+u,y=_[1]+u,E=_[2]+u;i.push(S,y,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return xg(e,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let a=e[t.shapes[n]];i.push(a)}return new s(i,t.curveSegments)}};ff={clone:ds,merge:li},_g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Se=class extends Pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_g,this.fragmentShader=yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=vg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new jt().setHex(n.value);break;case"v2":this.uniforms[i].value=new it().fromArray(n.value);break;case"v3":this.uniforms[i].value=new N().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ne().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new kt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Nn=class extends Se{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qs=class extends Pn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Do=class extends Pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},No=class extends Pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Un=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uo=class extends Un{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case jc:r=t,o=2*e-i;break;case Qc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case jc:a=t,l=2*i-e;break;case Qc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,S=(-1-d)*g+(1.5+d)*v+.5*p,y=d*g-d*v;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+_*a[c+E]+S*a[l+E]+y*a[u+E];return r}},Fo=class extends Un{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Oo=class extends Un{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Bo=class extends Un{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=d*f+p*2,_=u[m],S=u[m+1],y=t*f+p*2,E=h[y],M=h[y+1],x=Sg(i,e,_,E,n);r[p]=pf(x,v,S,M,g)}return r}};Si=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Is(e,this.TimeBufferType),this.values=Is(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Is(t.times,Array),values:Is(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ao(t.settings)&&(i.settings={inTangents:Is(t.settings.inTangents,Array),outTangents:Is(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Bo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Tr:e=this.InterpolantFactoryMethodDiscrete;break;case So:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break;case Jc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return Jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ao(this.settings)&&(xd(this.settings.inTangents,t),xd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ao(this.settings)&&(vd(this.settings.inTangents,t),vd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&bm(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ao(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};Si.prototype.ValueTypeName="";Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=So;Fn=class extends Si{constructor(t,e,i){super(t,e,i)}};Fn.prototype.ValueTypeName="bool";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=Tr;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;zo=class extends Si{constructor(t,e,i,n){super(t,e,i,n)}};zo.prototype.ValueTypeName="color";ko=class extends Si{constructor(t,e,i,n){super(t,e,i,n)}};ko.prototype.ValueTypeName="number";Ho=class extends Un{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Zi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wr=class extends Si{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ho(this.times,this.values,this.getValueSize(),t)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;On=class extends Si{constructor(t,e,i){super(t,e,i)}};On.prototype.ValueTypeName="string";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=Tr;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;Vo=class extends Si{constructor(t,e,i,n){super(t,e,i,n)}};Vo.prototype.ValueTypeName="vector";fo={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(_d(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!_d(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};Go=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mf=new Go,Ys=class{constructor(t){this.manager=t!==void 0?t:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ys.DEFAULT_MATERIAL_NAME="__DEFAULT";Ps=new WeakMap,Wo=class extends Ys{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=fo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Ps.get(a);u===void 0&&(u=[],Ps.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=Os("img");function l(){h(),e&&e(this);let u=Ps.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ps.delete(this),r.manager.itemEnd(t)}function c(u){h(),n&&n(u),fo.remove(`image:${t}`);let f=Ps.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Ps.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),fo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},Xr=class extends Ys{constructor(t){super(t)}load(t,e,i,n){let r=new je,a=new Wo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},qr=class extends mi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Yr=class extends qr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zc=new kt,yd=new N,Md=new N,Xo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;yd.setFromMatrixPosition(t.matrixWorld),e.position.copy(yd),Md.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Md),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Zc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Fs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oo=new N,lo=new Zi,Wi=new N,di=class extends mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oo,lo,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(oo,lo,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,Wi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},An=new N,Sd=new it,bd=new it,Ie=class extends di{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(bc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){An.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(An.x,An.y).multiplyScalar(-t/An.z),An.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(An.x,An.y).multiplyScalar(-t/An.z)}getViewSize(t,e){return this.getViewBounds(t,Sd,bd),e.subVectors(bd,Sd)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rs=class extends di{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sh=class extends Xo{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.target=new mi,this.shadow=new sh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ls=-90,Ds=1,Bn=class extends mi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ie(Ls,Ds,t,e);n.layers=this.layers,this.add(n);let r=new Ie(Ls,Ds,t,e);r.layers=this.layers,this.add(r);let a=new Ie(Ls,Ds,t,e);a.layers=this.layers,this.add(a);let o=new Ie(Ls,Ds,t,e);o.layers=this.layers,this.add(o);let l=new Ie(Ls,Ds,t,e);l.layers=this.layers,this.add(l);let c=new Ie(Ls,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},qo=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ph="\\[\\]\\.:\\/",bg=new RegExp("["+Ph+"]","g"),Lh="[^"+Ph+"]",wg="[^"+Ph.replace("\\.","")+"]",Eg=/((?:WC+[\/:])*)/.source.replace("WC",Lh),Tg=/(WCOD+)?/.source.replace("WCOD",wg),Ag=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),Rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),Cg=new RegExp("^"+Eg+Tg+Ag+Rg+"$"),Ig=["material","materials","bones","map"],co=["__proto__","constructor","prototype"],rh=class{constructor(t,e,i){let n=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bg,"")}static parseTrackName(t){let e=Cg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Ig.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(co.includes(i)||co.includes(e.objectIndex)||co.includes(n)||co.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=rh;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];IM=new Float32Array(1),wd=new kt,Zr=class{constructor(t,e,i=0,n=1/0){this.ray=new ts(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wd),this}intersectObject(t,e=!0,i=[]){return ah(t,this,i,e),i.sort(Ed),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)ah(t[n],this,i,e);return i.sort(Ed),i}};oh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}},mn=Pg();Jr=class{static toHalfFloat(t){return Lg(t)}static fromHalfFloat(t){return Dg(t)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Of(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Fg(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(n);let d=0;for(let p=1;p<f.length;p++){let v=f[d],g=f[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let g=f[p];s.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function zl(s,t,e){return new fs(s,{minFilter:Bi,generateMipmaps:t,type:ge,colorSpace:Qn,depthBuffer:e})}function ir(s,t,e){return new Se({name:s,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:fi,blending:as,depthTest:!1,depthWrite:!1})}function gf(s){return ir(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xf(s){return ir(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function vv(){return ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function yv(s,t,e,i,n,r){let a=new jt(0),o=n===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function v(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let x=M.mapping;(x===vn||x===zn||x===ta||x===ea)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(E):M=t.get(M)}return M}function g(E){let M=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let T=E.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==T){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Oh(s)),x.renderTarget=p.fromTexture(M,T,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function m(E){let M=!1,x=v(E);x===null?S(a,o):x&&x.isColor&&(S(x,1),M=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(E,M){let x=v(M);x&&x.isCubeTexture?(c===void 0&&(c=new oe(new Qi(1,1,1),new Se({name:"BackgroundCubeMaterial",uniforms:ds(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_v.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bf),c.material.toneMapped=ae.getTransfer(x.colorSpace)!==de,(h!==x||u!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new oe(new Ye(2,2),new Se({name:"BackgroundMaterial",uniforms:ds(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ae.getTransfer(x.colorSpace)!==de,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,M){E.getRGB(Fl,Ih(s)),e.buffers.color.setClear(Fl.r,Fl.g,Fl.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(a,o)},render:m,addToRenderList:_,dispose:y}}function Mv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,a=!1;function o(U,V,D,B,z){let $=!1,O=u(U,B,D,V);r!==O&&(r=O,c(r.object)),$=d(U,B,D,z),$&&p(U,B,D,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,y(U,V,D,B),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function u(U,V,D,B){let z=B.wireframe===!0,$=i[V.id];$===void 0&&($={},i[V.id]=$);let O=U.isInstancedMesh===!0?U.id:0,q=$[O];q===void 0&&(q={},$[O]=q);let W=q[D.id];W===void 0&&(W={},q[D.id]=W);let F=W[z];return F===void 0&&(F=f(l()),W[z]=F),F}function f(U){let V=[],D=[],B=[];for(let z=0;z<e;z++)V[z]=0,D[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:D,attributeDivisors:B,object:U,attributes:{},index:null}}function d(U,V,D,B){let z=r.attributes,$=V.attributes,O=0,q=D.getAttributes();for(let W in q)if(q[W].location>=0){let Q=z[W],Z=$[W];if(Z===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor)),Q===void 0||Q.attribute!==Z||Z&&Q.data!==Z.data)return!0;O++}return r.attributesNum!==O||r.index!==B}function p(U,V,D,B){let z={},$=V.attributes,O=0,q=D.getAttributes();for(let W in q)if(q[W].location>=0){let Q=$[W];Q===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor));let Z={};Z.attribute=Q,Q&&Q.data&&(Z.data=Q.data),z[W]=Z,O++}r.attributes=z,r.attributesNum=O,r.index=B}function v(){let U=r.newAttributes;for(let V=0,D=U.length;V<D;V++)U[V]=0}function g(U){m(U,0)}function m(U,V){let D=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;D[U]=1,B[U]===0&&(s.enableVertexAttribArray(U),B[U]=1),z[U]!==V&&(s.vertexAttribDivisor(U,V),z[U]=V)}function _(){let U=r.newAttributes,V=r.enabledAttributes;for(let D=0,B=V.length;D<B;D++)V[D]!==U[D]&&(s.disableVertexAttribArray(D),V[D]=0)}function S(U,V,D,B,z,$,O){O===!0?s.vertexAttribIPointer(U,V,D,z,$):s.vertexAttribPointer(U,V,D,B,z,$)}function y(U,V,D,B){v();let z=B.attributes,$=D.getAttributes(),O=V.defaultAttributeValues;for(let q in $){let W=$[q];if(W.location>=0){let F=z[q];if(F===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(F=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(F=U.instanceColor)),F!==void 0){let Q=F.normalized,Z=F.itemSize,ht=t.get(F);if(ht===void 0)continue;let X=ht.buffer,at=ht.type,yt=ht.bytesPerElement,At=at===s.INT||at===s.UNSIGNED_INT||F.gpuType===Ks;if(F.isInterleavedBufferAttribute){let ot=F.data,Ut=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,xe=F.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Ft=0;Ft<W.locationSize;Ft++)m(W.location+Ft,ot.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ft=0;Ft<W.locationSize;Ft++)g(W.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,X);for(let Ft=0;Ft<W.locationSize;Ft++)S(W.location+Ft,Z/W.locationSize,at,Q,Ut*yt,(xe+Z/W.locationSize*Ft)*yt,At)}else{if(F.isInstancedBufferAttribute){for(let ot=0;ot<W.locationSize;ot++)m(W.location+ot,F.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ot=0;ot<W.locationSize;ot++)g(W.location+ot);s.bindBuffer(s.ARRAY_BUFFER,X);for(let ot=0;ot<W.locationSize;ot++)S(W.location+ot,Z/W.locationSize,at,Q,Z*yt,Z/W.locationSize*ot*yt,At)}}else if(O!==void 0){let Q=O[q];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(W.location,Q);break;case 3:s.vertexAttrib3fv(W.location,Q);break;case 4:s.vertexAttrib4fv(W.location,Q);break;default:s.vertexAttrib1fv(W.location,Q)}}}}_()}function E(){I();for(let U in i){let V=i[U];for(let D in V){let B=V[D];for(let z in B){let $=B[z];for(let O in $)h($[O].object),delete $[O];delete B[z]}}delete i[U]}}function M(U){if(i[U.id]===void 0)return;let V=i[U.id];for(let D in V){let B=V[D];for(let z in B){let $=B[z];for(let O in $)h($[O].object),delete $[O];delete B[z]}}delete i[U.id]}function x(U){for(let V in i){let D=i[V];for(let B in D){let z=D[B];if(z[U.id]===void 0)continue;let $=z[U.id];for(let O in $)h($[O].object),delete $[O];delete z[U.id]}}}function T(U){for(let V in i){let D=i[V],B=U.isInstancedMesh===!0?U.id:0,z=D[B];if(z!==void 0){for(let $ in z){let O=z[$];for(let q in O)h(O[q].object),delete O[q];delete z[$]}delete D[B],Object.keys(D).length===0&&delete i[V]}}}function I(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function Sv(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function bv(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==ti&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===ge&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==oi&&x!==pi&&!T&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:M}}function wv(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Ke,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!n||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,S=_*4,y=m.clippingState||null;l.value=y,y=h(p,f,S,d);for(let E=0;E!==S;++E)y[E]=e[E];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,y=d;S!==v;++S,y+=4)a.copy(u[S]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Iv(){return ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Pv(){return ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Lv(){return ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Dv(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ta||d===ea)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new fs(p.height);return v.fromEquirectangularTexture(s,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===ta||d===ea,v=d===vn||d===zn;if(p||v){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new tr(s)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new tr(s)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===ta?f.mapping=vn:d===ea&&(f.mapping=zn),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Nv(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Xi("WebGLRenderer: "+i+" extension not supported."),n}}}function Uv(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)t.update(v[g],s.ARRAY_BUFFER)}function u(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,S=g.count>=65535?Lr:Pr,y=new S(Math.ceil(_/3)*6,1),E=y.array;if(v!==null){let x=v.array;m=v.version;for(let T=0,I=0;T<_;T+=3){let R=x[T+0],U=x[T+1],V=x[T+2];E[I++]=R,E[I++]=U,E[I++]=U,E[I++]=V,E[I++]=V,E[I++]=R}}else{m=g.version;for(let x=0,T=0;x<_;x+=3){let I=x+0,R=x+1,U=x+2;E[T++]=I,E[T++]=R,E[T++]=R,E[T++]=U,E[T++]=U,E[T++]=I}}y.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,y)}function f(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in n){let v=n[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Fv(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let v=0;for(let g=0;g<d;g++)v+=f[g];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ov(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Bv(s,t,e){let i=new WeakMap,n=new ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let I=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),v===!0&&(S=3);let y=o.attributes.position.count*S,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*E*4*u),x=new Cn(M,y,E,u);x.type=pi,x.needsUpdate=!0;let T=S*4;for(let R=0;R<u;R++){let U=g[R],V=m[R],D=_[R],B=y*E*4*R;for(let z=0;z<U.count;z++){let $=z*T;d===!0&&(n.fromBufferAttribute(U,z),M[B+$+0]=n.x,M[B+$+1]=n.y,M[B+$+2]=n.z,M[B+$+3]=0),p===!0&&(n.fromBufferAttribute(V,z),M[B+$+4]=n.x,M[B+$+5]=n.y,M[B+$+6]=n.z,M[B+$+7]=0),v===!0&&(n.fromBufferAttribute(D,z),M[B+$+8]=n.x,M[B+$+9]=n.y,M[B+$+10]=n.z,M[B+$+11]=D.itemSize===4?n.w:1)}}f={count:u,texture:x,size:new it(y,E)},i.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function zv(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function Hv(s,t,e,i,n,r){let a=new me(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ai;h.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ke([0,2,0,0,2,0],2));let u=new Nn({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new oe(h,u),d=new rs(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,_=null,S=[],y=!1,E=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let T=0;T<S.length;T++){let I=S[T];I.setSize&&I.setSize(M,x)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let x=a.width,T=a.height;S.length>0&&o===null&&(o=new me(x,T,{type:ge,depthBuffer:!1,stencilBuffer:!1}),l=new me(x,T,{type:ge,depthBuffer:!1,stencilBuffer:!1}));let I=n===!0&&S.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new ui(x,T),r===!0&&(c.format=nn,c.type=ls)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<S.length;R++){let U=S[R];U.setSize&&U.setSize(x,T),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(M,x){if(g||M.toneMapping===en&&S.length===0)return!1;if(_=x,x!==null){let T=x.width,I=x.height;(a.width!==T||a.height!==I)&&this.setSize(T,I)}return y===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=en,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,g=!0;let x=performance.now(),T=(x-E)/1e3;E=x;let I=a,R=o;for(let U=0;U<S.length;U++){let V=S[U];V.enabled!==!1&&(V.render(M,R,I,T),V.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,u.defines={},ae.getTransfer(p)===de&&(u.defines.SRGB_TRANSFER="");let U=kv[v];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(_),M.render(f,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function nr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=yf[n];if(r===void 0&&(r=new Float32Array(n),yf[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ve(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ge(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function kl(s,t){let e=Mf[t];e===void 0&&(e=new Int32Array(t),Mf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Vv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Gv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2fv(this.addr,t),Ge(e,t)}}function Wv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;s.uniform3fv(this.addr,t),Ge(e,t)}}function Xv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4fv(this.addr,t),Ge(e,t)}}function qv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;wf.set(i),s.uniformMatrix2fv(this.addr,!1,wf),Ge(e,i)}}function Yv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;bf.set(i),s.uniformMatrix3fv(this.addr,!1,bf),Ge(e,i)}}function $v(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;Sf.set(i),s.uniformMatrix4fv(this.addr,!1,Sf),Ge(e,i)}}function Zv(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Jv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2iv(this.addr,t),Ge(e,t)}}function Kv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3iv(this.addr,t),Ge(e,t)}}function jv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4iv(this.addr,t),Ge(e,t)}}function Qv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function t_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2uiv(this.addr,t),Ge(e,t)}}function e_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3uiv(this.addr,t),Ge(e,t)}}function i_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4uiv(this.addr,t),Ge(e,t)}}function Hl(s){return s.version===0&&(s.compareFunction=Ah,s.needsUpdate=!0),s}function n_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Hl(Vf):r=Hf,e.setTexture2D(t||r,n)}function s_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Xf,n)}function r_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Hl(Gf):r=qf,e.setTextureCube(t||r,n)}function a_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Wf,n)}function o_(s){switch(s){case 5126:return Vv;case 35664:return Gv;case 35665:return Wv;case 35666:return Xv;case 35674:return qv;case 35675:return Yv;case 35676:return $v;case 5124:case 35670:return Zv;case 35667:case 35671:return Jv;case 35668:case 35672:return Kv;case 35669:case 35673:return jv;case 5125:return Qv;case 36294:return t_;case 36295:return e_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return a_}}function l_(s,t){s.uniform1fv(this.addr,t)}function c_(s,t){let e=nr(t,this.size,2);s.uniform2fv(this.addr,e)}function h_(s,t){let e=nr(t,this.size,3);s.uniform3fv(this.addr,e)}function u_(s,t){let e=nr(t,this.size,4);s.uniform4fv(this.addr,e)}function d_(s,t){let e=nr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function f_(s,t){let e=nr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function p_(s,t){let e=nr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function m_(s,t){s.uniform1iv(this.addr,t)}function g_(s,t){s.uniform2iv(this.addr,t)}function x_(s,t){s.uniform3iv(this.addr,t)}function v_(s,t){s.uniform4iv(this.addr,t)}function __(s,t){s.uniform1uiv(this.addr,t)}function y_(s,t){s.uniform2uiv(this.addr,t)}function M_(s,t){s.uniform3uiv(this.addr,t)}function S_(s,t){s.uniform4uiv(this.addr,t)}function b_(s,t,e){let i=this.cache,n=t.length,r=kl(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),Ge(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Hl(Vf):a=Hf;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function w_(s,t,e){let i=this.cache,n=t.length,r=kl(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),Ge(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Xf,r[a])}function E_(s,t,e){let i=this.cache,n=t.length,r=kl(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),Ge(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Hl(Gf):a=qf;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function T_(s,t,e){let i=this.cache,n=t.length,r=kl(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),Ge(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Wf,r[a])}function A_(s){switch(s){case 5126:return l_;case 35664:return c_;case 35665:return h_;case 35666:return u_;case 35674:return d_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return v_;case 5125:return __;case 36294:return y_;case 36295:return M_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return T_}}function Ef(s,t){s.seq.push(t),s.map[t.id]=t}function R_(s,t,e){let i=s.name,n=i.length;for(Uh.lastIndex=0;;){let r=Uh.exec(i),a=Uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Ef(e,c===void 0?new Bh(o,s,t):new zh(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new kh(o),Ef(e,u)),e=u}}}function Tf(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}function P_(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function L_(s){ae._getMatrix(Af,ae.workingColorSpace,s);let t=`mat3( ${Af.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(s)){case Ar:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Rf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+P_(s.getShaderSource(t),o)}else return r}function D_(s,t){let e=L_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function U_(s,t){let e=N_[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function F_(){ae.getLuminanceCoefficients(Ol);let s=Ol.x.toFixed(4),t=Ol.y.toFixed(4),e=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function B_(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function z_(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ha(s){return s!==""}function Cf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function If(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Hh(s){return s.replace(k_,H_)}function H_(s,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hh(e)}function Pf(s){return s.replace(V_,G_)}function G_(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Lf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function X_(s){return W_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Y_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":q_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Z_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":$_[s.combine]||"ENVMAP_BLENDING_NONE"}function J_(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=X_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Y_(e),u=Z_(e),f=O_(e),d=B_(r),p=n.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ha).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ha).join(`
`),g.length>0&&(g+=`
`)):(v=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),g=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==en?"#define TONE_MAPPING":"",e.toneMapping!==en?Zt.tonemapping_pars_fragment:"",e.toneMapping!==en?U_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,D_("linearToOutputTexel",e.outputColorSpace),F_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),a=Hh(a),a=Cf(a,e),a=If(a,e),o=Hh(o),o=Cf(o,e),o=If(o,e),a=Pf(a),o=Pf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===us?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===us?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+a,S=m+g+o,y=Tf(n,n.VERTEX_SHADER,_),E=Tf(n,n.FRAGMENT_SHADER,S);n.attachShader(p,y),n.attachShader(p,E),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function M(R){if(s.debug.checkShaderErrors){let U=n.getProgramInfoLog(p)||"",V=n.getShaderInfoLog(y)||"",D=n.getShaderInfoLog(E)||"",B=U.trim(),z=V.trim(),$=D.trim(),O=!0,q=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,y,E);else{let W=Rf(n,y,"vertex"),F=Rf(n,E,"fragment");zt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+W+`
`+F)}else B!==""?Ht("WebGLProgram: Program Info Log:",B):(z===""||$==="")&&(q=!1);q&&(R.diagnostics={runnable:O,programLog:B,vertexShader:{log:z,prefix:v},fragmentShader:{log:$,prefix:g}})}n.deleteShader(y),n.deleteShader(E),x=new Qs(n,p),T=z_(n,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(p,C_)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}function j_(s){return s===kn||s===aa||s===oa}function Q_(s,t,e,i,n,r){let a=new Hs,o=new Vh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,T,I,R,U,V){let D=R.fog,B=U.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=t.get(x.envMap||z,$),q=f[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Ht("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let F=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Q=F!==void 0?F.length:0,Z=0;B.morphAttributes.position!==void 0&&(Z=1),B.morphAttributes.normal!==void 0&&(Z=2),B.morphAttributes.color!==void 0&&(Z=3);let ht,X,at,yt;if(q){let bt=rn[q];ht=bt.vertexShader,X=bt.fragmentShader}else{ht=x.vertexShader,X=x.fragmentShader;let bt=o.getVertexShaderStage(x),$t=o.getFragmentShaderStage(x);o.update(x,bt,$t),at=bt.id,yt=$t.id}let At=s.getRenderTarget(),ot=s.state.buffers.depth.getReversed(),Ut=U.isInstancedMesh===!0,xe=U.isBatchedMesh===!0,Ft=!!x.map,Jt=!!x.matcap,le=!!O,et=le&&O.isPMREMTexture===!0,ft=!!x.aoMap,ct=!!x.lightMap,Rt=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,qt=!!x.displacementMap,Nt=!!x.emissiveMap,Qt=!!x.metalnessMap,se=!!x.roughnessMap,he=x.anisotropy>0,L=x.clearcoat>0,Ue=x.diffuseRoughness>0,te=x.dispersion>0,ve=x.retroreflectivity>0,ut=x.iridescence>0,Ae=x.sheen>0,Bt=x.transmission>0,Wt=he&&!!x.anisotropyMap,A=L&&!!x.clearcoatMap,b=L&&!!x.clearcoatNormalMap,k=L&&!!x.clearcoatRoughnessMap,nt=Ue&&!!x.diffuseRoughnessMap,tt=ut&&!!x.iridescenceMap,dt=ut&&!!x.iridescenceThicknessMap,mt=Ae&&!!x.sheenColorMap,K=Ae&&!!x.sheenRoughnessMap,j=!!x.specularMap,pt=!!x.specularColorMap,Ct=!!x.specularIntensityMap,C=Bt&&!!x.transmissionMap,J=Bt&&!!x.thicknessMap,st=!!x.gradientMap,lt=!!x.alphaMap,_t=x.alphaTest>0,St=!!x.alphaHash,Vt=!!x.extensions,rt=en;x.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(rt=s.toneMapping);let Yt=et?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Dt={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:ht,fragmentShader:X,defines:x.defines,customVertexShaderID:at,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:xe,batchingColor:xe&&U._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&U.instanceColor!==null,instancingMorph:Ut&&U.morphTexture!==null,outputColorSpace:At===null?s.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ft,matcap:Jt,envMap:le,envMapMode:le&&O.mapping,envMapPMREM:et,envMapMaxLod:et?Yt.length-1:null,envMapSize:et?Yt[0].width:null,aoMap:ft,lightMap:ct,bumpMap:Rt,normalMap:vt,displacementMap:qt,emissiveMap:Nt,normalMapObjectSpace:vt&&x.normalMapType===$d,normalMapTangentSpace:vt&&x.normalMapType===Ll,packedNormalMap:vt&&x.normalMapType===Ll&&j_(x.normalMap.format),metalnessMap:Qt,roughnessMap:se,anisotropy:he,anisotropyMap:Wt,clearcoat:L,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:Ue,diffuseRoughnessMap:nt,dispersion:te,retroreflection:ve,iridescence:ut,iridescenceMap:tt,iridescenceThicknessMap:dt,sheen:Ae,sheenColorMap:mt,sheenRoughnessMap:K,specularMap:j,specularColorMap:pt,specularIntensityMap:Ct,transmission:Bt,transmissionMap:C,thicknessMap:J,gradientMap:st,opaque:x.transparent===!1&&x.blending===Zs&&x.alphaToCoverage===!1,alphaMap:lt,alphaTest:_t,alphaHash:St,combine:x.combine,mapUv:Ft&&d(x.map.channel),aoMapUv:ft&&d(x.aoMap.channel),lightMapUv:ct&&d(x.lightMap.channel),bumpMapUv:Rt&&d(x.bumpMap.channel),normalMapUv:vt&&d(x.normalMap.channel),displacementMapUv:qt&&d(x.displacementMap.channel),emissiveMapUv:Nt&&d(x.emissiveMap.channel),metalnessMapUv:Qt&&d(x.metalnessMap.channel),roughnessMapUv:se&&d(x.roughnessMap.channel),anisotropyMapUv:Wt&&d(x.anisotropyMap.channel),clearcoatMapUv:A&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(x.sheenRoughnessMap.channel),specularMapUv:j&&d(x.specularMap.channel),specularColorMapUv:pt&&d(x.specularColorMap.channel),specularIntensityMapUv:Ct&&d(x.specularIntensityMap.channel),transmissionMapUv:C&&d(x.transmissionMap.channel),thicknessMapUv:J&&d(x.thicknessMap.channel),alphaMapUv:lt&&d(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(vt||he),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Ft||lt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Z,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,decodeVideoTexture:Ft&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===de,decodeVideoTextureEmissive:Nt&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===de,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Be,flipSided:x.side===fi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function v(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(T,x),m(T,x)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function m(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let T=f[x.type],I;if(T){let R=rn[T];I=ff.clone(R.uniforms)}else I=x.uniforms;return I}function S(x,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new J_(s,T,x,n),c.push(I),h.set(T,I)),I}function y(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:M}}function ty(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function ey(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Df(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Nf(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,v,g,m){let _=s[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},s[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=g,_.group=m),t++,_}function l(f,d,p,v,g,m,_){_.reversedDepth===!0&&(g=-g);let S=o(f,d,p,v,g,m);p.transmission>0?i.push(S):p.transparent===!0?n.push(S):e.push(S)}function c(f,d,p,v,g,m){let _=o(f,d,p,v,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?n.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||ey),i.length>1&&i.sort(d||Df),n.length>1&&n.sort(d||Df)}function u(){for(let f=t,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function iy(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Nf,s.set(i,[a])):n>=r.length?(a=new Nf,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function ny(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new jt};break;case"SpotLight":e={position:new N,direction:new N,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function sy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function ay(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function oy(s){let t=new ny,e=sy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new N,r=new kt,a=new kt;function o(c){let h=0,u=0,f=0,d=0,p=0,v=0,g=0,m=0,_=0,S=0,y=0,E=0,M=0,x=0,T=0,I=0;c.sort(ay);for(let U=0,V=c.length;U<V;U++){let D=c[U],B=D.color,z=D.intensity,$=D.distance,O=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===kn?O=D.shadow.map.texture:O=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=B.r*z,u+=B.g*z,f+=B.b*z;else if(D.isSunLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,F=e.get(D);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=F,i.sunShadowMap[p]=O;let Q=W.getViewportCount();for(let Z=0;Z<Q;Z++)i.sunShadowMatrix[v+Z]=W.getMatrix(Z),i.sunShadowCascade[v+Z]=W._cascadeData[Z];v+=Q,p++}i.sun[d]=q,d++}else if(D.isDirectionalLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,F=e.get(D);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,i.directionalShadow[g]=F,i.directionalShadowMap[g]=O,i.directionalShadowMatrix[g]=D.shadow.matrix,E++}i.directional[g]=q,g++}else if(D.isSpotLight){let q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(B).multiplyScalar(z),q.distance=$,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[_]=q;let W=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,W.updateMatrices(D),D.castShadow&&I++),i.spotLightMatrix[_]=W.matrix,D.castShadow){let F=e.get(D);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,i.spotShadow[_]=F,i.spotShadowMap[_]=O,x++}_++}else if(D.isRectAreaLight){let q=t.get(D);q.color.copy(B).multiplyScalar(z),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[S]=q,S++}else if(D.isPointLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let W=D.shadow,F=e.get(D);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,F.shadowCameraNear=W.camera.near,F.shadowCameraFar=W.camera.far,i.pointShadow[m]=F,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=D.shadow.matrix,M++}i.point[m]=q,m++}else if(D.isHemisphereLight){let q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(z),q.groundColor.copy(D.groundColor).multiplyScalar(z),i.hemi[y]=q,y++}}S>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==S||R.hemiLength!==y||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==T)&&(i.sun.length=d,i.directional.length=g,i.spot.length=_,i.rectArea.length=S,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=g,R.pointLength=m,R.spotLength=_,R.rectAreaLength=S,R.hemiLength=y,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=T,i.version=ry++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let y=c[_];if(y.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),f++}else if(y.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Uf(s){let t=new oy(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ly(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Uf(s),t.set(n,[o])):r>=a.length?(o=new Uf(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function fy(s,t,e){let i=new ji,n=new it,r=new it,a=new ne,o=new Do,l=new No,c={},h=e.maxTextureSize,u={[tn]:fi,[fi]:tn,[Be]:Be},f=new Se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:cy,fragmentShader:hy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ai;p.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new oe(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let m=this.type;this.render=function(M,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Rd&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);let I=s.getRenderTarget(),R=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),V=s.state;V.setBlending(as),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let D=m!==this.type;D&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(z=>z.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,z=M.length;B<z;B++){let $=M[B],O=$.shadow;if(O===void 0){Ht("WebGLShadowMap:",$,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let q=O.getFrameExtents();n.multiply(q),r.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/q.x),n.x=r.x*q.x,O.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/q.y),n.y=r.y*q.y,O.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||D===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===$s){if($.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new me(n.x,n.y,{format:kn,type:ge,minFilter:ie,magFilter:ie,generateMipmaps:!1}),O.map.texture.name=$.name+".shadowMap",O.map.depthTexture=new ui(n.x,n.y,pi),O.map.depthTexture.name=$.name+".shadowMapDepth",O.map.depthTexture.format=Yi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=fe,O.map.depthTexture.magFilter=fe}else $.isPointLight?(O.map=new fs(n.x),O.map.depthTexture=new Ur(n.x,Qe)):(O.map=new me(n.x,n.y),O.map.depthTexture=new ui(n.x,n.y,Qe)),O.map.depthTexture.name=$.name+".shadowMap",O.map.depthTexture.format=Yi,this.type===Kr?(O.map.depthTexture.compareFunction=W?Th:la,O.map.depthTexture.minFilter=ie,O.map.depthTexture.magFilter=ie):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=fe,O.map.depthTexture.magFilter=fe);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);let F=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();$.isPointLight!==!0&&O.updateMatrices($,T);let Q=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:T.layers;for(let Z=0;Z<F;Z++){let ht=O.getCamera(Z);if($.isPointLight){let X=O.camera,at=O.matrix,yt=$.distance||X.far;yt!==X.far&&(X.far=yt,X.updateProjectionMatrix()),ca.setFromMatrixPosition($.matrixWorld),X.position.copy(ca),Fh.copy(X.position),Fh.add(uy[Z]),X.up.copy(dy[Z]),X.lookAt(Fh),X.updateMatrixWorld(),at.makeTranslation(-ca.x,-ca.y,-ca.z),Ff.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Ff,X.coordinateSystem,X.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,Z),s.clear();else{Z===0&&(s.setRenderTarget(O.map),s.clear());let X=O.getViewport(Z);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),V.viewport(a)}i=O.getFrustum(Z),y(x,T,ht,$,Q,this.type)}O.isPointLightShadow!==!0&&this.type===$s&&_(O,T),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(I,R,U)};function _(M,x){let T=t.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new me(n.x,n.y,{format:kn,type:ge}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(x,null,T,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(x,null,T,d,v,null)}function S(M,x,T,I){let R=null,U=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)R=U;else if(R=T.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=R.uuid,D=x.uuid,B=c[V];B===void 0&&(B={},c[V]=B);let z=B[D];z===void 0&&(z=R.clone(),B[D]=z,x.addEventListener("dispose",E)),R=z}if(R.visible=x.visible,R.wireframe=x.wireframe,I===$s?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let V=s.properties.get(R);V.light=T}return R}function y(M,x,T,I,R,U){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===$s)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let B=t.update(M),z=M.material;if(Array.isArray(z)){let $=B.groups;for(let O=0,q=$.length;O<q;O++){let W=$[O],F=z[W.materialIndex];if(F&&F.visible){let Q=S(M,F,I,U);M.onBeforeShadow(s,M,x,T,B,Q,W),s.renderBufferDirect(T,null,B,Q,M,W),M.onAfterShadow(s,M,x,T,B,Q,W)}}}else if(z.visible){let $=S(M,z,I,U);M.onBeforeShadow(s,M,x,T,B,$,null),s.renderBufferDirect(T,null,B,$,M,null),M.onAfterShadow(s,M,x,T,B,$,null)}}let D=M.children;for(let B=0,z=D.length;B<z;B++)y(D[B],x,T,I,R,U)}function E(M){M.target.removeEventListener("dispose",E);for(let T in c){let I=c[T],R=M.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function py(s,t){function e(){let C=!1,J=new ne,st=null,lt=new ne(0,0,0,0);return{setMask:function(_t){st!==_t&&!C&&(s.colorMask(_t,_t,_t,_t),st=_t)},setLocked:function(_t){C=_t},setClear:function(_t,St,Vt,rt,Yt){Yt===!0&&(_t*=rt,St*=rt,Vt*=rt),J.set(_t,St,Vt,rt),lt.equals(J)===!1&&(s.clearColor(_t,St,Vt,rt),lt.copy(J))},reset:function(){C=!1,st=null,lt.set(-1,0,0,0)}}}function i(){let C=!1,J=!1,st=null,lt=null,_t=null;return{setReversed:function(St){if(J!==St){let Vt=t.get("EXT_clip_control");St?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),J=St;let rt=_t;_t=null,this.setClear(rt)}},getReversed:function(){return J},setTest:function(St){St?ot(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(St){st!==St&&!C&&(s.depthMask(St),st=St)},setFunc:function(St){if(J&&(St=rf[St]),lt!==St){switch(St){case po:s.depthFunc(s.NEVER);break;case mo:s.depthFunc(s.ALWAYS);break;case go:s.depthFunc(s.LESS);break;case Us:s.depthFunc(s.LEQUAL);break;case xo:s.depthFunc(s.EQUAL);break;case vo:s.depthFunc(s.GEQUAL);break;case _o:s.depthFunc(s.GREATER);break;case yo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}lt=St}},setLocked:function(St){C=St},setClear:function(St){_t!==St&&(_t=St,J&&(St=1-St),s.clearDepth(St))},reset:function(){C=!1,st=null,lt=null,_t=null,J=!1}}}function n(){let C=!1,J=null,st=null,lt=null,_t=null,St=null,Vt=null,rt=null,Yt=null;return{setTest:function(Dt){C||(Dt?ot(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(Dt){J!==Dt&&!C&&(s.stencilMask(Dt),J=Dt)},setFunc:function(Dt,bt,$t){(st!==Dt||lt!==bt||_t!==$t)&&(s.stencilFunc(Dt,bt,$t),st=Dt,lt=bt,_t=$t)},setOp:function(Dt,bt,$t){(St!==Dt||Vt!==bt||rt!==$t)&&(s.stencilOp(Dt,bt,$t),St=Dt,Vt=bt,rt=$t)},setLocked:function(Dt){C=Dt},setClear:function(Dt){Yt!==Dt&&(s.clearStencil(Dt),Yt=Dt)},reset:function(){C=!1,J=null,st=null,lt=null,_t=null,St=null,Vt=null,rt=null,Yt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],v=null,g=!1,m=null,_=null,S=null,y=null,E=null,M=null,x=null,T=new jt(0,0,0),I=0,R=!1,U=null,V=null,D=null,B=null,z=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=q>=2);let F=null,Q={},Z=s.getParameter(s.SCISSOR_BOX),ht=s.getParameter(s.VIEWPORT),X=new ne().fromArray(Z),at=new ne().fromArray(ht);function yt(C,J,st,lt){let _t=new Uint8Array(4),St=s.createTexture();s.bindTexture(C,St),s.texParameteri(C,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(C,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<st;Vt++)C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,lt,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(J+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return St}let At={};At[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(s.DEPTH_TEST),a.setFunc(Us),vt(!1),qt(lh),ot(s.CULL_FACE),ct(as);function ot(C){h[C]!==!0&&(s.enable(C),h[C]=!0)}function Ut(C){h[C]!==!1&&(s.disable(C),h[C]=!1)}function xe(C,J){return C===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===J&&f[s.READ_FRAMEBUFFER]===J?!1:(s.bindFramebuffer(s.FRAMEBUFFER,J),f[s.DRAW_FRAMEBUFFER]=J,f[s.READ_FRAMEBUFFER]=J,!0):f[C]===J?!1:(s.bindFramebuffer(C,J),f[C]=J,!0)}function Ft(C){return C===s.FRAMEBUFFER&&(C=s.DRAW_FRAMEBUFFER),f[C]||null}function Jt(C,J){let st=p,lt=!1;if(C){st=d.get(J),st===void 0&&(st=[],d.set(J,st));let _t=C.textures;if(st.length!==_t.length||st[0]!==s.COLOR_ATTACHMENT0){for(let St=0,Vt=_t.length;St<Vt;St++)st[St]=s.COLOR_ATTACHMENT0+St;st.length=_t.length,lt=!0}}else st[0]!==s.BACK&&(st[0]=s.BACK,lt=!0);lt&&s.drawBuffers(st)}function le(C){return v!==C?(s.useProgram(C),v=C,!0):!1}let et={[os]:s.FUNC_ADD,[Cd]:s.FUNC_SUBTRACT,[Id]:s.FUNC_REVERSE_SUBTRACT};et[Pd]=s.MIN,et[Ld]=s.MAX;let ft={[$o]:s.ZERO,[jr]:s.ONE,[Dd]:s.SRC_COLOR,[dh]:s.SRC_ALPHA,[zd]:s.SRC_ALPHA_SATURATE,[Od]:s.DST_COLOR,[Ud]:s.DST_ALPHA,[Nd]:s.ONE_MINUS_SRC_COLOR,[Qr]:s.ONE_MINUS_SRC_ALPHA,[Bd]:s.ONE_MINUS_DST_COLOR,[Fd]:s.ONE_MINUS_DST_ALPHA,[kd]:s.CONSTANT_COLOR,[Hd]:s.ONE_MINUS_CONSTANT_COLOR,[Vd]:s.CONSTANT_ALPHA,[Gd]:s.ONE_MINUS_CONSTANT_ALPHA};function ct(C,J,st,lt,_t,St,Vt,rt,Yt,Dt){if(C===as){g===!0&&(Ut(s.BLEND),g=!1);return}if(g===!1&&(ot(s.BLEND),g=!0),C!==Yo){if(C!==m||Dt!==R){if((_!==os||E!==os)&&(s.blendEquation(s.FUNC_ADD),_=os,E=os),Dt)switch(C){case Zs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ch:s.blendFunc(s.ONE,s.ONE);break;case hh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case uh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:zt("WebGLState: Invalid blending: ",C);break}else switch(C){case Zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ch:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case hh:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",C);break}S=null,y=null,M=null,x=null,T.set(0,0,0),I=0,m=C,R=Dt}return}_t=_t||J,St=St||st,Vt=Vt||lt,(J!==_||_t!==E)&&(s.blendEquationSeparate(et[J],et[_t]),_=J,E=_t),(st!==S||lt!==y||St!==M||Vt!==x)&&(s.blendFuncSeparate(ft[st],ft[lt],ft[St],ft[Vt]),S=st,y=lt,M=St,x=Vt),(rt.equals(T)===!1||Yt!==I)&&(s.blendColor(rt.r,rt.g,rt.b,Yt),T.copy(rt),I=Yt),m=C,R=!1}function Rt(C,J){C.side===Be?Ut(s.CULL_FACE):ot(s.CULL_FACE);let st=C.side===fi;J&&(st=!st),vt(st),C.blending===Zs&&C.transparent===!1?ct(as):ct(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let lt=C.stencilWrite;o.setTest(lt),lt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Qt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function vt(C){U!==C&&(C?s.frontFace(s.CW):s.frontFace(s.CCW),U=C)}function qt(C){C!==Td?(ot(s.CULL_FACE),C!==V&&(C===lh?s.cullFace(s.BACK):C===Ad?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),V=C}function Nt(C){C!==D&&(O&&s.lineWidth(C),D=C)}function Qt(C,J,st){C?(ot(s.POLYGON_OFFSET_FILL),(B!==J||z!==st)&&(B=J,z=st,a.getReversed()&&(J=-J,st=-st),s.polygonOffset(J,st))):Ut(s.POLYGON_OFFSET_FILL)}function se(C){C?ot(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function he(C){C===void 0&&(C=s.TEXTURE0+$-1),F!==C&&(s.activeTexture(C),F=C)}function L(C,J,st){st===void 0&&(F===null?st=s.TEXTURE0+$-1:st=F);let lt=Q[st];lt===void 0&&(lt={type:void 0,texture:void 0},Q[st]=lt),(lt.type!==C||lt.texture!==J)&&(F!==st&&(s.activeTexture(st),F=st),s.bindTexture(C,J||At[C]),lt.type=C,lt.texture=J)}function Ue(){let C=Q[F];C!==void 0&&C.type!==void 0&&(s.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function te(){try{s.compressedTexImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function ve(){try{s.compressedTexImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function ut(){try{s.texSubImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function Ae(){try{s.texSubImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function Bt(){try{s.compressedTexSubImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function Wt(){try{s.compressedTexSubImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function A(){try{s.texStorage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function b(){try{s.texStorage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function k(){try{s.texImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function nt(){try{s.texImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function tt(C){return u[C]!==void 0?u[C]:s.getParameter(C)}function dt(C,J){u[C]!==J&&(s.pixelStorei(C,J),u[C]=J)}function mt(C){X.equals(C)===!1&&(s.scissor(C.x,C.y,C.z,C.w),X.copy(C))}function K(C){at.equals(C)===!1&&(s.viewport(C.x,C.y,C.z,C.w),at.copy(C))}function j(C,J){let st=c.get(J);st===void 0&&(st=new WeakMap,c.set(J,st));let lt=st.get(C);lt===void 0&&(lt=s.getUniformBlockIndex(J,C.name),s.uniformBlockBinding(J,lt,lt),st.set(C,lt))}function pt(C,J,st){let _t=c.get(J).get(C);l[_t]!==st&&(s.bindBufferBase(s.UNIFORM_BUFFER,_t,st),l[_t]=st)}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},F=null,Q={},f={},l={},d=new WeakMap,p=[],v=null,g=!1,m=null,_=null,S=null,y=null,E=null,M=null,x=null,T=new jt(0,0,0),I=0,R=!1,U=null,V=null,D=null,B=null,z=null,X.set(0,0,s.canvas.width,s.canvas.height),at.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:Ut,bindFramebuffer:xe,getBoundFramebuffer:Ft,drawBuffers:Jt,useProgram:le,setBlending:ct,setMaterial:Rt,setFlipSided:vt,setCullFace:qt,setLineWidth:Nt,setPolygonOffset:Qt,setScissorTest:se,activeTexture:he,bindTexture:L,unbindTexture:Ue,compressedTexImage2D:te,compressedTexImage3D:ve,texImage2D:k,texImage3D:nt,pixelStorei:dt,getParameter:tt,updateUBOMapping:j,uniformBlockBinding:pt,texStorage2D:A,texStorage3D:b,texSubImage2D:ut,texSubImage3D:Ae,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Wt,scissor:mt,viewport:K,reset:Ct}}function my(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return g?new OffscreenCanvas(A,b):Os("canvas")}function _(A,b,k){let nt=1,tt=Wt(A);if((tt.width>k||tt.height>k)&&(nt=k/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let dt=Math.floor(nt*tt.width),mt=Math.floor(nt*tt.height);f===void 0&&(f=m(dt,mt));let K=b?m(dt,mt):f;return K.width=dt,K.height=mt,K.getContext("2d").drawImage(A,0,0,dt,mt),Ht("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+dt+"x"+mt+")."),K}else return"data"in A&&Ht("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function S(A){return A.type===pi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){s.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(A,b,k,nt,tt,dt=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let mt;nt&&(mt=t.get("EXT_texture_norm16"),mt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===s.RED&&(k===s.FLOAT&&(K=s.R32F),k===s.HALF_FLOAT&&(K=s.R16F),k===s.UNSIGNED_BYTE&&(K=s.R8),k===s.UNSIGNED_SHORT&&mt&&(K=mt.R16_EXT),k===s.SHORT&&mt&&(K=mt.R16_SNORM_EXT)),b===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.R8UI),k===s.UNSIGNED_SHORT&&(K=s.R16UI),k===s.UNSIGNED_INT&&(K=s.R32UI),k===s.BYTE&&(K=s.R8I),k===s.SHORT&&(K=s.R16I),k===s.INT&&(K=s.R32I)),b===s.RG&&(k===s.FLOAT&&(K=s.RG32F),k===s.HALF_FLOAT&&(K=s.RG16F),k===s.UNSIGNED_BYTE&&(K=s.RG8),k===s.UNSIGNED_SHORT&&mt&&(K=mt.RG16_EXT),k===s.SHORT&&mt&&(K=mt.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RG8UI),k===s.UNSIGNED_SHORT&&(K=s.RG16UI),k===s.UNSIGNED_INT&&(K=s.RG32UI),k===s.BYTE&&(K=s.RG8I),k===s.SHORT&&(K=s.RG16I),k===s.INT&&(K=s.RG32I)),b===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGB8UI),k===s.UNSIGNED_SHORT&&(K=s.RGB16UI),k===s.UNSIGNED_INT&&(K=s.RGB32UI),k===s.BYTE&&(K=s.RGB8I),k===s.SHORT&&(K=s.RGB16I),k===s.INT&&(K=s.RGB32I)),b===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),k===s.UNSIGNED_INT&&(K=s.RGBA32UI),k===s.BYTE&&(K=s.RGBA8I),k===s.SHORT&&(K=s.RGBA16I),k===s.INT&&(K=s.RGBA32I)),b===s.RGB&&(k===s.UNSIGNED_SHORT&&mt&&(K=mt.RGB16_EXT),k===s.SHORT&&mt&&(K=mt.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),b===s.RGBA){let j=dt?Ar:ae.getTransfer(tt);k===s.FLOAT&&(K=s.RGBA32F),k===s.HALF_FLOAT&&(K=s.RGBA16F),k===s.UNSIGNED_BYTE&&(K=j===de?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&mt&&(K=mt.RGBA16_EXT),k===s.SHORT&&mt&&(K=mt.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(A,b){let k;return A?b===null||b===Qe||b===ls?k=s.DEPTH24_STENCIL8:b===pi?k=s.DEPTH32F_STENCIL8:b===Js&&(k=s.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Qe||b===ls?k=s.DEPTH_COMPONENT24:b===pi?k=s.DEPTH_COMPONENT32F:b===Js&&(k=s.DEPTH_COMPONENT16),k}function T(A,b){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==fe&&A.minFilter!==ie?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function I(A){let b=new WeakRef(A);i.get(A).__ref=b,p.add(b),v.register(A,b,b)}function R(A){let b=i.get(A).__ref;b!==void 0&&(p.delete(b),v.unregister(b))}function U(A){D(A.target)}function V(A){B(A.target)}function D(A){A.removeEventListener("dispose",U),R(A),$(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function B(A){A.removeEventListener("dispose",V),R(A),q(A)}function z(){for(let A of p){let b=A.deref();b!==void 0&&(b.isRenderTarget===!0?B(b):D(b))}p.clear(),u.clear()}function $(A){let b=i.get(A);if(b.__webglInit===void 0)return;let k=A.source,nt=d.get(k);if(nt){let tt=nt[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&O(A),Object.keys(nt).length===0&&d.delete(k)}i.remove(A)}function O(A){let b=i.get(A);s.deleteTexture(b.__webglTexture);let k=A.source,nt=d.get(k);delete nt[b.__cacheKey],a.memory.textures--}function q(A){let b=i.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&D(k),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let dt=0;dt<b.__webglFramebuffer[tt].length;dt++)s.deleteFramebuffer(b.__webglFramebuffer[tt][dt]);else s.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)s.deleteFramebuffer(b.__webglFramebuffer[tt]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let nt=A.textures;for(let tt=0,dt=nt.length;tt<dt;tt++){let mt=i.get(nt[tt]);mt.__webglTexture&&(s.deleteTexture(mt.__webglTexture),a.memory.textures--),i.remove(nt[tt])}i.remove(A)}let W=0;function F(){W=0}function Q(){return W}function Z(A){W=A}function ht(){let A=W;return A>=n.maxTextures&&Ht("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,A}function X(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function at(A,b){let k=i.get(A);if(A.isVideoTexture&&Ae(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let nt=A.image;if(nt===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(k,A,b);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+b)}function yt(A,b){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){ct(k,A,b);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+b)}function At(A,b){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){ct(k,A,b);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+b)}function ot(A,b){let k=i.get(A);if(A.version>0&&k.__version!==A.version){Rt(k,A,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+b)}let Ut={[Rn]:s.REPEAT,[Ai]:s.CLAMP_TO_EDGE,[Mo]:s.MIRRORED_REPEAT},xe={[fe]:s.NEAREST,[Jo]:s.NEAREST_MIPMAP_NEAREST,[Mh]:s.NEAREST_MIPMAP_LINEAR,[ie]:s.LINEAR,[qd]:s.LINEAR_MIPMAP_NEAREST,[Bi]:s.LINEAR_MIPMAP_LINEAR},Ft={[Jd]:s.NEVER,[Ah]:s.ALWAYS,[Kd]:s.LESS,[la]:s.LEQUAL,[jd]:s.EQUAL,[Th]:s.GEQUAL,[Qd]:s.GREATER,[tf]:s.NOTEQUAL};function Jt(A,b){let k=b.magFilter,nt=b.minFilter;if(b.type===pi&&b.format!==Yi&&b.format!==nn&&t.has("OES_texture_float_linear")===!1&&((k!==fe||nt!==fe&&nt!==Jo)&&Xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=fe,nt=nt!==fe&&nt!==ie&&b.mipmaps.length>0?Jo:fe),s.texParameteri(A,s.TEXTURE_WRAP_S,Ut[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Ut[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Ut[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,xe[k]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,xe[nt]),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Ft[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===fe||b.minFilter!==Mh&&b.minFilter!==Bi||b.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function le(A,b){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",U),I(b));let nt=b.source,tt=d.get(nt);tt===void 0&&(tt={},d.set(nt,tt));let dt=X(b);if(dt!==A.__cacheKey){tt[dt]===void 0&&(tt[dt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),tt[dt].usedTimes++;let mt=tt[A.__cacheKey];mt!==void 0&&(tt[A.__cacheKey].usedTimes--,mt.usedTimes===0&&O(b)),A.__cacheKey=dt,A.__webglTexture=tt[dt].texture}return k}function et(A,b,k){return Math.floor(Math.floor(A/k)/b)}function ft(A,b,k,nt){let dt=A.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,k,nt,b.data);else{dt.sort((Ct,C)=>Ct.start-C.start);let mt=0;for(let Ct=1;Ct<dt.length;Ct++){let C=dt[mt],J=dt[Ct],st=C.start+C.count,lt=et(J.start,b.width,4),_t=et(C.start,b.width,4);J.start<=st+1&&lt===_t&&et(J.start+J.count-1,b.width,4)===lt?C.count=Math.max(C.count,J.start+J.count-C.start):(++mt,dt[mt]=J)}dt.length=mt+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),j=e.getParameter(s.UNPACK_SKIP_PIXELS),pt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Ct=0,C=dt.length;Ct<C;Ct++){let J=dt[Ct],st=Math.floor(J.start/4),lt=Math.ceil(J.count/4),_t=st%b.width,St=Math.floor(st/b.width),Vt=lt,rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(s.UNPACK_SKIP_ROWS,St),e.texSubImage2D(s.TEXTURE_2D,0,_t,St,Vt,rt,k,nt,b.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,j),e.pixelStorei(s.UNPACK_SKIP_ROWS,pt)}}function ct(A,b,k){let nt=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(nt=s.TEXTURE_3D);let tt=le(A,b),dt=b.source;e.bindTexture(nt,A.__webglTexture,s.TEXTURE0+k);let mt=i.get(dt);if(dt.version!==mt.__version||tt===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let rt=ae.getPrimaries(ae.workingColorSpace),Yt=b.colorSpace===bi?null:ae.getPrimaries(b.colorSpace),Dt=b.colorSpace===bi||rt===Yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let j=_(b.image,!1,n.maxTextureSize);j=Bt(b,j);let pt=r.convert(b.format,b.colorSpace),Ct=r.convert(b.type),C=M(b.internalFormat,pt,Ct,b.normalized,b.colorSpace,b.isVideoTexture);Jt(nt,b);let J,st=b.mipmaps,lt=b.isVideoTexture!==!0,_t=mt.__version===void 0||tt===!0,St=dt.dataReady,Vt=T(b,j);if(b.isDepthTexture)C=x(b.format===nn,b.type),_t&&(lt?e.texStorage2D(s.TEXTURE_2D,1,C,j.width,j.height):e.texImage2D(s.TEXTURE_2D,0,C,j.width,j.height,0,pt,Ct,null));else if(b.isDataTexture)if(st.length>0){lt&&_t&&e.texStorage2D(s.TEXTURE_2D,Vt,C,st[0].width,st[0].height);for(let rt=0,Yt=st.length;rt<Yt;rt++)J=st[rt],lt?St&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,J.width,J.height,pt,Ct,J.data):e.texImage2D(s.TEXTURE_2D,rt,C,J.width,J.height,0,pt,Ct,J.data);b.generateMipmaps=!1}else lt?(_t&&e.texStorage2D(s.TEXTURE_2D,Vt,C,j.width,j.height),St&&ft(b,j,pt,Ct)):e.texImage2D(s.TEXTURE_2D,0,C,j.width,j.height,0,pt,Ct,j.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){lt&&_t&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,C,st[0].width,st[0].height,j.depth);for(let rt=0,Yt=st.length;rt<Yt;rt++)if(J=st[rt],b.format!==ti)if(pt!==null)if(lt){if(St)if(b.layerUpdates.size>0){let Dt=Dh(J.width,J.height,b.format,b.type);for(let bt of b.layerUpdates){let $t=J.data.subarray(bt*Dt/J.data.BYTES_PER_ELEMENT,(bt+1)*Dt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,bt,J.width,J.height,1,pt,$t)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,j.depth,pt,J.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,C,J.width,J.height,j.depth,0,J.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?St&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,j.depth,pt,Ct,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,C,J.width,J.height,j.depth,0,pt,Ct,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{lt&&_t&&e.texStorage2D(s.TEXTURE_2D,Vt,C,st[0].width,st[0].height);for(let rt=0,Yt=st.length;rt<Yt;rt++)J=st[rt],b.format!==ti?pt!==null?lt?St&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,J.width,J.height,pt,J.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,C,J.width,J.height,0,J.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?St&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,J.width,J.height,pt,Ct,J.data):e.texImage2D(s.TEXTURE_2D,rt,C,J.width,J.height,0,pt,Ct,J.data)}else if(b.isDataArrayTexture)if(lt){if(_t&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,C,j.width,j.height,j.depth),St)if(b.layerUpdates.size>0){let rt=Dh(j.width,j.height,b.format,b.type);for(let Yt of b.layerUpdates){let Dt=j.data.subarray(Yt*rt/j.data.BYTES_PER_ELEMENT,(Yt+1)*rt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Yt,j.width,j.height,1,pt,Ct,Dt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pt,Ct,j.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,C,j.width,j.height,j.depth,0,pt,Ct,j.data);else if(b.isData3DTexture)lt?(_t&&e.texStorage3D(s.TEXTURE_3D,Vt,C,j.width,j.height,j.depth),St&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pt,Ct,j.data)):e.texImage3D(s.TEXTURE_3D,0,C,j.width,j.height,j.depth,0,pt,Ct,j.data);else if(b.isFramebufferTexture){if(_t)if(lt)e.texStorage2D(s.TEXTURE_2D,Vt,C,j.width,j.height);else{let rt=j.width,Yt=j.height;for(let Dt=0;Dt<Vt;Dt++)e.texImage2D(s.TEXTURE_2D,Dt,C,rt,Yt,0,pt,Ct,null),rt>>=1,Yt>>=1}}else if(b.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let rt=s.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==rt){rt.appendChild(j),u.add(b),rt.onpaint=$t=>{let Fe=$t.changedElements;for(let Pi of u)Fe.includes(Pi.image)&&(Pi.needsUpdate=!0)},rt.requestPaint();return}let Yt;try{Yt=rt.getElementImageDefaultSize(j)}catch($t){if($t.name!=="InvalidStateError")throw $t;rt.requestPaint();return}let Dt=Math.ceil(Yt.width),bt=Math.ceil(Yt.height);if(Dt===0||bt===0)return;(_t||A.__width!==Dt||A.__height!==bt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Dt,bt,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=Dt,A.__height=bt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,j,{width:Dt,height:bt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(st.length>0){if(lt&&_t){let rt=Wt(st[0]);e.texStorage2D(s.TEXTURE_2D,Vt,C,rt.width,rt.height)}for(let rt=0,Yt=st.length;rt<Yt;rt++)J=st[rt],lt?St&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,pt,Ct,J):e.texImage2D(s.TEXTURE_2D,rt,C,pt,Ct,J);b.generateMipmaps=!1}else if(lt){if(_t){let rt=Wt(j);e.texStorage2D(s.TEXTURE_2D,Vt,C,rt.width,rt.height)}St&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt,Ct,j)}else e.texImage2D(s.TEXTURE_2D,0,C,pt,Ct,j);S(b)&&b.mipmapsAutoUpdate===!0&&y(nt),mt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Rt(A,b,k){if(b.image.length!==6)return;let nt=le(A,b),tt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+k);let dt=i.get(tt);if(tt.version!==dt.__version||nt===!0){e.activeTexture(s.TEXTURE0+k);let mt=ae.getPrimaries(ae.workingColorSpace),K=b.colorSpace===bi?null:ae.getPrimaries(b.colorSpace),j=b.colorSpace===bi||mt===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let pt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ct=b.image[0]&&b.image[0].isDataTexture,C=[];for(let bt=0;bt<6;bt++)!pt&&!Ct?C[bt]=_(b.image[bt],!0,n.maxCubemapSize):C[bt]=Ct?b.image[bt].image:b.image[bt],C[bt]=Bt(b,C[bt]);let J=C[0],st=r.convert(b.format,b.colorSpace),lt=r.convert(b.type),_t=M(b.internalFormat,st,lt,b.normalized,b.colorSpace),St=b.isVideoTexture!==!0,Vt=dt.__version===void 0||nt===!0,rt=tt.dataReady,Yt=T(b,J);Jt(s.TEXTURE_CUBE_MAP,b);let Dt;if(b.isDepthTexture){if(_t=x(b.format===nn,b.type),Vt)if(St)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,_t,J.width,J.height);else for(let bt=0;bt<6;bt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,J.width,J.height,0,st,lt,null)}else if(pt){St&&Vt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Yt,_t,J.width,J.height);for(let bt=0;bt<6;bt++){Dt=C[bt].mipmaps;for(let $t=0;$t<Dt.length;$t++){let Fe=Dt[$t];b.format!==ti?st!==null?St?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t,0,0,Fe.width,Fe.height,st,Fe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t,_t,Fe.width,Fe.height,0,Fe.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t,0,0,Fe.width,Fe.height,st,lt,Fe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t,_t,Fe.width,Fe.height,0,st,lt,Fe.data)}}}else{if(Dt=b.mipmaps,St&&Vt){Dt.length>0&&Yt++;let bt=Wt(C[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Yt,_t,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Ct){St?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,C[bt].width,C[bt].height,st,lt,C[bt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,C[bt].width,C[bt].height,0,st,lt,C[bt].data);for(let $t=0;$t<Dt.length;$t++){let Pi=Dt[$t].image[bt].image;St?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t+1,0,0,Pi.width,Pi.height,st,lt,Pi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t+1,_t,Pi.width,Pi.height,0,st,lt,Pi.data)}}else{St?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,st,lt,C[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,st,lt,C[bt]);for(let $t=0;$t<Dt.length;$t++){let Fe=Dt[$t];St?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t+1,0,0,st,lt,Fe.image[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t+1,_t,st,lt,Fe.image[bt])}}}S(b)&&b.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),dt.__version=tt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function vt(A,b,k,nt,tt,dt){let mt=r.convert(k.format,k.colorSpace),K=r.convert(k.type),j=M(k.internalFormat,mt,K,k.normalized,k.colorSpace),pt=i.get(b),Ct=i.get(k);if(Ct.__renderTarget=b,!pt.__hasExternalTextures){let C=Math.max(1,b.width>>dt),J=Math.max(1,b.height>>dt);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,dt,j,C,J,b.depth,0,mt,K,null):e.texImage2D(tt,dt,j,C,J,0,mt,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),ut(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,tt,Ct.__webglTexture,0,ve(b)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,tt,Ct.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(A,b,k){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer){let nt=b.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,dt=x(b.stencilBuffer,tt),mt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ut(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ve(b),dt,b.width,b.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,ve(b),dt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,dt,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,A)}else{let nt=b.textures;for(let tt=0;tt<nt.length;tt++){let dt=nt[tt],mt=r.convert(dt.format,dt.colorSpace),K=r.convert(dt.type),j=M(dt.internalFormat,mt,K,dt.normalized,dt.colorSpace);ut(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ve(b),j,b.width,b.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,ve(b),j,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,j,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(A,b,k){let nt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(b.depthTexture);tt.__renderTarget=b;let dt=nt?b.depthTexture.image[0]:b.depthTexture.image;(!tt.__webglTexture||dt.width!==b.width||dt.height!==b.height)&&(dt.width=b.width,dt.height=b.height,b.depthTexture.needsUpdate=!0),nt?ot(b.depthTexture,0):at(b.depthTexture,0);let mt=tt.__webglTexture,K=ve(b),j=nt?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,pt=b.depthTexture.format===nn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===Yi)ut(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,j,mt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,pt,j,mt,0);else if(b.depthTexture.format===nn)ut(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,j,mt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,pt,j,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(A){let b=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let nt=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),nt){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=nt}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let nt=0;nt<6;nt++)Nt(b.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?Nt(b.__webglFramebuffer[0],A,0):Nt(b.__webglFramebuffer,A,0);else if(k){b.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[nt]),b.__webglDepthbuffer[nt]===void 0)b.__webglDepthbuffer[nt]=s.createRenderbuffer(),qt(b.__webglDepthbuffer[nt],A,!1);else{let tt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,dt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),qt(b.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function se(A,b,k){let nt=i.get(A);b!==void 0&&vt(nt.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Qt(A)}function he(A){let b=A.texture,k=i.get(A),nt=i.get(b);A.addEventListener("dispose",V),I(A);let tt=A.textures,dt=A.isWebGLCubeRenderTarget===!0,mt=tt.length>1;if(mt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=b.version,a.memory.textures++),dt){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let j=0;j<b.mipmaps.length;j++)k.__webglFramebuffer[K][j]=s.createFramebuffer()}else k.__webglFramebuffer[K]=s.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)k.__webglFramebuffer[K]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(mt)for(let K=0,j=tt.length;K<j;K++){let pt=i.get(tt[K]);pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&ut(A)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<tt.length;K++){let j=tt[K];k.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let pt=r.convert(j.format,j.colorSpace),Ct=r.convert(j.type),C=M(j.internalFormat,pt,Ct,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),J=ve(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,C,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,k.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),qt(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),Jt(s.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)vt(k.__webglFramebuffer[K][j],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else vt(k.__webglFramebuffer[K],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);S(b)?y(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let K=0,j=tt.length;K<j;K++){let pt=tt[K],Ct=i.get(pt),C=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(C,Ct.__webglTexture),Jt(C,pt),vt(k.__webglFramebuffer,A,pt,s.COLOR_ATTACHMENT0+K,C,0),S(pt)&&y(C)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,nt.__webglTexture),Jt(K,b),b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)vt(k.__webglFramebuffer[j],A,b,s.COLOR_ATTACHMENT0,K,j);else vt(k.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,K,0);S(b)?y(K):b.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Qt(A)}function L(A){let b=A.textures;for(let k=0,nt=b.length;k<nt;k++){let tt=b[k];if(S(tt)&&tt.mipmapsAutoUpdate===!0){let dt=E(A),mt=i.get(tt).__webglTexture;e.bindTexture(dt,mt),y(dt),e.unbindTexture()}}}let Ue=[];function te(A){if(A.samples>0){if(ut(A)===!1){let b=A.textures,k=A.width,nt=A.height,tt=s.COLOR_BUFFER_BIT,dt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=i.get(A),K=b.length>1;if(K)for(let pt=0;pt<b.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let Ct=i.get(b[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ct,0)}s.blitFramebuffer(0,0,k,nt,0,0,k,nt,tt,s.NEAREST),l===!0&&(Ue.length=0,Ue.push(s.COLOR_ATTACHMENT0+pt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ue.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let pt=0;pt<b.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let Ct=i.get(b[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,Ct,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ve(A){return Math.min(n.maxSamples,A.samples)}function ut(A){let b=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ae(A){let b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Bt(A,b){let k=A.colorSpace,nt=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Qn&&k!==bi&&(ae.getTransfer(k)===de?(nt!==ti||tt!==oi)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",k)),b}function Wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=ht,this.resetTextureUnits=F,this.getTextureUnits=Q,this.setTextureUnits=Z,this.setTexture2D=at,this.setTexture2DArray=yt,this.setTexture3D=At,this.setTextureCube=ot,this.rebindTextures=se,this.setupRenderTarget=he,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ut,this.dispose=z}function gy(s,t){function e(i,n=bi){let r,a=ae.getTransfer(n);if(i===oi)return s.UNSIGNED_BYTE;if(i===Ko)return s.UNSIGNED_SHORT_4_4_4_4;if(i===jo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===cs)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===wh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sh)return s.BYTE;if(i===bh)return s.SHORT;if(i===Js)return s.UNSIGNED_SHORT;if(i===Ks)return s.INT;if(i===Qe)return s.UNSIGNED_INT;if(i===pi)return s.FLOAT;if(i===ge)return s.HALF_FLOAT;if(i===Eh)return s.ALPHA;if(i===hs)return s.RGB;if(i===ti)return s.RGBA;if(i===Yi)return s.DEPTH_COMPONENT;if(i===nn)return s.DEPTH_STENCIL;if(i===js)return s.RED;if(i===Qo)return s.RED_INTEGER;if(i===kn)return s.RG;if(i===tl)return s.RG_INTEGER;if(i===el)return s.RGBA_INTEGER;if(i===ia||i===na||i===sa||i===ra)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===il||i===nl||i===sl||i===rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===al||i===ol||i===ll||i===cl||i===hl||i===aa||i===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===al||i===ol)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ll)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===cl)return r.COMPRESSED_R11_EAC;if(i===hl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===aa)return r.COMPRESSED_RG11_EAC;if(i===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dl||i===fl||i===pl||i===ml||i===gl||i===xl||i===vl||i===_l||i===yl||i===Ml||i===Sl||i===bl||i===wl||i===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ml)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_l)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ml)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===El)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tl||i===Al||i===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Tl)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cl||i===Il||i===oa||i===Pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ls?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}function yy(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Ih(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,_,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===fi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===fi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),S=_.envMap,y=_.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(_y.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Yf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function My(s,t,e,i){let n={},r={};function a(_,S){let y=S.program;i.uniformBlockBinding(_,y,n[_.id])}function o(_,S){let y=n[_.id];y===void 0&&(p(_),y=l(_),n[_.id]=y,_.addEventListener("dispose",g));let E=S.program;i.updateUBOMapping(_,E);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let S=s.createBuffer(),y=_.__size,E=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,y,E),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(_){let S=n[_.id],y=_.uniforms,E=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let M=0,x=y.length;M<x;M++){let T=y[M];if(Array.isArray(T))for(let I=0,R=T.length;I<R;I++)h(T[I],M,I,E);else h(T,M,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,S,y,E){if(f(_,S,y,E)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let I=0;I<x.length;I++){let R=x[I],U=v(R,!0);u(R,_.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,_.__data)}}function u(_,S,y){typeof _=="number"||typeof _=="boolean"?S[y]=_:_.isMatrix3?(S[y]=_.elements[0],S[y+1]=_.elements[1],S[y+2]=_.elements[2],S[y+3]=0,S[y+4]=_.elements[3],S[y+5]=_.elements[4],S[y+6]=_.elements[5],S[y+7]=0,S[y+8]=_.elements[6],S[y+9]=_.elements[7],S[y+10]=_.elements[8],S[y+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-y),y):_.toArray(S,y)}function f(_,S,y,E){let M=_.value,x=S+"_"+y;if(Array.isArray(M)){E[x]===void 0&&(E[x]=[]);let T=E[x],I=!1;for(let R=0;R<M.length;R++)d(M[R],T,R)===!0&&(I=!0);return I}return d(M,E,x)}function d(_,S,y){if(S[y]===void 0)return typeof _=="number"||typeof _=="boolean"?S[y]=_:ArrayBuffer.isView(_)?S[y]=_.slice():S[y]=_.clone(),!0;{let E=S[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return S[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){let S=_.uniforms,y=0,E=16;for(let x=0,T=S.length;x<T;x++){let I=Array.isArray(S[x])?S[x]:[S[x]];for(let R=0,U=I.length;R<U;R++){let V=I[R],D=Array.isArray(V.value)?V.value:[V.value],B=Array.isArray(S[x])||Array.isArray(V.value),z=y;for(let O=0,q=D.length;O<q;O++){let W=D[O],F=v(W,B),Q=y%E,Z=Q%F.boundary,ht=Q+Z;y+=Z,ht!==0&&E-ht<F.storage&&(y+=E-ht),O===0&&(z=y),y+=F.storage}let $=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new $((y-z)/Float32Array.BYTES_PER_ELEMENT),V.__offset=z}}let M=y%E;return M>0&&(y+=E-M),_.__size=y,_.__cache={},this}function v(_,S){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let S=_.target;S.removeEventListener("dispose",g),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function m(){for(let _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:a,update:o,dispose:m}}function by(){return sn===null&&(sn=new Ki(Sy,16,16,kn,ge),sn.name="DFG_LUT",sn.minFilter=ie,sn.magFilter=ie,sn.wrapS=Ai,sn.wrapT=Ai,sn.generateMipmaps=!1,sn.needsUpdate=!0),sn}var Og,Bg,zg,kg,Hg,Vg,Gg,Wg,Xg,qg,Yg,$g,Zg,Jg,Kg,jg,Qg,t0,e0,i0,n0,s0,r0,a0,o0,l0,c0,h0,u0,d0,f0,p0,m0,g0,x0,v0,_0,y0,M0,S0,b0,w0,E0,T0,A0,R0,C0,I0,P0,L0,D0,N0,U0,F0,O0,B0,z0,k0,H0,V0,G0,W0,X0,q0,Y0,$0,Z0,J0,K0,j0,Q0,tx,ex,ix,nx,sx,rx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,vx,_x,yx,Mx,Sx,bx,wx,Ex,Tx,Ax,Rx,Cx,Ix,Px,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,kx,Hx,Vx,Gx,Wx,Xx,qx,Yx,$x,Zx,Jx,Kx,jx,Qx,tv,ev,iv,nv,sv,rv,av,ov,lv,cv,hv,uv,dv,fv,pv,mv,Zt,fs,Bl,gv,vf,xv,Oh,wt,rn,Fl,_v,Bf,_f,Ev,Tv,zf,kf,Av,Rv,Cv,tr,kv,Hf,Vf,Gf,Wf,Xf,qf,yf,Mf,Sf,bf,wf,Bh,zh,kh,Uh,Qs,C_,I_,Af,N_,Ol,k_,V_,W_,q_,$_,K_,Vh,Gh,ry,cy,hy,uy,dy,Ff,ca,Fh,xy,vy,Wh,Xh,_y,Yf,Sy,sn,er,gi=De(()=>{Nh();Nh();Og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Jg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Kg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,o0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,R0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,N0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,U0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,q0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,K0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ux=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Mx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ex=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Tx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ix=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Px=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ox=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Gx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Wx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Xx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Kx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ev=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,nv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,av=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ov=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,uv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zt={alphahash_fragment:Og,alphahash_pars_fragment:Bg,alphamap_fragment:zg,alphamap_pars_fragment:kg,alphatest_fragment:Hg,alphatest_pars_fragment:Vg,aomap_fragment:Gg,aomap_pars_fragment:Wg,batching_pars_vertex:Xg,batching_vertex:qg,begin_vertex:Yg,beginnormal_vertex:$g,bsdfs:Zg,iridescence_fragment:Jg,bumpmap_pars_fragment:Kg,clipping_planes_fragment:jg,clipping_planes_pars_fragment:Qg,clipping_planes_pars_vertex:t0,clipping_planes_vertex:e0,color_fragment:i0,color_pars_fragment:n0,color_pars_vertex:s0,color_vertex:r0,common:a0,defaultnormal_vertex:o0,displacementmap_pars_vertex:l0,displacementmap_vertex:c0,emissivemap_fragment:h0,emissivemap_pars_fragment:u0,colorspace_fragment:d0,colorspace_pars_fragment:f0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:R0,envmap_vertex:v0,fog_vertex:_0,fog_pars_vertex:y0,fog_fragment:M0,fog_pars_fragment:S0,gradientmap_pars_fragment:b0,lightmap_pars_fragment:w0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:T0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:I0,lights_phong_fragment:P0,lights_phong_pars_fragment:L0,lights_physical_fragment:D0,lights_physical_pars_fragment:N0,lights_fragment_begin:U0,lights_fragment_maps:F0,lights_fragment_end:O0,lightprobes_pars_fragment:B0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:k0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:V0,map_fragment:G0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:$0,morphinstance_vertex:Z0,morphcolor_vertex:J0,morphnormal_vertex:K0,morphtarget_pars_vertex:j0,morphtarget_vertex:Q0,normal_fragment_begin:tx,normal_fragment_maps:ex,normal_pars_fragment:ix,normal_pars_vertex:nx,normal_vertex:sx,normalmap_pars_fragment:rx,clearcoat_normal_fragment_begin:ax,clearcoat_normal_fragment_maps:ox,clearcoat_pars_fragment:lx,iridescence_pars_fragment:cx,opaque_fragment:hx,packing:ux,premultiplied_alpha_fragment:dx,project_vertex:fx,dithering_fragment:px,dithering_pars_fragment:mx,roughnessmap_fragment:gx,roughnessmap_pars_fragment:xx,shadowmap_pars_fragment:vx,shadowmap_pars_vertex:_x,shadowmap_vertex:yx,shadowmask_pars_fragment:Mx,skinbase_vertex:Sx,skinning_pars_vertex:bx,skinning_vertex:wx,skinnormal_vertex:Ex,specularmap_fragment:Tx,specularmap_pars_fragment:Ax,tonemapping_fragment:Rx,tonemapping_pars_fragment:Cx,transmission_fragment:Ix,transmission_pars_fragment:Px,uv_pars_fragment:Lx,uv_pars_vertex:Dx,uv_vertex:Nx,worldpos_vertex:Ux,background_vert:Fx,background_frag:Ox,backgroundCube_vert:Bx,backgroundCube_frag:zx,cube_vert:kx,cube_frag:Hx,depth_vert:Vx,depth_frag:Gx,distance_vert:Wx,distance_frag:Xx,equirect_vert:qx,equirect_frag:Yx,linedashed_vert:$x,linedashed_frag:Zx,meshbasic_vert:Jx,meshbasic_frag:Kx,meshlambert_vert:jx,meshlambert_frag:Qx,meshmatcap_vert:tv,meshmatcap_frag:ev,meshnormal_vert:iv,meshnormal_frag:nv,meshphong_vert:sv,meshphong_frag:rv,meshphysical_vert:av,meshphysical_frag:ov,meshtoon_vert:lv,meshtoon_frag:cv,points_vert:hv,points_frag:uv,shadow_vert:dv,shadow_frag:fv,sprite_vert:pv,sprite_frag:mv},fs=class extends me{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Nr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Qi(5,5,5),r=new Se({name:"CubemapFromEquirect",uniforms:ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fi,blending:as});r.uniforms.tEquirect.value=e;let a=new oe(n,r),o=e.minFilter;return e.minFilter===Bi&&(e.minFilter=ie),new Bn(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Bl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Bn(1,10,null),this._boxMesh=new oe(new Qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===vn||t.mapping===zn?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};gv=256,vf=256,xv=512,Oh=class{constructor(t){this._cubeMapGenerator=new Bl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Nl(6/r),16),gv),o=Math.min(2*a,vf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=zl(a,!1,!1),i.texture.minFilter=ie);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=vv());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===vn||t.mapping===zn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Nl(n),vf),xv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};wt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},rn={basic:{uniforms:li([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:li([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:li([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:li([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:li([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:li([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:li([wt.points,wt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:li([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:li([wt.common,wt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:li([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:li([wt.sprite,wt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:li([wt.common,wt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:li([wt.lights,wt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};rn.physical={uniforms:li([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};Fl={r:0,b:0,g:0},_v=new kt,Bf=new Xt;Bf.set(-1,0,0,0,1,0,0,0,1);_f=256,Ev=3,Tv=20,zf=256,kf=16,Av=3,Rv=new N,Cv=new jt,tr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Rv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Cv));let g=new Bn(i,n,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_f,Nl(t))}_fromTexture(t,e){t.mapping===vn||t.mapping===zn?this._setSize(t.image.length===0?_f:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=zl(t,!1,!1),i=Math.log2(t)-Ev;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Iv(),this._integrationMaterial=Pv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kf);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Av)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(zf*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Lv());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};kv={[fh]:"LINEAR_TONE_MAPPING",[ph]:"REINHARD_TONE_MAPPING",[mh]:"CINEON_TONE_MAPPING",[gh]:"ACES_FILMIC_TONE_MAPPING",[vh]:"AGX_TONE_MAPPING",[_h]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};Hf=new je,Vf=new ui(1,1),Gf=new Ur(1),Wf=new Cn,Xf=new ks,qf=new Nr,yf=[],Mf=[],Sf=new Float32Array(16),bf=new Float32Array(9),wf=new Float32Array(4);Bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=o_(e.type)}},zh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A_(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Uh=/(\w+)(\])?(\[|\.)?/g;Qs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);R_(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};C_=37297,I_=0;Af=new Xt;N_={[fh]:"Linear",[ph]:"Reinhard",[mh]:"Cineon",[gh]:"ACESFilmic",[vh]:"AgX",[_h]:"Neutral",[xh]:"Custom"};Ol=new N;k_=/^[ \t]*#include +<([\w\d./]+)>/gm;V_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;W_={[Kr]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};q_={[zn]:"ENVMAP_MODE_REFRACTION"};$_={[Zo]:"ENVMAP_BLENDING_MULTIPLY",[Wd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};K_=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Gh(t),e.set(t,i)),i}},Gh=class{constructor(t){this.id=K_++,this.code=t,this.usedTimes=0}};ry=0;cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,uy=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],dy=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Ff=new kt,ca=new N,Fh=new N;xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Se({vertexShader:xy,fragmentShader:vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Ye(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends $i{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new Wh,m={},_=e.getContextAttributes(),S=null,y=null,E=[],M=[],x=new it,T=null,I=null,R=new Ie;R.viewport=new ne;let U=new Ie;U.viewport=new ne;let V=[R,U],D=new qo,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let at=E[X];return at===void 0&&(at=new Vs,E[X]=at),at.getTargetRaySpace()},this.getControllerGrip=function(X){let at=E[X];return at===void 0&&(at=new Vs,E[X]=at),at.getGripSpace()},this.getHand=function(X){let at=E[X];return at===void 0&&(at=new Vs,E[X]=at),at.getHandSpace()};function $(X){let at=M.indexOf(X.inputSource);if(at===-1)return;let yt=E[at];yt!==void 0&&(yt.update(X.inputSource,X.frame,c||a),yt.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){n.removeEventListener("select",$),n.removeEventListener("selectstart",$),n.removeEventListener("selectend",$),n.removeEventListener("squeeze",$),n.removeEventListener("squeezestart",$),n.removeEventListener("squeezeend",$),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",q);for(let X=0;X<E.length;X++){let at=M[X];at!==null&&(M[X]=null,E[X].disconnect(at))}B=null,z=null,g.reset();for(let X in m)delete m[X];if(t.setRenderTarget(S),d=null,f=null,u=null,n=null,y=null,ht.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),I!==null){let X=I.camera;X.fov=I.fov,X.zoom=I.zoom,X.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",$),n.addEventListener("selectstart",$),n.addEventListener("selectend",$),n.addEventListener("squeeze",$),n.addEventListener("squeezestart",$),n.addEventListener("squeezeend",$),n.addEventListener("end",O),n.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,At=null,ot=null;_.depth&&(ot=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=_.stencil?nn:Yi,At=_.stencil?ls:Qe);let Ut={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ut),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new me(f.textureWidth,f.textureHeight,{format:ti,type:oi,depthTexture:new ui(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let yt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,yt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new me(d.framebufferWidth,d.framebufferHeight,{format:ti,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),ht.setContext(n),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(X){for(let at=0;at<X.removed.length;at++){let yt=X.removed[at],At=M.indexOf(yt);At>=0&&(M[At]=null,E[At].disconnect(yt))}for(let at=0;at<X.added.length;at++){let yt=X.added[at],At=M.indexOf(yt);if(At===-1){for(let Ut=0;Ut<E.length;Ut++)if(Ut>=M.length){M.push(yt),At=Ut;break}else if(M[Ut]===null){M[Ut]=yt,At=Ut;break}if(At===-1)break}let ot=E[At];ot&&ot.connect(yt)}}function W(X,at){at===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(at.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let at=X.near,yt=X.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),D.near=U.near=R.near=at,D.far=U.far=R.far=yt,(B!==D.near||z!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,z=D.far),D.layers.mask=X.layers.mask|6,R.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let At=X.parent,ot=D.cameras;W(D,At);for(let Ut=0;Ut<ot.length;Ut++)W(ot[Ut],At);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&X.isPerspectiveCamera&&(I={camera:X,fov:X.fov,zoom:X.zoom}),F(X,D,At)};function F(X,at,yt){yt===null?X.matrix.copy(at.matrixWorld):(X.matrix.copy(yt.matrixWorld),X.matrix.invert(),X.matrix.multiply(at.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(at.projectionMatrix),X.projectionMatrixInverse.copy(at.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=bo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(X){return m[X]};let Q=null;function Z(X,at){if(h=at.getViewerPose(c||a),p=at,h!==null){let yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let At=!1;yt.length!==D.cameras.length&&(D.cameras.length=0,At=!0);for(let Ft=0;Ft<yt.length;Ft++){let Jt=yt[Ft],le=null;if(d!==null)le=d.getViewport(Jt);else{let ft=u.getViewSubImage(f,Jt);le=ft.viewport,Ft===0&&(t.setRenderTargetTextures(y,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(y))}let et=V[Ft];et===void 0&&(et=new Ie,et.layers.enable(Ft),et.viewport=new ne,V[Ft]=et),et.matrix.fromArray(Jt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Jt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(le.x,le.y,le.width,le.height),Ft===0&&(D.matrix.copy(et.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),At===!0&&D.cameras.push(et)}let ot=n.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Ft=u.getDepthInformation(yt[0]);Ft&&Ft.isValid&&Ft.texture&&g.init(Ft,n.renderState)}if(ot&&ot.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Ft=0;Ft<yt.length;Ft++){let Jt=yt[Ft].camera;if(Jt){let le=m[Jt];le||(le=new Fr,m[Jt]=le);let et=u.getCameraImage(Jt);le.sourceTexture=et}}}}for(let yt=0;yt<E.length;yt++){let At=M[yt],ot=E[yt];At!==null&&ot!==void 0&&ot.update(At,at,c||a)}Q&&Q(X,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),p=null}let ht=new Of;ht.setAnimationLoop(Z),this.setAnimationLoop=function(X){Q=X},this.dispose=function(){}}},_y=new kt,Yf=new Xt;Yf.set(-1,0,0,0,1,0,0,0,1);Sy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),sn=null;er=class{constructor(t={}){let{canvas:e=ef(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=oi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=d,g=new Set([el,tl,Qo]),m=new Set([oi,Qe,Js,ls,Ko,jo]),_=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,x=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=en,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,V=null,D=null,B=null,z=null;this._outputColorSpace=Je;let $=0,O=0,q=null,W=-1,F=null,Q=new ne,Z=new ne,ht=null,X=new jt(0),at=0,yt=e.width,At=e.height,ot=1,Ut=null,xe=null,Ft=new ne(0,0,yt,At),Jt=new ne(0,0,yt,At),le=!1,et=new ji,ft=new To,ct=!1,Rt=!1,vt=new kt,qt=new N,Nt=new ne,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function he(){return q===null?ot:1}let L=i;function Ue(w,P){return e.getContext(w,P)}let te,ve,ut,Ae,Bt,Wt,A,b,k,nt,tt,dt,mt,K,j,pt,Ct,C,J,st,lt,_t,St;try{let w={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),L===null){let P="webgl2";if(L=Ue(P,w),L===null)throw Ue(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(w){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),zt("WebGLRenderer: "+w.message),w}function Vt(){te=new Nv(L),te.init(),lt=new gy(L,te),ve=new bv(L,te,t,lt),ut=new py(L,te),ve.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),D=L.createFramebuffer(),B=L.createFramebuffer(),z=L.createFramebuffer(),Ae=new Ov(L),Bt=new ty,Wt=new my(L,te,ut,Bt,ve,lt,Ae),A=new Dv(R),b=new Fg(L),_t=new Mv(L,b),k=new Uv(L,b,Ae,_t),nt=new zv(L,k,b,_t,Ae),C=new Bv(L,ve,Wt),j=new wv(Bt),tt=new Q_(R,A,te,ve,_t,j),dt=new yy(R,Bt),mt=new iy,K=new ly(te),Ct=new yv(R,A,ut,nt,p,l),pt=new fy(R,nt,ve),St=new My(L,Ae,ve,ut),J=new Sv(L,te,Ae),st=new Fv(L,te,Ae),Ae.programs=tt.programs,R.capabilities=ve,R.extensions=te,R.properties=Bt,R.renderLists=mt,R.shadowMap=pt,R.state=ut,R.info=Ae}v!==oi&&(I=new Hv(v,e.width,e.height,o,n,r));let rt=new Xh(R,L);this.xr=rt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=te.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=te.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(w){w===void 0||w===ot||(ot=w,this.setSize(yt,At,!1))},this.getSize=function(w){return w.set(yt,At)},this.setSize=function(w,P,Y=!0){if(rt.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=w,At=P,e.width=Math.floor(w*ot),e.height=Math.floor(P*ot),Y===!0&&(e.style.width=w+"px",e.style.height=P+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,P)},this.getDrawingBufferSize=function(w){return w.set(yt*ot,At*ot).floor()},this.setDrawingBufferSize=function(w,P,Y){yt=w,At=P,ot=Y,e.width=Math.floor(w*Y),e.height=Math.floor(P*Y),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,P)},this.setEffects=function(w){if(v===oi){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let P=0;P<w.length;P++)if(w[P].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Q)},this.getViewport=function(w){return w.copy(Ft)},this.setViewport=function(w,P,Y,H){w.isVector4?Ft.set(w.x,w.y,w.z,w.w):Ft.set(w,P,Y,H),ut.viewport(Q.copy(Ft).multiplyScalar(he()).round())},this.getScissor=function(w){return w.copy(Jt)},this.setScissor=function(w,P,Y,H){w.isVector4?Jt.set(w.x,w.y,w.z,w.w):Jt.set(w,P,Y,H),ut.scissor(Z.copy(Jt).multiplyScalar(he()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(w){ut.setScissorTest(le=w)},this.setOpaqueSort=function(w){Ut=w},this.setTransparentSort=function(w){xe=w},this.getClearColor=function(w){return w.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(w=!0,P=!0,Y=!0){let H=0;if(w){let G=!1;if(q!==null){let gt=q.texture.format;G=g.has(gt)}if(G){let gt=q.texture.type,It=m.has(gt),xt=Ct.getClearColor(),Et=Ct.getClearAlpha(),Ot=xt.r,Gt=xt.g,re=xt.b;It?(_[0]=Ot,_[1]=Gt,_[2]=re,_[3]=Et,L.clearBufferuiv(L.COLOR,0,_)):(S[0]=Ot,S[1]=Gt,S[2]=re,S[3]=Et,L.clearBufferiv(L.COLOR,0,S))}else H|=L.COLOR_BUFFER_BIT}P&&(H|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),V=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),I!==null&&I.dispose(),Ct.dispose(),mt.dispose(),K.dispose(),Wt.dispose(),Bt.dispose(),A.dispose(),nt.dispose(),k.dispose(),_t.dispose(),St.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",yu),rt.removeEventListener("sessionend",Mu),Xn.stop()};function Yt(w){w.preventDefault(),Rr("WebGLRenderer: Context Lost."),U=!0}function Dt(){Rr("WebGLRenderer: Context Restored."),U=!1;let w=Ae.autoReset,P=pt.enabled,Y=pt.autoUpdate,H=pt.needsUpdate,G=pt.type;Vt(),Ae.autoReset=w,pt.enabled=P,pt.autoUpdate=Y,pt.needsUpdate=H,pt.type=G}function bt(w){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $t(w){let P=w.target;P.removeEventListener("dispose",$t),Fe(P)}function Fe(w){Pi(w),Bt.remove(w)}function Pi(w){let P=Bt.get(w).programs;P!==void 0&&(P.forEach(function(Y){tt.releaseProgram(Y)}),(w.isShaderMaterial||w.isNodeMaterial)&&tt.releaseShaderCache(w))}this.renderBufferDirect=function(w,P,Y,H,G,gt){P===null&&(P=Qt);let It=G.isMesh&&G.matrixWorld.determinantAffine()<0,xt=Zp(w,P,Y,H,G);ut.setMaterial(H,It);let Et=Y.index,Ot=1;if(H.wireframe===!0){if(Et=k.getWireframeAttribute(Y),Et===void 0)return;Ot=2}let Gt=Y.drawRange,re=Y.attributes.position,Lt=Gt.start*Ot,ee=(Gt.start+Gt.count)*Ot;gt!==null&&(Lt=Math.max(Lt,gt.start*Ot),ee=Math.min(ee,(gt.start+gt.count)*Ot)),Et!==null?(Lt=Math.max(Lt,0),ee=Math.min(ee,Et.count)):re!=null&&(Lt=Math.max(Lt,0),ee=Math.min(ee,re.count));let Re=ee-Lt;if(Re<0||Re===1/0)return;_t.setup(G,H,xt,Y,Et);let Me,_e=J;if(Et!==null&&(Me=b.get(Et),_e=st,_e.setIndex(Me)),G.isMesh)H.wireframe===!0?(ut.setLineWidth(H.wireframeLinewidth*he()),_e.setMode(L.LINES)):_e.setMode(L.TRIANGLES);else if(G.isLine){let ei=H.linewidth;ei===void 0&&(ei=1),ut.setLineWidth(ei*he()),G.isLineSegments?_e.setMode(L.LINES):G.isLineLoop?_e.setMode(L.LINE_LOOP):_e.setMode(L.LINE_STRIP)}else G.isPoints?_e.setMode(L.POINTS):G.isSprite&&_e.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(te.get("WEBGL_multi_draw"))_e.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ei=G._multiDrawStarts,Pt=G._multiDrawCounts,ci=G._multiDrawCount,ue=Et?b.get(Et).bytesPerElement:1,qn=Bt.get(H).currentProgram.getUniforms();for(let ii=0;ii<ci;ii++)qn.setValue(L,"_gl_DrawID",ii),_e.render(ei[ii]/ue,Pt[ii])}else if(G.isInstancedMesh)_e.renderInstances(Lt,Re,G.count);else if(Y.isInstancedBufferGeometry){let ei=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Pt=Math.min(Y.instanceCount,ei);_e.renderInstances(Lt,Re,Pt)}else _e.render(Lt,Re)};function _u(w,P,Y,H){V!==null&&w.isNodeMaterial&&V.setObject(H,w),ct===!0&&j.setState(w,Y,!1),w.transparent===!0&&w.side===Be&&w.forceSinglePass===!1?(w.side=fi,w.needsUpdate=!0,pr(w,P,H),w.side=tn,w.needsUpdate=!0,pr(w,P,H),w.side=Be):pr(w,P,H)}this.compile=function(w,P,Y=null){Y===null&&(Y=w),V!==null&&V.renderStart(w,P,Y),M=K.get(Y),M.init(P),T.push(M),Y.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),w!==Y&&w.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),M.setupLights(),V!==null&&V.updateLights(M.state.lightsArray),Rt=this.localClippingEnabled,ct=j.init(this.clippingPlanes,Rt),ct===!0&&j.setGlobalState(this.clippingPlanes,P),V!==null&&pt.render(M.state.shadowsArray,Y,P);let H=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let gt=G.material;if(gt)if(Array.isArray(gt))for(let It=0;It<gt.length;It++){let xt=gt[It];_u(xt,Y,P,G),H.add(xt)}else _u(gt,Y,P,G),H.add(gt)}),M=T.pop(),V!==null&&V.renderEnd(),H},this.compileAsync=function(w,P,Y=null){let H=this.compile(w,P,Y);return new Promise(G=>{function gt(){if(H.forEach(function(It){let Et=Bt.get(It).currentProgram;(Et===void 0||Et.isReady())&&H.delete(It)}),H.size===0){G(w);return}setTimeout(gt,10)}te.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let hc=null;function Yp(w){hc&&hc(w)}function yu(){Xn.stop()}function Mu(){Xn.start()}let Xn=new Of;Xn.setAnimationLoop(Yp),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(w){hc=w,rt.setAnimationLoop(w),w===null?Xn.stop():Xn.start()},rt.addEventListener("sessionstart",yu),rt.addEventListener("sessionend",Mu),this.render=function(w,P){if(P!==void 0&&P.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;V!==null&&V.renderStart(w,P);let Y=rt.enabled===!0&&rt.isPresenting===!0,H=I!==null&&(q===null||Y)&&I.begin(R,q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(P),P=rt.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,P,q),M=K.get(w,T.length),M.init(P),M.state.textureUnits=Wt.getTextureUnits(),T.push(M),vt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?ft.setFromArrayCamera(P):et.setFromProjectionMatrix(vt,Ri,P.reversedDepth),Rt=this.localClippingEnabled,ct=j.init(this.clippingPlanes,Rt),E=mt.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let It=R.xr.getDepthSensingMesh();It!==null&&uc(It,P,-1/0,R.sortObjects)}uc(w,P,0,R.sortObjects),E.finish(),V!==null&&V.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(Ut,xe),se=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,se&&Ct.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),ct===!0&&j.beginShadows();let G=M.state.shadowsArray;if(pt.render(G,w,P),ct===!0&&j.endShadows(),(H&&I.hasRenderPass())===!1){let It=E.opaque,xt=E.transmissive;if(M.setupLights(),P.isArrayCamera){let Et=P.cameras;if(xt.length>0)for(let Ot=0,Gt=Et.length;Ot<Gt;Ot++){let re=Et[Ot];bu(It,xt,w,re)}se&&Ct.render(w);for(let Ot=0,Gt=Et.length;Ot<Gt;Ot++){let re=Et[Ot];Su(E,w,re,re.viewport)}}else xt.length>0&&bu(It,xt,w,P),se&&Ct.render(w),Su(E,w,P)}q!==null&&O===0&&(Wt.updateMultisampleRenderTarget(q),Wt.updateRenderTargetMipmap(q)),H&&I.end(R),w.isScene===!0&&w.onAfterRender(R,w,P),_t.resetDefaultState(),W=-1,F=null,T.pop(),T.length>0?(M=T[T.length-1],Wt.setTextureUnits(M.state.textureUnits),ct===!0&&j.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,V!==null&&V.renderEnd()};function uc(w,P,Y,H){if(w.visible===!1)return;if(w.layers.test(P.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(P);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let It=P.isArrayCamera?ft:et;if(!w.frustumCulled||w.intersectsFrustum(It)){H&&Nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(vt);let xt=nt.update(w),Et=w.material;Et.visible&&E.push(w,xt,Et,Y,Nt.z,null,P)}}else if(w.isMesh||w.isLine||w.isPoints){let It=P.isArrayCamera?ft:et;if(!w.frustumCulled||w.intersectsFrustum(It)){let xt=nt.update(w),Et=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Nt.copy(w.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Nt.copy(xt.boundingSphere.center)),Nt.applyMatrix4(w.matrixWorld).applyMatrix4(vt)),Array.isArray(Et)){let Ot=xt.groups;for(let Gt=0,re=Ot.length;Gt<re;Gt++){let Lt=Ot[Gt],ee=Et[Lt.materialIndex];ee&&ee.visible&&E.push(w,xt,ee,Y,Nt.z,Lt,P)}}else Et.visible&&E.push(w,xt,Et,Y,Nt.z,null,P)}}}let gt=w.children;for(let It=0,xt=gt.length;It<xt;It++)uc(gt[It],P,Y,H)}function Su(w,P,Y,H){let{opaque:G,transmissive:gt,transparent:It}=w;M.setupLightsView(Y),ct===!0&&j.setGlobalState(R.clippingPlanes,Y),H&&ut.viewport(Q.copy(H)),G.length>0&&Ma(G,P,Y),gt.length>0&&Ma(gt,P,Y),It.length>0&&Ma(It,P,Y),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function bu(w,P,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let Lt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new me(1,1,{generateMipmaps:!0,type:Lt?ge:oi,minFilter:Bi,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let gt=M.state.transmissionRenderTarget[H.id],It=H.viewport||Q;gt.setSize(It.z*R.transmissionResolutionScale,It.w*R.transmissionResolutionScale);let xt=R.getRenderTarget(),Et=R.getActiveCubeFace(),Ot=R.getActiveMipmapLevel();R.setRenderTarget(gt),R.getClearColor(X),at=R.getClearAlpha(),at<1&&R.setClearColor(16777215,.5),R.clear(),se&&Ct.render(Y);let Gt=R.toneMapping;R.toneMapping=en;let re=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),ct===!0&&j.setGlobalState(R.clippingPlanes,H),Ma(w,Y,H),Wt.updateMultisampleRenderTarget(gt),Wt.updateRenderTargetMipmap(gt),te.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ee=0,Re=P.length;ee<Re;ee++){let Me=P[ee],{object:_e,geometry:ei,material:Pt,group:ci}=Me;if(Pt.side===Be&&_e.layers.test(H.layers)){let ue=Pt.side;Pt.side=fi,Pt.needsUpdate=!0,wu(_e,Y,H,ei,Pt,ci),Pt.side=ue,Pt.needsUpdate=!0,Lt=!0}}Lt===!0&&(Wt.updateMultisampleRenderTarget(gt),Wt.updateRenderTargetMipmap(gt))}R.setRenderTarget(xt,Et,Ot),R.setClearColor(X,at),re!==void 0&&(H.viewport=re),R.toneMapping=Gt}function Ma(w,P,Y){let H=P.isScene===!0?P.overrideMaterial:null;for(let G=0,gt=w.length;G<gt;G++){let It=w[G],{object:xt,geometry:Et,group:Ot}=It,Gt=It.material;Gt.allowOverride===!0&&H!==null&&(Gt=H),xt.layers.test(Y.layers)&&wu(xt,P,Y,Et,Gt,Ot)}}function wu(w,P,Y,H,G,gt){V!==null&&G.isNodeMaterial&&V.setObject(w,G),w.onBeforeRender(R,P,Y,H,G,gt),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(R,P,Y,H,w,gt),G.transparent===!0&&G.side===Be&&G.forceSinglePass===!1?(G.side=fi,G.needsUpdate=!0,R.renderBufferDirect(Y,P,H,G,w,gt),G.side=tn,G.needsUpdate=!0,R.renderBufferDirect(Y,P,H,G,w,gt),G.side=Be):R.renderBufferDirect(Y,P,H,G,w,gt),w.onAfterRender(R,P,Y,H,G,gt)}function Eu(w){let P=0;for(let Y of w)Y.texture!==null&&P++;return P}function pr(w,P,Y){P.isScene!==!0&&(P=Qt);let H=Bt.get(w),G=M.state.lights,gt=M.state.shadowsArray,It=G.state.version,xt=tt.getParameters(w,G.state,gt,P,Y,M.state.lightProbeGridArray),Et=tt.getProgramCacheKey(xt),Ot=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?P.environment:null,H.fog=P.fog;let Gt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=A.get(w.envMap||H.environment,Gt),H.envMapRotation=H.environment!==null&&w.envMap===null?P.environmentRotation:w.envMapRotation,Ot===void 0&&(w.addEventListener("dispose",$t),Ot=new Map,H.programs=Ot,H.programVariants=new Map);let re=Ot.get(Et);if(re!==void 0){if(H.currentProgram===re&&H.lightsStateVersion===It)return Au(w,xt),re}else xt.uniforms=tt.getUniforms(w),V!==null&&w.isNodeMaterial&&V.build(w,Y,xt),w.onBeforeCompile(xt,R),re=tt.acquireProgram(xt,Et),Ot.set(Et,re),H.uniforms=xt.uniforms;let Lt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Lt.clippingPlanes=j.uniform),Au(w,xt),H.needsLights=Kp(w),H.lightsStateVersion=It,H.needsLights&&(Lt.ambientLightColor.value=G.state.ambient,Lt.sunLights.value=G.state.sun,Lt.sunLightShadows.value=G.state.sunShadow,Lt.directionalLights.value=G.state.directional,Lt.directionalLightShadows.value=G.state.directionalShadow,Lt.spotLights.value=G.state.spot,Lt.spotLightShadows.value=G.state.spotShadow,Lt.rectAreaLights.value=G.state.rectArea,Lt.ltc_1.value=G.state.rectAreaLTC1,Lt.ltc_2.value=G.state.rectAreaLTC2,Lt.pointLights.value=G.state.point,Lt.pointLightShadows.value=G.state.pointShadow,Lt.hemisphereLights.value=G.state.hemi,Lt.sunShadowMatrix.value=G.state.sunShadowMatrix,Lt.sunShadowCascade.value=G.state.sunShadowCascade,Lt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Lt.spotLightMatrix.value=G.state.spotLightMatrix,Lt.spotLightMap.value=G.state.spotLightMap,Lt.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=Eu(M.state.lightProbeGridArray),H.currentProgram=re,H.uniformsList=null,re}function $p(w,P,Y,H,G){let gt=Bt.get(w),It=gt.currentProgram.id+","+H+","+G,xt=gt.programVariants.get(It);return xt===void 0?(xt=pr(w,P,Y),gt.programVariants.set(It,xt)):(gt.currentProgram=xt,gt.uniformsList=null,gt.outputColorSpace=H,gt.toneMapping=G),xt}function Tu(w){if(w.uniformsList===null){let P=w.currentProgram.getUniforms();w.uniformsList=Qs.seqWithValue(P.seq,w.uniforms)}return w.uniformsList}function Au(w,P){let Y=Bt.get(w);Y.outputColorSpace=P.outputColorSpace,Y.batching=P.batching,Y.batchingColor=P.batchingColor,Y.instancing=P.instancing,Y.instancingColor=P.instancingColor,Y.instancingMorph=P.instancingMorph,Y.skinning=P.skinning,Y.morphTargets=P.morphTargets,Y.morphNormals=P.morphNormals,Y.morphColors=P.morphColors,Y.morphTargetsCount=P.morphTargetsCount,Y.numClippingPlanes=P.numClippingPlanes,Y.numIntersection=P.numClipIntersection,Y.vertexAlphas=P.vertexAlphas,Y.vertexTangents=P.vertexTangents,Y.toneMapping=P.toneMapping}function Zp(w,P,Y,H,G){P.isScene!==!0&&(P=Qt),Wt.resetTextureUnits();let gt=P.fog,It=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?P.environment:null,xt=q===null?R.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ae.workingColorSpace,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ot=A.get(H.envMap||It,Et),Gt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,re=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!Y.morphAttributes.position,ee=!!Y.morphAttributes.normal,Re=!!Y.morphAttributes.color,Me=en;H.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Me=R.toneMapping);let _e=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ei=_e!==void 0?_e.length:0,Pt=Bt.get(H),ci=M.state.lights;if(ct===!0&&(Rt===!0||w!==F)){let be=w===F&&H.id===W;j.setState(H,w,be)}let ue=!1,qn=!1;H.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==ci.state.version||G.isBatchedMesh&&Pt.batching===!1||!G.isBatchedMesh&&Pt.batching===!0||G.isBatchedMesh&&Pt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Pt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Pt.instancing===!1||!G.isInstancedMesh&&Pt.instancing===!0||G.isSkinnedMesh&&Pt.skinning===!1||!G.isSkinnedMesh&&Pt.skinning===!0||G.isInstancedMesh&&Pt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Pt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Pt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Pt.instancingMorph===!1&&G.morphTexture!==null||Pt.envMap!==Ot||H.fog===!0&&Pt.fog!==gt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==j.numPlanes||Pt.numIntersection!==j.numIntersection)||Pt.vertexAlphas!==Gt||Pt.vertexTangents!==re||Pt.morphTargets!==Lt||Pt.morphNormals!==ee||Pt.morphColors!==Re||Pt.morphTargetsCount!==ei||Pt.numLightProbeGrids!==Eu(M.state.lightProbeGridArray)?ue=!0:(Pt.outputColorSpace!==xt||Pt.toneMapping!==Me)&&(qn=!0):(ue=!0,Pt.__version=H.version);let ii=Pt.currentProgram;(ue===!0||qn===!0)&&(ii=qn===!0?$p(H,P,G,xt,Me):pr(H,P,G),V&&H.isNodeMaterial&&V.onUpdateProgram(H,ii,Pt));let Sa=!1,Sn=!1,Yn=!1,ce=ii.getUniforms(),Xe=Pt.uniforms;if(ut.useProgram(ii.program)&&(Sa=!0,Sn=!0,Yn=!0),H.id!==W&&(W=H.id,Sn=!0),Sa||F!==w){ut.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ce.setValue(L,"projectionMatrix",w.projectionMatrix),ce.setValue(L,"viewMatrix",w.matrixWorldInverse);let ze=ce.map.cameraPosition;ze!==void 0&&ze.setValue(L,qt.setFromMatrixPosition(w.matrixWorld)),ve.logarithmicDepthBuffer&&ce.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ce.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),F!==w&&(F=w,Sn=!0,Yn=!0)}if(Pt.needsLights&&(ci.state.sunShadowMap.length>0&&ce.setValue(L,"sunShadowMap",ci.state.sunShadowMap,Wt),ci.state.directionalShadowMap.length>0&&ce.setValue(L,"directionalShadowMap",ci.state.directionalShadowMap,Wt),ci.state.spotShadowMap.length>0&&ce.setValue(L,"spotShadowMap",ci.state.spotShadowMap,Wt),ci.state.pointShadowMap.length>0&&ce.setValue(L,"pointShadowMap",ci.state.pointShadowMap,Wt)),G.isSkinnedMesh){ce.setOptional(L,G,"bindMatrix"),ce.setOptional(L,G,"bindMatrixInverse");let be=G.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),ce.setValue(L,"boneTexture",be.boneTexture,Wt))}G.isBatchedMesh&&(ce.setOptional(L,G,"batchingTexture"),ce.setValue(L,"batchingTexture",G._matricesTexture,Wt),ce.setOptional(L,G,"batchingIdTexture"),ce.setValue(L,"batchingIdTexture",G._indirectTexture,Wt),ce.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&ce.setValue(L,"batchingColorTexture",G._colorsTexture,Wt));let Li=Y.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&C.update(G,Y,ii),(Sn||Pt.receiveShadow!==G.receiveShadow)&&(Pt.receiveShadow=G.receiveShadow,ce.setValue(L,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&P.environment!==null&&(Xe.envMapIntensity.value=P.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=by()),Sn){if(ce.setValue(L,"toneMappingExposure",R.toneMappingExposure),Pt.needsLights&&Jp(Xe,Yn),gt&&H.fog===!0&&dt.refreshFogUniforms(Xe,gt),dt.refreshMaterialUniforms(Xe,H,ot,At,M.state.transmissionRenderTarget[w.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let be=y,ze=0;for(let Hi of M.state.lightProbeGridArray)Hi.texture!==null&&(be.textures[ze]=Hi.texture,be.min[ze]=Hi.boundingBox.min,be.max[ze]=Hi.boundingBox.max,be.resolution[ze]=Hi.resolution,be.intensity[ze]=Hi.intensity,ze++);for(let Hi in be)be[Hi].length=ze;Xe.probesSH.value=be.textures,Xe.probesMin.value=be.min,Xe.probesMax.value=be.max,Xe.probesResolution.value=be.resolution,Xe.probesIntensity.value=be.intensity}Qs.upload(L,Tu(Pt),Xe,Wt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Qs.upload(L,Tu(Pt),Xe,Wt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ce.setValue(L,"center",G.center),ce.setValue(L,"modelViewMatrix",G.modelViewMatrix),ce.setValue(L,"normalMatrix",G.normalMatrix),ce.setValue(L,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let be=H.uniformsGroups;for(let ze=0,Hi=be.length;ze<Hi;ze++){let Cu=be[ze];St.update(Cu,ii),St.bind(Cu,ii)}}return ii}function Jp(w,P){w.ambientLightColor.needsUpdate=P,w.sunLights.needsUpdate=P,w.sunLightShadows.needsUpdate=P,w.directionalLights.needsUpdate=P,w.directionalLightShadows.needsUpdate=P,w.pointLights.needsUpdate=P,w.pointLightShadows.needsUpdate=P,w.spotLights.needsUpdate=P,w.spotLightShadows.needsUpdate=P,w.rectAreaLights.needsUpdate=P,w.hemisphereLights.needsUpdate=P}function Kp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(w,P,Y){let H=Bt.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Bt.get(w.texture).__webglTexture=P,Bt.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,P){let Y=Bt.get(w);Y.__webglFramebuffer=P,Y.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(w,P=0,Y=0){q=w,$=P,O=Y;let H=null,G=!1,gt=!1;if(w){let xt=Bt.get(w);if(xt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(L.FRAMEBUFFER,xt.__webglFramebuffer),Q.copy(w.viewport),Z.copy(w.scissor),ht=w.scissorTest,ut.viewport(Q),ut.scissor(Z),ut.setScissorTest(ht),W=-1;return}else if(xt.__webglFramebuffer===void 0)Wt.setupRenderTarget(w);else if(xt.__hasExternalTextures)Wt.rebindTextures(w,Bt.get(w.texture).__webglTexture,Bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Gt=w.depthTexture;if(xt.__boundDepthTexture!==Gt){if(Gt!==null&&Bt.has(Gt)&&(w.width!==Gt.image.width||w.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(w)}}let Et=w.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(gt=!0);let Ot=Bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ot[P])?H=Ot[P][Y]:H=Ot[P],G=!0):w.samples>0&&Wt.useMultisampledRTT(w)===!1?H=Bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ot)?H=Ot[Y]:H=Ot,Q.copy(w.viewport),Z.copy(w.scissor),ht=w.scissorTest}else Q.copy(Ft).multiplyScalar(ot).round(),Z.copy(Jt).multiplyScalar(ot).round(),ht=le;if(Y!==0&&(H=D),ut.bindFramebuffer(L.FRAMEBUFFER,H)&&ut.drawBuffers(w,H),ut.viewport(Q),ut.scissor(Z),ut.setScissorTest(ht),G){let xt=Bt.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,xt.__webglTexture,Y)}else if(gt){let xt=P;for(let Et=0;Et<w.textures.length;Et++){let Ot=Bt.get(w.textures[Et]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Et,Ot.__webglTexture,Y,xt)}}else if(w!==null&&Y!==0){let xt=Bt.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xt.__webglTexture,Y)}W=-1};function Ru(w){let P=Bt.get(w);return(P.__readFormat!==w.format||P.__readType!==w.type)&&(P.__readFormat=w.format,P.__readType=w.type,P.__formatReadable=ve.textureFormatReadable(w.format),P.__typeReadable=ve.textureTypeReadable(w.type)),P}this.readRenderTargetPixels=function(w,P,Y,H,G,gt,It,xt=0){if(!(w&&w.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Et=Et[It]),Array.isArray(Et)&&(Et=Et[0]),Et){let Ot=ut.getBoundFramebuffer(L.READ_FRAMEBUFFER);ut.bindFramebuffer(L.READ_FRAMEBUFFER,Et);try{let Gt=w.textures[xt],re=Gt.format,Lt=Gt.type;w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xt);let ee=Ru(Gt);if(ee.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=w.width-H&&Y>=0&&Y<=w.height-G&&L.readPixels(P,Y,H,G,lt.convert(re),lt.convert(Lt),gt)}finally{ut.bindFramebuffer(L.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(w,P,Y,H,G,gt,It,xt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Et=Et[It]),Array.isArray(Et)&&(Et=Et[0]),Et)if(P>=0&&P<=w.width-H&&Y>=0&&Y<=w.height-G){let Ot=ut.getBoundFramebuffer(L.READ_FRAMEBUFFER);ut.bindFramebuffer(L.READ_FRAMEBUFFER,Et);let Gt=w.textures[xt],re=Gt.format,Lt=Gt.type;w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xt);let ee=Ru(Gt);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Re),L.bufferData(L.PIXEL_PACK_BUFFER,gt.byteLength,L.STREAM_READ),L.readPixels(P,Y,H,G,lt.convert(re),lt.convert(Lt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(L.READ_FRAMEBUFFER,Ot);let Me=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await sf(L,Me,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Re),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,gt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Re),L.deleteSync(Me),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,P=null,Y=0){let H=Math.pow(2,-Y),G=Math.floor(w.image.width*H),gt=Math.floor(w.image.height*H),It=P!==null?P.x:0,xt=P!==null?P.y:0;Wt.setTexture2D(w,0),ut.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,It,xt,G,gt),ut.unbindTexture()},this.copyTextureToTexture=function(w,P,Y=null,H=null,G=0,gt=0){let It,xt,Et,Ot,Gt,re,Lt,ee,Re,Me=w.isCompressedTexture?w.mipmaps[gt]:w.image;if(Y!==null)It=Y.max.x-Y.min.x,xt=Y.max.y-Y.min.y,Et=Y.isBox3?Y.max.z-Y.min.z:1,Ot=Y.min.x,Gt=Y.min.y,re=Y.isBox3?Y.min.z:0;else{let ce=Math.pow(2,-G);It=Math.floor(w.width*ce),xt=Math.floor(w.height*ce),w.isDataArrayTexture?Et=Me.depth:w.isData3DTexture?Et=Math.floor(Me.depth*ce):Et=1,Ot=0,Gt=0,re=0}H!==null?(Lt=H.x,ee=H.y,Re=H.z):(Lt=0,ee=0,Re=0);let _e=lt.convert(P.format),ei=lt.convert(P.type),Pt;P.isData3DTexture?(Wt.setTexture3D(P,0),Pt=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Wt.setTexture2DArray(P,0),Pt=L.TEXTURE_2D_ARRAY):(Wt.setTexture2D(P,0),Pt=L.TEXTURE_2D),ut.activeTexture(L.TEXTURE0),ut.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),ut.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ut.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let ci=ut.getParameter(L.UNPACK_ROW_LENGTH),ue=ut.getParameter(L.UNPACK_IMAGE_HEIGHT),qn=ut.getParameter(L.UNPACK_SKIP_PIXELS),ii=ut.getParameter(L.UNPACK_SKIP_ROWS),Sa=ut.getParameter(L.UNPACK_SKIP_IMAGES);ut.pixelStorei(L.UNPACK_ROW_LENGTH,Me.width),ut.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Me.height),ut.pixelStorei(L.UNPACK_SKIP_PIXELS,Ot),ut.pixelStorei(L.UNPACK_SKIP_ROWS,Gt),ut.pixelStorei(L.UNPACK_SKIP_IMAGES,re);let Sn=w.isDataArrayTexture||w.isData3DTexture,Yn=P.isDataArrayTexture||P.isData3DTexture;if(w.isDepthTexture){let ce=Bt.get(w),Xe=Bt.get(P),Li=Bt.get(ce.__renderTarget),be=Bt.get(Xe.__renderTarget);ut.bindFramebuffer(L.READ_FRAMEBUFFER,Li.__webglFramebuffer),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ze=0;ze<Et;ze++)Sn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bt.get(w).__webglTexture,G,re+ze),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bt.get(P).__webglTexture,gt,Re+ze)),L.blitFramebuffer(Ot,Gt,Ot+It,Gt+xt,Lt,ee,Lt+It,ee+xt,L.DEPTH_BUFFER_BIT,L.NEAREST);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||Bt.has(w)){let ce=Bt.get(w),Xe=Bt.get(P);ut.bindFramebuffer(L.READ_FRAMEBUFFER,B),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,z);for(let Li=0;Li<Et;Li++)Sn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.__webglTexture,G,re+Li):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ce.__webglTexture,G),Yn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xe.__webglTexture,gt,Re+Li):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xe.__webglTexture,gt),G!==0?L.blitFramebuffer(Ot,Gt,Ot+It,Gt+xt,Lt,ee,Lt+It,ee+xt,L.COLOR_BUFFER_BIT,L.NEAREST):Yn?L.copyTexSubImage3D(Pt,gt,Lt,ee,Re+Li,Ot,Gt,It,xt):L.copyTexSubImage2D(Pt,gt,Lt,ee,Ot,Gt,It,xt);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Yn?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Pt,gt,Lt,ee,Re,It,xt,Et,_e,ei,Me.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(Pt,gt,Lt,ee,Re,Me.width,Me.height,Et,_e,Me.data):L.texSubImage3D(Pt,gt,Lt,ee,Re,It,xt,Et,_e,ei,Me):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,gt,Lt,ee,It,xt,_e,ei,Me.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,gt,Lt,ee,Me.width,Me.height,_e,Me.data):L.texSubImage2D(L.TEXTURE_2D,gt,Lt,ee,It,xt,_e,ei,Me);ut.pixelStorei(L.UNPACK_ROW_LENGTH,ci),ut.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ue),ut.pixelStorei(L.UNPACK_SKIP_PIXELS,qn),ut.pixelStorei(L.UNPACK_SKIP_ROWS,ii),ut.pixelStorei(L.UNPACK_SKIP_IMAGES,Sa),gt===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(Pt),ut.unbindTexture()},this.initRenderTarget=function(w){Bt.get(w).__webglFramebuffer===void 0&&Wt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Wt.setTextureCube(w,0):w.isData3DTexture?Wt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Wt.setTexture2DArray(w,0):Wt.setTexture2D(w,0),ut.unbindTexture()},this.resetState=function(){$=0,O=0,q=null,ut.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}});var Zf={};ba(Zf,{Office:()=>qh});var $f,wy,Ey,qh,Jf=De(()=>{gi();$f={wall:15328474,column:14604492,shaft:13617597,glass:10470351,stair:12433323,furniture:11570536,seat:4016718},wy=(s,t,e)=>s+(t-s)*e,Ey=s=>s*s*(3-2*s),qh=class{constructor(t,{data:e="data/",quality:i="auto"}={}){this.canvas=t,this.data=e,this.quality=i,this.time="day",this.movers=[],this.stats={calls:0,triangles:0,ms:0,ratio:1},this.listeners={},this.leaves=[],this.planView=!1,this.grow=1,this.renderer=new er({canvas:t,antialias:!0,preserveDrawingBuffer:!0}),this.scene=new ri,this.scene.background=new jt(14673642),this.camera=new Ie(60,1,.05,120),this.camera.rotation.order="YXZ",this.across=84}on(t,e){return(this.listeners[t]||=[]).push(e),()=>{this.listeners[t]=this.listeners[t].filter(i=>i!==e)}}emit(t,e){for(let i of this.listeners[t]||[])i(e)}async load(t=()=>{}){t({loaded:0,total:2,step:"plan"});let e=this.plan=await(await fetch(this.data+"plan.json")).json();t({loaded:1,total:2,step:"drawing"});let i=this.scene,n=(h,u,f,d,p,v,g)=>{let m=new oe(new Qi(d-h,p-u,v-f),g);return m.position.set((h+d)/2,(u+p)/2,(f+v)/2),m};i.add(new Yr(16777215,10129280,2.2));let r=new $r(16773853,1.6);r.position.set(12,14,10),i.add(r),this.sun=r;let a=await new Xr().loadAsync(this.data+e.map.file);a.colorSpace=Je,a.anisotropy=8;let o=e.map.rect,l=new oe(new Ye(o[2]-o[0],o[3]-o[1]).rotateX(-Math.PI/2),new Ln({map:a,color:14209736}));l.position.set((o[0]+o[2])/2,0,(o[1]+o[3])/2),l.userData.floor=!0,i.add(l),this.solid=new Oi,i.add(this.solid);let c={};for(let h in $f)c[h]=new qs({color:$f[h],transparent:h==="glass",opacity:h==="glass"?.35:1,side:Be});for(let h of e.solids){let u=new ns(new Ci(h.ring.map(([d,p])=>new it(d,-p))),{depth:h.y1-h.y0,bevelEnabled:!1}).rotateX(-Math.PI/2),f=new oe(u,c[h.kind]);f.position.y=h.y0,f.userData.solid=h,this.solid.add(f)}this.ceiling=new Oi,i.add(this.ceiling);for(let h of[...e.rooms,{ring:e.outline,ceil:3.02}]){let u=new ss(new Ci(h.ring.map(([d,p])=>new it(d,-p)))).rotateX(Math.PI/2);u.scale(1,1,-1);let f=new oe(u,new qs({color:16052714,side:Be}));f.position.y=h.ceil,this.ceiling.add(f)}for(let h of e.doors){let u={id:h.id,kind:"door",room:h.rooms[0],name:h.leads,at:[(h.opening[0]+h.opening[2])/2,1.05,(h.opening[1]+h.opening[3])/2],open:h.rest,target:h.rest};this.movers.push(u);for(let f of h.leaves){let d=new Oi;d.position.set(f.hinge[0],0,f.hinge[1]);let p=Math.atan2(-f.shut[1],f.shut[0]),g=Math.atan2(-f.open[1],f.open[0])-p;g=Math.atan2(Math.sin(g),Math.cos(g));let m=n(0,.004,g>0?0:-f.t,f.w,f.h,g>0?f.t:0,c[h.kind==="glass"||h.kind==="double"?"glass":"furniture"]);m.userData.mover=h.id,d.add(m),this.scene.add(d),this.leaves.push({mv:u,set:_=>{d.rotation.y=p+g*_}})}}for(let h of e.lifts){let[u,f,d,p]=h.opening,v={id:h.id,kind:"lift",room:"LIFT-LOBBY",name:h.id,at:[(u+d)/2,1.05,(f+p)/2],open:0,target:0};this.movers.push(v);for(let g of[-1,1]){let m=(d-u)/2,_=n(0,.004,0,m,2.1,.04,c.shaft),S=g<0?u:u+m;_.position.set(S+m/2,1.05,f+.03),_.userData.mover=h.id,this.scene.add(_),this.leaves.push({mv:v,set:y=>{_.position.x=S+m/2+g*m*.95*y}})}}this.ray=new Zr,this.resize(),t({loaded:2,total:2,step:"ready"})}fovAcross(t){this.across=t,this.resize()}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight,i=t/e;this.stats.ratio=Math.min(devicePixelRatio,1.5),this.renderer.setPixelRatio(this.stats.ratio),this.renderer.setSize(t,e,!1),this.camera.aspect=i,this.camera.fov=Math.min(2*Math.atan(Math.tan(this.across*Math.PI/360)/i)*180/Math.PI,72),this.camera.updateProjectionMatrix()}move(t,e){for(let i of this.movers)i.id===t&&i.target!==e&&(i.target=e,this.emit("mover",{id:t,kind:i.kind,opening:e>i.open}))}setTime(t){this.time=t;let e={day:[14673642,2.2,1.6],sunset:[15250572,1.5,.8],night:[1712688,1,0]}[t];this.scene.background.set(e[0]),this.scene.children[0].intensity=e[1],this.sun.intensity=e[2]}setVisitor(t,e){this.visitor=[t,e]}setPlanView(t){this.planView=t,this.ceiling.visible=!t&&this.grow>.98}setGrow(t){this.grow=t;let e=Math.max(Ey(t),.002);this.solid.scale.y=e;for(let i of this.leaves)i.mv.hidden=t<.98;this.scene.traverse(i=>{i.userData.mover&&(i.visible=t>=.98)}),this.ceiling.visible=!this.planView&&t>.98}roomAt(t,e){let i=n=>{let r=!1;for(let a=0,o=n.length-1;a<n.length;o=a++)n[a][1]>e!=n[o][1]>e&&t<(n[o][0]-n[a][0])*(e-n[a][1])/(n[o][1]-n[a][1])+n[a][0]&&(r=!r);return r};return this.plan.rooms.find(n=>i(n.ring))?.id??this.plan.areas.find(n=>t>=n.rect[0]&&t<=n.rect[2]&&e>=n.rect[1]&&e<=n.rect[3])?.id??null}pick(t,e){this.camera.updateMatrixWorld(),this.ray.setFromCamera(new it(t,e),this.camera);let i=this.ray.intersectObjects(this.scene.children,!0).find(r=>r.object.visible&&r.object.parent?.visible!==!1&&!(this.planView&&r.point.y>2.695));if(!i)return null;let n=i.face.normal.clone().transformDirection(i.object.matrixWorld);return{point:{x:i.point.x,y:i.point.y,z:i.point.z},normal:{x:n.x,y:n.y,z:n.z},floor:!!i.object.userData.floor,mover:i.object.userData.mover||null,room:this.roomAt(i.point.x,i.point.z)}}render(t){let e=performance.now();for(let n of this.movers)n.open!==n.target&&(n.open+=(n.target-n.open)*(1-Math.exp(-4*t)),Math.abs(n.open-n.target)<.002&&(n.open=n.target));for(let n of this.leaves)n.set(n.mv.open);this.renderer.render(this.scene,this.camera);let i=this.renderer.info.render;Object.assign(this.stats,{calls:i.calls,triangles:i.triangles,ms:wy(this.stats.ms,performance.now()-e,.1)})}}});function Kf(s){let t=new Uint32Array(s),e=Math.round(Math.cbrt(t.length)),i=Uint16Array.from({length:1024},(a,o)=>Jr.toHalfFloat(o/1023)),n=new Uint16Array(t.length*4);if(e**3!==t.length)throw new Error("view.bin has a wrong size");for(let a=0,o=0;a<t.length;a++){let l=t[a];n[o++]=i[l&1023],n[o++]=i[l>>>10&1023],n[o++]=i[l>>>20&1023],n[o++]=15360}let r=new ks(n,e,e,e);return r.format=ti,r.type=ge,r.minFilter=r.magFilter=ie,r.unpackAlignment=8,r.needsUpdate=!0,Mt.uLut.value=r,r}var Vl,Le,Mt,_n,Yh,Gl,jf,Vn=De(()=>{gi();Vl=(...s)=>({value:new N(...s)}),Le=s=>({value:s}),Mt={uDay:Vl(1,1,1),uLamps:Vl(.75,.75,.75),uGlow:Le(1),uExposure:Le(2),uView:Le(1),uDither:Le(1),uLut:Le(null),uRooms:Le(null),uRoomPos:Le([]),uRoomMin:Le([]),uRoomMax:Le([]),uMovers:Le(null),uSeatLight:Le(null),uGrow:Le(1),uSunMap:Le(null),uSunMatrix:Le(new kt),uSunDir:Vl(0,1,0),uSunLight:Vl(0,0,0),uPane:Le([null,null,null,null]),uPaneMatrix:Le([0,1,2,3].map(()=>new kt)),uPanePlane:Le([0,1,2,3].map(()=>new ne)),uPaneEnd:Le([0,1,2,3].map(()=>new it(1,1))),uSkyA:Le(null),uSkyB:Le(null),uSkyGain:{value:new it(1,1)},uSkyMix:Le(0),uWindow:Le(1),uSkyBand:{value:new it(0,1)},uPaper:{value:new ne(0,0,0,0)}};_n=`
uniform highp sampler3D uLut; uniform float uExposure, uView, uDither;
vec3 toView(vec3 c) {
  const mat3 M = mat3(.5593711, .0762207, .0655267, .3047833, .7879718, .1645468, .1358456, .1358075, .7699265);
  vec3 x = clamp((log2(max(M * (c * vec3(.95, 1., 1.08)) * uExposure + .0048, vec3(1e-10))) + 12.) / 17., 0., 1.); float n = float(textureSize(uLut, 0).x);
  vec3 p = textureLod(uLut, (x * (n - 1.) + .5) / n, 0.).rgb; return mix(1.055 * p - .055, 12.92 * pow(p, vec3(2.4)), vec3(lessThan(p, vec3(.0904))));
}
vec3 noise() {
  vec3 h = fract(vec3(gl_FragCoord.xyx) * .1031); h += dot(h, h.yzx + 33.33); vec3 a = fract((h.xxy + h.yzz) * h.zyx);
  h = fract(vec3(gl_FragCoord.yxy + 71.7) * .0973); h += dot(h, h.yzx + 19.19); return (a + fract((h.xxy + h.yzz) * h.zyx) - 1.) * uDither / 255.;
}
vec3 finish(vec3 c) { return uView < .5 ? min(c, vec3(uView < -.5 ? 6. : 400.)) : toView(c) + noise(); }
`,Yh=`
uniform highp sampler2DArray uRooms; uniform vec3 uRoomPos[ROOM_COUNT], uRoomMin[ROOM_COUNT], uRoomMax[ROOM_COUNT];
const float MAX_LOD = float(ROOM_LEVELS - 1);
vec2 octa(vec3 d) { d /= abs(d.x) + abs(d.y) + abs(d.z); return d.y >= 0. ? d.xz : (1. - abs(d.zx)) * vec2(d.x < 0. ? -1. : 1., d.z < 0. ? -1. : 1.); }
vec3 roomTexel(vec2 e, float l, int r) { float s = float(textureSize(uRooms, int(l)).x); return textureLod(uRooms, vec3(((e * .5 + .5) * (s - 2.) + 1.) / s, float(r)), l).rgb; }
vec3 roomLook(vec3 d, float lod, int r) { vec2 e = octa(d); lod = clamp(lod, 0., MAX_LOD); float l = floor(lod), f = lod - l; vec3 a = roomTexel(e, l, r); return f < .01 ? a : mix(a, roomTexel(e, l + 1., r), f); }
vec3 roomLight(vec3 n, int r) { return roomTexel(octa(n), MAX_LOD, r); }                       // light / pi that a surface with this normal gets in the middle of the room
// from the probe to the point where the ray leaves the room box; near walls are seen sharper
vec3 roomBox(vec3 p, vec3 d, int r, float rough, out float local) {
  vec3 a = uRoomMin[r], b = uRoomMax[r]; p = clamp(p, a + 1e-3, b - 1e-3);
  vec3 i = 1. / (d + vec3(equal(d, vec3(0.))) * 1e-6), t = max((a - p) * i, (b - p) * i); float way = min(min(t.x, t.y), t.z); vec3 v = p + d * way - uRoomPos[r];
  local = mix(clamp(rough * sqrt(way / max(length(v), 1e-3)), 0., rough), rough, rough); return v;
}
float roughLod(float r) { return MAX_LOD * r * (2. - r); }
float lum(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
float top(vec3 c) { return max(c.r, max(c.g, c.b)); }
`,Gl=`
uniform sampler2D uSkyA, uSkyB; uniform vec2 uSkyGain; uniform float uSkyMix; uniform vec2 uSkyBand; uniform vec4 uPaper;
vec3 skyLook(vec3 d, float lod) {
  d = normalize(d); vec2 uv = vec2(atan(d.z, d.x) * .15915494 + .5, clamp((.5 - asin(clamp(d.y, -1., 1.)) * .31830989 - uSkyBand.x) / uSkyBand.y, .001, .999));
  vec3 c = textureLod(uSkyA, uv, lod).rgb * uSkyGain.x; if (uSkyMix > .001) c = mix(c, textureLod(uSkyB, uv, lod).rgb * uSkyGain.y, uSkyMix); return c / uExposure;
}
`,jf=`
vec3 fromOcta(vec2 e) { vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x < 0. ? -1. : 1., n.y < 0. ? -1. : 1.); return normalize(n); }
vec3 e9(uint v) { return vec3(float(v & 511u), float((v >> 9) & 511u), float((v >> 18) & 511u)) * exp2(float(int(v >> 27)) - 24.); }
`});function Qf(s){let t=[],e=new N,i=new N,n=new N,r=new N;for(let a of s){let{position:o,rm:l,slot:c}=a.geometry.attributes,h=a.geometry.index;if(!l)continue;let u=!!a.userData.c.movers;for(let f=0;f<h.count;f+=3){let[d,p,v]=[0,1,2].map(M=>h.getX(f+M));if(e.fromBufferAttribute(o,d).applyMatrix4(a.matrixWorld),i.fromBufferAttribute(o,p).applyMatrix4(a.matrixWorld),n.fromBufferAttribute(o,v).applyMatrix4(a.matrixWorld),r.crossVectors(i.clone().sub(e),n.clone().sub(e)),r.length()<1e-5||(r.normalize(),Math.abs(r.y)>.02))continue;(r.x<-.7||r.x<.7&&r.z<0)&&r.negate();let g=r.x*e.x+r.z*e.z,m=u?Math.floor(c.getX(d)/64+.001)-1:-1,_=Math.round(l.getX(d)*(l.normalized?255:1)),S=t.find(M=>M.n[0]*r.x+M.n[1]*r.z>.9995&&Math.abs(M.d-g)<.03&&M.silver===(_===3)&&M.mover===m);S||t.push(S={n:[r.x,r.z],d:g,silver:_===3,mover:m,parts:[]});let y=[e,i,n].map(M=>M.z*S.n[0]-M.x*S.n[1]),E=[e.y,i.y,n.y];S.parts.push([Math.min(...y),Math.max(...y),Math.min(...E),Math.max(...E),_])}}return t.flatMap(({n:a,d:o,silver:l,mover:c,parts:h})=>{let u=[];h.sort((f,d)=>f[0]-d[0]);for(let[f,d,p,v,g]of h){let m=u.at(-1);m&&f<m.b+1.2?(m.b=Math.max(m.b,d),m.y0=Math.min(m.y0,p),m.y1=Math.max(m.y1,v),m.outside&&=g===2):u.push({n:a,d:o,silver:l,mover:c,a:f,b:d,y0:p,y1:v,outside:g===2,rests:!0})}for(let f of u)c>=0&&(f.ends=[f.a,f.b].map(d=>[a[0]*o-a[1]*d,a[1]*o+a[0]*d]));return u})}var ps,We,sr,$h,Ty,Wl,tp,Zh=De(()=>{gi();Vn();ps=4,We=[],sr=new kt,$h=(...s)=>new ne(...s),Ty=s=>.08+.92*(1-s)**5;Wl=class{constructor(t,e){this.planes=t,this.camera=new Ie,this.camera.matrixAutoUpdate=this.camera.matrixWorldAutoUpdate=!1,this.camera.layers.set(e),this.size=new it,this.slots=Array.from({length:ps},(i,n)=>({i:n,plane:null,want:!1,drawn:!1,weight:0,side:1,target:null})),this.dark=0}#e(t,e,i){return new N(t.n[0]*t.d-t.n[1]*e,i,t.n[1]*t.d+t.n[0]*e)}moved(t,e,i){let n=e.elements;for(let r of this.planes)if(r.mover===t){let[[a,o],[l,c]]=r.ends.map(([f,d])=>[n[0]*f+n[8]*d+n[12],n[2]*f+n[10]*d+n[14]]),h=Math.hypot(l-a,c-o),u=[(c-o)/h,(a-l)/h];Object.assign(r,{n:u,d:u[0]*a+u[1]*o,a:o*u[0]-a*u[1],b:c*u[0]-l*u[1],rests:i})}}choose(t,e,i=!1){let n=t.matrixWorld.elements,r=n[12],a=n[13],o=n[14],l=[];sr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let c=sr.elements;for(let h of this.planes){if(!h.rests||i&&!h.silver)continue;let u=Math.abs(h.n[0]*r+h.n[1]*o-h.d);if(u<.03)continue;let f=0,d=Math.min(24,Math.max(2,Math.ceil((h.b-h.a)/.5))),p=(h.b-h.a)/d,v=(h.y1-h.y0)/3;for(let g=0;g<d;g++){let m=0,_=h.a+p*(g+.5);We[0]=h.n[0]*h.d-h.n[1]*_,We[2]=h.n[1]*h.d+h.n[0]*_;for(let S=0;S<3;S++){We[1]=h.y0+v*(S+.5);let y=c[3]*We[0]+c[7]*We[1]+c[11]*We[2]+c[15];if(y<.05||Math.abs(c[0]*We[0]+c[4]*We[1]+c[8]*We[2]+c[12])>y*1.1||Math.abs(c[1]*We[0]+c[5]*We[1]+c[9]*We[2]+c[13])>y*1.1)continue;let E=(We[0]-r)**2+(We[1]-a)**2+(We[2]-o)**2,M=u/Math.sqrt(E);m+=(h.silver?.9:Ty(M))*M*p*v/Math.max(E,.05)}if(m){let S=Math.abs(h.n[1])*p/2+.01,y=Math.abs(h.n[0])*p/2+.01;e.sees([We[0]-S,We[2]-y,We[0]+S,We[2]+y])&&(f+=m)}}h.outside&&(f*=.12+.88*this.dark),this.slots.some(g=>g.plane===h&&g.want)&&(f*=1.3),f>.0012&&l.push([f,h])}return l.sort((h,u)=>u[0]-h[0]).slice(0,ps).map(h=>h[1])}assign(t){for(let e of this.slots)e.want=t.includes(e.plane);for(let e of t)if(!this.slots.some(i=>i.plane===e)){let i=this.slots.find(n=>!n.want&&n.weight<=0);i&&Object.assign(i,{plane:e,want:!0,drawn:!1})}}fade(t){for(let e of this.slots){let i=e.want&&e.drawn?1:0;e.weight=e.plane?.silver?i:i>e.weight?Math.min(i,e.weight+t):Math.max(i,e.weight-t),this.#t(e)}}off(){for(let t of this.slots)t.weight=0,t.want=t.drawn=!1,this.#t(t)}#t(t){let e=Mt.uPanePlane.value[t.i];t.plane?e.set(t.plane.n[0],t.plane.n[1],t.plane.d,t.weight):e.w=0}draw(t,e,i,n,r,a){let o=t.plane,l=n.matrixWorld,c=l.elements,h=Math.sign(o.n[0]*c[12]+o.n[1]*c[14]-o.d)||1,[u,f]=o.n,d=this.camera,p=d.projectionMatrix,v=p.elements;sr.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let g=[[o.a,o.y0],[o.b,o.y0],[o.b,o.y1],[o.a,o.y1]].map(([q,W])=>$h(...this.#e(o,q,W),1).applyMatrix4(sr)),m=.02;if(g=g.flatMap((q,W)=>{let F=g[(W+1)%4],Q=q.w>m?[q]:[];return q.w>m!=F.w>m&&Q.push(q.clone().lerp(F,(m-q.w)/(F.w-q.w))),Q}),!g.length)return!1;let _=[Math.min(...g.map(q=>q.x/q.w)),Math.min(...g.map(q=>q.y/q.w)),Math.max(...g.map(q=>q.x/q.w)),Math.max(...g.map(q=>q.y/q.w))].map(q=>Math.min(1,Math.max(-1,q)));if(_[2]-_[0]<.004||_[3]-_[1]<.004)return!1;e.getDrawingBufferSize(this.size),r===1&&_.forEach((q,W)=>{let F=W%2?this.size.y:this.size.x;_[W]=(W<2?Math.floor:Math.ceil)((q+1)/2*F)/F*2-1});let S=Math.max(16,Math.ceil((_[2]-_[0])/2*this.size.x*r-.001)),y=Math.max(16,Math.ceil((_[3]-_[1])/2*this.size.y*r-.001)),E=Math.ceil(S/128)*128,M=Math.ceil(y/128)*128;t.target?(t.target.width<S||t.target.height<y)&&t.target.setSize(Math.max(E,t.target.width),Math.max(M,t.target.height)):t.target=new me(E,M,{type:ge,samples:4,generateMipmaps:!1,minFilter:ie,magFilter:ie}),t.target.viewport.set(0,0,S,y),t.target.scissor.set(0,0,S,y),t.target.scissorTest=!0,d.matrixWorld.set(1-2*u*u,0,-2*u*f,2*u*o.d,0,1,0,0,-2*u*f,0,1-2*f*f,2*f*o.d,0,0,0,1).multiply(l).multiply(sr.makeScale(-1,1,1)),d.matrixWorldInverse.copy(d.matrixWorld).invert(),d.matrixWorld.decompose(d.position,d.quaternion,d.scale),p.copy(n.projectionMatrix),v[8]*=-1;let x=-_[2],T=-_[0],I=2/(T-x),R=2/(_[3]-_[1]);p.premultiply(sr.set(I,0,0,-I*(x+T)/2,0,R,0,-R*(_[1]+_[3])/2,0,0,1,0,0,0,0,1)),d.projectionMatrixInverse.copy(p).invert(),Object.assign(d,{fov:n.fov,aspect:n.aspect,near:n.near,far:n.far}),a(d,{n:o.n,d:o.d,side:h});let U=S/t.target.width/2,V=y/t.target.height/2;Mt.uPaneMatrix.value[t.i].set(U,0,0,U,0,V,0,V,0,0,.5,.5,0,0,0,1).multiply(p).multiply(d.matrixWorldInverse),Mt.uPaneEnd.value[t.i].set(2*U,2*V);let D=new Ke(new N(u*h,0,f*h),-(o.d*h+.004)).applyMatrix4(d.matrixWorldInverse),B=$h(D.normal.x,D.normal.y,D.normal.z,D.constant),z=$h((Math.sign(B.x)+v[8])/v[0],(Math.sign(B.y)+v[9])/v[5],-1,(1+v[10])/v[14]);B.multiplyScalar(2/B.dot(z)),v[2]=B.x,v[6]=B.y,v[10]=B.z+1,v[14]=B.w,d.projectionMatrixInverse.copy(p).invert();let $=e.getRenderTarget(),O=Mt.uView.value;return Mt.uView.value=-1,e.setRenderTarget(t.target),e.render(i,d),e.setRenderTarget($),Mt.uView.value=O,Mt.uPane.value[t.i]=t.target.texture,t.side=h,t.drawn=!0,!0}dispose(){for(let t of this.slots)t.target?.dispose()}},tp=`
uniform sampler2D uPane[${ps}]; uniform mat4 uPaneMatrix[${ps}]; uniform vec4 uPanePlane[${ps}]; uniform vec2 uPaneEnd[${ps}];
vec3 paneLook(vec3 p, vec3 n, vec3 c) {
  vec4 q, s; vec2 t; vec3 e = p - cameraPosition;   // looked up where the line of sight meets the exact plane: corners are stored in steps of 1 to 2 mm, which bends the image at flat angles
  ${Array.from({length:ps},(s,t)=>`q = uPanePlane[${t}]; if (q.w > 0. && abs(p.x * q.x + p.z * q.y - q.z) < .03 && abs(n.x * q.x + n.z * q.y) > .99) { s = uPaneMatrix[${t}] * vec4(cameraPosition + e * ((q.z - dot(q.xy, cameraPosition.xz)) / dot(q.xy, e.xz)), 1.); t = s.xy / s.w; if (min(t.x, t.y) >= 0. && t.x <= uPaneEnd[${t}].x && t.y <= uPaneEnd[${t}].y) c = mix(c, texture2D(uPane[${t}], t).rgb, q.w); }`).join(`
  `)}
  return c;
}`});function Jh({set:s,maps:t={},lit:e=!1,mover:i=!1,depth:n=!1}){let r={...ua,GLASS:""},a=ip(...np,"uSkyA","uSkyB","uSkyGain","uSkyMix","uSkyBand","uWindow","uPaper","uPane","uPaneMatrix","uPanePlane","uPaneEnd");e&&(r.VX=""),i&&(r.MOVER="",a.uMovers=Mt.uMovers),t.cover&&(r.COVER="",a.uCover={value:t.cover});let o=new Se({defines:r,uniforms:a,vertexShader:ep,fragmentShader:Iy,clipping:!0,transparent:!0,depthWrite:!1,side:Be,toneMapped:!1});return o.forceSinglePass=!0,n&&(r.DEPTH="",o.colorWrite=!1,o.depthWrite=!0),o.blending=Yo,o.blendSrc=jr,o.blendDst=Qr,o.blendSrcAlpha=$o,o.blendDstAlpha=jr,o}function Kh({form:s,set:t=null,unlit:e=!1,maps:i={},lights:n=null,mover:r=!1,mirror:a=null,taps:o=1}){let l={...ua},c=ip(...np),h=s.includes("tex"),u=s.startsWith("seat");h&&(l.TEX="",Object.assign(c,{uNormal:{value:t.normal},uSpec:{value:t.spec},uMetal:{value:t.metal},uEmit:{value:t.emit||0}}),i.color&&(l.COLOR="",c.uColor={value:i.color}),i.nr&&(l.NR="",c.uNr={value:i.nr}),i.cover&&(l.COVER="",c.uCover={value:i.cover}),t.cut&&(l.CUT=""),t.kind==="leaf"&&(l.LEAF=""),t.kind==="screen"&&(l.SCREEN="")),n?(l.LM="",c.uLmDay={value:n.day},c.uLmLamps={value:n.lamps}):e?l.UNLIT=e.toFixed(2):l.VX="",u&&(l.SEAT="",c.uSeatLight=Mt.uSeatLight),r&&(l.MOVER="",c.uMovers=Mt.uMovers),a&&(l.FLOOR="",l.MIRROR_TAPS=o,Object.assign(c,a.uniforms));let f=t&&(t.cut||t.cover||t.kind==="leaf");f&&(l.TWO_SIDED="");let d=!f&&!u&&!a&&!e;d&&(l.BODY="");let p=new Se({defines:l,uniforms:c,vertexShader:ep,fragmentShader:Cy,clipping:!0,side:f||d?Be:tn,toneMapped:!1});return t?.cut&&(p.alphaToCoverage=!0),t?.cover&&(p.transparent=!0,p.forceSinglePass=!0),p}var ep,Ay,Ry,Cy,ip,np,ua,Iy,sp=De(()=>{gi();Vn();Zh();ep=`
attribute float slot; attribute vec2 nor; attribute vec4 tint; uniform float uGrow;
varying vec3 vP, vN; flat varying int vRoom; varying vec4 vTint;
#if defined(TEX) || defined(GLASS)
  varying vec2 vUv;
#endif
#ifndef TEX
  attribute vec4 rm; varying vec4 vRm;
#endif
#ifdef LM
  attribute vec2 uvLight; varying vec2 vUvLight;
#else
  varying vec3 vLight; uniform vec3 uDay, uLamps;
#endif
#if defined(VX) && !defined(SEAT)
  attribute uint day, lamps;
#endif
#ifdef MOVER
  uniform highp sampler2D uMovers;
  #ifdef VX
    attribute uint day1, lamps1;
  #endif
#endif
#ifdef SEAT
  attribute uint pid; attribute vec2 seat; uniform highp sampler2DArray uSeatLight;
#endif
${jf}
#include <clipping_planes_pars_vertex>
void main() {
  vec3 n = fromOcta(max(nor, vec2(-1.))); float room = mod(slot, 64.); vec4 p = vec4(position, 1.);
  #ifdef SEAT
    p = instanceMatrix * p; n = normalize(mat3(instanceMatrix) * n); room = seat.y;
    int i = int(seat.x + .5) + int(pid); ivec2 c = ivec2(i & 2047, i >> 11); vLight = texelFetch(uSeatLight, ivec3(c, 0), 0).rgb * uDay + texelFetch(uSeatLight, ivec3(c, 1), 0).rgb * uLamps;
  #endif
  p = modelMatrix * p;
  #if !defined(LM) && !defined(VX)
    vLight = vec3(0.);
  #endif
  #ifdef MOVER
    int m = int(slot / 64. + 1e-3) - 1; vec4 a = texelFetch(uMovers, ivec2(0, m), 0), b = texelFetch(uMovers, ivec2(1, m), 0), c = texelFetch(uMovers, ivec2(2, m), 0), o = texelFetch(uMovers, ivec2(3, m), 0);
    p = vec4(dot(a, p), dot(b, p), dot(c, p), 1.); n = vec3(dot(a.xyz, n), dot(b.xyz, n), dot(c.xyz, n));
    #ifdef VX
      vLight = mix(e9(day), e9(day1), o.x) * uDay + mix(e9(lamps), e9(lamps1), o.x) * uLamps;
    #endif
  #elif defined(VX) && !defined(SEAT)
    vLight = e9(day) * uDay + e9(lamps) * uLamps;
  #endif
  p.y *= uGrow; vP = p.xyz; vN = n; vRoom = int(min(room + .5, float(ROOM_COUNT - 1)));
  #ifdef GLASS
    vUv = uv; vRm = rm;
  #elif defined(TEX)
    vUv = uv; vTint = vec4(tint.rgb * tint.rgb * 6., tint.a * 2.);
  #else
    vTint = vec4(tint.rgb * tint.rgb, 1.); vRm = vec4(rm.r / 255., rm.g / 255., rm.b > .5 ? exp2(rm.b / 16. - 8.) : 0., rm.a / 255.);
  #endif
  #ifdef LM
    vUvLight = uvLight;
  #endif
  vec4 mvPosition = viewMatrix * p; gl_Position = projectionMatrix * mvPosition;
  #include <clipping_planes_vertex>
}`,Ay=`
uniform sampler2D uMirror; uniform mat4 uMirrorMatrix; uniform vec4 uMirrorInfo; // focal length in texels, mips, 1 = on, height of the floor
vec4 mirrorCubic(vec2 uv, float lod) { // four soft look-ups = cubic spline, hides the blocks of the small mips
  vec2 s = vec2(textureSize(uMirror, int(lod))), q = uv * s - .5, f = fract(q), i = q - f, f2 = f * f, f3 = f2 * f;
  vec2 w0 = (1. - 3. * f + 3. * f2 - f3) / 6., w1 = (4. - 6. * f2 + 3. * f3) / 6., w3 = f3 / 6., w2 = 1. - w0 - w1 - w3, g0 = w0 + w1, g1 = w2 + w3, a = (i - .5 + w1 / g0) / s, b = (i + 1.5 + w3 / g1) / s;
  return g0.y * (g0.x * textureLod(uMirror, vec2(a.x, a.y), lod) + g1.x * textureLod(uMirror, vec2(b.x, a.y), lod)) + g1.y * (g0.x * textureLod(uMirror, vec2(a.x, b.y), lod) + g1.x * textureLod(uMirror, vec2(b.x, b.y), lod));
}
vec3 mirrorLod(vec2 uv, float lod) { float l = floor(lod); return mix(mirrorCubic(uv, l), mirrorCubic(uv, l + 1.), lod - l).rgb; }
vec3 softMirror(vec3 V, vec3 N, float rough) {
  // read two texels above the floor: at the foot of a wall the picture ends, and what lies behind it must not shine through the joint
  float eye = length(cameraPosition - vP), c = max(dot(V, N), .05); vec4 q = uMirrorMatrix * vec4(vP.x, uMirrorInfo.w + 2. * eye / uMirrorInfo.x, vP.z, 1.); vec2 uv = q.xy / q.w;
  float near = textureLod(uMirror, uv, 0.).a, hit = mix(near, textureLod(uMirror, uv, 2.).a, smoothstep(.05, .5, near)) / c, lobe = 1.1 * rough * rough, ry = uMirrorInfo.x * 2. * lobe * hit / (eye + hit), rx = ry * c, stepY = 1. / float(textureSize(uMirror, 0).y);
  #if MIRROR_TAPS > 0
    float lod = clamp(log2(max(rx, ry / float(MIRROR_TAPS + 1)) * 1.2), 0., uMirrorInfo.y - 2.), ws = 0.; vec3 sum = vec3(0.);
    for (int i = -MIRROR_TAPS; i <= MIRROR_TAPS; i++) { float x = float(i) / float(MIRROR_TAPS + 1) * 2., w = exp(-x * x); sum += mirrorLod(clamp(uv + vec2(0., x * ry * stepY), .002, .998), lod) * w; ws += w; } return sum / ws;
  #else
    return mirrorLod(clamp(uv, .002, .998), clamp(log2(sqrt(rx * ry) * 1.4), 0., uMirrorInfo.y - 2.));
  #endif
}`,Ry=`
uniform highp sampler2DShadow uSunMap; uniform mat4 uSunMatrix; uniform vec3 uSunDir, uSunLight;
float sunTap(vec3 q, vec2 slope, vec2 size, vec2 at) { vec2 uv = at / size; return textureLod(uSunMap, vec3(uv, q.z + dot(uv - q.xy, slope)), 0.); }
vec4 sunSide(vec2 f, float k) { vec2 a = (vec2(k) - f) / 5., b = a + .2; a = max(1. - a * a, 0.); b = max(1. - b * b, 0.); a *= a; b *= b; return vec4(k + b / (a + b), a + b); } // where to read two neighbours at once, and their weight
float sunShare(vec3 P, vec3 G, float gl) {
  vec3 q = (uSunMatrix * vec4(P + G * (.004 + .004 * (1. - gl)), 1.)).xyz; q.z -= .00005; if (any(greaterThan(abs(q - .5), vec3(.5)))) return 0.;
  vec3 m = mat3(uSunMatrix) * G, r = vec3(uSunMatrix[0].x, uSunMatrix[1].x, uSunMatrix[2].x), s = vec3(uSunMatrix[0].y, uSunMatrix[1].y, uSunMatrix[2].y), d = vec3(uSunMatrix[0].z, uSunMatrix[1].z, uSunMatrix[2].z); vec3 l = vec3(dot(r, r), dot(s, s), dot(d, d));
  m /= l; vec2 slope = -m.xy / min(m.z, -1e-6), cap = 4. * sqrt(l.z / l.xy); slope = clamp(slope, -cap, cap);
  vec2 size = vec2(textureSize(uSunMap, 0)), c = q.xy * size - .5, i = floor(c), f = c - i; i += .5; vec4 w[5]; for (int k = 0; k < 5; k++) w[k] = sunSide(f, float(k * 2 - 4));
  float n = 0., sum = 0., all = 0.; for (int y = 0; y < 5; y++) for (int x = y & 1; x < 5; x += 2) { float t = sunTap(q, slope, size, i + vec2(w[x].x, w[y].y)), v = w[x].z * w[y].w; n += t; sum += t * v; all += v; }
  if (n < .001 || n > 12.999) return n / 13.;                                                   // all in shade or all in the sun; only the edge needs the other twelve
  for (int y = 0; y < 5; y++) for (int x = 1 - (y & 1); x < 5; x += 2) { float v = w[x].z * w[y].w; sum += sunTap(q, slope, size, i + vec2(w[x].x, w[y].y)) * v; all += v; }
  return sum / all;
}
// The sun only goes down: nothing above the heads of the windows (2.5 m) can lie in it. Up there the roof block of the depth picture would let it through.
float sunHead(float y) { return smoothstep(2.53, 2.5, y); }`,Cy=`
varying vec3 vP, vN; flat varying int vRoom; varying vec4 vTint; uniform vec3 uDay, uLamps; uniform float uGlow;
#ifdef TEX
  varying vec2 vUv; uniform sampler2D uColor, uNr, uCover; uniform float uNormal, uSpec, uMetal, uEmit;
#else
  varying vec4 vRm;
#endif
#ifdef LM
  varying vec2 vUvLight; uniform sampler2D uLmDay, uLmLamps;
#else
  varying vec3 vLight;
#endif
${_n}${Yh}${Ry}
#ifdef FLOOR
${Ay}
#endif
#include <clipping_planes_pars_fragment>
vec3 bend(vec3 N, vec2 xy) { // normal map without stored tangents
  vec3 q0 = dFdx(vP), q1 = dFdy(vP); vec2 s0, s1;
  #ifdef TEX
    s0 = dFdx(vUv); s1 = dFdy(vUv);
  #endif
  vec3 a = cross(q1, N), b = cross(N, q0), T = a * s0.x + b * s1.x, B = a * s0.y + b * s1.y; float d = max(dot(T, T), dot(B, B)), s = d == 0. ? 0. : inversesqrt(d); if (!gl_FrontFacing) s = -s;
  return normalize(T * (xy.x * s) + B * (xy.y * s) + N * sqrt(max(1. - dot(xy, xy), .04)));
}
void main() {
  vec4 diffuseColor = vec4(1.);
  #include <clipping_planes_fragment>
  #ifdef BODY                                        // the inside of a body, seen through a joint: as dark as a joint, lamp shades glow through
  if (!gl_FrontFacing) {
    vec3 dark = roomLight(-normalize(vN), vRoom) * .012;
    #ifndef TEX
      if (vRm.b > 0.) dark += vTint.rgb * vRm.b * uGlow;
    #endif
    gl_FragColor = vec4(finish(dark), 1.); return;
  }
  #endif
  vec3 N = normalize(vN), base = vTint.rgb, glow = vec3(0.); float rough, metal, spec;
  #ifdef TWO_SIDED
    if (!gl_FrontFacing) N = -N;
  #endif
  vec3 G = N;
  #ifdef TEX
    rough = vTint.a; metal = uMetal; spec = uSpec;
    #ifdef COLOR
      vec4 pic = texture2D(uColor, vUv);
      #ifdef CUT
        diffuseColor.a = clamp((pic.a - .5) / max(fwidth(pic.a), 1e-3) + .5, 0., 1.); if (diffuseColor.a < .03) discard;
      #endif
      base *= pic.rgb;
    #endif
    #ifdef SCREEN
      glow = base * uEmit * uGlow; base = vec3(.012);
    #endif
    #ifdef COVER
      diffuseColor.a = texture2D(uCover, vUv).r; if (diffuseColor.a < .02) discard;
    #endif
    #ifdef NR
      vec3 nr = texture2D(uNr, vUv).rgb; rough *= nr.b; N = bend(N, (nr.xy * 2. - 1.) * vec2(uNormal, -uNormal));
    #endif
  #else
    rough = vRm.r; metal = vRm.g; spec = vRm.a; if (vRm.b > 0.) { glow = base * vRm.b * uGlow; base = vec3(0.); }
  #endif
  vec3 dn = max(abs(dFdx(G)), abs(dFdy(G))); rough = min(max(rough, .05) + top(dn), 1.);
  #ifdef LM
    vec3 light = texture2D(uLmDay, vUvLight).rgb * uDay + texture2D(uLmLamps, vUvLight).rgb * uLamps;
  #else
    vec3 light = vLight;
  #endif
  vec3 V = normalize(cameraPosition - vP), middle = roomLight(G, vRoom); float here = lum(middle);
  #ifdef LEAF                                        // a third of the light goes through the leaf
    vec3 other = light * clamp(lum(roomLight(-G, vRoom)) / max(here, 1e-4), .35, 1.7); if (!gl_FrontFacing) { vec3 t = light; light = other; other = t; }
    light = light * .68 + other * .32 * vec3(1.1, 1.12, .85);
  #endif
  float occ = mix(1., clamp(lum(light) / max(here, 1e-4), 0., 1.), smoothstep(0., .5, rough));    // the probe stands in the middle of the room: darker under desks
  #ifdef NR                                          // relief under the light of this room
    light *= clamp(lum(roomLight(N, vRoom)) / max(here, 1e-4), .45, 1.7);
  #endif
  float nv = clamp(dot(N, V), .02, 1.), local; vec3 f0 = mix(vec3(.08 * spec), base, metal), R = reflect(-V, N); R = normalize(mix(R, N, rough * rough * rough * rough)); R = roomBox(vP, R, vRoom, rough, local);
  vec3 seen = roomLook(R, roughLod(local), vRoom) * occ;
  #ifdef FLOOR
    if (uMirrorInfo.z > .5) seen = softMirror(V, N, rough);
  #endif
  vec4 k = rough * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04); vec2 ab = vec2(-1.04, 1.04) * (min(k.x * k.x, exp2(-9.28 * nv)) * k.x + k.y) + k.zw; ab.y *= min(spec * 2., 1.);
  vec3 one = f0 * ab.x + ab.y, avg = f0 + (1. - f0) * .047619; float left = 1. - (ab.x + ab.y); vec3 more = one * avg / (1. - left * avg) * left;   // single and multiple scattering
  vec3 shine = vec3(0.); float gl = dot(G, uSunDir);
  #ifdef LEAF
    gl = abs(gl);
  #endif
  if (uSunLight.r > 0. && gl > 0.) {
    float share = sunHead(vP.y) * sunShare(vP, dot(G, uSunDir) < 0. ? -G : G, gl) * min(gl * 12., 1.), nl = dot(N, uSunDir);
    #ifdef LEAF
      light += uSunLight * share * (nl > 0. ? vec3(.68) : .32 * vec3(1.5, 1.7, .9)) * abs(nl);
    #else
      light += uSunLight * share * max(nl, 0.);
    #endif
    if (share > 0. && nl > 0.) {
      vec3 H = normalize(V + uSunDir); float a = max(rough, .16); a *= a; float a2 = a * a, nh = max(dot(N, H), 0.), vh = max(dot(V, H), 0.), q = nh * nh * (a2 - 1.) + 1., vis = .5 / max(mix(2. * nl * nv, nl + nv, a), 1e-3), fr = pow(1. - vh, 5.);
      shine = uSunLight * share * nl * (a2 / (q * q)) * vis * (f0 + (1. - f0) * fr); shine = min(shine, vec3(mix(12., .35, smoothstep(.16, .4, rough)) / uExposure));
    }
  }
  #ifdef UNLIT
    light = vec3(UNLIT / uExposure); seen = vec3(.3 / uExposure);
  #endif
  vec3 c = base * (1. - metal) * (1. - top(one + more)) * light + seen * one + more * light + shine + glow;
  gl_FragColor = vec4(finish(c), diffuseColor.a);
}`;ip=(...s)=>Object.fromEntries(s.map(t=>[t,Mt[t]])),np=["uDay","uLamps","uGlow","uExposure","uView","uDither","uLut","uRooms","uRoomPos","uRoomMin","uRoomMax","uGrow","uSunMap","uSunMatrix","uSunDir","uSunLight"],ua={ROOM_COUNT:1,ROOM_LEVELS:6},Iy=`
varying vec3 vP, vN, vLight; varying vec2 vUv; varying vec4 vRm;
#ifdef COVER
  uniform sampler2D uCover;
#endif
uniform float uWindow;
${_n}${Yh}${Gl}${tp}
vec3 look(float room, vec3 d, float lod) { if (room > 250.) return skyLook(d, 0.); int r = int(room + .5); float l; return roomLook(roomBox(vP, d, r, 0., l), lod, r); }
vec3 show(vec3 c) { return uView < .5 ? c : toView(c); }
void main() {
  #ifdef DEPTH
    if (texture2D(uCover, vUv).r < .5) discard; gl_FragColor = vec4(0.); return;
  #endif
  vec3 V = normalize(cameraPosition - vP), N = normalize(vN); float here = vRm.g, there = vRm.b; if (dot(N, V) < 0.) { N = -N; here = vRm.b; there = vRm.g; }
  if (vRm.r > 2.5) { gl_FragColor = vec4(show(vec3(.9, .915, .91) * paneLook(vP, N, look(here, reflect(-V, N), 0.))), 1.); return; }   // silver
  float c = clamp(dot(V, N), .01, 1.), t = sqrt(1. - (1. - c * c) / 2.3104), rs = (c - 1.52 * t) / (c + 1.52 * t), rp = (t - 1.52 * c) / (t + 1.52 * c), F = .5 * (rs * rs + rp * rp);
  vec3 a = pow(vec3(.88, .935, .915), vec3(1. / t)), T = (1. - F) * (1. - F) * a / (1. - F * F * a * a), R = F + F * a * T, L = R * paneLook(vP, N, look(here, reflect(-V, N), there > 250. ? mix(4., 2.5, uWindow) : 2.5)), behind = max(look(there, -V, 1.5), vec3(.004));
  #ifdef COVER
    float film = min(texture2D(uCover, vUv).r * 1.7, .93); L = mix(L, .3 * vLight + 1.15 * look(there, -V, 1.8), film); T *= 1. - film;      // satin film: only soft colours of the room behind come through
  #endif
  L *= there > 250. ? uWindow : .65; // inner panes: seen as through the polarising filter that interior photographers use. Windows: the sky is shown darker than it is, like a photographer's blended picture, so the room's image in the window pane goes down with it
  vec3 b1 = behind * .5, b2 = behind * 2., d1 = show(b1), d2 = show(b2), e1 = show(b1 * T + L), e2 = show(b2 * T + L); float k = clamp(dot((e2 - e1) / max(d2 - d1, vec3(1e-3)), vec3(.3, .4, .3)), 0., 1.);
  gl_FragColor = vec4(max(e1 - k * d1, 0.), 1. - k);
}`});async function ap(s){let t=await fetch(s);if(!t.ok)throw new Error(`${s}: ${t.status}`);let e=new Uint8Array(await t.arrayBuffer());return e[0]!==31||e[1]!==139?e:new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function jh(s,t,e,[i,n]){let r=i.BYTES_PER_ELEMENT,a=new i(e*n);for(let o=0;o<n;o++){let l=t+o*r*e,c=0;if(r===1)for(let h=0,u=o;h<e;h++,u+=n)a[u]=c=c+s[l+h]&255;else if(r===2)for(let h=0,u=o;h<e;h++,u+=n)a[u]=c=c+(s[l+h]|s[l+e+h]<<8)&65535;else for(let h=0,u=o;h<e;h++,u+=n)a[u]=c=c+(s[l+h]|s[l+e+h]<<8|s[l+2*e+h]<<16|s[l+3*e+h]<<24)|0}return a}function Qh(s,t,e,i){let n=new ai,r={};for(let o in rp)o in t.at&&(r[o]=jh(s,t.at[o],t.v,rp[o]));let a=new Gs(r.pos,4);if(n.setAttribute("position",new In(a,3,0)),n.setAttribute("slot",new In(a,1,3)),n.setAttribute("nor",new Pe(r.nor,2,!0)),r.uv){let o=new Float32Array(r.uv.length),l=t.uv||[1,1];for(let c=0;c<o.length;c++)o[c]=r.uv[c]/65535*l[c&1];n.setAttribute("uv",new Pe(o,2))}r.tint&&n.setAttribute("tint",new Pe(r.tint,4,!0)),r.rm&&n.setAttribute("rm",new Pe(r.rm,4)),r.uv1&&n.setAttribute("uvLight",new Pe(r.uv1,2,!0));for(let o of["day","lamps","day1","lamps1","pid"])if(r[o]){let l=new Pe(r[o],1);l.gpuType=Ks,n.setAttribute(o,l)}return n.setIndex(new Pe(jh(s,t.at.index,t.i,[t.wide?Uint32Array:Uint16Array,1]),1)),t.box&&(n.boundingSphere=Py(t.box,e,i)),n}function op(s){let t=new ai,e=s.map(u=>u.attributes.position.count),i=e.reduce((u,f)=>u+f,0),n=s.reduce((u,f)=>u+f.index.count,0),r=(u,f)=>{let d=new u[0].constructor(i*f),p=0;for(let v of u)d.set(v,p),p+=v.length;return d},a=new Gs(r(s.map(u=>u.attributes.position.data.array),4),4);t.setAttribute("position",new In(a,3,0)),t.setAttribute("slot",new In(a,1,3));for(let u in s[0].attributes)if(u!=="position"&&u!=="slot"){let f=s[0].attributes[u],d=new Pe(r(s.map(p=>p.attributes[u].array),f.itemSize),f.itemSize,f.normalized);d.gpuType=f.gpuType,t.setAttribute(u,d)}let o=new(i>65535?Uint32Array:Uint16Array)(n),l=[],c=0,h=0;return s.forEach((u,f)=>{l.push(c);let d=u.index.array;for(let p=0;p<d.length;p++)o[c++]=d[p]+h;h+=e[f]}),t.setIndex(new Pe(o,1)),{geometry:t,first:l}}async function tu(s,{srgb:t=!1,half:e=!1,repeat:i=!0,anisotropy:n=8}={}){let r=await fetch(s);if(!r.ok)throw new Error(`${s}: ${r.status}`);let a=await r.arrayBuffer(),o={premultiplyAlpha:"none",colorSpaceConversion:"none"},l=new Blob([a],{type:Ly[s.split(".").pop()]}),c=await createImageBitmap(l,o);if(e&&c.width>512){let u=await createImageBitmap(c,{...o,resizeWidth:c.width/2,resizeHeight:c.height/2,resizeQuality:"high"});c.close(),c=u}let h=new je(c);return h.flipY=!1,h.colorSpace=t?Je:bi,h.wrapS=h.wrapT=i?Rn:Ai,h.anisotropy=n,h.needsUpdate=!0,h.onUpdate=()=>{c.close(),h.onUpdate=null},h}function lp(s,{n:t,w:e,h:i,first:n,day:r,lamps:a}){let o=new Uint32Array(e*i*2),l=new Float32Array(1),c=new Uint32Array(l.buffer);[r,a].forEach(({at:u,top:f},d)=>{let[p,v,g]=u.map(_=>jh(s,_,t,[Uint8Array,1])),m=0;for(let _=0;_<t;_++){for(;_>=n[m+1];)m++;let S=(p[_]/255)**2*f[m],y=S*v[_]/64,E=S*g[_]/64,M=Math.max((S-.2126*y-.0722*E)/.7152,0),x=Math.max(y,M,E);if(x<1e-6)continue;l[0]=x;let T=Math.max((c[0]>>>23)-127,-16)+1,I=2**(9-T);Math.round(x*I)>511&&(T++,I/=2),o[d*e*i+_]=(T+15<<27|Math.round(E*I)<<18|Math.round(M*I)<<9|Math.round(y*I))>>>0}});let h=new Cn(o,e,i,2);return h.format=hs,h.type=cs,h.internalFormat="RGB9_E5",h.minFilter=h.magFilter=fe,h.needsUpdate=!0,h}var rp,Py,Ly,cp=De(()=>{gi();rp={pos:[Uint16Array,4],nor:[Int16Array,2],uv:[Uint16Array,2],tint:[Uint8Array,4],rm:[Uint8Array,4],uv1:[Uint16Array,2],day:[Uint32Array,1],lamps:[Uint32Array,1],day1:[Uint32Array,1],lamps1:[Uint32Array,1],pid:[Uint32Array,1]};Py=(s,t,e)=>{let i=new N(...s.slice(0,3)),n=new N(...s.slice(3)),r=new Ji(i.clone().add(n).multiplyScalar(.5),i.distanceTo(n)/2);return r.center.sub(new N(...t)).divideScalar(e),r.radius/=e,r};Ly={avif:"image/avif",webp:"image/webp",png:"image/png",jpg:"image/jpeg"}});var Xl,hp=De(()=>{gi();Xl=class{constructor(t=Math.min(4,(navigator.hardwareConcurrency||4)-1)){this.next=0,this.jobs=new Map,this.id=0,this.pool=Array.from({length:Math.max(1,t)},()=>{let e=new Worker(new URL("./exr-worker.js",import.meta.url),{type:"module"});return e.onmessage=i=>{let n=this.jobs.get(i.data.id);this.jobs.delete(i.data.id),i.data.error?n.no(new Error(i.data.error)):n.ok(i.data)},e.onerror=i=>{for(let n of this.jobs.values())n.no(new Error(i.message||"worker failed"))},e})}decode(t,e=[]){let i=++this.id;return new Promise((n,r)=>{this.jobs.set(i,{ok:n,no:r}),this.pool[this.next++%this.pool.length].postMessage({id:i,...t},e)})}async load(t,{half:e=!1}={}){let i=await this.decode({url:new URL(t,location.href).href,half:e}),n=e?new Ki(i.data,i.width,i.height,ti,ge):new Ki(i.data,i.width,i.height,hs,cs);return n.minFilter=n.magFilter=ie,n.generateMipmaps=!1,n.flipY=!1,n.unpackAlignment=4,n.colorSpace=bi,n.channel=1,n.needsUpdate=!0,n.userData={ms_parse:i.ms_parse,ms_pack:i.ms_pack,bytes:i.bytes},n.onUpdate=()=>{n.image.data=null,n.onUpdate=null},n}dispose(){this.pool.forEach(t=>t.terminate())}}});var ql,up=De(()=>{gi();Vn();ql=class{constructor({height:t=0,scale:e=.5,samples:i=0,layer:n=null,overscan:r=1.06,clipBias:a=.001,every:o=1}={}){Object.assign(this,{height:t,scale:e,samples:i,overscan:r,clipBias:a,every:o,enabled:!0,count:0,floors:null}),this.camera=new Ie,this.camera.matrixAutoUpdate=this.camera.matrixWorldAutoUpdate=!1,n!==null&&this.camera.layers.set(n),this.raw=new me(4,4,{type:ge,samples:i,generateMipmaps:!1,minFilter:ie,depthTexture:new ui(4,4,Qe)}),this.soft=new me(4,4,{type:ge,depthBuffer:!1,generateMipmaps:!0,minFilter:Bi,magFilter:ie}),this.uniforms={uMirror:{value:this.soft.texture},uMirrorMatrix:{value:new kt},uMirrorInfo:{value:new ne(1,1,0,t)}},this._inv=new kt,this._size=new it,this._plane=new Ke,this._frustum=new ji,this._m=new kt,this._v=new ne,this._q=new ne,this._quad=new oe(new Ye(2,2),new Nn({glslVersion:us,depthTest:!1,depthWrite:!1,uniforms:{c:{value:this.raw.texture},d:{value:this.raw.depthTexture},inv:{value:this._inv},h:{value:t}},vertexShader:"in vec3 position; void main(){ gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:`precision highp float; uniform highp sampler2D c, d; uniform highp mat4 inv; uniform highp float h; out highp vec4 o;
				void main(){ ivec2 i = ivec2( gl_FragCoord.xy ); float z = texelFetch( d, i, 0 ).r; vec4 p = inv * vec4( gl_FragCoord.xy / vec2( textureSize( d, 0 ) ) * 2. - 1., z * 2. - 1., 1. );
					o = vec4( min( texelFetch( c, i, 0 ).rgb, vec3( 200. ) ), z < 1. ? clamp( p.y / p.w - h, 0., 20. ) : 20. ); }`})),this._quad.frustumCulled=!1,this._scene=new ri,this._scene.add(this._quad),this._cam=new di}visible(t){return this.floors?(this._frustum.setFromProjectionMatrix(this._m.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.floors.some(e=>this._frustum.intersectsBox(e))):!0}update(t,e,i){let n=this.uniforms.uMirrorInfo.value;if(i.parent===null&&i.updateMatrixWorld(),!this.enabled||i.matrixWorld.elements[13]<=this.height||!this.visible(i))return n.z=0,this.count=0,!1;t.getDrawingBufferSize(this._size);let r=Math.max(16,Math.round(this._size.x*this.scale/16)*16),a=Math.max(16,Math.round(this._size.y*this.scale/16)*16);if((this.raw.width!==r||this.raw.height!==a)&&(this.raw.setSize(r,a),this.soft.setSize(r,a),this.count=0),this.count++%this.every&&n.z)return!1;let o=this.camera,l=o.projectionMatrix,c=this.height,h=l.elements;o.matrixWorld.set(1,0,0,0,0,-1,0,2*c,0,0,1,0,0,0,0,1).multiply(i.matrixWorld).multiply(this._m.makeScale(-1,1,1)),o.matrixWorldInverse.copy(o.matrixWorld).invert(),o.matrixWorld.decompose(o.position,o.quaternion,o.scale),l.copy(i.projectionMatrix),h[8]*=-1;for(let g of[0,8,5,9])h[g]/=this.overscan;this.uniforms.uMirrorMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(l).multiply(o.matrixWorldInverse),n.set(h[5]*a/2,Math.floor(Math.log2(Math.max(r,a))),1,c),this._plane.set(new N(0,1,0),-c).applyMatrix4(o.matrixWorldInverse);let u=this._v.set(this._plane.normal.x,this._plane.normal.y,this._plane.normal.z,this._plane.constant),f=this._q.set((Math.sign(u.x)+h[8])/h[0],(Math.sign(u.y)+h[9])/h[5],-1,(1+h[10])/h[14]);u.multiplyScalar(2/u.dot(f)),h[2]=u.x,h[6]=u.y,h[10]=u.z+1-this.clipBias,h[14]=u.w,o.projectionMatrixInverse.copy(l).invert(),this._inv.multiplyMatrices(o.matrixWorld,o.projectionMatrixInverse);let d=t.getRenderTarget(),p=Mt.uView.value,v=t.shadowMap.autoUpdate;return Mt.uView.value=0,t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.raw),t.render(e,o),t.setRenderTarget(this.soft),t.render(this._scene,this._cam),t.setRenderTarget(d),Mt.uView.value=p,t.shadowMap.autoUpdate=v,!0}get megabytes(){return this.raw.width*this.raw.height*(12+8*1.333+this.samples*12)/1048576}dispose(){this.raw.depthTexture.dispose(),this.raw.dispose(),this.soft.dispose(),this._quad.material.dispose(),this._quad.geometry.dispose()}}});var Yl,dp=De(()=>{gi();Vn();Yl=class{constructor(t,e,i,{size:n=256,near:r=.05,far:a=80,layer:o=null,array:l=!1,octSize:c=256}={}){this.renderer=t,this.scene=e,this.rooms=i,this.pmrem=new tr(t),this.cube=new fs(n,{type:ge,generateMipmaps:!1,minFilter:ie}),this.camera=new Bn(r,a,this.cube),o!==null&&this.camera.layers.set(o),this.dirty=new Set(i.keys());let h=Math.max(256,n);this.one=this.pmrem.fromCubemap(this.cube.texture),this.before=()=>{},l&&this._initArray(c)}capture(t){this.before(t);let e=this.rooms[t],i=Mt.uView.value;Mt.uView.value=0,this.camera.position.copy(e.position),this.camera.update(this.renderer,this.scene),Mt.uView.value=i,this.pmrem.fromCubemap(this.cube.texture,this.one),this.array&&this._copy(t),this.dirty.delete(t)}captureAll(t=2){for(let e=0;e<t;e++)this.rooms.forEach((i,n)=>this.capture(n))}invalidate(){this.rooms.forEach((t,e)=>this.dirty.add(e))}update(t=0){return this.dirty.size?(this.capture(this.dirty.has(t)?t:this.dirty.values().next().value),!0):!1}_initArray(t){let e=new Cr(t,t,this.rooms.length,{type:ge,depthBuffer:!1,minFilter:Bi,magFilter:ie});e.texture.generateMipmaps=!1;let i=Math.log2(Math.max(256,this.cube.width))-2;for(let n=0;n<i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});this.array={target:e,texture:e.texture,size:t,levels:i,rooms:this.rooms},this._oct=new oe(new Ye(2,2),new Nn({glslVersion:us,depthTest:!1,depthWrite:!1,uniforms:{env:{value:null},lod:{value:0},size:{value:0}},vertexShader:"in vec3 position; void main(){ gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:`precision highp float; uniform samplerCube env; uniform float lod, size; out vec4 o;
				void main(){ vec2 e = ( gl_FragCoord.xy - 1. )/( size - 2. )*2. - 1.;                       // one texel border holds the wrapped neighbour
					if( abs( e.x ) > 1. ) e = vec2( sign( e.x )*2. - e.x, -e.y ); if( abs( e.y ) > 1. ) e = vec2( -e.x, sign( e.y )*2. - e.y );
					vec3 d = vec3( e.x, 1. - abs( e.x ) - abs( e.y ), e.y ); if( d.y < 0. ) d.xz = ( 1. - abs( d.zx ) )*vec2( d.x < 0. ? -1. : 1., d.z < 0. ? -1. : 1. );
					o = vec4( textureLod( env, normalize( d ), lod ).rgb, 1. ); }`})),this._oct.frustumCulled=!1,this._octScene=new ri,this._octScene.add(this._oct),this._octCam=new di}_copy(t){let e=this._oct.material.uniforms,i=this.array,n=this.renderer,r=n.getRenderTarget();e.env.value=this.one.texture;for(let a=0;a<i.levels;a++)e.lod.value=a,e.size.value=i.size>>a,n.setRenderTarget(i.target,t,a),n.render(this._octScene,this._octCam);n.setRenderTarget(r)}dispose(){this.cube.dispose(),this.pmrem.dispose(),this.one.dispose(),this.array?.target.dispose()}}});var Dy,eu,$l,fp=De(()=>{gi();Vn();Dy=2**24,eu=[2.52,3.42],$l=class{constructor(t,e,{dir:i,light:n,solid:r=[]},a,o,l=!1){this.renderer=t,this.scene=e,this.light=new N(...n);let c=this.dir=new N(...i).normalize(),h=this.camera=new rs(-1,1,1,-1,0,1),u=a.getCenter(new N),f=new He,d=new N;h.position.copy(u).addScaledVector(c,40),h.lookAt(u),h.updateMatrixWorld(!0);for(let M=0;M<8;M++)f.expandByPoint(d.set(M&1?a.max.x:a.min.x,M&2?a.max.y:a.min.y,M&4?a.max.z:a.min.z).applyMatrix4(h.matrixWorldInverse));Object.assign(h,{left:f.min.x-.1,right:f.max.x+.1,bottom:f.min.y-.1,top:f.max.y+.1,near:-f.max.z-1,far:-f.min.z+1}),h.updateProjectionMatrix();let p=h.right-h.left,v=h.top-h.bottom,g=Math.max(Math.sqrt(p*v/Dy)*(l?2:1),Math.max(p,v)/t.capabilities.maxTextureSize),m=Math.floor(p/g),_=Math.floor(v/g),S=new ui(m,_,Qe);S.compareFunction=la,S.minFilter=S.magFilter=ie,this.target=new me(m,_,{format:js,type:oi,generateMipmaps:!1,minFilter:fe,magFilter:fe,depthTexture:S,stencilBuffer:!1}),Mt.uSunMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(h.projectionMatrix).multiply(h.matrixWorldInverse),Mt.uSunDir.value.copy(c);let y=(M,x,T)=>new ns(M.map(I=>new Ci(I.map(R=>new it(R[0],R[1])))),{depth:T-x,bevelEnabled:!1}).rotateX(Math.PI/2),E=y(o,...eu);this.roof=new oe(E,new Ln({side:Be,colorWrite:!1})),this.roof.position.y=eu[1],r.length&&this.roof.add(new oe(y(r.map(([M,x,T,I])=>[[M,x],[T,x],[T,I],[M,I]]),-.05,eu[1]),this.roof.material)),this.roof.updateMatrixWorld(),this.roof.visible=!1,e.add(this.roof)}draw(){let t=this.renderer,e=t.getContext(),i=e.enable,n=t.getRenderTarget();Mt.uSunMap.value=null,this.roof.visible=!0,e.disable(e.CULL_FACE),e.enable=r=>{r!==e.CULL_FACE&&i.call(e,r)};try{t.setRenderTarget(this.target),t.clear(),t.render(this.scene,this.camera)}finally{delete e.enable,e.enable=i,t.resetState(),t.setRenderTarget(n),this.roof.visible=!1,Mt.uSunMap.value=this.target.depthTexture}}strength(t){Mt.uSunLight.value.copy(this.light).multiplyScalar(t)}dispose(){this.target.dispose(),this.target.depthTexture.dispose()}}});var ms,yn,pp,Zl,mp,gp=De(()=>{gi();ms=Math.PI*2,yn=new N,pp=new kt,Zl=class{constructor(t,{bins:e=2048,eps:i=.05,grow:n=.001}={}){this.walls=t.map(r=>[r[0]-n,r[1]-n,r[2]+n,r[3]+n]),this.n=e,this.eps=i,this.depth=new Float32Array(e),this.x=0,this.z=0,this.ux=new Float32Array(e),this.uz=new Float32Array(e);for(let r=0;r<e;r++){let a=(r+.5)/e*ms;this.ux[r]=Math.cos(a),this.uz[r]=Math.sin(a)}}look(t,e=0,i=0){let{depth:n,n:r}=this;if(t){t.updateMatrixWorld();let a=t.matrixWorld.elements;this.x=a[12],this.z=a[14],pp.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse);let o=Math.atan2(-a[10],-a[8]),l=0,c=0;for(let[f,d]of[[-1,-1],[1,-1],[-1,1],[1,1]]){yn.set(f,d,.5).applyMatrix4(pp);let p=Math.atan2(yn.z-this.z,yn.x-this.x)-o;p-=Math.round(p/ms)*ms,l=Math.min(l,p),c=Math.max(c,p)}yn.set(0,a[9]<0?1:-1,0).transformDirection(t.matrixWorldInverse);let h=Math.tan(t.fov*Math.PI/360)/t.zoom;if(yn.z<-1e-6&&Math.abs(yn.y/yn.z)<h&&Math.abs(yn.x/yn.z)<h*t.aspect||c-l>Math.PI)n.fill(1e9);else{n.fill(0);let f=Math.floor((o+l)/ms*r)-1,d=Math.ceil((o+c)/ms*r)+1;for(let p=f;p<=d;p++)n[(p%r+r)%r]=1e9}}else this.x=e,this.z=i,n.fill(1e9);for(let a of this.walls)this.#e(a,!0);return this}before(t,e){let i=this.walls,{n:[n,r],d:a,side:o}=e,l=(c,h)=>o*(n*c+r*h-a);return this.walls=i.map(c=>{let h=[l(c[0],c[1]),l(c[2],c[1]),l(c[2],c[3]),l(c[0],c[3])];if(Math.max(...h)<.005)return null;if(Math.min(...h)>=0)return c;let u=c.slice();if(Math.abs(n)>.999)u[o*n>0?0:2]=a*n;else if(Math.abs(r)>.999)u[o*r>0?1:3]=a*r;else return null;return u}).filter(Boolean),this.look(t),this.walls=i,this}sees(t){return this.#e(t,!1)}#e([t,e,i,n],r){let{x:a,z:o}=this,l=r?0:.05;return a>t-l&&a<i+l&&o>e-l&&o<n+l?!r:a<=t&&this.#t(t,e,t,n,r)||a>=i&&this.#t(i,e,i,n,r)||o<=e&&this.#t(t,e,i,e,r)||o>=n&&this.#t(t,n,i,n,r)}#t(t,e,i,n,r){let{depth:a,ux:o,uz:l,n:c,eps:h}=this;t-=this.x,e-=this.z,i-=this.x,n-=this.z;let u=Math.atan2(e,t)/ms*c,f=Math.atan2(n,i)/ms*c;if(f-=Math.round((f-u)/c)*c,f<u){let _=u;u=f,f=_}let d=n-e,p=t-i,v=d*t+p*e,g=Math.ceil(u-.5),m=Math.floor(f-.5);for(let _=g;_<=m;_++){let S=(_%c+c)%c;if(a[S]===0)continue;let y=v/(d*o[S]+p*l[S]);if(r)y>0&&y<a[S]&&(a[S]=y);else if(y<a[S]+h)return!0}if(!r){let _=Math.min(Math.hypot(t,e),Math.hypot(i,n));for(let S of[g-1,m+1]){let y=(S%c+c)%c;if(a[y]>0&&_<a[y]+h)return!0}}return!1}apply(t){for(let e of t)e.object.visible=this.any(e)}any(t){let e=t.rects;if(e.length===1)return this.sees(e[0]);if(t.all||=[Math.min(...e.map(i=>i[0])),Math.min(...e.map(i=>i[1])),Math.max(...e.map(i=>i[2])),Math.max(...e.map(i=>i[3]))],!this.sees(t.all))return!1;for(let i=0;i<e.length;i++)if(this.sees(e[i]))return!0;return!1}instances(t,e){let i=t.userData.all||={matrix:t.instanceMatrix.array.slice(),key:""},n=[];for(let o=0;o<e.length;o++)this.sees(e[o])&&n.push(o);let r=n.join();if(t.visible=n.length>0,r===i.key)return;i.key=r,t.count=n.length;let a=t.geometry.attributes.bakeSlot;n.forEach((o,l)=>{t.instanceMatrix.array.set(i.matrix.subarray(o*16,o*16+16),l*16),a&&(a.array[l]=o)}),t.instanceMatrix.needsUpdate=!0,a&&(a.needsUpdate=!0)}},mp=(s,{n:[t,e],d:i,side:n})=>n*(t*(n*t>0?s[2]:s[0])+e*(n*e>0?s[3]:s[1])-i)>.003});async function vp(s=20){let t=[],e=0;for(let i=0;i<=s;i++){let n=await new Promise(requestAnimationFrame);i&&t.push(n-e),e=n}return xp(t,.5)}var xp,Jl,_p=De(()=>{xp=(s,t)=>{let e=[...s].sort((i,n)=>i-n);return e.length?e[Math.min(e.length-1,Math.floor(t*e.length))]:0};Jl=class{constructor(t,{min:e=.75,max:i=1.5,slow:n=20,period:r=1e3/60,start:a=Math.min(devicePixelRatio,i),onChange:o=()=>{}}={}){Object.assign(this,{renderer:t,min:e,max:i,slow:n,period:r,onChange:o,ratio:a,cap:i,a:[],wait:60,down:null,raised:!1,good:0}),t.setPixelRatio(a)}tick(t){if(t>250){this.a.length=0;return}if(this.wait-- >0||(this.a.push(t),this.a.length<24))return;let e=xp(this.a,.75),i=this.down;if(this.a.length=0,this.down=null,i&&e>i.late*.9){this.period=e,this.set(i.ratio);return}e>Math.max(this.slow,this.period*1.25)?(this.good=0,this.raised&&(this.cap=this.ratio*.93),this.raised=!1,this.ratio>this.min&&(this.down={late:e,ratio:this.ratio},this.set(Math.max(this.min,this.ratio*Math.max(.7,Math.sqrt(15/e)))))):++this.good>8&&this.ratio*1.08<=this.cap&&(this.good=0,this.raised=!0,this.set(this.ratio*1.08))}set(t){this.ratio=+t.toFixed(3),this.renderer.setPixelRatio(this.ratio),this.wait=12,this.onChange(this.ratio)}}});var Ny,yp,iu,Kl,rr,nu=De(()=>{gi();Ny="void main() { gl_Position = vec4(position.xy, 0., 1.); }",yp={depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:Ny},iu=[.1,.09,.07],Kl=`
uniform sampler2D uGlowA, uGlowB; uniform vec3 uLens; // near glow, wide glow, darker corners
vec3 lens(vec3 c, vec2 uv, float ratio) {
  if (uLens.x + uLens.z <= 0.) return c; vec2 d = (uv - .5) * vec2(ratio, 1.) / length(vec2(ratio, 1.)) * 2.; float r2 = dot(d, d);
  vec3 g = texture2D(uGlowA, uv).rgb * uLens.x + texture2D(uGlowB, uv).rgb * uLens.y; return (1. - (1. - c) * (1. - min(g, vec3(1.)))) * (1. - uLens.z * r2 * r2);
}`,rr=class{constructor(t){this.R=t,this.cam=new di,this.scene=new ri,this.quad=new oe(new Ye(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e=()=>new me(4,4,{type:ge,minFilter:ie,magFilter:ie,generateMipmaps:!1,depthBuffer:!1});this.a=[e(),e()],this.b=[e(),e()],this.small=new Se({...yp,uniforms:{t:{value:null},s:{value:new it},low:{value:0}},fragmentShader:`uniform sampler2D t; uniform vec2 s; uniform float low;
      void main() { vec2 uv = gl_FragCoord.xy * s; vec3 sum = vec3(0.); for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) { vec3 c = clamp(texture2D(t, uv + (vec2(x, y) - 1.5) * .25 * s).rgb, 0., 1.); float m = max(c.r, max(c.g, c.b)); sum += c * smoothstep(low, 1., m); } gl_FragColor = vec4(sum / 16., 1.); }`}),this.soft=new Se({...yp,uniforms:{t:{value:null},d:{value:new it}},fragmentShader:`uniform sampler2D t; uniform vec2 d;
      void main() { vec2 uv = gl_FragCoord.xy / vec2(textureSize(t, 0)); vec3 sum = vec3(0.); float ws = 0.; for (int i = -6; i <= 6; i++) { float x = float(i), w = exp(-x * x / 12.); sum += texture2D(t, uv + d * x).rgb * w; ws += w; } gl_FragColor = vec4(sum / ws, 1.); }`}),this.uniforms={uGlowA:{value:this.a[0].texture},uGlowB:{value:this.b[0].texture},uLens:{value:new N(...iu)}}}#e(t,e){this.quad.material=t,this.R.setRenderTarget(e),this.R.render(this.scene,this.cam)}#t(t,e,i,n,r){for(let l of e)(l.width!==n||l.height!==r)&&l.setSize(n,r);let a=this.small.uniforms,o=this.soft.uniforms;a.t.value=t,a.s.value.set(1/n,1/r),a.low.value=i,this.#e(this.small,e[0]),o.t.value=e[0].texture,o.d.value.set(1/n,0),this.#e(this.soft,e[1]),o.t.value=e[1].texture,o.d.value.set(0,1/r),this.#e(this.soft,e[0])}look(t,e,i){let n=this.R,r=n.autoClear,a=135,o=Math.round(a*e/i);n.autoClear=!1,this.#t(t,this.a,.78,o,a),this.#t(this.a[0].texture,this.b,0,o>>2,a>>2),n.setRenderTarget(null),n.autoClear=r}}});var Uy,su,Mp,Sp,jl,bp=De(()=>{gi();Vn();nu();Uy="void main() { gl_Position = vec4(position.xy, 0., 1.); }",su={depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:Uy},Mp=(s,t)=>{let e=1,i=0;for(;s>0;)e/=t,i+=e*(s%t),s=Math.floor(s/t);return i},Sp=Array.from({length:8},(s,t)=>[Mp(t+1,2)-.5,Mp(t+1,3)-.5]),jl=class{constructor(t){this.R=t,this.i=0,this.n=0,this.valid=this.mixed=!1,this.before=new kt,this.cam=new di,this.scene=new ri,this.quad=new oe(new Ye(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e={type:ge,minFilter:ie,magFilter:ie,generateMipmaps:!1},i=new ui(4,4,Qe);this.one=new me(4,4,{...e,samples:4,depthTexture:i}),this.two=[0,1].map(()=>new me(4,4,{...e,depthBuffer:!1})),this.join=new Se({...su,uniforms:{now:{value:this.one.texture},deep:{value:i},past:{value:null},back:{value:new kt},jit:{value:new it},keep:{value:0}},fragmentShader:`
      uniform sampler2D now, past; uniform highp sampler2D deep; uniform highp mat4 back; uniform vec2 jit; uniform float keep;
      vec3 yc(vec3 c) { return vec3(dot(c, vec3(.25, .5, .25)), dot(c, vec3(.5, 0., -.5)), dot(c, vec3(-.25, .5, -.25))); }
      vec3 rgb(vec3 c) { float t = c.x - c.z; return vec3(t + c.y, c.x + c.z, t - c.y); }
      vec3 old(vec2 uv) { // Catmull-Rom with five reads: moving the past does not blur it
        vec2 s = vec2(textureSize(past, 0)), p = uv * s, c = floor(p - .5) + .5, f = p - c, w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w = w1 + w2, a = (c - 1.) / s, b = (c + w2 / w) / s, d = (c + 2.) / s;
        float k0 = w.x * w0.y, k1 = w0.x * w.y, k2 = w.x * w.y, k3 = w3.x * w.y, k4 = w.x * w3.y;
        return (texture2D(past, vec2(b.x, a.y)).rgb * k0 + texture2D(past, vec2(a.x, b.y)).rgb * k1 + texture2D(past, b).rgb * k2 + texture2D(past, vec2(d.x, b.y)).rgb * k3 + texture2D(past, vec2(b.x, d.y)).rgb * k4) / (k0 + k1 + k2 + k3 + k4);
      }
      void main() {
        ivec2 at = ivec2(gl_FragCoord.xy), top = textureSize(now, 0) - 1; vec2 size = vec2(top + 1), uv = gl_FragCoord.xy / size; vec3 m = vec3(0.), q = vec3(0.), lo = vec3(9.), hi = vec3(-9.), sum = vec3(0.); float sw = 0., fast = 0.; highp float z = 1.;
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { ivec2 g = clamp(at + ivec2(x, y), ivec2(0), top); vec3 c = yc(texelFetch(now, g, 0).rgb); vec2 e = vec2(x, y) + jit; float w = exp(-4. * dot(e, e)); sum += c * w; sw += w; m += c; q += c * c; lo = min(lo, c); hi = max(hi, c); z = min(z, texelFetch(deep, g, 0).r); }
        vec3 c = sum / sw; highp vec4 p = back * vec4(uv * 2. - 1., z * 2. - 1., 1.); vec2 was = p.xy / p.w * .5 + .5;
        if (keep > 0. && p.w > 0. && all(greaterThan(was, vec2(0.))) && all(lessThan(was, vec2(1.)))) {
          float v = length((was - uv) * size); m /= 9.; vec3 s = sqrt(max(q / 9. - m * m, 0.)) * mix(1.5, 1., min(v / 12., 1.)), a = max(lo, m - s), b = min(hi, m + s), h = yc(old(was)), l = clamp(h, min(a, b), max(a, b)), far = abs(h - l); float off = far.x + .5 * (far.y + far.z); fast = min(v / 3., 1.);
          c = mix(c, l, keep * mix(1., .7, fast) * mix(1., .2, smoothstep(.01, .08, off)));
        }
        gl_FragColor = vec4(rgb(c), fast);
      }`}),this.blend=new Se({...su,uniforms:{a:{value:null},b:{value:null},k:{value:0}},fragmentShader:"uniform sampler2D a, b; uniform float k; void main() { vec2 uv = gl_FragCoord.xy / vec2(textureSize(b, 0)); gl_FragColor = vec4(mix(texture2D(a, uv).rgb, texture2D(b, uv).rgb, k), 1.); }"}),this.lens=new rr(t),this.show=new Se({...su,uniforms:{...this.lens.uniforms,t:{value:null},uLut:Mt.uLut,uExposure:Mt.uExposure,uView:Mt.uView,uDither:Mt.uDither},fragmentShader:`uniform sampler2D t; ${_n} ${Kl} void main() {
      ivec2 at = ivec2(gl_FragCoord.xy), top = textureSize(t, 0) - 1; vec4 c = texelFetch(t, at, 0); // what moves has lost a little sharpness on the way: it gets it back here
      if (c.a > 0.) { vec3 n = texelFetch(t, max(at - ivec2(1, 0), ivec2(0)), 0).rgb, s = texelFetch(t, min(at + ivec2(1, 0), top), 0).rgb, w = texelFetch(t, max(at - ivec2(0, 1), ivec2(0)), 0).rgb, e = texelFetch(t, min(at + ivec2(0, 1), top), 0).rgb; c.rgb = clamp(c.rgb + (c.rgb - .25 * (n + s + w + e)) * .5 * c.a, min(c.rgb, min(min(n, s), min(w, e))), max(c.rgb, max(max(n, s), max(w, e)))); }
      vec2 size = vec2(top + 1); gl_FragColor = vec4(lens(c.rgb, gl_FragCoord.xy / size, size.x / size.y) + noise(), 1.); }`})}#e(t,e){let i=this.R,n=i.autoClear;i.autoClear=!1,this.quad.material=t,i.setRenderTarget(e),i.render(this.scene,this.cam),i.setRenderTarget(null),i.autoClear=n}#t(t){this.lens.look(t.texture,t.width,t.height),this.show.uniforms.t.value=t.texture,this.#e(this.show,null)}#c(){this.mixed&&(this.i=1-this.i,this.mixed=!1)}forget(){this.valid=!1}walk(t,e){let{width:i,height:n}=this.R.domElement,[r,a]=Sp[this.n++%Sp.length],o=this.join.uniforms,l=new kt().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);this.#c(),(this.one.width!==i||this.one.height!==n)&&this.one.setSize(i,n);let c=this.two[1-this.i];(c.width!==i||c.height!==n)&&c.setSize(i,n);let h=Mt.uDither.value;Mt.uDither.value=0,t(r,a,this.one),Mt.uDither.value=h,o.past.value=this.two[this.i].texture,o.back.value.copy(l).invert().premultiply(this.before),o.jit.value.set(r,a),o.keep.value=this.valid?.9:0,this.#e(this.join,c),this.i=1-this.i,this.before.copy(l),this.valid=!0,this.#t(c)}rest(t,e){let i=this.two[1-this.i],{width:n,height:r}=this.R.domElement;(i.width!==n||i.height!==r)&&i.setSize(n,r);let a=this.blend.uniforms;a.a.value=this.two[this.i].texture,a.b.value=t,a.k.value=this.valid?e:1,this.#e(this.blend,i),this.mixed=!0,this.#t(i)}}});var Ep={};ba(Ep,{Office:()=>lu});var Ee,da,ru,gs,ar,fa,pa,xs,Fy,Oy,ma,Ql,By,zy,wp,au,ou,lu,Tp=De(()=>{gi();Vn();sp();cp();hp();up();Zh();dp();fp();gp();_p();bp();nu();Ee=(...s)=>new N(...s),da=2.695,ru=0,gs=1,ar=2,fa=3,pa=4,xs=18,Fy=4.5,Oy=10,ma=s=>s*s*(3-2*s),Ql=(s,t,e)=>Math.min(e,Math.max(t,s)),By={desktop:{ratio:1.5,mirror:.5,taps:1,near:1,anisotropy:8,still:16,steady:!0},film:{ratio:2,mirror:1,taps:3,near:99,anisotropy:16,still:32,live:!0},phone:{ratio:1.5,mirror:.34,taps:0,near:.5,anisotropy:4,still:8,small:!0}},zy={day:[1,1,1],sunset:[1.28,.95,.72],night:[.62,.92,1.5]},wp=(s,t)=>{let e=1,i=0;for(;s>0;)e/=t,i+=e*(s%t),s=Math.floor(s/t);return i},au=s=>[wp(s+1,2)-.5,wp(s+1,3)-.5],ou=(s,t,e)=>{let i=!1;for(let n=0,r=s.length-1;n<s.length;r=n++){let[a,o]=s[n],[l,c]=s[r];o>e!=c>e&&t<(l-a)*(e-o)/(c-o)+a&&(i=!i)}return i},lu=class{constructor(t,{data:e="data/",quality:i="auto"}={}){i==="auto"&&(i=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<820?"phone":"desktop"),Object.assign(this,{canvas:t,data:e,base:e,quality:i,Q:By[i],time:"day",movers:[],listeners:{},across:84,planView:!1,grow:1,stats:{calls:0,triangles:0,ms:0,ratio:1}}),this.renderer=new er({canvas:t,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"}),this.renderer.info.autoReset=!1,this.renderer.autoClear=!0,this.renderer.outputColorSpace=Qn,this.scene=new ri,this.scene.matrixWorldAutoUpdate=!1,this.camera=new Ie(60,1,.05,120),this.camera.rotation.order="YXZ",this.eye=new Ie,this.eye.matrixAutoUpdate=this.eye.matrixWorldAutoUpdate=!1,this.items=[],this.joins=[],this.covers=[],this.panes=[],this.clock={from:null,to:null,t:1,span:1},this.ev=null,this.still={n:0,key:""},this.at=Ee(0,0,0)}on(t,e){return(this.listeners[t]||=[]).push(e),()=>{this.listeners[t]=this.listeners[t].filter(i=>i!==e)}}emit(t,e){for(let i of this.listeners[t]||[])i(e)}async load(t=()=>{}){let e=this.base,i=async M=>(await fetch(e+M)).json(),n=this.Q,r=0,a=1,o="plan",l=(M,x)=>{r+=M,o=x||o,t({loaded:Math.min(r,a),total:a,step:o})};l(0,"plan");let[c,h,u,f]=await Promise.all([i("scene.json"),i("plan.json"),i("sky/sky.json"),fetch(e+"view.bin").then(M=>M.arrayBuffer())]);this.model=c,this.plan=h,Kf(f);let d=new Map;c.materials.forEach(M=>{for(let x of["color","nr","cover"])M[x]&&d.set(M[x],{srgb:x==="color"})});let p=9e5,v=2e5,g=n.small?p/3:p;a=Object.values(c.files).reduce((M,x)=>M+x.packed,0)+c.zones.length*2*g+d.size*v+13e5;let m=c.rooms;ua.ROOM_COUNT=m.length,ua.ROOM_LEVELS=6,Mt.uRoomPos.value=m.map(M=>Ee(...M.at)),Mt.uRoomMin.value=m.map(M=>Ee(...M.min)),Mt.uRoomMax.value=m.map(M=>Ee(...M.max));let _=new Xl(4),S={},y={},E=[];this.sky={},await Promise.all([...Object.entries(c.files).map(async([M,x])=>{S[M]=await ap(e+x.file),l(x.packed,"rooms")}),...[...d].map(async([M,x])=>{y[M]=await tu(e+M,{...x,half:n.small,anisotropy:n.anisotropy}),l(v,"materials")}),...c.zones.map(async(M,x)=>{let[T,I]=await Promise.all(["day","lamps"].map(R=>_.load(e+M[n.small?"small_"+R:R]).then(U=>(l(g,"light"),U))));E[x]={day:T,lamps:I}}),...Object.entries(u).map(async([M,x])=>{let T=await _.load(e+(n.small?x.small:x.file));Mt.uSkyBand.value.set(...x.band),T.wrapS=Rn,T.needsUpdate=!0,this.sky[M]={tex:T,gain:c.look.sky.seen*c.look.states[M].seen*Math.PI/x.mean},l(42e4)})]),_.dispose(),l(0,"building"),await new Promise(M=>setTimeout(M)),this.#e(),this.#t(S,y,E),this.images=new Wl(Qf(this.panes),fa),this.#c(),this.#s(S,y),this.#m(y),this.#u(),await this.#v(),this.probes=new Yl(this.renderer,this.scene,m.map(M=>({name:M.id,min:Ee(...M.min),max:Ee(...M.max),position:Ee(...M.at)})),{size:n.small?128:256,layer:ar,array:!0}),Mt.uRooms.value=this.probes.array.texture,this.probes.before=M=>{Mt.uExposure.value=2**this.#S(M),this.#x(m[M].at[0],m[M].at[2]),this.#d(null,m[M].at[0],m[M].at[2])},this.resize(),this.model.sun&&(this.sun=new $l(this.renderer,this.scene,this.model.sun,new He(Ee(-.5,-.05,-.5),Ee(21.8,3.45,25.8)),this.model.cells.map(M=>M.ring),n.small),this.#g()),await this.renderer.compileAsync(this.scene,this.camera),this.#a(),this.#l(()=>this.probes.captureAll(2)),this.period=await vp(),this.pace=new Jl(this.renderer,{max:n.ratio,period:this.period,onChange:M=>{this.stats.ratio=M}}),this.stats.ratio=this.pace.ratio,this.resize(),this.ready=!0,r=a,l(0,"ready")}#e(){let t=this.model.cells,e=t.flatMap(l=>l.ring),i=Math.min(...e.map(l=>l[0])),n=Math.min(...e.map(l=>l[1])),r=Math.ceil((Math.max(...e.map(l=>l[0]))-i)*10)+1,a=Math.ceil((Math.max(...e.map(l=>l[1]))-n)*10)+1,o=new Int16Array(r*a).fill(-1);t.forEach((l,c)=>{let h=l.ring.map(f=>f[0]),u=l.ring.map(f=>f[1]);for(let f=Math.floor((Math.min(...u)-n)*10);f<=(Math.max(...u)-n)*10;f++)for(let d=Math.floor((Math.min(...h)-i)*10);d<=(Math.max(...h)-i)*10;d++)d>=0&&f>=0&&ou(l.ring,i+(d+.5)/10,n+(f+.5)/10)&&(o[f*r+d]=l.room)}),this.cellRoom=(l,c)=>{let h=Math.floor((l-i)*10),u=Math.floor((c-n)*10);return h<0||u<0||h>=r||u>=a?-1:o[u*r+h]},this.#o("day")}#t(t,e,i){let n=this.model,{at:r,step:a}=n.grid,o=new kt().makeTranslation(...r).scale(Ee(a,a,a)),l=new Map,c=this.Q;this.materials=l,this.mirror=new ql({height:0,scale:c.mirror,layer:gs}),this.mirror.floors=[];let h=new Map,u=d=>(d.matrixAutoUpdate=d.matrixWorldAutoUpdate=!1,d.matrix.copy(o),d.matrixWorld.copy(o),this.scene.add(d),d);for(let d of n.chunks){let p=d.mat==null?null:n.materials[d.mat],v="day"in d.at||"uv1"in d.at,g=[d.form,d.mat??"","uv1"in d.at?d.zone:v?"v":"n",d.movers?1:0,d.mirror?1:0,d.plan?1:0].join("|");if(!l.has(g)){let x={maps:p?{color:e[p.color],nr:e[p.nr],cover:e[p.cover]}:{},set:p,mover:!!d.movers};l.set(g,d.form==="glass"?Jh({...x,lit:v}):Kh({...x,form:d.form,unlit:!v&&(d.plan?1.25:.3),lights:"uv1"in d.at?i[d.zone]:null,mirror:d.mirror?this.mirror:null,taps:c.taps}))}let m=Qh(t[d.file],d,r,a),_=p?.kind==="leaf",S=d.form==="glass",y=x=>d.echo?(x.layers.set(gs),x.layers.enable(ar),x):(x.layers.enable(fa),!d.mirror&&!_&&x.layers.enable(pa),(d.movers||S&&p?.name!=="glass")&&x.layers.enable(gs),(d.mirror||d.movers||S||_)&&x.layers.enable(ar),x);if(d.mirror)for(let x of d.rects)this.mirror.floors.push(new He(Ee(x[0],-.02,x[1]),Ee(x[2],.02,x[3])));if(d.plan||S){let x=u(new oe(m,l.get(g)));if(x.frustumCulled=!d.movers,x.userData={c:d,key:g},d.plan)x.visible=!1,this.covers.push(x);else{if(y(x),this.panes.push(x),d.form==="glass"&&p?.cover&&c.steady){let T=g+"|depth";l.has(T)||l.set(T,Jh({maps:{cover:e[p.cover]},mover:!!d.movers,lit:v,depth:!0}));let I=u(new oe(m,l.get(T)));I.frustumCulled=!1,I.renderOrder=1500,x.add(I)}d.rects&&this.items.push({object:x,rects:d.rects})}continue}let E=g+(d.echo?"|echo":"");h.has(E)||h.set(E,{key:g,set:p,layers:y,list:[],parts:[]});let M=h.get(E);M.list.push(d),M.parts.push(m)}for(let{key:d,set:p,layers:v,list:g,parts:m}of h.values()){let{geometry:_,first:S}=op(m),y=v(u(new oe(_,l.get(d)))),E=g.length;y.frustumCulled=!1,p?.cover&&(y.renderOrder=-1e3),Object.assign(y,{isBatchedMesh:!0,_colorsTexture:null,_multiDrawInstances:null,_multiDrawStarts:new Int32Array(E),_multiDrawCounts:new Int32Array(E),_multiDrawCount:0}),y.userData={key:d,size:_.index.array.BYTES_PER_ELEMENT},this.joins.push(y),g.forEach((M,x)=>this.items.push({join:y,rects:M.rects||[[-99,-99,99,99]],ceiling:!!M.ceiling,whole:[S[x],M.i],lod:M.lod?.map(([T,I])=>[T+S[x],I])}))}let f=d=>{let p=d.map(m=>m[0]),v=d.map(m=>m[1]),g=[Math.min(...p),Math.min(...v),Math.max(...p),Math.max(...v)];return d.length===4&&d.every(m=>(Math.abs(m[0]-g[0])<.002||Math.abs(m[0]-g[2])<.002)&&(Math.abs(m[1]-g[1])<.002||Math.abs(m[1]-g[3])<.002))?g:null};this.opaque=this.plan.solids.filter(d=>["wall","column","shaft"].includes(d.kind)&&d.y0<.05&&d.y1>2.6).flatMap(d=>{let p=f(d.ring);if(!p)return[];let v=d.kind==="wall"&&(this.plan.windows||[]).filter(_=>_.wall===d.id).sort((_,S)=>_.from-S.from)||[],g=[],m=v[0]?.axis==="y"?p[1]:p[0];for(let _ of v)g.push(_.axis==="y"?[p[0],m,p[2],_.from]:[m,p[1],_.from,p[3]]),m=_.to;return g.push(v[0]?.axis==="y"?[p[0],m,p[2],p[3]]:[m,p[1],p[2],p[3]]),g}),this.vis=new Zl(this.opaque)}#c(){let t=this.model.movers,e=this.plan;this.table=new Float32Array(t.length*16);let i=new Ki(this.table,4,t.length,ti,pi);i.minFilter=i.magFilter=fe,i.needsUpdate=!0,Mt.uMovers.value=i,this.inverse=t.map(()=>new kt);let n=new Map;t.forEach((r,a)=>{let o=/^(D\d+)_LEAF/.exec(r.name)?.[1],l=/^Lift (\d)/.exec(r.name)?.[1],c=o||l&&"LIFT-0"+l||r.thing;n.has(c)||n.set(c,[]),n.get(c).push(a)});for(let[r,a]of n){let o=t[a[0]],l=e.doors.find(g=>g.id===r),c=e.lifts.find(g=>g.id===r),h=new He;a.forEach(g=>h.union(new He(Ee(...t[g].box.slice(0,3)),Ee(...t[g].box.slice(3)))));let u=h.getCenter(Ee()),f=l?.rest??c?.rest??o.rest,d=l?"door":c?"lift":o.name==="Drawer"?"drawer":"cabinet",p=l?[(l.opening[0]+l.opening[2])/2,1.05,(l.opening[1]+l.opening[3])/2]:u.toArray(),v={id:r,kind:d,room:l?l.rooms[0]:c?"LIFT-LOBBY":this.roomAt(u.x,u.z),name:l?l.leads:o.name==="CONF_TV_DOOR"?"TV cabinet":o.name,at:p,open:f,target:f};Object.defineProperties(v,{parts:{value:a},speed:{value:0,writable:!0},wall:{value:l&&!["glass","double","fire"].includes(l.kind)?l.opening:null}}),this.movers.push(v),a.forEach(g=>{t[g].group=v}),this.#h(v)}this.#r()}#h(t){let e=new kt,i=new kt;for(let n of t.parts){let r=this.model.movers[n],a=t.open;r.type==="hinge"?e.makeTranslation(...r.at).multiply(i.makeRotationAxis(Ee(...r.axis),r.turn*a)).multiply(i.makeTranslation(-r.at[0],-r.at[1],-r.at[2])):e.makeTranslation(r.by[0]*a,r.by[1]*a,r.by[2]*a);let o=e.elements;this.table.set([o[0],o[4],o[8],o[12],o[1],o[5],o[9],o[13],o[2],o[6],o[10],o[14],a,0,0,0],n*16),this.inverse[n].copy(e).invert(),this.images.moved(n,e,t.open===t.target)}Mt.uMovers.value.needsUpdate=!0}#r(){let t=this.movers.filter(e=>e.wall&&e.open<.01).map(e=>e.id).join();t!==this.shut&&(this.shut=t,this.vis.walls=[...this.opaque,...this.movers.filter(e=>e.wall&&e.open<.01).map(e=>e.wall)].map(e=>[e[0]-.001,e[1]-.001,e[2]+.001,e[3]+.001]))}#s(t,e){let i=this.model;Mt.uSeatLight.value=lp(t[i.seatlight.file],i.seatlight),this.chairs=[];let n=new Map,r=new kt,a=new kt,o=l=>{let c=l.form+"|"+(l.mat??"");if(!n.has(c)){let h=l.mat==null?null:i.materials[l.mat];n.set(c,Kh({form:l.form,set:h,maps:h?{color:e[h.color],nr:e[h.nr],cover:e[h.cover]}:{}}))}return n.get(c)};for(let[l,c]of Object.entries(i.models)){let h=i.seats.filter(p=>p.model===l);if(!h.length)continue;let u=Math.max(...[0,3].map(p=>Math.hypot(Math.max(Math.abs(c.box[p]),.01),Math.max(Math.abs(c.box[p+2]),.01)))),f=h.map(p=>({m:r.makeTranslation(...p.at).multiply(a.makeRotationY(p.turn)).multiply(a.makeTranslation(...c.at)).multiply(a.makeScale(c.step,c.step,c.step)).toArray(),first:p.first,room:p.room,x:p.at[0],z:p.at[2],rects:[[p.at[0]-u,p.at[2]-u,p.at[0]+u,p.at[2]+u]]})),d=(p,v,g=null)=>{let m={matrix:new Dn(new Float32Array(f.length*16),16),seat:new Dn(new Float32Array(f.length*2),2),key:null,meshes:[]};m.matrix.setUsage(Dl),m.seat.setUsage(Dl);for(let _ of p){let S=n.get(_)||n.set(_,Qh(t[_.file],_,c.at,c.step)).get(_),y=new ai;for(let M in S.attributes)y.setAttribute(M,S.attributes[M]);y.setIndex(S.index),g!=null&&y.setDrawRange(..._.lod[g]),y.setAttribute("seat",m.seat);let E=new Dr(y,o(_),f.length);E.instanceMatrix=m.matrix,E.frustumCulled=!1,E.matrixAutoUpdate=E.matrixWorldAutoUpdate=!1,E.layers.disableAll(),v.forEach(M=>E.layers.enable(M)),_.mat!=null&&i.materials[_.mat].cover&&(E.renderOrder=-1e3),m.meshes.push(E),this.scene.add(E)}return m};this.chairs.push({name:l,list:f,near:d(c.parts,[ru]),mid:d([c.low],[ru],0),far:d([c.low],[ru,fa],1),echo:d([c.low],[gs,ar,pa],this.Q.live?1:2)})}}#m(t){let e=["uSkyA","uSkyB","uSkyGain","uSkyMix","uSkyBand","uPaper","uExposure","uView","uDither","uLut"],i=new Se({uniforms:Object.fromEntries(e.map(r=>[r,Mt[r]])),side:Be,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position * 50., 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 vD; ${_n}${Gl} void main() { gl_FragColor = vec4(mix(finish(skyLook(vD, 0.)), uPaper.rgb, uPaper.a), 1.); }`}),n=new oe(new Qi(2,2,2),i);n.frustumCulled=!1,n.renderOrder=500,[ar,gs,fa,pa].forEach(r=>n.layers.enable(r)),n.matrixAutoUpdate=n.matrixWorldAutoUpdate=!1,this.scene.add(n),this.skyBox=n}#u(){let t=["uPaper","uExposure","uView","uDither","uLut"],e=new Se({uniforms:Object.fromEntries(t.map(h=>[h,Mt[h]])),toneMapped:!1,vertexShader:"void main() { gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`${_n} void main() { gl_FragColor = vec4(finish(vec3(.004)), 1.); }`}),i=this.plan.outline,n=this.plan.rooms.find(h=>h.id==="STAIR").ring,r=h=>n.reduce((u,f)=>u+f[h],0)/n.length,a=n.map(h=>h.map((u,f)=>u+Math.sign(u-r(f))*.04)),o=(h,u,f,d)=>{let p=new Ci(h.map(_=>new it(_[0],_[1])));u&&p.holes.push(new es(u.map(_=>new it(_[0],_[1]))));let v=new ss(p),g=v.attributes.position,m=[...v.index.array];return d&&m.reverse(),m.flatMap(_=>[g.getX(_),f,g.getY(_)])},l=(h,u,f)=>{let d=h.reduce((p,v,g)=>{let m=h[(g+1)%h.length];return p+v[0]*m[1]-m[0]*v[1]},0)>0;return h.flatMap((p,v)=>{let g=h[(v+1)%h.length],[m,_]=d?[g,p]:[p,g];return[m[0],u,m[1],m[0],f,m[1],_[0],f,_[1],m[0],u,m[1],_[0],f,_[1],_[0],u,_[1]]})},c=h=>{let u=new oe(new ai().setAttribute("position",new ke(h,3)),e);return u.frustumCulled=u.matrixAutoUpdate=u.matrixWorldAutoUpdate=!1,[gs,ar,fa,pa].forEach(f=>u.layers.enable(f)),this.scene.add(u),u};c([...o(i,a,-.03,!0),...l(i,-.03,0),...o(a,null,-1.69,!0),...l(a,-1.69,-.03)]),this.lid=c([...o(i,null,3.14,!1),...l(i,3,3.14)])}async#v(){let t=this.plan.map.rect,e=await tu(this.base+this.plan.map[this.Q.small?"small":"file"],{repeat:!1,anisotropy:16}),i=new Ye(t[2]-t[0],t[3]-t[1]).rotateX(-Math.PI/2).translate((t[0]+t[2])/2,0,(t[1]+t[3])/2),n=i.attributes.uv;for(let r=0;r<n.count;r++)n.setY(r,1-n.getY(r));this.sheet=new oe(i,new Se({uniforms:{map:{value:e},strength:{value:1},paper:Mt.uPaper},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 vUv; uniform sampler2D map; uniform float strength; uniform vec4 paper; void main() { gl_FragColor = vec4(texture2D(map, vUv).rgb * paper.rgb, strength); }"})),this.sheet.renderOrder=3e3,this.sheet.visible=!1,this.sheet.frustumCulled=!1,this.sheet.matrixAutoUpdate=this.sheet.matrixWorldAutoUpdate=!1,this.scene.add(this.sheet)}#E(t){let e=this.model.look.states[t];return{day:zy[t].map(n=>n*e.sky),lamps:e.lamps,sun:e.sun??0,name:t}}#o(t){let e=this.#E(t);this.clock={from:e,to:e,t:1,span:1},this.#g()}#g(){let t=this.clock,e=ma(t.t),i=t.from.day.map((c,h)=>c+(t.to.day[h]-c)*e),n=t.from.lamps+(t.to.lamps-t.from.lamps)*e;Mt.uDay.value.set(...i),Mt.uLamps.value.set(n,n,n),this.sunNow=t.from.sun+(t.to.sun-t.from.sun)*e,this.sun?.strength(this.sunNow);let r=this.model.look.states,a=c=>r[c].window??1;Mt.uWindow.value=a(t.from.name)+(a(t.to.name)-a(t.from.name))*e,this.images&&(this.images.dark={day:0,sunset:.4,night:1}[t.to.name]??0);let o=this.sky?.[t.from.name],l=this.sky?.[t.to.name];o&&(Mt.uSkyA.value=o.tex,Mt.uSkyB.value=l.tex,Mt.uSkyGain.value.set(o.gain,l.gain),Mt.uSkyMix.value=t.from===t.to?0:e)}setTime(t,e=1.2){if(!this.model){this.time=t;return}if(t===this.time&&this.clock.t>=1)return;this.time=t;let i={day:Mt.uDay.value.toArray(),lamps:Mt.uLamps.value.x,sun:this.sunNow,name:this.clock.t<.5?this.clock.from.name:this.clock.to.name};this.clock={from:i,to:this.#E(t),t:e>0?0:1,span:Math.max(e,.01)},e<=0&&(this.clock.from=this.clock.to,this.#g(),this.ev=null,this.#l(()=>this.probes.captureAll(2))),this.emit("time",t)}#S(t){let e=this.clock,i=this.model.rooms[t].ev;return i[e.from.name]+(i[e.to.name]-i[e.from.name])*ma(e.t)}#_(t,e){let i=0,n=0;for(let r=0;r<13;r++){let a=r*2.39996,o=r?.35+.85*Math.sqrt(r/12):0,l=this.cellRoom(t+Math.cos(a)*o,e+Math.sin(a)*o);if(l>=0){let c=r?1:3;i+=this.#S(l)*c,n+=c}}return n?i/n:this.ev??1}#P(){return this.topEv??=0,this.model.rooms.reduce((t,e,i)=>t+this.#S(i)*(e.max[0]-e.min[0])*(e.max[2]-e.min[2]),0)/this.model.rooms.reduce((t,e)=>t+(e.max[0]-e.min[0])*(e.max[2]-e.min[2]),0)}move(t,e){for(let i of this.movers)i.id===t&&i.target!==e&&(i.target=e,this.emit("mover",{id:t,kind:i.kind,opening:e>i.open}))}setVisitor(t,e){this.visitor=[t,e]}setPlanView(t){this.planView=t}setGrow(t){this.grow=t,Mt.uGrow.value=Math.max(ma(Ql(t,0,1)),5e-4)}fovAcross(t){this.across=t,this.resize()}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.fov=Math.min(2*Math.atan(Math.tan(this.across*Math.PI/360)/this.camera.aspect)*180/Math.PI,72),this.camera.updateProjectionMatrix(),this.still.key=""}roomAt(t,e){return this.plan.rooms.find(i=>ou(i.ring,t,e))?.id??this.plan.areas.find(i=>t>=i.rect[0]&&t<=i.rect[2]&&e>=i.rect[1]&&e<=i.rect[3])?.id??null}pick(t,e){let i=this.camera;i.updateMatrixWorld();let n=Ee().setFromMatrixPosition(i.matrixWorld),r=Ee(t,e,.5).unproject(i).sub(n).normalize(),a=this.planView?da:9,o=[],l=null,c=(v,g,m)=>{if(v>.02&&(!l||v<l.t)){let _=n.clone().addScaledVector(r,v);_.y<=a+.001&&(l={t:v,p:_,n:g,...m})}};r.y<0&&c(-n.y/r.y,Ee(0,1,0),{floor:!0});for(let v of this.plan.solids){let g=v.ring,m=Math.min(v.y1,a);if(r.y<0){let _=(m-n.y)/r.y;_>0&&ou(g,n.x+r.x*_,n.z+r.z*_)&&(v.kind==="seat"?o.push({t:_,n:Ee(0,1,0),r:g,seat:!0}):c(_,Ee(0,1,0)))}for(let _=0,S=g.length-1;_<g.length;S=_++){let y=g[_][0]-g[S][0],E=g[_][1]-g[S][1],M=r.x*E-r.z*y;if(Math.abs(M)<1e-9)continue;let x=g[S][0]-n.x,T=g[S][1]-n.z,I=(x*E-T*y)/M,R=(x*r.z-T*r.x)/M;if(I>0&&R>=0&&R<=1){let U=n.y+r.y*I;if(U>=v.y0&&U<=m){let V=Ee(E,0,-y).normalize();V.dot(r)>0&&V.negate(),v.kind==="furniture"||v.kind==="seat"?o.push({t:I,n:V,r:g,seat:v.kind==="seat"}):c(I,V)}}}}let h=new ts,u=new He,f=Ee(),d=(v,g,m)=>v.some(_=>_[0]>g-.08)&&v.some(_=>_[0]<g+.08)&&v.some(_=>_[1]>m-.08)&&v.some(_=>_[1]<m+.08),p=null;this.model.movers.forEach((v,g)=>{if(v.click&&(h.set(n,r).applyMatrix4(this.inverse[g]),u.min.set(...v.box.slice(0,3)).subScalar(.004),u.max.set(...v.box.slice(3)).addScalar(.004),h.intersectBox(u,f))){let m=f.distanceTo(h.origin),_=n.x+r.x*m,S=n.z+r.z*m;(!p||m<p.t)&&!o.some(y=>!y.seat&&y.t<m-.002&&!d(y.r,_,S))&&(p={t:m,x:_,z:S,id:v.group.id})}});for(let v of o)(!p||!v.seat&&!d(v.r,p.x,p.z))&&c(v.t,v.n);return p&&c(p.t-.002,r.clone().negate().setY(0).normalize(),{mover:p.id}),l?{point:{x:l.p.x,y:l.p.y,z:l.p.z},normal:{x:l.n.x,y:l.n.y,z:l.n.z},floor:!!l.floor,mover:l.mover||null,room:this.roomAt(l.p.x,l.p.z)}:null}#x(t,e){for(let i of this.panes){let n=i.userData.c.box,r=Math.max(n[0]-t,0,t-n[3]),a=Math.max(n[2]-e,0,e-n[5]);i.renderOrder=1e3-Math.hypot(r,a)}}#d(t,e,i,n=!1,r=null){let a=this.vis,o=r?d=>mp(d,r)&&a.sees(d):d=>a.sees(d),l=r?d=>d.rects.some(o):d=>a.any(d),c=this.Q.near*(this.still.n>xs?2.5:1),[h,u]=this.model.lod,f=n?Math.max(t.matrixWorld.elements[13]-da,0):0;r?a.before(t,r):n||a.look(t,e,i);for(let d of this.joins)d._multiDrawCount=0;for(let d of this.items){let p=n?!d.ceiling:l(d),v=d.join;if(!v){d.object.visible=p;continue}if(!p)continue;let g=d.whole;if(d.lod){let m=t?1e9:99;if(t)for(let _ of d.rects){let S=Math.hypot(Math.max(_[0]-e,0,e-_[2]),Math.max(_[1]-i,0,i-_[3]),f);S<m&&(n||d.rects.length===1||o(_))&&(m=S)}if(g=d.lod[m<h*c?0:m<u*c?1:2],!g[1])continue}v._multiDrawStarts[v._multiDrawCount]=g[0]*v.userData.size,v._multiDrawCounts[v._multiDrawCount++]=g[1]}for(let d of this.joins)d.visible=d._multiDrawCount>0;for(let d of this.chairs){let p=[],v=[],g=[],m=[];d.list.forEach((_,S)=>{if(!n&&!l(_))return;m.push(S);let y=Math.hypot(_.x-e,_.z-i,f);(!t||r?g:y<Fy*c?p:y<Oy*c?v:g).push(S)}),this.#f(d.near,d.list,p),this.#f(d.mid,d.list,v),this.#f(d.far,d.list,g),this.#f(d.echo,d.list,m)}}#f(t,e,i){let n=i.join();if(n!==t.key){t.key=n,i.forEach((r,a)=>{let o=e[r];t.matrix.array.set(o.m,a*16),t.seat.array[a*2]=o.first,t.seat.array[a*2+1]=o.room}),t.matrix.needsUpdate=t.seat.needsUpdate=!0;for(let r of t.meshes)r.count=i.length,r.visible=i.length>0}}#a(){if(!this.sun)return;this.sunOld=!1;let t=this.Q.near,e=this.skyBox,i=e.visible,n=this.lid.visible;this.Q.near=99,e.visible=this.lid.visible=!1,this.#l(()=>{this.#d(this.sun.camera,10.6,12.6,!0),this.sun.draw()}),this.Q.near=t,e.visible=i,this.lid.visible=n}#l(t){let e=Mt.uExposure.value,i=Mt.uPaper.value.w,n=Mt.uGrow.value,r=this.covers.map(h=>h.visible),a=this.mirror.uniforms.uMirrorInfo.value,o=a.z,l=Mt.uPanePlane.value,c=l.map(h=>h.w);a.z=0,l.forEach(h=>{h.w=0}),Mt.uPaper.value.w=0,Mt.uGrow.value=1,this.covers.forEach(h=>{h.visible=!1}),t(),l.forEach((h,u)=>{h.w=c[u]}),Mt.uExposure.value=e,Mt.uPaper.value.w=i,Mt.uGrow.value=n,a.z=o,this.covers.forEach((h,u)=>{h.visible=r[u]})}render(t=0){if(!this.ready)return;let e=performance.now(),i=this.renderer,n=this.camera,r=i.info;r.reset();let a=!1;this.still.n===0&&!this.busy&&this.pace?.tick(t*1e3);for(let y of this.movers)if(y.open!==y.target){let E=y.kind==="lift"?3.2:4.4,M=Math.min(t,.05);y.speed+=((y.target-y.open)*E*E-2*E*y.speed)*M,y.open+=y.speed*M,Math.abs(y.open-y.target)<.002&&Math.abs(y.speed)<.02&&(y.open=y.target,y.speed=0,this.sunOld=!0),y.open=Ql(y.open,0,1),this.#h(y),this.#r(),a=!0}this.sunOld&&this.sunNow>0&&!a&&this.#a(),this.clock.t<1&&(this.clock.t=Math.min(1,this.clock.t+t/this.clock.span),this.clock.t>=1&&(this.clock.from=this.clock.to,this.probes.invalidate()),this.#g(),a=!0),n.updateMatrixWorld();let o=n.matrixWorld.elements,l=o[12],c=o[13],h=o[14],u=c>da&&(this.planView||this.grow<1),f=u||this.grow<1?this.#P():this.#_(l,h);this.ev=this.ev==null||this.cut||this.fixed?f:this.ev+(f-this.ev)*(1-Math.exp(-t/.45));let d=!u&&this.grow>=1,p=d&&this.Q.steady?this.steady||=new jl(i):null;if((this.cut||!d||Math.hypot(l-this.at.x,h-this.at.z)>.8)&&this.steady?.forget(),this.at.set(l,c,h),this.cut=!1,Mt.uExposure.value=2**this.ev,this.probes.dirty.size){let y=this.cellRoom(l,h);this.#l(()=>this.probes.update(Math.max(y,0))),a=!0}let v=`${Array.from(o,y=>y.toFixed(5))}${n.fov.toFixed(3)}${i.domElement.width}${this.grow}${this.ev.toFixed(4)}`,g=!a&&v===this.still.key&&!this.fixed;this.still.key=v,this.still.n=g?this.still.n+1:0,this.covers.forEach(y=>{y.visible=u}),this.lid.visible=!u&&this.grow>=1,this.#M(n,l,h,u),this.#x(l,h),this.#d(n,l,h,u);let m=Ql(u?1:(1-this.grow)*4,0,1),_=this.sheet;Mt.uPaper.value.set(.957,.945,.922,m),_.visible=this.grow<.62,_.material.uniforms.strength.value=1-ma(Ql((this.grow-.1)/.5,0,1)),this.busy=a,this.still.n>xs?this.#L(u,p):p?p.walk((y,E,M)=>this.#i(!1,y,E,M),n):this.#i(u,0,0,null);let S=this.stats;this.still.n<=4&&(S.calls=r.render.calls,S.triangles=r.render.triangles),S.ms+=(performance.now()-e-S.ms)*.1}#i(t,e,i,n,r=null){let a=this.eye,o=this.camera,l=this.renderer,c=a.projectionMatrix,h=l.domElement.width,u=l.domElement.height;if(a.matrixWorld.copy(o.matrixWorld),a.matrixWorldInverse.copy(o.matrixWorldInverse),a.near=o.near,a.far=o.far,a.fov=o.fov,a.aspect=o.aspect,c.copy(o.projectionMatrix),c.elements[8]+=e*2/h,c.elements[9]+=i*2/u,a.projectionMatrixInverse.copy(c).invert(),t){let f=new Ke(Ee(0,-1,0),da*Mt.uGrow.value).applyMatrix4(a.matrixWorldInverse),d=c.elements,p=new ne(f.normal.x,f.normal.y,f.normal.z,f.constant),v=new ne((Math.sign(p.x)+d[8])/d[0],(Math.sign(p.y)+d[9])/d[5],-1,(1+d[10])/d[14]);p.multiplyScalar(2/p.dot(v)),d[2]=p.x,d[6]=p.y,d[10]=p.z+1,d[14]=p.w,a.projectionMatrixInverse.copy(c).invert()}r!=null&&!t&&this.grow>=1&&this.#p(r,a),this.mirror.enabled=!t&&this.grow>=1,this.mirror.camera.layers.set(this.Q.live||this.still.n>xs?pa:gs),this.mirror.update(l,this.scene,a),l.setRenderTarget(n),l.render(this.scene,a)}#n(t,e,i){this.#l(()=>this.images.draw(t,this.renderer,this.scene,e,i,(n,r)=>{let a=n.matrixWorld.elements;this.#x(a[12],a[14]),this.#d(n,a[12],a[14],!1,r)}))}#p(t,e){let i=this.images.slots.filter(r=>r.drawn&&r.weight>0),n=this.camera.matrixWorld.elements;if(i.length){if(this.Q.live)for(let r of i)this.#n(r,e,1);else{let r=i.length,a=r>2?2:1,o=e.projectionMatrix.elements,l=o[8],c=o[9],h=this.renderer.domElement,[u,f]=au(t);for(let d=t*a;d<(t+1)*a;d++){let[p,v]=au(Math.floor(d/r));o[8]=l+(p-u)*2/h.width,o[9]=c+(v-f)*2/h.height,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),this.#n(i[d%r],e,1)}o[8]=l,o[9]=c,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}this.#x(n[12],n[14]),this.#d(this.camera,n[12],n[14])}}#M(t,e,i,n){let r=this.images,a=this.still.n,o=(c,h)=>{c.fresh=!0,this.#n(c,t,h)};if(n||this.grow<1)return r.off();let l=c=>r.assign(r.choose(t,this.vis.look(t,e,i),c));if(this.Q.live){l(!1);for(let c of r.slots)(c.want||c.weight>0)&&o(c,1);r.fade(1/15)}else if(a<5){if(r.planes.some(c=>c.silver)){l(!0);for(let c of r.slots)c.want&&o(c,.75)}else r.assign([]);r.fade(.25)}else if(a<=xs){if(a===5){l(!1);for(let h of r.slots)h.fresh=!1}let c=r.slots.find(h=>h.want&&!h.fresh);c&&o(c,1),r.fade(.1)}}get settled(){return this.still.n>xs+1+this.Q.still}exact(t=4){let e=this.camera.matrixWorld.elements[13],i=this.still.n;for(let n=0;n<t;n++)this.still.n=xs+1+n,this.#L(e>da&&(this.planView||this.grow<1));this.still.n=i}#L(t,e=null){let i=this.renderer,n=this.still.n-xs-1,r=this.Q.still;if(n>r)return;let a=i.domElement.width,o=i.domElement.height;if(!this.acc){let h={type:ge,minFilter:ie,generateMipmaps:!1};this.one=this.steady?.one||new me(a,o,{...h,samples:4}),this.acc=new me(a,o,{...h,depthBuffer:!1});let u="void main() { gl_Position = vec4(position.xy, 0., 1.); }",f=new oe(new Ye(2,2));f.frustumCulled=!1,this.flat=new ri,this.flat.add(f),this.quad=f,this.add=new Se({uniforms:{t:{value:this.one.texture},k:{value:1}},vertexShader:u,fragmentShader:"uniform sampler2D t; uniform float k; void main() { gl_FragColor = vec4(texelFetch(t, ivec2(gl_FragCoord.xy), 0).rgb, k); }",transparent:!0,depthTest:!1,depthWrite:!1}),this.lens=new rr(i),this.show=new Se({uniforms:{...this.lens.uniforms,t:{value:this.acc.texture},uLut:Mt.uLut,uExposure:Mt.uExposure,uView:Mt.uView,uDither:Mt.uDither},vertexShader:u,fragmentShader:`uniform sampler2D t; ${_n} ${Kl} void main() { vec2 size = vec2(textureSize(t, 0)); gl_FragColor = vec4(lens(texelFetch(t, ivec2(gl_FragCoord.xy), 0).rgb, gl_FragCoord.xy / size, size.x / size.y) + noise(), 1.); }`,depthTest:!1,depthWrite:!1})}for(let h of[this.acc,this.one])(h.width!==a||h.height!==o)&&h.setSize(a,o);let l=Mt.uDither.value,c=this.flatCam||=new di;if(Mt.uDither.value=0,this.#i(t,...au(n),this.one,n),Mt.uDither.value=l,i.autoClear=!1,this.add.uniforms.k.value=1/(n+1),this.quad.material=this.add,i.setRenderTarget(this.acc),i.render(this.flat,c),i.setRenderTarget(null),e)e.rest(this.acc.texture,ma((n+1)/(r+1)));else{let h=this.Q.live&&!t;h&&this.lens.look(this.acc.texture,a,o),this.lens.uniforms.uLens.value.set(...h?iu:[0,0,0]),i.autoClear=!1,this.quad.material=this.show,i.render(this.flat,c)}i.autoClear=!0}}});var Rp={};ba(Rp,{Pilot:()=>cu});var tc,ga,ky,Mn,Ap,Hy,cu,Cp=De(()=>{({PI:tc}=Math),ga=(s,t,e)=>s+(t-s)*e,ky=s=>s*s*(3-2*s),Mn=(s,t,e)=>Math.min(e,Math.max(t,s)),Ap=/^(Key[WASDQR]|Arrow.*|Shift.*)$/,Hy={CAFETERIA:"terrazzo","FEMALE-TOILET":"tile","MALE-TOILET":"tile",COLLAB:"carpet",WAITING:"carpet"},cu=class{constructor(t,e){let i=t.plan,[n,r,a]=i.start;Object.assign(this,{office:t,canvas:e,mode:"walk",enabled:!0,listeners:{},keys:new Set,pose:{x:n,y:i.eye,z:r,yaw:a,pitch:0},walked:0,foot:"right",time:0,left:null}),this.tour={playing:!1,direction:1,speed:1,frame:1,frames:i.tour.frames,stop:0,stops:i.tour.stops},fetch(t.data+i.tour.file).then(o=>o.arrayBuffer()).then(o=>{this.track=new Float32Array(o)}),t.fovAcross(i.fov),this.where(!0),addEventListener("keydown",o=>{o.metaKey||o.ctrlKey||o.altKey||o.target.closest?.("dialog, textarea, input:not([type=range])")||o.target.matches?.("input")&&o.code.startsWith("Arrow")||(this.mode==="opening"?(Ap.test(o.code)||/^(Space|Enter|Escape)$/.test(o.code))&&this.skipOpening():this.key(o))}),addEventListener("keyup",o=>this.keys.delete(o.code)),this.pointers()}on(t,e){return(this.listeners[t]||=[]).push(e),()=>{this.listeners[t]=this.listeners[t].filter(i=>i!==e)}}emit(t,e){for(let i of this.listeners[t]||[])i(e)}set(t){t!==this.mode&&(this.mode=t,this.emit("mode",t))}key(t){!this.enabled||!Ap.test(t.code)||(this.mode==="tour"&&!t.code.startsWith("Shift")&&this.leaveTour(),t.code==="KeyQ"?this.turnRound():t.code==="KeyR"?this.home():this.keys.add(t.code),this.goal=null,this.emit("target",null))}async far(t){this.emit("fade",{on:!0,ms:220}),await new Promise(e=>setTimeout(e,240)),t(),this.emit("fade",{on:!1,ms:420})}pointers(){let t=this.canvas,e=new Map;t.addEventListener("pointerdown",n=>{e.set(n.pointerId,{x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,stick:n.pointerType==="touch"&&n.clientX<t.clientWidth/2});try{t.setPointerCapture(n.pointerId)}catch{}}),t.addEventListener("pointermove",n=>{let r=e.get(n.pointerId);!r||!this.enabled||(r.stick?Math.hypot(n.clientX-r.x0,n.clientY-r.y0)>8&&(this.stick={active:!0,x:r.x0,y:r.y0,dx:Mn((n.clientX-r.x0)/48,-1,1),dy:Mn((n.clientY-r.y0)/48,-1,1)},this.emit("stick",this.stick)):(this.pose.yaw+=(n.clientX-r.x)*.004,this.pose.pitch=Mn(this.pose.pitch+(n.clientY-r.y)*.004,-1.2,1.2)),r.x=n.clientX,r.y=n.clientY)});let i=n=>{let r=e.get(n.pointerId);if(e.delete(n.pointerId),!r)return;if(r.stick&&this.stick)return this.stick=null,this.emit("stick",{active:!1,x:0,y:0,dx:0,dy:0});if(this.mode==="opening")return this.skipOpening();if(n.type==="pointercancel"||!this.enabled||Math.hypot(n.clientX-r.x0,n.clientY-r.y0)>6)return;let a=this.office.pick(n.clientX/t.clientWidth*2-1,1-n.clientY/t.clientHeight*2);a&&(this.mode==="plan"?a.room&&this.goTo(a.room):a.mover?this.office.move(a.mover,this.office.movers.find(o=>o.id===a.mover).target?0:1):a.floor&&this.walkTo(a.point.x,a.point.z))};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}place(t){let e=this.office.plan;return e.rooms.find(i=>i.id===t)||e.areas.find(i=>i.id===t)}where(t){let e=this.office.roomAt(this.pose.x,this.pose.z);!e||e===this.room?.id||(this.room={id:e,name:this.place(e).name},t||this.emit("room",this.room))}startOpening(){this.time=0,this.set("opening")}skipOpening(){this.mode==="opening"&&!this.skipped&&(this.skipped=!0,this.far(()=>{this.time=8}))}goTo(t){let[e,i,n]=this.place(t).enter;this.setPlanView(!1),this.mode==="tour"&&this.leaveTour(),Object.assign(this.pose,{x:e,z:i,yaw:n,pitch:0}),this.goal=null,this.where()}walkTo(t,e){this.goal={x:t,z:e},this.emit("target",{x:t,z:e})}turnRound(){this.turn=this.pose.yaw+tc}home(){let[t,e,i]=this.office.plan.start,n=()=>{Object.assign(this.pose,{x:t,z:e,yaw:i,pitch:0}),this.where()};Math.hypot(t-this.pose.x,e-this.pose.z)>2?this.far(n):n()}setPlanView(t){t!==(this.mode==="plan")&&(t&&this.mode==="tour"&&this.leaveTour(),this.office.setPlanView(t),this.set(t?"plan":"walk"))}told(){this.emit("tour",this.tour)}playTour({direction:t=1,speed:e=this.tour.speed,from:i}={}){let n=this.tour;this.setPlanView(!1),i!=null&&(n.frame=i),t>0&&n.frame>=n.frames&&(n.frame=1),t<0&&n.frame<=1&&(n.frame=n.frames),Object.assign(n,{playing:!0,direction:t,speed:e}),this.left=null,this.set("tour"),this.told()}pauseTour(){this.tour.playing=!1,this.told()}setTourSpeed(t){this.tour.speed=Mn(t,.5,2),this.told()}seekTour(t){this.tour.frame=Mn(t,1,this.tour.frames),this.set("tour"),this.atStop(),this.told()}begin(t){return Math.max(1,t.frame-t.hold*this.office.plan.tour.fps)}toStop(t){let e=this.begin(t),i=()=>this.seekTour(e);Math.abs(e-this.tour.frame)>300?this.far(i):i()}nextStop(){let t=this.tour;this.toStop(t.stops.find(e=>this.begin(e)>t.frame+1)||t.stops.at(-1))}prevStop(){let t=this.tour;this.toStop(t.stops.findLast(e=>e.frame<t.frame-1)||t.stops[0])}leaveTour(){this.mode==="tour"&&(this.left=this.tour.frame,this.tour.playing=!1,this.set("walk"),this.told())}returnToTour(){let t=()=>this.playTour({direction:this.tour.direction,from:this.left??1});this.far(t)}atStop(){let t=this.tour,e=t.stops.length,i=t.direction>0?Math.max(0,t.stops.findLastIndex(a=>this.begin(a)<=t.frame+.01)):t.stops.findIndex(a=>a.frame>=t.frame-.01),n=i<0?e-1:i,r=t.stop;return t.stop=n,n!==r}update(t){let e=this.pose,i=this.office.plan,n=this.office.camera,r=this.keys,a=(...l)=>l.some(c=>r.has(c)),o=0;if(this.mode==="opening"){this.time+=t;let l=Mn(this.time/8,0,1),c=ky(Mn((l-.45)/.55,0,1));this.office.setGrow(Mn((l-.1)/.5,0,1)),n.position.set(ga(10.6,e.x,c),ga(27,e.y,c),ga(13.4,e.z,c)),n.rotation.set(ga(-tc/2,0,c),ga(0,e.yaw-tc/2,c),0),l>=1&&(this.office.setGrow(1),this.set("walk"));return}if(this.mode==="plan"){n.position.set(10.6,23,33),n.rotation.set(-.86,0,0);return}if(this.mode==="tour"){let l=this.tour;if(l.playing&&(l.frame=Mn(l.frame+t*i.tour.fps*l.speed*l.direction,1,l.frames),this.atStop()&&this.told(),l.frame===(l.direction>0?l.frames:1)&&this.pauseTour()),this.track){let c=Math.floor(l.frame-1)*4,h=this.track;o=Math.hypot(h[c]-e.x,h[c+1]-e.z),Object.assign(e,{x:h[c],z:h[c+1],yaw:h[c+2],pitch:h[c+3]}),o>.5&&(o=0)}}else{let l=i.speed*(a("ShiftLeft","ShiftRight")?2:1)*t,c=a("KeyW","ArrowUp")-a("KeyS","ArrowDown")-(this.stick?.dy||0),h=a("KeyD")-a("KeyA")+(this.stick?.dx||0);if(e.yaw+=(a("ArrowLeft")-a("ArrowRight"))*1.6*t,this.turn!=null&&(e.yaw+=(this.turn-e.yaw)*Math.min(1,t*7),Math.abs(this.turn-e.yaw)<.01&&(this.turn=null)),c||h){let u=(Math.cos(e.yaw)*c+Math.sin(e.yaw)*h)*l,f=(-Math.sin(e.yaw)*c+Math.cos(e.yaw)*h)*l;e.x+=u,e.z+=f,o=Math.hypot(u,f)}else if(this.goal){let u=this.goal.x-e.x,f=this.goal.z-e.z,d=Math.hypot(u,f);if(d<.05)this.goal=null,this.emit("target",null);else{let p=Math.min(l,d);e.x+=u/d*p,e.z+=f/d*p,o=p}}}this.walked+=o,this.walked>.72&&(this.walked=0,this.foot=this.foot==="left"?"right":"left",this.emit("step",{floor:Hy[this.room.id]||(/^WS-|CABIN|MEETING|CONFERENCE/.test(this.room.id)?"carpet":"stone"),foot:this.foot,pace:o/t})),this.where(),this.office.setVisitor(e.x,e.z),n.position.set(e.x,e.y,e.z),n.rotation.set(e.pitch,e.yaw-tc/2,0)}}});function cr(s,t,e){let i=!1;for(let n=0,r=s.length-1;n<s.length;r=n++){let a=s[n],o=s[r];a[1]>e!=o[1]>e&&t<(o[0]-a[0])*(e-a[1])/(o[1]-a[1])+a[0]&&(i=!i)}return i}function xa(s,t,e){return s.rooms.find(i=>cr(i.ring,t,e))||s.areas.find(({rect:i})=>t>=i[0]&&t<=i[2]&&e>=i[1]&&e<=i[3])||null}function Ip({hinge:[s,t],shut:e,open:i,w:n,t:r},a){let o=a*Math.PI/2,l=Math.cos(o),c=Math.sin(o),h=(e[0]*l+i[0]*c)*n,u=(e[1]*l+i[1]*c)*n,f=(e[0]*c-i[0]*l)*r,d=(e[1]*c-i[1]*l)*r;return[[s,t],[s+h,t+u],[s+h+f,t+u+d],[s+f,t+d]]}function Pp(s){let t=s.radius,e=s.solids.filter(v=>v.y0<1.8).map(v=>v.ring),i=[],n=(v,g,m,_)=>{let S=-1,y;i.push({id:v,rest:g,leaves:m,box:uu(_,t+.01),segs:E=>E===S?y:y=hu(m(S=E))})};for(let v of s.doors){let[g,m,_,S]=v.opening,y=v.leaves[0],E=Math.abs(y.shut[0])>.5,M=E?0:1,x=Math.min(Math.abs(y.hinge[M]-v.opening[M]),Math.abs(y.hinge[M]-v.opening[M+2]))-.004;e.push(...E?[Ei(g,m,g+x,S),Ei(_-x,m,_,S)]:[Ei(g,m,_,m+x),Ei(g,S-x,_,S)]),n(v.id,v.rest,T=>v.leaves.map(I=>Ip(I,T)),v.leaves.flatMap(T=>[0,.25,.5,.75,1].flatMap(I=>Ip({...T,w:T.w*1.03},I))))}for(let v of s.lifts){let[g,m,_,S]=v.opening,[y,E,M,x]=v.car,T=(g+_)/2,I=g+an.frame,R=_-an.frame,U=S+an.car,V=T-an.half,D=T+an.half,B=U+an.deep;e.push(Ei(g,m,I,S),Ei(R,m,_,S),Ei(y,E,V,x),Ei(D,E,M,x),Ei(V,B,D,x),Ei(V,S,I,U),Ei(R,S,D,U));let z=$=>{let O=(R-I)/2*$,q=S+an.at,W=q+an.t;return[Ei(I-.02-O,q,T-an.seam-O,W),Ei(T+an.seam+O,q,R+.02+O,W)]};n(v.id,v.rest,z,[...z(0),...z(1)].flat())}let r=hu(e),a=e.map(v=>({ring:v,box:uu(v)})),[o,l,c,h]=uu([[s.bounds[0],s.bounds[1]],[s.bounds[2],s.bounds[3]]],.5),u=Math.ceil((c-o)/.25),f=Math.ceil((h-l)/.25),d=Array.from({length:u*f},()=>[]);for(let v=0;v<r.length;v+=4){let g=(E,M,x)=>lr(Math.floor((E-M)/.25),0,x-1),m=g(Math.min(r[v],r[v+2])-.5,o,u),_=g(Math.max(r[v],r[v+2])+.5,o,u),S=g(Math.min(r[v+1],r[v+3])-.5,l,f),y=g(Math.max(r[v+1],r[v+3])+.5,l,f);for(let E=S;E<=y;E++)for(let M=m;M<=_;M++)d[E*u+M].push(v)}let p=hu(s.solids.filter(v=>v.y0<1.8&&/wall|glass|shaft/.test(v.kind)).map(v=>v.ring));return{plan:s,r:t,segs:r,walls:p,polys:a,doors:i,bx:o,bz:l,nx:u,nz:f,index:d}}function or(s,t,e,i){let n=s[t],r=s[t+1],a=s[t+2]-n,o=s[t+3]-r,l=lr(((e-n)*a+(i-r)*o)/(a*a+o*o||1),0,1);return ec=n+a*l,ic=r+o*l,Math.sqrt((e-ec)**2+(i-ic)**2)}function va(s,t,e){return cr(s,t,e)?0:s.reduce((i,n,r)=>Math.min(i,or([...n,...s[(r+1)%s.length]],0,t,e)),1/0)}var an,lr,Ei,hu,uu,ec,ic,Vy,nc,du,Lp=De(()=>{an={frame:.05,at:.007,t:.026,car:.089,half:.78,deep:1.32,seam:.0015},lr=(s,t,e)=>s<t?t:s>e?e:s;Ei=(s,t,e,i)=>[[s,t],[e,t],[e,i],[s,i]],hu=s=>Float64Array.from(s.flatMap(t=>t.flatMap((e,i)=>{let n=t[(i+1)%t.length];return[e[0],e[1],n[0],n[1]]}))),uu=(s,t=0)=>s.reduce((e,[i,n])=>[Math.min(e[0],i-t),Math.min(e[1],n-t),Math.max(e[2],i+t),Math.max(e[3],n+t)],[1/0,1/0,-1/0,-1/0]);ec=0,ic=0;Vy=[];nc=class{constructor(t){this.world=t}near(t,e){let i=this.world,n=Math.floor((t-i.bx)/.25),r=Math.floor((e-i.bz)/.25);return n<0||r<0||n>=i.nx||r>=i.nz?Vy:i.index[r*i.nx+n]}settle(t,e,i,n=24){let{segs:r,r:a,doors:o}=this.world,l=a+2e-4;for(let c=0;c<n;c++){let h=!1,u=(d,p)=>{let v=or(d,p,t,e);v<a&&(h=!0,v>1e-9&&(t=ec+(t-ec)*l/v,e=ic+(e-ic)*l/v))},f=this.near(t,e);for(let d=0;d<f.length;d++)u(r,f[d]);for(let d of o)if(t>d.box[0]&&t<d.box[2]&&e>d.box[1]&&e<d.box[3]){let p=d.segs(i?.[d.id]??d.rest);for(let v=0;v<p.length;v+=4)u(p,v)}if(!h)return this.x=t,this.z=e,!0}return!1}step(t,e,i,n,r){let{x:a,z:o}=t,l=!1,c=Math.max(1,Math.ceil(Math.hypot(e,i)/.04));if(e/=c,i/=c,this.clearance(a,o,n)<this.world.r-1e-6){if(!this.settle(a,o,n)||this.crosses(a,o,this.x,this.z))return{x:a,z:o,hit:!0};l=!0,a=this.x,o=this.z,r?.push([a,o])}for(let h=0;h<c;h++){if(!this.settle(a+e,o+i,n)||Math.abs(this.x-a)+Math.abs(this.z-o)>4*.04){l=!0;break}Math.abs(this.x-a-e)+Math.abs(this.z-o-i)>1e-6&&(l=!0),a=this.x,o=this.z,r?.push([a,o])}return{x:a,z:o,hit:l}}crosses(t,e,i,n,r=this.world.segs){let a=(o,l,c,h,u,f)=>(c-o)*(f-l)-(h-l)*(u-o);for(let o=0;o<r.length;o+=4)if(a(t,e,i,n,r[o],r[o+1])*a(t,e,i,n,r[o+2],r[o+3])<0&&a(r[o],r[o+1],r[o+2],r[o+3],t,e)*a(r[o],r[o+1],r[o+2],r[o+3],i,n)<0)return!0;return!1}clearance(t,e,i){let{segs:n,polys:r,doors:a}=this.world,o=this.near(t,e),l=1/0;for(let c=0;c<o.length;c++)l=Math.min(l,or(n,o[c],t,e));if(l>.5)for(let c=0;c<n.length;c+=4)l=Math.min(l,or(n,c,t,e));for(let c of a)if(t>c.box[0]-l&&t<c.box[2]+l&&e>c.box[1]-l&&e<c.box[3]+l){let h=c.segs(i?.[c.id]??c.rest);for(let u=0;u<h.length;u+=4)l=Math.min(l,or(h,u,t,e))}for(let{ring:c,box:h}of r)if(t>h[0]&&t<h[2]&&e>h[1]&&e<h[3]&&cr(c,t,e))return-l;return l}field(t){let e=this.world,i=this.grid||=(()=>{let[o,l,c,h]=e.plan.bounds;return{x0:o,z0:l,nx:Math.ceil((c-o)/.1),nz:Math.ceil((h-l)/.1)}})(),n=(o,l,c,h)=>[Math.max(0,Math.ceil((o-c)/.1-.5)),Math.min(h-1,Math.floor((l-c)/.1-.5))],r=(o,l)=>{for(let c=0;c<l.length;c+=4){let[h,u]=n(Math.min(l[c],l[c+2])-.6,Math.max(l[c],l[c+2])+.6,i.x0,i.nx),[f,d]=n(Math.min(l[c+1],l[c+3])-.6,Math.max(l[c+1],l[c+3])+.6,i.z0,i.nz);for(let p=f;p<=d;p++)for(let v=h;v<=u;v++){let g=or(l,c,i.x0+(v+.5)*.1,i.z0+(p+.5)*.1),m=p*i.nx+v;g<o[m]&&(o[m]=g)}}};if(!this.fixed){let o=this.fixed=new Float32Array(i.nx*i.nz).fill(.6);r(o,e.segs);for(let{ring:l,box:c}of e.polys){let[h,u]=n(c[0],c[2],i.x0,i.nx),[f,d]=n(c[1],c[3],i.z0,i.nz);for(let p=f;p<=d;p++)for(let v=h;v<=u;v++)cr(l,i.x0+(v+.5)*.1,i.z0+(p+.5)*.1)&&(o[p*i.nx+v]=-1)}}let a=this.fixed.slice();for(let o of e.doors)r(a,o.segs(t?.[o.id]??o.rest));return a}path(t,e,i){let n=this.field(i),{x0:r,z0:a,nx:o,nz:l}=this.grid,c=this.world.r,h=c+.01,u=o*l,f=F=>lr(Math.floor((F-r)/.1),0,o-1),d=F=>lr(Math.floor((F-a)/.1),0,l-1),p=F=>r+(F%o+.5)*.1,v=F=>a+(Math.floor(F/o)+.5)*.1,g=-1,m=.4;for(let F=d(t.z)-3;F<=d(t.z)+3;F++)for(let Q=f(t.x)-3;Q<=f(t.x)+3;Q++){let Z=F*o+Q;if(Q<0||F<0||Q>=o||F>=l||n[Z]<h)continue;let ht=Math.hypot(p(Z)-t.x,v(Z)-t.z);ht<m&&!this.crosses(t.x,t.z,p(Z),v(Z))&&(m=ht,g=Z)}if(g<0)return null;let _=new Float32Array(u).fill(1/0),S=new Int32Array(u).fill(-1),y=new Uint8Array(u),E=d(e.z)*o+f(e.x),M=E%o,x=Math.floor(E/o),T=new du,I=F=>n[F]>=.5?1:1+5*((.5-n[F])/(.5-c))**2,R=F=>{let Q=Math.abs(F%o-M),Z=Math.abs(Math.floor(F/o)-x);return Math.max(Q,Z)+.4142*Math.min(Q,Z)};for(_[g]=0,T.push(g,R(g));T.size;){let F=T.pop();if(y[F])continue;if(y[F]=1,F===E)break;let Q=F%o,Z=Math.floor(F/o);for(let ht=-1;ht<=1;ht++)for(let X=-1;X<=1;X++){let at=Q+X,yt=Z+ht,At=yt*o+at;if(!X&&!ht||at<0||yt<0||at>=o||yt>=l||y[At]||n[At]<h)continue;let ot=_[F]+(X&&ht?1.4142:1)*(I(F)+I(At))/2;ot<_[At]&&(_[At]=ot,S[At]=F,T.push(At,ot+R(At)))}}let U=E,V=y[E]&&this.clearance(e.x,e.z,i)>=h;if(!y[E]){let F=[],Q=[this.world.walls,...this.world.doors.map(Z=>[Z,i?.[Z.id]??Z.rest]).filter(([,Z])=>Z<.5).map(([Z,ht])=>Z.segs(ht))];for(let Z=0;Z<u;Z++)if(y[Z]){let ht=Math.hypot(p(Z)-e.x,v(Z)-e.z);ht<2&&F.push([ht,Z])}if(U=F.sort((Z,ht)=>Z[0]-ht[0]).find(([,Z])=>!Q.some(ht=>this.crosses(e.x,e.z,p(Z),v(Z),ht)))?.[1],U==null)return null}let D=[];for(let F=U;F>=0;F=S[F])D.push(F);D.reverse();let B=[{x:t.x,z:t.z},...D.map(F=>({x:p(F),z:v(F)}))];V&&B.push({x:e.x,z:e.z});let z=(F,Q)=>{let Z=lr((F-r)/.1-.5,0,o-1.001),ht=lr((Q-a)/.1-.5,0,l-1.001),X=Math.floor(Z),at=Math.floor(ht),yt=Z-X,At=ht-at,ot=at*o+X;return(n[ot]*(1-yt)+n[ot+1]*yt)*(1-At)+(n[ot+o]*(1-yt)+n[ot+o+1]*yt)*At},$=B.map(F=>z(F.x,F.z)),O=(F,Q,Z)=>{let ht=Math.ceil(Math.hypot(Q.x-F.x,Q.z-F.z)/.05);for(let X=1;X<ht;X++)if(z(F.x+(Q.x-F.x)*X/ht,F.z+(Q.z-F.z)*X/ht)<Z)return!1;return!0},q=[B[0]];for(let F=0;F<B.length-1;){let Q=F+1,Z=Math.min(.45,$[F],$[F+1]);for(let ht=F+2;ht<B.length&&ht-Q<40;ht++)Z=Math.min(Z,$[ht]),O(B[F],B[ht],Z-.01)&&(Q=ht);q.push(B[Q]),F=Q}let W=[q[0]];for(let F=1;F<q.length;F++){let Q=q[F-1],Z=q[F],ht=Math.max(1,Math.round(Math.hypot(Z.x-Q.x,Z.z-Q.z)/.1));for(let X=1;X<=ht;X++)W.push({x:Q.x+(Z.x-Q.x)*X/ht,z:Q.z+(Z.z-Q.z)*X/ht})}for(let F=0;F<80;F++)for(let Q=1;Q<W.length-1;Q++){let Z=W[Q],ht=W[Q-1],X=W[Q+1],at=z(Z.x,Z.z),yt=Z.x+((ht.x+X.x)/2-Z.x)*.7,At=Z.z+((ht.z+X.z)/2-Z.z)*.7;if(at<.45){let Ut=z(Z.x+.05,Z.z)-z(Z.x-.05,Z.z),xe=z(Z.x,Z.z+.05)-z(Z.x,Z.z-.05),Ft=Math.hypot(Ut,xe);Ft>.02&&(yt+=Ut/Ft*(.45-at)*.12,At+=xe/Ft*(.45-at)*.12)}let ot=z(yt,At);(ot>=h+.01||ot>=at)&&(Z.x=yt,Z.z=At)}for(let F of W.slice(1,-1))this.settle(F.x,F.z,i)&&Math.hypot(this.x-F.x,this.z-F.z)<.1&&(F.x=this.x,F.z=this.z);return W}reach(t,e,i=.1){let[n,r,a,o]=this.world.plan.bounds,l=Math.ceil((a-n)/i),c=Math.ceil((o-r)/i),h=new Uint8Array(l*c),u=(d,p)=>{let v=Math.floor((d-n)/i),g=Math.floor((p-r)/i);return v<0||g<0||v>=l||g>=c?-1:g*l+v},f=[[t.x,t.z]];h[u(t.x,t.z)]=1;for(let d=0;d<f.length;d++){let[p,v]=f[d],g=u(p,v),m=g%l,_=Math.floor(g/l);for(let S=-1;S<=1;S++)for(let y=-1;y<=1;y++){let E=m+y,M=_+S,x=M*l+E;if(E<0||M<0||E>=l||M>=c||h[x])continue;let T=this.step({x:p,z:v},n+(E+.5)*i-p,r+(M+.5)*i-v,e);u(T.x,T.z)===x&&(h[x]=1,f.push([T.x,T.z]))}}return{cell:i,x0:n,z0:r,nx:l,nz:c,seen:h,places:f,has:(d,p)=>{let v=u(d,p);return v>=0&&!!h[v]}}}},du=class{k=[];v=[];get size(){return this.k.length}push(t,e){let i=this.k,n=this.v,r=i.length;for(;r;){let a=r-1>>1;if(i[a]<=e)break;i[r]=i[a],n[r]=n[a],r=a}i[r]=e,n[r]=t}pop(){let t=this.k,e=this.v,i=e[0],n=t.pop(),r=e.pop(),a=t.length;if(a){let o=0;for(;;){let l=2*o+1;if(l>=a||(l+1<a&&t[l+1]<t[l]&&l++,t[l]>=n))break;t[o]=t[l],e[o]=e[l],o=l}t[o]=n,e[o]=r}return i}}});var Gy,Gn,xi,sc,Dp=De(()=>{Gy=Math.PI/180,Gn={speed:4.2,turn:130*Gy,push:6,rate:3.2,gain:4,holdRate:40,holdGain:120,longest:3.6},xi=class{constructor(t=0,e=8){this.value=t,this.speed=0,this.quick=e}set(t,e=0){return this.value=t,this.speed=e,this}to(t,e){let i=this.quick,n=this.value-t,r=this.speed+i*n,a=Math.exp(-i*e);return this.speed=(this.speed-i*r*e)*a,this.value=t+(n+r*e)*a}},sc=class{playing=!1;direction=1;speed=1;frame=1;stop=0;#e=null;#t=new xi(0,7);#c=null;#h=null;#r=null;#s;constructor({fps:t,frames:e,stops:i},n=()=>{}){this.fps=t,this.frames=e,this.stops=i,this.#s=n}load(t){let e=t.length/4,i=this.fps,n=this.#c=new Uint8Array(e),r=new Float32Array(e),a=4;this.stops.forEach((l,c)=>n.fill(1,this.begin(c)-1,l.frame-1));for(let l=0;l<e;l++){let c=_=>{let S=Math.min(Math.max(l+_,0),e-1)*4;return[t[S],t[S+1],t[S+2],t[S+3]]},h=c(-a),u=c(0),f=c(a),d=[0,1,2,3].map(_=>(u[_]-h[_])*i/a),p=[0,1,2,3].map(_=>(f[_]-u[_])*i/a),v=Math.max(Math.hypot(d[0],d[1]),Math.hypot(p[0],p[1])),g=Math.max(Math.hypot(d[2],d[3]),Math.hypot(p[2],p[3])),m=Math.hypot(p[0]-d[0],p[1]-d[1])*i/a;r[l]=n[l]?Gn.holdRate:Math.max(1,Math.min(Gn.rate,Gn.speed/v,Gn.turn/g,Math.sqrt(Gn.push/m)))}this.#h={1:r.slice(),[-1]:r.slice()};let o=(l,c,h)=>{l[c]=Math.min(l[c],Math.sqrt(l[h]**2+2*this.#m(c)/i))};for(let l=e-2;l>=0;l--)o(this.#h[1],l,l+1);for(let l=1;l<e;l++)o(this.#h[-1],l,l-1);this.#e=t}#m(t){return this.#c[t]?Gn.holdGain:Gn.gain}#u(t,e){return Math.min(Math.max(e>0?Math.floor(t)-1:Math.ceil(t)-2,0),this.frames-2)}#v(t,e,i){let n=this.#u(t,i);return Math.min(this.#h[i][n],Math.sqrt(1+2*this.#m(n)*Math.abs(e-t)/this.fps))}#E(t){let e=Math.sign(t-this.frame),i=0,n=Math.max(0,this.rate*e);for(let r=this.frame;e&&(t-r)*e>0;r+=e){let a=n;n=Math.min(this.#v(r,t,e),Math.sqrt(n*n+2*this.#m(this.#u(r,e))/this.fps)),i+=2/this.fps/(a+n)}return i}get ready(){return!!this.#e}get moving(){return this.#t.value!==0}get rate(){return this.#t.value}begin(t){return Math.max(1,Math.round(this.stops[t].frame-this.stops[t].hold*this.fps))}end(t){return this.stops[t].frame}pose(t=this.frame){let e=this.#e,i=Math.min(Math.max(t,1),this.frames)-1,n=Math.min(Math.floor(i),this.frames-2),r=i-n,a=n*4,o=l=>e[a+l]+(e[a+4+l]-e[a+l])*r;return{x:o(0),z:o(1),yaw:o(2),pitch:o(3)}}play({direction:t=this.direction,speed:e=this.speed,from:i}={}){i!=null&&this.seek(i),this.direction=t<0?-1:1,this.speed=Math.min(2,Math.max(.5,e)),this.playing=!0,this.#r==null&&(this.direction>0?this.frame>=this.frames:this.frame<=1)&&this.#o(this.direction>0?1:this.frames),this.#s()}pause(){this.playing=!1,this.#r=null,this.#s()}pace(t){this.speed=Math.min(2,Math.max(.5,t)),this.#s()}seek(t){this.#r=null,this.#t.set(0),this.#o(Math.min(Math.max(t,1),this.frames)),this.#s()}find(t,e=this.#r??this.frame){let i=t>0?this.stops.findIndex((a,o)=>this.begin(o)>e+1):this.stops.findLastIndex(a=>a.frame<e-1);if(i<0)return null;let n=this.direction>0?this.begin(i):this.end(i),r=this.ready?this.#E(n):0;return{stop:i,frame:n,time:r,far:r>Gn.longest}}go(t){this.#r=t,this.#s()}update(t,e=!1){if(!this.ready)return!1;let i=this.frame,n=this.#r,r=i,a=this.#t.value;if(n!=null){let l=Math.sign(n-r)||1,c=a*l;for(let h=Math.ceil(Math.abs(c))+2,u=t/h;h&&(n-r)*l>0;h--){let f=this.#m(this.#u(r,l))*u;c=e?Math.max(0,c-3*f):Math.min(c+f,this.#v(r,n,l)),r+=l*c*this.fps*u}(n-r)*l<=0?(r=n,this.#r=null,c=this.playing?this.speed:0,a=this.direction*c):a=l*c,this.#t.set(a)}else{let l=e||!this.playing?0:this.direction*this.speed;a=this.#t.to(l,t),!l&&Math.abs(a)<.004&&(this.#t.set(0),a=0),r+=a*this.fps*t}let o=r>=this.frames&&a>0||r<=1&&a<0;return o&&(r=Math.min(Math.max(r,1),this.frames),this.#t.set(0)),this.#o(r),o&&this.playing&&this.#r==null&&(this.playing=!1,this.#s()),this.frame!==i}#o(t){this.frame=t;let e;this.direction>0?(e=this.stops.findLastIndex((i,n)=>this.begin(n)<=t+.01),e<0&&(e=0)):(e=this.stops.findIndex(i=>i.frame>=t-.01),e<0&&(e=this.stops.length-1)),e!==this.stop&&(this.stop=e,this.#s())}}});var Wy,Np,Xy,hr,qy,Up,Yy,$y,Zy,Fp,rc,Op=De(()=>{Wy={look:3,stick:7,pan:0},Np=7,Xy=700,hr={KeyW:["ahead",1],ArrowUp:["ahead",1],KeyS:["ahead",-1],ArrowDown:["ahead",-1],KeyD:["right",1],KeyA:["right",-1],ArrowLeft:["turn",1],ArrowRight:["turn",-1],ShiftLeft:["fast",1],ShiftRight:["fast",1]},qy=new Set([...Object.keys(hr),"KeyQ","KeyR","Space","Enter","NumpadEnter","Escape"]),Up="input:not([type=range], [type=checkbox], [type=radio], [type=button]), textarea, select, [contenteditable]:not([contenteditable=false]), dialog, [role=dialog], [role=alertdialog], [role=menu], [role=listbox]",Yy="input[type=range], input[type=radio], [role=slider], [role=radiogroup], [role=tablist]",$y=CSS.supports("selector(dialog:modal)")?"dialog:modal":"dialog[open][aria-modal=true]",Zy={ahead:0,right:0},Fp=(s,t,e)=>s<t?t:s>e?e:s,rc=class{#e=new Set;#t=new Map;#c=null;#h=!0;#r=!1;#s;#m;constructor(t,e){this.#m=t,this.#s=e,Object.assign(t.style,{touchAction:"none",userSelect:"none",webkitUserSelect:"none",webkitTouchCallout:"none"}),addEventListener("keydown",n=>this.#E(n)),addEventListener("keyup",n=>{this.#e.delete(n.code),n.key==="Meta"&&this.release()}),addEventListener("blur",()=>this.release()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.release()}),addEventListener("focusin",n=>{n.target.closest?.(Up)&&this.#e.clear()}),t.addEventListener("pointerdown",n=>this.#g(n)),t.addEventListener("pointermove",n=>this.#S(n)),t.addEventListener("pointerup",n=>this.#_(n,!0));for(let n of["pointercancel","lostpointercapture"])t.addEventListener(n,r=>this.#_(r,!1));t.addEventListener("contextmenu",n=>n.preventDefault()),t.addEventListener("wheel",n=>{if(n.preventDefault(),!this.#h)return;let[r,a]=this.#o(n),o=(n.deltaY||(n.shiftKey?n.deltaX:0))*(n.deltaMode===1?33:n.deltaMode===2?600:1);n.ctrlKey?this.#r&&e.pinch(Math.exp(-Fp(o,-25,25)*.01),r,a,0,0):e.wheel(o,r,a)},{passive:!1});let i=1;for(let n of["gesturestart","gesturechange","gestureend"])t.addEventListener(n,r=>{r.preventDefault(),n==="gesturechange"&&this.#h&&this.#r&&!this.#t.size&&e.pinch(r.scale/i,...this.#o(r),0,0),i=r.scale},{passive:!1})}get move(){let t=this.#u("ahead"),e=this.#u("right"),i=Math.hypot(t,e);return i?{ahead:t/i,right:e/i}:this.#c||Zy}get turn(){return this.#u("turn")}get fast(){return this.#u("fast")>0}#u(t){let e=0;for(let i of this.#e)hr[i][0]===t&&(e+=hr[i][1]);return Fp(e,-1,1)}set enabled(t){this.#h=t,t||this.release()}set plan(t){t!==this.#r&&(this.#r=t,this.release())}release(){this.#e.clear(),this.#t.clear(),this.#v()}#v(){this.#c&&(this.#c=null,this.#s.stick({active:!1,x:0,y:0,dx:0,dy:0}))}#E(t){if(t.key==="Meta")return this.release();let{code:e}=t,i=e.startsWith("Arrow"),n=t.target.closest?t.target:document.body;if(!this.#h||!qy.has(e)||t.ctrlKey||t.metaKey||t.altKey||t.defaultPrevented||n.closest(Up)||i&&n.closest(Yy)||document.querySelector($y))return;let r=!t.repeat&&this.#s.key(e);hr[e]&&this.#e.add(e),(r||hr[e]?.[0]!=="fast"&&(hr[e]||/^Key/.test(e)))&&t.preventDefault()}#o(t){let e=this.#m.getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}#g(t){if(!this.#h)return;let e=t.pointerType==="touch",[i,n]=this.#o(t),r=[...this.#t.values()],a=r.filter(l=>l.kind==="look").length,o="look";if(e)this.#r?o=a<2?"look":"idle":i<this.#m.clientWidth/2&&!r.some(l=>l.kind==="stick")?o="stick":a&&(o="idle");else if(t.button===2||t.button===0&&t.ctrlKey){if(!this.#r)return;o="pan"}else if(t.button)return;for(let l of r)l.far=1/0;this.#t.set(t.pointerId,{kind:o,touch:e,x:i,y:n,x0:i,y0:n,far:r.length?1/0:0,t:t.timeStamp}),document.activeElement?.blur();try{this.#m.setPointerCapture(t.pointerId)}catch{}}#S(t){let e=this.#t.get(t.pointerId);if(!e)return;if(!e.touch&&!t.buttons)return this.#_(t,!1);let[i,n]=this.#o(t),r=i-e.x,a=n-e.y;if(e.far=Math.max(e.far,Math.hypot(i-e.x0,n-e.y0)),!(e.kind!=="idle"&&e.far<=(e.touch?Np-1:Wy[e.kind]))){if(e.x=i,e.y=n,e.kind==="stick"){let o=(i-e.x0)/48,l=(n-e.y0)/48,c=Math.hypot(o,l),h=Math.min(c,1),u=Math.max(0,h-.14)/(1-.14)/(h||1);c>1&&(o/=c,l/=c),this.#c={ahead:-l*u,right:o*u},this.#s.stick({active:!0,x:e.x0,y:e.y0,dx:o,dy:l})}else if(e.kind==="pan")this.#s.pan(r,a,i,n);else if(e.kind==="look"){let o=this.#r&&e.touch&&[...this.#t.values()].find(l=>l!==e&&l.kind==="look");o?this.#s.pinch(Math.hypot(i-o.x,n-o.y)/Math.max(1,Math.hypot(i-r-o.x,n-a-o.y)),(i+o.x)/2,(n+o.y)/2,r/2,a/2):this.#s.look(r,a,e.touch)}}}#_(t,e){let i=this.#t.get(t.pointerId);i&&(this.#t.delete(t.pointerId),i.kind==="stick"&&this.#v(),e&&i.far<=Np&&i.kind!=="pan"&&!(i.touch&&t.timeStamp-i.t>Xy)&&this.#s.click(...this.#o(t)))}}});var Xp={};ba(Xp,{Pilot:()=>gu});function mu(s){let t=[0],e=s.length-1;for(let n=1;n<=e;n++)t.push(t[n-1]+Ne(s[n].x-s[n-1].x,s[n].z-s[n-1].z));let i=s.map((n,r)=>{let a=on(0,r-1),o=zi(e,r+1),l=t[o]-t[a]||1;return{x:(s[o].x-s[a].x)/l,z:(s[o].z-s[a].z)/l}});return{len:t[e],at(n){let r=1;for(;r<e&&t[r]<n;)r++;let a=s[r-1],o=s[r],l=t[r]-t[r-1],c=$e((n-t[r-1])/(l||1),0,1),h=u=>a[u]+(o[u]-a[u])*_a(c)+l*c*(1-c)*(i[r-1][u]*(1-c)-i[r][u]*c);return{x:h("x"),z:h("z")}}}}var cn,zi,on,ln,Ne,Ii,ki,Wn,Vp,Gp,dr,Jy,Wp,fr,pe,$e,_a,ac,Bp,fu,ur,zp,Ky,jy,Qy,tM,pu,kp,eM,iM,gu,Hp,oc,lc,xu,qp=De(()=>{Lp();Dp();Op();({PI:cn,min:zi,max:on,abs:ln,hypot:Ne,sin:Ii,cos:ki,tan:Wn,atan:Vp,atan2:Gp,exp:dr,sqrt:Jy,round:Wp}=Math),fr=2*cn,pe=cn/180,$e=(s,t,e)=>s<t?t:s>e?e:s,_a=s=>s*s*(3-2*s),ac=(s,t)=>t-s-fr*Wp((t-s)/fr),Bp=(s,t)=>Gp(s.z-t.z,t.x-s.x),fu=2.2,ur=-.0286,zp=72*pe,Ky=80*pe,jy=85*pe,Qy=2.1,tM=3.5,pu=1.5,kp=3.5,eM=[[0,0,11,2.998],[11.4,0,18,2.998],[13.894,0,22,9.872],[9.4,7.238,12.395,9.829],[13.894,16.557,22,19.358],[13.898,10.95,16.257,15.679],[9.508,17.378,12.395,18.448]],iM=(s,t,e)=>s==="CAFETERIA"?"terrazzo":/MALE-TOILET$/.test(s)?"tile":/^(HEAD-)?CABIN|^MEETING|^CONFERENCE/.test(s)||eM.some(i=>t>i[0]&&t<i[2]&&e>i[1]&&e<i[3])?"carpet":"stone",gu=class{mode="walk";room=null;doors={};#e={};#t=!0;#c=0;#h=0;#r=!1;#s=null;#m=!1;#u=new xi(0,10);#v=new xi(0,10);#E=new xi(0,8);#o={yaw:0,pitch:0};#g=new xi(0,22);#S=new xi(0,22);#_={x:0,z:0,yaw:0,pitch:0};#P={x:0,z:0};#x=9;#d=0;#f=null;#a=null;#l=null;#i=null;#n=null;#p;#M={};#L=-9;#D=.3;#B="right";#F=0;constructor(t,e){let i=t.plan,n=Pp(i),[r,a,o]=i.start;Object.assign(this,{office:t,canvas:e,plan:i,walker:new nc(n)});for(let l of n.doors){let c=t.movers.find(h=>h.id===l.id)||{open:l.rest,target:l.rest};this.doors[l.id]=c.open,this.#M[l.id]={...l,m:c,opening:[...i.doors,...i.lifts].find(h=>h.id===l.id).opening,sweep:Array.from({length:11},(h,u)=>l.leaves(u/10)).flat(),again:0}}this.pose={x:r,y:i.eye,z:a,yaw:o,pitch:ur},this.#p=new xu(i.bounds),this.#w(this.pose),this.#R(this.pose,i.fov),this.tour=new sc(i.tour,()=>this.#y("tour",this.tour)),fetch(t.data+i.tour.file).then(l=>l.ok?l.arrayBuffer():Promise.reject(l.status)).then(l=>{this.tour.load(new Float32Array(l)),this.#s?.()}).catch(l=>console.error("The tour could not be loaded:",l)),t.on("mover",l=>this.#y("door",l)),this.input=new rc(e,{look:(l,c,h)=>this.#nt(l,c,h),click:(l,c)=>this.#at(l,c),wheel:(l,c,h)=>this.#st(l,c,h),key:l=>this.#rt(l),pinch:(l,c,h,u,f)=>{this.#i||(this.#p.zoom(1/l,this.#I(c-u,h-f,this.#p.camera())),this.#Y(u,f,c,h))},pan:(l,c,h,u)=>this.#Y(l,c,h,u),stick:l=>{(!l.active||this.mode!=="opening"&&!this.#i)&&this.#y("stick",l)}})}on(t,e){return(this.#e[t]||=new Set).add(e),()=>this.#e[t].delete(e)}#y(t,e){for(let i of[...this.#e[t]||[]])i(e)}get enabled(){return this.#t}set enabled(t){this.#t=this.input.enabled=!!t}update(t){if(t=zi(t,.1),!(t>0))return;this.#c+=t,this.#x+=t;for(let a in this.#M)this.doors[a]=this.#M[a].m.open;this.#n&&this.#ut(t);let{pose:e,office:i}=this,n={...e},r=this.#_;this.#i?this.#mt(t):this.mode==="plan"?this.#gt(t):(this.#l?this.#ct(t):this.mode==="tour"?this.#dt(t):this.#W(t),r.x=(e.x-n.x)/t,r.z=(e.z-n.z)/t,r.yaw=ac(n.yaw,e.yaw)/t,r.pitch=(e.pitch-n.pitch)/t,this.#et(t),this.#V(t),this.mode==="walk"&&!this.#l&&this.#lt(),this.#R(e,this.plan.fov)),i.setVisitor(e.x,e.z)}#R(t,e){let{office:i}=this,n=i.camera;n.position.set(t.x,t.y,t.z),n.rotation.set(t.pitch,t.yaw-cn/2,0),n.updateMatrixWorld(),e!==this.#h&&i.fovAcross(this.#h=e)}#b(t){t!==this.mode&&(this.mode==="tour"&&(this.tour.playing=!1,this.tour.seek(this.tour.frame)),this.mode=t,this.#m=t==="tour",this.input.plan=t==="plan",this.#y("mode",t))}#V(t,e){let i=xa(this.plan,this.pose.x,this.pose.z);if(!i||i.id===this.room?.id){this.#F=0;return}this.#F+=t,(e||this.#F>.25)&&(this.#F=0,this.room={id:i.id,name:i.name},this.#y("room",this.room))}#et(t){let{pose:e}=this,i=Ne(this.#_.x,this.#_.z);if(i<.15){this.#D=.3;return}i>3||(this.#D-=i*t,!(this.#D>0)&&(this.#D=.35+.26*i,this.#B=this.#B==="left"?"right":"left",this.#y("step",{floor:iM(this.room.id,e.x,e.z),foot:this.#B,pace:i})))}#w({x:t,z:e,yaw:i,pitch:n=ur}){Object.assign(this.pose,{x:t,z:e,yaw:i,pitch:n}),this.#O(i,n);for(let r of[this.#u,this.#v,this.#E])r.set(0);this.#d=0,this.#f=null,this.#x=9,this.#D=.3,Object.assign(this.#_,{x:0,z:0,yaw:0,pitch:0}),this.#V(0,!0)}#O(t,e,i=0,n=0){this.#o={yaw:t+i/this.#g.quick,pitch:e+n/this.#S.quick},this.#g.set(t,i),this.#S.set(e,n)}#G(){let{x:t,z:e}=this.#_,i=ki(this.pose.yaw),n=Ii(this.pose.yaw);this.#u.set(t*i-e*n),this.#v.set(t*n+e*i)}#W(t){let{pose:e,input:i,plan:n}=this,r=i.move,a=r.ahead||r.right,o=i.fast?fu:n.speed,l=this.#o;if(i.turn&&(this.#x=0),l.yaw+=this.#E.to(i.turn*Ky,t)*t,this.#f!=null){let c=_a(this.#f/.9);this.#f=zi(.9,this.#f+t);let h=(_a(this.#f/.9)-c)*cn;l.yaw+=h,this.#g.value+=h,this.#f===.9&&(this.#f=null)}if(a&&(this.#d=0,this.#a&&this.#C()),this.#a)this.#it(t);else{let c=this.#u.to(a?r.ahead*o:$e(this.#d*3,-n.speed,n.speed),t),h=this.#v.to(r.right*o,t),u=this.#d-c*t;this.#d=u*this.#d>0&&ln(u)>.004?u:0,!a&&!this.#d&&Ne(c,h)<.003&&(this.#u.set(0),this.#v.set(0));let f=ki(e.yaw),d=Ii(e.yaw),p=this.#P.x=f*c+d*h,v=this.#P.z=f*h-d*c,g=on(.2,t),m=this.walker.step(e,p*g,v*g,this.doors),_=this.walker.step(e,(m.x-e.x)*t/g,(m.z-e.z)*t/g,this.doors);e.x=_.x,e.z=_.z}e.yaw=this.#g.to(l.yaw,t),e.pitch=this.#S.to(l.pitch,t)}walkTo(t,e,i=null){if(this.mode==="plan"||this.mode==="opening"||this.#i||this.#n||this.#l)return!1;this.leaveTour();let{pose:n,walker:r,plan:a}=this,o=m=>Object.fromEntries(Object.entries(this.#M).map(([_,S])=>[_,S.rest||m||S.m.target])),l=[n,{x:n.x,z:n.z}],c=Ne(t-n.x,e-n.z)<.1?l:r.path(n,{x:t,z:e},o(0));if(!c){let m=Object.values(this.#M).filter(E=>!E.rest&&!E.m.target);if(c=r.path(n,{x:t,z:e},o(1)),!c)return!1;let _,S=({opening:E})=>({x:(E[0]+E[2])/2,y:1.5,z:(E[1]+E[3])/2}),y=c.findIndex(E=>_=m.find(M=>Ne(S(M).x-E.x,S(M).z-E.z)<1||M.sweep.some(x=>va(x,E.x,E.z)<a.radius+.05)));if(y<0)return!1;c=y>1?c.slice(0,y):l,i=S(_)}let h=mu(c.map(m=>({x:m.x,z:m.z}))),u=h.at(h.len),f=h.at(.2),d=Ne(f.x-n.x,f.z-n.z)||1,{x:p,z:v}=this.#_,g=on(0,(p*(f.x-n.x)+v*(f.z-n.z))/d);return this.#a={...h,end:u,look:i,s:0,goal:null,pace:new xi(g,7),head:new xi(0,3.2),nod:new xi(0,2.2),x:0,z:0,dx:p-g*(f.x-n.x)/d,dz:v-g*(f.z-n.z)/d,wait:0,tries:0,t:0},this.#d=0,this.#x=9,this.#y("target",{x:u.x,z:u.z}),!0}#C(){this.#a=null,this.#G(),this.#y("target",null)}#it(t){let e=this.#a,{pose:i,plan:n}=this,r=this.#o,a=e.len-e.s,o=1,l=!0;if(e.t+=t,this.#x<pu)e.head.speed=e.nod.speed=0;else if(e.look||e.len>.8){let S=e.look&&a<.9;if(S?e.goal=Bp(e.end,e.look):a>.5&&(e.goal=Bp(i,e.at(e.s+1.3))),e.goal!=null){let y=ac(r.yaw,e.goal),E=2*jy/3.2;e.head.value=r.yaw,r.yaw=e.head.to(r.yaw+$e(y,-E,E),t),l=!S||ln(y)<pe||e.t>30,a>.5&&(o=$e(1.5-ln(y)/(50*pe),0,1))}e.nod.value=r.pitch,r.pitch=e.nod.to(S?$e(Gp(e.look.y-n.eye,Ne(e.look.x-e.end.x,e.look.z-e.end.z)),-25*pe,12*pe):ur,t)}let c=e.pace.to((this.input.fast?fu:n.speed)*o,t),h=zi(Jy(2.4*a),3.5*a+.02),u=Ne(e.x,e.z)>.15;c>h&&e.pace.set(c=h,0),u||(e.s=zi(e.len,e.s+c*t));let f=e.at(e.s),d=dr(-4*t),p=dr(-7*t);e.dx*=p,e.dz*=p;let v=f.x+e.x*d+e.dx*t-i.x,g=f.z+e.z*d+e.dz*t-i.z,m=on(1,Ne(v,g)/(fu*1.1*t)),_=this.walker.step(i,v/m,g/m,this.doors);if(e.x=_.x-f.x,e.z=_.z-f.z,i.x=_.x,i.z=_.z,e.wait=u?e.wait+t:0,e.wait>2.5){let S=e.tries+1;if(S>1||!this.walkTo(e.end.x,e.end.z,e.look))return this.#C();this.#a.tries=S;return}a<.005&&l&&(this.#a=null,this.#u.set(0),this.#v.set(0),this.#y("target",null))}turnRound(){if(this.mode==="plan"){this.#p.goal.yaw+=cn;return}this.mode==="opening"||this.#i||this.#n||this.#f!=null||(this.leaveTour(),this.#a&&this.#C(),this.#f=0)}home(){if(this.mode==="opening")return this.skipOpening();let[t,e,i]=this.plan.start,n={x:t,z:e,yaw:i,pitch:ur};if(this.mode==="plan"||this.#i)return this.#H(n);this.leaveTour(),this.#a&&this.#C();let r=this.#K(n);r?this.#z(r,n,()=>this.#w(n)):this.#T(()=>{this.#A(),this.#w(n)})}goTo(t){let e=[...this.plan.rooms,...this.plan.areas].find(i=>i.id===t);return e?(this.#n&&(this.#n=null,this.#y("fade",{on:!1,ms:420})),this.#A(),this.#w(this.#X(e)),this.#b("walk"),this.#R(this.pose,this.plan.fov),!0):!1}#X(t){let[e,i,n]=t.enter,{walker:r,doors:a}=this,o=(c,h)=>r.clearance(c,h,a)>this.plan.radius+.01,l=o(e,i)?{x:e,z:i}:this.#q(e,i,n,(c,h)=>o(c,h)&&xa(this.plan,c,h)===t&&!r.crosses(e,i,c,h))||{x:e,z:i};return{x:l.x,z:l.z,yaw:n}}#q(t,e,i,n){let r=null,a=1/0,o=ki(i),l=Ii(i);for(let c=.1;c<1.35&&c<a;c+=.1)for(let h=0;h<24;h++){let u=ki(h*fr/24),f=Ii(h*fr/24),d=c*(1.4+.4*(u*o-f*l));d<a&&n(t+u*c,e+f*c)&&(a=d,r={x:t+u*c,z:e+f*c})}return r}#nt(t,e,i){if(this.mode==="opening"||this.#i||this.#l?.to)return;if(this.mode==="plan")return this.#p.turn(t,e);let n=2*Wn(this.office.camera.fov*pe/2)/this.canvas.clientHeight*(i?2.4:1.35),r=this.mode==="tour"?this.tour.pose().pitch:0,a=this.#o;this.#g.quick=this.#S.quick=i?18:22,a.yaw+=t*n,a.pitch=$e(a.pitch+e*n,-zp-r,zp-r),this.#x=0}#st(t,e,i){if(!(this.#i||this.#n||this.mode==="opening")){if(this.mode==="plan")return this.#p.zoom(dr($e(t,-240,240)*.0016),this.#I(e,i,this.#p.camera()));if(this.mode==="tour"){if(this.tour.playing)return;this.leaveTour()}this.#a||(this.#d=$e(this.#d-t*.006,-1.8,1.8))}}#Y(t,e,i,n){if(this.#i||this.mode!=="plan")return;let r=this.#p.camera();this.#p.move(this.#I(i-t,n-e,r),this.#I(i,n,r))}#rt(t){if(this.mode==="opening")return t.startsWith("Shift")?!1:(this.skipOpening(),!0);if(t==="KeyQ")this.turnRound();else if(t==="KeyR")this.home();else return/^(Key|Arrow)/.test(t)&&this.leaveTour(),!1;return!0}#at(t,e){if(this.mode==="opening")return this.skipOpening();if(this.#i||this.#n||this.#l)return;if(this.mode==="plan"){let M=this.#ot(t,e);M&&this.#H(this.#X(M));return}let{clientWidth:i,clientHeight:n}=this.canvas,{office:r}=this,a=r.pick(2*t/i-1,1-2*e/n),o=a?.mover&&r.movers.find(M=>M.id===a.mover);if(this.mode==="tour"&&this.tour.playing&&(!o||this.#M[o.id]))return;if(o)return this.#J(o.id,o.target>.5?0:1);if(a?.floor)return void this.walkTo(a.point.x,a.point.z);let l=this.#I(t,e,this.pose),[c,h,u,f]=this.plan.bounds;if(l&&l.x>c&&l.x<u&&l.z>h&&l.z<f&&this.#$(this.pose,l)===1)return void this.walkTo(l.x,l.z);if(!a||a.point.y>2.2)return;let{point:d,normal:p}=a,{pose:v}=this,g=.35/on(.35,Ne(p.x,p.z)),m=d.x+p.x*g,_=d.z+p.z*g,S=Ne(v.x-m,v.z-_)||1,y=(v.x-m)/S,E=(v.z-_)/S;for(let M=0;M<S;M+=.05)if(Ne(m+y*M-d.x,_+E*M-d.z)>=.9&&this.walker.clearance(m+y*M,_+E*M,this.doors)>=.3){if(this.walkTo(m+y*M,_+E*M,d))return;M+=.3}this.walkTo(v.x,v.z,d)}#I(t,e,i){let{clientWidth:n,clientHeight:r}=this.canvas,a=Wn(this.office.camera.fov*pe/2),o=(2*t/n-1)*a*n/r,l=(1-2*e/r)*a,c=ki(i.yaw),h=Ii(i.yaw),u=ki(i.pitch),f=Ii(i.pitch),d=f+u*l,p=-i.y/d;return d<-.02?{x:i.x+(c*u+h*o-c*f*l)*p,z:i.z+(c*o-h*u+h*f*l)*p}:null}#$(t,e){let i=e.x-t.x,n=e.z-t.z,r=1;for(let{kind:a,ring:o,y0:l,y1:c}of this.plan.solids){if(a==="glass")continue;let h=cr(o,e.x,e.z)?[1]:[];o.forEach(([f,d],p)=>{let[v,g]=o[(p+1)%o.length],m=v-f,_=g-d,S=i*_-n*m,y=((f-t.x)*_-(d-t.z)*m)/S,E=((f-t.x)*n-(d-t.z)*i)/S;y>0&&y<1&&E>=0&&E<=1&&h.push(y)});let u=on(zi(...h),1-c/t.y);h.length>1&&u<=zi(on(...h),1-l/t.y)&&(r=zi(r,u))}return r}#ot(t,e){let{plan:i}=this,n=this.#p.camera(!0),r=this.#I(t,e,n);if(!r)return null;let a=r.x-n.x,o=r.z-n.z,l=this.#$(n,r),c=l<1?l-.05/Ne(a,o):1;return xa(i,n.x+a*c,n.z+o*c)||xa(i,r.x,r.z)}#lt(){let{pose:t,office:e,plan:i}=this;for(let n in this.#M){let r=this.#M[n],{m:a,opening:o}=r;a.open!==a.target&&r.leaves(a.open).some(l=>va(l,t.x,t.z)<i.radius-.03)?e.move(n,a.target?0:1):r.rest&&!a.target?this.#c>r.again&&this.#Z(o,Qy)&&this.#J(n,1):!r.rest&&a.target&&Ne(t.x-(o[0]+o[2])/2,t.z-(o[1]+o[3])/2)>tM&&!this.#Z(o,6)&&e.move(n,0)}}#Z([t,e,i,n],r){let a=this.#a,{pose:o}=this,l=this.#P,c=Ne(l.x,l.z);if(!a&&c<.3)return!1;for(let h=0;h<=r;h+=.1){let u=a?a.at(a.s+h).x:o.x+l.x/c*h,f=a?a.at(a.s+h).z:o.z+l.z/c*h;if(u>t-.05&&u<i+.05&&f>e-.05&&f<n+.05)return!0}return!1}#J(t,e){let i=this.#M[t],{office:n,pose:r,walker:a,doors:o}=this;if(!i)return n.move(t,e);let l=i.box,c=(f,d)=>f<l[0]||f>l[2]||d<l[1]||d>l[3]||i.sweep.every(p=>va(p,f,d)>this.plan.radius+.01);if(c(r.x,r.z))return n.move(t,e);let h=this.#q(r.x,r.z,r.yaw,(f,d)=>{let p=a.step(r,f-r.x,d-r.z,o);return Ne(p.x-f,p.z-d)<.01&&c(f,d)});if(!h){i.again=this.#c+.5;return}let u=this.#a;this.#a=null,this.#z(mu([{...r},h]),null,()=>{n.move(t,e),u&&!this.walkTo(u.end.x,u.end.z,u.look)&&this.#y("target",null)},.35+.5*Ne(h.x-r.x,h.z-r.z))}#K(t){let{pose:e,walker:i,doors:n}=this,r=Ne(t.x-e.x,t.z-e.z);if(r>kp||this.#n)return null;let a=r<.3&&!i.crosses(e.x,e.z,t.x,t.z)?[{...e},t]:i.path(e,t,n),o=a&&mu(a),l=o?.at(o.len);return o&&o.len<=kp&&Ne(l.x-t.x,l.z-t.z)<.01?o:null}#z(t,e,i,n){let{yaw:r,pitch:a}=this.pose,o=e?ac(r,e.yaw):0;this.#f=null,this.#d=0,this.#l={way:t,to:e,then:i,t:0,T:n??$e(on(t.len/1.6,ln(o)/1.7)+.5,.6,3),yaw:r,pitch:a,turn:o,v:{...this.#_}}}#ct(t){let e=this.#l,{pose:i}=this;e.t=zi(e.T,e.t+t);let n=_a(e.t/e.T),r=(1-dr(-6*e.t))/6,a=e.way.at(e.way.len*n),o=(c,h,u)=>(c+h*r)*(1-n)+u*n,l=this.walker.step(i,a.x+e.v.x*r*(1-n)-i.x,a.z+e.v.z*r*(1-n)-i.z,this.doors);i.x=l.x,i.z=l.z,e.to?(i.yaw=o(e.yaw,e.v.yaw,e.yaw+e.turn),i.pitch=o(e.pitch,e.v.pitch,e.to.pitch)):(i.yaw=this.#g.to(this.#o.yaw,t),i.pitch=this.#S.to(this.#o.pitch,t)),e.t===e.T&&(this.#l=null,this.#u.set(0),this.#v.set(0),e.then?.())}#T(t,e=null,i=!1){let n=this.#n;if(n){Object.assign(n,{change:t,frame:e,plan:i,done:!1});return}this.#n={t:0,shown:0,change:t,frame:e,plan:i,done:!1},this.#y("fade",{on:!0,ms:260})}get#ht(){let t=this.#n;return t&&!t.done?t.plan:this.mode==="plan"}#ut(t){let e=this.#n;e.t+=t,!(e.t<.3)&&(e.done?++e.shown>2&&(this.#n=null,this.#y("fade",{on:!1,ms:420})):(e.done=!0,e.shown=0,e.change()))}#A(){this.#i=this.#l=null,this.#a&&(this.#a=null,this.#y("target",null)),this.mode==="opening"&&this.office.setGrow(1),this.#N(!1)}#N(t){t!==this.#r&&this.office.setPlanView(this.#r=t)}#dt(t){let{tour:e,input:i,pose:n}=this,r=i.move,a=this.#o;if(Ne(r.ahead,r.right)<=.35&&!i.turn)this.#m=!1;else if(!this.#m)return this.leaveTour(),this.#W(t);e.update(t,!this.#t||this.#ft());let o=e.pose(),l=fr*Wp(a.yaw/fr);if(a.yaw-=l,this.#g.value-=l,e.playing&&this.#x>pu){let c=dr(-1.8*zi(1,this.#x-pu)*t);a.yaw*=c,a.pitch*=c}n.x=o.x,n.z=o.z,n.yaw=o.yaw+this.#g.to(a.yaw,t),n.pitch=o.pitch+this.#S.to(a.pitch,t)}#ft(){let{tour:t,doors:e}=this,i=Object.values(this.#M).filter(r=>ln(e[r.id]-r.rest)>.02),n=t.rate<0||!t.rate&&t.direction<0?-1:1;if(!i.length)return!1;for(let r=0;r<=24;r+=6){let a=t.pose(t.frame+n*r);if(i.some(o=>o.leaves(e[o.id]).some(l=>va(l,a.x,a.z)<.25)))return!0}return!1}#U(){for(let t of this.office.movers)this.office.move(t.id,this.#M[t.id]?.rest??0)}#pt(t,e){let i=this.tour.pose(t),n=()=>{this.#U(),this.#O(0,0),this.#x=9,this.#f=null,e(),this.#b("tour")},r=this.mode==="walk"&&!this.#i&&!this.#l&&this.#K(i);r?(this.#a&&this.#C(),this.#z(r,i),n()):this.#T(()=>{this.#A(),this.#w(i),n()},t)}playTour({direction:t=this.tour.direction,speed:e=this.tour.speed,from:i}={}){let{tour:n}=this;if(!n.ready){this.#s=()=>this.playTour({direction:t,speed:e,from:i});return}if(this.#s=null,this.mode==="tour"&&!this.#n&&(i==null||ln(i-n.frame)<2))return this.#U(),n.play({direction:t,speed:e});let r=i??this.#n?.frame??(t>0?n.frame>=n.frames?1:n.frame:n.frame<=1?n.frames:n.frame);this.#pt(r,()=>n.play({direction:t,speed:e,from:r}))}pauseTour(){this.#s=null;let t=this.#n;this.tour.pause(),t?.frame!=null&&!t.done&&this.#k(t.frame)}setTourSpeed(t){this.tour.pace(t)}nextStop(){this.#j(1)}prevStop(){this.#j(-1)}#j(t){let{tour:e}=this,i=e.ready&&e.find(t,this.#n?.frame??void 0);i&&(this.mode==="tour"&&!this.#n&&!i.far?(this.#U(),e.go(i.frame)):this.#k(i.frame))}#k(t){this.#T(()=>{this.#A(),this.#w(this.tour.pose(t)),this.#U(),this.#O(0,0),this.tour.seek(t),this.#b("tour")},t)}seekTour(t){let{tour:e}=this,i=this.#c-this.#L<.6;this.#L=this.#c,e.ready&&(t=$e(t,1,e.frames),this.mode==="tour"&&(!this.#n||this.#n.done)&&(i||ln(t-e.frame)<=90)?(this.#l=null,e.seek(t)):this.#k(t))}leaveTour(){let t=this.#n;if(this.#s=null,t?.frame!=null&&!t.done&&this.#T(()=>{},null,this.mode==="plan"),this.mode!=="tour")return;let{pose:e}=this,i=this.#_;this.#l=null,this.#O(e.yaw,e.pitch,i.yaw,i.pitch),this.#G(),this.#E.set(0),this.#x=9,this.#b("walk")}returnToTour(){this.playTour()}startOpening(){let{office:t,plan:e,canvas:i}=this,[n,r,a]=e.start,[o,l,c,h]=e.map.rect,u=(o+c)/2,f=(l+h)/2,d=i.clientWidth/i.clientHeight,p=oc(d),v=Wn(p*pe/2),g={x:u,z:f,y:1.05*on((c-o)/2/v,(h-l)/2/v*d),yaw:cn/2,pitch:-cn/2,fov:p},m=(_,S,y,E,M)=>({x:_-ki(E)*y/Wn(-M),z:S+Ii(E)*y/Wn(-M),y,yaw:E,pitch:M});this.#A(),this.#w({x:n,z:r,yaw:a}),this.#b("opening"),t.setGrow(0),this.#N(!0),this.#U(),this.#i=new lc([{...g,t:0},{...g,t:1},{...m(8,12.8,15,50*pe,-62*pe),t:4},{x:n,z:r,y:3.7,pitch:-60*pe,t:6},{y:2.3,pitch:-46*pe,t:6.7},{x:n,z:r,y:e.eye,yaw:a,pitch:ur,fov:this.#Q(),t:8}]),this.#R(g,p)}skipOpening(){let t=this.#i;if(this.mode!=="opening"||t.T-t.t<.5)return;let[e,i,n]=this.plan.start;this.#T(()=>{this.#A(),this.#w({x:e,z:i,yaw:n}),this.#b("walk")})}#Q(){let{office:t,plan:e}=this,i=t.camera;t.fovAcross(e.fov);let n=2*Vp(Wn(i.fov*pe/2)*i.aspect)/pe;return t.fovAcross(this.#h||e.fov),n}#mt(t){let e=this.#i,{office:i}=this;e.t+=e.rate.to(e.dir,t)*t;let n=e.at(e.t);this.mode==="opening"&&i.setGrow($e((e.t-1)/3,0,1)),this.#R(n,n.fov),this.#N(n.pitch<-3*pe-i.camera.fov*pe/2),e.t>=e.T&&e.dir>0?(this.#i=null,this.#N(!1),this.#R(this.pose,this.plan.fov),this.#b("walk")):e.t<=0&&e.dir<0&&(this.#i=null)}#tt(t,e){let i=ac(t.yaw,e.yaw),n=3.2+.8*ln(i)/cn;return new lc([{...t,fov:oc(this.canvas.clientWidth/this.canvas.clientHeight),t:0},{x:e.x,z:e.z,y:3.7,pitch:-60*pe,t:n*.62},{y:2.3,pitch:-46*pe,t:n*.77},{x:e.x,z:e.z,y:this.plan.eye,yaw:t.yaw+i,pitch:e.pitch??ur,fov:this.#Q(),t:n}])}#H(t){if(Hp()||this.#n||this.#i)return this.#T(()=>{this.#A(),this.#w(t),this.#b("walk")});let e=this.#tt(this.#p.camera(!0),t);this.#w(t),this.#b("walk"),this.#i=e}setPlanView(t){if(t=!!t,this.mode==="opening"||t===this.#ht)return;let e=this.#i,{pose:i,canvas:n}=this;if(t===(this.mode==="plan"))return this.#T(()=>{},null,t);if(e&&!this.#n)return e.dir=t?-1:1,this.#b(t?"plan":"walk");if(!t)return this.#H({...i});this.leaveTour(),this.#a&&this.#C(),this.#l=null;let r=n.clientWidth/n.clientHeight;if(this.#p.start(Wn(oc(r)*pe/2),r),this.#w({...i}),Hp()||this.#n)return this.#T(()=>{this.#A(),this.#N(!0),this.#b("plan")},null,!0);this.#i=Object.assign(this.#tt(this.#p.camera(!0),i),{dir:-1}),this.#i.t=this.#i.T,this.#i.rate.set(-1),this.#b("plan")}#gt(t){let{input:e,canvas:i}=this,n=this.#p;n.drive(e.move,e.turn,t),this.#R(n.to(t),oc(i.clientWidth/i.clientHeight))}},Hp=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,oc=s=>s>=1?46:2*Vp(Wn(23*pe)*s)/pe;lc=class{t=0;dir=1;rate=new xi(1,6);constructor(t){this.T=t.at(-1).t,this.tracks=["x","y","z","yaw","pitch","fov"].map(e=>{let i=t.filter(r=>r[e]!=null).map(r=>[r.t,e==="y"?Math.log(r[e]):r[e]]),n=i.slice(1).map((r,a)=>(r[1]-i[a][1])/(r[0]-i[a][0]));return[e,i,i.map((r,a)=>a&&a<n.length&&n[a-1]*n[a]>0?2*n[a-1]*n[a]/(n[a-1]+n[a]):0)]})}at(t){let e={};for(let[i,n,r]of this.tracks){let a=0;for(;a<n.length-2&&t>n[a+1][0];)a++;let[o,l]=n[a],[c,h]=n[a+1],u=$e((t-o)/(c-o),0,1),f=l+(h-l)*_a(u)+(c-o)*u*(1-u)*(r[a]*(1-u)-r[a+1]*u);e[i]=i==="y"?dr(f):f}return e}},xu=class{#e=Object.fromEntries(["x","z","d","yaw","pitch"].map(t=>[t,new xi(0,7)]));constructor([t,e,i,n]){this.box=[t,e,i,n],this.goal={x:0,z:0,d:30,yaw:cn/2,pitch:-58*pe}}start(t,e){let[i,n,r,a]=this.box,o=Object.assign(this.goal,{x:(i+r)/2,z:(n+a)/2,yaw:cn/2,pitch:-58*pe}),l=ki(o.pitch),c=-Ii(o.pitch),h=0;for(let u of[i,r])for(let f of[n,a])for(let d of[0,2.7]){let p=ln(u-o.x),v=o.z-f,g=v*l-d*c,m=ln(v*c+d*l);h=on(h,p/(t*.92)-g,m/(t/e*.88)-g)}this.fit=o.d=h;for(let u in o)this.#e[u].set(o[u])}#t(){let t=this.goal,[e,i,n,r]=this.box;t.pitch=$e(t.pitch,-88*pe,-18*pe),t.d=$e(t.d,4.6/-Ii(t.pitch),this.fit*1.25),t.x=$e(t.x,e-2,n+2),t.z=$e(t.z,i-2,r+2)}turn(t,e){let i=this.goal;i.yaw-=t*.25*pe,i.pitch-=e*.2*pe,this.#t()}zoom(t,e){let i=this.goal,n=i.d;e||=i;let r=$e(e.x,this.box[0]-5,this.box[2]+5),a=$e(e.z,this.box[1]-5,this.box[3]+5);i.d*=t,this.#t(),t=i.d/n,i.x=r+(i.x-r)*t,i.z=a+(i.z-a)*t,this.#t()}move(t,e){if(!t||!e)return;let i=this.goal,n=t.x-e.x,r=t.z-e.z,a=zi(1,4/(Ne(n,r)||1));i.x+=n*a,i.z+=r*a,this.#t()}drive({ahead:t,right:e},i,n){if(!t&&!e&&!i)return;let r=this.goal,a=ki(r.yaw),o=Ii(r.yaw),l=r.d*.45*n;r.x+=(a*t+o*e)*l,r.z+=(a*e-o*t)*l,r.yaw+=i*50*pe*n,this.#t()}to(t){for(let e in this.goal)this.#e[e].to(this.goal[e],t);return this.camera(!0)}camera(t){let e=t?Object.fromEntries(Object.entries(this.#e).map(([n,r])=>[n,r.value])):this.goal,i=ki(e.pitch)*e.d;return{x:e.x-ki(e.yaw)*i,y:-Ii(e.pitch)*e.d,z:e.z+Ii(e.yaw)*i,yaw:e.yaw,pitch:e.pitch}}}});var Tt=(s,t,...e)=>{let i=document.createElement(s);for(let[n,r]of Object.entries(t||{}))typeof r=="function"?i.addEventListener(n.slice(2),r):r!==!1&&r!=null&&i.setAttribute(n,r===!0?"":r);return i.append(...e.flat().filter(n=>n!=null&&n!==!1)),i},ye=(s,t,...e)=>{let i=document.createElementNS("http://www.w3.org/2000/svg",s);for(let n in t||{})i.setAttribute(n,t[n]);return i.append(...e.flat()),i},Ce=(s,t,e)=>Math.min(e,Math.max(t,s)),Ze=s=>new Promise(t=>setTimeout(t,s)),bn=matchMedia("(prefers-reduced-motion: reduce)"),vs=matchMedia("(pointer: coarse)"),mr=matchMedia("(max-width: 720px), (max-height: 480px)"),dc=matchMedia("(max-width: 720px) and (orientation: portrait)"),Iu={plan:"M3.75 4.75h16.5v14.5H3.75zM3.75 12.5h5M13.25 19.25V8M13.25 12.5h7M13.25 8a4.5 4.5 0 0 0-4.5 4.5",view3d:"M12 4.5l9 4.75-9 4.75-9-4.75zM3 9.25v4.5l9 4.75 9-4.75v-4.5M12 14v4.5M7.5 6.9l9 4.7",tour:"M7.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7.5M7.5 18a1.75 1.75 0 1 1-3.5 0 1.75 1.75 0 0 1 3.5 0zM20 6a1.75 1.75 0 1 1-3.5 0A1.75 1.75 0 0 1 20 6z",day:"M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0zM12 3v2.4M12 18.6V21M3 12h2.4M18.6 12H21M5.64 5.64l1.7 1.7M16.66 16.66l1.7 1.7M5.64 18.36l1.7-1.7M16.66 7.34l1.7-1.7",sunset:"M3 16.5h18M7.5 16.5a4.5 4.5 0 0 1 9 0M12 6.5v2.4M4.9 9.4l1.7 1.7M19.1 9.4l-1.7 1.7M7.5 19.75h9",night:"M19.6 14.1A7.9 7.9 0 1 1 9.9 4.4a6.3 6.3 0 0 0 9.7 9.7z",sound:"M4 9.5v5h3.4l4.6 4v-13l-4.6 4zM15 9.2a4 4 0 0 1 0 5.6M17.6 6.6a7.6 7.6 0 0 1 0 10.8",mute:"M4 9.5v5h3.4l4.6 4v-13l-4.6 4zM15.5 9.5l5 5M20.5 9.5l-5 5",help:"M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0zM9.4 9.7a2.65 2.65 0 1 1 4 2.3c-.9.55-1.4 1.05-1.4 2.2M12 16v1.5",full:"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",window:"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5",play:"M8 5.6l10 6.4-10 6.4z",back:"M16 5.6L6 12l10 6.4z",pause:"M9 5.5v13M15 5.5v13",next:"M7 6.4l8 5.6-8 5.6zM17.5 6v12",prev:"M17 6.4L9 12l8 5.6zM6.5 6v12",close:"M6 6l12 12M18 6L6 18",go:"M4.5 12h14.5M13.5 6.5L19 12l-5.5 5.5",up:"M12 19V5.5M6.5 11L12 5.5l5.5 5.5",down:"M12 5v13.5M6.5 13l5.5 5.5 5.5-5.5",left:"M19 12H5.5M11 6.5L5.5 12l5.5 5.5",right:"M5 12h13.5M13 6.5l5.5 5.5-5.5 5.5"},wa=s=>ye("svg",{viewBox:"0 0 24 24",class:"icon","aria-hidden":"true"},ye("path",{d:Iu[s]})),gr=(s,t)=>{s.dataset.icon!==t&&(s.dataset.icon=t,s.querySelector(".icon path").setAttribute("d",Iu[t]))},qe=(s,t,e,i,n,r={})=>Tt("button",{id:s,type:"button",class:"btn","aria-label":t,"data-tip":t,"data-key":e,"data-icon":i,onclick:n,...r},wa(i));var Qp={webgl:["This browser cannot show the office","3D graphics are switched off in this browser. Quit it completely (on a Mac with \u2318Q), open it again and reload this page. If that does not help, switch on graphics acceleration in its settings under System, or use another current browser."],load:["The office could not be loaded","Some files did not arrive. Please check the connection and try again."],lost:["The picture was lost","The graphics card stopped, often because the computer slept or ran out of memory."]},fc=s=>s*s*(3-2*s),Ea=class{constructor(){let t=i=>document.getElementById(i);Object.assign(this,{el:t("cover"),sheet:t("sheet"),bar:t("progress"),step:t("step"),goal:0,shown:0,lines:[]});let e=()=>{this.shown+=(this.goal-this.shown)*.14,this.show(),this.raf=requestAnimationFrame(e)};e()}progress({loaded:t,total:e,step:i},n){n&&!this.lines.length&&this.draw(n),this.goal=Ce(e?t/e:0,0,1),i&&(this.step.textContent=i[0].toUpperCase()+i.slice(1))}draw(t){let[e,i,n,r]=this.rect=t.map.rect,[a,o]=t.start;this.sheet.setAttribute("viewBox",`${e} ${i} ${n-e} ${r-i}`);let l=h=>Math.hypot(h.reduce((u,f)=>u+f[0],0)/h.length-a,h.reduce((u,f)=>u+f[1],0)/h.length-o),c=t.solids.map(h=>({d:l(h.ring),e:ye("path",{d:`M${h.ring.map(u=>u.join()).join("L")}Z`,class:h.kind,pathLength:1})})).sort((h,u)=>h.d-u.d);this.sheet.replaceChildren(...c.map(h=>h.e)),this.lines=c.map(h=>h.e)}show(){this.bar.value=this.shown;let t=this.lines.length,e=this.shown*(t+24);for(let i=this.done||0;i<t;i++){let n=Ce((e-i)/24,0,1);if(!n)break;this.lines[i].style.strokeDashoffset=1-n,n===1&&i===(this.done||0)&&(this.lines[i].classList.add("done"),this.done=i+1)}}async leave(t){this.goal=1;let e=performance.now();for(;this.shown<.985&&performance.now()-e<900;)await Ze(30);if(cancelAnimationFrame(this.raf),this.shown=1,this.show(),this.el.classList.add("leaving"),bn.matches||!this.rect)return this.el.style.opacity=0,await Ze(150),this.el.remove();let i=this.sheet.getBoundingClientRect(),[n,r,a,o]=this.rect,l=[[i.left,i.top],[i.right,i.top],[i.left,i.bottom],[i.right,i.bottom]],c=performance.now();Object.assign(this.sheet.style,{position:"fixed",inset:"0 auto auto 0",margin:0,width:i.width+"px",height:i.height+"px",maxWidth:"none",maxHeight:"none",transformOrigin:"0 0"}),await new Promise(h=>{let u=()=>{let f=Ce((performance.now()-c)/1500,0,1),d=fc(Ce(f/.6,0,1)),p=[[n,r],[a,r],[n,o],[a,o]].map(v=>t(v[0],0,v[1]));p.every(Boolean)&&(this.sheet.style.transform=tm(i.width,i.height,l.map((v,g)=>[v[0]+(p[g][0]-v[0])*d,v[1]+(p[g][1]-v[1])*d]))),this.el.style.setProperty("--paper-left",1-fc(Ce((f-.52)/.33,0,1))),this.sheet.style.opacity=1-fc(Ce((f-.72)/.28,0,1)),f<1?requestAnimationFrame(u):h()};u()}),this.el.remove()}fail(t){cancelAnimationFrame(this.raf);let[e,i]=Qp[t];document.getElementById("ui")?.remove(),this.el.isConnected||document.body.append(this.el),this.el.removeAttribute("style"),this.el.className="failed",this.sheet.removeAttribute("style"),this.el.querySelector(".title").replaceChildren(Tt("h1",{},"ACE INSURANCE"),Tt("h2",{role:"alert"},e),Tt("p",{},i),t==="webgl"?"":Tt("button",{id:"retry",type:"button",class:"word","aria-label":"Try again",onclick:()=>location.reload()},"Try again"))}};function tm(s,t,[e,i,n,r]){let a=i[0]-r[0],o=n[0]-r[0],l=e[0]-i[0]+r[0]-n[0],c=i[1]-r[1],h=n[1]-r[1],u=e[1]-i[1]+r[1]-n[1],f=a*h-o*c,d=(l*h-o*u)/f,p=(a*u-l*c)/f;return`matrix3d(${[(i[0]-e[0]+d*i[0])/s,(i[1]-e[1]+d*i[1])/s,0,d/s,(n[0]-e[0]+p*n[0])/t,(n[1]-e[1]+p*n[1])/t,0,p/t,0,0,1,0,e[0],e[1],0,1].join()})`}var em=`const g = new OffscreenCanvas(32, 18).getContext('2d', { willReadFrequently: true });
onmessage = ({ data }) => { g.drawImage(data, 0, 0); data.close(); const p = g.getImageData(0, 0, 32, 18).data, s = [0, 0, 0]; for (let i = 0; i < p.length; i++) if (i % 4 < 3) s[i % 4] += p[i] / 576; postMessage(s.map(Math.round)); };`,Ta=class{constructor(t){this.canvas=t,this.next=0,this.rgb=[200,194,184],this.copy=new OffscreenCanvas(32,18).getContext("2d"),this.reader=new Worker(URL.createObjectURL(new Blob([em],{type:"text/javascript"}))),this.reader.onmessage=({data:e})=>{this.busy=!1,e[0]+e[1]+e[2]>9&&(this.rgb=e)}}look(t){if(t<this.next||this.busy||!this.canvas.width)return;this.next=t+1e3,this.copy.drawImage(this.canvas,0,0,32,18);let e=this.copy.canvas.transferToImageBitmap();this.busy=!0,this.reader.postMessage(e,[e])}};var pc=s=>`M${s.map(t=>t.join()).join("L")}Z`,im=([s,t,e,i])=>pc([[s,t],[e,t],[e,i],[s,i]]),nm=(s,t,e)=>{let i=!1;for(let n=0,r=s.length-1;n<s.length;r=n++)s[n][1]>e!=s[r][1]>e&&t<(s[r][0]-s[n][0])*(e-s[n][1])/(s[r][1]-s[n][1])+s[n][0]&&(i=!i);return i},Aa=class{constructor(t){let e=t.office.plan,[i,n,r,a]=this.rect=e.map.rect;this.ui=t,this.P=e,this.places=[...e.rooms.map(c=>({id:c.id,name:c.name,kind:c.unnamed?"ours":"room",shape:pc(c.ring),label:c.label})),...e.areas.map(c=>({id:c.id,name:c.name,kind:"open",shape:im(c.rect),label:c.label}))].reduce((c,h)=>{let u=c.find(f=>f.name===h.name);return u?(u.ids.push(h.id),u.shape+=h.shape):c.push({...h,ids:[h.id]}),c},[]);let o=`url("${t.office.data??"data/"}${devicePixelRatio>1.2||mr.matches?e.map.file:e.map.small}")`;this.map=Tt("div",{id:"map",role:"img","aria-label":"Drawing of the floor. The list beside it holds the same rooms as buttons.",style:`aspect-ratio:${r-i}/${a-n}`},Tt("div",{class:"drawing",style:`background-image:${o},${o},${o}`}),ye("svg",{viewBox:`${i} ${n} ${r-i} ${a-n}`,"aria-hidden":"true"},this.here=ye("path",{class:"here"}),this.over=ye("path",{class:"over"}),ye("path",{class:"walls",d:e.solids.filter(c=>/^(wall|column)$/.test(c.kind)).map(c=>pc(c.ring)).join("")}),this.you=ye("g",{class:"you"},this.cone=ye("path",{class:"cone"}),ye("circle",{r:.34}))),this.tag=Tt("span",{class:"tag",hidden:!0}));let l=(c,h,u="")=>{let f=this.places.filter(d=>d.kind===h);return h==="open"&&f.sort((d,p)=>d.name.localeCompare(p.name)),Tt("section",{class:u},Tt("h3",{},c),Tt("ul",{},f.map(d=>Tt("li",{},d.button=Tt("button",{id:`go-${d.id}`,type:"button","aria-label":`Go to ${d.name}`,onclick:()=>this.go(d.id),onpointerenter:p=>p.pointerType==="mouse"&&this.point(d),onpointerleave:()=>this.point(null),onfocus:p=>p.target.matches(":focus-visible")&&this.point(d),onblur:()=>this.point(null)},d.name)))))};this.el=Tt("dialog",{id:"plan-panel",class:"sheet plan","aria-labelledby":"plan-title"},Tt("header",{},Tt("h2",{id:"plan-title"},"Plan"),qe("plan-close","Close the plan","Esc","close",()=>t.panel(null))),Tt("div",{class:"body"},this.map,Tt("div",{class:"rooms"},Tt("div",{},l("Rooms","room"),l("Not named on the drawing","ours","quiet")),Tt("div",{},l("Open office","open"))))),this.map.addEventListener("pointermove",c=>this.point(this.at(c),!0)),this.map.addEventListener("pointerdown",c=>this.point(this.at(c),!0)),this.map.addEventListener("pointerleave",()=>this.point(null)),this.map.addEventListener("click",c=>{let h=this.at(c);h&&this.go(h.hit)}),t.pilot.on("room",()=>this.mark()),this.mark()}at(t){let e=this.map.getBoundingClientRect(),[i,n,r,a]=this.rect,o=i+(t.clientX-e.left)/e.width*(r-i),l=n+(t.clientY-e.top)/e.height*(a-n),c=this.P.rooms.find(u=>nm(u.ring,o,l))?.id??this.P.areas.find(u=>o>=u.rect[0]&&o<=u.rect[2]&&l>=u.rect[1]&&l<=u.rect[3])?.id,h=this.places.find(u=>u.ids.includes(c));return h&&Object.assign(h,{hit:c})}point(t,e){if(t!==this.pointed&&(this.pointed?.button.classList.remove("over"),t?.button.classList.toggle("over",!!e),this.over.setAttribute("d",t?.shape||""),this.map.classList.toggle("hit",!!t)),this.pointed=t,this.tag.hidden=!t,!t)return;let[i,n,r,a]=this.rect;this.tag.textContent=t.name;let o=this.tag.offsetWidth/2,l=this.map.clientWidth;this.tag.style.left=Math.min(l-o,Math.max(o,(t.label[0]-i)/(r-i)*l))+"px",this.tag.style.top=(t.label[1]-n)/(a-n)*100+"%"}mark(){let{pilot:t,chosen:e}=this.ui,i=this.places.find(n=>e?n.name===e.name:n.ids.includes(t.room?.id));i!==this.now&&(this.now?.button.removeAttribute("aria-current"),i?.button.setAttribute("aria-current","location"),this.here.setAttribute("d",i?.shape||""),this.now=i)}go(t){this.ui.panel(null),this.ui.go(t)}shown(){this.point(null),this.frame(),this.now?.button.scrollIntoView({block:"nearest"})}frame(){let{x:t,z:e,yaw:i}=this.ui.pilot.pose,n=this.ui.office.camera,r=Math.atan(Math.tan(n.fov*Math.PI/360)*n.aspect);if(Math.abs(r-(this.half||0))>.01){this.half=r;let a=3.4*Math.cos(r),o=3.4*Math.sin(r);this.cone.setAttribute("d",`M0 0L${a} ${-o}A3.4 3.4 0 0 1 ${a} ${o}Z`)}this.you.setAttribute("transform",`translate(${t.toFixed(3)} ${e.toFixed(3)}) rotate(${(-i*180/Math.PI).toFixed(1)})`)}};var mc=[.5,.75,1,1.5,2],sm={.5:"\xBD",.75:"\xBE",1.5:"1\xBD"},rm=s=>`${sm[s]||Math.round(s*100)/100}\xD7`,Ra=class{constructor(t){let{pilot:e}=t,{frames:i,stops:n}=e.tour;Object.assign(this,{ui:t,pilot:e,frames:i,stops:n}),this.line=Tt("input",{type:"range",id:"tour-line",min:1,max:i,step:1,value:1,"aria-label":"Place in the tour",oninput:()=>this.seek(+this.line.value)}),this.name=Tt("span",{class:"tag",hidden:!0}),this.track=Tt("div",{class:"track"},Tt("div",{class:"rule"},Tt("i",{class:"walked"}),n.map(r=>Tt("i",{class:"tick",style:`left:${(r.frame-1)/(i-1)*100}%`}))),this.line,this.name),this.ticks=[...this.track.querySelectorAll(".tick")],this.back=qe("tour-back","Play backwards","B","back",()=>this.play(-1)),this.forth=qe("tour-play","Play","Space","play",()=>this.play(1)),this.speed=Tt("button",{id:"tour-speed",type:"button",class:"btn speed","data-tip":"Speed","data-key":"+ \u2212",onclick:()=>this.faster(1,!0)}),this.keys=Tt("div",{class:"keys"},qe("tour-prev","Previous room","P","prev",()=>e.prevStop()),this.back,this.forth,qe("tour-next","Next room","N","next",()=>e.nextStop()),this.speed),this.leave=qe("tour-leave","Leave the tour","T","close",()=>e.leaveTour()),this.el=Tt("div",{id:"tour-bar",role:"group","aria-label":"Tour"},this.keys,this.track,this.leave),this.track.addEventListener("pointermove",r=>this.point(r)),this.track.addEventListener("pointerleave",()=>{this.name.hidden=!0}),e.on("tour",()=>this.draw()),this.draw()}play(t){let e=this.pilot.tour;e.playing&&e.direction===t?this.pilot.pauseTour():this.pilot.playTour({direction:t,speed:e.speed})}pause(){let t=this.pilot.tour;t.playing?this.pilot.pauseTour():this.pilot.playTour({direction:t.direction,speed:t.speed})}faster(t,e){let i=mc.findIndex(r=>r>=this.pilot.tour.speed-.01),n=mc.length;this.pilot.setTourSpeed(mc[e?(i+t)%n:Ce(i+t,0,n-1)])}near(t){let e=this.stops.reduce((i,n)=>Math.abs(n.frame-t)<Math.abs(i.frame-t)?n:i);return{stop:e,close:Math.abs(e.frame-t)/this.frames*this.track.clientWidth<7}}seek(t){let e=this.near(t);this.pilot.seekTour(e.close?e.stop.frame:t)}point(t){let e=this.track.getBoundingClientRect(),i=1+Ce((t.clientX-e.left)/e.width,0,1)*(this.frames-1),n=this.near(i),r=n.close?n.stop:this.stops.find(o=>o.frame>=i)||this.stops.at(-1);this.name.hidden=!1,this.name.textContent=r.name;let a=this.name.offsetWidth/2;this.name.style.left=Ce((r.frame-1)/(this.frames-1)*e.width,a,e.width-a)+"px"}draw(){let t=this.pilot.tour,e=i=>t.playing&&t.direction===i;for(let[i,n,r,a]of[[this.forth,1,"play","Play"],[this.back,-1,"back","Play backwards"]]){gr(i,e(n)?"pause":r);let o=e(n)?"Pause":a;i.setAttribute("aria-label",o),i.dataset.tip=o}this.speed.textContent=rm(t.speed),this.speed.setAttribute("aria-label",`Speed, ${t.speed} times`),this.ticks.forEach((i,n)=>i.classList.toggle("now",n===t.stop))}frame(){let t=Math.round(this.pilot.tour.frame);t!==this.at&&(this.at=t,(document.activeElement!==this.line||this.pilot.tour.playing)&&(this.line.value=t),this.track.style.setProperty("--at",(t-1)/(this.frames-1)),this.line.setAttribute("aria-valuetext",this.stops[this.pilot.tour.stop]?.name||""))}};var Ca=class{constructor(t){this.ui=t,this.moved=0;let e=t.office.plan;this.ring=ye("path",{}),this.base=ye("circle",{r:48}),this.knob=ye("circle",{r:20}),this.stick=ye("g",{class:"stick"},this.base,this.knob),this.svg=ye("svg",{class:"marks","aria-hidden":"true"},ye("g",{class:"ring"},this.ring),this.stick);let i=(r,a)=>[Math.min(...r.map(o=>o[a])),Math.max(...r.map(o=>o[a]))],n=({name:r,label:a},[o,l],[c,h],u)=>({name:r,at:a,box:[[o,c],[l,c],[o,h],[l,h]],rank:u+(l-o)*(h-c),dx:0,dy:0});this.names=[...e.rooms.filter(r=>!r.unnamed).map(r=>n(r,i(r.ring,0),i(r.ring,1),1e3)),...e.areas.filter(r=>/^(COLLAB|WAITING|BOOTHS|REPRO|WS-)/.test(r.id)).map(r=>n(r,[r.rect[0],r.rect[2]],[r.rect[1],r.rect[3]],0))].sort((r,a)=>a.rank-r.rank),this.labels=Tt("div",{class:"names","aria-hidden":"true"},this.names.map(r=>r.el=Tt("span",{},r.name))),t.pilot.on("target",r=>{r?this.target={...r,t:0}:this.target&&(this.target.gone=!0)}),t.pilot.on("stick",r=>{this.stick.classList.toggle("on",!!r.active),r.active&&(this.base.setAttribute("transform",`translate(${r.x} ${r.y})`),this.knob.setAttribute("transform",`translate(${r.x+r.dx*48} ${r.y+r.dy*48})`))})}show(t,e){t.on!==e&&(t.on=e,t.since=performance.now(),t.el.classList.toggle("on",e))}project(t,e,i){let{camera:n,canvas:r}=this.ui,a=n.matrixWorldInverse.elements,o=n.projectionMatrix.elements,l=(d,p,v,g,m,_)=>d[_]*p+d[_+4]*v+d[_+8]*g+d[_+12]*m,c=l(a,t,e,i,1,0),h=l(a,t,e,i,1,1),u=l(a,t,e,i,1,2),f=l(o,c,h,u,1,3);return f<=.02?null:[(l(o,c,h,u,1,0)/f+1)/2*r.clientWidth,(1-l(o,c,h,u,1,1)/f)/2*r.clientHeight]}frame(t){let e=this.target;if(e){e.t+=t;let m=e.gone?e.fade=(e.fade??1)-t*4:Ce(1.6-e.t,0,1)*Ce(e.t*8,0,1),_=.2+.05*Math.exp(-e.t*6),S=[];for(let y=0;y<28;y++){let E=this.project(e.x+Math.cos(y/14*Math.PI)*_,.01,e.z+Math.sin(y/14*Math.PI)*_);E&&S.push(E.map(M=>M.toFixed(1)).join())}this.ring.setAttribute("d",S.length===28?`M${S.join("L")}Z`:""),this.ring.style.opacity=Math.max(0,m),m<=0&&e.t>.3&&(this.target=null,this.ring.setAttribute("d",""))}let{pilot:i,camera:{position:n}}=this.ui,r=this.eye||n,a=Math.hypot(n.x-r.x,n.y-r.y,n.z-r.z)<.002;this.eye={x:n.x,y:n.y,z:n.z};let o=i.mode==="plan"&&(this.on||n.y>6&&a),l=o&&!this.on;if(o!==this.on){this.on=o,this.labels.classList.toggle("on",o);for(let m of this.names)this.show(m,!1),m.k=m.free=0}if(!o)return;let c=performance.now(),h=this.ui.canvas.clientWidth,u=this.ui.canvas.clientHeight;if(c>(this.look||0)){this.look=c+400;let{mark:m,corner:_,room:S,note:y,controls:E,help:M}=this.ui;this.edge=[m,_,S,y,E,M.hint].map(x=>x.getBoundingClientRect()).filter(x=>x.width).map(x=>[x.left-6,x.top-4,x.right+6,x.bottom+4])}let f=[...this.edge],d=Math.min(h,u)<720?3:0,p=20+d,v=[[0,0],[0,-p],[0,p],[28,0],[-28,0],[28,-p],[-28,-p],[28,p],[-28,p]];a||(this.moved=c);let g=l||c-this.moved>400;for(let m of g?this.names:[...this.names].sort((_,S)=>S.on-_.on)){m.w||(m.w=m.el.offsetWidth,m.h=m.el.offsetHeight);let _=this.project(m.at[0],1.2,m.at[1]),S=m.w/2+2+d,y=m.h/2+1+d,E,M;if(_&&_[0]>0&&_[0]<h)for(let R of[m.k,...v.keys()]){let[U,V]=v[R],D=_[0]+U,B=_[1]+V,z=Ce(D,S+4,h-S-4),$=[z-S,B-y,z+S,B+y];if(!(R&&(M||=m.box.map(O=>this.project(O[0],1.2,O[1])||_),M.every(O=>O[0]<D)||M.every(O=>O[0]>D)||M.every(O=>O[1]<B)||M.every(O=>O[1]>B)))&&$[1]>0&&$[3]<u&&!f.some(O=>$[0]<O[2]&&$[2]>O[0]&&$[1]<O[3]&&$[3]>O[1])){m.k=R,E=$;break}}if(E?(f.push(E),m.free||=c,(l||c-m.free>300)&&this.show(m,!0)):(m.free=0,this.show(m,!1)),!_)continue;let x=l||!m.on&&c-m.since>300?1:1-Math.exp(-t*12),[T,I]=v[m.k];m.dx+=(T-m.dx)*x,m.dy+=(I-m.dy)*x,m.el.style.transform=`translate(${(Ce(_[0]+m.dx,S+4,h-S-4)-m.w/2).toFixed(1)}px,${(_[1]+m.dy-m.h/2).toFixed(1)}px)`}}};var am=s=>Tt("kbd",{},/^(up|down|left|right)$/.test(s)?wa(s):s),om=s=>Tt("span",{class:"caps"},s.map(am)),lm=[["Look round","Drag"],["Go there","Click the floor"],["One step","Scroll"],["Open","Click a door, lift or drawer"]],cm=[["Walk",["W","S","up","down"]],["Step sideways",["A","D"]],["Turn",["left","right"]],["Faster",["Shift"]],["Turn round",["Q"]],["Back to the lift lobby",["R"]]],hm=[["Plan",["M"]],["3D plan view",["O"]],["Day, sunset, night",["1","2","3"]],["Sound, full screen",["V","F"]]],um=[["Tour",["T"]],["Pause",["Space"]],["Backwards",["B"]],["Previous, next room",["P","N"]],["Slower, faster",["\u2212","+"]],["Close, leave",["Esc"]]],dm=[["Walk","Left thumb"],["Look round","Right thumb"],["Go there","Tap the floor"],["Open","Tap a door, lift or drawer"],["Zoom in the 3D plan view","Pinch"]],fm=[["plan","Plan"],["view3d","3D plan view"],["tour","Tour"],["mute","Sound"],["day","Day"],["sunset","Sunset"],["night","Night"],["full","Full screen"]],Pu=(s,t,e)=>{let i=t-58,n=s*.25,r=s*.75;return ye("svg",{viewBox:`0 0 ${s} ${t}`,class:e,"aria-hidden":"true"},ye("rect",{x:1,y:1,width:s-2,height:t-2,rx:13}),ye("path",{class:"faint",d:`M${s/2} ${i-34}V${t-1}`}),ye("circle",{cx:n,cy:i,r:20}),ye("circle",{class:"solid",cx:n,cy:i-9,r:8}),ye("path",{d:`M${r} ${i-19}v38M${r-19} ${i}h38M${r-4} ${i-15}l4-4 4 4M${r-4} ${i+15}l4 4 4-4M${r-15} ${i-4}l-4 4 4 4M${r+15} ${i-4}l4 4-4 4`}),...[[n,"Walk"],[r,"Look"]].map(([a,o])=>ye("text",{x:a,y:t-14},o)))},Ia=class{constructor(t){this.ui=t;let e=(i,n)=>Tt("dl",{class:n},i.map(([r,a])=>Tt("div",{},Tt("dt",{},r),Tt("dd",{},Array.isArray(a)?om(a):a))));this.el=Tt("dialog",{id:"help-panel",class:"sheet help","aria-labelledby":"help-title"},Tt("header",{},Tt("h2",{id:"help-title"},"Moving about"),qe("help-close","Close help","Esc","close",()=>t.panel(null))),Tt("div",{class:"body keys"},Tt("div",{},e(lm),e(cm)),Tt("div",{},e(hm),e(um))),Tt("div",{class:"body touch"},Pu(150,190,"tall"),Pu(220,118,"wide"),e(dm),Tt("ul",{},fm.filter(([i])=>i!=="full"||document.fullscreenEnabled).map(([i,n])=>Tt("li",{},wa(i),n))))),this.hint=Tt("p",{id:"hint",hidden:!0})}stay(t){this.kept=t,this.hint.classList.toggle("on",!!t),this.hint.hidden=!t,t&&(this.hint.textContent=t)}async first(){try{if(localStorage.getItem("ace-hints"))return;localStorage.setItem("ace-hints","1")}catch{}let t=vs.matches;await Ze(900),await this.show(t?"Left thumb walks, right thumb looks. Tap the floor to go there.":"Walk with W A S D or the arrows. Drag to look round. Click the floor to go there.",9e3,!0),await this.show(t?"Plan and tour are at the bottom.":"M opens the plan, T starts the tour, H shows all keys.",6e3)}async show(t,e,i){let{ui:n,hint:r}=this,{pilot:a}=n,o=()=>a.mode!=="walk"||n.open||this.kept;if(o())return;let l={...a.pose},c=performance.now(),h=()=>performance.now()-c;for(r.textContent=t,r.hidden=!1,await Ze(40),r.classList.add("on");h()<e&&!o();){let u=a.pose;if(i&&h()>2500&&Math.hypot(u.x-l.x,u.z-l.z)+Math.abs(u.yaw-l.yaw)>1.3)break;await Ze(150)}this.kept||(r.classList.remove("on"),await Ze(450),this.kept||(r.hidden=!0))}};var Pa=s=>10**(s/20),Nu=s=>()=>{s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function Uu(s,t,e,i){let n=new Float64Array(t),r=new Float64Array(t),a=2*Math.PI;for(let o=1;o<t/2;o++){let l=o*e/t,[c,h]=i(l),u=a*s(),f=u+l*.0037*(2*s()-1),d=c*Math.cos(u),p=c*Math.sin(u),v=h*Math.cos(f),g=h*Math.sin(f);n[o]=d-g,r[o]=p+v,n[t-o]=d+g,r[t-o]=v-p}for(let o=1,l=0;o<t;o++){let c=t>>1;for(;l&c;c>>=1)l^=c;l^=c,o<l&&([n[o],n[l]]=[n[l],n[o]],[r[o],r[l]]=[r[l],r[o]])}for(let o=2;o<=t;o*=2)for(let l=0;l<o/2;l++){let c=Math.cos(a*l/o),h=Math.sin(a*l/o);for(let u=l,f;u<t;u+=o){f=u+o/2;let d=n[f]*c-r[f]*h,p=n[f]*h+r[f]*c;n[f]=n[u]-d,r[f]=r[u]-p,n[u]+=d,r[u]+=p}}return[n,r].map(o=>{let l=0;for(let h of o)l+=h*h;let c=1/Math.sqrt(l/t);return Float32Array.from(o,h=>h*c)})}var vc=(s,t,e,i=48e3)=>Uu(s,t,i,n=>{let r=Math.log2(n/63),a=Math.min(Math.max(Math.floor(r),0),6),o=Pa(r<0?e[0]+18*r:e[a]+(e[a+1]-e[a])*Math.min(r-a,1.5))/Math.sqrt(n);return[o,o]}),Fu=(s,t)=>{let e=i=>Math.round(Math.log2(i/62.5));return Uu(s,32768,48e3,i=>[e(i)===t?i**-.5:0,e(i)===t+1?i**-.5:0])};function Vi(s,{random:t,octaves:e},i,n,{level:r=0,rise:a=2,fade:o,loose:l=3,rough:c=0}){let h=p=>(t()+t()+t()-1.5)*2*p,u=h(l/2),f=Math.round(i*48e3/1e3),d=528;n.forEach((p,v)=>{let g=Math.max(a,5.6/2**v)*48e3/1e3,m=(o[v]??o)*48e3/1e3,_=Math.min(Math.ceil(g+1.8*m),s.length-f),S=.1**(1/m),y=Math.floor(t()*32768),E=e[v],M=Pa(r+p+u+h(l)),x,T=Pa(h(c));for(let I=0;I<_;I++){let R=I%d;R||(x=T,T=Pa(h(c))),I>g&&(M*=S),s[f+I]+=E[y+I&32767]*M*(I<g?Math.sin(Math.PI/2*I/g)**2:1)*(x+(T-x)*R/d)*Math.min(1,6-6*I/_)}})}var La=s=>new Float32Array(Math.ceil(s*48e3/1e3)),xc=s=>{let t=0;for(let e of s)t=Math.max(t,Math.abs(e));for(let e=0;e<s.length;e++)s[e]/=t;return s},Ou=(s,t)=>[0,1].map(()=>{let e=La(t*640);Vi(e,s,6,[-8,-4,-1,-2,-6,-10,-14,-18],{rise:.1,fade:[1.1,1.05,1,1,.95,.8,.6,.4].map(n=>n*t*333),loose:0});let i=0;for(let n of e)i+=n*n;return e.map(n=>n/Math.sqrt(i))}),pm=[36,27,19,12,10,9,8,8],mm=[-50,-40,-20,-10,-5,-3,-5,-10],_c={stone:{heel:[-24,-16,-6,0,-3,-13,-25,-36],toe:[-27,-20,-8,-1,-2,-11,-22,-33],sole:[-38,-27,-7,-2,-2,-7,-14,-20],rise:2,dull:1,roll:-22},terrazzo:{heel:[-26,-18,-7,-1,-3,-12,-24,-34],toe:[-29,-22,-9,-2,-2,-10,-21,-31],sole:[-38,-27,-7,-2,-2,-7,-14,-20],rise:1.6,dull:.9,roll:-22},tile:{heel:[-27,-19,-7,-1,-3,-12,-23,-33],toe:[-30,-23,-9,-2,-2,-10,-20,-30],sole:[-38,-27,-7,-2,-2,-7,-14,-20],rise:1.4,dull:1,roll:-22},carpet:{heel:[-15,-8,-3,-4,-9,-18,-28,-37],toe:[-19,-11,-4,-3,-7,-16,-26,-35],sole:[-32,-22,-9,-4,-3,-5,-9,-14],rise:5,dull:1.4,roll:-19}};function Bu(s,{heel:t,toe:e,sole:i,rise:n,dull:r,roll:a}){let{random:o}=s,l=pm.map(u=>u*r),c=La(360),h=La(460);return Vi(c,s,16*o(),t,{level:-15,rise:5,fade:9,loose:4}),Vi(c,s,24,t,{rise:n,fade:l,loose:5}),Vi(c,s,29+9*o(),t,{level:-9,rise:n*1.5,fade:l,loose:4}),Vi(c,s,36,i,{level:a,rise:18,fade:170,rough:3}),Vi(h,s,0,e,{level:-11,rise:6,fade:12,loose:4}),Vi(h,s,14,e,{rise:n*3,fade:l,loose:5}),Vi(h,s,22,i,{level:a+7,rise:14,fade:120,rough:3}),Vi(h,s,110+60*o(),mm,{level:-21,rise:90,fade:140,rough:3}),{heel:xc(c),toe:xc(h)}}var vi=[-40,-32,-20,-11,-6,-4,-5,-9],Lu=[-9,-5,-6,-8,-12,-16,-22,-28],Du=[-11,-6,-7,-10,-14,-19,-25,-30],gc=[-17,-7,-3,-5,-10,-17,-24,-32],yc={glass:[[22,vi,{level:-16,rise:1,fade:9}],[40,Du,{rise:4,fade:[100,78,56,36,24,16,11,9]}],[95,vi,{level:-18,rise:3,fade:70,rough:6}],[145,Du,{level:-14,rise:4,fade:30}]],timber:[[0,vi,{level:-22,rise:1,fade:9}],[60,Lu,{rise:1.8,fade:[117,94,65,44,31,22,16,12]}],[72,vi,{level:-20,rise:1,fade:14,rough:5}],[176,vi,{level:-23,rise:3,fade:75,rough:6}]],fire:[[0,vi,{level:-24,rise:1,fade:10}],[70,Lu.map((s,t)=>s+4-t),{rise:1.6,fade:[150,120,84,56,38,26,18,13]}],[84,vi,{level:-21,rise:1,fade:16,rough:5}],[200,vi,{level:-25,rise:3,fade:80,rough:6}]],lift:[[0,[-3,0,-3,-10,-13,-19,-23,-30],{rise:2.5,fade:[108,83,58,37,25,18,14,11]}],[12,vi,{level:-22,rise:3,fade:60,rough:6}],[51,[-6,-2,-2,-8,-14,-21,-27,-34],{level:-18,rise:3,fade:30}]],soft:[[0,gc,{rise:2.5,fade:[70,58,42,28,20,14,11,8]}],[8,vi,{level:-28,rise:3,fade:25,rough:6}],[30,gc,{level:-13,rise:3,fade:30}]],latch:[[0,vi,{level:-10,rise:1,fade:8}],[30,vi,{level:-9,rise:4,fade:30,rough:6}],[95,vi,{level:-2,rise:1,fade:12,rough:5}],[99,gc,{level:-10,rise:2,fade:30}]]},zu=(s,t)=>{let e=La(400);for(let[i,n,r]of t)Vi(e,s,i,n,r);return xc(e)},ku=[-4,-3,-7,-11.5,-16.5,-22.5,-30,-40],Mc={lift:[-13,-7,-6,-9,-14,-19,-23,-31],drawer:[-20,-9,-5,-5,-7,-11,-17,-28]};var Sc=s=>10**(s/20),gm={stone:-21,terrazzo:-22,tile:-22,carpet:-30},xm={glass:{shut:["glass",-28]},double:{shut:["glass",-26]},timber:{start:["latch",-34],open:["soft",-37],shut:["timber",-25]},fire:{start:["latch",-32],open:["soft",-36],shut:["fire",-23]},lift:{start:["latch",-42],run:["lift",-42],open:["lift",-31],shut:["lift",-27]},drawer:{start:["soft",-42],run:["drawer",-50],open:["soft",-36],shut:["soft",-32]},cabinet:{run:["drawer",-50],open:["soft",-38],shut:["soft",-32]}},Na=class{constructor(t,e){Object.assign(this,{office:t,pilot:e,on:!1,steps:{},stops:{},runs:{},moving:new Map,floor:"stone"}),e.on("step",i=>this.step(i)),t.on("mover",i=>this.move(i));for(let i of["room","mode"])e.on(i,()=>this.place());document.addEventListener("visibilitychange",()=>{this.on&&(document.hidden?this.ctx.suspend():this.ctx.resume())})}toggle(){if(!this.ctx)try{this.graph(new AudioContext({sampleRate:48e3}))}catch(i){return console.warn("No sound on this device",i),!1}let{ctx:t,out:e}=this;return this.on=!this.on,clearTimeout(this.sleep),e.gain.setTargetAtTime(this.on?1:0,t.currentTime,this.on?.4:.12),this.on?t.resume():this.sleep=setTimeout(()=>t.suspend(),1e3),this.on}graph(t){let e=(c,h=1)=>{let u=new GainNode(t,{gain:h});return u.connect(c),u},i=(c,h=48e3)=>{let u=t.createBuffer(c.length,c[0].length,h);return c.forEach((f,d)=>u.copyToChannel(f,d)),u};this.ctx=t;let n=Nu(23),r={random:n,octaves:[]},a=this.out=e(t.destination,0);this.near=e(a),this.send=new GainNode(t);let o={soft:.5,hard:.9};for(let c in o)o[c]=[new ConvolverNode(t,{disableNormalization:!0}),o[c]],o[c][0].connect(a),this.send.connect(this[c]=e(o[c][0],0));this.air=e(a,0),this.dull=new BiquadFilterNode(t,{type:"lowpass",Q:.5}),this.dull.connect(this.air);let l=i(vc(n,2**16,ku,48e3/2),48e3/2);for(let[c,h]of[[1,0],[.93,1.4]]){let u=new AudioBufferSourceNode(t,{buffer:l,loop:!0,playbackRate:c});u.connect(this.dull),u.start(0,h)}this.place(0),this.ready=(async()=>{for(let c of[0,2,4,6])r.octaves.push(...Fu(n,c)),await Ze(0);for(let c in o)o[c][0].buffer=i(Ou(r,o[c][1])),await Ze(0);for(let c=0;c<8;c++)for(let h in _c){let u=Bu(r,_c[h]);(this.steps[h]||=[]).push({heel:i([u.heel]),toe:i([u.toe])}),await Ze(0)}for(let c in Mc)this.runs[c]=i(vc(n,2**15,Mc[c])),await Ze(0);for(let c=0;c<3;c++)for(let h in yc)(this.stops[h]||=[]).push(i([zu(r,yc[h])])),await Ze(0)})()}place(t=700){if(!this.ctx)return;let{plan:e}=this.office,i=e.rooms.find(c=>c.id===this.pilot.room?.id)?.ring,n=this.ctx.currentTime,r=(c,h)=>t?c.setTargetAtTime(h,n,t/2e3):c.value=h,a=i?Math.abs(i.reduce((c,[h,u],f)=>c+h*i[(f+1)%i.length][1]-i[(f+1)%i.length][0]*u,0))/2:250,o=Ce(Math.log2(a/8)/5,0,1);r(this.air.gain,Sc(-53+2.5*o-(this.pilot.mode==="plan"||this.pilot.mode==="opening"?9:0))),r(this.dull.frequency,1e3*2**(1.7*o));let l=this.floor!=="carpet";r(this.hard.gain,l?.1:.02),r(this.soft.gain,l?.03:.06)}play(t,e,{pan:i=0,low:n=9e3,wet:r=1,rate:a=1,at:o=0,loop:l=!1}={}){let{ctx:c}=this,h=new AudioBufferSourceNode(c,{buffer:t,loop:l,playbackRate:a}),u=new GainNode(c,{gain:Sc(e)}),f=new StereoPannerNode(c,{pan:i}),d=new GainNode(c,{gain:r});return h.connect(new BiquadFilterNode(c,{type:"lowpass",frequency:n,Q:.5})).connect(u).connect(f).connect(this.near),f.connect(d).connect(this.send),h.start(c.currentTime+o,l?Math.random()*.6:0),{s:h,g:u.gain}}step({floor:t,foot:e,pace:i}){if(!this.on||!this.steps[t])return;t!==this.floor&&(this.floor=t,this.place());let n=this.steps[t],r=n.length,a=this.last=((this.last||0)+1+Math.floor(Math.random()*(r-1)))%r,o=Ce(i/1.35,.5,1.9),l=gm[t]+6*Math.log2(o)+4*Math.random()-2,c={pan:e==="left"?-.1:.1,low:8e3*o,rate:.96+.08*Math.random()};this.play(n[a].heel,l,c),this.play(n[Math.floor(Math.random()*r)].toe,l-2-8*Math.random(),{...c,at:(.098+.045*Math.random())/o})}move({id:t}){let{office:e,pilot:i}=this,n=e.movers.find(E=>E.id===t);if(!this.on||!n||!this.stops.latch)return;let r=e.plan.doors.find(E=>E.id===t),{x:a,y:o,z:l,yaw:c}=i.pose,[h,u,f]=n.at,d=Math.hypot(h-a,u-o,f-l),p=this.ctx.currentTime;if(d>11||Math.abs(n.target-n.open)<.05||this.moving.size>3)return;for(let E of this.moving.values())if(E.m===n||p-E.since<.08&&Math.hypot(E.m.at[0]-h,E.m.at[2]-f)<1.6)return;let v=E=>e.plan.rooms.some(M=>M.id===E),g=r?.rooms||[n.room],m=i.room?.id,_=!g.includes(m)&&(v(m)||g.every(v)),S=Math.atan2(l-f,h-a)-c,y={m:n,thing:xm[r?.kind||n.kind],since:p,was:n.open,less:20*Math.log10(Math.max(d,1))+(_?9:0),more:{pan:-.7*Math.sin(S)*Math.min(1,d/2),low:_?700:9e3/Math.max(1,d/3),wet:1+d/4}};y.thing&&(this.moving.set(t,y),n.open<.5&&this.hit(y,"start"),y.thing.run&&(y.run=this.play(this.runs[y.thing.run[0]],-90,{...y.more,loop:!0}),y.run.g.value=0))}hit(t,e){let[i,n]=t.thing[e]||[];i&&this.play(this.stops[i][Math.floor(Math.random()*this.stops[i].length)],n-t.less,{...t.more,rate:.97+Math.random()*.06})}frame(t){for(let[e,i]of this.moving){let{m:n,run:r}=i,a=this.ctx.currentTime,o=Math.abs(n.open-i.was)/Math.max(t,.001),l=Math.abs(n.target-n.open)<.015;i.was=n.open,r&&(r.g.setTargetAtTime(l?0:Sc(i.thing.run[1]-i.less)*Ce(o/.9,0,1),a,.05),l&&r.s.stop(a+.4)),l&&(this.hit(i,n.target?"open":"shut"),this.moving.delete(e))}}};var Hu=[["day","Day","1"],["sunset","Sunset","2"],["night","Night","3"]],vm={m:"plan",o:"view3d",t:"tour",v:"sound",h:"help","?":"help",f:"full",1:"day",2:"sunset",3:"night"},_m={" ":"pause",b:"tour-back",p:"tour-prev",n:"tour-next","+":"faster","=":"faster","-":"slower",_:"slower"},ym=()=>new Promise(s=>{requestAnimationFrame(()=>requestAnimationFrame(s)),setTimeout(s,120)}),Ua=class{constructor(t,e){Object.assign(this,{office:t,pilot:e,camera:t.camera,canvas:document.getElementById("view"),open:null,touched:0,still:0,going:0}),this.mean=new Ta(this.canvas),this.sound=new Na(t,e);let i={"aria-pressed":"false"},n=(r,...a)=>Tt("div",{class:"group",role:"group","aria-label":r},a);this.mark=Tt("div",{class:"mark"},Tt("strong",{},"ACE INSURANCE"),Tt("span",{},"2nd floor office")),this.room=Tt("p",{id:"room"}),this.note=Tt("p",{id:"note"},t.plan.note),this.full=qe("full","Full screen","F","full",()=>this.screen(),i),this.full.hidden=!document.fullscreenEnabled,this.corner=Tt("div",{class:"corner"}),this.controls=Tt("div",{class:"controls"},n("Ways round the office",qe("plan","Plan","M","plan",()=>this.panel(this.open==="plan"?null:"plan"),{"aria-expanded":"false","aria-controls":"plan-panel"}),qe("view3d","3D plan view","O","view3d",()=>e.setPlanView(e.mode!=="plan"),i),qe("tour","Tour","T","tour",()=>this.touring(),i)),n("Light",...Hu.map(([r,a,o])=>qe(r,a,o,r,()=>{t.setTime(r),this.times()},i))),n("Sound and help",qe("sound","Sound","V","mute",()=>this.sounding(),i),qe("help","Help","H","help",()=>this.panel(this.open==="help"?null:"help"),{"aria-expanded":"false","aria-controls":"help-panel"}))),this.skip=Tt("button",{id:"skip",type:"button",class:"word","aria-label":"Skip the opening",onclick:()=>e.skipOpening()},"Skip"),this.back=Tt("button",{id:"tour-return",type:"button",class:"word","aria-label":"Back to the tour",hidden:!0,onclick:()=>e.returnToTour()},"Back to the tour"),this.veilEl=Tt("div",{id:"veil"}),this.tip=Tt("div",{id:"tip",role:"tooltip",hidden:!0}),this.say=Tt("p",{id:"say","aria-live":"polite"}),this.overlay=new Ca(this),this.tour=new Ra(this),this.plan=new Aa(this),this.help=new Ia(this),this.el=Tt("div",{id:"ui"},this.veilEl,this.overlay.svg,this.overlay.labels,Tt("div",{class:"frame"},this.mark,this.corner,this.help.hint,this.tour.el,this.room,this.note,Tt("div",{class:"side"},this.back,this.skip),this.controls),this.plan.el,this.help.el,this.tip,this.say);for(let r of[this.mark,this.room,this.note,this.help.hint,this.back,this.skip,this.corner,this.controls,this.tour.el])r.classList.add("label");document.body.append(this.el),this.listen(),this.fit(),this.mode(e.mode),this.times()}listen(){let{pilot:t,el:e}=this,i=()=>{this.touched=performance.now(),this.rest(!1)};t.on("mode",n=>this.mode(n)),t.on("fade",({on:n,ms:r})=>this.veil(n,r)),t.on("room",n=>{clearTimeout(this.later),this.chosen||(this.later=setTimeout(()=>this.name(n.name),this.covered?0:350))}),addEventListener("keydown",n=>this.key(n)),addEventListener("pointermove",n=>{n.pointerType==="mouse"&&!n.buttons&&Math.abs(n.movementX)+Math.abs(n.movementY)>0&&i()}),addEventListener("pointerdown",n=>{(n.pointerType!=="mouse"||e.contains(n.target))&&i(),this.hideTip()},!0),e.addEventListener("focusin",i),e.addEventListener("click",n=>{let r=n.target.closest("button");r&&n.detail&&(this.modal||document.activeElement.blur(),vs.matches&&/^(day|sunset|night|sound)$/.test(r.id)&&this.showTip(r,1400))}),this.tour.line.addEventListener("pointerup",()=>this.tour.line.blur()),this.tour.line.addEventListener("keydown",n=>{/^(Arrow|Home|End|Page)/.test(n.key)&&n.stopPropagation()}),e.addEventListener("pointerover",n=>{let r=n.target.closest("[data-tip]");n.pointerType!=="mouse"||r===this.tipFor||(this.hideTip(),r&&(this.tipFor=r,this.tipLater=setTimeout(()=>this.showTip(r),350)))}),e.addEventListener("pointerleave",()=>this.hideTip()),e.addEventListener("focusin",n=>{n.target.matches("[data-tip]:focus-visible")&&this.showTip(n.target)}),e.addEventListener("focusout",()=>this.hideTip());for(let n of[this.plan.el,this.help.el])n.addEventListener("focus",()=>{this.modal||n.blur()}),n.addEventListener("cancel",r=>{r.preventDefault(),this.panel(null)}),n.addEventListener("click",r=>{r.target===n&&this.modal&&this.panel(null)});document.addEventListener("fullscreenchange",()=>{let n=!!document.fullscreenElement;gr(this.full,n?"window":"full"),this.full.setAttribute("aria-pressed",n)}),mr.addEventListener("change",()=>{let n=this.open;n&&(this.panel(null),this.panel(n))}),dc.addEventListener("change",()=>this.fit())}fit(){(dc.matches?this.corner:this.controls.lastElementChild).append(this.full)}key(t){if(t.ctrlKey||t.metaKey||t.altKey||t.defaultPrevented||t.target.matches?.("input:not([type=range]), textarea, select"))return;if(t.key==="Escape"){this.pilot.mode!=="opening"&&this.up();return}if(t.repeat||this.pilot.mode==="opening"||t.key===" "&&t.target.closest?.("button"))return;let e=t.key.toLowerCase(),i=/^(Digit|Numpad)([123])$/.exec(t.code),n=this.pilot.mode==="tour"&&_m[e]||vm[i?i[2]:e];!n||this.modal&&n!==this.open||(t.preventDefault(),this.touched=performance.now(),this.rest(!1),n==="pause"?this.tour.pause():n==="faster"||n==="slower"?this.tour.faster(n==="faster"?1:-1):document.getElementById(n).click())}up(){let t=!this.tip.hidden;if(this.hideTip(),this.open)this.panel(null);else{if(t)return;this.pilot.mode==="plan"?this.pilot.setPlanView(!1):this.pilot.mode==="tour"&&this.pilot.leaveTour()}}mode(t){this.el.dataset.mode=t;let e=(n,r)=>this.controls.querySelector("#"+n).setAttribute("aria-pressed",r);e("view3d",t==="plan"),e("tour",t==="tour"),this.skip.hidden=t!=="opening",this.controls.inert=this.corner.inert=t==="opening",this.tour.el.hidden=t!=="tour",t==="plan"?(this.panel(null),this.name("3D plan view"),this.help.stay(vs.matches?`Drag to turn, pinch to zoom,
tap a room to go there.`:`Drag to turn, scroll to zoom,
click a room to go there.`)):t!=="opening"&&(this.name(this.chosen?.name||this.pilot.room?.name||""),this.help.stay(null)),(!this.was||this.was==="opening")&&t==="walk"&&this.help.first();let i=this.pilot.tour;this.was==="tour"&&(this.left=i.frame>1&&i.frame<i.frames-1),this.back.hidden=!(this.left&&t==="walk"),this.was=t,this.touched=performance.now()}touring(){let{pilot:t}=this,e=t.tour;this.panel(null),t.mode==="tour"?t.leaveTour():this.left&&e.frame<e.frames-1?t.returnToTour():t.playTour({direction:1,from:1})}times(){for(let[t]of Hu)this.controls.querySelector("#"+t).setAttribute("aria-pressed",this.office.time===t)}sounding(){let t=this.sound.toggle(),e=this.controls.querySelector("#sound");e.setAttribute("aria-pressed",t),e.dataset.tip=t?"Sound is on":"Sound is off",gr(e,t?"sound":"mute")}screen(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen({navigationUI:"hide"}).catch(()=>{})}panel(t){if(this.open===t)return;let{pilot:e}=this,i={plan:this.plan,help:this.help},n=this.open&&i[this.open].el;if(n){let r=n.contains(document.activeElement);n.close(),!t&&r&&(document.activeElement.blur(),this.from?.focus())}if(this.modal=!!t&&mr.matches,e.enabled=!this.modal,this.open=t,this.el.classList.toggle("panel",!!t),this.el.dataset.open=t||"",t){let r=i[t].el,a=document.activeElement;n||(this.from=a.matches("button:focus-visible")?a:null),this.modal?r.showModal():(r.show(),this.from||document.activeElement.blur()),t==="plan"&&this.plan.shown()}for(let r of["plan","help"])this.controls.querySelector("#"+r).setAttribute("aria-expanded",t===r)}veil(t,e){this.covered=t;let i=this.veilEl.style;t&&(i.backgroundColor=`rgb(${this.mean.rgb.join()})`),i.transitionDuration=(bn.matches?Math.min(e,120):e)+"ms",i.opacity=t?1:0}async jump(t){if(this.wish=t,this.jumping)return;this.jumping=!0;let e=bn.matches?90:250;for(this.veil(!0,e),await Ze(e+50);this.wish;){let i=this.wish;this.wish=null,i(),await ym()}this.veil(!1,450),this.jumping=!1}go(t){let{pilot:e,plan:i}=this;return this.jump(()=>{e.goTo(t);let{name:n}=i.places.find(o=>o.ids.includes(t)),{x:r,z:a}=e.pose;this.chosen={name:n,x:r,z:a},clearTimeout(this.later),this.name(n),i.mark()})}async name(t){t!==this.text&&(this.text=t,clearTimeout(this.saying),this.saying=setTimeout(()=>{this.say.textContent=t},700),this.room.classList.add("off"),await Ze(bn.matches?0:220),this.text===t&&(this.room.textContent=t,this.room.offsetWidth,this.room.classList.remove("off")))}showTip(t,e){if(clearTimeout(this.tipLater),clearTimeout(this.tipEnd),this.tipFor=t,!t.dataset.tip||!t.isConnected)return;this.tip.replaceChildren(t.dataset.tip,...t.dataset.key&&!e?[Tt("kbd",{},t.dataset.key)]:[]),this.tip.hidden=!1;let i=t.getBoundingClientRect(),n=this.tip.offsetWidth,r=i.top<60;this.tip.style.transform=`translate(${Math.round(Ce(i.left+i.width/2-n/2,8,innerWidth-n-8))}px,${Math.round(r?i.bottom+6:i.top-this.tip.offsetHeight-6)}px)`,e&&(this.tipEnd=setTimeout(()=>this.hideTip(),e))}hideTip(){clearTimeout(this.tipLater),clearTimeout(this.tipEnd),this.tip.hidden=!0,this.tipFor=null}rest(t){t!==this.resting&&(this.resting=t,this.el.classList.toggle("rest",t),this.canvas.style.cursor=t&&!vs.matches?"none":"")}frame(t,e){let{pilot:i}=this,n=i.pose,r=this.last||n,a=Math.hypot(n.x-r.x,n.z-r.z)+Math.abs(n.yaw-r.yaw)*.4>.2*e;this.last={x:n.x,z:n.z,yaw:n.yaw},this.chosen&&(i.mode!=="walk"||Math.hypot(n.x-this.chosen.x,n.z-this.chosen.z)>1)&&(this.chosen=null,i.mode!=="plan"&&this.name(i.room.name),this.plan.mark()),a?(this.still=t,this.going||=t):t-this.still>700&&(this.going=0);let{y:o}=this.camera.position,l=i.mode==="plan"||o>this.office.plan.eye+.01,c=t-this.touched,h=i.mode==="walk"&&this.going&&t-this.going>900&&c>1600,u=i.mode==="tour"&&i.tour.playing&&c>3200,f=l&&i.mode!=="opening"&&!this.overlay.on&&c>600;this.rest(!!(h||u||f)&&!this.open&&!this.el.querySelector(":focus-visible")),this.overlay.frame(e),this.open==="plan"&&this.plan.frame(),i.mode==="tour"&&this.tour.frame(),this.mean.look(t),this.sound.frame(e)}};var cc=new URLSearchParams(location.search),vu=document.getElementById("view"),ya=new Ea,nM=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}};async function sM(){if(!nM())return ya.fail("webgl");let[{Office:s},{Pilot:t}]=await Promise.all([cc.get("engine")==="mock"?Promise.resolve().then(()=>(Jf(),Zf)):Promise.resolve().then(()=>(Tp(),Ep)),cc.get("pilot")==="mock"?Promise.resolve().then(()=>(Cp(),Rp)):Promise.resolve().then(()=>(qp(),Xp))]),e=new s(vu,{data:"data/",quality:cc.get("quality")||"auto"});await e.load(l=>ya.progress(l,e.plan));let i=new t(e,vu);bn.matches||cc.get("opening")==="off"||i.startOpening();let r=new Ua(e,i);window.app={office:e,pilot:i,ui:r};let a=performance.now(),o=l=>{requestAnimationFrame(o);let c=Math.min(Math.max(l-a,0)/1e3,.1);a=l,i.update(c),e.render(c),r.frame(l,c)};requestAnimationFrame(o),addEventListener("resize",()=>e.resize()),vu.addEventListener("webglcontextlost",l=>{l.preventDefault(),ya.fail("lost")}),ya.leave((l,c,h)=>r.overlay.project(l,c,h))}sM().catch(s=>{console.error(s),ya.fail("load")});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
