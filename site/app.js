var Mm=Object.defineProperty;var Ae=(s,t,e)=>()=>{if(e)throw e[0];try{return s&&(t=s(s=0)),t}catch(i){throw e=[i],i}};var Aa=(s,t)=>{for(var e in t)Mm(s,e,{get:t[e],enumerable:!0})};function Wm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function qm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Xs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cf(){let s=Xs("canvas");return s.style.display="block",s}function Ur(...s){let t="THREE."+s.shift();qs?qs("log",t,...s):console.log(t,...s)}function hf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ht(...s){s=hf(s);let t="THREE."+s.shift();if(qs)qs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function kt(...s){s=hf(s);let t="THREE."+s.shift();if(qs)qs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Yi(...s){let t=s.join(" ");t in Zu||(Zu[t]=!0,Ht(...s))}function uf(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Yn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[s&255]+ai[s>>8&255]+ai[s>>16&255]+ai[s>>24&255]+"-"+ai[t&255]+ai[t>>8&255]+"-"+ai[t>>16&15|64]+ai[t>>24&255]+"-"+ai[e&63|128]+ai[e>>8&255]+"-"+ai[e>>16&255]+ai[e>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function jt(s,t,e){return Math.max(t,Math.min(e,s))}function Ym(s,t){return(s%t+t)%t}function Dc(s,t,e){return(1-e)*s+e*t}function Bl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function zl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ff(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function pf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}function $m(){let s={enabled:!0,workingColorSpace:as,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(n.r=xn(n.r),n.g=xn(n.g),n.b=xn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(n.r=Hs(n.r),n.g=Hs(n.g),n.b=Hs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ti?Nr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[as]:{primaries:t,whitePoint:i,transfer:Nr,toXYZ:Ku,fromXYZ:ju,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:Ku,fromXYZ:ju,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),s}function xn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Fc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ro.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}function Hc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function Zc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){ns.fromArray(s,r);let o=n.x*Math.abs(ns.x)+n.y*Math.abs(ns.y)+n.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),h=i.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function od(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Yn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}function ug(s,t,e,i,n,r,a,o){let l;if(t.side===pi?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===tn,o),l===null)return null;so.copy(o),so.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(so);return c<e.near||c>e.far?null:{distance:c,point:so.clone(),object:s}}function ro(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,Ka),s.getVertexAttribute("position",l,ja),s.getVertexAttribute("position",c,Qa);let h=ug(s,t,e,i,Ka,ja,Qa,fd);if(h){let u=new F;Or.getBarycoord(fd,Ka,ja,Qa,u),n&&(s.getVertexAttribute("uv",o,to),s.getVertexAttribute("uv",l,eo),s.getVertexAttribute("uv",c,io),h.uv=new it().addScaledVector(to,u.x).addScaledVector(eo,u.y).addScaledVector(io,u.z)),r&&(s.getVertexAttribute("uv1",o,to),s.getVertexAttribute("uv1",l,eo),s.getVertexAttribute("uv1",c,io),h.uv1=new it().addScaledVector(to,u.x).addScaledVector(eo,u.y).addScaledVector(io,u.z)),a&&(s.getVertexAttribute("normal",o,hd),s.getVertexAttribute("normal",l,ud),s.getVertexAttribute("normal",c,dd),h.normal=new F().addScaledVector(hd,u.x).addScaledVector(ud,u.y).addScaledVector(dd,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Or.getNormal(Ka,ja,Qa,d.normal),h.face=d,h.barycoord=u}return h}function Bh(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,n(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}function _d(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function pg(s,t){let e=1-s;return e*e*t}function mg(s,t){return 2*(1-s)*s*t}function gg(s,t){return s*s*t}function Ir(s,t,e,i){return pg(s,t)+mg(s,e)+gg(s,i)}function xg(s,t){let e=1-s;return e*e*e*t}function vg(s,t){let e=1-s;return 3*e*e*s*t}function _g(s,t){return 3*(1-s)*s*s*t}function yg(s,t){return s*s*s*t}function Lr(s,t,e,i,n){return xg(s,t)+vg(s,e)+_g(s,i)+yg(s,n)}function Mg(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=gf(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Tg(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<n;d+=e){let p=s[d],g=s[d+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return $r(r,a,e,o,l,c,0),a}function gf(s,t,e,i,n){let r;if(n===Og(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=yd(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=yd(a/i|0,s[a],s[a+1],r);return r&&Qs(r,r.next)&&(Jr(r),r=r.next),r}function cs(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Qs(e,e.next)||Re(e.prev,e,e.next)===0)){if(Jr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function $r(s,t,e,i,n,r,a){if(!s)return;!a&&r&&Ig(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?bg(s,i,n,r):Sg(s)){t.push(l.i,s.i,c.i),Jr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=wg(cs(s),t),$r(s,t,e,i,n,r,2)):a===2&&Eg(s,t,e,i,n,r):$r(cs(s),t,e,i,n,r,1);break}}}function Sg(s){let t=s.prev,e=s,i=s.next;if(Re(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),u=Math.min(o,l,c),d=Math.max(n,r,a),p=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Pr(n,o,r,l,a,c,g.x,g.y)&&Re(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bg(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Re(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,d=a.y,p=Math.min(o,l,c),g=Math.min(h,u,d),x=Math.max(o,l,c),m=Math.max(h,u,d),f=hh(p,g,t,e,i),v=hh(x,m,t,e,i),S=s.prevZ,M=s.nextZ;for(;S&&S.z>=f&&M&&M.z<=v;){if(S.x>=p&&S.x<=x&&S.y>=g&&S.y<=m&&S!==n&&S!==a&&Pr(o,h,l,u,c,d,S.x,S.y)&&Re(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==n&&M!==a&&Pr(o,h,l,u,c,d,M.x,M.y)&&Re(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=f;){if(S.x>=p&&S.x<=x&&S.y>=g&&S.y<=m&&S!==n&&S!==a&&Pr(o,h,l,u,c,d,S.x,S.y)&&Re(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==n&&M!==a&&Pr(o,h,l,u,c,d,M.x,M.y)&&Re(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function wg(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Qs(i,n)&&vf(i,e,e.next,n)&&Zr(i,n)&&Zr(n,i)&&(t.push(i.i,e.i,n.i),Jr(e),Jr(e.next),e=s=n),e=e.next}while(e!==s);return cs(e)}function Eg(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ng(a,o)){let l=_f(a,o);a=cs(a,a.next),l=cs(l,l.next),$r(a,t,e,i,n,r,0),$r(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function Tg(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=gf(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Dg(c))}n.sort(Ag);for(let r=0;r<n.length;r++)e=Rg(n[r],e);return e}function Ag(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Rg(s,t){let e=Cg(s,t);if(!e)return t;let i=_f(e,s);return cs(i,i.next),cs(e,e.next)}function Cg(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Qs(s,e))return e;do{if(Qs(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&xf(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Zr(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Pg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Pg(s,t){return Re(s.prev,s,t.prev)<0&&Re(t.next,s,s.next)<0}function Ig(s,t,e,i){let n=s;do n.z===0&&(n.z=hh(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Lg(n)}function Lg(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function hh(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Dg(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function xf(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function Pr(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&xf(s,t,e,i,n,r,a,o)}function Ng(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Ug(s,t)&&(Zr(s,t)&&Zr(t,s)&&Fg(s,t)&&(Re(s.prev,s,t.prev)||Re(s,t.prev,t))||Qs(s,t)&&Re(s.prev,s,s.next)>0&&Re(t.prev,t,t.next)>0)}function Re(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Qs(s,t){return s.x===t.x&&s.y===t.y}function vf(s,t,e,i){let n=co(Re(s,t,e)),r=co(Re(s,t,i)),a=co(Re(e,i,s)),o=co(Re(e,i,t));return!!(n!==r&&a!==o||n===0&&lo(s,e,t)||r===0&&lo(s,i,t)||a===0&&lo(e,s,i)||o===0&&lo(e,t,i))}function lo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function co(s){return s>0?1:s<0?-1:0}function Ug(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&vf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Zr(s,t){return Re(s.prev,s,s.next)<0?Re(s,t,s.next)>=0&&Re(s,s.prev,t)>=0:Re(s,t,s.prev)<0||Re(s,s.next,t)<0}function Fg(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function _f(s,t){let e=uh(s.i,s.x,s.y),i=uh(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function yd(s,t,e,i){let n=uh(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Jr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function uh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Og(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}function Md(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Sd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}function zg(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function kg(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){let n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}function ys(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(bd(n))n.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(bd(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ci(s){let t={};for(let e=0;e<s.length;e++){let i=ys(s[e]);for(let n in i)t[n]=i[n]}return t}function bd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Hg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function zh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}function Os(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ho(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Mf(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Wg(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Xg(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Mf(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Wg(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function wd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Ed(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}function Td(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function Ld(s,t){return s.distance-t.distance}function mh(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)mh(r[a],t,e,!0)}}function t0(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}function e0(s){Math.abs(s)>65504&&Ht("DataUtils.toHalfFloat(): Value out of range."),s=jt(s,-65504,65504),gn.floatView[0]=s;let t=gn.uint32View[0],e=t>>23&511;return gn.baseTable[e]+((t&8388607)>>gn.shiftTable[e])}function i0(s){let t=s>>10;return gn.uint32View[0]=gn.mantissaTable[gn.offsetTable[t]+(s&1023)]+gn.exponentTable[t],gn.floatView[0]}function Vh(s,t,e,i){let n=n0(i);switch(e){case Nh:return s*t;case Xn:return s*t/n.components*n.byteLength;case nl:return s*t/n.components*n.byteLength;case qn:return s*t*2/n.components*n.byteLength;case sl:return s*t*2/n.components*n.byteLength;case _s:return s*t*3/n.components*n.byteLength;case ni:return s*t*4/n.components*n.byteLength;case rl:return s*t*4/n.components*n.byteLength;case oa:case la:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ca:case ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ol:case cl:return Math.max(s,16)*Math.max(t,8)/4;case al:case ll:return Math.max(s,8)*Math.max(t,8)/2;case hl:case ul:case fl:case pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case dl:case ua:case ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case El:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Pl:case Il:case Ll:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Dl:case Nl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case da:case Ul:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function n0(s){switch(s){case li:case Ih:return{byteLength:1,components:1};case sr:case Lh:case ge:return{byteLength:2,components:1};case el:case il:return{byteLength:2,components:4};case ei:case Wn:case ii:return{byteLength:4,components:1};case vs:case Dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Dd,xh,Nd,sa,Ud,ir,tn,pi,ze,fs,nr,vh,_h,yh,Ko,ps,Fd,Od,Bd,zd,jo,ms,kd,Hd,Mh,gs,Vd,Gd,Wd,Xd,qd,Yd,$d,Zd,Jd,vo,_o,yo,Vs,Mo,So,bo,wo,Qo,Kd,jd,en,Sh,bh,wh,Eh,Th,Ah,Rh,Ch,yn,Gn,ra,aa,Gs,gi,Eo,ue,tl,Ph,ne,Qd,zi,li,Ih,Lh,sr,Wn,ei,ii,ge,el,il,xs,vs,Dh,Nh,_s,ni,Zi,nn,Xn,nl,qn,sl,rl,oa,la,ca,ha,al,ol,ll,cl,hl,ul,dl,fl,pl,ua,ml,gl,xl,vl,_l,yl,Ml,Sl,bl,wl,El,Tl,Al,Rl,Cl,Pl,Il,Ll,Dl,Nl,da,Ul,Dr,To,mo,rh,ah,oh,lh,tf,Fl,ef,Ti,Je,as,Nr,fe,go,nf,sf,rf,af,fa,of,lf,Uh,Fh,Oh,Ol,sn,Ci,Ws,Xm,Zu,qs,df,Ji,ai,Lc,Ao,it,Ki,F,Nc,Ju,Xt,Uc,Ku,ju,oe,Ts,Ro,Zm,Ys,Jm,Oc,je,Yt,Co,pe,Dn,Fr,$s,Bt,As,Ui,Km,jm,Cn,ka,Mi,Qu,td,vn,Zs,Qm,ed,Rs,un,Ha,wr,tg,eg,id,nd,sd,rd,ig,Cs,Bc,zc,kc,xi,bi,ng,Js,mf,Fi,es,Qt,oi,Qe,Oi,dn,Vc,fn,Ps,Is,ad,Gc,Wc,Xc,qc,Yc,$c,Or,He,pn,Bi,Va,Ls,Ds,Ns,Pn,In,is,Er,Ga,Wa,ns,sg,Oe,Xa,rg,Se,Br,zr,Be,ag,Tr,Jc,ji,og,Ri,Kc,Us,Si,Ar,Xi,qa,Ya,ti,Ks,ui,Nn,jc,lg,cg,Ke,hg,Un,mn,Qc,$a,Za,os,Fn,ld,ss,Ja,cd,Ka,ja,Qa,hd,ud,dd,to,eo,io,th,no,fd,so,se,Pi,On,Fs,pd,ao,md,dg,Rr,Cr,kr,rs,fg,oo,Qi,gd,Po,Hr,di,Vr,Gr,Bn,wi,js,Io,xd,vd,eh,ih,nh,Lo,Wr,Do,Xr,No,qr,Uo,Yr,ch,Fo,ls,Ii,dh,$i,hs,Bg,Ve,us,yf,Vg,Gg,be,_n,tr,Oo,Bo,zn,zo,ko,Ho,Vo,Ei,kn,Go,Wo,Xo,Kr,Hn,qo,xo,Yo,Sf,er,Bs,$o,jr,Qr,ta,sh,Ad,Rd,Zo,uo,fo,qi,fi,Ln,Cd,Pd,Le,ds,fh,ea,zs,ks,Vn,Jo,kh,qg,Hh,Yg,$g,Zg,Jg,Kg,jg,Qg,po,ph,Ee,r1,Id,ia,gh,gn,na,Gh=Ae(()=>{Dd=0,xh=1,Nd=2,sa=1,Ud=2,ir=3,tn=0,pi=1,ze=2,fs=0,nr=1,vh=2,_h=3,yh=4,Ko=5,ps=100,Fd=101,Od=102,Bd=103,zd=104,jo=200,ms=201,kd=202,Hd=203,Mh=204,gs=205,Vd=206,Gd=207,Wd=208,Xd=209,qd=210,Yd=211,$d=212,Zd=213,Jd=214,vo=0,_o=1,yo=2,Vs=3,Mo=4,So=5,bo=6,wo=7,Qo=0,Kd=1,jd=2,en=0,Sh=1,bh=2,wh=3,Eh=4,Th=5,Ah=6,Rh=7,Ch=300,yn=301,Gn=302,ra=303,aa=304,Gs=1e3,gi=1001,Eo=1002,ue=1003,tl=1004,Ph=1005,ne=1006,Qd=1007,zi=1008,li=1009,Ih=1010,Lh=1011,sr=1012,Wn=1013,ei=1014,ii=1015,ge=1016,el=1017,il=1018,xs=1020,vs=35902,Dh=35899,Nh=1021,_s=1022,ni=1023,Zi=1026,nn=1027,Xn=1028,nl=1029,qn=1030,sl=1031,rl=1033,oa=33776,la=33777,ca=33778,ha=33779,al=35840,ol=35841,ll=35842,cl=35843,hl=36196,ul=37492,dl=37496,fl=37488,pl=37489,ua=37490,ml=37491,gl=37808,xl=37809,vl=37810,_l=37811,yl=37812,Ml=37813,Sl=37814,bl=37815,wl=37816,El=37817,Tl=37818,Al=37819,Rl=37820,Cl=37821,Pl=36492,Il=36494,Ll=36495,Dl=36283,Nl=36284,da=36285,Ul=36286,Dr=2300,To=2301,mo=2302,rh=2303,ah=2400,oh=2401,lh=2402,tf=3200,Fl=0,ef=1,Ti="",Je="srgb",as="srgb-linear",Nr="linear",fe="srgb",go=7680,nf=519,sf=512,rf=513,af=514,fa=515,of=516,lf=517,Uh=518,Fh=519,Oh=35044,Ol=35048,sn="300 es",Ci=2e3,Ws=2001;Xm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xm.Float16Array=Float16Array);Zu={},qs=null;df={[vo]:vo,[yo]:bo,[Mo]:Mo,[Vs]:So,[_o]:_o,[bo]:yo,[wo]:wo,[So]:Vs},Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lc=Math.PI/180,Ao=180/Math.PI;it=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ki=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==p||h!==g){let m=l*d+c*p+h*g+u*x;m<0&&(d=-d,p=-p,g=-g,x=-x,m=-m);let f=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);f=Math.sin(f*v)/S,o=Math.sin(o*v)/S,l=l*f+d*o,c=c*f+p*o,h=h*f+g*o,u=u*f+x*o}else{l=l*f+d*o,c=c*f+p*o,h=h*f+g*o,u=u*f+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),p=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ju.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Nc.copy(this).projectOnVector(t),this.sub(Nc)}reflect(t){return this.sub(Nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nc=new F,Ju=new Ki,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],x=n[0],m=n[3],f=n[6],v=n[1],S=n[4],M=n[7],b=n[2],y=n[5],_=n[8];return r[0]=a*x+o*v+l*b,r[3]=a*m+o*S+l*y,r[6]=a*f+o*M+l*_,r[1]=c*x+h*v+u*b,r[4]=c*m+h*S+u*y,r[7]=c*f+h*M+u*_,r[2]=d*x+p*v+g*b,r[5]=d*m+p*S+g*y,r[8]=d*f+p*M+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=e*u+i*d+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uc.makeScale(t,e)),this}rotate(t){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uc.makeRotation(-t)),this}translate(t,e){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new Xt,Ku=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe=$m();Ro=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ts===void 0&&(Ts=Xs("canvas")),Ts.width=t.width,Ts.height=t.height;let n=Ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ts}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=xn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xn(e[i]/255)*255):e[i]=xn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zm=0,Ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Yn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Fc(n[a].image)):r.push(Fc(n[a]))}else r=Fc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};Jm=0,Oc=new F,je=class s extends Ji{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=gi,n=gi,r=ne,a=zi,o=ni,l=li,c=s.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Yn(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Ch;je.DEFAULT_ANISOTROPY=1;Yt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(p+1)/2,b=(f+1)/2,y=(h+d)/4,_=(u+x)/4,w=(g+m)/4;return S>M&&S>b?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=y/i,r=_/i):M>b?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=y/n,r=w/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=_/r,n=w/r),this.set(i,n,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends Ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ne,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Yt(0,0,t,e),this.scissorTest=!1,this.viewport=new Yt(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new je({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ne,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pe=class extends Co{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Dn=class extends je{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ue,this.minFilter=ue,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Fr=class extends pe{constructor(t=1,e=1,i=1,n={}){super(t,e,n),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new Dn(null,t,e,i),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}},$s=class extends je{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ue,this.minFilter=ue,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Bt=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,u,d,p,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,p,g,x,m)}set(t,e,i,n,r,a,o,l,c,h,u,d,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=n,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),a=1/As.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Km,t,jm)}lookAt(t,e,i){let n=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),Cn.crossVectors(i,Mi),Cn.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),Cn.crossVectors(i,Mi)),Cn.normalize(),ka.crossVectors(Mi,Cn),n[0]=Cn.x,n[4]=ka.x,n[8]=Mi.x,n[1]=Cn.y,n[5]=ka.y,n[9]=Mi.y,n[2]=Cn.z,n[6]=ka.z,n[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],v=i[3],S=i[7],M=i[11],b=i[15],y=n[0],_=n[4],w=n[8],C=n[12],R=n[1],L=n[5],k=n[9],U=n[13],B=n[2],z=n[6],$=n[10],O=n[14],q=n[3],G=n[7],I=n[11],Z=n[15];return r[0]=a*y+o*R+l*B+c*q,r[4]=a*_+o*L+l*z+c*G,r[8]=a*w+o*k+l*$+c*I,r[12]=a*C+o*U+l*O+c*Z,r[1]=h*y+u*R+d*B+p*q,r[5]=h*_+u*L+d*z+p*G,r[9]=h*w+u*k+d*$+p*I,r[13]=h*C+u*U+d*O+p*Z,r[2]=g*y+x*R+m*B+f*q,r[6]=g*_+x*L+m*z+f*G,r[10]=g*w+x*k+m*$+f*I,r[14]=g*C+x*U+m*O+f*Z,r[3]=v*y+S*R+M*B+b*q,r[7]=v*_+S*L+M*z+b*G,r[11]=v*w+S*k+M*$+b*I,r[15]=v*C+S*U+M*O+b*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15],v=l*p-c*d,S=o*p-c*u,M=o*d-l*u,b=a*p-c*h,y=a*d-l*h,_=a*u-o*h;return e*(x*v-m*S+f*M)-i*(g*v-m*b+f*y)+n*(g*S-x*b+f*_)-r*(g*M-x*y+m*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],v=e*o-i*a,S=e*l-n*a,M=e*c-r*a,b=i*l-n*o,y=i*c-r*o,_=n*c-r*l,w=h*x-u*g,C=h*m-d*g,R=h*f-p*g,L=u*m-d*x,k=u*f-p*x,U=d*f-p*m,B=v*U-S*k+M*L+b*R-y*C+_*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/B;return t[0]=(o*U-l*k+c*L)*z,t[1]=(n*k-i*U-r*L)*z,t[2]=(x*_-m*y+f*b)*z,t[3]=(d*y-u*_-p*b)*z,t[4]=(l*R-a*U-c*C)*z,t[5]=(e*U-n*R+r*C)*z,t[6]=(m*M-g*_-f*S)*z,t[7]=(h*_-d*M+p*S)*z,t[8]=(a*k-o*R+c*w)*z,t[9]=(i*R-e*k-r*w)*z,t[10]=(g*y-x*M+f*v)*z,t[11]=(u*M-h*y-p*v)*z,t[12]=(o*C-a*L-l*w)*z,t[13]=(e*L-i*C+n*w)*z,t[14]=(x*S-g*b-m*v)*z,t[15]=(h*b-u*S+d*v)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,x=a*h,m=a*u,f=o*u,v=l*c,S=l*h,M=l*u,b=i.x,y=i.y,_=i.z;return n[0]=(1-(x+f))*b,n[1]=(p+M)*b,n[2]=(g-S)*b,n[3]=0,n[4]=(p-M)*y,n[5]=(1-(d+f))*y,n[6]=(m+v)*y,n[7]=0,n[8]=(g+S)*_,n[9]=(m-v)*_,n[10]=(1-(d+x))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=As.set(n[0],n[1],n[2]).length(),o=As.set(n[4],n[5],n[6]).length(),l=As.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Ui.copy(this);let c=1/a,h=1/o,u=1/l;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=u,Ui.elements[9]*=u,Ui.elements[10]*=u,e.setFromRotationMatrix(Ui),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Ci,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Ci)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ws)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ci,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Ci)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ws)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},As=new F,Ui=new Bt,Km=new F(0,0,0),jm=new F(1,1,1),Cn=new F,ka=new F,Mi=new F,Qu=new Bt,td=new Ki,vn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return td.setFromEuler(this),this.setFromQuaternion(td,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";Zs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qm=0,ed=new F,Rs=new Ki,un=new Bt,Ha=new F,wr=new F,tg=new F,eg=new Ki,id=new F(1,0,0),nd=new F(0,1,0),sd=new F(0,0,1),rd={type:"added"},ig={type:"removed"},Cs={type:"childadded",child:null},Bc={type:"childremoved",child:null},zc=!0,kc=!0,xi=class s extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new F,e=new vn,i=new Ki,n=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Xt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=zc,this.matrixWorldAutoUpdate=kc,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(id,t)}rotateY(t){return this.rotateOnAxis(nd,t)}rotateZ(t){return this.rotateOnAxis(sd,t)}translateOnAxis(t,e){return ed.copy(t).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(id,t)}translateY(t){return this.translateOnAxis(nd,t)}translateZ(t){return this.translateOnAxis(sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ha.copy(t):Ha.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(wr,Ha,this.up):un.lookAt(Ha,wr,this.up),this.quaternion.setFromRotationMatrix(un),n&&(un.extractRotation(n.matrixWorld),Rs.setFromRotationMatrix(un),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rd),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ig),Bc.child=t,this.dispatchEvent(Bc),Bc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),un.multiply(t.parent.matrixWorld)),t.applyMatrix4(un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rd),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,tg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,eg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc=t}};xi.DEFAULT_UP=new F(0,1,0);bi=class extends xi{constructor(){super(),this.isGroup=!0,this.type="Group"}},ng={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ng)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new bi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},es={h:0,s:0,l:0};Qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=oe.workingColorSpace){if(t=Ym(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Hc(a,r,t+1/3),this.g=Hc(a,r,t),this.b=Hc(a,r,t-1/3)}return oe.colorSpaceToWorking(this,n),this}setStyle(t,e=Je){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let i=mf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xn(t.r),this.g=xn(t.g),this.b=xn(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return oe.workingToColorSpace(oi.copy(this),t),Math.round(jt(oi.r*255,0,255))*65536+Math.round(jt(oi.g*255,0,255))*256+Math.round(jt(oi.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(oi.copy(this),e);let i=oi.r,n=oi.g,r=oi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=Je){oe.workingToColorSpace(oi.copy(this),t);let e=oi.r,i=oi.g,n=oi.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(es),Fi.s===0&&(Fi.h=es.h),es.s===0&&(es.h=Fi.h);let i=Dc(Fi.h,es.h,e),n=Dc(Fi.s,es.s,e),r=Dc(Fi.l,es.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new Qt;Qt.NAMES=mf;Qe=class extends xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oi=new F,dn=new F,Vc=new F,fn=new F,Ps=new F,Is=new F,ad=new F,Gc=new F,Wc=new F,Xc=new F,qc=new Yt,Yc=new Yt,$c=new Yt,Or=class s{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Oi.subVectors(t,e),n.cross(Oi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Oi.subVectors(n,e),dn.subVectors(i,e),Vc.subVectors(t,e);let a=Oi.dot(Oi),o=Oi.dot(dn),l=Oi.dot(Vc),c=dn.dot(dn),h=dn.dot(Vc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fn.x),l.addScaledVector(a,fn.y),l.addScaledVector(o,fn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return qc.setScalar(0),Yc.setScalar(0),$c.setScalar(0),qc.fromBufferAttribute(t,e),Yc.fromBufferAttribute(t,i),$c.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(qc,r.x),a.addScaledVector(Yc,r.y),a.addScaledVector($c,r.z),a}static isFrontFacing(t,e,i,n){return Oi.subVectors(i,e),dn.subVectors(t,e),Oi.cross(dn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),Oi.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Ps.subVectors(n,i),Is.subVectors(r,i),Gc.subVectors(t,i);let l=Ps.dot(Gc),c=Is.dot(Gc);if(l<=0&&c<=0)return e.copy(i);Wc.subVectors(t,n);let h=Ps.dot(Wc),u=Is.dot(Wc);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Ps,a);Xc.subVectors(t,r);let p=Ps.dot(Xc),g=Is.dot(Xc);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Is,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return ad.subVectors(r,n),o=(u-h)/(u-h+(p-g)),e.copy(n).addScaledVector(ad,o);let f=1/(m+x+d);return a=x*f,o=d*f,e.copy(i).addScaledVector(Ps,a).addScaledVector(Is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},He=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bi):Bi.fromBufferAttribute(r,a),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Va.copy(i.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Er),Ga.subVectors(this.max,Er),Ls.subVectors(t.a,Er),Ds.subVectors(t.b,Er),Ns.subVectors(t.c,Er),!Zc(sg,Ls,Ds,Ns,Ga)))return!1;Pn.subVectors(Ds,Ls),In.subVectors(Ns,Ds),is.subVectors(Ls,Ns);let e=[0,-Pn.z,Pn.y,0,-In.z,In.y,0,-is.z,is.y,Pn.z,0,-Pn.x,In.z,0,-In.x,is.z,0,-is.x,-Pn.y,Pn.x,0,-In.y,In.x,0,-is.y,is.x,0];return Zc(e,Ls,Ds,Ns,Ga)?(Wa.crossVectors(Pn,In),e=[Wa.x,Wa.y,Wa.z],Zc(e,Ls,Ds,Ns,Ga)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pn=[new F,new F,new F,new F,new F,new F,new F,new F],Bi=new F,Va=new He,Ls=new F,Ds=new F,Ns=new F,Pn=new F,In=new F,is=new F,Er=new F,Ga=new F,Wa=new F,ns=new F,sg=[1,0,0,0,1,0,0,0,1];Oe=new F,Xa=new it,rg=0,Se=class extends Ji{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Oh,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=t!==void 0?zl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ff(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pf(t,this.array)}},Br=class extends Se{constructor(t,e,i){super(new Uint16Array(t),e,i)}},zr=class extends Se{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Be=class extends Se{constructor(t,e,i){super(new Float32Array(t),e,i)}},ag=new He,Tr=new F,Jc=new F,ji=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ag.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Tr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(Jc)),this.expandByPoint(Tr.copy(t.center).sub(Jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},og=0,Ri=new Bt,Kc=new xi,Us=new F,Si=new He,Ar=new He,Xi=new F,qa=new F,Ya=new F,ti=class s extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wm(t)?zr:Br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,e,i){return Ri.makeTranslation(t,e,i),this.applyMatrix4(Ri),this}scale(t,e,i){return Ri.makeScale(t,e,i),this.applyMatrix4(Ri),this}lookAt(t){return Kc.lookAt(t),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Be(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new He);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,Si.min),Ya.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Ya)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(qa.addVectors(Si.min,Ar.min),Ya.addVectors(Si.max,Ar.max),Si.expandByPoint(qa),Si.expandByPoint(Ya)):(Si.expandByPoint(Ar.min),Si.expandByPoint(Ar.max))}Si.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Xi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Xi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xi.fromBufferAttribute(o,c),l&&(Us.fromBufferAttribute(t,c),Xi.add(Us)),n=Math.max(n,i.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Se(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new F,l[C]=new F;let h=new F,u=new F,d=new F,p=new it,g=new it,x=new it,m=new F,f=new F;function v(C,R,L){c[C]=c[R]=c[L]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,L),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,L),u.sub(h),d.sub(h),g.sub(p),x.sub(p);let k=1/(g.x*x.y-x.x*g.y);isFinite(k)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(k),f.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(k),o[C].add(m),o[R].add(m),o[L].add(m),l[C].add(f),l[R].add(f),l[L].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,R=S.length;C<R;++C){let L=S[C],k=L.start,U=L.count;for(let B=k,z=Math.min(t.count,k+U);B<z;B+=3)v(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new F,b=new F,y=new F,_=new F;function w(C){y.fromBufferAttribute(n,C),_.copy(y);let R=o[C];M.copy(R),M.sub(y.multiplyScalar(y.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),b.crossVectors(_,R);let k=b.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,k)}for(let C=0,R=i.count;C<R;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xi.fromBufferAttribute(t,e),Xi.normalize(),t.setXYZ(e,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Se(d,h,u)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ks=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Oh,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=od(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=od(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};ui=new F,Nn=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?zl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.applyMatrix4(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.applyNormalMatrix(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.transformDirection(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ff(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pf(t,this.data.array)}},jc=new F,lg=new F,cg=new Xt,Ke=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=jc.subVectors(i,e).cross(lg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(jc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||cg.getNormalMatrix(t),n=this.coplanarPoint(jc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hg=0,Un=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=nr,this.side=tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=gs,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ke().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new it().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},mn=new F,Qc=new F,$a=new F,Za=new F,os=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mn.copy(this.origin).addScaledVector(this.direction,e),mn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Qc.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),Za.copy(this.origin).sub(Qc);let r=t.distanceTo(e)*.5,a=-this.direction.dot($a),o=Za.dot(this.direction),l=-Za.dot($a),c=Za.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Qc).addScaledVector($a,d),p}intersectSphere(t,e){if(t.radius<0)return null;mn.subVectors(t.center,this.origin);let i=mn.dot(this.direction),n=mn.dot(mn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,mn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,g=e.x-a.x,x=e.y-a.y,m=e.z-a.z,f=i.x-a.x,v=i.y-a.y,S=i.z-a.z,M=Math.abs(l),b=Math.abs(c),y=Math.abs(h),_,w,C,R,L,k,U,B,z,$,O,q;if(M>=b&&M>=y?(C=l,k=u,z=g,q=f,l>=0?(_=c,w=h,R=d,L=p,U=x,B=m,$=v,O=S):(_=h,w=c,R=p,L=d,U=m,B=x,$=S,O=v)):b>=y?(C=c,k=d,z=x,q=v,c>=0?(_=h,w=l,R=p,L=u,U=m,B=g,$=S,O=f):(_=l,w=h,R=u,L=p,U=g,B=m,$=f,O=S)):(C=h,k=p,z=m,q=S,h>=0?(_=l,w=c,R=u,L=d,U=g,B=x,$=f,O=v):(_=c,w=l,R=d,L=u,U=x,B=g,$=v,O=f)),C===0)return null;let G=_/C,I=w/C,Z=1/C,J=R-G*k,ct=L-I*k,X=U-G*z,at=B-I*z,Mt=$-G*q,At=O-I*q,ot=Mt*at-At*X,Ut=J*At-ct*Mt,xe=X*ct-at*J;if(n){if(ot<0||Ut<0||xe<0)return null}else if((ot<0||Ut<0||xe<0)&&(ot>0||Ut>0||xe>0))return null;let Ft=ot+Ut+xe;if(Ft===0)return null;let Kt=Z*(ot*k+Ut*z+xe*q);return(Ft>0?Kt<0:Kt>0)?null:this.at(Kt/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends Un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ld=new Bt,ss=new os,Ja=new ji,cd=new F,Ka=new F,ja=new F,Qa=new F,hd=new F,ud=new F,dd=new F,to=new it,eo=new it,io=new it,th=new Yt,no=new Yt,fd=new F,so=new F,se=class extends xi{constructor(t=new ti,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){no.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(th.fromBufferAttribute(a[c],e),o?no.addScaledVector(th,u):no.addScaledVector(th.sub(i),u))}i.add(no)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(Ja.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Ja,cd)===null||ss.origin.distanceToSquared(cd)>(t.far-t.near)**2))&&(ld.copy(r).invert(),ss.copy(t.ray).applyMatrix4(ld),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],v=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,b=S;M<b;M+=3){let y=o.getX(M),_=o.getX(M+1),w=o.getX(M+2);n=ro(this,f,t,i,c,h,u,y,_,w),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let v=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);n=ro(this,a,t,i,c,h,u,v,S,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],v=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,b=S;M<b;M+=3){let y=M,_=M+1,w=M+2;n=ro(this,f,t,i,c,h,u,y,_,w),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let v=m,S=m+1,M=m+2;n=ro(this,a,t,i,c,h,u,v,S,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};Pi=class extends je{constructor(t=null,e=1,i=1,n,r,a,o,l,c=ue,h=ue,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},On=class extends Se{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new Bt,pd=new Bt,ao=[],md=new He,dg=new Bt,Rr=new se,Cr=new ji,kr=class extends se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new On(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,dg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new He),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),md.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(md)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),Cr.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(i),t.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Fs),pd.multiplyMatrices(i,Fs),Rr.matrixWorld=pd,Rr.raycast(t,ao);for(let a=0,o=ao.length;a<o;a++){let l=ao[a];l.instanceId=r,l.object=this,e.push(l)}ao.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new On(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Pi(new Float32Array(n*this.count),n,this.count,Xn,ii));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},rs=new ji,fg=new it(.5,.5),oo=new F,Qi=class{constructor(t=new Ke,e=new Ke,i=new Ke,n=new Ke,r=new Ke,a=new Ke){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ci,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],v=r[12],S=r[13],M=r[14],b=r[15];if(n[0].setComponents(c-a,p-h,f-g,b-v).normalize(),n[1].setComponents(c+a,p+h,f+g,b+v).normalize(),n[2].setComponents(c+o,p+u,f+x,b+S).normalize(),n[3].setComponents(c-o,p-u,f-x,b-S).normalize(),i)n[4].setComponents(l,d,m,M).normalize(),n[5].setComponents(c-l,p-d,f-m,b-M).normalize();else if(n[4].setComponents(c-l,p-d,f-m,b-M).normalize(),e===Ci)n[5].setComponents(c+l,p+d,f+m,b+M).normalize();else if(e===Ws)n[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);let e=fg.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(oo.x=n.normal.x>0?t.max.x:t.min.x,oo.y=n.normal.y>0?t.max.y:t.min.y,oo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(oo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gd=new Bt,Po=class s{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];gd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Qi),i[n].setFromProjectionMatrix(gd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Qi),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}},Hr=class extends je{constructor(t=[],e=yn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},di=class extends je{constructor(t,e,i=ei,n,r,a,o=ue,l=ue,c,h=Zi,u=1){if(h!==Zi&&h!==nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vr=class extends di{constructor(t,e=ei,i=yn,n,r,a=ue,o=ue,l,c=Zi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Gr=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bn=class s extends ti{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2));function g(x,m,f,v,S,M,b,y,_,w,C){let R=M/_,L=b/w,k=M/2,U=b/2,B=y/2,z=_+1,$=w+1,O=0,q=0,G=new F;for(let I=0;I<$;I++){let Z=I*L-U;for(let J=0;J<z;J++){let ct=J*R-k;G[x]=ct*v,G[m]=Z*S,G[f]=B,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[f]=y>0?1:-1,h.push(G.x,G.y,G.z),u.push(J/_),u.push(1-I/w),O+=1}}for(let I=0;I<w;I++)for(let Z=0;Z<_;Z++){let J=d+Z+z*I,ct=d+Z+z*(I+1),X=d+(Z+1)+z*(I+1),at=d+(Z+1)+z*I;l.push(J,ct,at),l.push(ct,X,at),q+=6}o.addGroup(p,q,C),p+=q,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],d=i[n+1]-h,p=(a-h)/d;return(n+p)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new it:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,n=[],r=[],a=[],o=new F,l=new Bt;for(let p=0;p<=t;p++){let g=p/t;n[p]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(jt(n[p-1].dot(n[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(n[p],r[p])}if(e===!0){let p=Math.acos(jt(r[0].dot(r[t]),-1,1));p/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(n[g],p*g)),a[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},js=class extends wi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new it){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Io=class extends js{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};xd=new F,vd=new F,eh=new Bh,ih=new Bh,nh=new Bh,Lo=class extends wi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new F){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(vd.subVectors(n[0],n[1]).add(n[0]),c=vd);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(xd.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=xd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),eh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),ih.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),nh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ih.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),nh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(eh.calc(l),ih.calc(l),nh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new F().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Wr=class extends wi{constructor(t=new it,e=new it,i=new it,n=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new it){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Lr(t,n.x,r.x,a.x,o.x),Lr(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Do=class extends wi{constructor(t=new F,e=new F,i=new F,n=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new F){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Lr(t,n.x,r.x,a.x,o.x),Lr(t,n.y,r.y,a.y,o.y),Lr(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xr=class extends wi{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends wi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends wi{constructor(t=new it,e=new it,i=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new it){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Ir(t,n.x,r.x,a.x),Ir(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends wi{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Ir(t,n.x,r.x,a.x),Ir(t,n.y,r.y,a.y),Ir(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(_d(o,l.x,c.x,h.x,u.x),_d(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new it().fromArray(n))}return this}},ch=Object.freeze({__proto__:null,ArcCurve:Io,CatmullRomCurve3:Lo,CubicBezierCurve:Wr,CubicBezierCurve3:Do,EllipseCurve:js,LineCurve:Xr,LineCurve3:No,QuadraticBezierCurve:qr,QuadraticBezierCurve3:Uo,SplineCurve:Yr}),Fo=class extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ch[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new ch[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ls=class extends Fo{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Xr(this.currentPoint.clone(),new it(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new qr(this.currentPoint.clone(),new it(t,e),new it(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Wr(this.currentPoint.clone(),new it(t,e),new it(i,n),new it(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Yr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new js(t,e,i,n,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ii=class extends ls{constructor(t){super(t),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new ls().fromJSON(n))}return this}};dh=class{static triangulate(t,e,i=2){return Mg(t,e,i)}},$i=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Md(t),Sd(i,t);let a=t.length;e.forEach(Md);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,Sd(i,e[l]);let o=dh.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};hs=class s extends ti{constructor(t=new Ii([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Be(n,3)),this.setAttribute("uv",new Be(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Bg,S,M=!1,b,y,_,w;if(f){S=f.getSpacedPoints(h),M=!0,d=!1;let et=f.isCatmullRomCurve3?f.closed:!1;b=f.computeFrenetFrames(h,et),y=new F,_=new F,w=new F}d||(m=0,p=0,g=0,x=0);let C=o.extractPoints(c),R=C.shape,L=C.holes;!$i.isClockWise(R)&&(R=R.reverse());for(let et=0,ft=L.length;et<ft;et++){let ht=L[et];$i.isClockWise(ht)&&(L[et]=ht.reverse())}function U(et){let ht=10000000000000001e-36,Rt=et[0];for(let vt=1;vt<=et.length;vt++){let qt=vt%et.length,Nt=et[qt],te=Nt.x-Rt.x,re=Nt.y-Rt.y,he=te*te+re*re,N=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Rt.x),Math.abs(Rt.y)),Ue=ht*N*N;if(he<=Ue){et.splice(qt,1),vt--;continue}Rt=Nt}}U(R),L.forEach(U);let B=L.length,z=R;for(let et=0;et<B;et++){let ft=L[et];R=R.concat(ft)}function $(et,ft,ht){return ft||kt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ft,ht)}let O=R.length;function q(et,ft,ht){let Rt,vt,qt,Nt=et.x-ft.x,te=et.y-ft.y,re=ht.x-et.x,he=ht.y-et.y,N=Nt*Nt+te*te,Ue=Nt*he-te*re;if(Math.abs(Ue)>Number.EPSILON){let ee=Math.sqrt(N),ve=Math.sqrt(re*re+he*he),ut=ft.x-te/ee,Ce=ft.y+Nt/ee,zt=ht.x-he/ve,Wt=ht.y+re/ve,A=((zt-ut)*he-(Wt-Ce)*re)/(Nt*he-te*re);Rt=ut+Nt*A-et.x,vt=Ce+te*A-et.y;let E=Rt*Rt+vt*vt;if(E<=2)return new it(Rt,vt);qt=Math.sqrt(E/2)}else{let ee=!1;Nt>Number.EPSILON?re>Number.EPSILON&&(ee=!0):Nt<-Number.EPSILON?re<-Number.EPSILON&&(ee=!0):Math.sign(te)===Math.sign(he)&&(ee=!0),ee?(Rt=-te,vt=Nt,qt=Math.sqrt(N)):(Rt=Nt,vt=te,qt=Math.sqrt(N/2))}return new it(Rt/qt,vt/qt)}let G=[];for(let et=0,ft=z.length,ht=ft-1,Rt=et+1;et<ft;et++,ht++,Rt++)ht===ft&&(ht=0),Rt===ft&&(Rt=0),G[et]=q(z[et],z[ht],z[Rt]);let I=[],Z,J=G.concat();for(let et=0,ft=B;et<ft;et++){let ht=L[et];Z=[];for(let Rt=0,vt=ht.length,qt=vt-1,Nt=Rt+1;Rt<vt;Rt++,qt++,Nt++)qt===vt&&(qt=0),Nt===vt&&(Nt=0),Z[Rt]=q(ht[Rt],ht[qt],ht[Nt]);I.push(Z),J=J.concat(Z)}let ct;if(m===0)ct=$i.triangulateShape(z,L);else{let et=[],ft=[];for(let ht=0;ht<m;ht++){let Rt=ht/m,vt=p*Math.cos(Rt*Math.PI/2),qt=g*Math.sin(Rt*Math.PI/2)+x;for(let Nt=0,te=z.length;Nt<te;Nt++){let re=$(z[Nt],G[Nt],qt);Ut(re.x,re.y,-vt),Rt===0&&et.push(re)}for(let Nt=0,te=B;Nt<te;Nt++){let re=L[Nt];Z=I[Nt];let he=[];for(let N=0,Ue=re.length;N<Ue;N++){let ee=$(re[N],Z[N],qt);Ut(ee.x,ee.y,-vt),Rt===0&&he.push(ee)}Rt===0&&ft.push(he)}}ct=$i.triangulateShape(et,ft)}let X=ct.length,at=g+x;for(let et=0;et<O;et++){let ft=d?$(R[et],J[et],at):R[et];M?(_.copy(b.normals[0]).multiplyScalar(ft.x),y.copy(b.binormals[0]).multiplyScalar(ft.y),w.copy(S[0]).add(_).add(y),Ut(w.x,w.y,w.z)):Ut(ft.x,ft.y,0)}for(let et=1;et<=h;et++)for(let ft=0;ft<O;ft++){let ht=d?$(R[ft],J[ft],at):R[ft];M?(_.copy(b.normals[et]).multiplyScalar(ht.x),y.copy(b.binormals[et]).multiplyScalar(ht.y),w.copy(S[et]).add(_).add(y),Ut(w.x,w.y,w.z)):Ut(ht.x,ht.y,u/h*et)}for(let et=m-1;et>=0;et--){let ft=et/m,ht=p*Math.cos(ft*Math.PI/2),Rt=g*Math.sin(ft*Math.PI/2)+x;for(let vt=0,qt=z.length;vt<qt;vt++){let Nt=$(z[vt],G[vt],Rt);Ut(Nt.x,Nt.y,u+ht)}for(let vt=0,qt=L.length;vt<qt;vt++){let Nt=L[vt];Z=I[vt];for(let te=0,re=Nt.length;te<re;te++){let he=$(Nt[te],Z[te],Rt);M?Ut(he.x,he.y+S[h-1].y,S[h-1].x+ht):Ut(he.x,he.y,u+ht)}}}Mt(),At();function Mt(){let et=n.length/3;if(d){let ft=0,ht=O*ft;for(let Rt=0;Rt<X;Rt++){let vt=ct[Rt];xe(vt[2]+ht,vt[1]+ht,vt[0]+ht)}ft=h+m*2,ht=O*ft;for(let Rt=0;Rt<X;Rt++){let vt=ct[Rt];xe(vt[0]+ht,vt[1]+ht,vt[2]+ht)}}else{for(let ft=0;ft<X;ft++){let ht=ct[ft];xe(ht[2],ht[1],ht[0])}for(let ft=0;ft<X;ft++){let ht=ct[ft];xe(ht[0]+O*h,ht[1]+O*h,ht[2]+O*h)}}i.addGroup(et,n.length/3-et,0)}function At(){let et=n.length/3,ft=0;ot(z,ft),ft+=z.length;for(let ht=0,Rt=L.length;ht<Rt;ht++){let vt=L[ht];ot(vt,ft),ft+=vt.length}i.addGroup(et,n.length/3-et,1)}function ot(et,ft){let ht=et.length;for(;--ht>=0;){let Rt=ht,vt=ht-1;vt<0&&(vt=et.length-1);for(let qt=0,Nt=h+m*2;qt<Nt;qt++){let te=O*qt,re=O*(qt+1),he=ft+Rt+te,N=ft+vt+te,Ue=ft+vt+re,ee=ft+Rt+re;Ft(he,N,Ue,ee)}}}function Ut(et,ft,ht){l.push(et),l.push(ft),l.push(ht)}function xe(et,ft,ht){Kt(et),Kt(ft),Kt(ht);let Rt=n.length/3,vt=v.generateTopUV(i,n,Rt-3,Rt-2,Rt-1);le(vt[0]),le(vt[1]),le(vt[2])}function Ft(et,ft,ht,Rt){Kt(et),Kt(ft),Kt(Rt),Kt(ft),Kt(ht),Kt(Rt);let vt=n.length/3,qt=v.generateSideWallUV(i,n,vt-6,vt-3,vt-2,vt-1);le(qt[0]),le(qt[1]),le(qt[3]),le(qt[1]),le(qt[2]),le(qt[3])}function Kt(et){n.push(l[et*3+0]),n.push(l[et*3+1]),n.push(l[et*3+2])}function le(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return zg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new ch[n.type]().fromJSON(n)),new s(i,t.options)}},Bg={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new it(r,a),new it(o,l),new it(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],p=t[n*3+1],g=t[n*3+2],x=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new it(a,1-l),new it(c,1-u),new it(d,1-g),new it(x,1-f)]:[new it(o,1-l),new it(h,1-u),new it(p,1-g),new it(m,1-f)]}};Ve=class s extends ti{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let v=f*d-a;for(let S=0;S<c;S++){let M=S*u-r;g.push(M,-v,0),x.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<o;v++){let S=v+c*f,M=v+c*(f+1),b=v+1+c*(f+1),y=v+1+c*f;p.push(S,M,y),p.push(M,b,y)}this.setIndex(p),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(x,3)),this.setAttribute("uv",new Be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},us=class s extends ti{constructor(t=new Ii([new it(0,.5),new it(-.5,-.5),new it(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Be(n,3)),this.setAttribute("normal",new Be(r,3)),this.setAttribute("uv",new Be(a,2));function c(h){let u=n.length/3,d=h.extractPoints(e),p=d.shape,g=d.holes;$i.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let v=g[m];$i.isClockWise(v)===!0&&(g[m]=v.reverse())}let x=$i.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let v=g[m];p=p.concat(v)}for(let m=0,f=p.length;m<f;m++){let v=p[m];n.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,f=x.length;m<f;m++){let v=x[m],S=v[0]+u,M=v[1]+u,b=v[2]+u;i.push(S,M,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return kg(e,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let a=e[t.shapes[n]];i.push(a)}return new s(i,t.curveSegments)}};yf={clone:ys,merge:ci},Vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends Un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=Hg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Qt().setHex(n.value);break;case"v2":this.uniforms[i].value=new it().fromArray(n.value);break;case"v3":this.uniforms[i].value=new F().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Yt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Bt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_n=class extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tr=class extends Un{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Qo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Oo=class extends Un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bo=class extends Un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};zn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zo=class extends zn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case oh:r=t,o=2*e-i;break;case lh:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case oh:a=t,l=2*i-e;break;case lh:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*x+.5*g,M=p*m-p*x;for(let b=0;b!==o;++b)r[b]=f*a[h+b]+v*a[c+b]+S*a[l+b]+M*a[u+b];return r}},ko=class extends zn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ho=class extends zn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Vo=class extends zn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(n-e),x=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*g;return r}let d=o*2,p=t-1;for(let g=0;g!==o;++g){let x=a[c+g],m=a[l+g],f=p*d+g*2,v=u[f],S=u[f+1],M=t*d+g*2,b=h[M],y=h[M+1],_=Xg(i,e,v,b,n);r[g]=Mf(_,x,S,y,m)}return r}};Ei=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Os(e,this.TimeBufferType),this.values=Os(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Os(t.times,Array),values:Os(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ho(t.settings)&&(i.settings={inTangents:Os(t.settings.inTangents,Array),outTangents:Os(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Dr:e=this.InterpolantFactoryMethodDiscrete;break;case To:e=this.InterpolantFactoryMethodLinear;break;case mo:e=this.InterpolantFactoryMethodSmooth;break;case rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return mo;case this.InterpolantFactoryMethodBezier:return rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ho(this.settings)&&(wd(this.settings.inTangents,t),wd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ho(this.settings)&&(Ed(this.settings.inTangents,t),Ed(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&qm(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===mo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ho(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=To;kn=class extends Ei{constructor(t,e,i){super(t,e,i)}};kn.prototype.ValueTypeName="bool";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=Dr;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;Go=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};Go.prototype.ValueTypeName="color";Wo=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};Wo.prototype.ValueTypeName="number";Xo=class extends zn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ki.slerpFlat(r,0,a,c-o,a,c,l);return r}},Kr=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Xo(this.times,this.values,this.getValueSize(),t)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;Hn=class extends Ei{constructor(t,e,i){super(t,e,i)}};Hn.prototype.ValueTypeName="string";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Dr;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;qo=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};qo.prototype.ValueTypeName="vector";xo={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Td(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Td(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};Yo=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sf=new Yo,er=class{constructor(t){this.manager=t!==void 0?t:Sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};er.DEFAULT_MATERIAL_NAME="__DEFAULT";Bs=new WeakMap,$o=class extends er{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=xo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Bs.get(a);u===void 0&&(u=[],Bs.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=Xs("img");function l(){h(),e&&e(this);let u=Bs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Bs.delete(this),r.manager.itemEnd(t)}function c(u){h(),n&&n(u),xo.remove(`image:${t}`);let d=Bs.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(u)}Bs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),xo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},jr=class extends er{constructor(t){super(t)}load(t,e,i,n){let r=new je,a=new $o(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},Qr=class extends xi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ta=class extends Qr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},sh=new Bt,Ad=new F,Rd=new F,Zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ad.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ad),Rd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(sh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Ws||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(sh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},uo=new F,fo=new Ki,qi=new F,fi=class extends xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(uo,fo,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(uo,fo,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,qi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Ln=new F,Cd=new it,Pd=new it,Le=class extends fi{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(Lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,Cd,Pd),e.subVectors(Pd,Cd)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ds=class extends fi{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fh=class extends Zo{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends Qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.target=new xi,this.shadow=new fh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},zs=-90,ks=1,Vn=class extends xi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Le(zs,ks,t,e);n.layers=this.layers,this.add(n);let r=new Le(zs,ks,t,e);r.layers=this.layers,this.add(r);let a=new Le(zs,ks,t,e);a.layers=this.layers,this.add(a);let o=new Le(zs,ks,t,e);o.layers=this.layers,this.add(o);let l=new Le(zs,ks,t,e);l.layers=this.layers,this.add(l);let c=new Le(zs,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ws)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Jo=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},kh="\\[\\]\\.:\\/",qg=new RegExp("["+kh+"]","g"),Hh="[^"+kh+"]",Yg="[^"+kh.replace("\\.","")+"]",$g=/((?:WC+[\/:])*)/.source.replace("WC",Hh),Zg=/(WCOD+)?/.source.replace("WCOD",Yg),Jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),jg=new RegExp("^"+$g+Zg+Jg+Kg+"$"),Qg=["material","materials","bones","map"],po=["__proto__","constructor","prototype"],ph=class{constructor(t,e,i){let n=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qg,"")}static parseTrackName(t){let e=jg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Qg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(po.includes(i)||po.includes(e.objectIndex)||po.includes(n)||po.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=ph;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];r1=new Float32Array(1),Id=new Bt,ia=class{constructor(t,e,i=0,n=1/0){this.ray=new os(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Id.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Id),this}intersectObject(t,e=!0,i=[]){return mh(t,this,i,e),i.sort(Ld),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)mh(t[n],this,i,e);return i.sort(Ld),i}};gh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}},gn=t0();na=class{static toHalfFloat(t){return e0(t)}static fromHalfFloat(t){return i0(t)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Wf(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function r0(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(n);let p=0;for(let g=1;g<d.length;g++){let x=d[p],m=d[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,d[p]=m)}d.length=p+1;for(let g=0,x=d.length;g<x;g++){let m=d[g];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function Gl(s,t,e){return new Ms(s,{minFilter:zi,generateMipmaps:t,type:ge,colorSpace:as,depthBuffer:e})}function lr(s,t,e){return new be({name:s,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:pi,blending:fs,depthTest:!1,depthWrite:!1})}function bf(s){return lr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wf(s){return lr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Hv(){return lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Gv(s,t,e,i,n,r){let a=new Qt(0),o=n===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,g=null;function x(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let _=y.mapping;(_===yn||_===Gn||_===ra||_===aa)&&b.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(b):y=t.get(y)}return y}function m(b){let y=b.background,_=p.get(b);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(b,_));let w=b.backgroundBlurriness;if(_.texture!==y||_.version!==y.pmremVersion||_.blurriness!==w){let C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new qh(s)),_.renderTarget=g.fromTexture(y,w,_.renderTarget),_.texture!==y&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),y.addEventListener("dispose",_.onTextureDispose),_.texture=y),_.version=y.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function f(b){let y=!1,_=x(b);_===null?S(a,o):_&&_.isColor&&(S(_,1),y=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(b,y){let _=x(y);_&&_.isCubeTexture?(c===void 0&&(c=new se(new Bn(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:ys(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xf),c.material.toneMapped=oe.getTransfer(_.colorSpace)!==fe,(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new se(new Ve(2,2),new be({name:"BackgroundMaterial",uniforms:ys(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=oe.getTransfer(_.colorSpace)!==fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function S(b,y){b.getRGB(kl,zh(s)),e.buffers.color.setClear(kl.r,kl.g,kl.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,S(a,o)},render:f,addToRenderList:v,dispose:M}}function Wv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(L,k,U,B,z){let $=!1,O=u(L,B,U,k);r!==O&&(r=O,c(r.object)),$=p(L,B,U,z),$&&g(L,B,U,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(L,k,U,B),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,k,U,B){let z=B.wireframe===!0,$=i[k.id];$===void 0&&($={},i[k.id]=$);let O=L.isInstancedMesh===!0?L.id:0,q=$[O];q===void 0&&(q={},$[O]=q);let G=q[U.id];G===void 0&&(G={},q[U.id]=G);let I=G[z];return I===void 0&&(I=d(l()),G[z]=I),I}function d(L){let k=[],U=[],B=[];for(let z=0;z<e;z++)k[z]=0,U[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:B,object:L,attributes:{},index:null}}function p(L,k,U,B){let z=r.attributes,$=k.attributes,O=0,q=U.getAttributes();for(let G in q)if(q[G].location>=0){let Z=z[G],J=$[G];if(J===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),Z===void 0||Z.attribute!==J||J&&Z.data!==J.data)return!0;O++}return r.attributesNum!==O||r.index!==B}function g(L,k,U,B){let z={},$=k.attributes,O=0,q=U.getAttributes();for(let G in q)if(q[G].location>=0){let Z=$[G];Z===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor));let J={};J.attribute=Z,Z&&Z.data&&(J.data=Z.data),z[G]=J,O++}r.attributes=z,r.attributesNum=O,r.index=B}function x(){let L=r.newAttributes;for(let k=0,U=L.length;k<U;k++)L[k]=0}function m(L){f(L,0)}function f(L,k){let U=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;U[L]=1,B[L]===0&&(s.enableVertexAttribArray(L),B[L]=1),z[L]!==k&&(s.vertexAttribDivisor(L,k),z[L]=k)}function v(){let L=r.newAttributes,k=r.enabledAttributes;for(let U=0,B=k.length;U<B;U++)k[U]!==L[U]&&(s.disableVertexAttribArray(U),k[U]=0)}function S(L,k,U,B,z,$,O){O===!0?s.vertexAttribIPointer(L,k,U,z,$):s.vertexAttribPointer(L,k,U,B,z,$)}function M(L,k,U,B){x();let z=B.attributes,$=U.getAttributes(),O=k.defaultAttributeValues;for(let q in $){let G=$[q];if(G.location>=0){let I=z[q];if(I===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(I=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(I=L.instanceColor)),I!==void 0){let Z=I.normalized,J=I.itemSize,ct=t.get(I);if(ct===void 0)continue;let X=ct.buffer,at=ct.type,Mt=ct.bytesPerElement,At=at===s.INT||at===s.UNSIGNED_INT||I.gpuType===Wn;if(I.isInterleavedBufferAttribute){let ot=I.data,Ut=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,xe=I.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Ft=0;Ft<G.locationSize;Ft++)f(G.location+Ft,ot.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ft=0;Ft<G.locationSize;Ft++)m(G.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,X);for(let Ft=0;Ft<G.locationSize;Ft++)S(G.location+Ft,J/G.locationSize,at,Z,Ut*Mt,(xe+J/G.locationSize*Ft)*Mt,At)}else{if(I.isInstancedBufferAttribute){for(let ot=0;ot<G.locationSize;ot++)f(G.location+ot,I.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let ot=0;ot<G.locationSize;ot++)m(G.location+ot);s.bindBuffer(s.ARRAY_BUFFER,X);for(let ot=0;ot<G.locationSize;ot++)S(G.location+ot,J/G.locationSize,at,Z,J*Mt,J/G.locationSize*ot*Mt,At)}}else if(O!==void 0){let Z=O[q];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(G.location,Z);break;case 3:s.vertexAttrib3fv(G.location,Z);break;case 4:s.vertexAttrib4fv(G.location,Z);break;default:s.vertexAttrib1fv(G.location,Z)}}}}v()}function b(){C();for(let L in i){let k=i[L];for(let U in k){let B=k[U];for(let z in B){let $=B[z];for(let O in $)h($[O].object),delete $[O];delete B[z]}}delete i[L]}}function y(L){if(i[L.id]===void 0)return;let k=i[L.id];for(let U in k){let B=k[U];for(let z in B){let $=B[z];for(let O in $)h($[O].object),delete $[O];delete B[z]}}delete i[L.id]}function _(L){for(let k in i){let U=i[k];for(let B in U){let z=U[B];if(z[L.id]===void 0)continue;let $=z[L.id];for(let O in $)h($[O].object),delete $[O];delete z[L.id]}}}function w(L){for(let k in i){let U=i[k],B=L.isInstancedMesh===!0?L.id:0,z=U[B];if(z!==void 0){for(let $ in z){let O=z[$];for(let q in O)h(O[q].object),delete O[q];delete z[$]}delete U[B],Object.keys(U).length===0&&delete i[k]}}}function C(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Xv(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function qv(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(_){return!(_!==ni&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===ge&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==li&&_!==ii&&!w&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:b,samples:y}}function Yv(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Ke,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,S=v*4,M=f.clippingState||null;l.value=M,M=h(g,d,S,p);for(let b=0;b!==S;++b)M[b]=e[b];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,M=p;S!==x;++S,M+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Qv(){return lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qf}u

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
	`)}function t_(){return lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yf}},`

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
	`)}function e_(){return lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zv}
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
	`)}function i_(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===ra||p===aa)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new Ms(g.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,g=p===ra||p===aa,x=p===yn||p===Gn;if(g||x){let m=e.get(d),f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new ar(s)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new ar(s)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,p){return p===ra?d.mapping=yn:p===aa&&(d.mapping=Gn),d}function l(d){let p=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&p++;return p===g}function c(d){let p=d.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function n_(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Yi("WebGLRenderer: "+i+" extension not supported."),n}}}function s_(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(g){let x=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,S=m.count>=65535?zr:Br,M=new S(Math.ceil(v/3)*6,1),b=M.array;if(x!==null){let _=x.array;f=x.version;for(let w=0,C=0;w<v;w+=3){let R=_[w+0],L=_[w+1],k=_[w+2];b[C++]=R,b[C++]=L,b[C++]=L,b[C++]=k,b[C++]=k,b[C++]=R}}else{f=m.version;for(let _=0,w=0;_<v;_+=3){let C=_+0,R=_+1,L=_+2;b[w++]=C,b[w++]=R,b[w++]=R,b[w++]=L,b[w++]=L,b[w++]=C}}M.version=f;let y=r.get(g);y&&t.remove(y),r.set(g,M)}function d(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&u(g)}else u(g);return r.get(g)}function p(){for(let g in n){let x=n[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function r_(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,p){p!==0&&(s.drawElementsInstanced(i,d,r,u*a,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function a_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function o_(s,t,e){let i=new WeakMap,n=new Yt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let C=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*b*4*u),_=new Dn(y,M,b,u);_.type=ii,_.needsUpdate=!0;let w=S*4;for(let R=0;R<u;R++){let L=m[R],k=f[R],U=v[R],B=M*b*4*R;for(let z=0;z<L.count;z++){let $=z*w;p===!0&&(n.fromBufferAttribute(L,z),y[B+$+0]=n.x,y[B+$+1]=n.y,y[B+$+2]=n.z,y[B+$+3]=0),g===!0&&(n.fromBufferAttribute(k,z),y[B+$+4]=n.x,y[B+$+5]=n.y,y[B+$+6]=n.z,y[B+$+7]=0),x===!0&&(n.fromBufferAttribute(U,z),y[B+$+8]=n.x,y[B+$+9]=n.y,y[B+$+10]=n.z,y[B+$+11]=U.itemSize===4?n.w:1)}}d={count:u,texture:_,size:new it(M,b)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function l_(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function h_(s,t,e,i,n,r){let a=new pe(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ti;h.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Be([0,2,0,0,2,0],2));let u=new _n({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new se(h,u),p=new ds(-1,1,1,-1,0,1),g=null,x=null,m=!1,f,v=null,S=[],M=!1,b=performance.now();this.setSize=function(y,_){a.setSize(y,_),o!==null&&o.setSize(y,_),l!==null&&l.setSize(y,_);for(let w=0;w<S.length;w++){let C=S[w];C.setSize&&C.setSize(y,_)}},this.setEffects=function(y){S=y,M=S.length>0&&S[0].isRenderPass===!0;let _=a.width,w=a.height;S.length>0&&o===null&&(o=new pe(_,w,{type:ge,depthBuffer:!1,stencilBuffer:!1}),l=new pe(_,w,{type:ge,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&S.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new di(_,w),r===!0&&(c.format=nn,c.type=xs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<S.length;R++){let L=S[R];L.setSize&&L.setSize(_,w),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(y,_){if(m||y.toneMapping===en&&S.length===0)return!1;if(v=_,_!==null){let w=_.width,C=_.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return M===!1&&y.setRenderTarget(a),f=y.toneMapping,y.toneMapping=en,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=f,m=!0;let _=performance.now(),w=(_-b)/1e3;b=_;let C=a,R=o;for(let L=0;L<S.length;L++){let k=S[L];k.enabled!==!1&&(k.render(y,R,C,w),k.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(g!==y.outputColorSpace||x!==y.toneMapping){g=y.outputColorSpace,x=y.toneMapping,u.defines={},oe.getTransfer(g)===fe&&(u.defines.SRGB_TRANSFER="");let L=c_[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(v),y.render(d,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function cr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Af[n];if(r===void 0&&(r=new Float32Array(n),Af[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ge(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function We(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Wl(s,t){let e=Rf[t];e===void 0&&(e=new Int32Array(t),Rf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function u_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function d_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2fv(this.addr,t),We(e,t)}}function f_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;s.uniform3fv(this.addr,t),We(e,t)}}function p_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4fv(this.addr,t),We(e,t)}}function m_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;If.set(i),s.uniformMatrix2fv(this.addr,!1,If),We(e,i)}}function g_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;Pf.set(i),s.uniformMatrix3fv(this.addr,!1,Pf),We(e,i)}}function x_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;Cf.set(i),s.uniformMatrix4fv(this.addr,!1,Cf),We(e,i)}}function v_(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function __(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2iv(this.addr,t),We(e,t)}}function y_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3iv(this.addr,t),We(e,t)}}function M_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4iv(this.addr,t),We(e,t)}}function S_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function b_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2uiv(this.addr,t),We(e,t)}}function w_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3uiv(this.addr,t),We(e,t)}}function E_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4uiv(this.addr,t),We(e,t)}}function Xl(s){return s.version===0&&(s.compareFunction=Fh,s.needsUpdate=!0),s}function T_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Xl(Zf):r=$f,e.setTexture2D(t||r,n)}function A_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||jf,n)}function R_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Xl(Jf):r=Qf,e.setTextureCube(t||r,n)}function C_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Kf,n)}function P_(s){switch(s){case 5126:return u_;case 35664:return d_;case 35665:return f_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return v_;case 35667:case 35671:return __;case 35668:case 35672:return y_;case 35669:case 35673:return M_;case 5125:return S_;case 36294:return b_;case 36295:return w_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}function I_(s,t){s.uniform1fv(this.addr,t)}function L_(s,t){let e=cr(t,this.size,2);s.uniform2fv(this.addr,e)}function D_(s,t){let e=cr(t,this.size,3);s.uniform3fv(this.addr,e)}function N_(s,t){let e=cr(t,this.size,4);s.uniform4fv(this.addr,e)}function U_(s,t){let e=cr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function F_(s,t){let e=cr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function O_(s,t){let e=cr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function B_(s,t){s.uniform1iv(this.addr,t)}function z_(s,t){s.uniform2iv(this.addr,t)}function k_(s,t){s.uniform3iv(this.addr,t)}function H_(s,t){s.uniform4iv(this.addr,t)}function V_(s,t){s.uniform1uiv(this.addr,t)}function G_(s,t){s.uniform2uiv(this.addr,t)}function W_(s,t){s.uniform3uiv(this.addr,t)}function X_(s,t){s.uniform4uiv(this.addr,t)}function q_(s,t,e){let i=this.cache,n=t.length,r=Wl(e,n);Ge(i,r)||(s.uniform1iv(this.addr,r),We(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Xl(Zf):a=$f;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Y_(s,t,e){let i=this.cache,n=t.length,r=Wl(e,n);Ge(i,r)||(s.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||jf,r[a])}function $_(s,t,e){let i=this.cache,n=t.length,r=Wl(e,n);Ge(i,r)||(s.uniform1iv(this.addr,r),We(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Xl(Jf):a=Qf;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Z_(s,t,e){let i=this.cache,n=t.length,r=Wl(e,n);Ge(i,r)||(s.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Kf,r[a])}function J_(s){switch(s){case 5126:return I_;case 35664:return L_;case 35665:return D_;case 35666:return N_;case 35674:return U_;case 35675:return F_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return z_;case 35668:case 35672:return k_;case 35669:case 35673:return H_;case 5125:return V_;case 36294:return G_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return Z_}}function Lf(s,t){s.seq.push(t),s.map[t.id]=t}function K_(s,t,e){let i=s.name,n=i.length;for(Wh.lastIndex=0;;){let r=Wh.exec(i),a=Wh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Lf(e,c===void 0?new Yh(o,s,t):new $h(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Zh(o),Lf(e,u)),e=u}}}function Df(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}function ty(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function ey(s){oe._getMatrix(Nf,oe.workingColorSpace,s);let t=`mat3( ${Nf.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case Nr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Uf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ty(s.getShaderSource(t),o)}else return r}function iy(s,t){let e=ey(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function sy(s,t){let e=ny[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function ry(){oe.getLuminanceCoefficients(Hl);let s=Hl.x.toFixed(4),t=Hl.y.toFixed(4),e=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ay(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function oy(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ly(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ma(s){return s!==""}function Ff(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Of(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Jh(s){return s.replace(cy,hy)}function hy(s,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jh(e)}function Bf(s){return s.replace(uy,dy)}function dy(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function zf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function py(s){return fy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function gy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":my[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function vy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":xy[s.combine]||"ENVMAP_BLENDING_NONE"}function _y(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=py(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gy(e),u=vy(e),d=ay(e),p=oy(r),g=n.createProgram(),x,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ma).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ma).join(`
`),m.length>0&&(m+=`
`)):(x=[zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),m=[zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==en?"#define TONE_MAPPING":"",e.toneMapping!==en?Jt.tonemapping_pars_fragment:"",e.toneMapping!==en?sy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,iy("linearToOutputTexel",e.outputColorSpace),ry(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ma).join(`
`)),a=Jh(a),a=Ff(a,e),a=Of(a,e),o=Jh(o),o=Ff(o,e),o=Of(o,e),a=Bf(a),o=Bf(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===sn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=f+x+a,S=f+m+o,M=Df(n,n.VERTEX_SHADER,v),b=Df(n,n.FRAGMENT_SHADER,S);n.attachShader(g,M),n.attachShader(g,b),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function y(R){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(g)||"",k=n.getShaderInfoLog(M)||"",U=n.getShaderInfoLog(b)||"",B=L.trim(),z=k.trim(),$=U.trim(),O=!0,q=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,M,b);else{let G=Uf(n,M,"vertex"),I=Uf(n,b,"fragment");kt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+G+`
`+I)}else B!==""?Ht("WebGLProgram: Program Info Log:",B):(z===""||$==="")&&(q=!1);q&&(R.diagnostics={runnable:O,programLog:B,vertexShader:{log:z,prefix:x},fragmentShader:{log:$,prefix:m}})}n.deleteShader(M),n.deleteShader(b),_=new rr(n,g),w=ly(n,g)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(g,j_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=b,this}function My(s){return s===qn||s===ua||s===da}function Sy(s,t,e,i,n,r){let a=new Zs,o=new Kh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,w,C,R,L,k){let U=R.fog,B=L.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||z,$),q=d[_.type],G=i.precision;_.precision!==null&&(G=i.getMaxPrecision(_.precision),G!==_.precision&&Ht("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let I=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Z=I!==void 0?I.length:0,J=0;B.morphAttributes.position!==void 0&&(J=1),B.morphAttributes.normal!==void 0&&(J=2),B.morphAttributes.color!==void 0&&(J=3);let ct,X,at,Mt;if(q){let bt=an[q];ct=bt.vertexShader,X=bt.fragmentShader}else{ct=_.vertexShader,X=_.fragmentShader;let bt=o.getVertexShaderStage(_),Zt=o.getFragmentShaderStage(_);o.update(_,bt,Zt),at=bt.id,Mt=Zt.id}let At=s.getRenderTarget(),ot=s.state.buffers.depth.getReversed(),Ut=L.isInstancedMesh===!0,xe=L.isBatchedMesh===!0,Ft=!!_.map,Kt=!!_.matcap,le=!!O,et=le&&O.isPMREMTexture===!0,ft=!!_.aoMap,ht=!!_.lightMap,Rt=!!_.bumpMap&&_.wireframe===!1,vt=!!_.normalMap,qt=!!_.displacementMap,Nt=!!_.emissiveMap,te=!!_.metalnessMap,re=!!_.roughnessMap,he=_.anisotropy>0,N=_.clearcoat>0,Ue=_.diffuseRoughness>0,ee=_.dispersion>0,ve=_.retroreflectivity>0,ut=_.iridescence>0,Ce=_.sheen>0,zt=_.transmission>0,Wt=he&&!!_.anisotropyMap,A=N&&!!_.clearcoatMap,E=N&&!!_.clearcoatNormalMap,H=N&&!!_.clearcoatRoughnessMap,nt=Ue&&!!_.diffuseRoughnessMap,tt=ut&&!!_.iridescenceMap,dt=ut&&!!_.iridescenceThicknessMap,mt=Ce&&!!_.sheenColorMap,j=Ce&&!!_.sheenRoughnessMap,Q=!!_.specularMap,pt=!!_.specularColorMap,Ct=!!_.specularIntensityMap,P=zt&&!!_.transmissionMap,K=zt&&!!_.thicknessMap,st=!!_.gradientMap,lt=!!_.alphaMap,_t=_.alphaTest>0,St=!!_.alphaHash,Vt=!!_.extensions,rt=en;_.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(rt=s.toneMapping);let $t=et?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Dt={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:ct,fragmentShader:X,defines:_.defines,customVertexShaderID:at,customFragmentShaderID:Mt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:xe,batchingColor:xe&&L._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&L.instanceColor!==null,instancingMorph:Ut&&L.morphTexture!==null,outputColorSpace:At===null?s.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ft,matcap:Kt,envMap:le,envMapMode:le&&O.mapping,envMapPMREM:et,envMapMaxLod:et?$t.length-1:null,envMapSize:et?$t[0].width:null,aoMap:ft,lightMap:ht,bumpMap:Rt,normalMap:vt,displacementMap:qt,emissiveMap:Nt,normalMapObjectSpace:vt&&_.normalMapType===ef,normalMapTangentSpace:vt&&_.normalMapType===Fl,packedNormalMap:vt&&_.normalMapType===Fl&&My(_.normalMap.format),metalnessMap:te,roughnessMap:re,anisotropy:he,anisotropyMap:Wt,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:Ue,diffuseRoughnessMap:nt,dispersion:ee,retroreflection:ve,iridescence:ut,iridescenceMap:tt,iridescenceThicknessMap:dt,sheen:Ce,sheenColorMap:mt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:pt,specularIntensityMap:Ct,transmission:zt,transmissionMap:P,thicknessMap:K,gradientMap:st,opaque:_.transparent===!1&&_.blending===nr&&_.alphaToCoverage===!1,alphaMap:lt,alphaTest:_t,alphaHash:St,combine:_.combine,mapUv:Ft&&p(_.map.channel),aoMapUv:ft&&p(_.aoMap.channel),lightMapUv:ht&&p(_.lightMap.channel),bumpMapUv:Rt&&p(_.bumpMap.channel),normalMapUv:vt&&p(_.normalMap.channel),displacementMapUv:qt&&p(_.displacementMap.channel),emissiveMapUv:Nt&&p(_.emissiveMap.channel),metalnessMapUv:te&&p(_.metalnessMap.channel),roughnessMapUv:re&&p(_.roughnessMap.channel),anisotropyMapUv:Wt&&p(_.anisotropyMap.channel),clearcoatMapUv:A&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(_.sheenRoughnessMap.channel),specularMapUv:Q&&p(_.specularMap.channel),specularColorMapUv:pt&&p(_.specularColorMap.channel),specularIntensityMapUv:Ct&&p(_.specularIntensityMap.channel),transmissionMapUv:P&&p(_.transmissionMap.channel),thicknessMapUv:K&&p(_.thicknessMap.channel),alphaMapUv:lt&&p(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(vt||he),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(Ft||lt),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&vt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:J,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,decodeVideoTexture:Ft&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===fe,decodeVideoTextureEmissive:Nt&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===fe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ze,flipSided:_.side===pi,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Vt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&_.extensions.multiDraw===!0||xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)w.push(C),w.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(w,_),f(w,_)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function f(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let w=d[_.type],C;if(w){let R=an[w];C=yf.clone(R.uniforms)}else C=_.uniforms;return C}function S(_,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new _y(s,w,_,n),c.push(C),h.set(w,C)),C}function M(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function y(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:y}}function by(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function wy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function kf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Hf(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,x,m,f){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:f},s[t]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=g,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=f),t++,v}function l(d,p,g,x,m,f,v){v.reversedDepth===!0&&(m=-m);let S=o(d,p,g,x,m,f);g.transmission>0?i.push(S):g.transparent===!0?n.push(S):e.push(S)}function c(d,p,g,x,m,f){let v=o(d,p,g,x,m,f);g.transmission>0?i.unshift(v):g.transparent===!0?n.unshift(v):e.unshift(v)}function h(d,p){e.length>1&&e.sort(d||wy),i.length>1&&i.sort(p||kf),n.length>1&&n.sort(p||kf)}function u(){for(let d=t,p=s.length;d<p;d++){let g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function Ey(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Hf,s.set(i,[a])):n>=r.length?(a=new Hf,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ty(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Qt};break;case"SpotLight":e={position:new F,direction:new F,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new F,halfWidth:new F,halfHeight:new F};break}return s[t.id]=e,e}}}function Ay(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function Cy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Py(s){let t=new Ty,e=Ay(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new F,r=new Bt,a=new Bt;function o(c){let h=0,u=0,d=0,p=0,g=0,x=0,m=0,f=0,v=0,S=0,M=0,b=0,y=0,_=0,w=0,C=0;c.sort(Cy);for(let L=0,k=c.length;L<k;L++){let U=c[L],B=U.color,z=U.intensity,$=U.distance,O=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===qn?O=U.shadow.map.texture:O=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=B.r*z,u+=B.g*z,d+=B.b*z;else if(U.isSunLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let G=U.shadow,I=e.get(U);I.shadowIntensity=G.intensity,I.shadowBias=G.bias,I.shadowNormalBias=G.normalBias,I.shadowRadius=G.radius,I.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[g]=I,i.sunShadowMap[g]=O;let Z=G.getViewportCount();for(let J=0;J<Z;J++)i.sunShadowMatrix[x+J]=G.getMatrix(J),i.sunShadowCascade[x+J]=G._cascadeData[J];x+=Z,g++}i.sun[p]=q,p++}else if(U.isDirectionalLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let G=U.shadow,I=e.get(U);I.shadowIntensity=G.intensity,I.shadowBias=G.bias,I.shadowNormalBias=G.normalBias,I.shadowRadius=G.radius,I.shadowMapSize=G.mapSize,i.directionalShadow[m]=I,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=U.shadow.matrix,b++}i.directional[m]=q,m++}else if(U.isSpotLight){let q=t.get(U);q.position.setFromMatrixPosition(U.matrixWorld),q.color.copy(B).multiplyScalar(z),q.distance=$,q.coneCos=Math.cos(U.angle),q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),q.decay=U.decay,i.spot[v]=q;let G=U.shadow;if(U.map&&(i.spotLightMap[w]=U.map,w++,G.updateMatrices(U),U.castShadow&&C++),i.spotLightMatrix[v]=G.matrix,U.castShadow){let I=e.get(U);I.shadowIntensity=G.intensity,I.shadowBias=G.bias,I.shadowNormalBias=G.normalBias,I.shadowRadius=G.radius,I.shadowMapSize=G.mapSize,i.spotShadow[v]=I,i.spotShadowMap[v]=O,_++}v++}else if(U.isRectAreaLight){let q=t.get(U);q.color.copy(B).multiplyScalar(z),q.halfWidth.set(U.width*.5,0,0),q.halfHeight.set(0,U.height*.5,0),i.rectArea[S]=q,S++}else if(U.isPointLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),q.distance=U.distance,q.decay=U.decay,U.castShadow){let G=U.shadow,I=e.get(U);I.shadowIntensity=G.intensity,I.shadowBias=G.bias,I.shadowNormalBias=G.normalBias,I.shadowRadius=G.radius,I.shadowMapSize=G.mapSize,I.shadowCameraNear=G.camera.near,I.shadowCameraFar=G.camera.far,i.pointShadow[f]=I,i.pointShadowMap[f]=O,i.pointShadowMatrix[f]=U.shadow.matrix,y++}i.point[f]=q,f++}else if(U.isHemisphereLight){let q=t.get(U);q.skyColor.copy(U.color).multiplyScalar(z),q.groundColor.copy(U.groundColor).multiplyScalar(z),i.hemi[M]=q,M++}}S>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==f||R.spotLength!==v||R.rectAreaLength!==S||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==b||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==w)&&(i.sun.length=p,i.directional.length=m,i.spot.length=v,i.rectArea.length=S,i.point.length=f,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,R.sunLength=p,R.directionalLength=m,R.pointLength=f,R.spotLength=v,R.rectAreaLength=S,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=b,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=w,i.version=Ry++)}function l(c,h){let u=0,d=0,p=0,g=0,x=0,m=0,f=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(f),u++}else if(M.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(f),d++}else if(M.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(f),g++}else if(M.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let b=i.point[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:i}}function Vf(s){let t=new Py(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Iy(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Vf(s),t.set(n,[o])):r>=a.length?(o=new Vf(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function Fy(s,t,e){let i=new Qi,n=new it,r=new it,a=new Yt,o=new Oo,l=new Bo,c={},h=e.maxTextureSize,u={[tn]:pi,[pi]:tn,[ze]:ze},d=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Ly,fragmentShader:Dy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new ti;g.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new se(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let f=this.type;this.render=function(y,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Ud&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa);let C=s.getRenderTarget(),R=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),k=s.state;k.setBlending(fs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=f!==this.type;U&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(z=>z.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,z=y.length;B<z;B++){let $=y[B],O=$.shadow;if(O===void 0){Ht("WebGLShadowMap:",$,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let q=O.getFrameExtents();n.multiply(q),r.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/q.x),n.x=r.x*q.x,O.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/q.y),n.y=r.y*q.y,O.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||U===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ir){if($.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new pe(n.x,n.y,{format:qn,type:ge,minFilter:ne,magFilter:ne,generateMipmaps:!1}),O.map.texture.name=$.name+".shadowMap",O.map.depthTexture=new di(n.x,n.y,ii),O.map.depthTexture.name=$.name+".shadowMapDepth",O.map.depthTexture.format=Zi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ue,O.map.depthTexture.magFilter=ue}else $.isPointLight?(O.map=new Ms(n.x),O.map.depthTexture=new Vr(n.x,ei)):(O.map=new pe(n.x,n.y),O.map.depthTexture=new di(n.x,n.y,ei)),O.map.depthTexture.name=$.name+".shadowMap",O.map.depthTexture.format=Zi,this.type===sa?(O.map.depthTexture.compareFunction=G?Uh:fa,O.map.depthTexture.minFilter=ne,O.map.depthTexture.magFilter=ne):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ue,O.map.depthTexture.magFilter=ue);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);let I=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();$.isPointLight!==!0&&O.updateMatrices($,w);let Z=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let J=0;J<I;J++){let ct=O.getCamera(J);if($.isPointLight){let X=O.camera,at=O.matrix,Mt=$.distance||X.far;Mt!==X.far&&(X.far=Mt,X.updateProjectionMatrix()),pa.setFromMatrixPosition($.matrixWorld),X.position.copy(pa),Xh.copy(X.position),Xh.add(Ny[J]),X.up.copy(Uy[J]),X.lookAt(Xh),X.updateMatrixWorld(),at.makeTranslation(-pa.x,-pa.y,-pa.z),Gf.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Gf,X.coordinateSystem,X.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,J),s.clear();else{J===0&&(s.setRenderTarget(O.map),s.clear());let X=O.getViewport(J);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),k.viewport(a)}i=O.getFrustum(J),M(_,w,ct,$,Z,this.type)}O.isPointLightShadow!==!0&&this.type===ir&&v(O,w),O.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(C,R,L)};function v(y,_){let w=t.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new pe(n.x,n.y,{format:qn,type:ge}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(_,null,w,d,x,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(_,null,w,p,x,null)}function S(y,_,w,C){let R=null,L=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)R=L;else if(R=w.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=R.uuid,U=_.uuid,B=c[k];B===void 0&&(B={},c[k]=B);let z=B[U];z===void 0&&(z=R.clone(),B[U]=z,_.addEventListener("dispose",b)),R=z}if(R.visible=_.visible,R.wireframe=_.wireframe,C===ir?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=s.properties.get(R);k.light=w}return R}function M(y,_,w,C,R,L){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===ir)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);let B=t.update(y),z=y.material;if(Array.isArray(z)){let $=B.groups;for(let O=0,q=$.length;O<q;O++){let G=$[O],I=z[G.materialIndex];if(I&&I.visible){let Z=S(y,I,C,L);y.onBeforeShadow(s,y,_,w,B,Z,G),s.renderBufferDirect(w,null,B,Z,y,G),y.onAfterShadow(s,y,_,w,B,Z,G)}}}else if(z.visible){let $=S(y,z,C,L);y.onBeforeShadow(s,y,_,w,B,$,null),s.renderBufferDirect(w,null,B,$,y,null),y.onAfterShadow(s,y,_,w,B,$,null)}}let U=y.children;for(let B=0,z=U.length;B<z;B++)M(U[B],_,w,C,R,L)}function b(y){y.target.removeEventListener("dispose",b);for(let w in c){let C=c[w],R=y.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Oy(s,t){function e(){let P=!1,K=new Yt,st=null,lt=new Yt(0,0,0,0);return{setMask:function(_t){st!==_t&&!P&&(s.colorMask(_t,_t,_t,_t),st=_t)},setLocked:function(_t){P=_t},setClear:function(_t,St,Vt,rt,$t){$t===!0&&(_t*=rt,St*=rt,Vt*=rt),K.set(_t,St,Vt,rt),lt.equals(K)===!1&&(s.clearColor(_t,St,Vt,rt),lt.copy(K))},reset:function(){P=!1,st=null,lt.set(-1,0,0,0)}}}function i(){let P=!1,K=!1,st=null,lt=null,_t=null;return{setReversed:function(St){if(K!==St){let Vt=t.get("EXT_clip_control");St?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),K=St;let rt=_t;_t=null,this.setClear(rt)}},getReversed:function(){return K},setTest:function(St){St?ot(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(St){st!==St&&!P&&(s.depthMask(St),st=St)},setFunc:function(St){if(K&&(St=df[St]),lt!==St){switch(St){case vo:s.depthFunc(s.NEVER);break;case _o:s.depthFunc(s.ALWAYS);break;case yo:s.depthFunc(s.LESS);break;case Vs:s.depthFunc(s.LEQUAL);break;case Mo:s.depthFunc(s.EQUAL);break;case So:s.depthFunc(s.GEQUAL);break;case bo:s.depthFunc(s.GREATER);break;case wo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}lt=St}},setLocked:function(St){P=St},setClear:function(St){_t!==St&&(_t=St,K&&(St=1-St),s.clearDepth(St))},reset:function(){P=!1,st=null,lt=null,_t=null,K=!1}}}function n(){let P=!1,K=null,st=null,lt=null,_t=null,St=null,Vt=null,rt=null,$t=null;return{setTest:function(Dt){P||(Dt?ot(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(Dt){K!==Dt&&!P&&(s.stencilMask(Dt),K=Dt)},setFunc:function(Dt,bt,Zt){(st!==Dt||lt!==bt||_t!==Zt)&&(s.stencilFunc(Dt,bt,Zt),st=Dt,lt=bt,_t=Zt)},setOp:function(Dt,bt,Zt){(St!==Dt||Vt!==bt||rt!==Zt)&&(s.stencilOp(Dt,bt,Zt),St=Dt,Vt=bt,rt=Zt)},setLocked:function(Dt){P=Dt},setClear:function(Dt){$t!==Dt&&(s.clearStencil(Dt),$t=Dt)},reset:function(){P=!1,K=null,st=null,lt=null,_t=null,St=null,Vt=null,rt=null,$t=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,g=[],x=null,m=!1,f=null,v=null,S=null,M=null,b=null,y=null,_=null,w=new Qt(0,0,0),C=0,R=!1,L=null,k=null,U=null,B=null,z=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=q>=2);let I=null,Z={},J=s.getParameter(s.SCISSOR_BOX),ct=s.getParameter(s.VIEWPORT),X=new Yt().fromArray(J),at=new Yt().fromArray(ct);function Mt(P,K,st,lt){let _t=new Uint8Array(4),St=s.createTexture();s.bindTexture(P,St),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<st;Vt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,lt,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(K+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return St}let At={};At[s.TEXTURE_2D]=Mt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=Mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=Mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=Mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(s.DEPTH_TEST),a.setFunc(Vs),vt(!1),qt(xh),ot(s.CULL_FACE),ht(fs);function ot(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Ut(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function xe(P,K){return P===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===K&&d[s.READ_FRAMEBUFFER]===K?!1:(s.bindFramebuffer(s.FRAMEBUFFER,K),d[s.DRAW_FRAMEBUFFER]=K,d[s.READ_FRAMEBUFFER]=K,!0):d[P]===K?!1:(s.bindFramebuffer(P,K),d[P]=K,!0)}function Ft(P){return P===s.FRAMEBUFFER&&(P=s.DRAW_FRAMEBUFFER),d[P]||null}function Kt(P,K){let st=g,lt=!1;if(P){st=p.get(K),st===void 0&&(st=[],p.set(K,st));let _t=P.textures;if(st.length!==_t.length||st[0]!==s.COLOR_ATTACHMENT0){for(let St=0,Vt=_t.length;St<Vt;St++)st[St]=s.COLOR_ATTACHMENT0+St;st.length=_t.length,lt=!0}}else st[0]!==s.BACK&&(st[0]=s.BACK,lt=!0);lt&&s.drawBuffers(st)}function le(P){return x!==P?(s.useProgram(P),x=P,!0):!1}let et={[ps]:s.FUNC_ADD,[Fd]:s.FUNC_SUBTRACT,[Od]:s.FUNC_REVERSE_SUBTRACT};et[Bd]=s.MIN,et[zd]=s.MAX;let ft={[jo]:s.ZERO,[ms]:s.ONE,[kd]:s.SRC_COLOR,[Mh]:s.SRC_ALPHA,[qd]:s.SRC_ALPHA_SATURATE,[Wd]:s.DST_COLOR,[Vd]:s.DST_ALPHA,[Hd]:s.ONE_MINUS_SRC_COLOR,[gs]:s.ONE_MINUS_SRC_ALPHA,[Xd]:s.ONE_MINUS_DST_COLOR,[Gd]:s.ONE_MINUS_DST_ALPHA,[Yd]:s.CONSTANT_COLOR,[$d]:s.ONE_MINUS_CONSTANT_COLOR,[Zd]:s.CONSTANT_ALPHA,[Jd]:s.ONE_MINUS_CONSTANT_ALPHA};function ht(P,K,st,lt,_t,St,Vt,rt,$t,Dt){if(P===fs){m===!0&&(Ut(s.BLEND),m=!1);return}if(m===!1&&(ot(s.BLEND),m=!0),P!==Ko){if(P!==f||Dt!==R){if((v!==ps||b!==ps)&&(s.blendEquation(s.FUNC_ADD),v=ps,b=ps),Dt)switch(P){case nr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vh:s.blendFunc(s.ONE,s.ONE);break;case _h:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case yh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:kt("WebGLState: Invalid blending: ",P);break}else switch(P){case nr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case _h:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",P);break}S=null,M=null,y=null,_=null,w.set(0,0,0),C=0,f=P,R=Dt}return}_t=_t||K,St=St||st,Vt=Vt||lt,(K!==v||_t!==b)&&(s.blendEquationSeparate(et[K],et[_t]),v=K,b=_t),(st!==S||lt!==M||St!==y||Vt!==_)&&(s.blendFuncSeparate(ft[st],ft[lt],ft[St],ft[Vt]),S=st,M=lt,y=St,_=Vt),(rt.equals(w)===!1||$t!==C)&&(s.blendColor(rt.r,rt.g,rt.b,$t),w.copy(rt),C=$t),f=P,R=!1}function Rt(P,K){P.side===ze?Ut(s.CULL_FACE):ot(s.CULL_FACE);let st=P.side===pi;K&&(st=!st),vt(st),P.blending===nr&&P.transparent===!1?ht(fs):ht(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let lt=P.stencilWrite;o.setTest(lt),lt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),te(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function vt(P){L!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),L=P)}function qt(P){P!==Dd?(ot(s.CULL_FACE),P!==k&&(P===xh?s.cullFace(s.BACK):P===Nd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),k=P}function Nt(P){P!==U&&(O&&s.lineWidth(P),U=P)}function te(P,K,st){P?(ot(s.POLYGON_OFFSET_FILL),(B!==K||z!==st)&&(B=K,z=st,a.getReversed()&&(K=-K,st=-st),s.polygonOffset(K,st))):Ut(s.POLYGON_OFFSET_FILL)}function re(P){P?ot(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function he(P){P===void 0&&(P=s.TEXTURE0+$-1),I!==P&&(s.activeTexture(P),I=P)}function N(P,K,st){st===void 0&&(I===null?st=s.TEXTURE0+$-1:st=I);let lt=Z[st];lt===void 0&&(lt={type:void 0,texture:void 0},Z[st]=lt),(lt.type!==P||lt.texture!==K)&&(I!==st&&(s.activeTexture(st),I=st),s.bindTexture(P,K||At[P]),lt.type=P,lt.texture=K)}function Ue(){let P=Z[I];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ee(){try{s.compressedTexImage2D(...arguments)}catch(P){kt("WebGLState:",P)}}function ve(){try{s.compressedTexImage3D(...arguments)}catch(P){kt("WebGLState:",P)}}function ut(){try{s.texSubImage2D(...arguments)}catch(P){kt("WebGLState:",P)}}function Ce(){try{s.texSubImage3D(...arguments)}catch(P){kt("WebGLState:",P)}}function zt(){try{s.compressedTexSubImage2D(...arguments)}catch(P){kt("WebGLState:",P)}}function Wt(){try{s.compressedTexSubImage3D(...arguments)}catch(P){kt("WebGLState:",P)}}function A(){try{s.texStorage2D(...arguments)}catch(P){kt("WebGLState:",P)}}function E(){try{s.texStorage3D(...arguments)}catch(P){kt("WebGLState:",P)}}function H(){try{s.texImage2D(...arguments)}catch(P){kt("WebGLState:",P)}}function nt(){try{s.texImage3D(...arguments)}catch(P){kt("WebGLState:",P)}}function tt(P){return u[P]!==void 0?u[P]:s.getParameter(P)}function dt(P,K){u[P]!==K&&(s.pixelStorei(P,K),u[P]=K)}function mt(P){X.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),X.copy(P))}function j(P){at.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),at.copy(P))}function Q(P,K){let st=c.get(K);st===void 0&&(st=new WeakMap,c.set(K,st));let lt=st.get(P);lt===void 0&&(lt=s.getUniformBlockIndex(K,P.name),s.uniformBlockBinding(K,lt,lt),st.set(P,lt))}function pt(P,K,st){let _t=c.get(K).get(P);l[_t]!==st&&(s.bindBufferBase(s.UNIFORM_BUFFER,_t,st),l[_t]=st)}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},I=null,Z={},d={},l={},p=new WeakMap,g=[],x=null,m=!1,f=null,v=null,S=null,M=null,b=null,y=null,_=null,w=new Qt(0,0,0),C=0,R=!1,L=null,k=null,U=null,B=null,z=null,X.set(0,0,s.canvas.width,s.canvas.height),at.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:Ut,bindFramebuffer:xe,getBoundFramebuffer:Ft,drawBuffers:Kt,useProgram:le,setBlending:ht,setMaterial:Rt,setFlipSided:vt,setCullFace:qt,setLineWidth:Nt,setPolygonOffset:te,setScissorTest:re,activeTexture:he,bindTexture:N,unbindTexture:Ue,compressedTexImage2D:ee,compressedTexImage3D:ve,texImage2D:H,texImage3D:nt,pixelStorei:dt,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:pt,texStorage2D:A,texStorage3D:E,texSubImage2D:ut,texSubImage3D:Ce,compressedTexSubImage2D:zt,compressedTexSubImage3D:Wt,scissor:mt,viewport:j,reset:Ct}}function By(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,u=new Set,d,p=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,E){return m?new OffscreenCanvas(A,E):Xs("canvas")}function v(A,E,H){let nt=1,tt=Wt(A);if((tt.width>H||tt.height>H)&&(nt=H/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let dt=Math.floor(nt*tt.width),mt=Math.floor(nt*tt.height);d===void 0&&(d=f(dt,mt));let j=E?f(dt,mt):d;return j.width=dt,j.height=mt,j.getContext("2d").drawImage(A,0,0,dt,mt),Ht("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+dt+"x"+mt+")."),j}else return"data"in A&&Ht("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function S(A){return A.type===ii&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function M(A){s.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(A,E,H,nt,tt,dt=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let mt;nt&&(mt=t.get("EXT_texture_norm16"),mt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===s.RED&&(H===s.FLOAT&&(j=s.R32F),H===s.HALF_FLOAT&&(j=s.R16F),H===s.UNSIGNED_BYTE&&(j=s.R8),H===s.UNSIGNED_SHORT&&mt&&(j=mt.R16_EXT),H===s.SHORT&&mt&&(j=mt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.R8UI),H===s.UNSIGNED_SHORT&&(j=s.R16UI),H===s.UNSIGNED_INT&&(j=s.R32UI),H===s.BYTE&&(j=s.R8I),H===s.SHORT&&(j=s.R16I),H===s.INT&&(j=s.R32I)),E===s.RG&&(H===s.FLOAT&&(j=s.RG32F),H===s.HALF_FLOAT&&(j=s.RG16F),H===s.UNSIGNED_BYTE&&(j=s.RG8),H===s.UNSIGNED_SHORT&&mt&&(j=mt.RG16_EXT),H===s.SHORT&&mt&&(j=mt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RG8UI),H===s.UNSIGNED_SHORT&&(j=s.RG16UI),H===s.UNSIGNED_INT&&(j=s.RG32UI),H===s.BYTE&&(j=s.RG8I),H===s.SHORT&&(j=s.RG16I),H===s.INT&&(j=s.RG32I)),E===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RGB8UI),H===s.UNSIGNED_SHORT&&(j=s.RGB16UI),H===s.UNSIGNED_INT&&(j=s.RGB32UI),H===s.BYTE&&(j=s.RGB8I),H===s.SHORT&&(j=s.RGB16I),H===s.INT&&(j=s.RGB32I)),E===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),H===s.UNSIGNED_INT&&(j=s.RGBA32UI),H===s.BYTE&&(j=s.RGBA8I),H===s.SHORT&&(j=s.RGBA16I),H===s.INT&&(j=s.RGBA32I)),E===s.RGB&&(H===s.UNSIGNED_SHORT&&mt&&(j=mt.RGB16_EXT),H===s.SHORT&&mt&&(j=mt.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),E===s.RGBA){let Q=dt?Nr:oe.getTransfer(tt);H===s.FLOAT&&(j=s.RGBA32F),H===s.HALF_FLOAT&&(j=s.RGBA16F),H===s.UNSIGNED_BYTE&&(j=Q===fe?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&mt&&(j=mt.RGBA16_EXT),H===s.SHORT&&mt&&(j=mt.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(A,E){let H;return A?E===null||E===ei||E===xs?H=s.DEPTH24_STENCIL8:E===ii?H=s.DEPTH32F_STENCIL8:E===sr&&(H=s.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ei||E===xs?H=s.DEPTH_COMPONENT24:E===ii?H=s.DEPTH_COMPONENT32F:E===sr&&(H=s.DEPTH_COMPONENT16),H}function w(A,E){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==ue&&A.minFilter!==ne?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function C(A){let E=new WeakRef(A);i.get(A).__ref=E,g.add(E),x.register(A,E,E)}function R(A){let E=i.get(A).__ref;E!==void 0&&(g.delete(E),x.unregister(E))}function L(A){U(A.target)}function k(A){B(A.target)}function U(A){A.removeEventListener("dispose",L),R(A),$(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function B(A){A.removeEventListener("dispose",k),R(A),q(A)}function z(){for(let A of g){let E=A.deref();E!==void 0&&(E.isRenderTarget===!0?B(E):U(E))}g.clear(),u.clear()}function $(A){let E=i.get(A);if(E.__webglInit===void 0)return;let H=A.source,nt=p.get(H);if(nt){let tt=nt[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&O(A),Object.keys(nt).length===0&&p.delete(H)}i.remove(A)}function O(A){let E=i.get(A);s.deleteTexture(E.__webglTexture);let H=A.source,nt=p.get(H);delete nt[E.__cacheKey],a.memory.textures--}function q(A){let E=i.get(A);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&U(H),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let dt=0;dt<E.__webglFramebuffer[tt].length;dt++)s.deleteFramebuffer(E.__webglFramebuffer[tt][dt]);else s.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)s.deleteFramebuffer(E.__webglFramebuffer[tt]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let nt=A.textures;for(let tt=0,dt=nt.length;tt<dt;tt++){let mt=i.get(nt[tt]);mt.__webglTexture&&(s.deleteTexture(mt.__webglTexture),a.memory.textures--),i.remove(nt[tt])}i.remove(A)}let G=0;function I(){G=0}function Z(){return G}function J(A){G=A}function ct(){let A=G;return A>=n.maxTextures&&Ht("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),G+=1,A}function X(A){let E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.mipmapsAutoUpdate),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function at(A,E){let H=i.get(A);if(A.isVideoTexture&&Ce(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let nt=A.image;if(nt===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(H,A,E);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+E)}function Mt(A,E){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ht(H,A,E);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+E)}function At(A,E){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ht(H,A,E);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+E)}function ot(A,E){let H=i.get(A);if(A.version>0&&H.__version!==A.version){Rt(H,A,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+E)}let Ut={[Gs]:s.REPEAT,[gi]:s.CLAMP_TO_EDGE,[Eo]:s.MIRRORED_REPEAT},xe={[ue]:s.NEAREST,[tl]:s.NEAREST_MIPMAP_NEAREST,[Ph]:s.NEAREST_MIPMAP_LINEAR,[ne]:s.LINEAR,[Qd]:s.LINEAR_MIPMAP_NEAREST,[zi]:s.LINEAR_MIPMAP_LINEAR},Ft={[sf]:s.NEVER,[Fh]:s.ALWAYS,[rf]:s.LESS,[fa]:s.LEQUAL,[af]:s.EQUAL,[Uh]:s.GEQUAL,[of]:s.GREATER,[lf]:s.NOTEQUAL};function Kt(A,E){let H=E.magFilter,nt=E.minFilter;if(E.type===ii&&E.format!==Zi&&E.format!==nn&&t.has("OES_texture_float_linear")===!1&&((H!==ue||nt!==ue&&nt!==tl)&&Yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=ue,nt=nt!==ue&&nt!==ne&&E.mipmaps.length>0?tl:ue),s.texParameteri(A,s.TEXTURE_WRAP_S,Ut[E.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Ut[E.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Ut[E.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,xe[H]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,xe[nt]),E.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Ft[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ue||E.minFilter!==Ph&&E.minFilter!==zi||E.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function le(A,E){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",L),C(E));let nt=E.source,tt=p.get(nt);tt===void 0&&(tt={},p.set(nt,tt));let dt=X(E);if(dt!==A.__cacheKey){tt[dt]===void 0&&(tt[dt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),tt[dt].usedTimes++;let mt=tt[A.__cacheKey];mt!==void 0&&(tt[A.__cacheKey].usedTimes--,mt.usedTimes===0&&O(E)),A.__cacheKey=dt,A.__webglTexture=tt[dt].texture}return H}function et(A,E,H){return Math.floor(Math.floor(A/H)/E)}function ft(A,E,H,nt){let dt=A.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,H,nt,E.data);else{dt.sort((Ct,P)=>Ct.start-P.start);let mt=0;for(let Ct=1;Ct<dt.length;Ct++){let P=dt[mt],K=dt[Ct],st=P.start+P.count,lt=et(K.start,E.width,4),_t=et(P.start,E.width,4);K.start<=st+1&&lt===_t&&et(K.start+K.count-1,E.width,4)===lt?P.count=Math.max(P.count,K.start+K.count-P.start):(++mt,dt[mt]=K)}dt.length=mt+1;let j=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),pt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Ct=0,P=dt.length;Ct<P;Ct++){let K=dt[Ct],st=Math.floor(K.start/4),lt=Math.ceil(K.count/4),_t=st%E.width,St=Math.floor(st/E.width),Vt=lt,rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(s.UNPACK_SKIP_ROWS,St),e.texSubImage2D(s.TEXTURE_2D,0,_t,St,Vt,rt,H,nt,E.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,j),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,pt)}}function ht(A,E,H){let nt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(nt=s.TEXTURE_3D);let tt=le(A,E),dt=E.source;e.bindTexture(nt,A.__webglTexture,s.TEXTURE0+H);let mt=i.get(dt);if(dt.version!==mt.__version||tt===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let rt=oe.getPrimaries(oe.workingColorSpace),$t=E.colorSpace===Ti?null:oe.getPrimaries(E.colorSpace),Dt=E.colorSpace===Ti||rt===$t?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=v(E.image,!1,n.maxTextureSize);Q=zt(E,Q);let pt=r.convert(E.format,E.colorSpace),Ct=r.convert(E.type),P=y(E.internalFormat,pt,Ct,E.normalized,E.colorSpace,E.isVideoTexture);Kt(nt,E);let K,st=E.mipmaps,lt=E.isVideoTexture!==!0,_t=mt.__version===void 0||tt===!0,St=dt.dataReady,Vt=w(E,Q);if(E.isDepthTexture)P=_(E.format===nn,E.type),_t&&(lt?e.texStorage2D(s.TEXTURE_2D,1,P,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,P,Q.width,Q.height,0,pt,Ct,null));else if(E.isDataTexture)if(st.length>0){lt&&_t&&e.texStorage2D(s.TEXTURE_2D,Vt,P,st[0].width,st[0].height);for(let rt=0,$t=st.length;rt<$t;rt++)K=st[rt],lt?St&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,K.width,K.height,pt,Ct,K.data):e.texImage2D(s.TEXTURE_2D,rt,P,K.width,K.height,0,pt,Ct,K.data);E.generateMipmaps=!1}else lt?(_t&&e.texStorage2D(s.TEXTURE_2D,Vt,P,Q.width,Q.height),St&&ft(E,Q,pt,Ct)):e.texImage2D(s.TEXTURE_2D,0,P,Q.width,Q.height,0,pt,Ct,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){lt&&_t&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,P,st[0].width,st[0].height,Q.depth);for(let rt=0,$t=st.length;rt<$t;rt++)if(K=st[rt],E.format!==ni)if(pt!==null)if(lt){if(St)if(E.layerUpdates.size>0){let Dt=Vh(K.width,K.height,E.format,E.type);for(let bt of E.layerUpdates){let Zt=K.data.subarray(bt*Dt/K.data.BYTES_PER_ELEMENT,(bt+1)*Dt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,bt,K.width,K.height,1,pt,Zt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,Q.depth,pt,K.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,P,K.width,K.height,Q.depth,0,K.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?St&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,Q.depth,pt,Ct,K.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,P,K.width,K.height,Q.depth,0,pt,Ct,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{lt&&_t&&e.texStorage2D(s.TEXTURE_2D,Vt,P,st[0].width,st[0].height);for(let rt=0,$t=st.length;rt<$t;rt++)K=st[rt],E.format!==ni?pt!==null?lt?St&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,K.width,K.height,pt,K.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,P,K.width,K.height,0,K.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?St&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,K.width,K.height,pt,Ct,K.data):e.texImage2D(s.TEXTURE_2D,rt,P,K.width,K.height,0,pt,Ct,K.data)}else if(E.isDataArrayTexture)if(lt){if(_t&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,P,Q.width,Q.height,Q.depth),St)if(E.layerUpdates.size>0){let rt=Vh(Q.width,Q.height,E.format,E.type);for(let $t of E.layerUpdates){let Dt=Q.data.subarray($t*rt/Q.data.BYTES_PER_ELEMENT,($t+1)*rt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$t,Q.width,Q.height,1,pt,Ct,Dt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pt,Ct,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,P,Q.width,Q.height,Q.depth,0,pt,Ct,Q.data);else if(E.isData3DTexture)lt?(_t&&e.texStorage3D(s.TEXTURE_3D,Vt,P,Q.width,Q.height,Q.depth),St&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pt,Ct,Q.data)):e.texImage3D(s.TEXTURE_3D,0,P,Q.width,Q.height,Q.depth,0,pt,Ct,Q.data);else if(E.isFramebufferTexture){if(_t)if(lt)e.texStorage2D(s.TEXTURE_2D,Vt,P,Q.width,Q.height);else{let rt=Q.width,$t=Q.height;for(let Dt=0;Dt<Vt;Dt++)e.texImage2D(s.TEXTURE_2D,Dt,P,rt,$t,0,pt,Ct,null),rt>>=1,$t>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let rt=s.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==rt){rt.appendChild(Q),u.add(E),rt.onpaint=Zt=>{let Fe=Zt.changedElements;for(let Di of u)Fe.includes(Di.image)&&(Di.needsUpdate=!0)},rt.requestPaint();return}let $t;try{$t=rt.getElementImageDefaultSize(Q)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;rt.requestPaint();return}let Dt=Math.ceil($t.width),bt=Math.ceil($t.height);if(Dt===0||bt===0)return;(_t||A.__width!==Dt||A.__height!==bt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Dt,bt,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=Dt,A.__height=bt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Q,{width:Dt,height:bt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(st.length>0){if(lt&&_t){let rt=Wt(st[0]);e.texStorage2D(s.TEXTURE_2D,Vt,P,rt.width,rt.height)}for(let rt=0,$t=st.length;rt<$t;rt++)K=st[rt],lt?St&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,pt,Ct,K):e.texImage2D(s.TEXTURE_2D,rt,P,pt,Ct,K);E.generateMipmaps=!1}else if(lt){if(_t){let rt=Wt(Q);e.texStorage2D(s.TEXTURE_2D,Vt,P,rt.width,rt.height)}St&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt,Ct,Q)}else e.texImage2D(s.TEXTURE_2D,0,P,pt,Ct,Q);S(E)&&E.mipmapsAutoUpdate===!0&&M(nt),mt.__version=dt.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function Rt(A,E,H){if(E.image.length!==6)return;let nt=le(A,E),tt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+H);let dt=i.get(tt);if(tt.version!==dt.__version||nt===!0){e.activeTexture(s.TEXTURE0+H);let mt=oe.getPrimaries(oe.workingColorSpace),j=E.colorSpace===Ti?null:oe.getPrimaries(E.colorSpace),Q=E.colorSpace===Ti||mt===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let pt=E.isCompressedTexture||E.image[0].isCompressedTexture,Ct=E.image[0]&&E.image[0].isDataTexture,P=[];for(let bt=0;bt<6;bt++)!pt&&!Ct?P[bt]=v(E.image[bt],!0,n.maxCubemapSize):P[bt]=Ct?E.image[bt].image:E.image[bt],P[bt]=zt(E,P[bt]);let K=P[0],st=r.convert(E.format,E.colorSpace),lt=r.convert(E.type),_t=y(E.internalFormat,st,lt,E.normalized,E.colorSpace),St=E.isVideoTexture!==!0,Vt=dt.__version===void 0||nt===!0,rt=tt.dataReady,$t=w(E,K);Kt(s.TEXTURE_CUBE_MAP,E);let Dt;if(E.isDepthTexture){if(_t=_(E.format===nn,E.type),Vt)if(St)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,_t,K.width,K.height);else for(let bt=0;bt<6;bt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,K.width,K.height,0,st,lt,null)}else if(pt){St&&Vt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,$t,_t,K.width,K.height);for(let bt=0;bt<6;bt++){Dt=P[bt].mipmaps;for(let Zt=0;Zt<Dt.length;Zt++){let Fe=Dt[Zt];E.format!==ni?st!==null?St?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt,0,0,Fe.width,Fe.height,st,Fe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt,_t,Fe.width,Fe.height,0,Fe.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt,0,0,Fe.width,Fe.height,st,lt,Fe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt,_t,Fe.width,Fe.height,0,st,lt,Fe.data)}}}else{if(Dt=E.mipmaps,St&&Vt){Dt.length>0&&$t++;let bt=Wt(P[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,$t,_t,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Ct){St?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,P[bt].width,P[bt].height,st,lt,P[bt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,P[bt].width,P[bt].height,0,st,lt,P[bt].data);for(let Zt=0;Zt<Dt.length;Zt++){let Di=Dt[Zt].image[bt].image;St?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt+1,0,0,Di.width,Di.height,st,lt,Di.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt+1,_t,Di.width,Di.height,0,st,lt,Di.data)}}else{St?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,st,lt,P[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,st,lt,P[bt]);for(let Zt=0;Zt<Dt.length;Zt++){let Fe=Dt[Zt];St?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt+1,0,0,st,lt,Fe.image[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Zt+1,_t,st,lt,Fe.image[bt])}}}S(E)&&E.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),dt.__version=tt.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function vt(A,E,H,nt,tt,dt){let mt=r.convert(H.format,H.colorSpace),j=r.convert(H.type),Q=y(H.internalFormat,mt,j,H.normalized,H.colorSpace),pt=i.get(E),Ct=i.get(H);if(Ct.__renderTarget=E,!pt.__hasExternalTextures){let P=Math.max(1,E.width>>dt),K=Math.max(1,E.height>>dt);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,dt,Q,P,K,E.depth,0,mt,j,null):e.texImage2D(tt,dt,Q,P,K,0,mt,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),ut(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,tt,Ct.__webglTexture,0,ve(E)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,tt,Ct.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(A,E,H){if(s.bindRenderbuffer(s.RENDERBUFFER,A),E.depthBuffer){let nt=E.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,dt=_(E.stencilBuffer,tt),mt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ut(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ve(E),dt,E.width,E.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ve(E),dt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,dt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,A)}else{let nt=E.textures;for(let tt=0;tt<nt.length;tt++){let dt=nt[tt],mt=r.convert(dt.format,dt.colorSpace),j=r.convert(dt.type),Q=y(dt.internalFormat,mt,j,dt.normalized,dt.colorSpace);ut(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ve(E),Q,E.width,E.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ve(E),Q,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Q,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(A,E,H){let nt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(E.depthTexture);tt.__renderTarget=E;let dt=nt?E.depthTexture.image[0]:E.depthTexture.image;(!tt.__webglTexture||dt.width!==E.width||dt.height!==E.height)&&(dt.width=E.width,dt.height=E.height,E.depthTexture.needsUpdate=!0),nt?ot(E.depthTexture,0):at(E.depthTexture,0);let mt=tt.__webglTexture,j=ve(E),Q=nt?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,pt=E.depthTexture.format===nn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===Zi)ut(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,Q,mt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,pt,Q,mt,0);else if(E.depthTexture.format===nn)ut(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,Q,mt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,pt,Q,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(A){let E=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){let nt=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),nt){let tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=nt}if(A.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let nt=0;nt<6;nt++)Nt(E.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?Nt(E.__webglFramebuffer[0],A,0):Nt(E.__webglFramebuffer,A,0);else if(H){E.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[nt]),E.__webglDepthbuffer[nt]===void 0)E.__webglDepthbuffer[nt]=s.createRenderbuffer(),qt(E.__webglDepthbuffer[nt],A,!1);else{let tt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,dt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),qt(E.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function re(A,E,H){let nt=i.get(A);E!==void 0&&vt(nt.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&te(A)}function he(A){let E=A.texture,H=i.get(A),nt=i.get(E);A.addEventListener("dispose",k),C(A);let tt=A.textures,dt=A.isWebGLCubeRenderTarget===!0,mt=tt.length>1;if(mt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=E.version,a.memory.textures++),dt){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let Q=0;Q<E.mipmaps.length;Q++)H.__webglFramebuffer[j][Q]=s.createFramebuffer()}else H.__webglFramebuffer[j]=s.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)H.__webglFramebuffer[j]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(mt)for(let j=0,Q=tt.length;j<Q;j++){let pt=i.get(tt[j]);pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&ut(A)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let Q=tt[j];H.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let pt=r.convert(Q.format,Q.colorSpace),Ct=r.convert(Q.type),P=y(Q.internalFormat,pt,Ct,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),K=ve(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,P,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,H.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),qt(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),Kt(s.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)vt(H.__webglFramebuffer[j][Q],A,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else vt(H.__webglFramebuffer[j],A,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(E)?M(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let j=0,Q=tt.length;j<Q;j++){let pt=tt[j],Ct=i.get(pt),P=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(P,Ct.__webglTexture),Kt(P,pt),vt(H.__webglFramebuffer,A,pt,s.COLOR_ATTACHMENT0+j,P,0),S(pt)&&M(P)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,nt.__webglTexture),Kt(j,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)vt(H.__webglFramebuffer[Q],A,E,s.COLOR_ATTACHMENT0,j,Q);else vt(H.__webglFramebuffer,A,E,s.COLOR_ATTACHMENT0,j,0);S(E)?M(j):E.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&te(A)}function N(A){let E=A.textures;for(let H=0,nt=E.length;H<nt;H++){let tt=E[H];if(S(tt)&&tt.mipmapsAutoUpdate===!0){let dt=b(A),mt=i.get(tt).__webglTexture;e.bindTexture(dt,mt),M(dt),e.unbindTexture()}}}let Ue=[];function ee(A){if(A.samples>0){if(ut(A)===!1){let E=A.textures,H=A.width,nt=A.height,tt=s.COLOR_BUFFER_BIT,dt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=i.get(A),j=E.length>1;if(j)for(let pt=0;pt<E.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let pt=0;pt<E.length;pt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let Ct=i.get(E[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ct,0)}s.blitFramebuffer(0,0,H,nt,0,0,H,nt,tt,s.NEAREST),l===!0&&(Ue.length=0,Ue.push(s.COLOR_ATTACHMENT0+pt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ue.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let pt=0;pt<E.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let Ct=i.get(E[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,Ct,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let E=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function ve(A){return Math.min(n.maxSamples,A.samples)}function ut(A){let E=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ce(A){let E=a.render.frame;h.get(A)!==E&&(h.set(A,E),A.update())}function zt(A,E){let H=A.colorSpace,nt=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==as&&H!==Ti&&(oe.getTransfer(H)===fe?(nt!==ni||tt!==li)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",H)),E}function Wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=ct,this.resetTextureUnits=I,this.getTextureUnits=Z,this.setTextureUnits=J,this.setTexture2D=at,this.setTexture2DArray=Mt,this.setTexture3D=At,this.setTextureCube=ot,this.rebindTextures=re,this.setupRenderTarget=he,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ut,this.dispose=z}function zy(s,t){function e(i,n=Ti){let r,a=oe.getTransfer(n);if(i===li)return s.UNSIGNED_BYTE;if(i===el)return s.UNSIGNED_SHORT_4_4_4_4;if(i===il)return s.UNSIGNED_SHORT_5_5_5_1;if(i===vs)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Dh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ih)return s.BYTE;if(i===Lh)return s.SHORT;if(i===sr)return s.UNSIGNED_SHORT;if(i===Wn)return s.INT;if(i===ei)return s.UNSIGNED_INT;if(i===ii)return s.FLOAT;if(i===ge)return s.HALF_FLOAT;if(i===Nh)return s.ALPHA;if(i===_s)return s.RGB;if(i===ni)return s.RGBA;if(i===Zi)return s.DEPTH_COMPONENT;if(i===nn)return s.DEPTH_STENCIL;if(i===Xn)return s.RED;if(i===nl)return s.RED_INTEGER;if(i===qn)return s.RG;if(i===sl)return s.RG_INTEGER;if(i===rl)return s.RGBA_INTEGER;if(i===oa||i===la||i===ca||i===ha)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===al||i===ol||i===ll||i===cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hl||i===ul||i===dl||i===fl||i===pl||i===ua||i===ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hl||i===ul)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===fl)return r.COMPRESSED_R11_EAC;if(i===pl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ua)return r.COMPRESSED_RG11_EAC;if(i===ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gl||i===xl||i===vl||i===_l||i===yl||i===Ml||i===Sl||i===bl||i===wl||i===El||i===Tl||i===Al||i===Rl||i===Cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_l)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ml)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===El)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Al)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pl||i===Il||i===Ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Pl)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dl||i===Nl||i===da||i===Ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}function Gy(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,zh(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,v,S,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,v,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===pi&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===pi&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=t.get(f),S=v.envMap,M=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(tp),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,v,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===pi&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Wy(s,t,e,i){let n={},r={};function a(v,S){let M=S.program;i.uniformBlockBinding(v,M,n[v.id])}function o(v,S){let M=n[v.id];M===void 0&&(g(v),M=l(v),n[v.id]=M,v.addEventListener("dispose",m));let b=S.program;i.updateUBOMapping(v,b);let y=t.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let S=s.createBuffer(),M=v.__size,b=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,M,b),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(v){let S=n[v.id],M=v.uniforms,b=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let y=0,_=M.length;y<_;y++){let w=M[y];if(Array.isArray(w))for(let C=0,R=w.length;C<R;C++)h(w[C],y,C,b);else h(w,y,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,S,M,b){if(d(v,S,M,b)===!0){let y=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let C=0;C<_.length;C++){let R=_[C],L=x(R,!0);u(R,v.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,v.__data)}}function u(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function d(v,S,M,b){let y=v.value,_=S+"_"+M;if(Array.isArray(y)){b[_]===void 0&&(b[_]=[]);let w=b[_],C=!1;for(let R=0;R<y.length;R++)p(y[R],w,R)===!0&&(C=!0);return C}return p(y,b,_)}function p(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let b=S[M];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function g(v){let S=v.uniforms,M=0,b=16;for(let _=0,w=S.length;_<w;_++){let C=Array.isArray(S[_])?S[_]:[S[_]];for(let R=0,L=C.length;R<L;R++){let k=C[R],U=Array.isArray(k.value)?k.value:[k.value],B=Array.isArray(S[_])||Array.isArray(k.value),z=M;for(let O=0,q=U.length;O<q;O++){let G=U[O],I=x(G,B),Z=M%b,J=Z%I.boundary,ct=Z+J;M+=J,ct!==0&&b-ct<I.storage&&(M+=b-ct),O===0&&(z=M),M+=I.storage}let $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((M-z)/Float32Array.BYTES_PER_ELEMENT),k.__offset=z}}let y=M%b;return y>0&&(M+=b-y),v.__size=M,v.__cache={},this}function x(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let S=v.target;S.removeEventListener("dispose",m),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function f(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:f}}function qy(){return rn===null&&(rn=new Pi(Xy,16,16,qn,ge),rn.name="DFG_LUT",rn.minFilter=ne,rn.magFilter=ne,rn.wrapS=gi,rn.wrapT=gi,rn.generateMipmaps=!1,rn.needsUpdate=!0),rn}var a0,o0,l0,c0,h0,u0,d0,f0,p0,m0,g0,x0,v0,_0,y0,M0,S0,b0,w0,E0,T0,A0,R0,C0,P0,I0,L0,D0,N0,U0,F0,O0,B0,z0,k0,H0,V0,G0,W0,X0,q0,Y0,$0,Z0,J0,K0,j0,Q0,tx,ex,ix,nx,sx,rx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,vx,_x,yx,Mx,Sx,bx,wx,Ex,Tx,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,kx,Hx,Vx,Gx,Wx,Xx,qx,Yx,$x,Zx,Jx,Kx,jx,Qx,tv,ev,iv,nv,sv,rv,av,ov,lv,cv,hv,uv,dv,fv,pv,mv,gv,xv,vv,_v,yv,Mv,Sv,bv,wv,Ev,Tv,Av,Rv,Cv,Pv,Iv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,Jt,Ms,Vl,zv,Ef,kv,qh,wt,an,kl,Vv,Xf,Tf,$v,Zv,qf,Yf,Jv,Kv,jv,ar,c_,$f,Zf,Jf,Kf,jf,Qf,Af,Rf,Cf,Pf,If,Yh,$h,Zh,Wh,rr,j_,Q_,Nf,ny,Hl,cy,uy,fy,my,xy,yy,Kh,jh,Ry,Ly,Dy,Ny,Uy,Gf,pa,Xh,ky,Hy,Qh,tu,Vy,tp,Xy,rn,or,mi=Ae(()=>{Gh();Gh();a0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d0=`#ifdef USE_AOMAP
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
#endif`,f0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_0=`#ifdef USE_IRIDESCENCE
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
#endif`,y0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,C0=`#define PI 3.141592653589793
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
} // validated`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K0=`#ifdef USE_ANISOTROPY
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
#endif`,j0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ix=`PhysicalMaterial material;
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
#endif`,nx=`uniform sampler2D dfgLUT;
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
}`,sx=`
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
#endif`,rx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ox=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mx=`#if defined( USE_POINTS_UV )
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
#endif`,gx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_x=`#if defined( USE_MORPHCOLORS )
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
#endif`,yx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`#ifdef USE_MORPHTARGETS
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
#endif`,Sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rx=`#ifdef USE_NORMALMAP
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
#endif`,Cx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ix=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wx=`float getShadowMask() {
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
}`,Xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,Zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,tv=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,av=`uniform sampler2D t2D;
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lv=`uniform float backgroundBlurriness;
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`#include <common>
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
}`,dv=`#if DEPTH_PACKING == 3200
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
}`,fv=`#define DISTANCE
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
}`,pv=`#define DISTANCE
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`uniform float scale;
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
}`,vv=`uniform vec3 diffuse;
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
}`,_v=`#include <common>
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
}`,yv=`uniform vec3 diffuse;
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
}`,Mv=`#define LAMBERT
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
}`,Sv=`#define LAMBERT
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
}`,bv=`#define MATCAP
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
}`,wv=`#define MATCAP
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
}`,Ev=`#define NORMAL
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
}`,Tv=`#define NORMAL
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
}`,Av=`#define PHONG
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
}`,Rv=`#define PHONG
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
}`,Cv=`#define STANDARD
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
}`,Pv=`#define STANDARD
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
}`,Iv=`#define TOON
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
}`,Lv=`#define TOON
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
}`,Dv=`uniform float size;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,Fv=`uniform vec3 color;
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
}`,Ov=`uniform float rotation;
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
}`,Bv=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:a0,alphahash_pars_fragment:o0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:h0,alphatest_pars_fragment:u0,aomap_fragment:d0,aomap_pars_fragment:f0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:x0,bsdfs:v0,iridescence_fragment:_0,bumpmap_pars_fragment:y0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:b0,clipping_planes_vertex:w0,color_fragment:E0,color_pars_fragment:T0,color_pars_vertex:A0,color_vertex:R0,common:C0,defaultnormal_vertex:P0,displacementmap_pars_vertex:I0,displacementmap_vertex:L0,emissivemap_fragment:D0,emissivemap_pars_fragment:N0,colorspace_fragment:U0,colorspace_pars_fragment:F0,envmap_fragment:O0,envmap_common_pars_fragment:B0,envmap_pars_fragment:z0,envmap_pars_vertex:k0,envmap_physical_pars_fragment:K0,envmap_vertex:H0,fog_vertex:V0,fog_pars_vertex:G0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:Z0,lights_pars_begin:J0,lights_toon_fragment:j0,lights_toon_pars_fragment:Q0,lights_phong_fragment:tx,lights_phong_pars_fragment:ex,lights_physical_fragment:ix,lights_physical_pars_fragment:nx,lights_fragment_begin:sx,lights_fragment_maps:rx,lights_fragment_end:ax,lightprobes_pars_fragment:ox,logdepthbuf_fragment:lx,logdepthbuf_pars_fragment:cx,logdepthbuf_pars_vertex:hx,logdepthbuf_vertex:ux,map_fragment:dx,map_pars_fragment:fx,map_particle_fragment:px,map_particle_pars_fragment:mx,metalnessmap_fragment:gx,metalnessmap_pars_fragment:xx,morphinstance_vertex:vx,morphcolor_vertex:_x,morphnormal_vertex:yx,morphtarget_pars_vertex:Mx,morphtarget_vertex:Sx,normal_fragment_begin:bx,normal_fragment_maps:wx,normal_pars_fragment:Ex,normal_pars_vertex:Tx,normal_vertex:Ax,normalmap_pars_fragment:Rx,clearcoat_normal_fragment_begin:Cx,clearcoat_normal_fragment_maps:Px,clearcoat_pars_fragment:Ix,iridescence_pars_fragment:Lx,opaque_fragment:Dx,packing:Nx,premultiplied_alpha_fragment:Ux,project_vertex:Fx,dithering_fragment:Ox,dithering_pars_fragment:Bx,roughnessmap_fragment:zx,roughnessmap_pars_fragment:kx,shadowmap_pars_fragment:Hx,shadowmap_pars_vertex:Vx,shadowmap_vertex:Gx,shadowmask_pars_fragment:Wx,skinbase_vertex:Xx,skinning_pars_vertex:qx,skinning_vertex:Yx,skinnormal_vertex:$x,specularmap_fragment:Zx,specularmap_pars_fragment:Jx,tonemapping_fragment:Kx,tonemapping_pars_fragment:jx,transmission_fragment:Qx,transmission_pars_fragment:tv,uv_pars_fragment:ev,uv_pars_vertex:iv,uv_vertex:nv,worldpos_vertex:sv,background_vert:rv,background_frag:av,backgroundCube_vert:ov,backgroundCube_frag:lv,cube_vert:cv,cube_frag:hv,depth_vert:uv,depth_frag:dv,distance_vert:fv,distance_frag:pv,equirect_vert:mv,equirect_frag:gv,linedashed_vert:xv,linedashed_frag:vv,meshbasic_vert:_v,meshbasic_frag:yv,meshlambert_vert:Mv,meshlambert_frag:Sv,meshmatcap_vert:bv,meshmatcap_frag:wv,meshnormal_vert:Ev,meshnormal_frag:Tv,meshphong_vert:Av,meshphong_frag:Rv,meshphysical_vert:Cv,meshphysical_frag:Pv,meshtoon_vert:Iv,meshtoon_frag:Lv,points_vert:Dv,points_frag:Nv,shadow_vert:Uv,shadow_frag:Fv,sprite_vert:Ov,sprite_frag:Bv},Ms=class extends pe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Hr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Bn(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pi,blending:fs});r.uniforms.tEquirect.value=e;let a=new se(n,r),o=e.minFilter;return e.minFilter===zi&&(e.minFilter=ne),new Vn(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Vl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Vn(1,10,null),this._boxMesh=new se(new Bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===yn||t.mapping===Gn?(this._cubemapMaterial===null&&(this._cubemapMaterial=wf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};zv=256,Ef=256,kv=512,qh=class{constructor(t){this._cubeMapGenerator=new Vl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Bl(6/r),16),zv),o=Math.min(2*a,Ef),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Gl(a,!1,!1),i.texture.minFilter=ne);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Hv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===yn||t.mapping===Gn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bl(n),Ef),kv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};wt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},an={basic:{uniforms:ci([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:ci([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:ci([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:ci([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:ci([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:ci([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:ci([wt.points,wt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:ci([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:ci([wt.common,wt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:ci([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:ci([wt.sprite,wt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:ci([wt.common,wt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:ci([wt.lights,wt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};an.physical={uniforms:ci([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};kl={r:0,b:0,g:0},Vv=new Bt,Xf=new Xt;Xf.set(-1,0,0,0,1,0,0,0,1);Tf=256,$v=3,Zv=20,qf=256,Yf=16,Jv=3,Kv=new F,jv=new Qt,ar=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Kv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(jv));let m=new Vn(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tf,Bl(t))}_fromTexture(t,e){t.mapping===yn||t.mapping===Gn?this._setSize(t.image.length===0?Tf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Gl(t,!1,!1),i=Math.log2(t)-$v;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Gl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qv(),this._integrationMaterial=t_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Yf);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Jv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(qf*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=e_());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};c_={[Sh]:"LINEAR_TONE_MAPPING",[bh]:"REINHARD_TONE_MAPPING",[wh]:"CINEON_TONE_MAPPING",[Eh]:"ACES_FILMIC_TONE_MAPPING",[Ah]:"AGX_TONE_MAPPING",[Rh]:"NEUTRAL_TONE_MAPPING",[Th]:"CUSTOM_TONE_MAPPING"};$f=new je,Zf=new di(1,1),Jf=new Vr(1),Kf=new Dn,jf=new $s,Qf=new Hr,Af=[],Rf=[],Cf=new Float32Array(16),Pf=new Float32Array(9),If=new Float32Array(4);Yh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=P_(e.type)}},$h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J_(e.type)}},Zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Wh=/(\w+)(\])?(\[|\.)?/g;rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);K_(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};j_=37297,Q_=0;Nf=new Xt;ny={[Sh]:"Linear",[bh]:"Reinhard",[wh]:"Cineon",[Eh]:"ACESFilmic",[Ah]:"AgX",[Rh]:"Neutral",[Th]:"Custom"};Hl=new F;cy=/^[ \t]*#include +<([\w\d./]+)>/gm;uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;fy={[sa]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};my={[Gn]:"ENVMAP_MODE_REFRACTION"};xy={[Qo]:"ENVMAP_BLENDING_MULTIPLY",[Kd]:"ENVMAP_BLENDING_MIX",[jd]:"ENVMAP_BLENDING_ADD"};yy=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new jh(t),e.set(t,i)),i}},jh=class{constructor(t){this.id=yy++,this.code=t,this.usedTimes=0}};Ry=0;Ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dy=`uniform sampler2D shadow_pass;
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
}`,Ny=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Uy=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Gf=new Bt,pa=new F,Xh=new F;ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hy=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new be({vertexShader:ky,fragmentShader:Hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Ve(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends Ji{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Qh,f={},v=e.getContextAttributes(),S=null,M=null,b=[],y=[],_=new it,w=null,C=null,R=new Le;R.viewport=new Yt;let L=new Le;L.viewport=new Yt;let k=[R,L],U=new Jo,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let at=b[X];return at===void 0&&(at=new Js,b[X]=at),at.getTargetRaySpace()},this.getControllerGrip=function(X){let at=b[X];return at===void 0&&(at=new Js,b[X]=at),at.getGripSpace()},this.getHand=function(X){let at=b[X];return at===void 0&&(at=new Js,b[X]=at),at.getHandSpace()};function $(X){let at=y.indexOf(X.inputSource);if(at===-1)return;let Mt=b[at];Mt!==void 0&&(Mt.update(X.inputSource,X.frame,c||a),Mt.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){n.removeEventListener("select",$),n.removeEventListener("selectstart",$),n.removeEventListener("selectend",$),n.removeEventListener("squeeze",$),n.removeEventListener("squeezestart",$),n.removeEventListener("squeezeend",$),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",q);for(let X=0;X<b.length;X++){let at=y[X];at!==null&&(y[X]=null,b[X].disconnect(at))}B=null,z=null,m.reset();for(let X in f)delete f[X];if(t.setRenderTarget(S),p=null,d=null,u=null,n=null,M=null,ct.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),C!==null){let X=C.camera;X.fov=C.fov,X.zoom=C.zoom,X.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",$),n.addEventListener("selectstart",$),n.addEventListener("selectend",$),n.addEventListener("squeeze",$),n.addEventListener("squeezestart",$),n.addEventListener("squeezeend",$),n.addEventListener("end",O),n.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,At=null,ot=null;v.depth&&(ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=v.stencil?nn:Zi,At=v.stencil?xs:ei);let Ut={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ut),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new pe(d.textureWidth,d.textureHeight,{format:ni,type:li,depthTexture:new di(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,Mt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new pe(p.framebufferWidth,p.framebufferHeight,{format:ni,type:li,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),ct.setContext(n),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(X){for(let at=0;at<X.removed.length;at++){let Mt=X.removed[at],At=y.indexOf(Mt);At>=0&&(y[At]=null,b[At].disconnect(Mt))}for(let at=0;at<X.added.length;at++){let Mt=X.added[at],At=y.indexOf(Mt);if(At===-1){for(let Ut=0;Ut<b.length;Ut++)if(Ut>=y.length){y.push(Mt),At=Ut;break}else if(y[Ut]===null){y[Ut]=Mt,At=Ut;break}if(At===-1)break}let ot=b[At];ot&&ot.connect(Mt)}}function G(X,at){at===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(at.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let at=X.near,Mt=X.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),U.near=L.near=R.near=at,U.far=L.far=R.far=Mt,(B!==U.near||z!==U.far)&&(n.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,z=U.far),U.layers.mask=X.layers.mask|6,R.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let At=X.parent,ot=U.cameras;G(U,At);for(let Ut=0;Ut<ot.length;Ut++)G(ot[Ut],At);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&X.isPerspectiveCamera&&(C={camera:X,fov:X.fov,zoom:X.zoom}),I(X,U,At)};function I(X,at,Mt){Mt===null?X.matrix.copy(at.matrixWorld):(X.matrix.copy(Mt.matrixWorld),X.matrix.invert(),X.matrix.multiply(at.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(at.projectionMatrix),X.projectionMatrixInverse.copy(at.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ao*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(X){return f[X]};let Z=null;function J(X,at){if(h=at.getViewerPose(c||a),g=at,h!==null){let Mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let At=!1;Mt.length!==U.cameras.length&&(U.cameras.length=0,At=!0);for(let Ft=0;Ft<Mt.length;Ft++){let Kt=Mt[Ft],le=null;if(p!==null)le=p.getViewport(Kt);else{let ft=u.getViewSubImage(d,Kt);le=ft.viewport,Ft===0&&(t.setRenderTargetTextures(M,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(M))}let et=k[Ft];et===void 0&&(et=new Le,et.layers.enable(Ft),et.viewport=new Yt,k[Ft]=et),et.matrix.fromArray(Kt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Kt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(le.x,le.y,le.width,le.height),Ft===0&&(U.matrix.copy(et.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),At===!0&&U.cameras.push(et)}let ot=n.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Ft=u.getDepthInformation(Mt[0]);Ft&&Ft.isValid&&Ft.texture&&m.init(Ft,n.renderState)}if(ot&&ot.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Ft=0;Ft<Mt.length;Ft++){let Kt=Mt[Ft].camera;if(Kt){let le=f[Kt];le||(le=new Gr,f[Kt]=le);let et=u.getCameraImage(Kt);le.sourceTexture=et}}}}for(let Mt=0;Mt<b.length;Mt++){let At=y[Mt],ot=b[Mt];At!==null&&ot!==void 0&&ot.update(At,at,c||a)}Z&&Z(X,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),g=null}let ct=new Wf;ct.setAnimationLoop(J),this.setAnimationLoop=function(X){Z=X},this.dispose=function(){}}},Vy=new Bt,tp=new Xt;tp.set(-1,0,0,0,1,0,0,0,1);Xy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rn=null;or=class{constructor(t={}){let{canvas:e=cf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=li}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=p,m=new Set([rl,sl,nl]),f=new Set([li,ei,sr,xs,el,il]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,y=null,_=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=en,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,k=null,U=null,B=null,z=null;this._outputColorSpace=Je;let $=0,O=0,q=null,G=-1,I=null,Z=new Yt,J=new Yt,ct=null,X=new Qt(0),at=0,Mt=e.width,At=e.height,ot=1,Ut=null,xe=null,Ft=new Yt(0,0,Mt,At),Kt=new Yt(0,0,Mt,At),le=!1,et=new Qi,ft=new Po,ht=!1,Rt=!1,vt=new Bt,qt=new F,Nt=new Yt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function he(){return q===null?ot:1}let N=i;function Ue(T,D){return e.getContext(T,D)}let ee,ve,ut,Ce,zt,Wt,A,E,H,nt,tt,dt,mt,j,Q,pt,Ct,P,K,st,lt,_t,St;try{let T={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),N===null){let D="webgl2";if(N=Ue(D,T),N===null)throw Ue(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(T){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),kt("WebGLRenderer: "+T.message),T}function Vt(){ee=new n_(N),ee.init(),lt=new zy(N,ee),ve=new qv(N,ee,t,lt),ut=new Oy(N,ee),ve.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),U=N.createFramebuffer(),B=N.createFramebuffer(),z=N.createFramebuffer(),Ce=new a_(N),zt=new by,Wt=new By(N,ee,ut,zt,ve,lt,Ce),A=new i_(R),E=new r0(N),_t=new Wv(N,E),H=new s_(N,E,Ce,_t),nt=new l_(N,H,E,_t,Ce),P=new o_(N,ve,Wt),Q=new Yv(zt),tt=new Sy(R,A,ee,ve,_t,Q),dt=new Gy(R,zt),mt=new Ey,j=new Iy(ee),Ct=new Gv(R,A,ut,nt,g,l),pt=new Fy(R,nt,ve),St=new Wy(N,Ce,ve,ut),K=new Xv(N,ee,Ce),st=new r_(N,ee,Ce),Ce.programs=tt.programs,R.capabilities=ve,R.extensions=ee,R.properties=zt,R.renderLists=mt,R.shadowMap=pt,R.state=ut,R.info=Ce}x!==li&&(C=new h_(x,e.width,e.height,o,n,r));let rt=new tu(R,N);this.xr=rt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=ee.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ee.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(T){T===void 0||T===ot||(ot=T,this.setSize(Mt,At,!1))},this.getSize=function(T){return T.set(Mt,At)},this.setSize=function(T,D,Y=!0){if(rt.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=T,At=D,e.width=Math.floor(T*ot),e.height=Math.floor(D*ot),Y===!0&&(e.style.width=T+"px",e.style.height=D+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,D)},this.getDrawingBufferSize=function(T){return T.set(Mt*ot,At*ot).floor()},this.setDrawingBufferSize=function(T,D,Y){Mt=T,At=D,ot=Y,e.width=Math.floor(T*Y),e.height=Math.floor(D*Y),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,D)},this.setEffects=function(T){if(x===li){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let D=0;D<T.length;D++)if(T[D].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Z)},this.getViewport=function(T){return T.copy(Ft)},this.setViewport=function(T,D,Y,V){T.isVector4?Ft.set(T.x,T.y,T.z,T.w):Ft.set(T,D,Y,V),ut.viewport(Z.copy(Ft).multiplyScalar(he()).round())},this.getScissor=function(T){return T.copy(Kt)},this.setScissor=function(T,D,Y,V){T.isVector4?Kt.set(T.x,T.y,T.z,T.w):Kt.set(T,D,Y,V),ut.scissor(J.copy(Kt).multiplyScalar(he()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(T){ut.setScissorTest(le=T)},this.setOpaqueSort=function(T){Ut=T},this.setTransparentSort=function(T){xe=T},this.getClearColor=function(T){return T.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(T=!0,D=!0,Y=!0){let V=0;if(T){let W=!1;if(q!==null){let gt=q.texture.format;W=m.has(gt)}if(W){let gt=q.texture.type,Pt=f.has(gt),xt=Ct.getClearColor(),Et=Ct.getClearAlpha(),Ot=xt.r,Gt=xt.g,ae=xt.b;Pt?(v[0]=Ot,v[1]=Gt,v[2]=ae,v[3]=Et,N.clearBufferuiv(N.COLOR,0,v)):(S[0]=Ot,S[1]=Gt,S[2]=ae,S[3]=Et,N.clearBufferiv(N.COLOR,0,S))}else V|=N.COLOR_BUFFER_BIT}D&&(V|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),C!==null&&C.dispose(),Ct.dispose(),mt.dispose(),j.dispose(),Wt.dispose(),zt.dispose(),A.dispose(),nt.dispose(),H.dispose(),_t.dispose(),St.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Au),rt.removeEventListener("sessionend",Ru),jn.stop()};function $t(T){T.preventDefault(),Ur("WebGLRenderer: Context Lost."),L=!0}function Dt(){Ur("WebGLRenderer: Context Restored."),L=!1;let T=Ce.autoReset,D=pt.enabled,Y=pt.autoUpdate,V=pt.needsUpdate,W=pt.type;Vt(),Ce.autoReset=T,pt.enabled=D,pt.autoUpdate=Y,pt.needsUpdate=V,pt.type=W}function bt(T){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Zt(T){let D=T.target;D.removeEventListener("dispose",Zt),Fe(D)}function Fe(T){Di(T),zt.remove(T)}function Di(T){let D=zt.get(T).programs;D!==void 0&&(D.forEach(function(Y){tt.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,D,Y,V,W,gt){D===null&&(D=te);let Pt=W.isMesh&&W.matrixWorld.determinantAffine()<0,xt=vm(T,D,Y,V,W);ut.setMaterial(V,Pt);let Et=Y.index,Ot=1;if(V.wireframe===!0){if(Et=H.getWireframeAttribute(Y),Et===void 0)return;Ot=2}let Gt=Y.drawRange,ae=Y.attributes.position,Lt=Gt.start*Ot,ie=(Gt.start+Gt.count)*Ot;gt!==null&&(Lt=Math.max(Lt,gt.start*Ot),ie=Math.min(ie,(gt.start+gt.count)*Ot)),Et!==null?(Lt=Math.max(Lt,0),ie=Math.min(ie,Et.count)):ae!=null&&(Lt=Math.max(Lt,0),ie=Math.min(ie,ae.count));let Pe=ie-Lt;if(Pe<0||Pe===1/0)return;_t.setup(W,V,xt,Y,Et);let Me,_e=K;if(Et!==null&&(Me=E.get(Et),_e=st,_e.setIndex(Me)),W.isMesh)V.wireframe===!0?(ut.setLineWidth(V.wireframeLinewidth*he()),_e.setMode(N.LINES)):_e.setMode(N.TRIANGLES);else if(W.isLine){let si=V.linewidth;si===void 0&&(si=1),ut.setLineWidth(si*he()),W.isLineSegments?_e.setMode(N.LINES):W.isLineLoop?_e.setMode(N.LINE_LOOP):_e.setMode(N.LINE_STRIP)}else W.isPoints?_e.setMode(N.POINTS):W.isSprite&&_e.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))_e.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let si=W._multiDrawStarts,It=W._multiDrawCounts,hi=W._multiDrawCount,de=Et?E.get(Et).bytesPerElement:1,Qn=zt.get(V).currentProgram.getUniforms();for(let ri=0;ri<hi;ri++)Qn.setValue(N,"_gl_DrawID",ri),_e.render(si[ri]/de,It[ri])}else if(W.isInstancedMesh)_e.renderInstances(Lt,Pe,W.count);else if(Y.isInstancedBufferGeometry){let si=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,It=Math.min(Y.instanceCount,si);_e.renderInstances(Lt,Pe,It)}else _e.render(Lt,Pe)};function Tu(T,D,Y,V){k!==null&&T.isNodeMaterial&&k.setObject(V,T),ht===!0&&Q.setState(T,Y,!1),T.transparent===!0&&T.side===ze&&T.forceSinglePass===!1?(T.side=pi,T.needsUpdate=!0,Mr(T,D,V),T.side=tn,T.needsUpdate=!0,Mr(T,D,V),T.side=ze):Mr(T,D,V)}this.compile=function(T,D,Y=null){Y===null&&(Y=T),k!==null&&k.renderStart(T,D,Y),y=j.get(Y),y.init(D),w.push(y),Y.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),T!==Y&&T.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),y.setupLights(),k!==null&&k.updateLights(y.state.lightsArray),Rt=this.localClippingEnabled,ht=Q.init(this.clippingPlanes,Rt),ht===!0&&Q.setGlobalState(this.clippingPlanes,D),k!==null&&pt.render(y.state.shadowsArray,Y,D);let V=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let gt=W.material;if(gt)if(Array.isArray(gt))for(let Pt=0;Pt<gt.length;Pt++){let xt=gt[Pt];Tu(xt,Y,D,W),V.add(xt)}else Tu(gt,Y,D,W),V.add(gt)}),y=w.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(T,D,Y=null){let V=this.compile(T,D,Y);return new Promise(W=>{function gt(){if(V.forEach(function(Pt){let Et=zt.get(Pt).currentProgram;(Et===void 0||Et.isReady())&&V.delete(Pt)}),V.size===0){W(T);return}setTimeout(gt,10)}ee.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let _c=null;function gm(T){_c&&_c(T)}function Au(){jn.stop()}function Ru(){jn.start()}let jn=new Wf;jn.setAnimationLoop(gm),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(T){_c=T,rt.setAnimationLoop(T),T===null?jn.stop():jn.start()},rt.addEventListener("sessionstart",Au),rt.addEventListener("sessionend",Ru),this.render=function(T,D){if(D!==void 0&&D.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(T,D);let Y=rt.enabled===!0&&rt.isPresenting===!0,V=C!==null&&(q===null||Y)&&C.begin(R,q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(D),D=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,D,q),y=j.get(T,w.length),y.init(D),y.state.textureUnits=Wt.getTextureUnits(),w.push(y),vt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ft.setFromArrayCamera(D):et.setFromProjectionMatrix(vt,Ci,D.reversedDepth),Rt=this.localClippingEnabled,ht=Q.init(this.clippingPlanes,Rt),b=mt.get(T,_.length),b.init(),_.push(b),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Pt=R.xr.getDepthSensingMesh();Pt!==null&&yc(Pt,D,-1/0,R.sortObjects)}yc(T,D,0,R.sortObjects),b.finish(),k!==null&&k.updateLights(y.state.lightsArray),R.sortObjects===!0&&b.sort(Ut,xe),re=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,re&&Ct.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),ht===!0&&Q.beginShadows();let W=y.state.shadowsArray;if(pt.render(W,T,D),ht===!0&&Q.endShadows(),(V&&C.hasRenderPass())===!1){let Pt=b.opaque,xt=b.transmissive;if(y.setupLights(),D.isArrayCamera){let Et=D.cameras;if(xt.length>0)for(let Ot=0,Gt=Et.length;Ot<Gt;Ot++){let ae=Et[Ot];Pu(Pt,xt,T,ae)}re&&Ct.render(T);for(let Ot=0,Gt=Et.length;Ot<Gt;Ot++){let ae=Et[Ot];Cu(b,T,ae,ae.viewport)}}else xt.length>0&&Pu(Pt,xt,T,D),re&&Ct.render(T),Cu(b,T,D)}q!==null&&O===0&&(Wt.updateMultisampleRenderTarget(q),Wt.updateRenderTargetMipmap(q)),V&&C.end(R),T.isScene===!0&&T.onAfterRender(R,T,D),_t.resetDefaultState(),G=-1,I=null,w.pop(),w.length>0?(y=w[w.length-1],Wt.setTextureUnits(y.state.textureUnits),ht===!0&&Q.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,k!==null&&k.renderEnd()};function yc(T,D,Y,V){if(T.visible===!1)return;if(T.layers.test(D.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(D);else if(T.isLight)y.pushLight(T),T.castShadow&&y.pushShadow(T);else if(T.isSprite){let Pt=D.isArrayCamera?ft:et;if(!T.frustumCulled||T.intersectsFrustum(Pt)){V&&Nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(vt);let xt=nt.update(T),Et=T.material;Et.visible&&b.push(T,xt,Et,Y,Nt.z,null,D)}}else if(T.isMesh||T.isLine||T.isPoints){let Pt=D.isArrayCamera?ft:et;if(!T.frustumCulled||T.intersectsFrustum(Pt)){let xt=nt.update(T),Et=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Nt.copy(T.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Nt.copy(xt.boundingSphere.center)),Nt.applyMatrix4(T.matrixWorld).applyMatrix4(vt)),Array.isArray(Et)){let Ot=xt.groups;for(let Gt=0,ae=Ot.length;Gt<ae;Gt++){let Lt=Ot[Gt],ie=Et[Lt.materialIndex];ie&&ie.visible&&b.push(T,xt,ie,Y,Nt.z,Lt,D)}}else Et.visible&&b.push(T,xt,Et,Y,Nt.z,null,D)}}}let gt=T.children;for(let Pt=0,xt=gt.length;Pt<xt;Pt++)yc(gt[Pt],D,Y,V)}function Cu(T,D,Y,V){let{opaque:W,transmissive:gt,transparent:Pt}=T;y.setupLightsView(Y),ht===!0&&Q.setGlobalState(R.clippingPlanes,Y),V&&ut.viewport(Z.copy(V)),W.length>0&&Ea(W,D,Y),gt.length>0&&Ea(gt,D,Y),Pt.length>0&&Ea(Pt,D,Y),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Pu(T,D,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[V.id]===void 0){let Lt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[V.id]=new pe(1,1,{generateMipmaps:!0,type:Lt?ge:li,minFilter:zi,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let gt=y.state.transmissionRenderTarget[V.id],Pt=V.viewport||Z;gt.setSize(Pt.z*R.transmissionResolutionScale,Pt.w*R.transmissionResolutionScale);let xt=R.getRenderTarget(),Et=R.getActiveCubeFace(),Ot=R.getActiveMipmapLevel();R.setRenderTarget(gt),R.getClearColor(X),at=R.getClearAlpha(),at<1&&R.setClearColor(16777215,.5),R.clear(),re&&Ct.render(Y);let Gt=R.toneMapping;R.toneMapping=en;let ae=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),y.setupLightsView(V),ht===!0&&Q.setGlobalState(R.clippingPlanes,V),Ea(T,Y,V),Wt.updateMultisampleRenderTarget(gt),Wt.updateRenderTargetMipmap(gt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ie=0,Pe=D.length;ie<Pe;ie++){let Me=D[ie],{object:_e,geometry:si,material:It,group:hi}=Me;if(It.side===ze&&_e.layers.test(V.layers)){let de=It.side;It.side=pi,It.needsUpdate=!0,Iu(_e,Y,V,si,It,hi),It.side=de,It.needsUpdate=!0,Lt=!0}}Lt===!0&&(Wt.updateMultisampleRenderTarget(gt),Wt.updateRenderTargetMipmap(gt))}R.setRenderTarget(xt,Et,Ot),R.setClearColor(X,at),ae!==void 0&&(V.viewport=ae),R.toneMapping=Gt}function Ea(T,D,Y){let V=D.isScene===!0?D.overrideMaterial:null;for(let W=0,gt=T.length;W<gt;W++){let Pt=T[W],{object:xt,geometry:Et,group:Ot}=Pt,Gt=Pt.material;Gt.allowOverride===!0&&V!==null&&(Gt=V),xt.layers.test(Y.layers)&&Iu(xt,D,Y,Et,Gt,Ot)}}function Iu(T,D,Y,V,W,gt){k!==null&&W.isNodeMaterial&&k.setObject(T,W),T.onBeforeRender(R,D,Y,V,W,gt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(R,D,Y,V,T,gt),W.transparent===!0&&W.side===ze&&W.forceSinglePass===!1?(W.side=pi,W.needsUpdate=!0,R.renderBufferDirect(Y,D,V,W,T,gt),W.side=tn,W.needsUpdate=!0,R.renderBufferDirect(Y,D,V,W,T,gt),W.side=ze):R.renderBufferDirect(Y,D,V,W,T,gt),T.onAfterRender(R,D,Y,V,W,gt)}function Lu(T){let D=0;for(let Y of T)Y.texture!==null&&D++;return D}function Mr(T,D,Y){D.isScene!==!0&&(D=te);let V=zt.get(T),W=y.state.lights,gt=y.state.shadowsArray,Pt=W.state.version,xt=tt.getParameters(T,W.state,gt,D,Y,y.state.lightProbeGridArray),Et=tt.getProgramCacheKey(xt),Ot=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?D.environment:null,V.fog=D.fog;let Gt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=A.get(T.envMap||V.environment,Gt),V.envMapRotation=V.environment!==null&&T.envMap===null?D.environmentRotation:T.envMapRotation,Ot===void 0&&(T.addEventListener("dispose",Zt),Ot=new Map,V.programs=Ot,V.programVariants=new Map);let ae=Ot.get(Et);if(ae!==void 0){if(V.currentProgram===ae&&V.lightsStateVersion===Pt)return Nu(T,xt),ae}else xt.uniforms=tt.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,Y,xt),T.onBeforeCompile(xt,R),ae=tt.acquireProgram(xt,Et),Ot.set(Et,ae),V.uniforms=xt.uniforms;let Lt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Lt.clippingPlanes=Q.uniform),Nu(T,xt),V.needsLights=ym(T),V.lightsStateVersion=Pt,V.needsLights&&(Lt.ambientLightColor.value=W.state.ambient,Lt.sunLights.value=W.state.sun,Lt.sunLightShadows.value=W.state.sunShadow,Lt.directionalLights.value=W.state.directional,Lt.directionalLightShadows.value=W.state.directionalShadow,Lt.spotLights.value=W.state.spot,Lt.spotLightShadows.value=W.state.spotShadow,Lt.rectAreaLights.value=W.state.rectArea,Lt.ltc_1.value=W.state.rectAreaLTC1,Lt.ltc_2.value=W.state.rectAreaLTC2,Lt.pointLights.value=W.state.point,Lt.pointLightShadows.value=W.state.pointShadow,Lt.hemisphereLights.value=W.state.hemi,Lt.sunShadowMatrix.value=W.state.sunShadowMatrix,Lt.sunShadowCascade.value=W.state.sunShadowCascade,Lt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Lt.spotLightMatrix.value=W.state.spotLightMatrix,Lt.spotLightMap.value=W.state.spotLightMap,Lt.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Lu(y.state.lightProbeGridArray),V.currentProgram=ae,V.uniformsList=null,ae}function xm(T,D,Y,V,W){let gt=zt.get(T),Pt=gt.currentProgram.id+","+V+","+W,xt=gt.programVariants.get(Pt);return xt===void 0?(xt=Mr(T,D,Y),gt.programVariants.set(Pt,xt)):(gt.currentProgram=xt,gt.uniformsList=null,gt.outputColorSpace=V,gt.toneMapping=W),xt}function Du(T){if(T.uniformsList===null){let D=T.currentProgram.getUniforms();T.uniformsList=rr.seqWithValue(D.seq,T.uniforms)}return T.uniformsList}function Nu(T,D){let Y=zt.get(T);Y.outputColorSpace=D.outputColorSpace,Y.batching=D.batching,Y.batchingColor=D.batchingColor,Y.instancing=D.instancing,Y.instancingColor=D.instancingColor,Y.instancingMorph=D.instancingMorph,Y.skinning=D.skinning,Y.morphTargets=D.morphTargets,Y.morphNormals=D.morphNormals,Y.morphColors=D.morphColors,Y.morphTargetsCount=D.morphTargetsCount,Y.numClippingPlanes=D.numClippingPlanes,Y.numIntersection=D.numClipIntersection,Y.vertexAlphas=D.vertexAlphas,Y.vertexTangents=D.vertexTangents,Y.toneMapping=D.toneMapping}function vm(T,D,Y,V,W){D.isScene!==!0&&(D=te),Wt.resetTextureUnits();let gt=D.fog,Pt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?D.environment:null,xt=q===null?R.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:oe.workingColorSpace,Et=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ot=A.get(V.envMap||Pt,Et),Gt=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ae=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Lt=!!Y.morphAttributes.position,ie=!!Y.morphAttributes.normal,Pe=!!Y.morphAttributes.color,Me=en;V.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Me=R.toneMapping);let _e=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,si=_e!==void 0?_e.length:0,It=zt.get(V),hi=y.state.lights;if(ht===!0&&(Rt===!0||T!==I)){let we=T===I&&V.id===G;Q.setState(V,T,we)}let de=!1,Qn=!1;V.version===It.__version?It.needsLights&&It.lightsStateVersion!==hi.state.version||W.isBatchedMesh&&It.batching===!1||!W.isBatchedMesh&&It.batching===!0||W.isBatchedMesh&&It.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&It.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&It.instancing===!1||!W.isInstancedMesh&&It.instancing===!0||W.isSkinnedMesh&&It.skinning===!1||!W.isSkinnedMesh&&It.skinning===!0||W.isInstancedMesh&&It.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&It.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&It.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&It.instancingMorph===!1&&W.morphTexture!==null||It.envMap!==Ot||V.fog===!0&&It.fog!==gt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==Q.numPlanes||It.numIntersection!==Q.numIntersection)||It.vertexAlphas!==Gt||It.vertexTangents!==ae||It.morphTargets!==Lt||It.morphNormals!==ie||It.morphColors!==Pe||It.morphTargetsCount!==si||It.numLightProbeGrids!==Lu(y.state.lightProbeGridArray)?de=!0:(It.outputColorSpace!==xt||It.toneMapping!==Me)&&(Qn=!0):(de=!0,It.__version=V.version);let ri=It.currentProgram;(de===!0||Qn===!0)&&(ri=Qn===!0?xm(V,D,W,xt,Me):Mr(V,D,W),k&&V.isNodeMaterial&&k.onUpdateProgram(V,ri,It));let Ta=!1,An=!1,ts=!1,ce=ri.getUniforms(),qe=It.uniforms;if(ut.useProgram(ri.program)&&(Ta=!0,An=!0,ts=!0),V.id!==G&&(G=V.id,An=!0),Ta||I!==T){ut.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ce.setValue(N,"projectionMatrix",T.projectionMatrix),ce.setValue(N,"viewMatrix",T.matrixWorldInverse);let ke=ce.map.cameraPosition;ke!==void 0&&ke.setValue(N,qt.setFromMatrixPosition(T.matrixWorld)),ve.logarithmicDepthBuffer&&ce.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ce.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),I!==T&&(I=T,An=!0,ts=!0)}if(It.needsLights&&(hi.state.sunShadowMap.length>0&&ce.setValue(N,"sunShadowMap",hi.state.sunShadowMap,Wt),hi.state.directionalShadowMap.length>0&&ce.setValue(N,"directionalShadowMap",hi.state.directionalShadowMap,Wt),hi.state.spotShadowMap.length>0&&ce.setValue(N,"spotShadowMap",hi.state.spotShadowMap,Wt),hi.state.pointShadowMap.length>0&&ce.setValue(N,"pointShadowMap",hi.state.pointShadowMap,Wt)),W.isSkinnedMesh){ce.setOptional(N,W,"bindMatrix"),ce.setOptional(N,W,"bindMatrixInverse");let we=W.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),ce.setValue(N,"boneTexture",we.boneTexture,Wt))}W.isBatchedMesh&&(ce.setOptional(N,W,"batchingTexture"),ce.setValue(N,"batchingTexture",W._matricesTexture,Wt),ce.setOptional(N,W,"batchingIdTexture"),ce.setValue(N,"batchingIdTexture",W._indirectTexture,Wt),ce.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&ce.setValue(N,"batchingColorTexture",W._colorsTexture,Wt));let Ni=Y.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&P.update(W,Y,ri),(An||It.receiveShadow!==W.receiveShadow)&&(It.receiveShadow=W.receiveShadow,ce.setValue(N,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&D.environment!==null&&(qe.envMapIntensity.value=D.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=qy()),An){if(ce.setValue(N,"toneMappingExposure",R.toneMappingExposure),It.needsLights&&_m(qe,ts),gt&&V.fog===!0&&dt.refreshFogUniforms(qe,gt),dt.refreshMaterialUniforms(qe,V,ot,At,y.state.transmissionRenderTarget[T.id]),It.needsLights&&It.numLightProbeGrids>0){let we=M,ke=0;for(let Gi of y.state.lightProbeGridArray)Gi.texture!==null&&(we.textures[ke]=Gi.texture,we.min[ke]=Gi.boundingBox.min,we.max[ke]=Gi.boundingBox.max,we.resolution[ke]=Gi.resolution,we.intensity[ke]=Gi.intensity,ke++);for(let Gi in we)we[Gi].length=ke;qe.probesSH.value=we.textures,qe.probesMin.value=we.min,qe.probesMax.value=we.max,qe.probesResolution.value=we.resolution,qe.probesIntensity.value=we.intensity}rr.upload(N,Du(It),qe,Wt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(rr.upload(N,Du(It),qe,Wt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ce.setValue(N,"center",W.center),ce.setValue(N,"modelViewMatrix",W.modelViewMatrix),ce.setValue(N,"normalMatrix",W.normalMatrix),ce.setValue(N,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let we=V.uniformsGroups;for(let ke=0,Gi=we.length;ke<Gi;ke++){let Fu=we[ke];St.update(Fu,ri),St.bind(Fu,ri)}}return ri}function _m(T,D){T.ambientLightColor.needsUpdate=D,T.sunLights.needsUpdate=D,T.sunLightShadows.needsUpdate=D,T.directionalLights.needsUpdate=D,T.directionalLightShadows.needsUpdate=D,T.pointLights.needsUpdate=D,T.pointLightShadows.needsUpdate=D,T.spotLights.needsUpdate=D,T.spotLightShadows.needsUpdate=D,T.rectAreaLights.needsUpdate=D,T.hemisphereLights.needsUpdate=D}function ym(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(T,D,Y){let V=zt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),zt.get(T.texture).__webglTexture=D,zt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,D){let Y=zt.get(T);Y.__webglFramebuffer=D,Y.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(T,D=0,Y=0){q=T,$=D,O=Y;let V=null,W=!1,gt=!1;if(T){let xt=zt.get(T);if(xt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(N.FRAMEBUFFER,xt.__webglFramebuffer),Z.copy(T.viewport),J.copy(T.scissor),ct=T.scissorTest,ut.viewport(Z),ut.scissor(J),ut.setScissorTest(ct),G=-1;return}else if(xt.__webglFramebuffer===void 0)Wt.setupRenderTarget(T);else if(xt.__hasExternalTextures)Wt.rebindTextures(T,zt.get(T.texture).__webglTexture,zt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Gt=T.depthTexture;if(xt.__boundDepthTexture!==Gt){if(Gt!==null&&zt.has(Gt)&&(T.width!==Gt.image.width||T.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(T)}}let Et=T.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(gt=!0);let Ot=zt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ot[D])?V=Ot[D][Y]:V=Ot[D],W=!0):T.samples>0&&Wt.useMultisampledRTT(T)===!1?V=zt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ot)?V=Ot[Y]:V=Ot,Z.copy(T.viewport),J.copy(T.scissor),ct=T.scissorTest}else Z.copy(Ft).multiplyScalar(ot).round(),J.copy(Kt).multiplyScalar(ot).round(),ct=le;if(Y!==0&&(V=U),ut.bindFramebuffer(N.FRAMEBUFFER,V)&&ut.drawBuffers(T,V),ut.viewport(Z),ut.scissor(J),ut.setScissorTest(ct),W){let xt=zt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,xt.__webglTexture,Y)}else if(gt){let xt=D;for(let Et=0;Et<T.textures.length;Et++){let Ot=zt.get(T.textures[Et]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Et,Ot.__webglTexture,Y,xt)}}else if(T!==null&&Y!==0){let xt=zt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xt.__webglTexture,Y)}G=-1};function Uu(T){let D=zt.get(T);return(D.__readFormat!==T.format||D.__readType!==T.type)&&(D.__readFormat=T.format,D.__readType=T.type,D.__formatReadable=ve.textureFormatReadable(T.format),D.__typeReadable=ve.textureTypeReadable(T.type)),D}this.readRenderTargetPixels=function(T,D,Y,V,W,gt,Pt,xt=0){if(!(T&&T.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Et=Et[Pt]),Array.isArray(Et)&&(Et=Et[0]),Et){let Ot=ut.getBoundFramebuffer(N.READ_FRAMEBUFFER);ut.bindFramebuffer(N.READ_FRAMEBUFFER,Et);try{let Gt=T.textures[xt],ae=Gt.format,Lt=Gt.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+xt);let ie=Uu(Gt);if(ie.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=T.width-V&&Y>=0&&Y<=T.height-W&&N.readPixels(D,Y,V,W,lt.convert(ae),lt.convert(Lt),gt)}finally{ut.bindFramebuffer(N.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(T,D,Y,V,W,gt,Pt,xt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Et=Et[Pt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(D>=0&&D<=T.width-V&&Y>=0&&Y<=T.height-W){let Ot=ut.getBoundFramebuffer(N.READ_FRAMEBUFFER);ut.bindFramebuffer(N.READ_FRAMEBUFFER,Et);let Gt=T.textures[xt],ae=Gt.format,Lt=Gt.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+xt);let ie=Uu(Gt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Pe),N.bufferData(N.PIXEL_PACK_BUFFER,gt.byteLength,N.STREAM_READ),N.readPixels(D,Y,V,W,lt.convert(ae),lt.convert(Lt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(N.READ_FRAMEBUFFER,Ot);let Me=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await uf(N,Me,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Pe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,gt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Pe),N.deleteSync(Me),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,D=null,Y=0){let V=Math.pow(2,-Y),W=Math.floor(T.image.width*V),gt=Math.floor(T.image.height*V),Pt=D!==null?D.x:0,xt=D!==null?D.y:0;Wt.setTexture2D(T,0),ut.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,Pt,xt,W,gt),ut.unbindTexture()},this.copyTextureToTexture=function(T,D,Y=null,V=null,W=0,gt=0){let Pt,xt,Et,Ot,Gt,ae,Lt,ie,Pe,Me=T.isCompressedTexture?T.mipmaps[gt]:T.image;if(Y!==null)Pt=Y.max.x-Y.min.x,xt=Y.max.y-Y.min.y,Et=Y.isBox3?Y.max.z-Y.min.z:1,Ot=Y.min.x,Gt=Y.min.y,ae=Y.isBox3?Y.min.z:0;else{let ce=Math.pow(2,-W);Pt=Math.floor(T.width*ce),xt=Math.floor(T.height*ce),T.isDataArrayTexture?Et=Me.depth:T.isData3DTexture?Et=Math.floor(Me.depth*ce):Et=1,Ot=0,Gt=0,ae=0}V!==null?(Lt=V.x,ie=V.y,Pe=V.z):(Lt=0,ie=0,Pe=0);let _e=lt.convert(D.format),si=lt.convert(D.type),It;D.isData3DTexture?(Wt.setTexture3D(D,0),It=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Wt.setTexture2DArray(D,0),It=N.TEXTURE_2D_ARRAY):(Wt.setTexture2D(D,0),It=N.TEXTURE_2D),ut.activeTexture(N.TEXTURE0),ut.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),ut.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ut.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let hi=ut.getParameter(N.UNPACK_ROW_LENGTH),de=ut.getParameter(N.UNPACK_IMAGE_HEIGHT),Qn=ut.getParameter(N.UNPACK_SKIP_PIXELS),ri=ut.getParameter(N.UNPACK_SKIP_ROWS),Ta=ut.getParameter(N.UNPACK_SKIP_IMAGES);ut.pixelStorei(N.UNPACK_ROW_LENGTH,Me.width),ut.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Me.height),ut.pixelStorei(N.UNPACK_SKIP_PIXELS,Ot),ut.pixelStorei(N.UNPACK_SKIP_ROWS,Gt),ut.pixelStorei(N.UNPACK_SKIP_IMAGES,ae);let An=T.isDataArrayTexture||T.isData3DTexture,ts=D.isDataArrayTexture||D.isData3DTexture;if(T.isDepthTexture){let ce=zt.get(T),qe=zt.get(D),Ni=zt.get(ce.__renderTarget),we=zt.get(qe.__renderTarget);ut.bindFramebuffer(N.READ_FRAMEBUFFER,Ni.__webglFramebuffer),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ke=0;ke<Et;ke++)An&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.get(T).__webglTexture,W,ae+ke),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.get(D).__webglTexture,gt,Pe+ke)),N.blitFramebuffer(Ot,Gt,Ot+Pt,Gt+xt,Lt,ie,Lt+Pt,ie+xt,N.DEPTH_BUFFER_BIT,N.NEAREST);ut.bindFramebuffer(N.READ_FRAMEBUFFER,null),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||zt.has(T)){let ce=zt.get(T),qe=zt.get(D);ut.bindFramebuffer(N.READ_FRAMEBUFFER,B),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,z);for(let Ni=0;Ni<Et;Ni++)An?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ce.__webglTexture,W,ae+Ni):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ce.__webglTexture,W),ts?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qe.__webglTexture,gt,Pe+Ni):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qe.__webglTexture,gt),W!==0?N.blitFramebuffer(Ot,Gt,Ot+Pt,Gt+xt,Lt,ie,Lt+Pt,ie+xt,N.COLOR_BUFFER_BIT,N.NEAREST):ts?N.copyTexSubImage3D(It,gt,Lt,ie,Pe+Ni,Ot,Gt,Pt,xt):N.copyTexSubImage2D(It,gt,Lt,ie,Ot,Gt,Pt,xt);ut.bindFramebuffer(N.READ_FRAMEBUFFER,null),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ts?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(It,gt,Lt,ie,Pe,Pt,xt,Et,_e,si,Me.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(It,gt,Lt,ie,Pe,Me.width,Me.height,Et,_e,Me.data):N.texSubImage3D(It,gt,Lt,ie,Pe,Pt,xt,Et,_e,si,Me):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,gt,Lt,ie,Pt,xt,_e,si,Me.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,gt,Lt,ie,Me.width,Me.height,_e,Me.data):N.texSubImage2D(N.TEXTURE_2D,gt,Lt,ie,Pt,xt,_e,si,Me);ut.pixelStorei(N.UNPACK_ROW_LENGTH,hi),ut.pixelStorei(N.UNPACK_IMAGE_HEIGHT,de),ut.pixelStorei(N.UNPACK_SKIP_PIXELS,Qn),ut.pixelStorei(N.UNPACK_SKIP_ROWS,ri),ut.pixelStorei(N.UNPACK_SKIP_IMAGES,Ta),gt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&N.generateMipmap(It),ut.unbindTexture()},this.initRenderTarget=function(T){zt.get(T).__webglFramebuffer===void 0&&Wt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Wt.setTextureCube(T,0):T.isData3DTexture?Wt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Wt.setTexture2DArray(T,0):Wt.setTexture2D(T,0),ut.unbindTexture()},this.resetState=function(){$=0,O=0,q=null,ut.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}});var ip={};Aa(ip,{Office:()=>eu});var ep,Yy,$y,eu,np=Ae(()=>{mi();ep={wall:15328474,column:14604492,shaft:13617597,glass:10470351,stair:12433323,furniture:11570536,seat:4016718},Yy=(s,t,e)=>s+(t-s)*e,$y=s=>s*s*(3-2*s),eu=class{constructor(t,{data:e="data/",quality:i="auto"}={}){this.canvas=t,this.data=e,this.quality=i,this.time="day",this.movers=[],this.stats={calls:0,triangles:0,ms:0,ratio:1},this.listeners={},this.leaves=[],this.planView=!1,this.grow=1,this.renderer=new or({canvas:t,antialias:!0,preserveDrawingBuffer:!0}),this.scene=new Qe,this.scene.background=new Qt(14673642),this.camera=new Le(60,1,.05,120),this.camera.rotation.order="YXZ",this.across=84}on(t,e){return(this.listeners[t]||=[]).push(e),()=>{this.listeners[t]=this.listeners[t].filter(i=>i!==e)}}emit(t,e){for(let i of this.listeners[t]||[])i(e)}async load(t=()=>{}){t({loaded:0,total:2,step:"plan"});let e=this.plan=await(await fetch(this.data+"plan.json")).json();t({loaded:1,total:2,step:"drawing"});let i=this.scene,n=(h,u,d,p,g,x,m)=>{let f=new se(new Bn(p-h,g-u,x-d),m);return f.position.set((h+p)/2,(u+g)/2,(d+x)/2),f};i.add(new ta(16777215,10129280,2.2));let r=new ea(16773853,1.6);r.position.set(12,14,10),i.add(r),this.sun=r;let a=await new jr().loadAsync(this.data+e.map.file);a.colorSpace=Je,a.anisotropy=8;let o=e.map.rect,l=new se(new Ve(o[2]-o[0],o[3]-o[1]).rotateX(-Math.PI/2),new Fn({map:a,color:14209736}));l.position.set((o[0]+o[2])/2,0,(o[1]+o[3])/2),l.userData.floor=!0,i.add(l),this.solid=new bi,i.add(this.solid);let c={};for(let h in ep)c[h]=new tr({color:ep[h],transparent:h==="glass",opacity:h==="glass"?.35:1,side:ze});for(let h of e.solids){let u=new hs(new Ii(h.ring.map(([p,g])=>new it(p,-g))),{depth:h.y1-h.y0,bevelEnabled:!1}).rotateX(-Math.PI/2),d=new se(u,c[h.kind]);d.position.y=h.y0,d.userData.solid=h,this.solid.add(d)}this.ceiling=new bi,i.add(this.ceiling);for(let h of[...e.rooms,{ring:e.outline,ceil:3.02}]){let u=new us(new Ii(h.ring.map(([p,g])=>new it(p,-g)))).rotateX(Math.PI/2);u.scale(1,1,-1);let d=new se(u,new tr({color:16052714,side:ze}));d.position.y=h.ceil,this.ceiling.add(d)}for(let h of e.doors){let u={id:h.id,kind:"door",room:h.rooms[0],name:h.leads,at:[(h.opening[0]+h.opening[2])/2,1.05,(h.opening[1]+h.opening[3])/2],open:h.rest,target:h.rest};this.movers.push(u);for(let d of h.leaves){let p=new bi;p.position.set(d.hinge[0],0,d.hinge[1]);let g=Math.atan2(-d.shut[1],d.shut[0]),m=Math.atan2(-d.open[1],d.open[0])-g;m=Math.atan2(Math.sin(m),Math.cos(m));let f=n(0,.004,m>0?0:-d.t,d.w,d.h,m>0?d.t:0,c[h.kind==="glass"||h.kind==="double"?"glass":"furniture"]);f.userData.mover=h.id,p.add(f),this.scene.add(p),this.leaves.push({mv:u,set:v=>{p.rotation.y=g+m*v}})}}for(let h of e.lifts){let[u,d,p,g]=h.opening,x={id:h.id,kind:"lift",room:"LIFT-LOBBY",name:h.id,at:[(u+p)/2,1.05,(d+g)/2],open:0,target:0};this.movers.push(x);for(let m of[-1,1]){let f=(p-u)/2,v=n(0,.004,0,f,2.1,.04,c.shaft),S=m<0?u:u+f;v.position.set(S+f/2,1.05,d+.03),v.userData.mover=h.id,this.scene.add(v),this.leaves.push({mv:x,set:M=>{v.position.x=S+f/2+m*f*.95*M}})}}this.ray=new ia,this.resize(),t({loaded:2,total:2,step:"ready"})}fovAcross(t){this.across=t,this.resize()}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight,i=t/e;this.stats.ratio=Math.min(devicePixelRatio,1.5),this.renderer.setPixelRatio(this.stats.ratio),this.renderer.setSize(t,e,!1),this.camera.aspect=i,this.camera.fov=Math.min(2*Math.atan(Math.tan(this.across*Math.PI/360)/i)*180/Math.PI,72),this.camera.updateProjectionMatrix()}move(t,e){for(let i of this.movers)i.id===t&&i.target!==e&&(i.target=e,this.emit("mover",{id:t,kind:i.kind,opening:e>i.open}))}setTime(t){this.time=t;let e={day:[14673642,2.2,1.6],sunset:[15250572,1.5,.8],night:[1712688,1,0]}[t];this.scene.background.set(e[0]),this.scene.children[0].intensity=e[1],this.sun.intensity=e[2]}setVisitor(t,e){this.visitor=[t,e]}setPlanView(t){this.planView=t,this.ceiling.visible=!t&&this.grow>.98}setGrow(t){this.grow=t;let e=Math.max($y(t),.002);this.solid.scale.y=e;for(let i of this.leaves)i.mv.hidden=t<.98;this.scene.traverse(i=>{i.userData.mover&&(i.visible=t>=.98)}),this.ceiling.visible=!this.planView&&t>.98}roomAt(t,e){let i=n=>{let r=!1;for(let a=0,o=n.length-1;a<n.length;o=a++)n[a][1]>e!=n[o][1]>e&&t<(n[o][0]-n[a][0])*(e-n[a][1])/(n[o][1]-n[a][1])+n[a][0]&&(r=!r);return r};return this.plan.rooms.find(n=>i(n.ring))?.id??this.plan.areas.find(n=>t>=n.rect[0]&&t<=n.rect[2]&&e>=n.rect[1]&&e<=n.rect[3])?.id??null}pick(t,e){this.camera.updateMatrixWorld(),this.ray.setFromCamera(new it(t,e),this.camera);let i=this.ray.intersectObjects(this.scene.children,!0).find(r=>r.object.visible&&r.object.parent?.visible!==!1&&!(this.planView&&r.point.y>2.695));if(!i)return null;let n=i.face.normal.clone().transformDirection(i.object.matrixWorld);return{point:{x:i.point.x,y:i.point.y,z:i.point.z},normal:{x:n.x,y:n.y,z:n.z},floor:!!i.object.userData.floor,mover:i.object.userData.mover||null,room:this.roomAt(i.point.x,i.point.z)}}render(t){let e=performance.now();for(let n of this.movers)n.open!==n.target&&(n.open+=(n.target-n.open)*(1-Math.exp(-4*t)),Math.abs(n.open-n.target)<.002&&(n.open=n.target));for(let n of this.leaves)n.set(n.mv.open);this.renderer.render(this.scene,this.camera);let i=this.renderer.info.render;Object.assign(this.stats,{calls:i.calls,triangles:i.triangles,ms:Yy(this.stats.ms,performance.now()-e,.1)})}}});function rp(s){let t=new Uint32Array(s),e=Math.round(Math.cbrt(t.length)),i=Uint16Array.from({length:1024},(a,o)=>na.toHalfFloat(o/1023)),n=new Uint16Array(t.length*4);if(e**3!==t.length)throw new Error("view.bin has a wrong size");for(let a=0,o=0;a<t.length;a++){let l=t[a];n[o++]=i[l&1023],n[o++]=i[l>>>10&1023],n[o++]=i[l>>>20&1023],n[o++]=15360}let r=new $s(n,e,e,e);return r.format=ni,r.type=ge,r.minFilter=r.magFilter=ne,r.unpackAlignment=8,r.needsUpdate=!0,yt.uLut.value=r,r}var ql,De,Mn,Yl,yt,Sn,iu,ki,Ss,ap,sp,$l,op,lp,cp,$n=Ae(()=>{mi();ql=(...s)=>({value:new F(...s)}),De=s=>({value:s}),Mn=7,Yl=s=>Array.from({length:Mn},s),yt={uDay:ql(1,1,1),uLamps:ql(.75,.75,.75),uGlow:De(1),uExposure:De(2),uView:De(1),uDither:De(1),uLut:De(null),uRooms:De(null),uRoomPos:De([]),uRoomMin:De([]),uRoomMax:De([]),uMovers:De(null),uSeatLight:De(null),uGrow:De(1),uSunMap:De(null),uSunMatrix:De(new Bt),uSunDir:ql(0,1,0),uSunLight:ql(0,0,0),uPane:De(Yl(()=>null)),uPaneMatrix:De(Yl(()=>new Bt)),uPanePlane:De(Yl(()=>new Yt)),uPaneEnd:De(Yl(()=>new it(1,1))),uSkyA:De(null),uSkyB:De(null),uSkyGain:{value:new it(1,1)},uSkyMix:De(0),uWindow:De(1),uPaper:{value:new Yt(0,0,0,0)}};Sn=`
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
vec3 finish(vec3 c) { return uView < .5 ? min(c, vec3(uView < -.5 ? 1.5 : 400.)) : toView(c) + noise(); }
`,iu=`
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
`,ki={middle:[8.7,1.6,12],wall:[26.4,29.7],ground:-9.6,far:95,top:150},Ss=s=>Number(s).toFixed(4),{middle:ap,wall:sp}=ki,$l=`
uniform sampler2D uSkyA, uSkyB; uniform vec2 uSkyGain; uniform float uSkyMix; uniform vec4 uPaper;
// Rows of the picture, counted as if it were 8192 wide (1303.8 to the radian): 0-1112 far (above 34.1 degrees only every sixth row), 1112-2480 near from 14 degrees down, with what stands there in alpha.
vec2 farAt(vec3 h) { float r = (1.5707963 - atan(h.y, length(h.xz))) * 1303.797; return vec2(atan(h.z, h.x) * .15915494 + .5, clamp(r < 1272. ? r / 6. : r - 1060., 4., 1106.) / 2480.); }
vec2 nearAt(vec3 h) { float e = atan(h.y, length(h.xz)); return vec2(atan(h.z, h.x) * .15915494 + .5, clamp(1112. + (.2443461 - e) * 1303.797, 1124., 2472.) / 2480.); }
vec3 nearHit(vec3 o, vec3 d) { vec2 g = d.xz + (1. - abs(sign(d.xz))) * 1e-6, k = (sign(g) * vec2(${Ss(sp[0])}, ${Ss(sp[1])}) - o.xz) / g; float t = min(k.x, k.y); if (d.y < 0.) t = min(t, (${Ss(ki.ground)} - o.y) / d.y); return o + max(t, 0.) * d; }
vec3 farHit(vec3 o, vec3 d) { float a = max(dot(d.xz, d.xz), 1e-6), b = dot(o.xz, d.xz), t = (sqrt(max(b * b - a * (dot(o.xz, o.xz) - ${Ss(ki.far**2)}), 0.)) - b) / a; if (d.y > 0.) t = min(t, (${Ss(ki.top)} - o.y) / d.y); return o + max(t, 0.) * d; }
vec3 lightOf(vec3 e, float gain) { e *= e; return e / max(1. - e, .004) * gain; }   // stored value -> light
vec3 both(vec3 a, vec3 b) { if (uSkyMix < .001) return a; a = mix(sqrt(a), sqrt(b), uSkyMix); return a * a; }
vec3 skyLook(vec3 p, vec3 d, float lod) {   // what one sees from p in direction d
  vec3 o = p - vec3(${ap.map(Ss).join()}); d = normalize(d); vec2 u = nearAt(nearHit(o, d)), v = farAt(farHit(o, d)); vec4 n = textureLod(uSkyA, u, lod); vec3 a = lightOf(mix(textureLod(uSkyA, v, lod).rgb, n.rgb, n.a), uSkyGain.x), b = a;
  if (uSkyMix > .001) { n = textureLod(uSkyB, u, lod); b = lightOf(mix(textureLod(uSkyB, v, lod).rgb, n.rgb, n.a), uSkyGain.y); } return both(a, b) / uExposure;
}
`,op=`
uniform vec4 uPaper; varying vec3 vP, vO;
void main() { vP = position; vO = -(viewMatrix[3].xyz * mat3(viewMatrix)); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); 
  bool slanted = abs(projectionMatrix[0][2]) + abs(projectionMatrix[1][2]) > 1e-6;   // mirror images and the view from above: one fixed depth, the same at every corner, behind everything. A limit at the corners alone bends the surface, and sky or trees come to lie before ceiling and walls
  #ifdef NEAR
    const float BEHIND = .999998;
  #else
    const float BEHIND = .9999996;
  #endif
  gl_Position.z = slanted || uPaper.a > .999 ? gl_Position.w * BEHIND : min(gl_Position.z, gl_Position.w * .9999999); }`,lp=`
varying vec3 vP, vO;
void main() {
  vec3 o = vO - vec3(${ap.map(Ss).join()}), d = normalize(vP - vO); vec2 u = nearAt(nearHit(o, d)), v = farAt(farHit(o, d)), ux = dFdx(u), uy = dFdy(u), vx = dFdx(v), vy = dFdy(v);
  ux.x -= floor(ux.x + .5); uy.x -= floor(uy.x + .5); vx.x -= floor(vx.x + .5); vy.x -= floor(vy.x + .5);   // the picture closes in the west
  vec4 n = textureGrad(uSkyA, u, ux, uy), m = n; vec3 a = lightOf(mix(textureGrad(uSkyA, v, vx, vy).rgb, n.rgb, n.a), uSkyGain.x), b = a;
  if (uSkyMix > .001) { m = textureGrad(uSkyB, u, ux, uy); b = lightOf(mix(textureGrad(uSkyB, v, vx, vy).rgb, m.rgb, m.a), uSkyGain.y); }
  #ifdef NEAR
    if (mix(n.a, m.a, uSkyMix) < .5 && uPaper.a < .999) discard;
  #endif
  gl_FragColor = vec4(mix(finish(both(a, b) / uExposure), uPaper.rgb, uPaper.a), 1.);
}`,cp=`
vec3 fromOcta(vec2 e) { vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x < 0. ? -1. : 1., n.y < 0. ? -1. : 1.); return normalize(n); }
vec3 e9(uint v) { return vec3(float(v & 511u), float((v >> 9) & 511u), float((v >> 18) & 511u)) * exp2(float(int(v >> 27)) - 24.); }
`});function up(s){let t=[],e=new F,i=new F,n=new F,r=new F;for(let a of s){let{position:o,rm:l,slot:c}=a.geometry.attributes,h=a.geometry.index;for(let u=0;u<h.count;u+=3){let[d,p,g]=[0,1,2].map(b=>h.getX(u+b));if(e.fromBufferAttribute(o,d).applyMatrix4(a.matrixWorld),i.fromBufferAttribute(o,p).applyMatrix4(a.matrixWorld),n.fromBufferAttribute(o,g).applyMatrix4(a.matrixWorld),r.crossVectors(i.clone().sub(e),n.clone().sub(e)),r.length()<.02||r.length()<Qy*Math.max(e.distanceTo(i),i.distanceTo(n),n.distanceTo(e))||(r.normalize(),Math.abs(r.y)>.02))continue;(r.x<-.7||r.x<.7&&r.z<0)&&r.negate();let x=r.x*e.x+r.z*e.z,m=Math.floor(c.getX(d)/64+.001)-1,f=Math.round(l.getX(d)*(l.normalized?255:1)),v=t.find(b=>b.n[0]*r.x+b.n[1]*r.z>.9995&&Math.abs(b.d-x)<.03&&b.silver===(f===3)&&b.mover===m);v||t.push(v={n:[r.x,r.z],d:x,silver:f===3,mover:m,parts:[]});let S=[e,i,n].map(b=>b.z*v.n[0]-b.x*v.n[1]),M=[e.y,i.y,n.y];v.parts.push([Math.min(...S),Math.max(...S),Math.min(...M),Math.max(...M),f])}}return t.flatMap(({n:a,d:o,silver:l,mover:c,parts:h})=>{let u=[];h.sort((d,p)=>d[0]-p[0]);for(let[d,p,g,x,m]of h){let f=u.at(-1);f&&d<f.b+1.2?(f.b=Math.max(f.b,p),f.y0=Math.min(f.y0,g),f.y1=Math.max(f.y1,x),f.outside&&=m===2):u.push({n:a,d:o,silver:l,mover:c,a:d,b:p,y0:g,y1:x,outside:m===2,rests:!0})}for(let d of u)c>=0&&(d.ends=[d.a,d.b].map(p=>[a[0]*o-a[1]*p,a[1]*o+a[0]*p]));return u})}var Xe,hr,nu,Zl,Zy,Jy,Ky,jy,hp,Qy,tM,eM,Jl,dp,su=Ae(()=>{mi();$n();Xe=[],hr=new Bt,nu=(...s)=>new Yt(...s),Zl=.0012,Zy=2.5,Jy=8,Ky=[238,114e4],jy=[8,8e4],hp=[20,9e4],Qy=.045,tM=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),eM=s=>.08+.92*(1-s)**5;Jl=class{constructor(t,e,i=e){this.planes=t,this.layer=e,this.coarse=i,this.camera=new Le,this.camera.matrixAutoUpdate=this.camera.matrixWorldAutoUpdate=!1,this.camera.layers.set(e),this.size=new it,this.slots=Array.from({length:Mn},(n,r)=>({i:r,plane:null,own:0,hold:0,out:!1,cost:hp,drawn:!1,weight:0,side:1,target:null})),this.dark=0,this.turn=0,this.limits={cap:Ky,back:jy,guess:hp,more:Zy}}#e(t,e,i){return new F(t.n[0]*t.d-t.n[1]*e,i,t.n[1]*t.d+t.n[0]*e)}moved(t,e,i){let n=e.elements;for(let r of this.planes)if(r.mover===t){let[[a,o],[l,c]]=r.ends.map(([d,p])=>[n[0]*d+n[8]*p+n[12],n[2]*d+n[10]*p+n[14]]),h=Math.hypot(l-a,c-o),u=[(c-o)/h,(a-l)/h];Object.assign(r,{n:u,d:u[0]*a+u[1]*o,a:o*u[0]-a*u[1],b:c*u[0]-l*u[1],rests:i})}}choose(t,e){let i=t.matrixWorld.elements,n=i[12],r=i[13],a=i[14],o=[];hr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let l=hr.elements;for(let c of this.planes){if(!c.rests)continue;let h=Math.abs(c.n[0]*n+c.n[1]*a-c.d);if(h<.03)continue;let u=0,d=Math.min(24,Math.max(2,Math.ceil((c.b-c.a)/.5))),p=(c.b-c.a)/d,g=(c.y1-c.y0)/3;for(let x=0;x<d;x++){let m=0,f=c.a+p*(x+.5);Xe[0]=c.n[0]*c.d-c.n[1]*f,Xe[2]=c.n[1]*c.d+c.n[0]*f;for(let v=0;v<3;v++){Xe[1]=c.y0+g*(v+.5);let S=l[3]*Xe[0]+l[7]*Xe[1]+l[11]*Xe[2]+l[15];if(S<.05||Math.abs(l[0]*Xe[0]+l[4]*Xe[1]+l[8]*Xe[2]+l[12])>S*1.1||Math.abs(l[1]*Xe[0]+l[5]*Xe[1]+l[9]*Xe[2]+l[13])>S*1.1)continue;let M=(Xe[0]-n)**2+(Xe[1]-r)**2+(Xe[2]-a)**2,b=h/Math.sqrt(M);m+=(c.silver?.9:eM(b))*b*p*g/Math.max(M,.05)}if(m){let v=Math.abs(c.n[1])*p/2+.01,S=Math.abs(c.n[0])*p/2+.01;e.sees([Xe[0]-v,Xe[2]-S,Xe[0]+v,Xe[2]+S])&&(u+=m)}}c.outside&&(u*=.12+.88*this.dark),u>Zl&&o.push([u,c])}return o.sort((c,h)=>h[1].silver-c[1].silver||h[0]-c[0])}aim(t,e,i,n=Mn,r=null){let a=this.choose(t,e),o=this.limits,l=++this.turn,c=this.slots.slice(0,n),h=new Map(a.map(([f,v])=>[v,v.silver?f*50:f])),u=f=>f.silver?1:tM((h.get(f)/Zl-1)/2);for(let f of h.keys())f.seen!==l-1&&(f.since=l),f.seen=l;for(let f of this.planes)f.rests||(f.seen=l);let d=f=>(Object.assign(f,{plane:null,hold:0,out:!1,own:0}),!0),p=f=>(f.out=!0,(i>1||f.own*f.hold*(h.get(f.plane)||0)<=Zl*2)&&d(f));for(let f of c)if(f.plane){let v=f.plane;if(h.has(v))f.own=u(v);else if(v.rests||!f.hold){d(f);continue}else f.out=!0;f.out&&!f.hold&&d(f)}let g=(f,v,S)=>!r||[0,1].every(M=>c.reduce((b,y)=>b+(y.plane&&!v.includes(y)?y.cost[M]:0),r[M]+f[M])<=o.cap[M]-S*o.back[M]),x=()=>c.filter(f=>f.plane&&!f.out).sort((f,v)=>h.get(f.plane)-h.get(v.plane));for(let f=x();f.length&&!g([0,0],c.filter(v=>v.out),0);f=x())p(f[0]);for(let f of h.keys()){if(u(f)<.02||c.some(w=>w.plane===f))continue;let v=f.cost||o.guess,S=x().filter(w=>h.get(w.plane)*o.more<h.get(f)),M=c.filter(w=>w.out),b=()=>c.some(w=>!w.plane||M.includes(w))&&g(v,M,1),y=[];for(;!b()&&S.length;){let w=S.shift();M.push(w),y.push(w)}if(!b())continue;y.forEach(p);let _=c.find(w=>!w.plane);_&&g(v,[],1)&&Object.assign(_,{plane:f,own:u(f),out:!1,cost:v,hold:i>1||l-f.since<=Jy||u(f)*h.get(f)<=Zl*2?1:0})}let m=!1;for(let f of this.slots){let v=f.plane&&!f.out?1:0;f.plane&&(f.hold=Math.min(1,Math.max(0,f.hold+(f.out?-3:.8)*i))),f.plane&&f.hold!==v&&(m=!0),f.weight=f.plane?f.own*f.hold:0,this.#t(f)}return m}off(){for(let t of this.slots)Object.assign(t,{plane:null,hold:0,out:!1,own:0,weight:0,drawn:!1}),this.#t(t)}#t(t){let e=yt.uPanePlane.value[t.i];t.plane?e.set(t.plane.n[0],t.plane.n[1],t.plane.d,t.weight):e.w=0}draw(t,e,i,n,r,a){t.drawn=!1;let o=t.plane,l=n.matrixWorld,c=l.elements,h=Math.sign(o.n[0]*c[12]+o.n[1]*c[14]-o.d)||1,[u,d]=o.n,p=this.camera,g=p.projectionMatrix,x=g.elements;hr.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let m=[[o.a,o.y0],[o.b,o.y0],[o.b,o.y1],[o.a,o.y1]].map(([q,G])=>nu(...this.#e(o,q,G),1).applyMatrix4(hr)),f=.02;if(m=m.flatMap((q,G)=>{let I=m[(G+1)%4],Z=q.w>f?[q]:[];return q.w>f!=I.w>f&&Z.push(q.clone().lerp(I,(f-q.w)/(I.w-q.w))),Z}),!m.length)return!1;let v=[Math.min(...m.map(q=>q.x/q.w)),Math.min(...m.map(q=>q.y/q.w)),Math.max(...m.map(q=>q.x/q.w)),Math.max(...m.map(q=>q.y/q.w))].map(q=>Math.min(1,Math.max(-1,q)));if(v[2]-v[0]<.004||v[3]-v[1]<.004)return!1;e.getDrawingBufferSize(this.size),r===1&&v.forEach((q,G)=>{let I=G%2?this.size.y:this.size.x;v[G]=(G<2?Math.floor:Math.ceil)((q+1)/2*I)/I*2-1});let S=Math.max(16,Math.ceil((v[2]-v[0])/2*this.size.x*r-.001)),M=Math.max(16,Math.ceil((v[3]-v[1])/2*this.size.y*r-.001)),b=Math.ceil(S/128)*128,y=Math.ceil(M/128)*128;t.target?(t.target.width<S||t.target.height<M)&&t.target.setSize(Math.max(b,t.target.width),Math.max(y,t.target.height)):t.target=new pe(b,y,{type:ge,samples:4,generateMipmaps:!1,minFilter:ne,magFilter:ne}),t.target.viewport.set(0,0,S,M),t.target.scissor.set(0,0,S,M),t.target.scissorTest=!0,p.matrixWorld.set(1-2*u*u,0,-2*u*d,2*u*o.d,0,1,0,0,-2*u*d,0,1-2*d*d,2*d*o.d,0,0,0,1).multiply(l).multiply(hr.makeScale(-1,1,1)),p.matrixWorldInverse.copy(p.matrixWorld).invert(),p.matrixWorld.decompose(p.position,p.quaternion,p.scale),g.copy(n.projectionMatrix),x[8]*=-1;let _=-v[2],w=-v[0],C=2/(w-_),R=2/(v[3]-v[1]);g.premultiply(hr.set(C,0,0,-C*(_+w)/2,0,R,0,-R*(v[1]+v[3])/2,0,0,1,0,0,0,0,1)),p.projectionMatrixInverse.copy(g).invert(),Object.assign(p,{fov:n.fov,aspect:n.aspect,near:n.near,far:n.far}),a(p,{n:o.n,d:o.d,side:h,silver:o.silver}),p.layers.set(o.silver?this.layer:this.coarse);let L=S/t.target.width/2,k=M/t.target.height/2;yt.uPaneMatrix.value[t.i].set(L,0,0,L,0,k,0,k,0,0,.5,.5,0,0,0,1).multiply(g).multiply(p.matrixWorldInverse),yt.uPaneEnd.value[t.i].set(2*L,2*k);let U=new Ke(new F(u*h,0,d*h),-(o.d*h+.004)).applyMatrix4(p.matrixWorldInverse),B=nu(U.normal.x,U.normal.y,U.normal.z,U.constant),z=nu((Math.sign(B.x)+x[8])/x[0],(Math.sign(B.y)+x[9])/x[5],-1,(1+x[10])/x[14]);B.multiplyScalar(2/B.dot(z)),x[2]=B.x,x[6]=B.y,x[10]=B.z+1,x[14]=B.w,p.projectionMatrixInverse.copy(g).invert();let $=e.getRenderTarget(),O=yt.uView.value;return yt.uView.value=-1,e.setRenderTarget(t.target),e.render(i,p),e.setRenderTarget($),yt.uView.value=O,yt.uPane.value[t.i]=t.target.texture,t.side=h,t.drawn=!0,!0}dispose(){for(let t of this.slots)t.target?.dispose()}},dp=`
uniform sampler2D uPane[${Mn}]; uniform mat4 uPaneMatrix[${Mn}]; uniform vec4 uPanePlane[${Mn}]; uniform vec2 uPaneEnd[${Mn}];
vec3 paneSoft(sampler2D m, vec2 t, vec2 end) { vec2 o = 1. / vec2(textureSize(m, 0)), a = o * .5, b = end - a, x = vec2(o.x * .5, 0.), y = vec2(0., o.y * .6); return .25 * (texture2D(m, clamp(t - x - y, a, b)).rgb + texture2D(m, clamp(t + x - y, a, b)).rgb + texture2D(m, clamp(t - x + y, a, b)).rgb + texture2D(m, clamp(t + x + y, a, b)).rgb); }   // thin lamps would break into dashes
vec3 paneLook(vec3 p, vec3 n, vec3 c) {
  vec4 q, s; vec2 t; vec3 e = p - cameraPosition;   // looked up where the line of sight meets the exact plane: corners are stored in steps of 1 to 2 mm, which bends the image at flat angles
  ${Array.from({length:Mn},(s,t)=>`q = uPanePlane[${t}]; if (q.w > 0. && abs(p.x * q.x + p.z * q.y - q.z) < .03 && abs(n.x * q.x + n.z * q.y) > .99) { s = uPaneMatrix[${t}] * vec4(cameraPosition + e * ((q.z - dot(q.xy, cameraPosition.xz)) / dot(q.xy, e.xz)), 1.); t = s.xy / s.w; if (min(t.x, t.y) >= 0. && t.x <= uPaneEnd[${t}].x && t.y <= uPaneEnd[${t}].y) c = mix(c, paneSoft(uPane[${t}], t, uPaneEnd[${t}]), q.w); }`).join(`
  `)}
  return c;
}`});function ru({cover:s=null,depth:t=!1}){let e={...ga,GLASS:""},i=pp(...mp,"uSkyA","uSkyB","uSkyGain","uSkyMix","uWindow","uPaper","uPane","uPaneMatrix","uPanePlane","uPaneEnd");e.VX=e.MOVER="",i.uMovers=yt.uMovers,s&&(e.COVER="",i.uCover={value:s});let n=new be({defines:e,uniforms:i,vertexShader:fp,fragmentShader:rM,clipping:!0,transparent:!0,depthWrite:!1,side:ze,toneMapped:!1});return n.forceSinglePass=!0,t&&(e.DEPTH="",n.colorWrite=!1,n.depthWrite=!0),n.blending=Ko,n.blendSrc=ms,n.blendDst=gs,n.blendSrcAlpha=jo,n.blendDstAlpha=ms,n}function au({form:s,set:t=null,unlit:e=!1,maps:i={},lights:n=null,mover:r=!1,mirror:a=null,taps:o=1}){let l={...ga},c=pp(...mp),h=s.includes("tex"),u=s.startsWith("seat");h&&(l.TEX="",Object.assign(c,{uNormal:{value:t.normal},uSpec:{value:t.spec},uMetal:{value:t.metal},uEmit:{value:t.emit||0}}),i.color&&(l.COLOR="",c.uColor={value:i.color}),i.nr&&(l.NR="",c.uNr={value:i.nr}),i.cover&&(l.COVER="",c.uCover={value:i.cover}),t.cut&&(l.CUT=""),t.kind==="leaf"&&(l.LEAF=""),t.kind==="screen"&&(l.SCREEN="")),n?(l.LM="",c.uLmDay={value:n.day},c.uLmLamps={value:n.lamps}):e?l.UNLIT=e.toFixed(2):l.VX="",u&&(l.SEAT="",c.uSeatLight=yt.uSeatLight),r&&(l.MOVER="",c.uMovers=yt.uMovers),a&&(l.FLOOR="",l.MIRROR_TAPS=o,Object.assign(c,a.uniforms));let d=t&&(t.cut||t.cover||t.kind==="leaf");d&&(l.TWO_SIDED="");let p=!d&&!u&&!a&&!e;p&&(l.BODY="");let g=new be({defines:l,uniforms:c,vertexShader:fp,fragmentShader:sM,clipping:!0,side:d||p?ze:tn,toneMapped:!1});return t?.cut&&(g.alphaToCoverage=!0),t?.cover&&(g.transparent=!0,g.forceSinglePass=!0),g}var fp,iM,nM,sM,pp,mp,ga,rM,gp=Ae(()=>{mi();$n();su();fp=`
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
${cp}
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
    int m = int(slot / 64. + 1e-3) - 1; float open = 0.; if (m >= 0) { vec4 a = texelFetch(uMovers, ivec2(0, m), 0), b = texelFetch(uMovers, ivec2(1, m), 0), c = texelFetch(uMovers, ivec2(2, m), 0); open = texelFetch(uMovers, ivec2(3, m), 0).x;   // glass: only the door leaves among the panes move
    p = vec4(dot(a, p), dot(b, p), dot(c, p), 1.); n = vec3(dot(a.xyz, n), dot(b.xyz, n), dot(c.xyz, n)); }
    #ifdef VX
      vLight = mix(e9(day), e9(day1), open) * uDay + mix(e9(lamps), e9(lamps1), open) * uLamps;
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
  #ifdef BODY                                        // dark backs lie 4 mm deeper: in thin things (a blind is 1 mm) back and front are nearer to each other than the depth can tell
    if (dot(n, cameraPosition - p.xyz) < 0.) { vec4 q = projectionMatrix * vec4(mvPosition.xyz * (1. + .004 / max(-mvPosition.z, .05)), 1.); gl_Position.z = q.z / q.w * gl_Position.w; }
  #endif
  #include <clipping_planes_vertex>
}`,iM=`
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
}`,nM=`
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
float sunHead(float y) { return smoothstep(2.53, 2.5, y); }`,sM=`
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
${Sn}${iu}${nM}
#ifdef FLOOR
${iM}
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
}`;pp=(...s)=>Object.fromEntries(s.map(t=>[t,yt[t]])),mp=["uDay","uLamps","uGlow","uExposure","uView","uDither","uLut","uRooms","uRoomPos","uRoomMin","uRoomMax","uGrow","uSunMap","uSunMatrix","uSunDir","uSunLight"],ga={ROOM_COUNT:1,ROOM_LEVELS:6},rM=`
varying vec3 vP, vN, vLight; varying vec2 vUv; varying vec4 vRm;
#ifdef COVER
  uniform sampler2D uCover;
#endif
uniform float uWindow;
${Sn}${iu}${$l}${dp}
vec3 look(float room, vec3 d, float lod) { if (room > 250.) return skyLook(vP, d, lod); int r = int(room + .5); float l; return roomLook(roomBox(vP, d, r, 0., l), lod, r); }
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
    float film = min(texture2D(uCover, vUv).r * 1.7, .93) * step(.5, vRm.a); if (film > 0.) { L = mix(L, .3 * vLight + 1.15 * look(there, -V, 1.8), film); T *= 1. - film; }      // satin film: only soft colours of the room behind come through
  #endif
  L *= there > 250. ? uWindow : .65; // inner panes: seen as through the polarising filter that interior photographers use. Windows: the sky is shown darker than it is, like a photographer's blended picture, so the room's image in the window pane goes down with it
  vec3 b1 = behind * .5, b2 = behind * 2., d1 = show(b1), d2 = show(b2), e1 = show(b1 * T + L), e2 = show(b2 * T + L); float k = clamp(dot((e2 - e1) / max(d2 - d1, vec3(1e-3)), vec3(.3, .4, .3)), 0., 1.);
  gl_FragColor = vec4(max(e1 - k * d1, 0.), 1. - k);
}`});async function vp(s){let t=await fetch(s);if(!t.ok)throw new Error(`${s}: ${t.status}`);let e=new Uint8Array(await t.arrayBuffer());return e[0]!==31||e[1]!==139?e:new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function ou(s,t,e,[i,n]){let r=i.BYTES_PER_ELEMENT,a=new i(e*n);for(let o=0;o<n;o++){let l=t+o*r*e,c=0;if(r===1)for(let h=0,u=o;h<e;h++,u+=n)a[u]=c=c+s[l+h]&255;else if(r===2)for(let h=0,u=o;h<e;h++,u+=n)a[u]=c=c+(s[l+h]|s[l+e+h]<<8)&65535;else for(let h=0,u=o;h<e;h++,u+=n)a[u]=c=c+(s[l+h]|s[l+e+h]<<8|s[l+2*e+h]<<16|s[l+3*e+h]<<24)|0}return a}function lu(s,t,e,i){let n=new ti,r={};for(let o in xp)o in t.at&&(r[o]=ou(s,t.at[o],t.v,xp[o]));let a=new Ks(r.pos,4);if(n.setAttribute("position",new Nn(a,3,0)),n.setAttribute("slot",new Nn(a,1,3)),n.setAttribute("nor",new Se(r.nor,2,!0)),r.uv){let o=new Float32Array(r.uv.length),l=t.uv||[1,1];for(let c=0;c<o.length;c++)o[c]=r.uv[c]/65535*l[c&1];n.setAttribute("uv",new Se(o,2))}r.tint&&n.setAttribute("tint",new Se(r.tint,4,!0)),r.rm&&n.setAttribute("rm",new Se(r.rm,4)),r.uv1&&n.setAttribute("uvLight",new Se(r.uv1,2,!0));for(let o of["day","lamps","day1","lamps1","pid"])if(r[o]){let l=new Se(r[o],1);l.gpuType=Wn,n.setAttribute(o,l)}return n.setIndex(new Se(ou(s,t.at.index,t.i,[t.wide?Uint32Array:Uint16Array,1]),1)),t.box&&(n.boundingSphere=aM(t.box,e,i)),n}function cu(s){let t=new ti,e=s.map(u=>u.attributes.position.count),i=e.reduce((u,d)=>u+d,0),n=s.reduce((u,d)=>u+d.index.count,0),r=(u,d)=>{let p=new u[0].constructor(i*d),g=0;for(let x of u)p.set(x,g),g+=x.length;return p},a=new Ks(r(s.map(u=>u.attributes.position.data.array),4),4);t.setAttribute("position",new Nn(a,3,0)),t.setAttribute("slot",new Nn(a,1,3));for(let u in s[0].attributes)if(u!=="position"&&u!=="slot"){let d=s[0].attributes[u],p=new Se(r(s.map(g=>g.attributes[u].array),d.itemSize),d.itemSize,d.normalized);p.gpuType=d.gpuType,t.setAttribute(u,p)}let o=new(i>65535?Uint32Array:Uint16Array)(n),l=[],c=0,h=0;return s.forEach((u,d)=>{l.push(c);let p=u.index.array;for(let g=0;g<p.length;g++)o[c++]=p[g]+h;h+=e[d]}),t.setIndex(new Se(o,1)),{geometry:t,first:l}}function _p(s,t,e,i,n,r){let a=s.attributes.position,o=s.index.array,l=new Map;for(let h=t;h<t+e;h+=3){let u=1e9,d=1e9,p=-1e9,g=-1e9;for(let v=0;v<3;v++){let S=a.getX(o[h+v])*n+i[0],M=a.getZ(o[h+v])*n+i[2];S<u&&(u=S),S>p&&(p=S),M<d&&(d=M),M>g&&(g=M)}let x=Math.floor((u+p)/2/r)*1e3+Math.floor((d+g)/2/r),m=l.get(x);m||l.set(x,m={list:[],rect:[1e9,1e9,-1e9,-1e9]}),m.list.push(o[h],o[h+1],o[h+2]);let f=m.rect;u<f[0]&&(f[0]=u),d<f[1]&&(f[1]=d),p>f[2]&&(f[2]=p),g>f[3]&&(f[3]=g)}let c=t;return[...l.values()].map(({list:h,rect:u})=>(o.set(h,c),c+=h.length,{range:[c-h.length,h.length],rect:u}))}async function Kl(s,{srgb:t=!1,half:e=!1,repeat:i=!0,anisotropy:n=8}={}){let r=await fetch(s);if(!r.ok)throw new Error(`${s}: ${r.status}`);let a=await r.arrayBuffer(),o={premultiplyAlpha:"none",colorSpaceConversion:"none"},l=new Blob([a],{type:oM[s.split(".").pop()]}),c=await createImageBitmap(l,o);if(e&&c.width>512){let u=await createImageBitmap(c,{...o,resizeWidth:c.width/2,resizeHeight:c.height/2,resizeQuality:"high"});c.close(),c=u}let h=new je(c);return h.flipY=!1,h.colorSpace=t?Je:Ti,h.wrapS=h.wrapT=i?Gs:gi,h.anisotropy=n,h.needsUpdate=!0,h.onUpdate=()=>{c.close(),h.onUpdate=null},h}function yp(s,{n:t,w:e,h:i,first:n,day:r,lamps:a}){let o=new Uint32Array(e*i*2),l=new Float32Array(1),c=new Uint32Array(l.buffer);[r,a].forEach(({at:u,top:d},p)=>{let[g,x,m]=u.map(v=>ou(s,v,t,[Uint8Array,1])),f=0;for(let v=0;v<t;v++){for(;v>=n[f+1];)f++;let S=(g[v]/255)**2*d[f],M=S*x[v]/64,b=S*m[v]/64,y=Math.max((S-.2126*M-.0722*b)/.7152,0),_=Math.max(M,y,b);if(_<1e-6)continue;l[0]=_;let w=Math.max((c[0]>>>23)-127,-16)+1,C=2**(9-w);Math.round(_*C)>511&&(w++,C/=2),o[p*e*i+v]=(w+15<<27|Math.round(b*C)<<18|Math.round(y*C)<<9|Math.round(M*C))>>>0}});let h=new Dn(o,e,i,2);return h.format=_s,h.type=vs,h.internalFormat="RGB9_E5",h.minFilter=h.magFilter=ue,h.needsUpdate=!0,h}var xp,aM,oM,Mp=Ae(()=>{mi();xp={pos:[Uint16Array,4],nor:[Int16Array,2],uv:[Uint16Array,2],tint:[Uint8Array,4],rm:[Uint8Array,4],uv1:[Uint16Array,2],day:[Uint32Array,1],lamps:[Uint32Array,1],day1:[Uint32Array,1],lamps1:[Uint32Array,1],pid:[Uint32Array,1]};aM=(s,t,e)=>{let i=new F(...s.slice(0,3)),n=new F(...s.slice(3)),r=new ji(i.clone().add(n).multiplyScalar(.5),i.distanceTo(n)/2);return r.center.sub(new F(...t)).divideScalar(e),r.radius/=e,r};oM={avif:"image/avif",webp:"image/webp",png:"image/png",jpg:"image/jpeg"}});var jl,Sp=Ae(()=>{mi();jl=class{constructor(t=Math.min(4,(navigator.hardwareConcurrency||4)-1)){this.next=0,this.jobs=new Map,this.id=0,this.pool=Array.from({length:Math.max(1,t)},()=>{let e=new Worker(new URL("./exr-worker.js",import.meta.url),{type:"module"});return e.onmessage=i=>{let n=this.jobs.get(i.data.id);this.jobs.delete(i.data.id),i.data.error?n.no(new Error(i.data.error)):n.ok(i.data)},e.onerror=i=>{for(let n of this.jobs.values())n.no(new Error(i.message||"worker failed"))},e})}decode(t,e=[]){let i=++this.id;return new Promise((n,r)=>{this.jobs.set(i,{ok:n,no:r}),this.pool[this.next++%this.pool.length].postMessage({id:i,...t},e)})}async load(t,{half:e=!1}={}){let i=await this.decode({url:new URL(t,location.href).href,half:e}),n=e?new Pi(i.data,i.width,i.height,ni,ge):new Pi(i.data,i.width,i.height,_s,vs);return n.minFilter=n.magFilter=ne,n.generateMipmaps=!1,n.flipY=!1,n.unpackAlignment=4,n.colorSpace=Ti,n.channel=1,n.needsUpdate=!0,n.userData={ms_parse:i.ms_parse,ms_pack:i.ms_pack,bytes:i.bytes},n.onUpdate=()=>{n.image.data=null,n.onUpdate=null},n}dispose(){this.pool.forEach(t=>t.terminate())}}});var Ql,bp=Ae(()=>{mi();$n();Ql=class{constructor({height:t=0,scale:e=.5,samples:i=0,layer:n=null,overscan:r=1.06,clipBias:a=.001,every:o=1}={}){Object.assign(this,{height:t,scale:e,samples:i,overscan:r,clipBias:a,every:o,enabled:!0,count:0,floors:null}),this.camera=new Le,this.camera.matrixAutoUpdate=this.camera.matrixWorldAutoUpdate=!1,n!==null&&this.camera.layers.set(n),this.raw=new pe(4,4,{type:ge,samples:i,generateMipmaps:!1,minFilter:ne,depthTexture:new di(4,4,ei)}),this.soft=new pe(4,4,{type:ge,depthBuffer:!1,generateMipmaps:!0,minFilter:zi,magFilter:ne}),this.uniforms={uMirror:{value:this.soft.texture},uMirrorMatrix:{value:new Bt},uMirrorInfo:{value:new Yt(1,1,0,t)}},this._inv=new Bt,this._size=new it,this._plane=new Ke,this._frustum=new Qi,this._m=new Bt,this._v=new Yt,this._q=new Yt,this.ring=new Pi(new Float32Array(2048),2048,1,Xn,ii),this._quad=new se(new Ve(2,2),new _n({glslVersion:sn,depthTest:!1,depthWrite:!1,uniforms:{r:{value:this.ring},to:this.uniforms.uMirrorMatrix,eye:{value:new F},ahead:{value:new F},f:{value:1},c:{value:this.raw.texture},d:{value:this.raw.depthTexture},inv:{value:this._inv},h:{value:t}},vertexShader:"in vec3 position; void main(){ gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:`precision highp float; uniform highp sampler2D c, d; uniform highp mat4 inv; uniform highp float h, f; uniform highp sampler2D r; uniform highp mat4 to; uniform highp vec3 eye, ahead; out highp vec4 o;
				float wall( vec2 v ){ float n = float( textureSize( r, 0 ).x ), k = atan( v.y, v.x ) / 6.283185307 * n - .5, a = floor( k ); int N = int( n ), i = int( a ); return mix( texelFetch( r, ivec2( ( i + N ) % N, 0 ), 0 ).r, texelFetch( r, ivec2( ( i + 1 + N ) % N, 0 ), 0 ).r, k - a ); }
				void main(){ ivec2 i = ivec2( gl_FragCoord.xy ); vec2 size = vec2( textureSize( d, 0 ) ); vec4 g = inv * vec4( gl_FragCoord.xy / size * 2. - 1., - 1., 1. ); vec3 v = g.xyz / g.w - eye; float l = length( v.xz ), s = wall( v.xz );
					if ( l * s > 1. && dot( v, ahead ) > 0. ) { float w = 1. / s; w -= 1.5 * w * w / ( f * ( h - eye.y ) ); vec4 q = to * vec4( eye.x + v.x / l * w, h, eye.z + v.z / l * w, 1. ); i = clamp( ivec2( q.xy / q.w * size ), ivec2( 0 ), ivec2( size ) - 1 ); } // behind the foot of a wall: the blur must not fetch what lies there, so the picture at the foot goes on
					float z = texelFetch( d, i, 0 ).r; vec4 p = inv * vec4( ( vec2( i ) + .5 ) / size * 2. - 1., z * 2. - 1., 1. );
					o = vec4( min( texelFetch( c, i, 0 ).rgb, vec3( 200. ) ), z < .999998 ? clamp( p.y / p.w - h, 0., 20. ) : 20. ); }`})),this._quad.frustumCulled=!1,this._scene=new Qe,this._scene.add(this._quad),this._cam=new fi}visible(t){return this.floors?(this._frustum.setFromProjectionMatrix(this._m.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.floors.some(e=>this._frustum.intersectsBox(e))):!0}update(t,e,i,n){let r=this.uniforms.uMirrorInfo.value;if(i.parent===null&&i.updateMatrixWorld(),!this.enabled||i.matrixWorld.elements[13]<=this.height||!this.visible(i))return r.z=0,this.count=0,!1;t.getDrawingBufferSize(this._size);let a=Math.max(16,Math.round(this._size.x*this.scale/16)*16),o=Math.max(16,Math.round(this._size.y*this.scale/16)*16);if((this.raw.width!==a||this.raw.height!==o)&&(this.raw.setSize(a,o),this.soft.setSize(a,o),this.count=0),this.count++%this.every&&r.z)return!1;let l=this.camera,c=l.projectionMatrix,h=this.height,u=c.elements;l.matrixWorld.set(1,0,0,0,0,-1,0,2*h,0,0,1,0,0,0,0,1).multiply(i.matrixWorld).multiply(this._m.makeScale(-1,1,1)),l.matrixWorldInverse.copy(l.matrixWorld).invert(),l.matrixWorld.decompose(l.position,l.quaternion,l.scale),c.copy(i.projectionMatrix),u[8]*=-1;for(let M of[0,8,5,9])u[M]/=this.overscan;this.uniforms.uMirrorMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(c).multiply(l.matrixWorldInverse),r.set(u[5]*o/2,Math.floor(Math.log2(Math.max(a,o))),1,h),this._plane.set(new F(0,1,0),-h).applyMatrix4(l.matrixWorldInverse);let d=this._v.set(this._plane.normal.x,this._plane.normal.y,this._plane.normal.z,this._plane.constant),p=this._q.set((Math.sign(d.x)+u[8])/u[0],(Math.sign(d.y)+u[9])/u[5],-1,(1+u[10])/u[14]);d.multiplyScalar(2/d.dot(p)),u[2]=d.x,u[6]=d.y,u[10]=d.z+1-this.clipBias,u[14]=d.w,l.projectionMatrixInverse.copy(c).invert(),this._inv.multiplyMatrices(l.matrixWorld,l.projectionMatrixInverse);let g=this._quad.material.uniforms,x=l.matrixWorld.elements,m=this.ring.image.data;g.eye.value.set(x[12],x[13],x[14]),g.ahead.value.set(-x[8],-x[9],-x[10]),g.f.value=r.x;for(let M=0;M<m.length;M++)m[M]=n&&n[M]>0&&n[M]<1e8?1/n[M]:0;this.ring.needsUpdate=!0;let f=t.getRenderTarget(),v=yt.uView.value,S=t.shadowMap.autoUpdate;return yt.uView.value=0,t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.raw),t.render(e,l),t.setRenderTarget(this.soft),t.render(this._scene,this._cam),t.setRenderTarget(f),yt.uView.value=v,t.shadowMap.autoUpdate=S,!0}get megabytes(){return this.raw.width*this.raw.height*(12+8*1.333+this.samples*12)/1048576}dispose(){this.raw.depthTexture.dispose(),this.raw.dispose(),this.soft.dispose(),this._quad.material.dispose(),this._quad.geometry.dispose()}}});function Tp(s,t){let e=s.attributes.position.count,i=s.attributes;i.uv||s.setAttribute("uv",new Se(new Float32Array(e*2),2));for(let r of["day","lamps","day1","lamps1"])if(!i[r]){let a=new Se(new Uint32Array(e),1);a.gpuType=Wn,s.setAttribute(r,a)}let n=i.rm.array.slice();for(let r=3;r<n.length;r+=4)n[r]=t?255:0;return s.setAttribute("rm",new Se(n,4)),s}function Ap(s,t,e,i,n,r){let{position:a,slot:o}=s.attributes,l=s.index.array,c=new l.constructor(l.length),h=[],u=0;return e.forEach((d,p)=>{let g=t[p],x=t[p+1]??l.length,m=new Map,f=new Map,v=M=>{let b=M;for(;m.get(b)!==b;)b=m.get(b);for(;m.get(M)!==b;){let y=m.get(M);m.set(M,b),M=y}return b};for(let M=g;M<x;M++){let b=l[M];if(m.has(b))continue;m.set(b,b);let y=`${a.getX(b)},${a.getY(b)},${a.getZ(b)}`;f.has(y)?m.set(b,v(f.get(y))):f.set(y,b)}for(let M=g;M<x;M+=3){let b=v(l[M]);m.set(v(l[M+1]),b),m.set(v(l[M+2]),b)}let S=new Map;for(let M=g;M<x;M+=3){let b=v(l[M]);S.has(b)||S.set(b,[]),S.get(b).push(M)}for(let M of S.values()){let b=u,y=[1e9,1e9,-1e9,-1e9],_=[];for(let I of M)for(let Z=0;Z<3;Z++){let J=c[u++]=l[I+Z],ct=a.getX(J)*r+n[0],X=a.getZ(J)*r+n[2];_.push([ct,X]),y[0]=Math.min(y[0],ct),y[1]=Math.min(y[1],X),y[2]=Math.max(y[2],ct),y[3]=Math.max(y[3],X)}let w=_[0],C=(I,Z)=>Math.hypot(I[0]-Z[0],I[1]-Z[1]),R=_.reduce((I,Z)=>C(Z,w)>C(I,w)?Z:I),L=_.reduce((I,Z)=>C(Z,R)>C(I,R)?Z:I),k=C(R,L),U=(L[1]-R[1])/k,B=(R[0]-L[0])/k,z=k>.1&&_.every(I=>Math.abs((I[0]-R[0])*U+(I[1]-R[1])*B)<tc),$=[(y[0]+y[2])/2,(y[1]+y[3])/2],O=Math.floor(o.getX(c[b])/64+.001)-1,q=z?[R,L]:[$,$],G=[y[0]-.01,y[1]-.01,y[2]+.01,y[3]+.01];if(O>=0){let I=i[O].box,Z=Math.hypot(I[3]-I[0],I[5]-I[2]);G=[I[0]-Z,I[2]-Z,I[3]+Z,I[5]+Z]}h.push({n:h.length,range:[b,u-b],rects:[G],mover:O,flat:z,striped:d.striped,echo:d.echo,shut:q,r:Math.hypot(y[2]-y[0],y[3]-y[1])/2,...Rp(q)})}}),s.index.array.set(c),s.index.needsUpdate=!0,h}function Cp(s,t,e){for(let i of s)i.mover===t&&Object.assign(i,Rp(i.shut.map(([n,r])=>[e[0]*n+e[8]*r+e[12],e[2]*n+e[10]*r+e[14]])))}function Ep(s,t,e,i){let n=t.nx*e+t.nz*i-t.d<0?-1:1,r=(t.nx*s.ax+t.nz*s.az-t.d)*n,a=(t.nx*s.bx+t.nz*s.bz-t.d)*n,o=Math.min(r,a),l=Math.max(r,a);return o>-tc?l<tc?2:1:l<tc?-1:0}function Pp(s,t,e){for(let a of s){let o=a.bx-a.ax,l=a.bz-a.az,c=o*o+l*l,h=c?Math.min(1,Math.max(0,((t-a.ax)*o+(e-a.az)*l)/c)):0;a.near=Math.hypot(a.ax+o*h-t,a.az+l*h-e),a.mid=Math.hypot((a.ax+a.bx)/2-t,(a.az+a.bz)/2-e);let u=Math.atan2(a.az-e,a.ax-t),d=a.flat?wp(Math.atan2(a.bz-e,a.bx-t)-u):0;a.way=u+d/2,a.half=a.flat?Math.abs(d)/2:Math.asin(Math.min(1,a.r/Math.max(a.mid,.001)))}s.sort((a,o)=>o.near-a.near||a.n-o.n);let i=new Uint8Array(s.length),n=[],r=a=>{i[a]=1;let o=s[a];for(let l=0;l<s.length;l++){let c=s[l];!i[l]&&Math.abs(wp(o.way-c.way))<o.half+c.half&&lM(o,c,t,e)>0&&r(l)}n.push(o)};for(let a=0;a<s.length;a++)i[a]||r(a);return n}var tc,wp,Rp,lM,Ip=Ae(()=>{mi();tc=.02,wp=s=>s-Math.PI*2*Math.round(s/(Math.PI*2));Rp=([[s,t],[e,i]])=>{let n=Math.hypot(e-s,i-t)||1,r=(i-t)/n,a=(s-e)/n;return{ax:s,az:t,bx:e,bz:i,nx:r,nz:a,d:r*s+a*t}};lM=(s,t,e,i)=>{if(!s.flat&&!t.flat)return t.mid-s.mid||t.n-s.n;let n=t.flat?Ep(s,t,e,i):0;return n?n===2?0:n:s.flat?-(Ep(t,s,e,i)%2):0}});var ec,Lp=Ae(()=>{mi();$n();ec=class{constructor(t,e,i,{size:n=256,near:r=.05,far:a=80,layer:o=null,array:l=!1,octSize:c=256}={}){this.renderer=t,this.scene=e,this.rooms=i,this.pmrem=new ar(t),this.cube=new Ms(n,{type:ge,generateMipmaps:!1,minFilter:ne}),this.camera=new Vn(r,a,this.cube),o!==null&&this.camera.layers.set(o),this.dirty=new Set(i.keys());let h=Math.max(256,n);this.one=this.pmrem.fromCubemap(this.cube.texture),this.before=()=>{},l&&this._initArray(c)}capture(t){let e=yt.uRooms.value;this.array&&e&&(yt.uRooms.value=this.array.next.texture),this.before(t);let i=this.rooms[t],n=yt.uView.value;yt.uView.value=0,this.camera.position.copy(i.position),this.camera.update(this.renderer,this.scene),yt.uView.value=n,this.pmrem.fromCubemap(this.cube.texture,this.one),this.array&&(this._copy(t),yt.uRooms.value=e,this.way.has(t)||this.way.set(t,0)),this.dirty.delete(t)}captureAll(t=2){for(let e=0;e<t;e++)this.rooms.forEach((i,n)=>this.capture(n));this.again=0,this.fade(99)}invalidate(t=1){this.rooms.forEach((e,i)=>this.dirty.add(i)),this.again=t-1}update(t,e){if(!this.dirty.size)return!1;let i=n=>{let r=this.rooms[n];return Math.hypot(Math.max(r.min.x-t,t-r.max.x,0),Math.max(r.min.z-e,e-r.max.z,0))};return this.capture([...this.dirty].reduce((n,r)=>i(r)<i(n)?r:n)),!this.dirty.size&&this.again>0&&this.invalidate(this.again),!0}fade(t,e=1.1){if(!this.way.size)return!1;let i=this.array,n=this.renderer,r=n.getRenderTarget(),a=n.autoClear,o=this._mix.material.uniforms,l=c=>c*c*(3-2*c);n.autoClear=!1,o.next.value=i.next.texture;for(let[c,h]of this.way){let u=Math.min(1,h+t/e);o.layer.value=c,o.share.value=u>=1?1:(l(u)-l(h))/(1-l(h));for(let d=0;d<i.levels;d++)o.level.value=d,n.setRenderTarget(i.target,c,d),n.render(this._mixScene,this._octCam);u>=1?this.way.delete(c):this.way.set(c,u)}return n.setRenderTarget(r),n.autoClear=a,!0}_initArray(t){let e=Math.log2(Math.max(256,this.cube.width))-2,i=()=>{let a=new Fr(t,t,this.rooms.length,{type:ge,depthBuffer:!1,minFilter:zi,magFilter:ne});a.texture.generateMipmaps=!1;for(let o=0;o<e;o++)a.texture.mipmaps.push({width:t>>o,height:t>>o});return a},n=i(),r=i();this.way=new Map,this.again=0,this._mix=new se(new Ve(2,2),new _n({glslVersion:sn,depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{next:{value:null},layer:{value:0},level:{value:0},share:{value:1}},vertexShader:"in vec3 position; void main(){ gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:"precision highp float; uniform highp sampler2DArray next; uniform int layer, level; uniform float share; out vec4 o; void main(){ o = vec4( texelFetch( next, ivec3( ivec2( gl_FragCoord.xy ), layer ), level ).rgb, share ); }"})),this._mix.frustumCulled=!1,this._mixScene=new Qe,this._mixScene.add(this._mix),this.array={target:n,next:r,texture:n.texture,size:t,levels:e,rooms:this.rooms},this._oct=new se(new Ve(2,2),new _n({glslVersion:sn,depthTest:!1,depthWrite:!1,uniforms:{env:{value:null},lod:{value:0},size:{value:0}},vertexShader:"in vec3 position; void main(){ gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:`precision highp float; uniform samplerCube env; uniform float lod, size; out vec4 o;
				void main(){ vec2 e = ( gl_FragCoord.xy - 1. )/( size - 2. )*2. - 1.;                       // one texel border holds the wrapped neighbour
					if( abs( e.x ) > 1. ) e = vec2( sign( e.x )*2. - e.x, -e.y ); if( abs( e.y ) > 1. ) e = vec2( -e.x, sign( e.y )*2. - e.y );
					vec3 d = vec3( e.x, 1. - abs( e.x ) - abs( e.y ), e.y ); if( d.y < 0. ) d.xz = ( 1. - abs( d.zx ) )*vec2( d.x < 0. ? -1. : 1., d.z < 0. ? -1. : 1. );
					o = vec4( textureLod( env, normalize( d ), lod ).rgb, 1. ); }`})),this._oct.frustumCulled=!1,this._octScene=new Qe,this._octScene.add(this._oct),this._octCam=new fi}_copy(t){let e=this._oct.material.uniforms,i=this.array,n=this.renderer,r=n.getRenderTarget();e.env.value=this.one.texture;for(let a=0;a<i.levels;a++)e.lod.value=a,e.size.value=i.size>>a,n.setRenderTarget(i.next,t,a),n.render(this._octScene,this._octCam);n.setRenderTarget(r)}dispose(){this.cube.dispose(),this.pmrem.dispose(),this.one.dispose(),this.array?.target.dispose(),this.array?.next.dispose()}}});var cM,hu,ic,Dp=Ae(()=>{mi();$n();cM=2**24,hu=[2.52,3.42],ic=class{constructor(t,e,{dir:i,light:n,solid:r=[]},a,o,l=!1){this.renderer=t,this.scene=e,this.light=new F(...n);let c=this.dir=new F(...i).normalize(),h=this.camera=new ds(-1,1,1,-1,0,1),u=a.getCenter(new F),d=new He,p=new F;h.position.copy(u).addScaledVector(c,40),h.lookAt(u),h.updateMatrixWorld(!0);for(let y=0;y<8;y++)d.expandByPoint(p.set(y&1?a.max.x:a.min.x,y&2?a.max.y:a.min.y,y&4?a.max.z:a.min.z).applyMatrix4(h.matrixWorldInverse));Object.assign(h,{left:d.min.x-.1,right:d.max.x+.1,bottom:d.min.y-.1,top:d.max.y+.1,near:-d.max.z-1,far:-d.min.z+1}),h.updateProjectionMatrix();let g=h.right-h.left,x=h.top-h.bottom,m=Math.max(Math.sqrt(g*x/cM)*(l?2:1),Math.max(g,x)/t.capabilities.maxTextureSize),f=Math.floor(g/m),v=Math.floor(x/m),S=new di(f,v,ei);S.compareFunction=fa,S.minFilter=S.magFilter=ne,this.target=new pe(f,v,{format:Xn,type:li,generateMipmaps:!1,minFilter:ue,magFilter:ue,depthTexture:S,stencilBuffer:!1}),yt.uSunMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(h.projectionMatrix).multiply(h.matrixWorldInverse),yt.uSunDir.value.copy(c);let M=(y,_,w)=>new hs(y.map(C=>new Ii(C.map(R=>new it(R[0],R[1])))),{depth:w-_,bevelEnabled:!1}).rotateX(Math.PI/2),b=M(o,...hu);this.roof=new se(b,new Fn({side:ze,colorWrite:!1})),this.roof.position.y=hu[1],r.length&&this.roof.add(new se(M(r.map(([y,_,w,C])=>[[y,_],[w,_],[w,C],[y,C]]),-.05,hu[1]),this.roof.material)),this.roof.updateMatrixWorld(),this.roof.visible=!1,e.add(this.roof)}draw(){let t=this.renderer,e=t.getContext(),i=e.enable,n=t.getRenderTarget();yt.uSunMap.value=null,this.roof.visible=!0,e.disable(e.CULL_FACE),e.enable=r=>{r!==e.CULL_FACE&&i.call(e,r)};try{t.setRenderTarget(this.target),t.clear(),t.render(this.scene,this.camera)}finally{delete e.enable,e.enable=i,t.resetState(),t.setRenderTarget(n),this.roof.visible=!1,yt.uSunMap.value=this.target.depthTexture}}strength(t){yt.uSunLight.value.copy(this.light).multiplyScalar(t)}dispose(){this.target.dispose(),this.target.depthTexture.dispose()}}});var hM,nc,Np=Ae(()=>{hM=Array.from({length:27},(s,t)=>(1-((t-13)/14)**2)**2),nc=class{constructor(t,e,i,n,r,a,o){Object.assign(this,{g:t,nx:e,nz:i,x0:n,z0:r,per:a,rooms:o,maps:{}})}#e(t){let{g:e,nx:i,nz:n,rooms:r}=this,a=Float32Array.from(e,p=>p<0?0:1),o=Float32Array.from(e,p=>p<0?0:r[p].ev[t]),l=(p,g,x,m,f)=>{let v=new Float32Array(p.length);for(let S=0;S<x;S++)for(let M=0;M<g;M++){let b=0;for(let y=-13;y<=13;y++)M+y>=0&&M+y<g&&(b+=hM[y+13]*p[S*f+(M+y)*m]);v[S*f+M*m]=b}return v},c=p=>l(l(p,i,n,1,i),n,i,i,1),h=c(o),u=c(a),d=o.reduce((p,g)=>p+g,0)/a.reduce((p,g)=>p+g,0);return h.map((p,g)=>u[g]>1e-4?p/u[g]:d)}at(t,e,i){let n=this.maps[t]??=this.#e(t),{nx:r,nz:a}=this,o=(x,m)=>Math.min(Math.max(x*this.per-.5,0),m-1.001),l=o(e-this.x0,r),c=o(i-this.z0,a),h=Math.floor(l),u=Math.floor(c),d=l-h,p=c-u,g=u*r+h;return(n[g]*(1-d)+n[g+1]*d)*(1-p)+(n[g+r]*(1-d)+n[g+r+1]*d)*p}}});var bs,bn,Up,xa,Fp,Op=Ae(()=>{mi();bs=Math.PI*2,bn=new F,Up=new Bt,xa=class{constructor(t,{bins:e=2048,eps:i=.05,grow:n=.001}={}){this.walls=t.map(r=>[r[0]-n,r[1]-n,r[2]+n,r[3]+n]),this.n=e,this.eps=i,this.depth=new Float32Array(e),this.x=0,this.z=0,this.ux=new Float32Array(e),this.uz=new Float32Array(e);for(let r=0;r<e;r++){let a=(r+.5)/e*bs;this.ux[r]=Math.cos(a),this.uz[r]=Math.sin(a)}}look(t,e=0,i=0){let{depth:n,n:r}=this;if(t){t.updateMatrixWorld();let a=t.matrixWorld.elements;this.x=a[12],this.z=a[14],Up.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse);let o=Math.atan2(-a[10],-a[8]),l=0,c=0;for(let[d,p]of[[-1,-1],[1,-1],[-1,1],[1,1]]){bn.set(d,p,.5).applyMatrix4(Up);let g=Math.atan2(bn.z-this.z,bn.x-this.x)-o;g-=Math.round(g/bs)*bs,l=Math.min(l,g),c=Math.max(c,g)}bn.set(0,a[9]<0?1:-1,0).transformDirection(t.matrixWorldInverse);let h=Math.tan(t.fov*Math.PI/360)/t.zoom;if(bn.z<-1e-6&&Math.abs(bn.y/bn.z)<h&&Math.abs(bn.x/bn.z)<h*t.aspect||c-l>Math.PI)n.fill(1e9);else{n.fill(0);let d=Math.floor((o+l)/bs*r)-1,p=Math.ceil((o+c)/bs*r)+1;for(let g=d;g<=p;g++)n[(g%r+r)%r]=1e9}}else this.x=e,this.z=i,n.fill(1e9);for(let a of this.walls)this.#e(a,!0);return this}before(t,e){let i=this.walls,{n:[n,r],d:a,side:o}=e,l=(c,h)=>o*(n*c+r*h-a);return this.walls=i.map(c=>{let h=[l(c[0],c[1]),l(c[2],c[1]),l(c[2],c[3]),l(c[0],c[3])];if(Math.max(...h)<.005)return null;if(Math.min(...h)>=0)return c;let u=c.slice();if(Math.abs(n)>.999)u[o*n>0?0:2]=a*n;else if(Math.abs(r)>.999)u[o*r>0?1:3]=a*r;else return null;return u}).filter(Boolean),this.look(t),this.walls=i,this}sees(t){return this.#e(t,!1)}#e([t,e,i,n],r){let{x:a,z:o}=this,l=r?0:.05;return a>t-l&&a<i+l&&o>e-l&&o<n+l?!r:a<=t&&this.#t(t,e,t,n,r)||a>=i&&this.#t(i,e,i,n,r)||o<=e&&this.#t(t,e,i,e,r)||o>=n&&this.#t(t,n,i,n,r)}#t(t,e,i,n,r){let{depth:a,ux:o,uz:l,n:c,eps:h}=this;t-=this.x,e-=this.z,i-=this.x,n-=this.z;let u=Math.atan2(e,t)/bs*c,d=Math.atan2(n,i)/bs*c;if(d-=Math.round((d-u)/c)*c,d<u){let v=u;u=d,d=v}let p=n-e,g=t-i,x=p*t+g*e,m=Math.ceil(u-.5),f=Math.floor(d-.5);for(let v=m;v<=f;v++){let S=(v%c+c)%c;if(a[S]===0)continue;let M=x/(p*o[S]+g*l[S]);if(r)M>0&&M<a[S]&&(a[S]=M);else if(M<a[S]+h)return!0}if(!r){let v=Math.min(Math.hypot(t,e),Math.hypot(i,n));for(let S of[m-1,f+1]){let M=(S%c+c)%c;if(a[M]>0&&v<a[M]+h)return!0}}return!1}apply(t){for(let e of t)e.object.visible=this.any(e)}any(t){let e=t.rects;if(e.length===1)return this.sees(e[0]);if(t.all||=[Math.min(...e.map(i=>i[0])),Math.min(...e.map(i=>i[1])),Math.max(...e.map(i=>i[2])),Math.max(...e.map(i=>i[3]))],!this.sees(t.all))return!1;for(let i=0;i<e.length;i++)if(this.sees(e[i]))return!0;return!1}instances(t,e){let i=t.userData.all||={matrix:t.instanceMatrix.array.slice(),key:""},n=[];for(let o=0;o<e.length;o++)this.sees(e[o])&&n.push(o);let r=n.join();if(t.visible=n.length>0,r===i.key)return;i.key=r,t.count=n.length;let a=t.geometry.attributes.bakeSlot;n.forEach((o,l)=>{t.instanceMatrix.array.set(i.matrix.subarray(o*16,o*16+16),l*16),a&&(a.array[l]=o)}),t.instanceMatrix.needsUpdate=!0,a&&(a.needsUpdate=!0)}},Fp=(s,{n:[t,e],d:i,side:n})=>n*(t*(n*t>0?s[2]:s[0])+e*(n*e>0?s[3]:s[1])-i)>.003});async function zp(s=20){let t=[],e=0;for(let i=0;i<=s;i++){let n=await new Promise(requestAnimationFrame);i&&t.push(n-e),e=n}return Bp(t,.5)}var Bp,sc,kp=Ae(()=>{Bp=(s,t)=>{let e=[...s].sort((i,n)=>i-n);return e.length?e[Math.min(e.length-1,Math.floor(t*e.length))]:0};sc=class{constructor(t,{min:e=.75,max:i=1.5,slow:n=20,period:r=1e3/60,down:a=.3,up:o=.1,onChange:l=()=>{}}={}){let c=Math.min(devicePixelRatio,i);Object.assign(this,{ratio:c,slow:n,period:r,down:a,up:o,onChange:l,low:Math.min(1,e/c),scale:1,goal:1,cap:1,a:[],wait:60,bad:0,good:0,tried:null,raised:!1}),t.setPixelRatio(c),l(c)}tick(t){if(t>250){this.a.length=0;return}let e=this.goal-this.scale,i=Math.min(t,34)/1e3;if(e){this.scale+=Math.max(-this.down*i,Math.min(this.up*i,e)),this.onChange(this.ratio*this.scale),this.wait=12;return}if(this.wait-- >0||(this.a.push(t),this.a.length<24))return;let n=Bp(this.a,.75),r=this.tried;if(this.a.length=0,n>Math.max(this.slow,this.period*1.25)){if(this.good=0,++this.bad<2)return;if(this.bad=0,this.tried=null,r&&n>r.late*.9){this.period=n,this.goal=r.scale;return}this.raised&&(this.cap=this.scale*.95),this.raised=!1,this.scale>this.low&&(this.tried={late:n,scale:this.scale},this.goal=Math.max(this.low,this.scale*Math.max(.7,Math.sqrt(15/n))))}else this.bad=0,this.tried=null,++this.good%8===0&&(this.good>=150&&(this.cap=1,this.good=0),this.scale<this.cap&&(this.raised=!0,this.goal=Math.min(this.cap,this.scale*1.08)))}}});var uM,Hp,va,rc,ur,uu=Ae(()=>{mi();uM="void main() { gl_Position = vec4(position.xy, 0., 1.); }",Hp={depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:uM},va=[.1,.09,.07],rc=`
uniform sampler2D uGlowA, uGlowB; uniform vec3 uLens; // near glow, wide glow, darker corners
vec3 lens(vec3 c, vec2 uv, float ratio) {
  if (uLens.x + uLens.z <= 0.) return c; vec2 d = (uv - .5) * vec2(ratio, 1.) / length(vec2(ratio, 1.)) * 2.; float r2 = dot(d, d);
  vec3 g = texture2D(uGlowA, uv).rgb * uLens.x + texture2D(uGlowB, uv).rgb * uLens.y; return (1. - (1. - c) * (1. - min(g, vec3(1.)))) * (1. - uLens.z * r2 * r2);
}`,ur=class{constructor(t){this.R=t,this.cam=new fi,this.scene=new Qe,this.quad=new se(new Ve(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e=()=>new pe(4,4,{type:ge,minFilter:ne,magFilter:ne,generateMipmaps:!1,depthBuffer:!1});this.a=[e(),e()],this.b=[e(),e()],this.small=new be({...Hp,uniforms:{t:{value:null},s:{value:new it},low:{value:0}},fragmentShader:`uniform sampler2D t; uniform vec2 s; uniform float low;
      void main() { vec2 uv = gl_FragCoord.xy * s; vec3 sum = vec3(0.); for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) { vec3 c = clamp(texture2D(t, uv + (vec2(x, y) - 1.5) * .25 * s).rgb, 0., 1.); float m = max(c.r, max(c.g, c.b)); sum += c * smoothstep(low, 1., m); } gl_FragColor = vec4(sum / 16., 1.); }`}),this.soft=new be({...Hp,uniforms:{t:{value:null},d:{value:new it}},fragmentShader:`uniform sampler2D t; uniform vec2 d;
      void main() { vec2 uv = gl_FragCoord.xy / vec2(textureSize(t, 0)); vec3 sum = vec3(0.); float ws = 0.; for (int i = -6; i <= 6; i++) { float x = float(i), w = exp(-x * x / 12.); sum += texture2D(t, uv + d * x).rgb * w; ws += w; } gl_FragColor = vec4(sum / ws, 1.); }`}),this.uniforms={uGlowA:{value:this.a[0].texture},uGlowB:{value:this.b[0].texture},uLens:{value:new F(...va)}}}#e(t,e){this.quad.material=t,this.R.setRenderTarget(e),this.R.render(this.scene,this.cam)}#t(t,e,i,n,r){for(let l of e)(l.width!==n||l.height!==r)&&l.setSize(n,r);let a=this.small.uniforms,o=this.soft.uniforms;a.t.value=t,a.s.value.set(1/n,1/r),a.low.value=i,this.#e(this.small,e[0]),o.t.value=e[0].texture,o.d.value.set(1/n,0),this.#e(this.soft,e[1]),o.t.value=e[1].texture,o.d.value.set(0,1/r),this.#e(this.soft,e[0])}look(t,e,i){let n=this.R,r=n.autoClear,a=135,o=Math.round(a*e/i);n.autoClear=!1,this.#t(t,this.a,.78,o,a),this.#t(this.a[0].texture,this.b,0,o>>2,a>>2),n.setRenderTarget(null),n.autoClear=r}}});var dM,du,Vp,Gp,ac,Wp=Ae(()=>{mi();$n();uu();dM="void main() { gl_Position = vec4(position.xy, 0., 1.); }",du={depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:dM},Vp=(s,t)=>{let e=1,i=0;for(;s>0;)e/=t,i+=e*(s%t),s=Math.floor(s/t);return i},Gp=Array.from({length:16},(s,t)=>[Vp(t+1,2)-.5,Vp(t+1,3)-.5]),ac=class{constructor(t){this.R=t,this.i=0,this.n=0,this.valid=this.mixed=!1,this.tune={low:0,seq:Gp},this.before=new Bt,this.cam=new fi,this.scene=new Qe,this.quad=new se(new Ve(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e={type:ge,minFilter:ne,magFilter:ne,generateMipmaps:!1},i=new di(4,4,ei);this.one=new pe(4,4,{...e,samples:4,depthTexture:i}),this.two=[0,1].map(()=>new pe(4,4,{...e,count:2,depthBuffer:!1})),this.mix=new pe(4,4,{...e,depthBuffer:!1});for(let n of this.two)n.textures[1].minFilter=n.textures[1].magFilter=ue;this.join=new be({...du,glslVersion:sn,uniforms:{now:{value:this.one.texture},deep:{value:i},past:{value:null},facts:{value:null},back:{value:new Bt},jit:{value:new it},row:{value:new Yt},keep:{value:0},alive:{value:0},light:{value:0},ease:{value:0},walks:{value:0},part:{value:new it(4,4)},full:{value:new it(4,4)},fine:{value:0}},fragmentShader:`
      precision highp float; layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;   // o1: nearest and farthest distance around this point, how many pictures are in the mean, share of glass
      uniform sampler2D now, past; uniform highp sampler2D deep, facts; uniform highp mat4 back; uniform vec4 row; uniform vec2 jit, part, full; uniform float fine, keep, alive, ease, light, walks;
      vec3 yc(vec3 c) { return vec3(dot(c, vec3(.25, .5, .25)), dot(c, vec3(.5, 0., -.5)), dot(c, vec3(-.25, .5, -.25))); }
      vec3 rgb(vec3 c) { float t = c.x - c.z; return vec3(t + c.y, c.x + c.z, t - c.y); }
      float way(vec2 uv, float z) { return 1. / dot(row, vec4(uv * 2. - 1., z * 2. - 1., 1.)); }   // distance, also where the near plane is the slanted cut through the walls
      vec3 five(sampler2D t, vec2 p, vec2 within) { // Catmull-Rom with five reads, p in points: moving the past does not blur it, and a coarser picture (part of the drawing surface) is read between its points
        vec2 s = vec2(textureSize(t, 0)), c = floor(p - .5) + .5, f = p - c, w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w = w1 + w2, most = within - .5, a = clamp(c - 1., vec2(.5), most) / s, b = clamp(c + w2 / w, vec2(.5), most) / s, d = clamp(c + 2., vec2(.5), most) / s;
        float k0 = w.x * w0.y, k1 = w0.x * w.y, k2 = w.x * w.y, k3 = w3.x * w.y, k4 = w.x * w3.y;
        return (texture(t, vec2(b.x, a.y)).rgb * k0 + texture(t, vec2(a.x, b.y)).rgb * k1 + texture(t, b).rgb * k2 + texture(t, vec2(d.x, b.y)).rgb * k3 + texture(t, vec2(b.x, d.y)).rgb * k4) / (k0 + k1 + k2 + k3 + k4);
      }
      vec3 old(vec2 uv) { vec2 s = vec2(textureSize(past, 0)); return five(past, uv * s, s); }
      void main() {
        vec2 size = full, uv = gl_FragCoord.xy / size, spot = uv * part; ivec2 at = ivec2(spot), top = ivec2(part) - 1; vec2 off = vec2(at) + .5 - spot + jit; vec3 m = vec3(0.), q = vec3(0.), lo = vec3(9.), hi = vec3(-9.), sum = vec3(0.), mid = vec3(0.); float sw = 0., fast = 0., z = 1., y1 = 0., glass = 0., n = 0.;
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { ivec2 g = clamp(at + ivec2(x, y), ivec2(0), top); vec4 t = texelFetch(now, g, 0); vec3 c = yc(t.rgb); if (x == 0 && y == 0) mid = c; vec2 e = vec2(x, y) + off; float w = exp(-4. * dot(e, e)), h = texelFetch(deep, g, 0).r; sum += c * w; sw += w; m += c; q += c * c; lo = min(lo, c); hi = max(hi, c); z = min(z, h); y1 = max(y1, h); glass = max(glass, 1. - t.a); }
        float near = way(uv, z), far = way(uv, y1); vec4 p = back * vec4(uv * 2. - 1., z * 2. - 1., 1.); vec2 was = p.xy / p.w * .5 + .5; vec3 c = sum / sw; if (fine > 0.) { vec3 k = clamp(yc(five(now, spot - jit, part)), lo, hi); c = mix(c, k, fine); mid = mix(mid, k, fine); }
        if (keep > 0. && p.w > 0. && all(greaterThan(was, vec2(0.))) && all(lessThan(was, vec2(1.)))) {
          vec4 f = texelFetch(facts, clamp(ivec2(was * vec2(textureSize(facts, 0))), ivec2(0), textureSize(facts, 0) - 1), 0); float v = length((was - uv) * size), k = p.w, go = smoothstep(.02, .6, v);
          float same = 1. - smoothstep(.02, .05, abs(near * k / f.x - 1.)), edge = max(smoothstep(1.02, 1.06, far / near), smoothstep(1.02, 1.06, f.y / f.x));   // same: the nearest thing here was the nearest thing there too (p.w = distance then / distance now)
          float free = walks * (1. - same), lay = max(go, walks), young = walks * (1. - smoothstep(6., 16., f.z)); go = max(go, free);   // walks: the visitor moves. Far things hardly move in the picture then, but a frame or a leaf may just have left this place, its soft edge may still stand here for some pictures, and images in glass go their own way
          n = min(f.z, mix(MOST, mix(FRESH, mix(FEW, .7 * FEW, min(v / 12., 1.)), same), go)); m /= 9.; n = mix(n, min(n, 24.), alive); n = max(n, 16. * ease * (1. - go)); n = mix(n, min(n, 10.), light);   // light: the time of day changes, all pictures of the last moment count alike and the change stays even
          float hard = max(smoothstep(.02, .1, glass) * GLASS, max(1. - same, max(young, edge * EDGE)));   // hard: close to the new picture; else only what is far outside of its neighbourhood is pulled in
          vec3 h = yc(old(was)), s = sqrt(max(q / 9. - m * m, 0.)), a = mix(m - s * WIDE - .004, max(lo, m - s * NARROW), hard), b = mix(m + s * WIDE + .004, min(hi, m + s * NARROW), hard); vec3 was0 = h; float room = mix(.06, .012, max(1. - same, smoothstep(.01, .04, abs(glass - f.w)))); h = mix(mix(h, clamp(h, lo - room, hi + room), alive), clamp(h, min(a, b), max(a, b)), lay); n = mix(n, min(n, 2.), alive * (1. - go) * smoothstep(.0, .03, length(h - was0)));   // alive: a door, a lift or the daylight moves. Only where the past no longer fits it is given up, all else keeps still
          fast = min(v / 3., 1.);
          c = mix(mix(c, mid, min(n / 4., 1.) * (1. - go)), h, n / (n + 1.));
        }
        o0 = vec4(rgb(c), fast); o1 = vec4(near, far, n + 1., glass);
      }`,defines:{MOST:"60.",FEW:"3.",EDGE:"1.",WIDE:"2.5",NARROW:"1.25",GLASS:"1.",FRESH:"2."}}),this.blend=new be({...du,uniforms:{a:{value:null},b:{value:null},k:{value:0}},fragmentShader:"uniform sampler2D a, b; uniform float k; void main() { vec2 uv = gl_FragCoord.xy / vec2(textureSize(b, 0)); vec4 o = texture2D(a, uv); gl_FragColor = vec4(mix(o.rgb, texture2D(b, uv).rgb, k), o.a * (1. - k)); }"}),this.lens=new ur(t),this.show=new be({...du,uniforms:{...this.lens.uniforms,t:{value:null},uLut:yt.uLut,uExposure:yt.uExposure,uView:yt.uView,uDither:yt.uDither},fragmentShader:`uniform sampler2D t; ${Sn} ${rc} void main() {
      ivec2 at = ivec2(gl_FragCoord.xy), top = textureSize(t, 0) - 1; vec4 c = texelFetch(t, at, 0); // what moves has lost a little sharpness on the way: it gets it back here
      if (c.a > 0.) { vec3 n = texelFetch(t, max(at - ivec2(1, 0), ivec2(0)), 0).rgb, s = texelFetch(t, min(at + ivec2(1, 0), top), 0).rgb, w = texelFetch(t, max(at - ivec2(0, 1), ivec2(0)), 0).rgb, e = texelFetch(t, min(at + ivec2(0, 1), top), 0).rgb; c.rgb = clamp(c.rgb + (c.rgb - .25 * (n + s + w + e)) * SHARP * c.a, min(c.rgb, min(min(n, s), min(w, e))), max(c.rgb, max(max(n, s), max(w, e)))); }
      vec2 size = vec2(top + 1); gl_FragColor = vec4(lens(c.rgb, gl_FragCoord.xy / size, size.x / size.y) + noise(), 1.); }`,defines:{SHARP:".25"}})}#e(t,e){let i=this.R,n=i.autoClear;i.autoClear=!1,this.quad.material=t,i.setRenderTarget(e),i.render(this.scene,this.cam),i.setRenderTarget(null),i.autoClear=n}#t(t){this.plain||this.lens.look(t.texture,t.width,t.height),this.lens.uniforms.uLens.value.set(...this.plain?[0,0,0]:va),this.show.uniforms.t.value=t.texture,this.#e(this.show,null)}forget(){this.valid=!1}#h(t,e,i,n,r){let a=e.projectionMatrix.elements,o=this.a||=new Yt,l=this.b||=new Yt,c=0;for(let[h,u]of[[0,0],[.5,.5],[-.5,.5],[.5,-.5],[-.5,-.5]])o.set(h*i/a[0],u*i/a[5],-i,1).applyMatrix4(e.matrixWorld),l.copy(o).applyMatrix4(this.before),o.applyMatrix4(t),c=Math.max(c,Math.hypot((o.x/o.w-l.x/l.w)*n,(o.y/o.w-l.y/l.w)*r)/2);return c}walk(t,e,i=0,{P:n=e.projectionMatrix,far:r=4,plain:a=!1,ease:o=0,light:l=0,scale:c=1}={}){let{width:h,height:u}=this.R.domElement,d=this.join.uniforms,p=new Bt().multiplyMatrices(n,e.matrixWorldInverse),g=this.tune,x=this.valid?this.#h(p,e,r,h,u):0,m=Math.max(i,Math.min(x/1.5,1)),f=m>.5?g.seq:Gp,v=1+(g.low-1)*m,[S,M]=f[this.n++%f.length].map(k=>k*v);(this.one.width!==h||this.one.height!==u)&&this.one.setSize(h,u);let b=this.two[1-this.i];(b.width!==h||b.height!==u)&&b.setSize(h,u);let y=Math.max(1,Math.round(h*c)),_=Math.max(1,Math.round(u*c));this.one.viewport.set(0,0,y,_),d.part.value.set(y,_),d.full.value.set(h,u),d.fine.value=Math.min((1-c)/.1,1);let w=yt.uDither.value;yt.uDither.value=0,t(S,M,this.one),yt.uDither.value=w,d.past.value=this.mixed?this.mix.texture:this.two[this.i].textures[0],this.mixed=!1,d.facts.value=this.two[this.i].textures[1],d.alive.value=i,d.ease.value=o,d.light.value=l,d.back.value.copy(p).invert();let C=d.back.value.elements;d.row.value.set(C[3],C[7],C[11],C[15]),d.back.value.premultiply(this.before),d.jit.value.set(S,M);let R=this.valid?this.#h(p,e,1,h,u):0,L=Math.max(0,Math.min((R-.05)/.45,1));d.walks.value=L*L*(3-2*L),d.keep.value=this.valid?1:0,this.#e(this.join,b),this.i=1-this.i,this.before.copy(p),this.valid=!0,this.plain=a,this.#t(b)}rest(t,e){let i=this.mix,{width:n,height:r}=this.R.domElement;(i.width!==n||i.height!==r)&&i.setSize(n,r);let a=this.blend.uniforms;a.a.value=this.two[this.i].textures[0],a.b.value=t,a.k.value=this.valid?e:1,this.#e(this.blend,i),this.mixed=!0,this.#t(i)}}});var $p={};Aa($p,{Office:()=>mu});var Te,_a,dr,wn,En,Zn,ws,oc,Xp,qp,fr,lc,fM,pM,Yp,fu,pu,mu,Zp=Ae(()=>{mi();$n();gp();Mp();Sp();bp();su();Ip();Lp();Dp();Np();Op();kp();Wp();uu();Te=(...s)=>new F(...s),_a=2.695,dr=0,wn=1,En=2,Zn=3,ws=4,oc=18,Xp=4.5,qp=10,fr=s=>s*s*(3-2*s),lc=(s,t,e)=>Math.min(e,Math.max(t,s)),fM={desktop:{ratio:1.5,mirror:.5,taps:1,near:1.5,pane:.6,panes:7,anisotropy:8,still:16,steady:!0},film:{ratio:2,mirror:1,taps:3,near:99,pane:1,panes:7,anisotropy:16,still:32,live:!0},phone:{ratio:1.5,mirror:.34,taps:0,near:1,pane:.4,panes:1,anisotropy:4,still:16,small:!0,steady:!0}},pM={day:[1,1,1],sunset:[1.28,.95,.72],night:[.62,.92,1.5]},Yp=(s,t)=>{let e=1,i=0;for(;s>0;)e/=t,i+=e*(s%t),s=Math.floor(s/t);return i},fu=s=>[Yp(s+1,2)-.5,Yp(s+1,3)-.5],pu=(s,t,e)=>{let i=!1;for(let n=0,r=s.length-1;n<s.length;r=n++){let[a,o]=s[n],[l,c]=s[r];o>e!=c>e&&t<(l-a)*(e-o)/(c-o)+a&&(i=!i)}return i},mu=class{constructor(t,{data:e="data/",quality:i="auto"}={}){i==="auto"&&(i=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<820?"phone":"desktop"),Object.assign(this,{canvas:t,data:e,base:e,quality:i,Q:fM[i],time:"day",movers:[],listeners:{},across:84,planView:!1,grow:1,stats:{calls:0,triangles:0,ms:0,ratio:1}}),this.renderer=new or({canvas:t,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"}),this.renderer.info.autoReset=!1,this.renderer.autoClear=!0,this.renderer.outputColorSpace=as,this.scene=new Qe,this.scene.matrixWorldAutoUpdate=!1,this.camera=new Le(60,1,.05,400),this.camera.rotation.order="YXZ",this.eye=new Le,this.eye.matrixAutoUpdate=this.eye.matrixWorldAutoUpdate=!1,this.items=[],this.joins=[],this.covers=[],this.panes=[],this.clock={from:null,to:null,t:1,span:1},this.ev=null,this.still={n:0,key:""},this.at=Te(0,0,0)}on(t,e){return(this.listeners[t]||=[]).push(e),()=>{this.listeners[t]=this.listeners[t].filter(i=>i!==e)}}emit(t,e){for(let i of this.listeners[t]||[])i(e)}async load(t=()=>{}){let e=this.base,i=async y=>(await fetch(e+y)).json(),n=this.Q,r=0,a=1,o="plan",l=(y,_)=>{r+=y,o=_||o,t({loaded:Math.min(r,a),total:a,step:o})};l(0,"plan");let[c,h,u,d]=await Promise.all([i("scene.json"),i("plan.json"),i("sky/sky.json"),fetch(e+"view.bin").then(y=>y.arrayBuffer())]);this.model=c,this.plan=h,rp(d);let p=new Map;c.materials.forEach(y=>{for(let _ of["color","nr","cover"])y[_]&&p.set(y[_],{srgb:_==="color"})});let g=9e5,x=2e5,m=n.small?g/3:g;a=Object.values(c.files).reduce((y,_)=>y+_.packed,0)+c.zones.length*2*m+p.size*x+13e5;let f=c.rooms;ga.ROOM_COUNT=f.length,ga.ROOM_LEVELS=6,yt.uRoomPos.value=f.map(y=>Te(...y.at)),yt.uRoomMin.value=f.map(y=>Te(...y.min)),yt.uRoomMax.value=f.map(y=>Te(...y.max));let v=new jl(4),S={},M={},b=[];this.sky={},await Promise.all([...Object.entries(c.files).map(async([y,_])=>{S[y]=await vp(e+_.file),l(_.packed,"rooms")}),...[...p].map(async([y,_])=>{M[y]=await Kl(e+y,{..._,half:n.small,anisotropy:n.anisotropy}),l(x,"materials")}),...c.zones.map(async(y,_)=>{let[w,C]=await Promise.all(["day","lamps"].map(R=>v.load(e+y[n.small?"small_"+R:R]).then(L=>(l(m,"light"),L))));b[_]={day:w,lamps:C}}),...Object.entries(u).map(async([y,_])=>{let w=await Kl(e+(n.small?_.small:_.file),{anisotropy:4});w.wrapT=gi,this.sky[y]={tex:w,gain:c.look.states[y].outside*_.scale},l(_.bytes[n.small?1:0])})]),v.dispose(),l(0,"building"),await new Promise(y=>setTimeout(y)),this.#e(),this.#t(S,M,b),this.images=new Jl(up(this.panes),Zn,this.Q.live?Zn:En),this.#d(),this.#p(S,M),this.#u(),this.#x(),await this.#T(),this.probes=new ec(this.renderer,this.scene,f.map(y=>({name:y.id,min:Te(...y.min),max:Te(...y.max),position:Te(...y.at)})),{size:n.small?128:256,layer:En,array:!0}),yt.uRooms.value=this.probes.array.texture,this.probes.before=y=>{yt.uExposure.value=2**this.#I(y),this.#l(null,f[y].at[0],f[y].at[2])},this.resize(),this.model.sun&&(this.sun=new ic(this.renderer,this.scene,this.model.sun,new He(Te(-.5,-.05,-.5),Te(21.8,3.45,25.8)),this.model.cells.map(y=>y.ring),n.small),this.#v()),await this.renderer.compileAsync(this.scene,this.camera),this.#n(),this.#c(()=>this.probes.captureAll(2)),this.period=await zp(),this.pace=new sc(this.renderer,{max:n.ratio,period:this.period,onChange:y=>{this.stats.ratio=y}}),this.resize(),this.ready=!0,r=a,l(0,"ready")}#e(){let t=this.model.cells,e=t.flatMap(l=>l.ring),i=Math.min(...e.map(l=>l[0])),n=Math.min(...e.map(l=>l[1])),r=Math.ceil((Math.max(...e.map(l=>l[0]))-i)*10)+1,a=Math.ceil((Math.max(...e.map(l=>l[1]))-n)*10)+1,o=new Int16Array(r*a).fill(-1);t.forEach((l,c)=>{let h=l.ring.map(d=>d[0]),u=l.ring.map(d=>d[1]);for(let d=Math.floor((Math.min(...u)-n)*10);d<=(Math.max(...u)-n)*10;d++)for(let p=Math.floor((Math.min(...h)-i)*10);p<=(Math.max(...h)-i)*10;p++)p>=0&&d>=0&&pu(l.ring,i+(p+.5)/10,n+(d+.5)/10)&&(o[d*r+p]=l.room)}),this.cellRoom=(l,c)=>{let h=Math.floor((l-i)*10),u=Math.floor((c-n)*10);return h<0||u<0||h>=r||u>=a?-1:o[u*r+h]},this.evMap=new nc(o,r,a,i,n,10,this.model.rooms),this.#y("day")}#t(t,e,i){let n=this.model,{at:r,step:a}=n.grid,o=new Bt().makeTranslation(...r).scale(Te(a,a,a)),l=new Map,c=this.Q;this.materials=l,this.mirror=new Ql({height:0,scale:c.mirror,layer:wn}),this.mirror.floors=[];let h=new Map,u=[],d=x=>(x.matrixAutoUpdate=x.matrixWorldAutoUpdate=!1,x.matrix.copy(o),x.matrixWorld.copy(o),this.scene.add(x),x);for(let x of n.chunks){let m=x.mat==null?null:n.materials[x.mat],f="day"in x.at||"uv1"in x.at,v=[x.form,x.mat??"","uv1"in x.at?x.zone:f?"v":"n",x.movers?1:0,x.mirror?1:0,x.plan?1:0].join("|"),S=x.form==="glass";if(!S&&!l.has(v)){let C={maps:m?{color:e[m.color],nr:e[m.nr],cover:e[m.cover]}:{},set:m,mover:!!x.movers};l.set(v,au({...C,form:x.form,unlit:!f&&(x.plan?1.25:.3),lights:"uv1"in x.at?i[x.zone]:null,mirror:x.mirror?this.mirror:null,taps:c.taps}))}let M=lu(t[x.file],x,r,a),b=m?.kind==="leaf",y=C=>x.echo?(C.layers.set(wn),C.layers.enable(En),C):(C.layers.enable(Zn),!x.mirror&&!b&&C.layers.enable(ws),x.movers&&C.layers.enable(wn),(x.mirror||x.movers||b)&&C.layers.enable(En),C);if(x.mirror)for(let C of x.rects)this.mirror.floors.push(new He(Te(C[0],-.02,C[1]),Te(C[2],.02,C[3])));if(S){u.push({geo:Tp(M,!!m?.cover),c:x,cover:e[m?.cover],striped:!!m?.cover,echo:!!x.movers||m?.name!=="glass"});continue}if(x.plan){let C=d(new se(M,l.get(v)));C.frustumCulled=!x.movers,C.userData={key:v},C.visible=!1,this.covers.push(C);continue}let _=v+(x.echo?"|echo":"");h.has(_)||h.set(_,{key:v,set:m,layers:y,list:[],parts:[]});let w=h.get(_);w.list.push(x),w.parts.push(M)}{let{geometry:x,first:m}=cu(u.map(b=>b.geo)),f=Ap(x,m,u,n.movers,r,a),v=u.find(b=>b.cover)?.cover,S=ru({cover:v}),M=(b,y,..._)=>{let w=d(new se(x,b));return w.renderOrder=y,w.layers.set(_[0]),_.forEach(C=>w.layers.enable(C)),this.#h(w,f.length,"glass")};this.glass={list:f,all:M(S,1e3,dr,Zn,ws,En),floor:M(S,1e3,wn),marks:v&&c.steady?M(ru({cover:v,depth:!0}),1500,dr):null},this.panes.push(this.glass.all)}for(let{key:x,set:m,layers:f,list:v,parts:S}of h.values()){let{geometry:M,first:b}=cu(S),y=v.some(w=>w.echo)&&v.flatMap((w,C)=>_p(M,b[C],w.i,r,a,2)),_=this.#h(f(d(new se(M,l.get(x)))),y?y.length:v.length,x);if(m?.cover&&(_.renderOrder=-1e3),y){for(let{range:w,rect:C}of y)this.items.push({join:_,n:this.items.length,rects:[C],ceiling:!1,whole:w});continue}v.forEach((w,C)=>this.items.push({join:_,n:this.items.length,rects:w.rects||[[-99,-99,99,99]],ceiling:!!w.ceiling,whole:[b[C],w.i],lod:w.lod?.map(([R,L])=>[R+b[C],L])}))}let p=x=>{let m=x.map(S=>S[0]),f=x.map(S=>S[1]),v=[Math.min(...m),Math.min(...f),Math.max(...m),Math.max(...f)];return x.length===4&&x.every(S=>(Math.abs(S[0]-v[0])<.002||Math.abs(S[0]-v[2])<.002)&&(Math.abs(S[1]-v[1])<.002||Math.abs(S[1]-v[3])<.002))?v:null},g=(...x)=>this.plan.solids.filter(m=>x.includes(m.kind)&&m.y0<.05&&m.y1>2.6).flatMap(m=>{let f=p(m.ring);if(!f)return[];let v=m.kind==="wall"&&(this.plan.windows||[]).filter(b=>b.wall===m.id).sort((b,y)=>b.from-y.from)||[],S=[],M=v[0]?.axis==="y"?f[1]:f[0];for(let b of v)S.push(b.axis==="y"?[f[0],M,f[2],b.from]:[M,f[1],b.from,f[3]]),M=b.to;return S.push(v[0]?.axis==="y"?[f[0],M,f[2],f[3]]:[M,f[1],f[2],f[3]]),S});this.opaque=g("wall","column","shaft"),this.cores=g("wall","column").map(([x,m,f,v])=>[x+.015,m+.015,f-.015,v-.015]).filter(x=>x[2]-x[0]>.01&&x[3]-x[1]>.01),this.vis=new xa(this.opaque),this.stand=this.plan.solids.filter(x=>["wall","column","shaft"].includes(x.kind)&&x.y0<.05).map(x=>p(x.ring)).filter(Boolean).map(([x,m,f,v])=>[x-.03,m-.03,f+.03,v+.03]),this.feet=new xa(this.stand)}#h(t,e,i){return t.frustumCulled=!1,Object.assign(t,{isBatchedMesh:!0,_colorsTexture:null,_multiDrawInstances:null,_multiDrawStarts:new Int32Array(e),_multiDrawCounts:new Int32Array(e),_multiDrawCount:0}),t.userData={key:i,size:t.geometry.index.array.BYTES_PER_ELEMENT},this.joins.push(t),t}#d(){let t=this.model.movers,e=this.plan;this.table=new Float32Array(t.length*16);let i=new Pi(this.table,4,t.length,ni,ii);i.minFilter=i.magFilter=ue,i.needsUpdate=!0,yt.uMovers.value=i,this.inverse=t.map(()=>new Bt);let n=new Map;t.forEach((a,o)=>{let l=/^(D\d+)_LEAF/.exec(a.name)?.[1],c=/^Lift (\d)/.exec(a.name)?.[1],h=l||c&&"LIFT-0"+c||a.thing;n.has(h)||n.set(h,[]),n.get(h).push(o)});let r=([a,o,l,c],h)=>l-a<c-o?[h.x-.005,o,h.x+.005,c]:[a,h.z-.005,l,h.z+.005];for(let[a,o]of n){let l=t[o[0]],c=e.doors.find(f=>f.id===a),h=e.lifts.find(f=>f.id===a),u=new He;o.forEach(f=>u.union(new He(Te(...t[f].box.slice(0,3)),Te(...t[f].box.slice(3)))));let d=u.getCenter(Te()),p=c?.rest??h?.rest??l.rest,g=c?"door":h?"lift":l.name==="Drawer"?"drawer":"cabinet",x=c?[(c.opening[0]+c.opening[2])/2,1.05,(c.opening[1]+c.opening[3])/2]:d.toArray(),m={id:a,kind:g,room:c?c.rooms[0]:h?"LIFT-LOBBY":this.roomAt(d.x,d.z),name:c?c.leads:l.name==="CONF_TV_DOOR"?"TV cabinet":l.name,at:x,open:p,target:p};Object.defineProperties(m,{parts:{value:o},speed:{value:0,writable:!0},wall:{value:c&&!["glass","double","fire"].includes(c.kind)?r(c.opening,d):null}}),this.movers.push(m),o.forEach(f=>{t[f].group=m}),this.#r(m)}this.#s()}#r(t){let e=new Bt,i=new Bt;for(let n of t.parts){let r=this.model.movers[n],a=t.open;r.type==="hinge"?e.makeTranslation(...r.at).multiply(i.makeRotationAxis(Te(...r.axis),r.turn*a)).multiply(i.makeTranslation(-r.at[0],-r.at[1],-r.at[2])):e.makeTranslation(r.by[0]*a,r.by[1]*a,r.by[2]*a);let o=e.elements;this.table.set([o[0],o[4],o[8],o[12],o[1],o[5],o[9],o[13],o[2],o[6],o[10],o[14],a,0,0,0],n*16),this.inverse[n].copy(e).invert(),this.images.moved(n,e,t.open===t.target),Cp(this.glass.list,n,o)}yt.uMovers.value.needsUpdate=!0}#s(){let t=this.movers.filter(i=>i.wall&&i.open<.01).map(i=>i.id).join();if(t===this.shut)return;this.shut=t;let e=this.movers.filter(i=>i.wall&&i.open<.01).map(i=>i.wall);this.vis.walls=[...this.opaque,...e].map(i=>[i[0]-.001,i[1]-.001,i[2]+.001,i[3]+.001]),this.feet.walls=[...this.stand,...e]}#p(t,e){let i=this.model;yt.uSeatLight.value=yp(t[i.seatlight.file],i.seatlight),this.chairs=[];let n=new Map,r=new Bt,a=new Bt,o=l=>{let c=l.form+"|"+(l.mat??"");if(!n.has(c)){let h=l.mat==null?null:i.materials[l.mat];n.set(c,au({form:l.form,set:h,maps:h?{color:e[h.color],nr:e[h.nr],cover:e[h.cover]}:{}}))}return n.get(c)};for(let[l,c]of Object.entries(i.models)){let h=i.seats.filter(x=>x.model===l);if(!h.length)continue;let u=Math.max(...[0,3].map(x=>Math.hypot(Math.max(Math.abs(c.box[x]),.01),Math.max(Math.abs(c.box[x+2]),.01)))),d=h.map(x=>({m:r.makeTranslation(...x.at).multiply(a.makeRotationY(x.turn)).multiply(a.makeTranslation(...c.at)).multiply(a.makeScale(c.step,c.step,c.step)).toArray(),n:i.seats.indexOf(x),first:x.first,room:x.room,x:x.at[0],z:x.at[2],rects:[[x.at[0]-u,x.at[2]-u,x.at[0]+u,x.at[2]+u]]})),p=(x,m,f=null)=>{let v={matrix:new On(new Float32Array(d.length*16),16),seat:new On(new Float32Array(d.length*2),2),key:null,meshes:[]};v.matrix.setUsage(Ol),v.seat.setUsage(Ol);for(let S of x){let M=n.get(S)||n.set(S,lu(t[S.file],S,c.at,c.step)).get(S),b=new ti;for(let _ in M.attributes)b.setAttribute(_,M.attributes[_]);b.setIndex(M.index),f!=null&&b.setDrawRange(...S.lod[f]),b.setAttribute("seat",v.seat);let y=new kr(b,o(S),d.length);y.instanceMatrix=v.matrix,y.frustumCulled=!1,y.matrixAutoUpdate=y.matrixWorldAutoUpdate=!1,y.layers.disableAll(),m.forEach(_=>y.layers.enable(_)),S.mat!=null&&i.materials[S.mat].cover&&(y.renderOrder=-1e3),v.meshes.push(y),this.scene.add(y)}return v},g=x=>x.mat!=null&&!!i.materials[x.mat].cover;this.chairs.push({name:l,list:d,net:p(c.parts.filter(g),[dr,Zn,wn,En,ws]),near:p(c.parts.filter(x=>!g(x)),[dr]),mid:p([c.low],[dr],0),far:p([c.low],[dr,Zn],1),echo:p([c.low],[wn,En,ws],this.Q.live?1:2)})}}#u(){let t=["uSkyA","uSkyB","uSkyGain","uSkyMix","uPaper","uExposure","uView","uDither","uLut"],[e,i,n]=ki.middle,[r,a]=ki.wall,o=i+ki.ground,l=[],c=(...f)=>[0,1,2,0,2,3].forEach(v=>l.push(...f[v])),h=[],u=(f,v,S)=>{let M=new ti;M.setAttribute("position",new Be(f,3));let b=new be({defines:S,uniforms:Object.fromEntries(t.map(_=>[_,yt[_]])),side:ze,toneMapped:!1,vertexShader:op,fragmentShader:`${Sn}${$l}${lp}`}),y=new se(M,b);y.frustumCulled=!1,y.renderOrder=v,[En,wn,Zn,ws].forEach(_=>y.layers.enable(_)),y.matrixAutoUpdate=y.matrixWorldAutoUpdate=!1,this.skyBox.add(y)};this.skyBox=new bi,this.skyBox.matrixAutoUpdate=this.skyBox.matrixWorldAutoUpdate=!1,this.scene.add(this.skyBox);let d=[[-r,-a],[r,-a],[r,a],[-r,a]].map(([f,v])=>[e+f,n+v]),p=(f,v,S)=>f.forEach((M,b)=>{let y=f[(b+1)%f.length];c([M[0],v,M[1]],[y[0],v,y[1]],[y[0],S,y[1]],[M[0],S,M[1]])});p(d,o,i+10.5),c(...d.map(f=>[f[0],o,f[1]])),h.push(...l.splice(0)),u(h,500,{NEAR:""});let g=72,x=ki.far/Math.cos(Math.PI/g),m=Array.from({length:g},(f,v)=>[e+x*Math.cos(v/g*2*Math.PI),n+x*Math.sin(v/g*2*Math.PI)]);p(m,o-12,i+ki.top);for(let f of[o-12,i+ki.top])m.forEach((v,S)=>{let M=m[(S+1)%g];l.push(e,f,n,v[0],f,v[1],M[0],f,M[1])});u(l,501,{})}#x(){let t=["uPaper","uExposure","uView","uDither","uLut"],e=new be({uniforms:Object.fromEntries(t.map(h=>[h,yt[h]])),toneMapped:!1,vertexShader:"void main() { gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`${Sn} void main() { gl_FragColor = vec4(finish(vec3(.004)), 1.); }`}),i=this.plan.outline,n=this.plan.rooms.find(h=>h.id==="STAIR").ring,r=h=>n.reduce((u,d)=>u+d[h],0)/n.length,a=n.map(h=>h.map((u,d)=>u+Math.sign(u-r(d))*.04)),o=(h,u,d,p)=>{let g=new Ii(h.map(v=>new it(v[0],v[1])));u&&g.holes.push(new ls(u.map(v=>new it(v[0],v[1]))));let x=new us(g),m=x.attributes.position,f=[...x.index.array];return p&&f.reverse(),f.flatMap(v=>[m.getX(v),d,m.getY(v)])},l=(h,u,d,p=!1)=>{let g=h.reduce((x,m,f)=>{let v=h[(f+1)%h.length];return x+m[0]*v[1]-v[0]*m[1]},0)>0!==p;return h.flatMap((x,m)=>{let f=h[(m+1)%h.length],[v,S]=g?[f,x]:[x,f];return[v[0],u,v[1],v[0],d,v[1],S[0],d,S[1],v[0],u,v[1],S[0],d,S[1],S[0],u,S[1]]})},c=h=>{let u=new se(new ti().setAttribute("position",new Be(h,3)),e);return u.frustumCulled=u.matrixAutoUpdate=u.matrixWorldAutoUpdate=!1,[wn,En,Zn,ws].forEach(d=>u.layers.enable(d)),this.scene.add(u),u};c([...o(i,a,-.03,!0),...l(i,-.03,0),...o(a,null,-1.69,!0),...l(a,-1.69,-.03)]),this.lid=c([...o(i,null,3.14,!1),...l(i,3,3.14),...this.cores.flatMap(([h,u,d,p])=>l([[h,u],[d,u],[d,p],[h,p]],.001,3.1,!0))])}async#T(){let t=this.plan.map.rect,e=await Kl(this.base+this.plan.map[this.Q.small?"small":"file"],{repeat:!1,anisotropy:16}),i=new Ve(t[2]-t[0],t[3]-t[1]).rotateX(-Math.PI/2).translate((t[0]+t[2])/2,0,(t[1]+t[3])/2),n=i.attributes.uv;for(let r=0;r<n.count;r++)n.setY(r,1-n.getY(r));this.sheet=new se(i,new be({uniforms:{map:{value:e},strength:{value:1},paper:yt.uPaper},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 vUv; uniform sampler2D map; uniform float strength; uniform vec4 paper; void main() { gl_FragColor = vec4(texture2D(map, vUv).rgb * paper.rgb, strength); }"})),this.sheet.renderOrder=3e3,this.sheet.visible=!1,this.sheet.frustumCulled=!1,this.sheet.matrixAutoUpdate=this.sheet.matrixWorldAutoUpdate=!1,this.scene.add(this.sheet)}#o(t){let e=this.model.look.states[t];return{day:pM[t].map(n=>n*e.sky),lamps:e.lamps,sun:e.sun??0,name:t}}#y(t){let e=this.#o(t);this.clock={from:e,to:e,t:1,span:1},this.#v()}#v(){let t=this.clock,e=fr(t.t),i=(h,u)=>(Math.sqrt(h)+(Math.sqrt(u)-Math.sqrt(h))*e)**2,n=t.from.day.map((h,u)=>i(h,t.to.day[u])),r=i(t.from.lamps,t.to.lamps);yt.uDay.value.set(...n),yt.uLamps.value.set(r,r,r),this.sunNow=i(t.from.sun,t.to.sun),this.sun?.strength(this.sunNow);let a=this.model.look.states,o=h=>a[h].window??1;if(yt.uWindow.value=o(t.from.name)+(o(t.to.name)-o(t.from.name))*e,this.images){let h={day:0,sunset:.4,night:1},u=h[t.from.name]??0;this.images.dark=u+((h[t.to.name]??0)-u)*e}let l=this.sky?.[t.from.name],c=this.sky?.[t.to.name];l&&(yt.uSkyA.value=l.tex,yt.uSkyB.value=c.tex,yt.uSkyGain.value.set(l.gain,c.gain),yt.uSkyMix.value=t.from===t.to?0:e)}setTime(t,e=1.2){if(!this.model){this.time=t;return}t===this.time&&this.clock.t>=1||(this.time=t,e<=0?(this.#y(t),this.ev=null,this.#c(()=>this.probes.captureAll(2))):this.clock.t>=1&&this.#m(t,e),this.emit("time",t))}#m(t,e=1.2){this.clock={from:this.clock.to,to:this.#o(t),t:0,span:e},this.probes.invalidate(2)}#I(t){let e=this.clock,i=this.model.rooms[t].ev;return i[e.from.name]+(i[e.to.name]-i[e.from.name])*fr(e.t)}#b(t,e){let i=this.clock,n=this.evMap.at(i.from.name,t,e);return n+(this.evMap.at(i.to.name,t,e)-n)*fr(i.t)}#M(){return this.topEv??=0,this.model.rooms.reduce((t,e,i)=>t+this.#I(i)*(e.max[0]-e.min[0])*(e.max[2]-e.min[2]),0)/this.model.rooms.reduce((t,e)=>t+(e.max[0]-e.min[0])*(e.max[2]-e.min[2]),0)}move(t,e){for(let i of this.movers)i.id===t&&i.target!==e&&(i.target=e,this.emit("mover",{id:t,kind:i.kind,opening:e>i.open}))}setVisitor(t,e){this.visitor=[t,e]}setPlanView(t){this.planView=t}setGrow(t){this.grow=t,yt.uGrow.value=Math.max(fr(lc(t,0,1)),5e-4)}fovAcross(t){this.across=t,this.resize()}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.fov=Math.min(2*Math.atan(Math.tan(this.across*Math.PI/360)/this.camera.aspect)*180/Math.PI,72),this.camera.updateProjectionMatrix(),this.still.key=""}roomAt(t,e){return this.plan.rooms.find(i=>pu(i.ring,t,e))?.id??this.plan.areas.find(i=>t>=i.rect[0]&&t<=i.rect[2]&&e>=i.rect[1]&&e<=i.rect[3])?.id??null}pick(t,e){let i=this.camera;i.updateMatrixWorld();let n=Te().setFromMatrixPosition(i.matrixWorld),r=Te(t,e,.5).unproject(i).sub(n).normalize(),a=this.planView?_a:9,o=[],l=null,c=(x,m,f)=>{if(x>.02&&(!l||x<l.t)){let v=n.clone().addScaledVector(r,x);v.y<=a+.001&&(l={t:x,p:v,n:m,...f})}};r.y<0&&c(-n.y/r.y,Te(0,1,0),{floor:!0});for(let x of this.plan.solids){let m=x.ring,f=Math.min(x.y1,a);if(r.y<0){let v=(f-n.y)/r.y;v>0&&pu(m,n.x+r.x*v,n.z+r.z*v)&&(x.kind==="seat"?o.push({t:v,n:Te(0,1,0),r:m,seat:!0}):c(v,Te(0,1,0)))}for(let v=0,S=m.length-1;v<m.length;S=v++){let M=m[v][0]-m[S][0],b=m[v][1]-m[S][1],y=r.x*b-r.z*M;if(Math.abs(y)<1e-9)continue;let _=m[S][0]-n.x,w=m[S][1]-n.z,C=(_*b-w*M)/y,R=(_*r.z-w*r.x)/y;if(C>0&&R>=0&&R<=1){let L=n.y+r.y*C;if(L>=x.y0&&L<=f){let k=Te(b,0,-M).normalize();k.dot(r)>0&&k.negate(),x.kind==="furniture"||x.kind==="seat"?o.push({t:C,n:k,r:m,seat:x.kind==="seat"}):c(C,k)}}}}let h=new os,u=new He,d=Te(),p=(x,m,f)=>x.some(v=>v[0]>m-.08)&&x.some(v=>v[0]<m+.08)&&x.some(v=>v[1]>f-.08)&&x.some(v=>v[1]<f+.08),g=null;this.model.movers.forEach((x,m)=>{if(x.click&&(h.set(n,r).applyMatrix4(this.inverse[m]),u.min.set(...x.box.slice(0,3)).subScalar(.004),u.max.set(...x.box.slice(3)).addScalar(.004),h.intersectBox(u,d))){let f=d.distanceTo(h.origin),v=n.x+r.x*f,S=n.z+r.z*f;(!g||f<g.t)&&!o.some(M=>!M.seat&&M.t<f-.002&&!p(M.r,v,S))&&(g={t:f,x:v,z:S,id:x.group.id})}});for(let x of o)(!g||!x.seat&&!p(x.r,g.x,g.z))&&c(x.t,x.n);return g&&c(g.t-.002,r.clone().negate().setY(0).normalize(),{mover:g.id}),l?{point:{x:l.p.x,y:l.p.y,z:l.p.z},normal:{x:l.n.x,y:l.n.y,z:l.n.z},floor:!!l.floor,mover:l.mover||null,room:this.roomAt(l.p.x,l.p.z)}:null}#g(t,e,i,n,r){let a=t[e]||={now:0,mark:-9};if(a.mark!==this.mark){let o=this.jump||a.mark<this.mark-1?9:a.now;a.now=i<n*(o===0?1.03:1)?0:i<r*(o<=1?1.03:1)?1:2,a.mark=this.mark}return a.now}#a(t,e){if(!e[1])return;let i=t._multiDrawCount++;t._multiDrawStarts[i]=e[0]*t.userData.size,t._multiDrawCounts[i]=e[1]}#l(t,e,i,n=!1,r=null,a=t===this.camera?this:null){let o=this.vis,l=r?v=>Fp(v,r)&&o.sees(v):v=>o.sees(v),c=r?v=>v.rects.some(l):v=>o.any(v),h=this.Q.near,u=r&&!r.silver&&!this.Q.live,[d,p]=this.model.lod,g=n?Math.max(t.matrixWorld.elements[13]-_a,0):0;r?o.before(t,r):n||o.look(t,e,i);for(let v of this.joins)v._multiDrawCount=0;let x=a&&(a.shapes||=[]),m=a&&(a.sits||=[]);for(let v of this.items){let S=n?!v.ceiling:c(v),M=v.join;if(!S)continue;let b=v.whole;if(v.lod&&u)b=v.lod.at(-1);else if(v.lod){let y=t?1e9:99;if(t)for(let _ of v.rects){let w=Math.hypot(Math.max(_[0]-e,0,e-_[2]),Math.max(_[1]-i,0,i-_[3]),g);w<y&&(n||v.rects.length===1||l(_))&&(y=w)}b=v.lod[x?this.#g(x,v.n,y,d*h,p*h):y<d*h?0:y<p*h?1:2]}this.#a(M,b)}let f=this.glass;for(let v of Pp(f.list.filter(S=>n||c(S)),e,i))this.#a(f.all,v.range),v.echo&&this.#a(f.floor,v.range),v.striped&&f.marks&&this.#a(f.marks,v.range);for(let v of this.joins)v.visible=v._multiDrawCount>0;for(let v of this.chairs){let S=[[],[],[]],M=[];v.list.forEach((b,y)=>{if(!n&&!c(b))return;M.push(y);let _=Math.hypot(b.x-e,b.z-i,g),w=!t||r?2:m?this.#g(m,b.n,_,Xp*h,qp*h):_<Xp*h?0:_<qp*h?1:2;S[w].push(y)}),[v.near,v.mid,v.far].forEach((b,y)=>this.#i(b,v.list,S[y])),this.#i(v.echo,v.list,M),this.#i(v.net,v.list,M)}}#i(t,e,i){let n=i.join();if(n!==t.key){t.key=n,i.forEach((r,a)=>{let o=e[r];t.matrix.array.set(o.m,a*16),t.seat.array.set([o.first,o.room],a*2)}),t.matrix.needsUpdate=t.seat.needsUpdate=!0;for(let r of t.meshes)r.count=i.length,r.visible=i.length>0}}#n(){if(!this.sun)return;this.sunOld=!1;let t=this.Q.near,e=this.skyBox,i=e.visible,n=this.lid.visible;this.Q.near=99,e.visible=this.lid.visible=!1,this.#w(()=>this.#c(()=>{this.#l(this.sun.camera,10.6,12.6,!0),this.sun.draw()})),this.Q.near=t,e.visible=i,this.lid.visible=n,this.ease=40}#c(t){let e=yt.uExposure.value,i=yt.uPaper.value.w,n=yt.uGrow.value,r=this.covers.map(h=>h.visible),a=this.mirror.uniforms.uMirrorInfo.value,o=a.z,l=yt.uPanePlane.value,c=l.map(h=>h.w);a.z=0,l.forEach(h=>{h.w=0}),yt.uPaper.value.w=0,yt.uGrow.value=1,this.covers.forEach(h=>{h.visible=!1}),t(),l.forEach((h,u)=>{h.w=c[u]}),yt.uExposure.value=e,yt.uPaper.value.w=i,yt.uGrow.value=n,a.z=o,this.covers.forEach((h,u)=>{h.visible=r[u]})}render(t=0){if(!this.ready)return;let e=performance.now(),i=this.renderer,n=this.camera,r=i.info;r.reset(),this.besides=[0,0];let a=!1,o=0;this.still.n===0&&!this.busy&&this.pace?.tick(t*1e3);for(let y of this.movers)if(y.open!==y.target){let _=y.kind==="lift"?3.2:4.4,w=Math.min(t,.05);y.speed+=((y.target-y.open)*_*_-2*_*y.speed)*w,y.open+=y.speed*w,Math.abs(y.open-y.target)<4e-4&&Math.abs(y.speed)<.004&&(y.open=y.target,y.speed=0,this.sunOld=!0),y.open=lc(y.open,0,1),this.#r(y),this.#s(),a=!0}this.sunOld&&(this.sunNow>0||this.clock.to.sun>0)&&!a&&this.#n(),this.clock.t<1&&(this.clock.t=Math.min(1,this.clock.t+t/this.clock.span),this.clock.t>=1&&(this.clock.from=this.clock.to,this.clock.to.name!==this.time&&this.#m(this.time)),this.#v(),o=1),n.updateMatrixWorld();let l=n.matrixWorld.elements,c=l[12],h=l[13],u=l[14],d=h>_a&&(this.planView||this.grow<1),p=d||this.grow<1,g=p?this.#M():this.#b(c,u);this.ev==null||this.cut||this.fixed?this.off=0:p!==this.wasTop&&(this.off=this.ev-g),this.wasTop=p,this.off=Math.abs(this.off)<4e-4?0:this.off*Math.exp(-t/.45),this.ev=g+this.off;let x=this.Q.steady&&!this.Q.live?this.steady||=new ac(i):null;(this.cut||d!==this.wasAbove||Math.hypot(c-this.at.x,u-this.at.z)>Math.max(.8,h/3))&&this.steady?.forget();let m=this.cut;if(this.cut=!1,this.mark=(this.mark||0)+1,this.jump=m||d!==this.wasAbove,this.wasAbove=d,this.at.set(c,h,u),yt.uExposure.value=2**this.ev,this.probes.dirty.size){let y=this.clock,_=y.t;y.t=1,this.#v(),this.#w(()=>this.#c(()=>this.probes.update(c,u))),y.t=_,this.#v()}this.probes.way.size&&(this.#w(()=>this.probes.fade(t)),o=1);let f=`${Array.from(l,y=>y.toFixed(5))}${n.fov.toFixed(3)}${i.domElement.width}${this.grow}${this.ev.toFixed(4)}`,v=!a&&!o&&!this.drift&&f===this.still.key&&!this.fixed;this.still.key=f,this.still.n=v?this.still.n+1:0,this.covers.forEach(y=>{y.visible=d}),this.lid.visible=!d&&this.grow>=1,this.#_(n,c,u,d,m||this.fixed?9:t),this.#l(n,c,u,d);let S=lc(d?1:(1-this.grow)*4,0,1),M=this.sheet;yt.uPaper.value.set(.957,.945,.922,S),M.visible=this.grow<.62,M.material.uniforms.strength.value=1-fr(lc((this.grow-.1)/.5,0,1)),this.busy=a||o>0,this.still.n>oc?this.#F(d,x):x?this.#S(x,n,a||this.grow<1?1:0,d,o||(this.off?1:0)):this.#A(d,0,0,null);let b=this.stats;if(this.still.n<=4){b.calls=r.render.calls,b.triangles=r.render.triangles;let y=this.besides||=[0,0];d||(this.weighs=[b.calls-y[0],b.triangles-y[1]])}b.ms+=(performance.now()-e-b.ms)*.1}#S(t,e,i,n,r){let a=i||!this.ease?0:(this.ease--,1),o=this.pace?this.pace.scale:this.scale??1,l=c=>{for(let h of this.panes)h.material.blendDstAlpha=c?gs:ms};t.walk((c,h,u)=>{this.#A(n,c,h,u,null,l)},e,i,n?{P:this.#U(this.slanted=(this.slanted||new Bt).copy(e.projectionMatrix),e.matrixWorldInverse),far:Math.max(4,e.matrixWorld.elements[13]),plain:!0,ease:a,light:r,scale:o}:{scale:o,ease:a})}#U(t,e){let i=new Ke(Te(0,-1,0),_a*yt.uGrow.value).applyMatrix4(e),n=t.elements,r=new Yt(i.normal.x,i.normal.y,i.normal.z,i.constant),a=new Yt((Math.sign(r.x)+n[8])/n[0],(Math.sign(r.y)+n[9])/n[5],-1,(1+n[10])/n[14]);return r.multiplyScalar(2/r.dot(a)),n[2]=r.x,n[6]=r.y,n[10]=r.z+1,n[14]=r.w,t}#A(t,e,i,n,r=null,a=null){let o=this.eye,l=this.camera,c=this.renderer,h=o.projectionMatrix,u=n?n.viewport.z:c.domElement.width,d=n?n.viewport.w:c.domElement.height;o.matrixWorld.copy(l.matrixWorld),o.matrixWorldInverse.copy(l.matrixWorldInverse),o.near=l.near,o.far=l.far,o.fov=l.fov,o.aspect=l.aspect,h.copy(l.projectionMatrix),h.elements[8]+=e*2/u,h.elements[9]+=i*2/d,o.projectionMatrixInverse.copy(h).invert(),t&&(this.#U(h,o.matrixWorldInverse),o.projectionMatrixInverse.copy(h).invert()),!t&&this.grow>=1&&(r!=null?this.#L(r,o):this.Q.live||this.#f(o)),this.mirror.enabled=!t&&this.grow>=1,this.mirror.camera.layers.set(this.Q.live?ws:wn),this.mirror.update(c,this.scene,o,this.mirror.enabled&&this.feet.look(o).depth),a?.(!0),c.setRenderTarget(n),c.render(this.scene,o),a?.(!1)}#R(t,e,i){this.#c(()=>this.images.draw(t,this.renderer,this.scene,e,i,(n,r)=>{let a=n.matrixWorld.elements;this.#l(n,a[12],a[14],!1,r,t.plane)}))}#L(t,e){let i=this.images.slots.filter(r=>r.weight>0&&(r.drawn||this.Q.live)),n=this.camera.matrixWorld.elements;if(i.length){if(this.Q.live)for(let r of i)this.#R(r,e,1);else{let r=i.length,a=r>2?2:1,o=e.projectionMatrix.elements,l=o[8],c=o[9],h=this.renderer.domElement,[u,d]=fu(t);for(let p=t*a;p<(t+1)*a;p++){let[g,x]=fu(Math.floor(p/r));o[8]=l+(g-u)*2/h.width,o[9]=c+(x-d)*2/h.height,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),this.#R(i[p%r],e,1)}o[8]=l,o[9]=c,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}this.#l(this.camera,n[12],n[14])}}#f(t){let e=this.images.slots.filter(r=>r.weight>0),i=this.camera.matrixWorld.elements;if(!e.length)return;let n=this.renderer.info.render;this.#w(()=>{for(let r of e){let a=n.calls,o=n.triangles;this.#R(r,t,this.Q.pane),r.cost=r.plane.cost=[n.calls-a,n.triangles-o],r.drawn||(yt.uPanePlane.value[r.i].w=0)}}),this.#l(this.camera,i[12],i[14])}#w(t){let e=this.renderer.info.render,i=e.calls,n=e.triangles,r=this.besides||=[0,0];t(),r[0]+=e.calls-i,r[1]+=e.triangles-n}#_(t,e,i,n,r){let a=this.images;if(n||this.grow<1)return this.drift=!1,a.off();if(this.drift=a.aim(t,this.vis.look(t,e,i),r,this.Q.panes,this.Q.live?null:this.weighs),this.Q.live)for(let o of a.slots)o.weight>0&&this.#R(o,t,1)}get settled(){return this.still.n>oc+1+this.Q.still}exact(t=4){let e=this.camera.matrixWorld.elements[13],i=this.still.n;for(let n=0;n<t;n++)this.still.n=oc+1+n,this.#F(e>_a&&(this.planView||this.grow<1));this.still.n=i}#F(t,e=null){let i=this.renderer,n=this.still.n-oc-1,r=this.Q.still;if(n>r)return;let a=i.domElement.width,o=i.domElement.height;if(!this.acc){let h={type:ge,minFilter:ne,generateMipmaps:!1};this.one=this.steady?.one||new pe(a,o,{...h,samples:4}),this.acc=new pe(a,o,{...h,depthBuffer:!1});let u="void main() { gl_Position = vec4(position.xy, 0., 1.); }",d=new se(new Ve(2,2));d.frustumCulled=!1,this.flat=new Qe,this.flat.add(d),this.quad=d,this.add=new be({uniforms:{t:{value:this.one.texture},k:{value:1}},vertexShader:u,fragmentShader:"uniform sampler2D t; uniform float k; void main() { gl_FragColor = vec4(texelFetch(t, ivec2(gl_FragCoord.xy), 0).rgb, k); }",transparent:!0,depthTest:!1,depthWrite:!1}),this.lens=new ur(i),this.show=new be({uniforms:{...this.lens.uniforms,t:{value:this.acc.texture},uLut:yt.uLut,uExposure:yt.uExposure,uView:yt.uView,uDither:yt.uDither},vertexShader:u,fragmentShader:`uniform sampler2D t; ${Sn} ${rc} void main() { vec2 size = vec2(textureSize(t, 0)); gl_FragColor = vec4(lens(texelFetch(t, ivec2(gl_FragCoord.xy), 0).rgb, gl_FragCoord.xy / size, size.x / size.y) + noise(), 1.); }`,depthTest:!1,depthWrite:!1})}for(let h of[this.acc,this.one])(h.width!==a||h.height!==o)&&h.setSize(a,o);let l=yt.uDither.value,c=this.flatCam||=new fi;if(yt.uDither.value=0,this.one.viewport.set(0,0,a,o),this.#A(t,...fu(n),this.one,n),yt.uDither.value=l,i.autoClear=!1,this.add.uniforms.k.value=1/(n+1),this.quad.material=this.add,i.setRenderTarget(this.acc),i.render(this.flat,c),i.setRenderTarget(null),e)e.rest(this.acc.texture,fr((n+1)/(r+1)));else{let h=this.Q.live&&!t;h&&this.lens.look(this.acc.texture,a,o),this.lens.uniforms.uLens.value.set(...h?va:[0,0,0]),i.autoClear=!1,this.quad.material=this.show,i.render(this.flat,c)}i.autoClear=!0}}});var Kp={};Aa(Kp,{Pilot:()=>gu});var cc,ya,mM,Tn,Jp,gM,gu,jp=Ae(()=>{({PI:cc}=Math),ya=(s,t,e)=>s+(t-s)*e,mM=s=>s*s*(3-2*s),Tn=(s,t,e)=>Math.min(e,Math.max(t,s)),Jp=/^(Key[WASDQR]|Arrow.*|Shift.*)$/,gM={CAFETERIA:"terrazzo","FEMALE-TOILET":"tile","MALE-TOILET":"tile",COLLAB:"carpet",WAITING:"carpet"},gu=class{constructor(t,e){let i=t.plan,[n,r,a]=i.start;Object.assign(this,{office:t,canvas:e,mode:"walk",enabled:!0,listeners:{},keys:new Set,pose:{x:n,y:i.eye,z:r,yaw:a,pitch:0},walked:0,foot:"right",time:0,left:null}),this.tour={playing:!1,direction:1,speed:1,frame:1,frames:i.tour.frames,stop:0,stops:i.tour.stops},fetch(t.data+i.tour.file).then(o=>o.arrayBuffer()).then(o=>{this.track=new Float32Array(o)}),t.fovAcross(i.fov),this.where(!0),addEventListener("keydown",o=>{o.metaKey||o.ctrlKey||o.altKey||o.target.closest?.("dialog, textarea, input:not([type=range])")||o.target.matches?.("input")&&o.code.startsWith("Arrow")||(this.mode==="opening"?(Jp.test(o.code)||/^(Space|Enter|Escape)$/.test(o.code))&&this.skipOpening():this.key(o))}),addEventListener("keyup",o=>this.keys.delete(o.code)),this.pointers()}on(t,e){return(this.listeners[t]||=[]).push(e),()=>{this.listeners[t]=this.listeners[t].filter(i=>i!==e)}}emit(t,e){for(let i of this.listeners[t]||[])i(e)}set(t){t!==this.mode&&(this.mode=t,this.emit("mode",t))}key(t){!this.enabled||!Jp.test(t.code)||(this.mode==="tour"&&!t.code.startsWith("Shift")&&this.leaveTour(),t.code==="KeyQ"?this.turnRound():t.code==="KeyR"?this.home():this.keys.add(t.code),this.goal=null,this.emit("target",null))}async far(t){this.emit("fade",{on:!0,ms:220}),await new Promise(e=>setTimeout(e,240)),t(),this.emit("fade",{on:!1,ms:420})}pointers(){let t=this.canvas,e=new Map;t.addEventListener("pointerdown",n=>{e.set(n.pointerId,{x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,stick:n.pointerType==="touch"&&n.clientX<t.clientWidth/2});try{t.setPointerCapture(n.pointerId)}catch{}}),t.addEventListener("pointermove",n=>{let r=e.get(n.pointerId);!r||!this.enabled||(r.stick?Math.hypot(n.clientX-r.x0,n.clientY-r.y0)>8&&(this.stick={active:!0,x:r.x0,y:r.y0,dx:Tn((n.clientX-r.x0)/48,-1,1),dy:Tn((n.clientY-r.y0)/48,-1,1)},this.emit("stick",this.stick)):(this.pose.yaw+=(n.clientX-r.x)*.004,this.pose.pitch=Tn(this.pose.pitch+(n.clientY-r.y)*.004,-1.2,1.2)),r.x=n.clientX,r.y=n.clientY)});let i=n=>{let r=e.get(n.pointerId);if(e.delete(n.pointerId),!r)return;if(r.stick&&this.stick)return this.stick=null,this.emit("stick",{active:!1,x:0,y:0,dx:0,dy:0});if(this.mode==="opening")return this.skipOpening();if(n.type==="pointercancel"||!this.enabled||Math.hypot(n.clientX-r.x0,n.clientY-r.y0)>6)return;let a=this.office.pick(n.clientX/t.clientWidth*2-1,1-n.clientY/t.clientHeight*2);a&&(this.mode==="plan"?a.room&&this.goTo(a.room):a.mover?this.office.move(a.mover,this.office.movers.find(o=>o.id===a.mover).target?0:1):a.floor&&this.walkTo(a.point.x,a.point.z))};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}place(t){let e=this.office.plan;return e.rooms.find(i=>i.id===t)||e.areas.find(i=>i.id===t)}where(t){let e=this.office.roomAt(this.pose.x,this.pose.z);!e||e===this.room?.id||(this.room={id:e,name:this.place(e).name},t||this.emit("room",this.room))}startOpening(){this.time=0,this.set("opening")}skipOpening(){this.mode==="opening"&&!this.skipped&&(this.skipped=!0,this.far(()=>{this.time=8}))}goTo(t){let[e,i,n]=this.place(t).enter;this.setPlanView(!1),this.mode==="tour"&&this.leaveTour(),Object.assign(this.pose,{x:e,z:i,yaw:n,pitch:0}),this.goal=null,this.where()}walkTo(t,e){this.goal={x:t,z:e},this.emit("target",{x:t,z:e})}turnRound(){this.turn=this.pose.yaw+cc}home(){let[t,e,i]=this.office.plan.start,n=()=>{Object.assign(this.pose,{x:t,z:e,yaw:i,pitch:0}),this.where()};Math.hypot(t-this.pose.x,e-this.pose.z)>2?this.far(n):n()}setPlanView(t){t!==(this.mode==="plan")&&(t&&this.mode==="tour"&&this.leaveTour(),this.office.setPlanView(t),this.set(t?"plan":"walk"))}told(){this.emit("tour",this.tour)}playTour({direction:t=1,speed:e=this.tour.speed,from:i}={}){let n=this.tour;this.setPlanView(!1),i!=null&&(n.frame=i),t>0&&n.frame>=n.frames&&(n.frame=1),t<0&&n.frame<=1&&(n.frame=n.frames),Object.assign(n,{playing:!0,direction:t,speed:e}),this.left=null,this.set("tour"),this.told()}pauseTour(){this.tour.playing=!1,this.told()}setTourSpeed(t){this.tour.speed=Tn(t,.5,2),this.told()}seekTour(t){this.tour.frame=Tn(t,1,this.tour.frames),this.set("tour"),this.atStop(),this.told()}begin(t){return Math.max(1,t.frame-t.hold*this.office.plan.tour.fps)}toStop(t){let e=this.begin(t),i=()=>this.seekTour(e);Math.abs(e-this.tour.frame)>300?this.far(i):i()}nextStop(){let t=this.tour;this.toStop(t.stops.find(e=>this.begin(e)>t.frame+1)||t.stops.at(-1))}prevStop(){let t=this.tour;this.toStop(t.stops.findLast(e=>e.frame<t.frame-1)||t.stops[0])}leaveTour(){this.mode==="tour"&&(this.left=this.tour.frame,this.tour.playing=!1,this.set("walk"),this.told())}returnToTour(){let t=()=>this.playTour({direction:this.tour.direction,from:this.left??1});this.far(t)}atStop(){let t=this.tour,e=t.stops.length,i=t.direction>0?Math.max(0,t.stops.findLastIndex(a=>this.begin(a)<=t.frame+.01)):t.stops.findIndex(a=>a.frame>=t.frame-.01),n=i<0?e-1:i,r=t.stop;return t.stop=n,n!==r}update(t){let e=this.pose,i=this.office.plan,n=this.office.camera,r=this.keys,a=(...l)=>l.some(c=>r.has(c)),o=0;if(this.mode==="opening"){this.time+=t;let l=Tn(this.time/8,0,1),c=mM(Tn((l-.45)/.55,0,1));this.office.setGrow(Tn((l-.1)/.5,0,1)),n.position.set(ya(10.6,e.x,c),ya(27,e.y,c),ya(13.4,e.z,c)),n.rotation.set(ya(-cc/2,0,c),ya(0,e.yaw-cc/2,c),0),l>=1&&(this.office.setGrow(1),this.set("walk"));return}if(this.mode==="plan"){n.position.set(10.6,23,33),n.rotation.set(-.86,0,0);return}if(this.mode==="tour"){let l=this.tour;if(l.playing&&(l.frame=Tn(l.frame+t*i.tour.fps*l.speed*l.direction,1,l.frames),this.atStop()&&this.told(),l.frame===(l.direction>0?l.frames:1)&&this.pauseTour()),this.track){let c=Math.floor(l.frame-1)*4,h=this.track;o=Math.hypot(h[c]-e.x,h[c+1]-e.z),Object.assign(e,{x:h[c],z:h[c+1],yaw:h[c+2],pitch:h[c+3]}),o>.5&&(o=0)}}else{let l=i.speed*(a("ShiftLeft","ShiftRight")?2:1)*t,c=a("KeyW","ArrowUp")-a("KeyS","ArrowDown")-(this.stick?.dy||0),h=a("KeyD")-a("KeyA")+(this.stick?.dx||0);if(e.yaw+=(a("ArrowLeft")-a("ArrowRight"))*1.6*t,this.turn!=null&&(e.yaw+=(this.turn-e.yaw)*Math.min(1,t*7),Math.abs(this.turn-e.yaw)<.01&&(this.turn=null)),c||h){let u=(Math.cos(e.yaw)*c+Math.sin(e.yaw)*h)*l,d=(-Math.sin(e.yaw)*c+Math.cos(e.yaw)*h)*l;e.x+=u,e.z+=d,o=Math.hypot(u,d)}else if(this.goal){let u=this.goal.x-e.x,d=this.goal.z-e.z,p=Math.hypot(u,d);if(p<.05)this.goal=null,this.emit("target",null);else{let g=Math.min(l,p);e.x+=u/p*g,e.z+=d/p*g,o=g}}}this.walked+=o,this.walked>.72&&(this.walked=0,this.foot=this.foot==="left"?"right":"left",this.emit("step",{floor:gM[this.room.id]||(/^WS-|CABIN|MEETING|CONFERENCE/.test(this.room.id)?"carpet":"stone"),foot:this.foot,pace:o/t})),this.where(),this.office.setVisitor(e.x,e.z),n.position.set(e.x,e.y,e.z),n.rotation.set(e.pitch,e.yaw-cc/2,0)}}});function gr(s,t,e){let i=!1;for(let n=0,r=s.length-1;n<s.length;r=n++){let a=s[n],o=s[r];a[1]>e!=o[1]>e&&t<(o[0]-a[0])*(e-a[1])/(o[1]-a[1])+a[0]&&(i=!i)}return i}function Ma(s,t,e){return s.rooms.find(i=>gr(i.ring,t,e))||s.areas.find(({rect:i})=>t>=i[0]&&t<=i[2]&&e>=i[1]&&e<=i[3])||null}function Qp({hinge:[s,t],shut:e,open:i,w:n,t:r},a){let o=a*Math.PI/2,l=Math.cos(o),c=Math.sin(o),h=(e[0]*l+i[0]*c)*n,u=(e[1]*l+i[1]*c)*n,d=(e[0]*c-i[0]*l)*r,p=(e[1]*c-i[1]*l)*r;return[[s,t],[s+h,t+u],[s+h+d,t+u+p],[s+d,t+p]]}function tm(s){let t=s.radius,e=s.solids.filter(x=>x.y0<1.8).map(x=>x.ring),i=[],n=(x,m,f,v)=>{let S=-1,M;i.push({id:x,rest:m,leaves:f,box:vu(v,t+.01),segs:b=>b===S?M:M=xu(f(S=b))})};for(let x of s.doors){let[m,f,v,S]=x.opening,M=x.leaves[0],b=Math.abs(M.shut[0])>.5,y=b?0:1,_=Math.min(Math.abs(M.hinge[y]-x.opening[y]),Math.abs(M.hinge[y]-x.opening[y+2]))-.004;e.push(...b?[Ai(m,f,m+_,S),Ai(v-_,f,v,S)]:[Ai(m,f,v,f+_),Ai(m,S-_,v,S)]),n(x.id,x.rest,w=>x.leaves.map(C=>Qp(C,w)),x.leaves.flatMap(w=>[0,.25,.5,.75,1].flatMap(C=>Qp({...w,w:w.w*1.03},C))))}for(let x of s.lifts){let[m,f,v,S]=x.opening,[M,b,y,_]=x.car,w=(m+v)/2,C=m+on.frame,R=v-on.frame,L=S+on.car,k=w-on.half,U=w+on.half,B=L+on.deep;e.push(Ai(m,f,C,S),Ai(R,f,v,S),Ai(M,b,k,_),Ai(U,b,y,_),Ai(k,B,U,_),Ai(k,S,C,L),Ai(R,S,U,L));let z=$=>{let O=(R-C)/2*$,q=S+on.at,G=q+on.t;return[Ai(C-.02-O,q,w-on.seam-O,G),Ai(w+on.seam+O,q,R+.02+O,G)]};n(x.id,x.rest,z,[...z(0),...z(1)].flat())}let r=xu(e),a=e.map(x=>({ring:x,box:vu(x)})),[o,l,c,h]=vu([[s.bounds[0],s.bounds[1]],[s.bounds[2],s.bounds[3]]],.5),u=Math.ceil((c-o)/.25),d=Math.ceil((h-l)/.25),p=Array.from({length:u*d},()=>[]);for(let x=0;x<r.length;x+=4){let m=(b,y,_)=>mr(Math.floor((b-y)/.25),0,_-1),f=m(Math.min(r[x],r[x+2])-.5,o,u),v=m(Math.max(r[x],r[x+2])+.5,o,u),S=m(Math.min(r[x+1],r[x+3])-.5,l,d),M=m(Math.max(r[x+1],r[x+3])+.5,l,d);for(let b=S;b<=M;b++)for(let y=f;y<=v;y++)p[b*u+y].push(x)}let g=xu(s.solids.filter(x=>x.y0<1.8&&/wall|glass|shaft/.test(x.kind)).map(x=>x.ring));return{plan:s,r:t,segs:r,walls:g,polys:a,doors:i,bx:o,bz:l,nx:u,nz:d,index:p}}function pr(s,t,e,i){let n=s[t],r=s[t+1],a=s[t+2]-n,o=s[t+3]-r,l=mr(((e-n)*a+(i-r)*o)/(a*a+o*o||1),0,1);return hc=n+a*l,uc=r+o*l,Math.sqrt((e-hc)**2+(i-uc)**2)}function Sa(s,t,e){return gr(s,t,e)?0:s.reduce((i,n,r)=>Math.min(i,pr([...n,...s[(r+1)%s.length]],0,t,e)),1/0)}var on,mr,Ai,xu,vu,hc,uc,xM,dc,_u,em=Ae(()=>{on={frame:.05,at:.007,t:.026,car:.089,half:.78,deep:1.32,seam:.0015},mr=(s,t,e)=>s<t?t:s>e?e:s;Ai=(s,t,e,i)=>[[s,t],[e,t],[e,i],[s,i]],xu=s=>Float64Array.from(s.flatMap(t=>t.flatMap((e,i)=>{let n=t[(i+1)%t.length];return[e[0],e[1],n[0],n[1]]}))),vu=(s,t=0)=>s.reduce((e,[i,n])=>[Math.min(e[0],i-t),Math.min(e[1],n-t),Math.max(e[2],i+t),Math.max(e[3],n+t)],[1/0,1/0,-1/0,-1/0]);hc=0,uc=0;xM=[];dc=class{constructor(t){this.world=t}near(t,e){let i=this.world,n=Math.floor((t-i.bx)/.25),r=Math.floor((e-i.bz)/.25);return n<0||r<0||n>=i.nx||r>=i.nz?xM:i.index[r*i.nx+n]}settle(t,e,i,n=24){let{segs:r,r:a,doors:o}=this.world,l=a+2e-4;for(let c=0;c<n;c++){let h=!1,u=(p,g)=>{let x=pr(p,g,t,e);x<a&&(h=!0,x>1e-9&&(t=hc+(t-hc)*l/x,e=uc+(e-uc)*l/x))},d=this.near(t,e);for(let p=0;p<d.length;p++)u(r,d[p]);for(let p of o)if(t>p.box[0]&&t<p.box[2]&&e>p.box[1]&&e<p.box[3]){let g=p.segs(i?.[p.id]??p.rest);for(let x=0;x<g.length;x+=4)u(g,x)}if(!h)return this.x=t,this.z=e,!0}return!1}step(t,e,i,n,r){let{x:a,z:o}=t,l=!1,c=Math.max(1,Math.ceil(Math.hypot(e,i)/.04));if(e/=c,i/=c,this.clearance(a,o,n)<this.world.r-1e-6){if(!this.settle(a,o,n)||this.crosses(a,o,this.x,this.z))return{x:a,z:o,hit:!0};l=!0,a=this.x,o=this.z,r?.push([a,o])}for(let h=0;h<c;h++){if(!this.settle(a+e,o+i,n)||Math.abs(this.x-a)+Math.abs(this.z-o)>4*.04){l=!0;break}Math.abs(this.x-a-e)+Math.abs(this.z-o-i)>1e-6&&(l=!0),a=this.x,o=this.z,r?.push([a,o])}return{x:a,z:o,hit:l}}crosses(t,e,i,n,r=this.world.segs){let a=(o,l,c,h,u,d)=>(c-o)*(d-l)-(h-l)*(u-o);for(let o=0;o<r.length;o+=4)if(a(t,e,i,n,r[o],r[o+1])*a(t,e,i,n,r[o+2],r[o+3])<0&&a(r[o],r[o+1],r[o+2],r[o+3],t,e)*a(r[o],r[o+1],r[o+2],r[o+3],i,n)<0)return!0;return!1}clearance(t,e,i){let{segs:n,polys:r,doors:a}=this.world,o=this.near(t,e),l=1/0;for(let c=0;c<o.length;c++)l=Math.min(l,pr(n,o[c],t,e));if(l>.5)for(let c=0;c<n.length;c+=4)l=Math.min(l,pr(n,c,t,e));for(let c of a)if(t>c.box[0]-l&&t<c.box[2]+l&&e>c.box[1]-l&&e<c.box[3]+l){let h=c.segs(i?.[c.id]??c.rest);for(let u=0;u<h.length;u+=4)l=Math.min(l,pr(h,u,t,e))}for(let{ring:c,box:h}of r)if(t>h[0]&&t<h[2]&&e>h[1]&&e<h[3]&&gr(c,t,e))return-l;return l}field(t){let e=this.world,i=this.grid||=(()=>{let[o,l,c,h]=e.plan.bounds;return{x0:o,z0:l,nx:Math.ceil((c-o)/.1),nz:Math.ceil((h-l)/.1)}})(),n=(o,l,c,h)=>[Math.max(0,Math.ceil((o-c)/.1-.5)),Math.min(h-1,Math.floor((l-c)/.1-.5))],r=(o,l)=>{for(let c=0;c<l.length;c+=4){let[h,u]=n(Math.min(l[c],l[c+2])-.6,Math.max(l[c],l[c+2])+.6,i.x0,i.nx),[d,p]=n(Math.min(l[c+1],l[c+3])-.6,Math.max(l[c+1],l[c+3])+.6,i.z0,i.nz);for(let g=d;g<=p;g++)for(let x=h;x<=u;x++){let m=pr(l,c,i.x0+(x+.5)*.1,i.z0+(g+.5)*.1),f=g*i.nx+x;m<o[f]&&(o[f]=m)}}};if(!this.fixed){let o=this.fixed=new Float32Array(i.nx*i.nz).fill(.6);r(o,e.segs);for(let{ring:l,box:c}of e.polys){let[h,u]=n(c[0],c[2],i.x0,i.nx),[d,p]=n(c[1],c[3],i.z0,i.nz);for(let g=d;g<=p;g++)for(let x=h;x<=u;x++)gr(l,i.x0+(x+.5)*.1,i.z0+(g+.5)*.1)&&(o[g*i.nx+x]=-1)}}let a=this.fixed.slice();for(let o of e.doors)r(a,o.segs(t?.[o.id]??o.rest));return a}path(t,e,i){let n=this.field(i),{x0:r,z0:a,nx:o,nz:l}=this.grid,c=this.world.r,h=c+.01,u=o*l,d=I=>mr(Math.floor((I-r)/.1),0,o-1),p=I=>mr(Math.floor((I-a)/.1),0,l-1),g=I=>r+(I%o+.5)*.1,x=I=>a+(Math.floor(I/o)+.5)*.1,m=-1,f=.4;for(let I=p(t.z)-3;I<=p(t.z)+3;I++)for(let Z=d(t.x)-3;Z<=d(t.x)+3;Z++){let J=I*o+Z;if(Z<0||I<0||Z>=o||I>=l||n[J]<h)continue;let ct=Math.hypot(g(J)-t.x,x(J)-t.z);ct<f&&!this.crosses(t.x,t.z,g(J),x(J))&&(f=ct,m=J)}if(m<0)return null;let v=new Float32Array(u).fill(1/0),S=new Int32Array(u).fill(-1),M=new Uint8Array(u),b=p(e.z)*o+d(e.x),y=b%o,_=Math.floor(b/o),w=new _u,C=I=>n[I]>=.5?1:1+5*((.5-n[I])/(.5-c))**2,R=I=>{let Z=Math.abs(I%o-y),J=Math.abs(Math.floor(I/o)-_);return Math.max(Z,J)+.4142*Math.min(Z,J)};for(v[m]=0,w.push(m,R(m));w.size;){let I=w.pop();if(M[I])continue;if(M[I]=1,I===b)break;let Z=I%o,J=Math.floor(I/o);for(let ct=-1;ct<=1;ct++)for(let X=-1;X<=1;X++){let at=Z+X,Mt=J+ct,At=Mt*o+at;if(!X&&!ct||at<0||Mt<0||at>=o||Mt>=l||M[At]||n[At]<h)continue;let ot=v[I]+(X&&ct?1.4142:1)*(C(I)+C(At))/2;ot<v[At]&&(v[At]=ot,S[At]=I,w.push(At,ot+R(At)))}}let L=b,k=M[b]&&this.clearance(e.x,e.z,i)>=h;if(!M[b]){let I=[],Z=[this.world.walls,...this.world.doors.map(J=>[J,i?.[J.id]??J.rest]).filter(([,J])=>J<.5).map(([J,ct])=>J.segs(ct))];for(let J=0;J<u;J++)if(M[J]){let ct=Math.hypot(g(J)-e.x,x(J)-e.z);ct<2&&I.push([ct,J])}if(L=I.sort((J,ct)=>J[0]-ct[0]).find(([,J])=>!Z.some(ct=>this.crosses(e.x,e.z,g(J),x(J),ct)))?.[1],L==null)return null}let U=[];for(let I=L;I>=0;I=S[I])U.push(I);U.reverse();let B=[{x:t.x,z:t.z},...U.map(I=>({x:g(I),z:x(I)}))];k&&B.push({x:e.x,z:e.z});let z=(I,Z)=>{let J=mr((I-r)/.1-.5,0,o-1.001),ct=mr((Z-a)/.1-.5,0,l-1.001),X=Math.floor(J),at=Math.floor(ct),Mt=J-X,At=ct-at,ot=at*o+X;return(n[ot]*(1-Mt)+n[ot+1]*Mt)*(1-At)+(n[ot+o]*(1-Mt)+n[ot+o+1]*Mt)*At},$=B.map(I=>z(I.x,I.z)),O=(I,Z,J)=>{let ct=Math.ceil(Math.hypot(Z.x-I.x,Z.z-I.z)/.05);for(let X=1;X<ct;X++)if(z(I.x+(Z.x-I.x)*X/ct,I.z+(Z.z-I.z)*X/ct)<J)return!1;return!0},q=[B[0]];for(let I=0;I<B.length-1;){let Z=I+1,J=Math.min(.45,$[I],$[I+1]);for(let ct=I+2;ct<B.length&&ct-Z<40;ct++)J=Math.min(J,$[ct]),O(B[I],B[ct],J-.01)&&(Z=ct);q.push(B[Z]),I=Z}let G=[q[0]];for(let I=1;I<q.length;I++){let Z=q[I-1],J=q[I],ct=Math.max(1,Math.round(Math.hypot(J.x-Z.x,J.z-Z.z)/.1));for(let X=1;X<=ct;X++)G.push({x:Z.x+(J.x-Z.x)*X/ct,z:Z.z+(J.z-Z.z)*X/ct})}for(let I=0;I<80;I++)for(let Z=1;Z<G.length-1;Z++){let J=G[Z],ct=G[Z-1],X=G[Z+1],at=z(J.x,J.z),Mt=J.x+((ct.x+X.x)/2-J.x)*.7,At=J.z+((ct.z+X.z)/2-J.z)*.7;if(at<.45){let Ut=z(J.x+.05,J.z)-z(J.x-.05,J.z),xe=z(J.x,J.z+.05)-z(J.x,J.z-.05),Ft=Math.hypot(Ut,xe);Ft>.02&&(Mt+=Ut/Ft*(.45-at)*.12,At+=xe/Ft*(.45-at)*.12)}let ot=z(Mt,At);(ot>=h+.01||ot>=at)&&(J.x=Mt,J.z=At)}for(let I of G.slice(1,-1))this.settle(I.x,I.z,i)&&Math.hypot(this.x-I.x,this.z-I.z)<.1&&(I.x=this.x,I.z=this.z);return G}reach(t,e,i=.1){let[n,r,a,o]=this.world.plan.bounds,l=Math.ceil((a-n)/i),c=Math.ceil((o-r)/i),h=new Uint8Array(l*c),u=(p,g)=>{let x=Math.floor((p-n)/i),m=Math.floor((g-r)/i);return x<0||m<0||x>=l||m>=c?-1:m*l+x},d=[[t.x,t.z]];h[u(t.x,t.z)]=1;for(let p=0;p<d.length;p++){let[g,x]=d[p],m=u(g,x),f=m%l,v=Math.floor(m/l);for(let S=-1;S<=1;S++)for(let M=-1;M<=1;M++){let b=f+M,y=v+S,_=y*l+b;if(b<0||y<0||b>=l||y>=c||h[_])continue;let w=this.step({x:g,z:x},n+(b+.5)*i-g,r+(y+.5)*i-x,e);u(w.x,w.z)===_&&(h[_]=1,d.push([w.x,w.z]))}}return{cell:i,x0:n,z0:r,nx:l,nz:c,seen:h,places:d,has:(p,g)=>{let x=u(p,g);return x>=0&&!!h[x]}}}},_u=class{k=[];v=[];get size(){return this.k.length}push(t,e){let i=this.k,n=this.v,r=i.length;for(;r;){let a=r-1>>1;if(i[a]<=e)break;i[r]=i[a],n[r]=n[a],r=a}i[r]=e,n[r]=t}pop(){let t=this.k,e=this.v,i=e[0],n=t.pop(),r=e.pop(),a=t.length;if(a){let o=0;for(;;){let l=2*o+1;if(l>=a||(l+1<a&&t[l+1]<t[l]&&l++,t[l]>=n))break;t[o]=t[l],e[o]=e[l],o=l}t[o]=n,e[o]=r}return i}}});var vM,Jn,_i,fc,im=Ae(()=>{vM=Math.PI/180,Jn={speed:4.2,turn:130*vM,push:6,rate:3.2,gain:4,holdRate:40,holdGain:120,longest:3.6},_i=class{constructor(t=0,e=8){this.value=t,this.speed=0,this.quick=e}set(t,e=0){return this.value=t,this.speed=e,this}to(t,e){let i=this.quick,n=this.value-t,r=this.speed+i*n,a=Math.exp(-i*e);return this.speed=(this.speed-i*r*e)*a,this.value=t+(n+r*e)*a}},fc=class{playing=!1;direction=1;speed=1;frame=1;stop=0;#e=null;#t=new _i(0,7);#h=null;#d=null;#r=null;#s;constructor({fps:t,frames:e,stops:i},n=()=>{}){this.fps=t,this.frames=e,this.stops=i,this.#s=n}load(t){let e=t.length/4,i=this.fps,n=this.#h=new Uint8Array(e),r=new Float32Array(e),a=4;this.stops.forEach((l,c)=>n.fill(1,this.begin(c)-1,l.frame-1));for(let l=0;l<e;l++){let c=v=>{let S=Math.min(Math.max(l+v,0),e-1)*4;return[t[S],t[S+1],t[S+2],t[S+3]]},h=c(-a),u=c(0),d=c(a),p=[0,1,2,3].map(v=>(u[v]-h[v])*i/a),g=[0,1,2,3].map(v=>(d[v]-u[v])*i/a),x=Math.max(Math.hypot(p[0],p[1]),Math.hypot(g[0],g[1])),m=Math.max(Math.hypot(p[2],p[3]),Math.hypot(g[2],g[3])),f=Math.hypot(g[0]-p[0],g[1]-p[1])*i/a;r[l]=n[l]?Jn.holdRate:Math.max(1,Math.min(Jn.rate,Jn.speed/x,Jn.turn/m,Math.sqrt(Jn.push/f)))}this.#d={1:r.slice(),[-1]:r.slice()};let o=(l,c,h)=>{l[c]=Math.min(l[c],Math.sqrt(l[h]**2+2*this.#p(c)/i))};for(let l=e-2;l>=0;l--)o(this.#d[1],l,l+1);for(let l=1;l<e;l++)o(this.#d[-1],l,l-1);this.#e=t}#p(t){return this.#h[t]?Jn.holdGain:Jn.gain}#u(t,e){return Math.min(Math.max(e>0?Math.floor(t)-1:Math.ceil(t)-2,0),this.frames-2)}#x(t,e,i){let n=this.#u(t,i);return Math.min(this.#d[i][n],Math.sqrt(1+2*this.#p(n)*Math.abs(e-t)/this.fps))}#T(t){let e=Math.sign(t-this.frame),i=0,n=Math.max(0,this.rate*e);for(let r=this.frame;e&&(t-r)*e>0;r+=e){let a=n;n=Math.min(this.#x(r,t,e),Math.sqrt(n*n+2*this.#p(this.#u(r,e))/this.fps)),i+=2/this.fps/(a+n)}return i}get ready(){return!!this.#e}get moving(){return this.#t.value!==0}get rate(){return this.#t.value}begin(t){return Math.max(1,Math.round(this.stops[t].frame-this.stops[t].hold*this.fps))}end(t){return this.stops[t].frame}pose(t=this.frame){let e=this.#e,i=Math.min(Math.max(t,1),this.frames)-1,n=Math.min(Math.floor(i),this.frames-2),r=i-n,a=n*4,o=l=>e[a+l]+(e[a+4+l]-e[a+l])*r;return{x:o(0),z:o(1),yaw:o(2),pitch:o(3)}}play({direction:t=this.direction,speed:e=this.speed,from:i}={}){i!=null&&this.seek(i),this.direction=t<0?-1:1,this.speed=Math.min(2,Math.max(.5,e)),this.playing=!0,this.#r==null&&(this.direction>0?this.frame>=this.frames:this.frame<=1)&&this.#o(this.direction>0?1:this.frames),this.#s()}pause(){this.playing=!1,this.#r=null,this.#s()}pace(t){this.speed=Math.min(2,Math.max(.5,t)),this.#s()}seek(t){this.#r=null,this.#t.set(0),this.#o(Math.min(Math.max(t,1),this.frames)),this.#s()}find(t,e=this.#r??this.frame){let i=t>0?this.stops.findIndex((a,o)=>this.begin(o)>e+1):this.stops.findLastIndex(a=>a.frame<e-1);if(i<0)return null;let n=this.direction>0?this.begin(i):this.end(i),r=this.ready?this.#T(n):0;return{stop:i,frame:n,time:r,far:r>Jn.longest}}go(t){this.#r=t,this.#s()}update(t,e=!1){if(!this.ready)return!1;let i=this.frame,n=this.#r,r=i,a=this.#t.value;if(n!=null){let l=Math.sign(n-r)||1,c=a*l;for(let h=Math.ceil(Math.abs(c))+2,u=t/h;h&&(n-r)*l>0;h--){let d=this.#p(this.#u(r,l))*u;c=e?Math.max(0,c-3*d):Math.min(c+d,this.#x(r,n,l)),r+=l*c*this.fps*u}(n-r)*l<=0?(r=n,this.#r=null,c=this.playing?this.speed:0,a=this.direction*c):a=l*c,this.#t.set(a)}else{let l=e||!this.playing?0:this.direction*this.speed;a=this.#t.to(l,t),!l&&Math.abs(a)<.004&&(this.#t.set(0),a=0),r+=a*this.fps*t}let o=r>=this.frames&&a>0||r<=1&&a<0;return o&&(r=Math.min(Math.max(r,1),this.frames),this.#t.set(0)),this.#o(r),o&&this.playing&&this.#r==null&&(this.playing=!1,this.#s()),this.frame!==i}#o(t){this.frame=t;let e;this.direction>0?(e=this.stops.findLastIndex((i,n)=>this.begin(n)<=t+.01),e<0&&(e=0)):(e=this.stops.findIndex(i=>i.frame>=t-.01),e<0&&(e=this.stops.length-1)),e!==this.stop&&(this.stop=e,this.#s())}}});var _M,nm,yM,xr,MM,sm,SM,bM,wM,rm,pc,am=Ae(()=>{_M={look:3,stick:7,pan:0},nm=7,yM=700,xr={KeyW:["ahead",1],ArrowUp:["ahead",1],KeyS:["ahead",-1],ArrowDown:["ahead",-1],KeyD:["right",1],KeyA:["right",-1],ArrowLeft:["turn",1],ArrowRight:["turn",-1],ShiftLeft:["fast",1],ShiftRight:["fast",1]},MM=new Set([...Object.keys(xr),"KeyQ","KeyR","Space","Enter","NumpadEnter","Escape"]),sm="input:not([type=range], [type=checkbox], [type=radio], [type=button]), textarea, select, [contenteditable]:not([contenteditable=false]), dialog, [role=dialog], [role=alertdialog], [role=menu], [role=listbox]",SM="input[type=range], input[type=radio], [role=slider], [role=radiogroup], [role=tablist]",bM=CSS.supports("selector(dialog:modal)")?"dialog:modal":"dialog[open][aria-modal=true]",wM={ahead:0,right:0},rm=(s,t,e)=>s<t?t:s>e?e:s,pc=class{#e=new Set;#t=new Map;#h=null;#d=!0;#r=!1;#s;#p;constructor(t,e){this.#p=t,this.#s=e,Object.assign(t.style,{touchAction:"none",userSelect:"none",webkitUserSelect:"none",webkitTouchCallout:"none"}),addEventListener("keydown",n=>this.#T(n)),addEventListener("keyup",n=>{this.#e.delete(n.code),n.key==="Meta"&&this.release()}),addEventListener("blur",()=>this.release()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.release()}),addEventListener("focusin",n=>{n.target.closest?.(sm)&&this.#e.clear()}),t.addEventListener("pointerdown",n=>this.#y(n)),t.addEventListener("pointermove",n=>this.#v(n)),t.addEventListener("pointerup",n=>this.#m(n,!0));for(let n of["pointercancel","lostpointercapture"])t.addEventListener(n,r=>this.#m(r,!1));t.addEventListener("contextmenu",n=>n.preventDefault()),t.addEventListener("wheel",n=>{if(n.preventDefault(),!this.#d)return;let[r,a]=this.#o(n),o=(n.deltaY||(n.shiftKey?n.deltaX:0))*(n.deltaMode===1?33:n.deltaMode===2?600:1);n.ctrlKey?this.#r&&e.pinch(Math.exp(-rm(o,-25,25)*.01),r,a,0,0):e.wheel(o,r,a)},{passive:!1});let i=1;for(let n of["gesturestart","gesturechange","gestureend"])t.addEventListener(n,r=>{r.preventDefault(),n==="gesturechange"&&this.#d&&this.#r&&!this.#t.size&&e.pinch(r.scale/i,...this.#o(r),0,0),i=r.scale},{passive:!1})}get move(){let t=this.#u("ahead"),e=this.#u("right"),i=Math.hypot(t,e);return i?{ahead:t/i,right:e/i}:this.#h||wM}get turn(){return this.#u("turn")}get fast(){return this.#u("fast")>0}#u(t){let e=0;for(let i of this.#e)xr[i][0]===t&&(e+=xr[i][1]);return rm(e,-1,1)}set enabled(t){this.#d=t,t||this.release()}set plan(t){t!==this.#r&&(this.#r=t,this.release())}release(){this.#e.clear(),this.#t.clear(),this.#x()}#x(){this.#h&&(this.#h=null,this.#s.stick({active:!1,x:0,y:0,dx:0,dy:0}))}#T(t){if(t.key==="Meta")return this.release();let{code:e}=t,i=e.startsWith("Arrow"),n=t.target.closest?t.target:document.body;if(!this.#d||!MM.has(e)||t.ctrlKey||t.metaKey||t.altKey||t.defaultPrevented||n.closest(sm)||i&&n.closest(SM)||document.querySelector(bM))return;let r=!t.repeat&&this.#s.key(e);xr[e]&&this.#e.add(e),(r||xr[e]?.[0]!=="fast"&&(xr[e]||/^Key/.test(e)))&&t.preventDefault()}#o(t){let e=this.#p.getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}#y(t){if(!this.#d)return;let e=t.pointerType==="touch",[i,n]=this.#o(t),r=[...this.#t.values()],a=r.filter(l=>l.kind==="look").length,o="look";if(e)this.#r?o=a<2?"look":"idle":i<this.#p.clientWidth/2&&!r.some(l=>l.kind==="stick")?o="stick":a&&(o="idle");else if(t.button===2||t.button===0&&t.ctrlKey){if(!this.#r)return;o="pan"}else if(t.button)return;for(let l of r)l.far=1/0;this.#t.set(t.pointerId,{kind:o,touch:e,x:i,y:n,x0:i,y0:n,far:r.length?1/0:0,t:t.timeStamp}),document.activeElement?.blur();try{this.#p.setPointerCapture(t.pointerId)}catch{}}#v(t){let e=this.#t.get(t.pointerId);if(!e)return;if(!e.touch&&!t.buttons)return this.#m(t,!1);let[i,n]=this.#o(t),r=i-e.x,a=n-e.y;if(e.far=Math.max(e.far,Math.hypot(i-e.x0,n-e.y0)),!(e.kind!=="idle"&&e.far<=(e.touch?nm-1:_M[e.kind]))){if(e.x=i,e.y=n,e.kind==="stick"){let o=(i-e.x0)/48,l=(n-e.y0)/48,c=Math.hypot(o,l),h=Math.min(c,1),u=Math.max(0,h-.14)/(1-.14)/(h||1);c>1&&(o/=c,l/=c),this.#h={ahead:-l*u,right:o*u},this.#s.stick({active:!0,x:e.x0,y:e.y0,dx:o,dy:l})}else if(e.kind==="pan")this.#s.pan(r,a,i,n);else if(e.kind==="look"){let o=this.#r&&e.touch&&[...this.#t.values()].find(l=>l!==e&&l.kind==="look");o?this.#s.pinch(Math.hypot(i-o.x,n-o.y)/Math.max(1,Math.hypot(i-r-o.x,n-a-o.y)),(i+o.x)/2,(n+o.y)/2,r/2,a/2):this.#s.look(r,a,e.touch)}}}#m(t,e){let i=this.#t.get(t.pointerId);i&&(this.#t.delete(t.pointerId),i.kind==="stick"&&this.#x(),e&&i.far<=nm&&i.kind!=="pan"&&!(i.touch&&t.timeStamp-i.t>yM)&&this.#s.click(...this.#o(t)))}}});var pm={};Aa(pm,{Pilot:()=>bu});function Su(s){let t=[0],e=s.length-1;for(let n=1;n<=e;n++)t.push(t[n-1]+Ne(s[n].x-s[n-1].x,s[n].z-s[n-1].z));let i=s.map((n,r)=>{let a=ln(0,r-1),o=Hi(e,r+1),l=t[o]-t[a]||1;return{x:(s[o].x-s[a].x)/l,z:(s[o].z-s[a].z)/l}});return{len:t[e],at(n){let r=1;for(;r<e&&t[r]<n;)r++;let a=s[r-1],o=s[r],l=t[r]-t[r-1],c=Ze((n-t[r-1])/(l||1),0,1),h=u=>a[u]+(o[u]-a[u])*ba(c)+l*c*(1-c)*(i[r-1][u]*(1-c)-i[r][u]*c);return{x:h("x"),z:h("z")}}}}var hn,Hi,ln,cn,Ne,Li,Vi,Kn,um,dm,_r,EM,fm,yr,me,Ze,ba,mc,om,yu,vr,lm,TM,AM,RM,CM,Mu,cm,PM,IM,bu,hm,gc,xc,wu,mm=Ae(()=>{em();im();am();({PI:hn,min:Hi,max:ln,abs:cn,hypot:Ne,sin:Li,cos:Vi,tan:Kn,atan:um,atan2:dm,exp:_r,sqrt:EM,round:fm}=Math),yr=2*hn,me=hn/180,Ze=(s,t,e)=>s<t?t:s>e?e:s,ba=s=>s*s*(3-2*s),mc=(s,t)=>t-s-yr*fm((t-s)/yr),om=(s,t)=>dm(s.z-t.z,t.x-s.x),yu=2.2,vr=-.0286,lm=72*me,TM=80*me,AM=85*me,RM=2.1,CM=3.5,Mu=1.5,cm=3.5,PM=[[0,0,11,2.998],[11.4,0,18,2.998],[13.894,0,22,9.872],[9.4,7.238,12.395,9.829],[13.894,16.557,22,19.358],[13.898,10.95,16.257,15.679],[9.508,17.378,12.395,18.448]],IM=(s,t,e)=>s==="CAFETERIA"?"terrazzo":/MALE-TOILET$/.test(s)?"tile":/^(HEAD-)?CABIN|^MEETING|^CONFERENCE/.test(s)||PM.some(i=>t>i[0]&&t<i[2]&&e>i[1]&&e<i[3])?"carpet":"stone",bu=class{mode="walk";room=null;doors={};#e={};#t=!0;#h=0;#d=0;#r=!1;#s=null;#p=!1;#u=new _i(0,10);#x=new _i(0,10);#T=new _i(0,8);#o={yaw:0,pitch:0};#y=new _i(0,22);#v=new _i(0,22);#m={x:0,z:0,yaw:0,pitch:0};#I={x:0,z:0};#b=9;#M=0;#g=null;#a=null;#l=null;#i=null;#n=null;#c;#S={};#U=-9;#A=.3;#R="right";#L=0;constructor(t,e){let i=t.plan,n=tm(i),[r,a,o]=i.start;Object.assign(this,{office:t,canvas:e,plan:i,walker:new dc(n)});for(let l of n.doors){let c=t.movers.find(h=>h.id===l.id)||{open:l.rest,target:l.rest};this.doors[l.id]=c.open,this.#S[l.id]={...l,m:c,opening:[...i.doors,...i.lifts].find(h=>h.id===l.id).opening,sweep:Array.from({length:11},(h,u)=>l.leaves(u/10)).flat(),again:0}}this.pose={x:r,y:i.eye,z:a,yaw:o,pitch:vr},this.#c=new wu(i.bounds),this.#E(this.pose),this.#w(this.pose,i.fov),this.tour=new fc(i.tour,()=>this.#f("tour",this.tour)),fetch(t.data+i.tour.file).then(l=>l.ok?l.arrayBuffer():Promise.reject(l.status)).then(l=>{this.tour.load(new Float32Array(l)),this.#s?.()}).catch(l=>console.error("The tour could not be loaded:",l)),t.on("mover",l=>this.#f("door",l)),this.input=new pc(e,{look:(l,c,h)=>this.#nt(l,c,h),click:(l,c)=>this.#at(l,c),wheel:(l,c,h)=>this.#st(l,c,h),key:l=>this.#rt(l),pinch:(l,c,h,u,d)=>{this.#i||(this.#c.zoom(1/l,this.#N(c-u,h-d,this.#c.camera())),this.#Y(u,d,c,h))},pan:(l,c,h,u)=>this.#Y(l,c,h,u),stick:l=>{(!l.active||this.mode!=="opening"&&!this.#i)&&this.#f("stick",l)}})}on(t,e){return(this.#e[t]||=new Set).add(e),()=>this.#e[t].delete(e)}#f(t,e){for(let i of[...this.#e[t]||[]])i(e)}get enabled(){return this.#t}set enabled(t){this.#t=this.input.enabled=!!t}update(t){if(t=Hi(t,.1),!(t>0))return;this.#h+=t,this.#b+=t;for(let a in this.#S)this.doors[a]=this.#S[a].m.open;this.#n&&this.#ut(t);let{pose:e,office:i}=this,n={...e},r=this.#m;this.#i?this.#mt(t):this.mode==="plan"?this.#gt(t):(this.#l?this.#ct(t):this.mode==="tour"?this.#dt(t):this.#W(t),r.x=(e.x-n.x)/t,r.z=(e.z-n.z)/t,r.yaw=mc(n.yaw,e.yaw)/t,r.pitch=(e.pitch-n.pitch)/t,this.#et(t),this.#F(t),this.mode==="walk"&&!this.#l&&this.#lt(),this.#w(e,this.plan.fov)),i.setVisitor(e.x,e.z)}#w(t,e){let{office:i}=this,n=i.camera;n.position.set(t.x,t.y,t.z),n.rotation.set(t.pitch,t.yaw-hn/2,0),n.updateMatrixWorld(),e!==this.#d&&i.fovAcross(this.#d=e)}#_(t){t!==this.mode&&(this.mode==="tour"&&(this.tour.playing=!1,this.tour.seek(this.tour.frame)),this.mode=t,this.#p=t==="tour",this.input.plan=t==="plan",this.#f("mode",t))}#F(t,e){let i=Ma(this.plan,this.pose.x,this.pose.z);if(!i||i.id===this.room?.id){this.#L=0;return}this.#L+=t,(e||this.#L>.25)&&(this.#L=0,this.room={id:i.id,name:i.name},this.#f("room",this.room))}#et(t){let{pose:e}=this,i=Ne(this.#m.x,this.#m.z);if(i<.15){this.#A=.3;return}i>3||(this.#A-=i*t,!(this.#A>0)&&(this.#A=.35+.26*i,this.#R=this.#R==="left"?"right":"left",this.#f("step",{floor:IM(this.room.id,e.x,e.z),foot:this.#R,pace:i})))}#E({x:t,z:e,yaw:i,pitch:n=vr}){Object.assign(this.pose,{x:t,z:e,yaw:i,pitch:n}),this.#z(i,n);for(let r of[this.#u,this.#x,this.#T])r.set(0);this.#M=0,this.#g=null,this.#b=9,this.#A=.3,Object.assign(this.#m,{x:0,z:0,yaw:0,pitch:0}),this.#F(0,!0)}#z(t,e,i=0,n=0){this.#o={yaw:t+i/this.#y.quick,pitch:e+n/this.#v.quick},this.#y.set(t,i),this.#v.set(e,n)}#G(){let{x:t,z:e}=this.#m,i=Vi(this.pose.yaw),n=Li(this.pose.yaw);this.#u.set(t*i-e*n),this.#x.set(t*n+e*i)}#W(t){let{pose:e,input:i,plan:n}=this,r=i.move,a=r.ahead||r.right,o=i.fast?yu:n.speed,l=this.#o;if(i.turn&&(this.#b=0),l.yaw+=this.#T.to(i.turn*TM,t)*t,this.#g!=null){let c=ba(this.#g/.9);this.#g=Hi(.9,this.#g+t);let h=(ba(this.#g/.9)-c)*hn;l.yaw+=h,this.#y.value+=h,this.#g===.9&&(this.#g=null)}if(a&&(this.#M=0,this.#a&&this.#D()),this.#a)this.#it(t);else{let c=this.#u.to(a?r.ahead*o:Ze(this.#M*3,-n.speed,n.speed),t),h=this.#x.to(r.right*o,t),u=this.#M-c*t;this.#M=u*this.#M>0&&cn(u)>.004?u:0,!a&&!this.#M&&Ne(c,h)<.003&&(this.#u.set(0),this.#x.set(0));let d=Vi(e.yaw),p=Li(e.yaw),g=this.#I.x=d*c+p*h,x=this.#I.z=d*h-p*c,m=ln(.2,t),f=this.walker.step(e,g*m,x*m,this.doors),v=this.walker.step(e,(f.x-e.x)*t/m,(f.z-e.z)*t/m,this.doors);e.x=v.x,e.z=v.z}e.yaw=this.#y.to(l.yaw,t),e.pitch=this.#v.to(l.pitch,t)}walkTo(t,e,i=null){if(this.mode==="plan"||this.mode==="opening"||this.#i||this.#n||this.#l)return!1;this.leaveTour();let{pose:n,walker:r,plan:a}=this,o=f=>Object.fromEntries(Object.entries(this.#S).map(([v,S])=>[v,S.rest||f||S.m.target])),l=[n,{x:n.x,z:n.z}],c=Ne(t-n.x,e-n.z)<.1?l:r.path(n,{x:t,z:e},o(0));if(!c){let f=Object.values(this.#S).filter(b=>!b.rest&&!b.m.target);if(c=r.path(n,{x:t,z:e},o(1)),!c)return!1;let v,S=({opening:b})=>({x:(b[0]+b[2])/2,y:1.5,z:(b[1]+b[3])/2}),M=c.findIndex(b=>v=f.find(y=>Ne(S(y).x-b.x,S(y).z-b.z)<1||y.sweep.some(_=>Sa(_,b.x,b.z)<a.radius+.05)));if(M<0)return!1;c=M>1?c.slice(0,M):l,i=S(v)}let h=Su(c.map(f=>({x:f.x,z:f.z}))),u=h.at(h.len),d=h.at(.2),p=Ne(d.x-n.x,d.z-n.z)||1,{x:g,z:x}=this.#m,m=ln(0,(g*(d.x-n.x)+x*(d.z-n.z))/p);return this.#a={...h,end:u,look:i,s:0,goal:null,pace:new _i(m,7),head:new _i(0,3.2),nod:new _i(0,2.2),x:0,z:0,dx:g-m*(d.x-n.x)/p,dz:x-m*(d.z-n.z)/p,wait:0,tries:0,t:0},this.#M=0,this.#b=9,this.#f("target",{x:u.x,z:u.z}),!0}#D(){this.#a=null,this.#G(),this.#f("target",null)}#it(t){let e=this.#a,{pose:i,plan:n}=this,r=this.#o,a=e.len-e.s,o=1,l=!0;if(e.t+=t,this.#b<Mu)e.head.speed=e.nod.speed=0;else if(e.look||e.len>.8){let S=e.look&&a<.9;if(S?e.goal=om(e.end,e.look):a>.5&&(e.goal=om(i,e.at(e.s+1.3))),e.goal!=null){let M=mc(r.yaw,e.goal),b=2*AM/3.2;e.head.value=r.yaw,r.yaw=e.head.to(r.yaw+Ze(M,-b,b),t),l=!S||cn(M)<me||e.t>30,a>.5&&(o=Ze(1.5-cn(M)/(50*me),0,1))}e.nod.value=r.pitch,r.pitch=e.nod.to(S?Ze(dm(e.look.y-n.eye,Ne(e.look.x-e.end.x,e.look.z-e.end.z)),-25*me,12*me):vr,t)}let c=e.pace.to((this.input.fast?yu:n.speed)*o,t),h=Hi(EM(2.4*a),3.5*a+.02),u=Ne(e.x,e.z)>.15;c>h&&e.pace.set(c=h,0),u||(e.s=Hi(e.len,e.s+c*t));let d=e.at(e.s),p=_r(-4*t),g=_r(-7*t);e.dx*=g,e.dz*=g;let x=d.x+e.x*p+e.dx*t-i.x,m=d.z+e.z*p+e.dz*t-i.z,f=ln(1,Ne(x,m)/(yu*1.1*t)),v=this.walker.step(i,x/f,m/f,this.doors);if(e.x=v.x-d.x,e.z=v.z-d.z,i.x=v.x,i.z=v.z,e.wait=u?e.wait+t:0,e.wait>2.5){let S=e.tries+1;if(S>1||!this.walkTo(e.end.x,e.end.z,e.look))return this.#D();this.#a.tries=S;return}a<.005&&l&&(this.#a=null,this.#u.set(0),this.#x.set(0),this.#f("target",null))}turnRound(){if(this.mode==="plan"){this.#c.goal.yaw+=hn;return}this.mode==="opening"||this.#i||this.#n||this.#g!=null||(this.leaveTour(),this.#a&&this.#D(),this.#g=0)}home(){if(this.mode==="opening")return this.skipOpening();let[t,e,i]=this.plan.start,n={x:t,z:e,yaw:i,pitch:vr};if(this.mode==="plan"||this.#i)return this.#V(n);this.leaveTour(),this.#a&&this.#D();let r=this.#K(n);r?this.#k(r,n,()=>this.#E(n)):this.#C(()=>{this.#P(),this.#E(n)})}goTo(t){let e=[...this.plan.rooms,...this.plan.areas].find(i=>i.id===t);return e?(this.#n&&(this.#n=null,this.#f("fade",{on:!1,ms:420})),this.#P(),this.#E(this.#X(e)),this.#_("walk"),this.#w(this.pose,this.plan.fov),!0):!1}#X(t){let[e,i,n]=t.enter,{walker:r,doors:a}=this,o=(c,h)=>r.clearance(c,h,a)>this.plan.radius+.01,l=o(e,i)?{x:e,z:i}:this.#q(e,i,n,(c,h)=>o(c,h)&&Ma(this.plan,c,h)===t&&!r.crosses(e,i,c,h))||{x:e,z:i};return{x:l.x,z:l.z,yaw:n}}#q(t,e,i,n){let r=null,a=1/0,o=Vi(i),l=Li(i);for(let c=.1;c<1.35&&c<a;c+=.1)for(let h=0;h<24;h++){let u=Vi(h*yr/24),d=Li(h*yr/24),p=c*(1.4+.4*(u*o-d*l));p<a&&n(t+u*c,e+d*c)&&(a=p,r={x:t+u*c,z:e+d*c})}return r}#nt(t,e,i){if(this.mode==="opening"||this.#i||this.#l?.to)return;if(this.mode==="plan")return this.#c.turn(t,e);let n=2*Kn(this.office.camera.fov*me/2)/this.canvas.clientHeight*(i?2.4:1.35),r=this.mode==="tour"?this.tour.pose().pitch:0,a=this.#o;this.#y.quick=this.#v.quick=i?18:22,a.yaw+=t*n,a.pitch=Ze(a.pitch+e*n,-lm-r,lm-r),this.#b=0}#st(t,e,i){if(!(this.#i||this.#n||this.mode==="opening")){if(this.mode==="plan")return this.#c.zoom(_r(Ze(t,-240,240)*.0016),this.#N(e,i,this.#c.camera()));if(this.mode==="tour"){if(this.tour.playing)return;this.leaveTour()}this.#a||(this.#M=Ze(this.#M-t*.006,-1.8,1.8))}}#Y(t,e,i,n){if(this.#i||this.mode!=="plan")return;let r=this.#c.camera();this.#c.move(this.#N(i-t,n-e,r),this.#N(i,n,r))}#rt(t){if(this.mode==="opening")return t.startsWith("Shift")?!1:(this.skipOpening(),!0);if(t==="KeyQ")this.turnRound();else if(t==="KeyR")this.home();else return/^(Key|Arrow)/.test(t)&&this.leaveTour(),!1;return!0}#at(t,e){if(this.mode==="opening")return this.skipOpening();if(this.#i||this.#n||this.#l)return;if(this.mode==="plan"){let y=this.#ot(t,e);y&&this.#V(this.#X(y));return}let{clientWidth:i,clientHeight:n}=this.canvas,{office:r}=this,a=r.pick(2*t/i-1,1-2*e/n),o=a?.mover&&r.movers.find(y=>y.id===a.mover);if(this.mode==="tour"&&this.tour.playing&&(!o||this.#S[o.id]))return;if(o)return this.#J(o.id,o.target>.5?0:1);if(a?.floor)return void this.walkTo(a.point.x,a.point.z);let l=this.#N(t,e,this.pose),[c,h,u,d]=this.plan.bounds;if(l&&l.x>c&&l.x<u&&l.z>h&&l.z<d&&this.#$(this.pose,l)===1)return void this.walkTo(l.x,l.z);if(!a||a.point.y>2.2)return;let{point:p,normal:g}=a,{pose:x}=this,m=.35/ln(.35,Ne(g.x,g.z)),f=p.x+g.x*m,v=p.z+g.z*m,S=Ne(x.x-f,x.z-v)||1,M=(x.x-f)/S,b=(x.z-v)/S;for(let y=0;y<S;y+=.05)if(Ne(f+M*y-p.x,v+b*y-p.z)>=.9&&this.walker.clearance(f+M*y,v+b*y,this.doors)>=.3){if(this.walkTo(f+M*y,v+b*y,p))return;y+=.3}this.walkTo(x.x,x.z,p)}#N(t,e,i){let{clientWidth:n,clientHeight:r}=this.canvas,a=Kn(this.office.camera.fov*me/2),o=(2*t/n-1)*a*n/r,l=(1-2*e/r)*a,c=Vi(i.yaw),h=Li(i.yaw),u=Vi(i.pitch),d=Li(i.pitch),p=d+u*l,g=-i.y/p;return p<-.02?{x:i.x+(c*u+h*o-c*d*l)*g,z:i.z+(c*o-h*u+h*d*l)*g}:null}#$(t,e){let i=e.x-t.x,n=e.z-t.z,r=1;for(let{kind:a,ring:o,y0:l,y1:c}of this.plan.solids){if(a==="glass")continue;let h=gr(o,e.x,e.z)?[1]:[];o.forEach(([d,p],g)=>{let[x,m]=o[(g+1)%o.length],f=x-d,v=m-p,S=i*v-n*f,M=((d-t.x)*v-(p-t.z)*f)/S,b=((d-t.x)*n-(p-t.z)*i)/S;M>0&&M<1&&b>=0&&b<=1&&h.push(M)});let u=ln(Hi(...h),1-c/t.y);h.length>1&&u<=Hi(ln(...h),1-l/t.y)&&(r=Hi(r,u))}return r}#ot(t,e){let{plan:i}=this,n=this.#c.camera(!0),r=this.#N(t,e,n);if(!r)return null;let a=r.x-n.x,o=r.z-n.z,l=this.#$(n,r),c=l<1?l-.05/Ne(a,o):1;return Ma(i,n.x+a*c,n.z+o*c)||Ma(i,r.x,r.z)}#lt(){let{pose:t,office:e,plan:i}=this;for(let n in this.#S){let r=this.#S[n],{m:a,opening:o}=r;a.open!==a.target&&r.leaves(a.open).some(l=>Sa(l,t.x,t.z)<i.radius-.03)?e.move(n,a.target?0:1):r.rest&&!a.target?this.#h>r.again&&this.#Z(o,RM)&&this.#J(n,1):!r.rest&&a.target&&Ne(t.x-(o[0]+o[2])/2,t.z-(o[1]+o[3])/2)>CM&&!this.#Z(o,6)&&e.move(n,0)}}#Z([t,e,i,n],r){let a=this.#a,{pose:o}=this,l=this.#I,c=Ne(l.x,l.z);if(!a&&c<.3)return!1;for(let h=0;h<=r;h+=.1){let u=a?a.at(a.s+h).x:o.x+l.x/c*h,d=a?a.at(a.s+h).z:o.z+l.z/c*h;if(u>t-.05&&u<i+.05&&d>e-.05&&d<n+.05)return!0}return!1}#J(t,e){let i=this.#S[t],{office:n,pose:r,walker:a,doors:o}=this;if(!i)return n.move(t,e);let l=i.box,c=(d,p)=>d<l[0]||d>l[2]||p<l[1]||p>l[3]||i.sweep.every(g=>Sa(g,d,p)>this.plan.radius+.01);if(c(r.x,r.z))return n.move(t,e);let h=this.#q(r.x,r.z,r.yaw,(d,p)=>{let g=a.step(r,d-r.x,p-r.z,o);return Ne(g.x-d,g.z-p)<.01&&c(d,p)});if(!h){i.again=this.#h+.5;return}let u=this.#a;this.#a=null,this.#k(Su([{...r},h]),null,()=>{n.move(t,e),u&&!this.walkTo(u.end.x,u.end.z,u.look)&&this.#f("target",null)},.35+.5*Ne(h.x-r.x,h.z-r.z))}#K(t){let{pose:e,walker:i,doors:n}=this,r=Ne(t.x-e.x,t.z-e.z);if(r>cm||this.#n)return null;let a=r<.3&&!i.crosses(e.x,e.z,t.x,t.z)?[{...e},t]:i.path(e,t,n),o=a&&Su(a),l=o?.at(o.len);return o&&o.len<=cm&&Ne(l.x-t.x,l.z-t.z)<.01?o:null}#k(t,e,i,n){let{yaw:r,pitch:a}=this.pose,o=e?mc(r,e.yaw):0;this.#g=null,this.#M=0,this.#l={way:t,to:e,then:i,t:0,T:n??Ze(ln(t.len/1.6,cn(o)/1.7)+.5,.6,3),yaw:r,pitch:a,turn:o,v:{...this.#m}}}#ct(t){let e=this.#l,{pose:i}=this;e.t=Hi(e.T,e.t+t);let n=ba(e.t/e.T),r=(1-_r(-6*e.t))/6,a=e.way.at(e.way.len*n),o=(c,h,u)=>(c+h*r)*(1-n)+u*n,l=this.walker.step(i,a.x+e.v.x*r*(1-n)-i.x,a.z+e.v.z*r*(1-n)-i.z,this.doors);i.x=l.x,i.z=l.z,e.to?(i.yaw=o(e.yaw,e.v.yaw,e.yaw+e.turn),i.pitch=o(e.pitch,e.v.pitch,e.to.pitch)):(i.yaw=this.#y.to(this.#o.yaw,t),i.pitch=this.#v.to(this.#o.pitch,t)),e.t===e.T&&(this.#l=null,this.#u.set(0),this.#x.set(0),e.then?.())}#C(t,e=null,i=!1){let n=this.#n;if(n){Object.assign(n,{change:t,frame:e,plan:i,done:!1});return}this.#n={t:0,shown:0,change:t,frame:e,plan:i,done:!1},this.#f("fade",{on:!0,ms:260})}get#ht(){let t=this.#n;return t&&!t.done?t.plan:this.mode==="plan"}#ut(t){let e=this.#n;e.t+=t,!(e.t<.3)&&(e.done?++e.shown>2&&(this.#n=null,this.#f("fade",{on:!1,ms:420})):(e.done=!0,e.shown=0,e.change()))}#P(){this.#i=this.#l=null,this.#a&&(this.#a=null,this.#f("target",null)),this.mode==="opening"&&this.office.setGrow(1),this.#O(!1)}#O(t){t!==this.#r&&this.office.setPlanView(this.#r=t)}#dt(t){let{tour:e,input:i,pose:n}=this,r=i.move,a=this.#o;if(Ne(r.ahead,r.right)<=.35&&!i.turn)this.#p=!1;else if(!this.#p)return this.leaveTour(),this.#W(t);e.update(t,!this.#t||this.#ft());let o=e.pose(),l=yr*fm(a.yaw/yr);if(a.yaw-=l,this.#y.value-=l,e.playing&&this.#b>Mu){let c=_r(-1.8*Hi(1,this.#b-Mu)*t);a.yaw*=c,a.pitch*=c}n.x=o.x,n.z=o.z,n.yaw=o.yaw+this.#y.to(a.yaw,t),n.pitch=o.pitch+this.#v.to(a.pitch,t)}#ft(){let{tour:t,doors:e}=this,i=Object.values(this.#S).filter(r=>cn(e[r.id]-r.rest)>.02),n=t.rate<0||!t.rate&&t.direction<0?-1:1;if(!i.length)return!1;for(let r=0;r<=24;r+=6){let a=t.pose(t.frame+n*r);if(i.some(o=>o.leaves(e[o.id]).some(l=>Sa(l,a.x,a.z)<.25)))return!0}return!1}#B(){for(let t of this.office.movers)this.office.move(t.id,this.#S[t.id]?.rest??0)}#pt(t,e){let i=this.tour.pose(t),n=()=>{this.#B(),this.#z(0,0),this.#b=9,this.#g=null,e(),this.#_("tour")},r=this.mode==="walk"&&!this.#i&&!this.#l&&this.#K(i);r?(this.#a&&this.#D(),this.#k(r,i),n()):this.#C(()=>{this.#P(),this.#E(i),n()},t)}playTour({direction:t=this.tour.direction,speed:e=this.tour.speed,from:i}={}){let{tour:n}=this;if(!n.ready){this.#s=()=>this.playTour({direction:t,speed:e,from:i});return}if(this.#s=null,this.mode==="tour"&&!this.#n&&(i==null||cn(i-n.frame)<2))return this.#B(),n.play({direction:t,speed:e});let r=i??this.#n?.frame??(t>0?n.frame>=n.frames?1:n.frame:n.frame<=1?n.frames:n.frame);this.#pt(r,()=>n.play({direction:t,speed:e,from:r}))}pauseTour(){this.#s=null;let t=this.#n;this.tour.pause(),t?.frame!=null&&!t.done&&this.#H(t.frame)}setTourSpeed(t){this.tour.pace(t)}nextStop(){this.#j(1)}prevStop(){this.#j(-1)}#j(t){let{tour:e}=this,i=e.ready&&e.find(t,this.#n?.frame??void 0);i&&(this.mode==="tour"&&!this.#n&&!i.far?(this.#B(),e.go(i.frame)):this.#H(i.frame))}#H(t){this.#C(()=>{this.#P(),this.#E(this.tour.pose(t)),this.#B(),this.#z(0,0),this.tour.seek(t),this.#_("tour")},t)}seekTour(t){let{tour:e}=this,i=this.#h-this.#U<.6;this.#U=this.#h,e.ready&&(t=Ze(t,1,e.frames),this.mode==="tour"&&(!this.#n||this.#n.done)&&(i||cn(t-e.frame)<=90)?(this.#l=null,e.seek(t)):this.#H(t))}leaveTour(){let t=this.#n;if(this.#s=null,t?.frame!=null&&!t.done&&this.#C(()=>{},null,this.mode==="plan"),this.mode!=="tour")return;let{pose:e}=this,i=this.#m;this.#l=null,this.#z(e.yaw,e.pitch,i.yaw,i.pitch),this.#G(),this.#T.set(0),this.#b=9,this.#_("walk")}returnToTour(){this.playTour()}startOpening(){let{office:t,plan:e,canvas:i}=this,[n,r,a]=e.start,[o,l,c,h]=e.map.rect,u=(o+c)/2,d=(l+h)/2,p=i.clientWidth/i.clientHeight,g=gc(p),x=Kn(g*me/2),m={x:u,z:d,y:1.05*ln((c-o)/2/x,(h-l)/2/x*p),yaw:hn/2,pitch:-hn/2,fov:g},f=(v,S,M,b,y)=>({x:v-Vi(b)*M/Kn(-y),z:S+Li(b)*M/Kn(-y),y:M,yaw:b,pitch:y});this.#P(),this.#E({x:n,z:r,yaw:a}),this.#_("opening"),t.setGrow(0),this.#O(!0),this.#B(),this.#i=new xc([{...m,t:0},{...m,t:1},{...f(8,12.8,15,50*me,-62*me),t:4},{x:n,z:r,y:3.7,pitch:-60*me,t:6},{y:2.3,pitch:-46*me,t:6.7},{x:n,z:r,y:e.eye,yaw:a,pitch:vr,fov:this.#Q(),t:8}]),this.#w(m,g)}skipOpening(){let t=this.#i;if(this.mode!=="opening"||t.T-t.t<.5)return;let[e,i,n]=this.plan.start;this.#C(()=>{this.#P(),this.#E({x:e,z:i,yaw:n}),this.#_("walk")})}#Q(){let{office:t,plan:e}=this,i=t.camera;t.fovAcross(e.fov);let n=2*um(Kn(i.fov*me/2)*i.aspect)/me;return t.fovAcross(this.#d||e.fov),n}#mt(t){let e=this.#i,{office:i}=this;e.t+=e.rate.to(e.dir,t)*t;let n=e.at(e.t);this.mode==="opening"&&i.setGrow(Ze((e.t-1)/3,0,1)),this.#w(n,n.fov),this.#O(n.pitch<-3*me-i.camera.fov*me/2),e.t>=e.T&&e.dir>0?(this.#i=null,this.#O(!1),this.#w(this.pose,this.plan.fov),this.#_("walk")):e.t<=0&&e.dir<0&&(this.#i=null)}#tt(t,e){let i=mc(t.yaw,e.yaw),n=3.2+.8*cn(i)/hn;return new xc([{...t,fov:gc(this.canvas.clientWidth/this.canvas.clientHeight),t:0},{x:e.x,z:e.z,y:3.7,pitch:-60*me,t:n*.62},{y:2.3,pitch:-46*me,t:n*.77},{x:e.x,z:e.z,y:this.plan.eye,yaw:t.yaw+i,pitch:e.pitch??vr,fov:this.#Q(),t:n}])}#V(t){if(hm()||this.#n||this.#i)return this.#C(()=>{this.#P(),this.#E(t),this.#_("walk")});let e=this.#tt(this.#c.camera(!0),t);this.#E(t),this.#_("walk"),this.#i=e}setPlanView(t){if(t=!!t,this.mode==="opening"||t===this.#ht)return;let e=this.#i,{pose:i,canvas:n}=this;if(t===(this.mode==="plan"))return this.#C(()=>{},null,t);if(e&&!this.#n)return e.dir=t?-1:1,this.#_(t?"plan":"walk");if(!t)return this.#V({...i});this.leaveTour(),this.#a&&this.#D(),this.#l=null;let r=n.clientWidth/n.clientHeight;if(this.#c.start(Kn(gc(r)*me/2),r),this.#E({...i}),hm()||this.#n)return this.#C(()=>{this.#P(),this.#O(!0),this.#_("plan")},null,!0);this.#i=Object.assign(this.#tt(this.#c.camera(!0),i),{dir:-1}),this.#i.t=this.#i.T,this.#i.rate.set(-1),this.#_("plan")}#gt(t){let{input:e,canvas:i}=this,n=this.#c;n.drive(e.move,e.turn,t),this.#w(n.to(t),gc(i.clientWidth/i.clientHeight))}},hm=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,gc=s=>s>=1?46:2*um(Kn(23*me)*s)/me;xc=class{t=0;dir=1;rate=new _i(1,6);constructor(t){this.T=t.at(-1).t,this.tracks=["x","y","z","yaw","pitch","fov"].map(e=>{let i=t.filter(r=>r[e]!=null).map(r=>[r.t,e==="y"?Math.log(r[e]):r[e]]),n=i.slice(1).map((r,a)=>(r[1]-i[a][1])/(r[0]-i[a][0]));return[e,i,i.map((r,a)=>a&&a<n.length&&n[a-1]*n[a]>0?2*n[a-1]*n[a]/(n[a-1]+n[a]):0)]})}at(t){let e={};for(let[i,n,r]of this.tracks){let a=0;for(;a<n.length-2&&t>n[a+1][0];)a++;let[o,l]=n[a],[c,h]=n[a+1],u=Ze((t-o)/(c-o),0,1),d=l+(h-l)*ba(u)+(c-o)*u*(1-u)*(r[a]*(1-u)-r[a+1]*u);e[i]=i==="y"?_r(d):d}return e}},wu=class{#e=Object.fromEntries(["x","z","d","yaw","pitch"].map(t=>[t,new _i(0,7)]));constructor([t,e,i,n]){this.box=[t,e,i,n],this.goal={x:0,z:0,d:30,yaw:hn/2,pitch:-58*me}}start(t,e){let[i,n,r,a]=this.box,o=Object.assign(this.goal,{x:(i+r)/2,z:(n+a)/2,yaw:hn/2,pitch:-58*me}),l=Vi(o.pitch),c=-Li(o.pitch),h=0;for(let u of[i,r])for(let d of[n,a])for(let p of[0,2.7]){let g=cn(u-o.x),x=o.z-d,m=x*l-p*c,f=cn(x*c+p*l);h=ln(h,g/(t*.92)-m,f/(t/e*.88)-m)}this.fit=o.d=h;for(let u in o)this.#e[u].set(o[u])}#t(){let t=this.goal,[e,i,n,r]=this.box;t.pitch=Ze(t.pitch,-88*me,-18*me),t.d=Ze(t.d,4.6/-Li(t.pitch),this.fit*1.25),t.x=Ze(t.x,e-2,n+2),t.z=Ze(t.z,i-2,r+2)}turn(t,e){let i=this.goal;i.yaw-=t*.25*me,i.pitch-=e*.2*me,this.#t()}zoom(t,e){let i=this.goal,n=i.d;e||=i;let r=Ze(e.x,this.box[0]-5,this.box[2]+5),a=Ze(e.z,this.box[1]-5,this.box[3]+5);i.d*=t,this.#t(),t=i.d/n,i.x=r+(i.x-r)*t,i.z=a+(i.z-a)*t,this.#t()}move(t,e){if(!t||!e)return;let i=this.goal,n=t.x-e.x,r=t.z-e.z,a=Hi(1,4/(Ne(n,r)||1));i.x+=n*a,i.z+=r*a,this.#t()}drive({ahead:t,right:e},i,n){if(!t&&!e&&!i)return;let r=this.goal,a=Vi(r.yaw),o=Li(r.yaw),l=r.d*.45*n;r.x+=(a*t+o*e)*l,r.z+=(a*e-o*t)*l,r.yaw+=i*50*me*n,this.#t()}to(t){for(let e in this.goal)this.#e[e].to(this.goal[e],t);return this.camera(!0)}camera(t){let e=t?Object.fromEntries(Object.entries(this.#e).map(([n,r])=>[n,r.value])):this.goal,i=Vi(e.pitch)*e.d;return{x:e.x-Vi(e.yaw)*i,y:-Li(e.pitch)*e.d,z:e.z+Li(e.yaw)*i,yaw:e.yaw,pitch:e.pitch}}}});var Tt=(s,t,...e)=>{let i=document.createElement(s);for(let[n,r]of Object.entries(t||{}))typeof r=="function"?i.addEventListener(n.slice(2),r):r!==!1&&r!=null&&i.setAttribute(n,r===!0?"":r);return i.append(...e.flat().filter(n=>n!=null&&n!==!1)),i},ye=(s,t,...e)=>{let i=document.createElementNS("http://www.w3.org/2000/svg",s);for(let n in t||{})i.setAttribute(n,t[n]);return i.append(...e.flat()),i},Ie=(s,t,e)=>Math.min(e,Math.max(t,s)),Ye=s=>new Promise(t=>setTimeout(t,s)),Rn=matchMedia("(prefers-reduced-motion: reduce)"),Es=matchMedia("(pointer: coarse)"),Sr=matchMedia("(max-width: 720px), (max-height: 480px)"),Mc=matchMedia("(max-width: 720px) and (orientation: portrait)"),Ou={plan:"M3.75 4.75h16.5v14.5H3.75zM3.75 12.5h5M13.25 19.25V8M13.25 12.5h7M13.25 8a4.5 4.5 0 0 0-4.5 4.5",view3d:"M12 4.5l9 4.75-9 4.75-9-4.75zM3 9.25v4.5l9 4.75 9-4.75v-4.5M12 14v4.5M7.5 6.9l9 4.7",tour:"M7.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7.5M7.5 18a1.75 1.75 0 1 1-3.5 0 1.75 1.75 0 0 1 3.5 0zM20 6a1.75 1.75 0 1 1-3.5 0A1.75 1.75 0 0 1 20 6z",day:"M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0zM12 3v2.4M12 18.6V21M3 12h2.4M18.6 12H21M5.64 5.64l1.7 1.7M16.66 16.66l1.7 1.7M5.64 18.36l1.7-1.7M16.66 7.34l1.7-1.7",sunset:"M3 16.5h18M7.5 16.5a4.5 4.5 0 0 1 9 0M12 6.5v2.4M4.9 9.4l1.7 1.7M19.1 9.4l-1.7 1.7M7.5 19.75h9",night:"M19.6 14.1A7.9 7.9 0 1 1 9.9 4.4a6.3 6.3 0 0 0 9.7 9.7z",sound:"M4 9.5v5h3.4l4.6 4v-13l-4.6 4zM15 9.2a4 4 0 0 1 0 5.6M17.6 6.6a7.6 7.6 0 0 1 0 10.8",mute:"M4 9.5v5h3.4l4.6 4v-13l-4.6 4zM15.5 9.5l5 5M20.5 9.5l-5 5",help:"M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0zM9.4 9.7a2.65 2.65 0 1 1 4 2.3c-.9.55-1.4 1.05-1.4 2.2M12 16v1.5",full:"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",window:"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5",play:"M8 5.6l10 6.4-10 6.4z",back:"M16 5.6L6 12l10 6.4z",pause:"M9 5.5v13M15 5.5v13",next:"M7 6.4l8 5.6-8 5.6zM17.5 6v12",prev:"M17 6.4L9 12l8 5.6zM6.5 6v12",close:"M6 6l12 12M18 6L6 18",go:"M4.5 12h14.5M13.5 6.5L19 12l-5.5 5.5",up:"M12 19V5.5M6.5 11L12 5.5l5.5 5.5",down:"M12 5v13.5M6.5 13l5.5 5.5 5.5-5.5",left:"M19 12H5.5M11 6.5L5.5 12l5.5 5.5",right:"M5 12h13.5M13 6.5l5.5 5.5-5.5 5.5"},Ra=s=>ye("svg",{viewBox:"0 0 24 24",class:"icon","aria-hidden":"true"},ye("path",{d:Ou[s]})),br=(s,t)=>{s.dataset.icon!==t&&(s.dataset.icon=t,s.querySelector(".icon path").setAttribute("d",Ou[t]))},$e=(s,t,e,i,n,r={})=>Tt("button",{id:s,type:"button",class:"btn","aria-label":t,"data-tip":t,"data-key":e,"data-icon":i,onclick:n,...r},Ra(i));var Sm={webgl:["This browser cannot show the office","3D graphics are switched off in this browser. Quit it completely (on a Mac with \u2318Q), open it again and reload this page. If that does not help, switch on graphics acceleration in its settings under System, or use another current browser."],load:["The office could not be loaded","Some files did not arrive. Please check the connection and try again."],lost:["The picture was lost","The graphics card stopped, often because the computer slept or ran out of memory."]},Sc=s=>s*s*(3-2*s),Ca=class{constructor(){let t=i=>document.getElementById(i);Object.assign(this,{el:t("cover"),sheet:t("sheet"),bar:t("progress"),step:t("step"),goal:0,shown:0,lines:[]});let e=()=>{this.shown+=(this.goal-this.shown)*.14,this.show(),this.raf=requestAnimationFrame(e)};e()}progress({loaded:t,total:e,step:i},n){n&&!this.lines.length&&this.draw(n),this.goal=Ie(e?t/e:0,0,1),i&&(this.step.textContent=i[0].toUpperCase()+i.slice(1))}draw(t){let[e,i,n,r]=this.rect=t.map.rect,[a,o]=t.start;this.sheet.setAttribute("viewBox",`${e} ${i} ${n-e} ${r-i}`);let l=h=>Math.hypot(h.reduce((u,d)=>u+d[0],0)/h.length-a,h.reduce((u,d)=>u+d[1],0)/h.length-o),c=t.solids.map(h=>({d:l(h.ring),e:ye("path",{d:`M${h.ring.map(u=>u.join()).join("L")}Z`,class:h.kind,pathLength:1})})).sort((h,u)=>h.d-u.d);this.sheet.replaceChildren(...c.map(h=>h.e)),this.lines=c.map(h=>h.e)}show(){this.bar.value=this.shown;let t=this.lines.length,e=this.shown*(t+24);for(let i=this.done||0;i<t;i++){let n=Ie((e-i)/24,0,1);if(!n)break;this.lines[i].style.strokeDashoffset=1-n,n===1&&i===(this.done||0)&&(this.lines[i].classList.add("done"),this.done=i+1)}}async leave(t){this.goal=1;let e=performance.now();for(;this.shown<.985&&performance.now()-e<900;)await Ye(30);if(cancelAnimationFrame(this.raf),this.shown=1,this.show(),this.el.classList.add("leaving"),Rn.matches||!this.rect)return this.el.style.opacity=0,await Ye(150),this.el.remove();let i=this.sheet.getBoundingClientRect(),[n,r,a,o]=this.rect,l=[[i.left,i.top],[i.right,i.top],[i.left,i.bottom],[i.right,i.bottom]],c=performance.now();Object.assign(this.sheet.style,{position:"fixed",inset:"0 auto auto 0",margin:0,width:i.width+"px",height:i.height+"px",maxWidth:"none",maxHeight:"none",transformOrigin:"0 0"}),await new Promise(h=>{let u=()=>{let d=Ie((performance.now()-c)/1500,0,1),p=Sc(Ie(d/.6,0,1)),g=[[n,r],[a,r],[n,o],[a,o]].map(x=>t(x[0],0,x[1]));g.every(Boolean)&&(this.sheet.style.transform=bm(i.width,i.height,l.map((x,m)=>[x[0]+(g[m][0]-x[0])*p,x[1]+(g[m][1]-x[1])*p]))),this.el.style.setProperty("--paper-left",1-Sc(Ie((d-.52)/.33,0,1))),this.sheet.style.opacity=1-Sc(Ie((d-.72)/.28,0,1)),d<1?requestAnimationFrame(u):h()};u()}),this.el.remove()}fail(t){cancelAnimationFrame(this.raf);let[e,i]=Sm[t];document.getElementById("ui")?.remove(),this.el.isConnected||document.body.append(this.el),this.el.removeAttribute("style"),this.el.className="failed",this.sheet.removeAttribute("style"),this.el.querySelector(".title").replaceChildren(Tt("h1",{},"ACE INSURANCE"),Tt("h2",{role:"alert"},e),Tt("p",{},i),t==="webgl"?"":Tt("button",{id:"retry",type:"button",class:"word","aria-label":"Try again",onclick:()=>location.reload()},"Try again"))}};function bm(s,t,[e,i,n,r]){let a=i[0]-r[0],o=n[0]-r[0],l=e[0]-i[0]+r[0]-n[0],c=i[1]-r[1],h=n[1]-r[1],u=e[1]-i[1]+r[1]-n[1],d=a*h-o*c,p=(l*h-o*u)/d,g=(a*u-l*c)/d;return`matrix3d(${[(i[0]-e[0]+p*i[0])/s,(i[1]-e[1]+p*i[1])/s,0,p/s,(n[0]-e[0]+g*n[0])/t,(n[1]-e[1]+g*n[1])/t,0,g/t,0,0,1,0,e[0],e[1],0,1].join()})`}var wm=`const g = new OffscreenCanvas(32, 18).getContext('2d', { willReadFrequently: true });
onmessage = ({ data }) => { g.drawImage(data, 0, 0); data.close(); const p = g.getImageData(0, 0, 32, 18).data, s = [0, 0, 0]; for (let i = 0; i < p.length; i++) if (i % 4 < 3) s[i % 4] += p[i] / 576; postMessage(s.map(Math.round)); };`,Pa=class{constructor(t){this.canvas=t,this.next=0,this.rgb=[200,194,184],this.copy=new OffscreenCanvas(32,18).getContext("2d"),this.reader=new Worker(URL.createObjectURL(new Blob([wm],{type:"text/javascript"}))),this.reader.onmessage=({data:e})=>{this.busy=!1,e[0]+e[1]+e[2]>9&&(this.rgb=e)}}look(t){if(t<this.next||this.busy||!this.canvas.width)return;this.next=t+1e3,this.copy.drawImage(this.canvas,0,0,32,18);let e=this.copy.canvas.transferToImageBitmap();this.busy=!0,this.reader.postMessage(e,[e])}};var bc=s=>`M${s.map(t=>t.join()).join("L")}Z`,Em=([s,t,e,i])=>bc([[s,t],[e,t],[e,i],[s,i]]),Tm=(s,t,e)=>{let i=!1;for(let n=0,r=s.length-1;n<s.length;r=n++)s[n][1]>e!=s[r][1]>e&&t<(s[r][0]-s[n][0])*(e-s[n][1])/(s[r][1]-s[n][1])+s[n][0]&&(i=!i);return i},Ia=class{constructor(t){let e=t.office.plan,[i,n,r,a]=this.rect=e.map.rect;this.ui=t,this.P=e,this.places=[...e.rooms.map(c=>({id:c.id,name:c.name,kind:c.unnamed?"ours":"room",shape:bc(c.ring),label:c.label})),...e.areas.map(c=>({id:c.id,name:c.name,kind:"open",shape:Em(c.rect),label:c.label}))].reduce((c,h)=>{let u=c.find(d=>d.name===h.name);return u?(u.ids.push(h.id),u.shape+=h.shape):c.push({...h,ids:[h.id]}),c},[]);let o=`url("${t.office.data??"data/"}${devicePixelRatio>1.2||Sr.matches?e.map.file:e.map.small}")`;this.map=Tt("div",{id:"map",role:"img","aria-label":"Drawing of the floor. The list beside it holds the same rooms as buttons.",style:`aspect-ratio:${r-i}/${a-n}`},Tt("div",{class:"drawing",style:`background-image:${o},${o},${o}`}),ye("svg",{viewBox:`${i} ${n} ${r-i} ${a-n}`,"aria-hidden":"true"},this.here=ye("path",{class:"here"}),this.over=ye("path",{class:"over"}),ye("path",{class:"walls",d:e.solids.filter(c=>/^(wall|column)$/.test(c.kind)).map(c=>bc(c.ring)).join("")}),this.you=ye("g",{class:"you"},this.cone=ye("path",{class:"cone"}),ye("circle",{r:.34}))),this.tag=Tt("span",{class:"tag",hidden:!0}));let l=(c,h,u="")=>{let d=this.places.filter(p=>p.kind===h);return h==="open"&&d.sort((p,g)=>p.name.localeCompare(g.name)),Tt("section",{class:u},Tt("h3",{},c),Tt("ul",{},d.map(p=>Tt("li",{},p.button=Tt("button",{id:`go-${p.id}`,type:"button","aria-label":`Go to ${p.name}`,onclick:()=>this.go(p.id),onpointerenter:g=>g.pointerType==="mouse"&&this.point(p),onpointerleave:()=>this.point(null),onfocus:g=>g.target.matches(":focus-visible")&&this.point(p),onblur:()=>this.point(null)},p.name)))))};this.el=Tt("dialog",{id:"plan-panel",class:"sheet plan","aria-labelledby":"plan-title"},Tt("header",{},Tt("h2",{id:"plan-title"},"Plan"),$e("plan-close","Close the plan","Esc","close",()=>t.panel(null))),Tt("div",{class:"body"},this.map,Tt("div",{class:"rooms"},Tt("div",{},l("Rooms","room"),l("Not named on the drawing","ours","quiet")),Tt("div",{},l("Open office","open"))))),this.map.addEventListener("pointermove",c=>this.point(this.at(c),!0)),this.map.addEventListener("pointerdown",c=>this.point(this.at(c),!0)),this.map.addEventListener("pointerleave",()=>this.point(null)),this.map.addEventListener("click",c=>{let h=this.at(c);h&&this.go(h.hit)}),t.pilot.on("room",()=>this.mark()),this.mark()}at(t){let e=this.map.getBoundingClientRect(),[i,n,r,a]=this.rect,o=i+(t.clientX-e.left)/e.width*(r-i),l=n+(t.clientY-e.top)/e.height*(a-n),c=this.P.rooms.find(u=>Tm(u.ring,o,l))?.id??this.P.areas.find(u=>o>=u.rect[0]&&o<=u.rect[2]&&l>=u.rect[1]&&l<=u.rect[3])?.id,h=this.places.find(u=>u.ids.includes(c));return h&&Object.assign(h,{hit:c})}point(t,e){if(t!==this.pointed&&(this.pointed?.button.classList.remove("over"),t?.button.classList.toggle("over",!!e),this.over.setAttribute("d",t?.shape||""),this.map.classList.toggle("hit",!!t)),this.pointed=t,this.tag.hidden=!t,!t)return;let[i,n,r,a]=this.rect;this.tag.textContent=t.name;let o=this.tag.offsetWidth/2,l=this.map.clientWidth;this.tag.style.left=Math.min(l-o,Math.max(o,(t.label[0]-i)/(r-i)*l))+"px",this.tag.style.top=(t.label[1]-n)/(a-n)*100+"%"}mark(){let{pilot:t,chosen:e}=this.ui,i=this.places.find(n=>e?n.name===e.name:n.ids.includes(t.room?.id));i!==this.now&&(this.now?.button.removeAttribute("aria-current"),i?.button.setAttribute("aria-current","location"),this.here.setAttribute("d",i?.shape||""),this.now=i)}go(t){this.ui.panel(null),this.ui.go(t)}shown(){this.point(null),this.frame(),this.now?.button.scrollIntoView({block:"nearest"})}frame(){let{x:t,z:e,yaw:i}=this.ui.pilot.pose,n=this.ui.office.camera,r=Math.atan(Math.tan(n.fov*Math.PI/360)*n.aspect);if(Math.abs(r-(this.half||0))>.01){this.half=r;let a=3.4*Math.cos(r),o=3.4*Math.sin(r);this.cone.setAttribute("d",`M0 0L${a} ${-o}A3.4 3.4 0 0 1 ${a} ${o}Z`)}this.you.setAttribute("transform",`translate(${t.toFixed(3)} ${e.toFixed(3)}) rotate(${(-i*180/Math.PI).toFixed(1)})`)}};var wc=[.5,.75,1,1.5,2],Am={.5:"\xBD",.75:"\xBE",1.5:"1\xBD"},Rm=s=>`${Am[s]||Math.round(s*100)/100}\xD7`,La=class{constructor(t){let{pilot:e}=t,{frames:i,stops:n}=e.tour;Object.assign(this,{ui:t,pilot:e,frames:i,stops:n}),this.line=Tt("input",{type:"range",id:"tour-line",min:1,max:i,step:1,value:1,"aria-label":"Place in the tour",oninput:()=>this.seek(+this.line.value)}),this.name=Tt("span",{class:"tag",hidden:!0}),this.track=Tt("div",{class:"track"},Tt("div",{class:"rule"},Tt("i",{class:"walked"}),n.map(r=>Tt("i",{class:"tick",style:`left:${(r.frame-1)/(i-1)*100}%`}))),this.line,this.name),this.ticks=[...this.track.querySelectorAll(".tick")],this.back=$e("tour-back","Play backwards","B","back",()=>this.play(-1)),this.forth=$e("tour-play","Play","Space","play",()=>this.play(1)),this.speed=Tt("button",{id:"tour-speed",type:"button",class:"btn speed","data-tip":"Speed","data-key":"+ \u2212",onclick:()=>this.faster(1,!0)}),this.keys=Tt("div",{class:"keys"},$e("tour-prev","Previous room","P","prev",()=>e.prevStop()),this.back,this.forth,$e("tour-next","Next room","N","next",()=>e.nextStop()),this.speed),this.leave=$e("tour-leave","Leave the tour","T","close",()=>e.leaveTour()),this.el=Tt("div",{id:"tour-bar",role:"group","aria-label":"Tour"},this.keys,this.track,this.leave),this.track.addEventListener("pointermove",r=>this.point(r)),this.track.addEventListener("pointerleave",()=>{this.name.hidden=!0}),e.on("tour",()=>this.draw()),this.draw()}play(t){let e=this.pilot.tour;e.playing&&e.direction===t?this.pilot.pauseTour():this.pilot.playTour({direction:t,speed:e.speed})}pause(){let t=this.pilot.tour;t.playing?this.pilot.pauseTour():this.pilot.playTour({direction:t.direction,speed:t.speed})}faster(t,e){let i=wc.findIndex(r=>r>=this.pilot.tour.speed-.01),n=wc.length;this.pilot.setTourSpeed(wc[e?(i+t)%n:Ie(i+t,0,n-1)])}near(t){let e=this.stops.reduce((i,n)=>Math.abs(n.frame-t)<Math.abs(i.frame-t)?n:i);return{stop:e,close:Math.abs(e.frame-t)/this.frames*this.track.clientWidth<7}}seek(t){let e=this.near(t);this.pilot.seekTour(e.close?e.stop.frame:t)}point(t){let e=this.track.getBoundingClientRect(),i=1+Ie((t.clientX-e.left)/e.width,0,1)*(this.frames-1),n=this.near(i),r=n.close?n.stop:this.stops.find(o=>o.frame>=i)||this.stops.at(-1);this.name.hidden=!1,this.name.textContent=r.name;let a=this.name.offsetWidth/2;this.name.style.left=Ie((r.frame-1)/(this.frames-1)*e.width,a,e.width-a)+"px"}draw(){let t=this.pilot.tour,e=i=>t.playing&&t.direction===i;for(let[i,n,r,a]of[[this.forth,1,"play","Play"],[this.back,-1,"back","Play backwards"]]){br(i,e(n)?"pause":r);let o=e(n)?"Pause":a;i.setAttribute("aria-label",o),i.dataset.tip=o}this.speed.textContent=Rm(t.speed),this.speed.setAttribute("aria-label",`Speed, ${t.speed} times`),this.ticks.forEach((i,n)=>i.classList.toggle("now",n===t.stop))}frame(){let t=Math.round(this.pilot.tour.frame);t!==this.at&&(this.at=t,(document.activeElement!==this.line||this.pilot.tour.playing)&&(this.line.value=t),this.track.style.setProperty("--at",(t-1)/(this.frames-1)),this.line.setAttribute("aria-valuetext",this.stops[this.pilot.tour.stop]?.name||""))}};var Da=class{constructor(t){this.ui=t,this.moved=0;let e=t.office.plan;this.ring=ye("path",{}),this.base=ye("circle",{r:48}),this.knob=ye("circle",{r:20}),this.stick=ye("g",{class:"stick"},this.base,this.knob),this.svg=ye("svg",{class:"marks","aria-hidden":"true"},ye("g",{class:"ring"},this.ring),this.stick);let i=(r,a)=>[Math.min(...r.map(o=>o[a])),Math.max(...r.map(o=>o[a]))],n=({name:r,label:a},[o,l],[c,h],u)=>({name:r,at:a,box:[[o,c],[l,c],[o,h],[l,h]],rank:u+(l-o)*(h-c),dx:0,dy:0});this.names=[...e.rooms.filter(r=>!r.unnamed).map(r=>n(r,i(r.ring,0),i(r.ring,1),1e3)),...e.areas.filter(r=>/^(COLLAB|WAITING|BOOTHS|REPRO|WS-)/.test(r.id)).map(r=>n(r,[r.rect[0],r.rect[2]],[r.rect[1],r.rect[3]],0))].sort((r,a)=>a.rank-r.rank),this.labels=Tt("div",{class:"names","aria-hidden":"true"},this.names.map(r=>r.el=Tt("span",{},r.name))),t.pilot.on("target",r=>{r?this.target={...r,t:0}:this.target&&(this.target.gone=!0)}),t.pilot.on("stick",r=>{this.stick.classList.toggle("on",!!r.active),r.active&&(this.base.setAttribute("transform",`translate(${r.x} ${r.y})`),this.knob.setAttribute("transform",`translate(${r.x+r.dx*48} ${r.y+r.dy*48})`))})}show(t,e){t.on!==e&&(t.on=e,t.since=performance.now(),t.el.classList.toggle("on",e))}project(t,e,i){let{camera:n,canvas:r}=this.ui,a=n.matrixWorldInverse.elements,o=n.projectionMatrix.elements,l=(p,g,x,m,f,v)=>p[v]*g+p[v+4]*x+p[v+8]*m+p[v+12]*f,c=l(a,t,e,i,1,0),h=l(a,t,e,i,1,1),u=l(a,t,e,i,1,2),d=l(o,c,h,u,1,3);return d<=.02?null:[(l(o,c,h,u,1,0)/d+1)/2*r.clientWidth,(1-l(o,c,h,u,1,1)/d)/2*r.clientHeight]}frame(t){let e=this.target;if(e){e.t+=t;let f=e.gone?e.fade=(e.fade??1)-t*4:Ie(1.6-e.t,0,1)*Ie(e.t*8,0,1),v=.2+.05*Math.exp(-e.t*6),S=[];for(let M=0;M<28;M++){let b=this.project(e.x+Math.cos(M/14*Math.PI)*v,.01,e.z+Math.sin(M/14*Math.PI)*v);b&&S.push(b.map(y=>y.toFixed(1)).join())}this.ring.setAttribute("d",S.length===28?`M${S.join("L")}Z`:""),this.ring.style.opacity=Math.max(0,f),f<=0&&e.t>.3&&(this.target=null,this.ring.setAttribute("d",""))}let{pilot:i,camera:{position:n}}=this.ui,r=this.eye||n,a=Math.hypot(n.x-r.x,n.y-r.y,n.z-r.z)<.002;this.eye={x:n.x,y:n.y,z:n.z};let o=i.mode==="plan"&&(this.on||n.y>6&&a),l=o&&!this.on;if(o!==this.on){this.on=o,this.labels.classList.toggle("on",o);for(let f of this.names)this.show(f,!1),f.k=f.free=0}if(!o)return;let c=performance.now(),h=this.ui.canvas.clientWidth,u=this.ui.canvas.clientHeight;if(c>(this.look||0)){this.look=c+400;let{mark:f,corner:v,room:S,note:M,controls:b,help:y}=this.ui;this.edge=[f,v,S,M,b,y.hint].map(_=>_.getBoundingClientRect()).filter(_=>_.width).map(_=>[_.left-6,_.top-4,_.right+6,_.bottom+4])}let d=[...this.edge],p=Math.min(h,u)<720?3:0,g=20+p,x=[[0,0],[0,-g],[0,g],[28,0],[-28,0],[28,-g],[-28,-g],[28,g],[-28,g]];a||(this.moved=c);let m=l||c-this.moved>400;for(let f of m?this.names:[...this.names].sort((v,S)=>S.on-v.on)){f.w||(f.w=f.el.offsetWidth,f.h=f.el.offsetHeight);let v=this.project(f.at[0],1.2,f.at[1]),S=f.w/2+2+p,M=f.h/2+1+p,b,y;if(v&&v[0]>0&&v[0]<h)for(let R of[f.k,...x.keys()]){let[L,k]=x[R],U=v[0]+L,B=v[1]+k,z=Ie(U,S+4,h-S-4),$=[z-S,B-M,z+S,B+M];if(!(R&&(y||=f.box.map(O=>this.project(O[0],1.2,O[1])||v),y.every(O=>O[0]<U)||y.every(O=>O[0]>U)||y.every(O=>O[1]<B)||y.every(O=>O[1]>B)))&&$[1]>0&&$[3]<u&&!d.some(O=>$[0]<O[2]&&$[2]>O[0]&&$[1]<O[3]&&$[3]>O[1])){f.k=R,b=$;break}}if(b?(d.push(b),f.free||=c,(l||c-f.free>300)&&this.show(f,!0)):(f.free=0,this.show(f,!1)),!v)continue;let _=l||!f.on&&c-f.since>300?1:1-Math.exp(-t*12),[w,C]=x[f.k];f.dx+=(w-f.dx)*_,f.dy+=(C-f.dy)*_,f.el.style.transform=`translate(${(Ie(v[0]+f.dx,S+4,h-S-4)-f.w/2).toFixed(1)}px,${(v[1]+f.dy-f.h/2).toFixed(1)}px)`}}};var Cm=s=>Tt("kbd",{},/^(up|down|left|right)$/.test(s)?Ra(s):s),Pm=s=>Tt("span",{class:"caps"},s.map(Cm)),Im=[["Look round","Drag"],["Go there","Click the floor"],["One step","Scroll"],["Open","Click a door, lift or drawer"]],Lm=[["Walk",["W","S","up","down"]],["Step sideways",["A","D"]],["Turn",["left","right"]],["Faster",["Shift"]],["Turn round",["Q"]],["Back to the lift lobby",["R"]]],Dm=[["Plan",["M"]],["3D plan view",["O"]],["Day, sunset, night",["1","2","3"]],["Sound, full screen",["V","F"]]],Nm=[["Tour",["T"]],["Pause",["Space"]],["Backwards",["B"]],["Previous, next room",["P","N"]],["Slower, faster",["\u2212","+"]],["Close, leave",["Esc"]]],Um=[["Walk","Left thumb"],["Look round","Right thumb"],["Go there","Tap the floor"],["Open","Tap a door, lift or drawer"],["Zoom in the 3D plan view","Pinch"]],Fm=[["plan","Plan"],["view3d","3D plan view"],["tour","Tour"],["mute","Sound"],["day","Day"],["sunset","Sunset"],["night","Night"],["full","Full screen"]],Bu=(s,t,e)=>{let i=t-58,n=s*.25,r=s*.75;return ye("svg",{viewBox:`0 0 ${s} ${t}`,class:e,"aria-hidden":"true"},ye("rect",{x:1,y:1,width:s-2,height:t-2,rx:13}),ye("path",{class:"faint",d:`M${s/2} ${i-34}V${t-1}`}),ye("circle",{cx:n,cy:i,r:20}),ye("circle",{class:"solid",cx:n,cy:i-9,r:8}),ye("path",{d:`M${r} ${i-19}v38M${r-19} ${i}h38M${r-4} ${i-15}l4-4 4 4M${r-4} ${i+15}l4 4 4-4M${r-15} ${i-4}l-4 4 4 4M${r+15} ${i-4}l4 4-4 4`}),...[[n,"Walk"],[r,"Look"]].map(([a,o])=>ye("text",{x:a,y:t-14},o)))},Na=class{constructor(t){this.ui=t;let e=(i,n)=>Tt("dl",{class:n},i.map(([r,a])=>Tt("div",{},Tt("dt",{},r),Tt("dd",{},Array.isArray(a)?Pm(a):a))));this.el=Tt("dialog",{id:"help-panel",class:"sheet help","aria-labelledby":"help-title"},Tt("header",{},Tt("h2",{id:"help-title"},"Moving about"),$e("help-close","Close help","Esc","close",()=>t.panel(null))),Tt("div",{class:"body keys"},Tt("div",{},e(Im),e(Lm)),Tt("div",{},e(Dm),e(Nm))),Tt("div",{class:"body touch"},Bu(150,190,"tall"),Bu(220,118,"wide"),e(Um),Tt("ul",{},Fm.filter(([i])=>i!=="full"||document.fullscreenEnabled).map(([i,n])=>Tt("li",{},Ra(i),n))))),this.hint=Tt("p",{id:"hint",hidden:!0})}stay(t){this.kept=t,this.hint.classList.toggle("on",!!t),this.hint.hidden=!t,t&&(this.hint.textContent=t)}async first(){try{if(localStorage.getItem("ace-hints"))return;localStorage.setItem("ace-hints","1")}catch{}let t=Es.matches;await Ye(900),await this.show(t?"Left thumb walks, right thumb looks. Tap the floor to go there.":"Walk with W A S D or the arrows. Drag to look round. Click the floor to go there.",9e3,!0),await this.show(t?"Plan and tour are at the bottom.":"M opens the plan, T starts the tour, H shows all keys.",6e3)}async show(t,e,i){let{ui:n,hint:r}=this,{pilot:a}=n,o=()=>a.mode!=="walk"||n.open||this.kept;if(o())return;let l={...a.pose},c=performance.now(),h=()=>performance.now()-c;for(r.textContent=t,r.hidden=!1,await Ye(40),r.classList.add("on");h()<e&&!o();){let u=a.pose;if(i&&h()>2500&&Math.hypot(u.x-l.x,u.z-l.z)+Math.abs(u.yaw-l.yaw)>1.3)break;await Ye(150)}this.kept||(r.classList.remove("on"),await Ye(450),this.kept||(r.hidden=!0))}};var Ua=s=>10**(s/20),Hu=s=>()=>{s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function Vu(s,t,e,i){let n=new Float64Array(t),r=new Float64Array(t),a=2*Math.PI;for(let o=1;o<t/2;o++){let l=o*e/t,[c,h]=i(l),u=a*s(),d=u+l*.0037*(2*s()-1),p=c*Math.cos(u),g=c*Math.sin(u),x=h*Math.cos(d),m=h*Math.sin(d);n[o]=p-m,r[o]=g+x,n[t-o]=p+m,r[t-o]=x-g}for(let o=1,l=0;o<t;o++){let c=t>>1;for(;l&c;c>>=1)l^=c;l^=c,o<l&&([n[o],n[l]]=[n[l],n[o]],[r[o],r[l]]=[r[l],r[o]])}for(let o=2;o<=t;o*=2)for(let l=0;l<o/2;l++){let c=Math.cos(a*l/o),h=Math.sin(a*l/o);for(let u=l,d;u<t;u+=o){d=u+o/2;let p=n[d]*c-r[d]*h,g=n[d]*h+r[d]*c;n[d]=n[u]-p,r[d]=r[u]-g,n[u]+=p,r[u]+=g}}return[n,r].map(o=>{let l=0;for(let h of o)l+=h*h;let c=1/Math.sqrt(l/t);return Float32Array.from(o,h=>h*c)})}var Ac=(s,t,e,i=48e3)=>Vu(s,t,i,n=>{let r=Math.log2(n/63),a=Math.min(Math.max(Math.floor(r),0),6),o=Ua(r<0?e[0]+18*r:e[a]+(e[a+1]-e[a])*Math.min(r-a,1.5))/Math.sqrt(n);return[o,o]}),Gu=(s,t)=>{let e=i=>Math.round(Math.log2(i/62.5));return Vu(s,32768,48e3,i=>[e(i)===t?i**-.5:0,e(i)===t+1?i**-.5:0])};function Wi(s,{random:t,octaves:e},i,n,{level:r=0,rise:a=2,fade:o,loose:l=3,rough:c=0}){let h=g=>(t()+t()+t()-1.5)*2*g,u=h(l/2),d=Math.round(i*48e3/1e3),p=528;n.forEach((g,x)=>{let m=Math.max(a,5.6/2**x)*48e3/1e3,f=(o[x]??o)*48e3/1e3,v=Math.min(Math.ceil(m+1.8*f),s.length-d),S=.1**(1/f),M=Math.floor(t()*32768),b=e[x],y=Ua(r+g+u+h(l)),_,w=Ua(h(c));for(let C=0;C<v;C++){let R=C%p;R||(_=w,w=Ua(h(c))),C>m&&(y*=S),s[d+C]+=b[M+C&32767]*y*(C<m?Math.sin(Math.PI/2*C/m)**2:1)*(_+(w-_)*R/p)*Math.min(1,6-6*C/v)}})}var Fa=s=>new Float32Array(Math.ceil(s*48e3/1e3)),Tc=s=>{let t=0;for(let e of s)t=Math.max(t,Math.abs(e));for(let e=0;e<s.length;e++)s[e]/=t;return s},Wu=(s,t)=>[0,1].map(()=>{let e=Fa(t*640);Wi(e,s,6,[-8,-4,-1,-2,-6,-10,-14,-18],{rise:.1,fade:[1.1,1.05,1,1,.95,.8,.6,.4].map(n=>n*t*333),loose:0});let i=0;for(let n of e)i+=n*n;return e.map(n=>n/Math.sqrt(i))}),Om=[36,27,19,12,10,9,8,8],Bm=[-50,-40,-20,-10,-5,-3,-5,-10],Rc={stone:{heel:[-24,-16,-6,0,-3,-13,-25,-36],toe:[-27,-20,-8,-1,-2,-11,-22,-33],sole:[-38,-27,-7,-2,-2,-7,-14,-20],rise:2,dull:1,roll:-22},terrazzo:{heel:[-26,-18,-7,-1,-3,-12,-24,-34],toe:[-29,-22,-9,-2,-2,-10,-21,-31],sole:[-38,-27,-7,-2,-2,-7,-14,-20],rise:1.6,dull:.9,roll:-22},tile:{heel:[-27,-19,-7,-1,-3,-12,-23,-33],toe:[-30,-23,-9,-2,-2,-10,-20,-30],sole:[-38,-27,-7,-2,-2,-7,-14,-20],rise:1.4,dull:1,roll:-22},carpet:{heel:[-15,-8,-3,-4,-9,-18,-28,-37],toe:[-19,-11,-4,-3,-7,-16,-26,-35],sole:[-32,-22,-9,-4,-3,-5,-9,-14],rise:5,dull:1.4,roll:-19}};function Xu(s,{heel:t,toe:e,sole:i,rise:n,dull:r,roll:a}){let{random:o}=s,l=Om.map(u=>u*r),c=Fa(360),h=Fa(460);return Wi(c,s,16*o(),t,{level:-15,rise:5,fade:9,loose:4}),Wi(c,s,24,t,{rise:n,fade:l,loose:5}),Wi(c,s,29+9*o(),t,{level:-9,rise:n*1.5,fade:l,loose:4}),Wi(c,s,36,i,{level:a,rise:18,fade:170,rough:3}),Wi(h,s,0,e,{level:-11,rise:6,fade:12,loose:4}),Wi(h,s,14,e,{rise:n*3,fade:l,loose:5}),Wi(h,s,22,i,{level:a+7,rise:14,fade:120,rough:3}),Wi(h,s,110+60*o(),Bm,{level:-21,rise:90,fade:140,rough:3}),{heel:Tc(c),toe:Tc(h)}}var yi=[-40,-32,-20,-11,-6,-4,-5,-9],zu=[-9,-5,-6,-8,-12,-16,-22,-28],ku=[-11,-6,-7,-10,-14,-19,-25,-30],Ec=[-17,-7,-3,-5,-10,-17,-24,-32],Cc={glass:[[22,yi,{level:-16,rise:1,fade:9}],[40,ku,{rise:4,fade:[100,78,56,36,24,16,11,9]}],[95,yi,{level:-18,rise:3,fade:70,rough:6}],[145,ku,{level:-14,rise:4,fade:30}]],timber:[[0,yi,{level:-22,rise:1,fade:9}],[60,zu,{rise:1.8,fade:[117,94,65,44,31,22,16,12]}],[72,yi,{level:-20,rise:1,fade:14,rough:5}],[176,yi,{level:-23,rise:3,fade:75,rough:6}]],fire:[[0,yi,{level:-24,rise:1,fade:10}],[70,zu.map((s,t)=>s+4-t),{rise:1.6,fade:[150,120,84,56,38,26,18,13]}],[84,yi,{level:-21,rise:1,fade:16,rough:5}],[200,yi,{level:-25,rise:3,fade:80,rough:6}]],lift:[[0,[-3,0,-3,-10,-13,-19,-23,-30],{rise:2.5,fade:[108,83,58,37,25,18,14,11]}],[12,yi,{level:-22,rise:3,fade:60,rough:6}],[51,[-6,-2,-2,-8,-14,-21,-27,-34],{level:-18,rise:3,fade:30}]],soft:[[0,Ec,{rise:2.5,fade:[70,58,42,28,20,14,11,8]}],[8,yi,{level:-28,rise:3,fade:25,rough:6}],[30,Ec,{level:-13,rise:3,fade:30}]],latch:[[0,yi,{level:-10,rise:1,fade:8}],[30,yi,{level:-9,rise:4,fade:30,rough:6}],[95,yi,{level:-2,rise:1,fade:12,rough:5}],[99,Ec,{level:-10,rise:2,fade:30}]]},qu=(s,t)=>{let e=Fa(400);for(let[i,n,r]of t)Wi(e,s,i,n,r);return Tc(e)},Yu=[-4,-3,-7,-11.5,-16.5,-22.5,-30,-40],Pc={lift:[-13,-7,-6,-9,-14,-19,-23,-31],drawer:[-20,-9,-5,-5,-7,-11,-17,-28]};var Ic=s=>10**(s/20),zm={stone:-21,terrazzo:-22,tile:-22,carpet:-30},km={glass:{shut:["glass",-28]},double:{shut:["glass",-26]},timber:{start:["latch",-34],open:["soft",-37],shut:["timber",-25]},fire:{start:["latch",-32],open:["soft",-36],shut:["fire",-23]},lift:{start:["latch",-42],run:["lift",-42],open:["lift",-31],shut:["lift",-27]},drawer:{start:["soft",-42],run:["drawer",-50],open:["soft",-36],shut:["soft",-32]},cabinet:{run:["drawer",-50],open:["soft",-38],shut:["soft",-32]}},Ba=class{constructor(t,e){Object.assign(this,{office:t,pilot:e,on:!1,steps:{},stops:{},runs:{},moving:new Map,floor:"stone"}),e.on("step",i=>this.step(i)),t.on("mover",i=>this.move(i));for(let i of["room","mode"])e.on(i,()=>this.place());document.addEventListener("visibilitychange",()=>{this.on&&(document.hidden?this.ctx.suspend():this.ctx.resume())})}toggle(){if(!this.ctx)try{this.graph(new AudioContext({sampleRate:48e3}))}catch(i){return console.warn("No sound on this device",i),!1}let{ctx:t,out:e}=this;return this.on=!this.on,clearTimeout(this.sleep),e.gain.setTargetAtTime(this.on?1:0,t.currentTime,this.on?.4:.12),this.on?t.resume():this.sleep=setTimeout(()=>t.suspend(),1e3),this.on}graph(t){let e=(c,h=1)=>{let u=new GainNode(t,{gain:h});return u.connect(c),u},i=(c,h=48e3)=>{let u=t.createBuffer(c.length,c[0].length,h);return c.forEach((d,p)=>u.copyToChannel(d,p)),u};this.ctx=t;let n=Hu(23),r={random:n,octaves:[]},a=this.out=e(t.destination,0);this.near=e(a),this.send=new GainNode(t);let o={soft:.5,hard:.9};for(let c in o)o[c]=[new ConvolverNode(t,{disableNormalization:!0}),o[c]],o[c][0].connect(a),this.send.connect(this[c]=e(o[c][0],0));this.air=e(a,0),this.dull=new BiquadFilterNode(t,{type:"lowpass",Q:.5}),this.dull.connect(this.air);let l=i(Ac(n,2**16,Yu,48e3/2),48e3/2);for(let[c,h]of[[1,0],[.93,1.4]]){let u=new AudioBufferSourceNode(t,{buffer:l,loop:!0,playbackRate:c});u.connect(this.dull),u.start(0,h)}this.place(0),this.ready=(async()=>{for(let c of[0,2,4,6])r.octaves.push(...Gu(n,c)),await Ye(0);for(let c in o)o[c][0].buffer=i(Wu(r,o[c][1])),await Ye(0);for(let c=0;c<8;c++)for(let h in Rc){let u=Xu(r,Rc[h]);(this.steps[h]||=[]).push({heel:i([u.heel]),toe:i([u.toe])}),await Ye(0)}for(let c in Pc)this.runs[c]=i(Ac(n,2**15,Pc[c])),await Ye(0);for(let c=0;c<3;c++)for(let h in Cc)(this.stops[h]||=[]).push(i([qu(r,Cc[h])])),await Ye(0)})()}place(t=700){if(!this.ctx)return;let{plan:e}=this.office,i=e.rooms.find(c=>c.id===this.pilot.room?.id)?.ring,n=this.ctx.currentTime,r=(c,h)=>t?c.setTargetAtTime(h,n,t/2e3):c.value=h,a=i?Math.abs(i.reduce((c,[h,u],d)=>c+h*i[(d+1)%i.length][1]-i[(d+1)%i.length][0]*u,0))/2:250,o=Ie(Math.log2(a/8)/5,0,1);r(this.air.gain,Ic(-53+2.5*o-(this.pilot.mode==="plan"||this.pilot.mode==="opening"?9:0))),r(this.dull.frequency,1e3*2**(1.7*o));let l=this.floor!=="carpet";r(this.hard.gain,l?.1:.02),r(this.soft.gain,l?.03:.06)}play(t,e,{pan:i=0,low:n=9e3,wet:r=1,rate:a=1,at:o=0,loop:l=!1}={}){let{ctx:c}=this,h=new AudioBufferSourceNode(c,{buffer:t,loop:l,playbackRate:a}),u=new GainNode(c,{gain:Ic(e)}),d=new StereoPannerNode(c,{pan:i}),p=new GainNode(c,{gain:r});return h.connect(new BiquadFilterNode(c,{type:"lowpass",frequency:n,Q:.5})).connect(u).connect(d).connect(this.near),d.connect(p).connect(this.send),h.start(c.currentTime+o,l?Math.random()*.6:0),{s:h,g:u.gain}}step({floor:t,foot:e,pace:i}){if(!this.on||!this.steps[t])return;t!==this.floor&&(this.floor=t,this.place());let n=this.steps[t],r=n.length,a=this.last=((this.last||0)+1+Math.floor(Math.random()*(r-1)))%r,o=Ie(i/1.35,.5,1.9),l=zm[t]+6*Math.log2(o)+4*Math.random()-2,c={pan:e==="left"?-.1:.1,low:8e3*o,rate:.96+.08*Math.random()};this.play(n[a].heel,l,c),this.play(n[Math.floor(Math.random()*r)].toe,l-2-8*Math.random(),{...c,at:(.098+.045*Math.random())/o})}move({id:t}){let{office:e,pilot:i}=this,n=e.movers.find(b=>b.id===t);if(!this.on||!n||!this.stops.latch)return;let r=e.plan.doors.find(b=>b.id===t),{x:a,y:o,z:l,yaw:c}=i.pose,[h,u,d]=n.at,p=Math.hypot(h-a,u-o,d-l),g=this.ctx.currentTime;if(p>11||Math.abs(n.target-n.open)<.05||this.moving.size>3)return;for(let b of this.moving.values())if(b.m===n||g-b.since<.08&&Math.hypot(b.m.at[0]-h,b.m.at[2]-d)<1.6)return;let x=b=>e.plan.rooms.some(y=>y.id===b),m=r?.rooms||[n.room],f=i.room?.id,v=!m.includes(f)&&(x(f)||m.every(x)),S=Math.atan2(l-d,h-a)-c,M={m:n,thing:km[r?.kind||n.kind],since:g,was:n.open,less:20*Math.log10(Math.max(p,1))+(v?9:0),more:{pan:-.7*Math.sin(S)*Math.min(1,p/2),low:v?700:9e3/Math.max(1,p/3),wet:1+p/4}};M.thing&&(this.moving.set(t,M),n.open<.5&&this.hit(M,"start"),M.thing.run&&(M.run=this.play(this.runs[M.thing.run[0]],-90,{...M.more,loop:!0}),M.run.g.value=0))}hit(t,e){let[i,n]=t.thing[e]||[];i&&this.play(this.stops[i][Math.floor(Math.random()*this.stops[i].length)],n-t.less,{...t.more,rate:.97+Math.random()*.06})}frame(t){for(let[e,i]of this.moving){let{m:n,run:r}=i,a=this.ctx.currentTime,o=Math.abs(n.open-i.was)/Math.max(t,.001),l=Math.abs(n.target-n.open)<.015;i.was=n.open,r&&(r.g.setTargetAtTime(l?0:Ic(i.thing.run[1]-i.less)*Ie(o/.9,0,1),a,.05),l&&r.s.stop(a+.4)),l&&(this.hit(i,n.target?"open":"shut"),this.moving.delete(e))}}};var $u=[["day","Day","1"],["sunset","Sunset","2"],["night","Night","3"]],Hm={m:"plan",o:"view3d",t:"tour",v:"sound",h:"help","?":"help",f:"full",1:"day",2:"sunset",3:"night"},Vm={" ":"pause",b:"tour-back",p:"tour-prev",n:"tour-next","+":"faster","=":"faster","-":"slower",_:"slower"},Gm=()=>new Promise(s=>{requestAnimationFrame(()=>requestAnimationFrame(s)),setTimeout(s,120)}),za=class{constructor(t,e){Object.assign(this,{office:t,pilot:e,camera:t.camera,canvas:document.getElementById("view"),open:null,touched:0,still:0,going:0}),this.mean=new Pa(this.canvas),this.sound=new Ba(t,e);let i={"aria-pressed":"false"},n=(r,...a)=>Tt("div",{class:"group",role:"group","aria-label":r},a);this.mark=Tt("div",{class:"mark"},Tt("strong",{},"ACE INSURANCE"),Tt("span",{},"2nd floor office")),this.room=Tt("p",{id:"room"}),this.note=Tt("p",{id:"note"},t.plan.note),this.full=$e("full","Full screen","F","full",()=>this.screen(),i),this.full.hidden=!document.fullscreenEnabled,this.corner=Tt("div",{class:"corner"}),this.controls=Tt("div",{class:"controls"},n("Ways round the office",$e("plan","Plan","M","plan",()=>this.panel(this.open==="plan"?null:"plan"),{"aria-expanded":"false","aria-controls":"plan-panel"}),$e("view3d","3D plan view","O","view3d",()=>e.setPlanView(e.mode!=="plan"),i),$e("tour","Tour","T","tour",()=>this.touring(),i)),n("Light",...$u.map(([r,a,o])=>$e(r,a,o,r,()=>{t.setTime(r),this.times()},i))),n("Sound and help",$e("sound","Sound","V","mute",()=>this.sounding(),i),$e("help","Help","H","help",()=>this.panel(this.open==="help"?null:"help"),{"aria-expanded":"false","aria-controls":"help-panel"}))),this.skip=Tt("button",{id:"skip",type:"button",class:"word","aria-label":"Skip the opening",onclick:()=>e.skipOpening()},"Skip"),this.back=Tt("button",{id:"tour-return",type:"button",class:"word","aria-label":"Back to the tour",hidden:!0,onclick:()=>e.returnToTour()},"Back to the tour"),this.veilEl=Tt("div",{id:"veil"}),this.tip=Tt("div",{id:"tip",role:"tooltip",hidden:!0}),this.say=Tt("p",{id:"say","aria-live":"polite"}),this.overlay=new Da(this),this.tour=new La(this),this.plan=new Ia(this),this.help=new Na(this),this.el=Tt("div",{id:"ui"},this.veilEl,this.overlay.svg,this.overlay.labels,Tt("div",{class:"frame"},this.mark,this.corner,this.help.hint,this.tour.el,this.room,this.note,Tt("div",{class:"side"},this.back,this.skip),this.controls),this.plan.el,this.help.el,this.tip,this.say);for(let r of[this.mark,this.room,this.note,this.help.hint,this.back,this.skip,this.corner,this.controls,this.tour.el])r.classList.add("label");document.body.append(this.el),this.listen(),this.fit(),this.mode(e.mode),this.times()}listen(){let{pilot:t,el:e}=this,i=()=>{this.touched=performance.now(),this.rest(!1)};t.on("mode",n=>this.mode(n)),t.on("fade",({on:n,ms:r})=>this.veil(n,r)),t.on("room",n=>{clearTimeout(this.later),this.chosen||(this.later=setTimeout(()=>this.name(n.name),this.covered?0:350))}),addEventListener("keydown",n=>this.key(n)),addEventListener("pointermove",n=>{n.pointerType==="mouse"&&!n.buttons&&Math.abs(n.movementX)+Math.abs(n.movementY)>0&&i()}),addEventListener("pointerdown",n=>{(n.pointerType!=="mouse"||e.contains(n.target))&&i(),this.hideTip()},!0),e.addEventListener("focusin",i),e.addEventListener("click",n=>{let r=n.target.closest("button");r&&n.detail&&(this.modal||document.activeElement.blur(),Es.matches&&/^(day|sunset|night|sound)$/.test(r.id)&&this.showTip(r,1400))}),this.tour.line.addEventListener("pointerup",()=>this.tour.line.blur()),this.tour.line.addEventListener("keydown",n=>{/^(Arrow|Home|End|Page)/.test(n.key)&&n.stopPropagation()}),e.addEventListener("pointerover",n=>{let r=n.target.closest("[data-tip]");n.pointerType!=="mouse"||r===this.tipFor||(this.hideTip(),r&&(this.tipFor=r,this.tipLater=setTimeout(()=>this.showTip(r),350)))}),e.addEventListener("pointerleave",()=>this.hideTip()),e.addEventListener("focusin",n=>{n.target.matches("[data-tip]:focus-visible")&&this.showTip(n.target)}),e.addEventListener("focusout",()=>this.hideTip());for(let n of[this.plan.el,this.help.el])n.addEventListener("focus",()=>{this.modal||n.blur()}),n.addEventListener("cancel",r=>{r.preventDefault(),this.panel(null)}),n.addEventListener("click",r=>{r.target===n&&this.modal&&this.panel(null)});document.addEventListener("fullscreenchange",()=>{let n=!!document.fullscreenElement;br(this.full,n?"window":"full"),this.full.setAttribute("aria-pressed",n)}),Sr.addEventListener("change",()=>{let n=this.open;n&&(this.panel(null),this.panel(n))}),Mc.addEventListener("change",()=>this.fit())}fit(){(Mc.matches?this.corner:this.controls.lastElementChild).append(this.full)}key(t){if(t.ctrlKey||t.metaKey||t.altKey||t.defaultPrevented||t.target.matches?.("input:not([type=range]), textarea, select"))return;if(t.key==="Escape"){this.pilot.mode!=="opening"&&this.up();return}if(t.repeat||this.pilot.mode==="opening"||t.key===" "&&t.target.closest?.("button"))return;let e=t.key.toLowerCase(),i=/^(Digit|Numpad)([123])$/.exec(t.code),n=this.pilot.mode==="tour"&&Vm[e]||Hm[i?i[2]:e];!n||this.modal&&n!==this.open||(t.preventDefault(),this.touched=performance.now(),this.rest(!1),n==="pause"?this.tour.pause():n==="faster"||n==="slower"?this.tour.faster(n==="faster"?1:-1):document.getElementById(n).click())}up(){let t=!this.tip.hidden;if(this.hideTip(),this.open)this.panel(null);else{if(t)return;this.pilot.mode==="plan"?this.pilot.setPlanView(!1):this.pilot.mode==="tour"&&this.pilot.leaveTour()}}mode(t){this.el.dataset.mode=t;let e=(n,r)=>this.controls.querySelector("#"+n).setAttribute("aria-pressed",r);e("view3d",t==="plan"),e("tour",t==="tour"),this.skip.hidden=t!=="opening",this.controls.inert=this.corner.inert=t==="opening",this.tour.el.hidden=t!=="tour",t==="plan"?(this.panel(null),this.name("3D plan view"),this.help.stay(Es.matches?`Drag to turn, pinch to zoom,
tap a room to go there.`:`Drag to turn, scroll to zoom,
click a room to go there.`)):t!=="opening"&&(this.name(this.chosen?.name||this.pilot.room?.name||""),this.help.stay(null)),(!this.was||this.was==="opening")&&t==="walk"&&this.help.first();let i=this.pilot.tour;this.was==="tour"&&(this.left=i.frame>1&&i.frame<i.frames-1),this.back.hidden=!(this.left&&t==="walk"),this.was=t,this.touched=performance.now()}touring(){let{pilot:t}=this,e=t.tour;this.panel(null),t.mode==="tour"?t.leaveTour():this.left&&e.frame<e.frames-1?t.returnToTour():t.playTour({direction:1,from:1})}times(){for(let[t]of $u)this.controls.querySelector("#"+t).setAttribute("aria-pressed",this.office.time===t)}sounding(){let t=this.sound.toggle(),e=this.controls.querySelector("#sound");e.setAttribute("aria-pressed",t),e.dataset.tip=t?"Sound is on":"Sound is off",br(e,t?"sound":"mute")}screen(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen({navigationUI:"hide"}).catch(()=>{})}panel(t){if(this.open===t)return;let{pilot:e}=this,i={plan:this.plan,help:this.help},n=this.open&&i[this.open].el;if(n){let r=n.contains(document.activeElement);n.close(),!t&&r&&(document.activeElement.blur(),this.from?.focus())}if(this.modal=!!t&&Sr.matches,e.enabled=!this.modal,this.open=t,this.el.classList.toggle("panel",!!t),this.el.dataset.open=t||"",t){let r=i[t].el,a=document.activeElement;n||(this.from=a.matches("button:focus-visible")?a:null),this.modal?r.showModal():(r.show(),this.from||document.activeElement.blur()),t==="plan"&&this.plan.shown()}for(let r of["plan","help"])this.controls.querySelector("#"+r).setAttribute("aria-expanded",t===r)}veil(t,e){this.covered=t;let i=this.veilEl.style;t&&(i.backgroundColor=`rgb(${this.mean.rgb.join()})`),i.transitionDuration=(Rn.matches?Math.min(e,120):e)+"ms",i.opacity=t?1:0}async jump(t){if(this.wish=t,this.jumping)return;this.jumping=!0;let e=Rn.matches?90:250;this.veil(!0,e),await Ye(e+50);for(let i=performance.now()+400;+getComputedStyle(this.veilEl).opacity<.995&&performance.now()<i;)await Ye(16);for(;this.wish;){let i=this.wish;this.wish=null,i(),await Gm()}this.veil(!1,450),this.jumping=!1}go(t){let{pilot:e,plan:i}=this;return this.jump(()=>{e.goTo(t);let{name:n}=i.places.find(o=>o.ids.includes(t)),{x:r,z:a}=e.pose;this.chosen={name:n,x:r,z:a},clearTimeout(this.later),this.name(n),i.mark()})}async name(t){t!==this.text&&(this.text=t,clearTimeout(this.saying),this.saying=setTimeout(()=>{this.say.textContent=t},700),this.room.classList.add("off"),await Ye(Rn.matches?0:220),this.text===t&&(this.room.textContent=t,this.room.offsetWidth,this.room.classList.remove("off")))}showTip(t,e){if(clearTimeout(this.tipLater),clearTimeout(this.tipEnd),this.tipFor=t,!t.dataset.tip||!t.isConnected)return;this.tip.replaceChildren(t.dataset.tip,...t.dataset.key&&!e?[Tt("kbd",{},t.dataset.key)]:[]),this.tip.hidden=!1;let i=t.getBoundingClientRect(),n=this.tip.offsetWidth,r=i.top<60;this.tip.style.transform=`translate(${Math.round(Ie(i.left+i.width/2-n/2,8,innerWidth-n-8))}px,${Math.round(r?i.bottom+6:i.top-this.tip.offsetHeight-6)}px)`,e&&(this.tipEnd=setTimeout(()=>this.hideTip(),e))}hideTip(){clearTimeout(this.tipLater),clearTimeout(this.tipEnd),this.tip.hidden=!0,this.tipFor=null}rest(t){t!==this.resting&&(this.resting=t,this.el.classList.toggle("rest",t),this.canvas.style.cursor=t&&!Es.matches?"none":"")}frame(t,e){let{pilot:i}=this,n=i.pose,r=this.last||n,a=Math.hypot(n.x-r.x,n.z-r.z)+Math.abs(n.yaw-r.yaw)*.4>.2*e;this.last={x:n.x,z:n.z,yaw:n.yaw},this.chosen&&(i.mode!=="walk"||Math.hypot(n.x-this.chosen.x,n.z-this.chosen.z)>1)&&(this.chosen=null,i.mode!=="plan"&&this.name(i.room.name),this.plan.mark()),a?(this.still=t,this.going||=t):t-this.still>700&&(this.going=0);let{y:o}=this.camera.position,l=i.mode==="plan"||o>this.office.plan.eye+.01,c=t-this.touched,h=i.mode==="walk"&&this.going&&t-this.going>900&&c>1600,u=i.mode==="tour"&&i.tour.playing&&c>3200,d=l&&i.mode!=="opening"&&!this.overlay.on&&c>600;this.rest(!!(h||u||d)&&!this.open&&!this.el.querySelector(":focus-visible")),this.overlay.frame(e),this.open==="plan"&&this.plan.frame(),i.mode==="tour"&&this.tour.frame(),this.mean.look(t),this.sound.frame(e)}};var vc=new URLSearchParams(location.search),Eu=document.getElementById("view"),wa=new Ca,LM=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}};async function DM(){if(!LM())return wa.fail("webgl");let[{Office:s},{Pilot:t}]=await Promise.all([vc.get("engine")==="mock"?Promise.resolve().then(()=>(np(),ip)):Promise.resolve().then(()=>(Zp(),$p)),vc.get("pilot")==="mock"?Promise.resolve().then(()=>(jp(),Kp)):Promise.resolve().then(()=>(mm(),pm))]),e=new s(Eu,{data:"data/",quality:vc.get("quality")||"auto"});await e.load(l=>wa.progress(l,e.plan));let i=new t(e,Eu);Rn.matches||vc.get("opening")==="off"||i.startOpening();let r=new za(e,i);window.app={office:e,pilot:i,ui:r};let a=performance.now(),o=l=>{requestAnimationFrame(o);let c=Math.min(Math.max(l-a,0)/1e3,.1);a=l,i.update(c),e.render(c),r.frame(l,c)};requestAnimationFrame(o),addEventListener("resize",()=>e.resize()),Eu.addEventListener("webglcontextlost",l=>{l.preventDefault(),wa.fail("lost")}),wa.leave((l,c,h)=>r.overlay.project(l,c,h))}DM().catch(s=>{console.error(s),wa.fail("load")});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
