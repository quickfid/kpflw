This file is a merged representation of the entire codebase, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
````
.github/
  workflows/
    build.yml
assets/
  ocr/
    core/
      tesseract-core-simd-lstm.js
      tesseract-core-simd-lstm.wasm
    lang/
      eng.traineddata.gz
      rus.traineddata.gz
  photo.jpg
design/
  variant-a.png
  variant-b.png
  variant-black-focused.png
  variant-black-focused2.png
  variant-blueblack.png
  variant-emerald-gold.png
  variant-navy-gold.png
  variant-white-blue.png
src/
  renderer/
    app.js
    core.js
    doc-css.js
    doc.css
    index.html
    styles.css
    util.js
  deepseek.js
  login-preload.js
  main.js
  ocr.js
  preload.js
tests/
  core.test.js
  deepseek.test.js
  features.test.js
  ids.js
  parser.test.js
  run.js
  ui.test.js
  xlsx.test.js
.gitignore
package.json
README.md
````

# Files

## File: assets/ocr/core/tesseract-core-simd-lstm.js
````javascript
var TesseractCore = (() => {
  var _scriptDir = typeof document !== 'undefined' && document.currentScript ? document.currentScript.src : undefined;
  if (typeof __filename !== 'undefined') _scriptDir = _scriptDir || __filename;
  return (
function(TesseractCore = {})  {

var b;b||(b=typeof TesseractCore !== 'undefined' ? TesseractCore : {});var aa,ba;b.ready=new Promise((a,c)=>{aa=a;ba=c});var ca=Object.assign({},b),da="./this.program",ea=(a,c)=>{throw c;},fa="object"==typeof window,ha="function"==typeof importScripts,ia="object"==typeof process&&"object"==typeof process.versions&&"string"==typeof process.versions.node,f="",ja,ka,la;
if(ia){var fs=require("fs"),ma=require("path");f=ha?ma.dirname(f)+"/":__dirname+"/";ja=(a,c)=>{a=a.startsWith("file://")?new URL(a):ma.normalize(a);return fs.readFileSync(a,c?void 0:"utf8")};la=a=>{a=ja(a,!0);a.buffer||(a=new Uint8Array(a));return a};ka=(a,c,d,e=!0)=>{a=a.startsWith("file://")?new URL(a):ma.normalize(a);fs.readFile(a,e?void 0:"utf8",(g,h)=>{g?d(g):c(e?h.buffer:h)})};!b.thisProgram&&1<process.argv.length&&(da=process.argv[1].replace(/\\/g,"/"));process.argv.slice(2);ea=(a,c)=>{process.exitCode=
a;throw c;};b.inspect=()=>"[Emscripten Module object]"}else if(fa||ha)ha?f=self.location.href:"undefined"!=typeof document&&document.currentScript&&(f=document.currentScript.src),_scriptDir&&(f=_scriptDir),0!==f.indexOf("blob:")?f=f.substr(0,f.replace(/[?#].*/,"").lastIndexOf("/")+1):f="",ja=a=>{var c=new XMLHttpRequest;c.open("GET",a,!1);c.send(null);return c.responseText},ha&&(la=a=>{var c=new XMLHttpRequest;c.open("GET",a,!1);c.responseType="arraybuffer";c.send(null);return new Uint8Array(c.response)}),
ka=(a,c,d)=>{var e=new XMLHttpRequest;e.open("GET",a,!0);e.responseType="arraybuffer";e.onload=()=>{200==e.status||0==e.status&&e.response?c(e.response):d()};e.onerror=d;e.send(null)};var na=b.print||console.log.bind(console),n=b.printErr||console.warn.bind(console);Object.assign(b,ca);ca=null;b.thisProgram&&(da=b.thisProgram);b.quit&&(ea=b.quit);var oa;b.wasmBinary&&(oa=b.wasmBinary);var noExitRuntime=b.noExitRuntime||!0;"object"!=typeof WebAssembly&&p("no native wasm support detected");
var pa,ra=!1,r,sa,ta,u,x,ua,va;function wa(){var a=pa.buffer;b.HEAP8=r=new Int8Array(a);b.HEAP16=ta=new Int16Array(a);b.HEAP32=u=new Int32Array(a);b.HEAPU8=sa=new Uint8Array(a);b.HEAPU16=new Uint16Array(a);b.HEAPU32=x=new Uint32Array(a);b.HEAPF32=ua=new Float32Array(a);b.HEAPF64=va=new Float64Array(a)}var xa,ya=[],za=[],Aa=[],Ba=!1;function Ca(){var a=b.preRun.shift();ya.unshift(a)}var Da=0,Ea=null,Fa=null;function Ga(){Da++;b.monitorRunDependencies&&b.monitorRunDependencies(Da)}
function Ha(){Da--;b.monitorRunDependencies&&b.monitorRunDependencies(Da);if(0==Da&&(null!==Ea&&(clearInterval(Ea),Ea=null),Fa)){var a=Fa;Fa=null;a()}}function p(a){if(b.onAbort)b.onAbort(a);a="Aborted("+a+")";n(a);ra=!0;a=new WebAssembly.RuntimeError(a+". Build with -sASSERTIONS for more info.");ba(a);throw a;}function Ia(a){return a.startsWith("data:application/octet-stream;base64,")}var Ja;Ja="tesseract-core-simd-lstm.wasm";if(!Ia(Ja)){var Ka=Ja;Ja=b.locateFile?b.locateFile(Ka,f):f+Ka}
function La(a){try{if(a==Ja&&oa)return new Uint8Array(oa);if(la)return la(a);throw"both async and sync fetching of the wasm failed";}catch(c){p(c)}}function Ma(a){if(!oa&&(fa||ha)){if("function"==typeof fetch&&!a.startsWith("file://"))return fetch(a,{credentials:"same-origin"}).then(c=>{if(!c.ok)throw"failed to load wasm binary file at '"+a+"'";return c.arrayBuffer()}).catch(()=>La(a));if(ka)return new Promise((c,d)=>{ka(a,e=>c(new Uint8Array(e)),d)})}return Promise.resolve().then(()=>La(a))}
function Na(a,c,d){return Ma(a).then(e=>WebAssembly.instantiate(e,c)).then(e=>e).then(d,e=>{n("failed to asynchronously prepare wasm: "+e);p(e)})}
function Oa(a,c){var d=Ja;return oa||"function"!=typeof WebAssembly.instantiateStreaming||Ia(d)||d.startsWith("file://")||ia||"function"!=typeof fetch?Na(d,a,c):fetch(d,{credentials:"same-origin"}).then(e=>WebAssembly.instantiateStreaming(e,a).then(c,function(g){n("wasm streaming compile failed: "+g);n("falling back to ArrayBuffer instantiation");return Na(d,a,c)}))}var y,z,Pa={420124:a=>{b.TesseractProgress&&b.TesseractProgress(a)},420193:a=>{b.TesseractProgress&&b.TesseractProgress(a)}};
function Qa(a){this.name="ExitStatus";this.message="Program terminated with exit("+a+")";this.status=a}function Ra(a){for(;0<a.length;)a.shift()(b)}function Sa(a){for(var c=0,d=0;d<a.length;++d){var e=a.charCodeAt(d);127>=e?c++:2047>=e?c+=2:55296<=e&&57343>=e?(c+=4,++d):c+=3}return c}
function Ta(a,c,d,e){if(!(0<e))return 0;var g=d;e=d+e-1;for(var h=0;h<a.length;++h){var k=a.charCodeAt(h);if(55296<=k&&57343>=k){var m=a.charCodeAt(++h);k=65536+((k&1023)<<10)|m&1023}if(127>=k){if(d>=e)break;c[d++]=k}else{if(2047>=k){if(d+1>=e)break;c[d++]=192|k>>6}else{if(65535>=k){if(d+2>=e)break;c[d++]=224|k>>12}else{if(d+3>=e)break;c[d++]=240|k>>18;c[d++]=128|k>>12&63}c[d++]=128|k>>6&63}c[d++]=128|k&63}}c[d]=0;return d-g}var Ua="undefined"!=typeof TextDecoder?new TextDecoder("utf8"):void 0;
function Va(a,c){for(var d=c+NaN,e=c;a[e]&&!(e>=d);)++e;if(16<e-c&&a.buffer&&Ua)return Ua.decode(a.subarray(c,e));for(d="";c<e;){var g=a[c++];if(g&128){var h=a[c++]&63;if(192==(g&224))d+=String.fromCharCode((g&31)<<6|h);else{var k=a[c++]&63;g=224==(g&240)?(g&15)<<12|h<<6|k:(g&7)<<18|h<<12|k<<6|a[c++]&63;65536>g?d+=String.fromCharCode(g):(g-=65536,d+=String.fromCharCode(55296|g>>10,56320|g&1023))}}else d+=String.fromCharCode(g)}return d}function A(a){return a?Va(sa,a):""}
function Wa(a,c="i8"){c.endsWith("*")&&(c="*");switch(c){case "i1":return r[a>>0];case "i8":return r[a>>0];case "i16":return ta[a>>1];case "i32":return u[a>>2];case "i64":return u[a>>2];case "float":return ua[a>>2];case "double":return va[a>>3];case "*":return x[a>>2];default:p("invalid type for getValue: "+c)}}
function Xa(a,c,d="i8"){d.endsWith("*")&&(d="*");switch(d){case "i1":r[a>>0]=c;break;case "i8":r[a>>0]=c;break;case "i16":ta[a>>1]=c;break;case "i32":u[a>>2]=c;break;case "i64":z=[c>>>0,(y=c,1<=+Math.abs(y)?0<y?+Math.floor(y/4294967296)>>>0:~~+Math.ceil((y-+(~~y>>>0))/4294967296)>>>0:0)];u[a>>2]=z[0];u[a+4>>2]=z[1];break;case "float":ua[a>>2]=c;break;case "double":va[a>>3]=c;break;case "*":x[a>>2]=c;break;default:p("invalid type for setValue: "+d)}}
function Ya(a){this.Gf=a-24;this.wh=function(c){x[this.Gf+4>>2]=c};this.Gg=function(c){x[this.Gf+8>>2]=c};this.gg=function(c,d){this.Tf();this.wh(c);this.Gg(d)};this.Tf=function(){x[this.Gf+16>>2]=0}}
var Za=0,$a=0,ab=(a,c)=>{for(var d=0,e=a.length-1;0<=e;e--){var g=a[e];"."===g?a.splice(e,1):".."===g?(a.splice(e,1),d++):d&&(a.splice(e,1),d--)}if(c)for(;d;d--)a.unshift("..");return a},bb=a=>{var c="/"===a.charAt(0),d="/"===a.substr(-1);(a=ab(a.split("/").filter(e=>!!e),!c).join("/"))||c||(a=".");a&&d&&(a+="/");return(c?"/":"")+a},cb=a=>{var c=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(a).slice(1);a=c[0];c=c[1];if(!a&&!c)return".";c&&(c=c.substr(0,c.length-1));return a+
c},db=a=>{if("/"===a)return"/";a=bb(a);a=a.replace(/\/$/,"");var c=a.lastIndexOf("/");return-1===c?a:a.substr(c+1)},eb=(a,c)=>bb(a+"/"+c);function fb(){if("object"==typeof crypto&&"function"==typeof crypto.getRandomValues)return d=>crypto.getRandomValues(d);if(ia)try{var a=require("crypto");if(a.randomFillSync)return d=>a.randomFillSync(d);var c=a.randomBytes;return d=>(d.set(c(d.byteLength)),d)}catch(d){}p("initRandomDevice")}function gb(a){return(gb=fb())(a)}
function hb(){for(var a="",c=!1,d=arguments.length-1;-1<=d&&!c;d--){c=0<=d?arguments[d]:B.cwd();if("string"!=typeof c)throw new TypeError("Arguments to path.resolve must be strings");if(!c)return"";a=c+"/"+a;c="/"===c.charAt(0)}a=ab(a.split("/").filter(e=>!!e),!c).join("/");return(c?"/":"")+a||"."}
var ib=(a,c)=>{function d(k){for(var m=0;m<k.length&&""===k[m];m++);for(var v=k.length-1;0<=v&&""===k[v];v--);return m>v?[]:k.slice(m,v-m+1)}a=hb(a).substr(1);c=hb(c).substr(1);a=d(a.split("/"));c=d(c.split("/"));for(var e=Math.min(a.length,c.length),g=e,h=0;h<e;h++)if(a[h]!==c[h]){g=h;break}e=[];for(h=g;h<a.length;h++)e.push("..");e=e.concat(c.slice(g));return e.join("/")};function jb(a,c){var d=Array(Sa(a)+1);a=Ta(a,d,0,d.length);c&&(d.length=a);return d}var kb=[];
function lb(a,c){kb[a]={input:[],output:[],qg:c};B.ah(a,mb)}
var mb={open:function(a){var c=kb[a.node.rdev];if(!c)throw new B.Hf(43);a.tty=c;a.seekable=!1},close:function(a){a.tty.qg.fsync(a.tty)},fsync:function(a){a.tty.qg.fsync(a.tty)},read:function(a,c,d,e){if(!a.tty||!a.tty.qg.oh)throw new B.Hf(60);for(var g=0,h=0;h<e;h++){try{var k=a.tty.qg.oh(a.tty)}catch(m){throw new B.Hf(29);}if(void 0===k&&0===g)throw new B.Hf(6);if(null===k||void 0===k)break;g++;c[d+h]=k}g&&(a.node.timestamp=Date.now());return g},write:function(a,c,d,e){if(!a.tty||!a.tty.qg.Yg)throw new B.Hf(60);
try{for(var g=0;g<e;g++)a.tty.qg.Yg(a.tty,c[d+g])}catch(h){throw new B.Hf(29);}e&&(a.node.timestamp=Date.now());return g}},nb={oh:function(a){if(!a.input.length){var c=null;if(ia){var d=Buffer.alloc(256),e=0;try{e=fs.readSync(process.stdin.fd,d,0,256,-1)}catch(g){if(g.toString().includes("EOF"))e=0;else throw g;}0<e?c=d.slice(0,e).toString("utf-8"):c=null}else"undefined"!=typeof window&&"function"==typeof window.prompt?(c=window.prompt("Input: "),null!==c&&(c+="\n")):"function"==typeof readline&&
(c=readline(),null!==c&&(c+="\n"));if(!c)return null;a.input=jb(c,!0)}return a.input.shift()},Yg:function(a,c){null===c||10===c?(na(Va(a.output,0)),a.output=[]):0!=c&&a.output.push(c)},fsync:function(a){a.output&&0<a.output.length&&(na(Va(a.output,0)),a.output=[])}},ob={Yg:function(a,c){null===c||10===c?(n(Va(a.output,0)),a.output=[]):0!=c&&a.output.push(c)},fsync:function(a){a.output&&0<a.output.length&&(n(Va(a.output,0)),a.output=[])}},C={Zf:null,Qf:function(){return C.createNode(null,"/",16895,
0)},createNode:function(a,c,d,e){if(B.ii(d)||B.isFIFO(d))throw new B.Hf(63);C.Zf||(C.Zf={dir:{node:{Wf:C.If.Wf,Sf:C.If.Sf,lookup:C.If.lookup,cg:C.If.cg,rename:C.If.rename,unlink:C.If.unlink,rmdir:C.If.rmdir,readdir:C.If.readdir,symlink:C.If.symlink},stream:{Xf:C.Kf.Xf}},file:{node:{Wf:C.If.Wf,Sf:C.If.Sf},stream:{Xf:C.Kf.Xf,read:C.Kf.read,write:C.Kf.write,rg:C.Kf.rg,jg:C.Kf.jg,pg:C.Kf.pg}},link:{node:{Wf:C.If.Wf,Sf:C.If.Sf,readlink:C.If.readlink},stream:{}},eh:{node:{Wf:C.If.Wf,Sf:C.If.Sf},stream:B.Eh}});
d=B.createNode(a,c,d,e);B.Rf(d.mode)?(d.If=C.Zf.dir.node,d.Kf=C.Zf.dir.stream,d.Jf={}):B.isFile(d.mode)?(d.If=C.Zf.file.node,d.Kf=C.Zf.file.stream,d.Of=0,d.Jf=null):B.ug(d.mode)?(d.If=C.Zf.link.node,d.Kf=C.Zf.link.stream):B.zg(d.mode)&&(d.If=C.Zf.eh.node,d.Kf=C.Zf.eh.stream);d.timestamp=Date.now();a&&(a.Jf[c]=d,a.timestamp=d.timestamp);return d},Ci:function(a){return a.Jf?a.Jf.subarray?a.Jf.subarray(0,a.Of):new Uint8Array(a.Jf):new Uint8Array(0)},lh:function(a,c){var d=a.Jf?a.Jf.length:0;d>=c||(c=
Math.max(c,d*(1048576>d?2:1.125)>>>0),0!=d&&(c=Math.max(c,256)),d=a.Jf,a.Jf=new Uint8Array(c),0<a.Of&&a.Jf.set(d.subarray(0,a.Of),0))},si:function(a,c){if(a.Of!=c)if(0==c)a.Jf=null,a.Of=0;else{var d=a.Jf;a.Jf=new Uint8Array(c);d&&a.Jf.set(d.subarray(0,Math.min(c,a.Of)));a.Of=c}},If:{Wf:function(a){var c={};c.dev=B.zg(a.mode)?a.id:1;c.ino=a.id;c.mode=a.mode;c.nlink=1;c.uid=0;c.gid=0;c.rdev=a.rdev;B.Rf(a.mode)?c.size=4096:B.isFile(a.mode)?c.size=a.Of:B.ug(a.mode)?c.size=a.link.length:c.size=0;c.atime=
new Date(a.timestamp);c.mtime=new Date(a.timestamp);c.ctime=new Date(a.timestamp);c.Ch=4096;c.blocks=Math.ceil(c.size/c.Ch);return c},Sf:function(a,c){void 0!==c.mode&&(a.mode=c.mode);void 0!==c.timestamp&&(a.timestamp=c.timestamp);void 0!==c.size&&C.si(a,c.size)},lookup:function(){throw B.Lg[44];},cg:function(a,c,d,e){return C.createNode(a,c,d,e)},rename:function(a,c,d){if(B.Rf(a.mode)){try{var e=B.bg(c,d)}catch(h){}if(e)for(var g in e.Jf)throw new B.Hf(55);}delete a.parent.Jf[a.name];a.parent.timestamp=
Date.now();a.name=d;c.Jf[d]=a;c.timestamp=a.parent.timestamp;a.parent=c},unlink:function(a,c){delete a.Jf[c];a.timestamp=Date.now()},rmdir:function(a,c){var d=B.bg(a,c),e;for(e in d.Jf)throw new B.Hf(55);delete a.Jf[c];a.timestamp=Date.now()},readdir:function(a){var c=[".",".."],d;for(d in a.Jf)a.Jf.hasOwnProperty(d)&&c.push(d);return c},symlink:function(a,c,d){a=C.createNode(a,c,41471,0);a.link=d;return a},readlink:function(a){if(!B.ug(a.mode))throw new B.Hf(28);return a.link}},Kf:{read:function(a,
c,d,e,g){var h=a.node.Jf;if(g>=a.node.Of)return 0;a=Math.min(a.node.Of-g,e);if(8<a&&h.subarray)c.set(h.subarray(g,g+a),d);else for(e=0;e<a;e++)c[d+e]=h[g+e];return a},write:function(a,c,d,e,g,h){c.buffer===r.buffer&&(h=!1);if(!e)return 0;a=a.node;a.timestamp=Date.now();if(c.subarray&&(!a.Jf||a.Jf.subarray)){if(h)return a.Jf=c.subarray(d,d+e),a.Of=e;if(0===a.Of&&0===g)return a.Jf=c.slice(d,d+e),a.Of=e;if(g+e<=a.Of)return a.Jf.set(c.subarray(d,d+e),g),e}C.lh(a,g+e);if(a.Jf.subarray&&c.subarray)a.Jf.set(c.subarray(d,
d+e),g);else for(h=0;h<e;h++)a.Jf[g+h]=c[d+h];a.Of=Math.max(a.Of,g+e);return e},Xf:function(a,c,d){1===d?c+=a.position:2===d&&B.isFile(a.node.mode)&&(c+=a.node.Of);if(0>c)throw new B.Hf(28);return c},rg:function(a,c,d){C.lh(a.node,c+d);a.node.Of=Math.max(a.node.Of,c+d)},jg:function(a,c,d,e,g){if(!B.isFile(a.node.mode))throw new B.Hf(43);a=a.node.Jf;if(g&2||a.buffer!==r.buffer){if(0<d||d+c<a.length)a.subarray?a=a.subarray(d,d+c):a=Array.prototype.slice.call(a,d,d+c);d=!0;p();c=void 0;if(!c)throw new B.Hf(48);
r.set(a,c)}else d=!1,c=a.byteOffset;return{Gf:c,Ah:d}},pg:function(a,c,d,e){C.Kf.write(a,c,0,e,d,!1);return 0}}};function pb(a,c,d){var e="al "+a;ka(a,g=>{g||p(`Loading data file "${a}" failed (no arrayBuffer).`);c(new Uint8Array(g));e&&Ha(e)},()=>{if(d)d();else throw`Loading data file "${a}" failed.`;});e&&Ga(e)}var qb=b.preloadPlugins||[];function rb(a,c,d,e){"undefined"!=typeof Browser&&Browser.gg();var g=!1;qb.forEach(function(h){!g&&h.canHandle(c)&&(h.handle(a,c,d,e),g=!0)});return g}
function sb(a,c){var d=0;a&&(d|=365);c&&(d|=146);return d}
var B={root:null,wg:[],jh:{},streams:[],mi:1,Yf:null,ih:"/",Sg:!1,sh:!0,Hf:null,Lg:{},Mh:null,Dg:0,Nf:(a,c={})=>{a=hb(a);if(!a)return{path:"",node:null};c=Object.assign({Jg:!0,$g:0},c);if(8<c.$g)throw new B.Hf(32);a=a.split("/").filter(k=>!!k);for(var d=B.root,e="/",g=0;g<a.length;g++){var h=g===a.length-1;if(h&&c.parent)break;d=B.bg(d,a[g]);e=bb(e+"/"+a[g]);B.hg(d)&&(!h||h&&c.Jg)&&(d=d.vg.root);if(!h||c.Vf)for(h=0;B.ug(d.mode);)if(d=B.readlink(e),e=hb(cb(e),d),d=B.Nf(e,{$g:c.$g+1}).node,40<h++)throw new B.Hf(32);
}return{path:e,node:d}},dg:a=>{for(var c;;){if(B.Ag(a))return a=a.Qf.th,c?"/"!==a[a.length-1]?a+"/"+c:a+c:a;c=c?a.name+"/"+c:a.name;a=a.parent}},Rg:(a,c)=>{for(var d=0,e=0;e<c.length;e++)d=(d<<5)-d+c.charCodeAt(e)|0;return(a+d>>>0)%B.Yf.length},qh:a=>{var c=B.Rg(a.parent.id,a.name);a.kg=B.Yf[c];B.Yf[c]=a},rh:a=>{var c=B.Rg(a.parent.id,a.name);if(B.Yf[c]===a)B.Yf[c]=a.kg;else for(c=B.Yf[c];c;){if(c.kg===a){c.kg=a.kg;break}c=c.kg}},bg:(a,c)=>{var d=B.ki(a);if(d)throw new B.Hf(d,a);for(d=B.Yf[B.Rg(a.id,
c)];d;d=d.kg){var e=d.name;if(d.parent.id===a.id&&e===c)return d}return B.lookup(a,c)},createNode:(a,c,d,e)=>{a=new B.vh(a,c,d,e);B.qh(a);return a},Ig:a=>{B.rh(a)},Ag:a=>a===a.parent,hg:a=>!!a.vg,isFile:a=>32768===(a&61440),Rf:a=>16384===(a&61440),ug:a=>40960===(a&61440),zg:a=>8192===(a&61440),ii:a=>24576===(a&61440),isFIFO:a=>4096===(a&61440),isSocket:a=>49152===(a&49152),mh:a=>{var c=["r","w","rw"][a&3];a&512&&(c+="w");return c},lg:(a,c)=>{if(B.sh)return 0;if(!c.includes("r")||a.mode&292){if(c.includes("w")&&
!(a.mode&146)||c.includes("x")&&!(a.mode&73))return 2}else return 2;return 0},ki:a=>{var c=B.lg(a,"x");return c?c:a.If.lookup?0:2},Xg:(a,c)=>{try{return B.bg(a,c),20}catch(d){}return B.lg(a,"wx")},Bg:(a,c,d)=>{try{var e=B.bg(a,c)}catch(g){return g.Pf}if(a=B.lg(a,"wx"))return a;if(d){if(!B.Rf(e.mode))return 54;if(B.Ag(e)||B.dg(e)===B.cwd())return 10}else if(B.Rf(e.mode))return 31;return 0},li:(a,c)=>a?B.ug(a.mode)?32:B.Rf(a.mode)&&("r"!==B.mh(c)||c&512)?31:B.lg(a,B.mh(c)):44,xh:4096,ni:(a=0,c=B.xh)=>
{for(;a<=c;a++)if(!B.streams[a])return a;throw new B.Hf(33);},sg:a=>B.streams[a],hh:(a,c,d)=>{B.xg||(B.xg=function(){this.Tf={}},B.xg.prototype={},Object.defineProperties(B.xg.prototype,{object:{get:function(){return this.node},set:function(e){this.node=e}},flags:{get:function(){return this.Tf.flags},set:function(e){this.Tf.flags=e}},position:{get:function(){return this.Tf.position},set:function(e){this.Tf.position=e}}}));a=Object.assign(new B.xg,a);c=B.ni(c,d);a.fd=c;return B.streams[c]=a},Fh:a=>
{B.streams[a]=null},Eh:{open:a=>{a.Kf=B.Nh(a.node.rdev).Kf;a.Kf.open&&a.Kf.open(a)},Xf:()=>{throw new B.Hf(70);}},Wg:a=>a>>8,Di:a=>a&255,ig:(a,c)=>a<<8|c,ah:(a,c)=>{B.jh[a]={Kf:c}},Nh:a=>B.jh[a],nh:a=>{var c=[];for(a=[a];a.length;){var d=a.pop();c.push(d);a.push.apply(a,d.wg)}return c},uh:(a,c)=>{function d(k){B.Dg--;return c(k)}function e(k){if(k){if(!e.Lh)return e.Lh=!0,d(k)}else++h>=g.length&&d(null)}"function"==typeof a&&(c=a,a=!1);B.Dg++;1<B.Dg&&n("warning: "+B.Dg+" FS.syncfs operations in flight at once, probably just doing extra work");
var g=B.nh(B.root.Qf),h=0;g.forEach(k=>{if(!k.type.uh)return e(null);k.type.uh(k,a,e)})},Qf:(a,c,d)=>{var e="/"===d,g=!d;if(e&&B.root)throw new B.Hf(10);if(!e&&!g){var h=B.Nf(d,{Jg:!1});d=h.path;h=h.node;if(B.hg(h))throw new B.Hf(10);if(!B.Rf(h.mode))throw new B.Hf(54);}c={type:a,Gi:c,th:d,wg:[]};a=a.Qf(c);a.Qf=c;c.root=a;e?B.root=a:h&&(h.vg=c,h.Qf&&h.Qf.wg.push(c));return a},Ji:a=>{a=B.Nf(a,{Jg:!1});if(!B.hg(a.node))throw new B.Hf(28);a=a.node;var c=a.vg,d=B.nh(c);Object.keys(B.Yf).forEach(e=>{for(e=
B.Yf[e];e;){var g=e.kg;d.includes(e.Qf)&&B.Ig(e);e=g}});a.vg=null;a.Qf.wg.splice(a.Qf.wg.indexOf(c),1)},lookup:(a,c)=>a.If.lookup(a,c),cg:(a,c,d)=>{var e=B.Nf(a,{parent:!0}).node;a=db(a);if(!a||"."===a||".."===a)throw new B.Hf(28);var g=B.Xg(e,a);if(g)throw new B.Hf(g);if(!e.If.cg)throw new B.Hf(63);return e.If.cg(e,a,c,d)},create:(a,c)=>B.cg(a,(void 0!==c?c:438)&4095|32768,0),mkdir:(a,c)=>B.cg(a,(void 0!==c?c:511)&1023|16384,0),Ei:(a,c)=>{a=a.split("/");for(var d="",e=0;e<a.length;++e)if(a[e]){d+=
"/"+a[e];try{B.mkdir(d,c)}catch(g){if(20!=g.Pf)throw g;}}},Cg:(a,c,d)=>{"undefined"==typeof d&&(d=c,c=438);return B.cg(a,c|8192,d)},symlink:(a,c)=>{if(!hb(a))throw new B.Hf(44);var d=B.Nf(c,{parent:!0}).node;if(!d)throw new B.Hf(44);c=db(c);var e=B.Xg(d,c);if(e)throw new B.Hf(e);if(!d.If.symlink)throw new B.Hf(63);return d.If.symlink(d,c,a)},rename:(a,c)=>{var d=cb(a),e=cb(c),g=db(a),h=db(c);var k=B.Nf(a,{parent:!0});var m=k.node;k=B.Nf(c,{parent:!0});k=k.node;if(!m||!k)throw new B.Hf(44);if(m.Qf!==
k.Qf)throw new B.Hf(75);var v=B.bg(m,g);a=ib(a,e);if("."!==a.charAt(0))throw new B.Hf(28);a=ib(c,d);if("."!==a.charAt(0))throw new B.Hf(55);try{var q=B.bg(k,h)}catch(t){}if(v!==q){c=B.Rf(v.mode);if(g=B.Bg(m,g,c))throw new B.Hf(g);if(g=q?B.Bg(k,h,c):B.Xg(k,h))throw new B.Hf(g);if(!m.If.rename)throw new B.Hf(63);if(B.hg(v)||q&&B.hg(q))throw new B.Hf(10);if(k!==m&&(g=B.lg(m,"w")))throw new B.Hf(g);B.rh(v);try{m.If.rename(v,k,h)}catch(t){throw t;}finally{B.qh(v)}}},rmdir:a=>{var c=B.Nf(a,{parent:!0}).node;
a=db(a);var d=B.bg(c,a),e=B.Bg(c,a,!0);if(e)throw new B.Hf(e);if(!c.If.rmdir)throw new B.Hf(63);if(B.hg(d))throw new B.Hf(10);c.If.rmdir(c,a);B.Ig(d)},readdir:a=>{a=B.Nf(a,{Vf:!0}).node;if(!a.If.readdir)throw new B.Hf(54);return a.If.readdir(a)},unlink:a=>{var c=B.Nf(a,{parent:!0}).node;if(!c)throw new B.Hf(44);a=db(a);var d=B.bg(c,a),e=B.Bg(c,a,!1);if(e)throw new B.Hf(e);if(!c.If.unlink)throw new B.Hf(63);if(B.hg(d))throw new B.Hf(10);c.If.unlink(c,a);B.Ig(d)},readlink:a=>{a=B.Nf(a).node;if(!a)throw new B.Hf(44);
if(!a.If.readlink)throw new B.Hf(28);return hb(B.dg(a.parent),a.If.readlink(a))},stat:(a,c)=>{a=B.Nf(a,{Vf:!c}).node;if(!a)throw new B.Hf(44);if(!a.If.Wf)throw new B.Hf(63);return a.If.Wf(a)},lstat:a=>B.stat(a,!0),chmod:(a,c,d)=>{a="string"==typeof a?B.Nf(a,{Vf:!d}).node:a;if(!a.If.Sf)throw new B.Hf(63);a.If.Sf(a,{mode:c&4095|a.mode&-4096,timestamp:Date.now()})},lchmod:(a,c)=>{B.chmod(a,c,!0)},fchmod:(a,c)=>{a=B.sg(a);if(!a)throw new B.Hf(8);B.chmod(a.node,c)},chown:(a,c,d,e)=>{a="string"==typeof a?
B.Nf(a,{Vf:!e}).node:a;if(!a.If.Sf)throw new B.Hf(63);a.If.Sf(a,{timestamp:Date.now()})},lchown:(a,c,d)=>{B.chown(a,c,d,!0)},fchown:(a,c,d)=>{a=B.sg(a);if(!a)throw new B.Hf(8);B.chown(a.node,c,d)},truncate:(a,c)=>{if(0>c)throw new B.Hf(28);a="string"==typeof a?B.Nf(a,{Vf:!0}).node:a;if(!a.If.Sf)throw new B.Hf(63);if(B.Rf(a.mode))throw new B.Hf(31);if(!B.isFile(a.mode))throw new B.Hf(28);var d=B.lg(a,"w");if(d)throw new B.Hf(d);a.If.Sf(a,{size:c,timestamp:Date.now()})},Bi:(a,c)=>{a=B.sg(a);if(!a)throw new B.Hf(8);
if(0===(a.flags&2097155))throw new B.Hf(28);B.truncate(a.node,c)},Ki:(a,c,d)=>{a=B.Nf(a,{Vf:!0}).node;a.If.Sf(a,{timestamp:Math.max(c,d)})},open:(a,c,d)=>{if(""===a)throw new B.Hf(44);if("string"==typeof c){var e={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090}[c];if("undefined"==typeof e)throw Error("Unknown file open mode: "+c);c=e}d=c&64?("undefined"==typeof d?438:d)&4095|32768:0;if("object"==typeof a)var g=a;else{a=bb(a);try{g=B.Nf(a,{Vf:!(c&131072)}).node}catch(h){}}e=!1;if(c&64)if(g){if(c&128)throw new B.Hf(20);
}else g=B.cg(a,d,0),e=!0;if(!g)throw new B.Hf(44);B.zg(g.mode)&&(c&=-513);if(c&65536&&!B.Rf(g.mode))throw new B.Hf(54);if(!e&&(d=B.li(g,c)))throw new B.Hf(d);c&512&&!e&&B.truncate(g,0);c&=-131713;g=B.hh({node:g,path:B.dg(g),flags:c,seekable:!0,position:0,Kf:g.Kf,zi:[],error:!1});g.Kf.open&&g.Kf.open(g);!b.logReadFiles||c&1||(B.Zg||(B.Zg={}),a in B.Zg||(B.Zg[a]=1));return g},close:a=>{if(B.tg(a))throw new B.Hf(8);a.Qg&&(a.Qg=null);try{a.Kf.close&&a.Kf.close(a)}catch(c){throw c;}finally{B.Fh(a.fd)}a.fd=
null},tg:a=>null===a.fd,Xf:(a,c,d)=>{if(B.tg(a))throw new B.Hf(8);if(!a.seekable||!a.Kf.Xf)throw new B.Hf(70);if(0!=d&&1!=d&&2!=d)throw new B.Hf(28);a.position=a.Kf.Xf(a,c,d);a.zi=[];return a.position},read:(a,c,d,e,g)=>{if(0>e||0>g)throw new B.Hf(28);if(B.tg(a))throw new B.Hf(8);if(1===(a.flags&2097155))throw new B.Hf(8);if(B.Rf(a.node.mode))throw new B.Hf(31);if(!a.Kf.read)throw new B.Hf(28);var h="undefined"!=typeof g;if(!h)g=a.position;else if(!a.seekable)throw new B.Hf(70);c=a.Kf.read(a,c,d,
e,g);h||(a.position+=c);return c},write:(a,c,d,e,g,h)=>{if(0>e||0>g)throw new B.Hf(28);if(B.tg(a))throw new B.Hf(8);if(0===(a.flags&2097155))throw new B.Hf(8);if(B.Rf(a.node.mode))throw new B.Hf(31);if(!a.Kf.write)throw new B.Hf(28);a.seekable&&a.flags&1024&&B.Xf(a,0,2);var k="undefined"!=typeof g;if(!k)g=a.position;else if(!a.seekable)throw new B.Hf(70);c=a.Kf.write(a,c,d,e,g,h);k||(a.position+=c);return c},rg:(a,c,d)=>{if(B.tg(a))throw new B.Hf(8);if(0>c||0>=d)throw new B.Hf(28);if(0===(a.flags&
2097155))throw new B.Hf(8);if(!B.isFile(a.node.mode)&&!B.Rf(a.node.mode))throw new B.Hf(43);if(!a.Kf.rg)throw new B.Hf(138);a.Kf.rg(a,c,d)},jg:(a,c,d,e,g)=>{if(0!==(e&2)&&0===(g&2)&&2!==(a.flags&2097155))throw new B.Hf(2);if(1===(a.flags&2097155))throw new B.Hf(2);if(!a.Kf.jg)throw new B.Hf(43);return a.Kf.jg(a,c,d,e,g)},pg:(a,c,d,e,g)=>a.Kf.pg?a.Kf.pg(a,c,d,e,g):0,Fi:()=>0,Tg:(a,c,d)=>{if(!a.Kf.Tg)throw new B.Hf(59);return a.Kf.Tg(a,c,d)},readFile:(a,c={})=>{c.flags=c.flags||0;c.encoding=c.encoding||
"binary";if("utf8"!==c.encoding&&"binary"!==c.encoding)throw Error('Invalid encoding type "'+c.encoding+'"');var d,e=B.open(a,c.flags);a=B.stat(a).size;var g=new Uint8Array(a);B.read(e,g,0,a,0);"utf8"===c.encoding?d=Va(g,0):"binary"===c.encoding&&(d=g);B.close(e);return d},writeFile:(a,c,d={})=>{d.flags=d.flags||577;a=B.open(a,d.flags,d.mode);if("string"==typeof c){var e=new Uint8Array(Sa(c)+1);c=Ta(c,e,0,e.length);B.write(a,e,0,c,void 0,d.Dh)}else if(ArrayBuffer.isView(c))B.write(a,c,0,c.byteLength,
void 0,d.Dh);else throw Error("Unsupported data type");B.close(a)},cwd:()=>B.ih,chdir:a=>{a=B.Nf(a,{Vf:!0});if(null===a.node)throw new B.Hf(44);if(!B.Rf(a.node.mode))throw new B.Hf(54);var c=B.lg(a.node,"x");if(c)throw new B.Hf(c);B.ih=a.path},Hh:()=>{B.mkdir("/tmp");B.mkdir("/home");B.mkdir("/home/web_user")},Gh:()=>{B.mkdir("/dev");B.ah(B.ig(1,3),{read:()=>0,write:(e,g,h,k)=>k});B.Cg("/dev/null",B.ig(1,3));lb(B.ig(5,0),nb);lb(B.ig(6,0),ob);B.Cg("/dev/tty",B.ig(5,0));B.Cg("/dev/tty1",B.ig(6,0));
var a=new Uint8Array(1024),c=0,d=()=>{0===c&&(c=gb(a).byteLength);return a[--c]};B.Uf("/dev","random",d);B.Uf("/dev","urandom",d);B.mkdir("/dev/shm");B.mkdir("/dev/shm/tmp")},Jh:()=>{B.mkdir("/proc");var a=B.mkdir("/proc/self");B.mkdir("/proc/self/fd");B.Qf({Qf:()=>{var c=B.createNode(a,"fd",16895,73);c.If={lookup:(d,e)=>{var g=B.sg(+e);if(!g)throw new B.Hf(8);d={parent:null,Qf:{th:"fake"},If:{readlink:()=>g.path}};return d.parent=d}};return c}},{},"/proc/self/fd")},Kh:()=>{b.stdin?B.Uf("/dev","stdin",
b.stdin):B.symlink("/dev/tty","/dev/stdin");b.stdout?B.Uf("/dev","stdout",null,b.stdout):B.symlink("/dev/tty","/dev/stdout");b.stderr?B.Uf("/dev","stderr",null,b.stderr):B.symlink("/dev/tty1","/dev/stderr");B.open("/dev/stdin",0);B.open("/dev/stdout",1);B.open("/dev/stderr",1)},kh:()=>{B.Hf||(B.Hf=function(a,c){this.name="ErrnoError";this.node=c;this.ti=function(d){this.Pf=d};this.ti(a);this.message="FS error"},B.Hf.prototype=Error(),B.Hf.prototype.constructor=B.Hf,[44].forEach(a=>{B.Lg[a]=new B.Hf(a);
B.Lg[a].stack="<generic error, no stack>"}))},ui:()=>{B.kh();B.Yf=Array(4096);B.Qf(C,{},"/");B.Hh();B.Gh();B.Jh();B.Mh={MEMFS:C}},gg:(a,c,d)=>{B.gg.Sg=!0;B.kh();b.stdin=a||b.stdin;b.stdout=c||b.stdout;b.stderr=d||b.stderr;B.Kh()},Hi:()=>{B.gg.Sg=!1;for(var a=0;a<B.streams.length;a++){var c=B.streams[a];c&&B.close(c)}},Ai:(a,c)=>{a=B.Bh(a,c);return a.exists?a.object:null},Bh:(a,c)=>{try{var d=B.Nf(a,{Vf:!c});a=d.path}catch(g){}var e={Ag:!1,exists:!1,error:0,name:null,path:null,object:null,oi:!1,ri:null,
pi:null};try{d=B.Nf(a,{parent:!0}),e.oi=!0,e.ri=d.path,e.pi=d.node,e.name=db(a),d=B.Nf(a,{Vf:!c}),e.exists=!0,e.path=d.path,e.object=d.node,e.name=d.node.name,e.Ag="/"===d.path}catch(g){e.error=g.Pf}return e},Hg:(a,c)=>{a="string"==typeof a?a:B.dg(a);for(c=c.split("/").reverse();c.length;){var d=c.pop();if(d){var e=bb(a+"/"+d);try{B.mkdir(e)}catch(g){}a=e}}return e},Ih:(a,c,d,e,g)=>{a="string"==typeof a?a:B.dg(a);c=bb(a+"/"+c);return B.create(c,sb(e,g))},yg:(a,c,d,e,g,h)=>{var k=c;a&&(a="string"==
typeof a?a:B.dg(a),k=c?bb(a+"/"+c):a);a=sb(e,g);k=B.create(k,a);if(d){if("string"==typeof d){c=Array(d.length);e=0;for(g=d.length;e<g;++e)c[e]=d.charCodeAt(e);d=c}B.chmod(k,a|146);c=B.open(k,577);B.write(c,d,0,d.length,0,h);B.close(c);B.chmod(k,a)}return k},Uf:(a,c,d,e)=>{a=eb("string"==typeof a?a:B.dg(a),c);c=sb(!!d,!!e);B.Uf.Wg||(B.Uf.Wg=64);var g=B.ig(B.Uf.Wg++,0);B.ah(g,{open:h=>{h.seekable=!1},close:()=>{e&&e.buffer&&e.buffer.length&&e(10)},read:(h,k,m,v)=>{for(var q=0,t=0;t<v;t++){try{var F=
d()}catch(U){throw new B.Hf(29);}if(void 0===F&&0===q)throw new B.Hf(6);if(null===F||void 0===F)break;q++;k[m+t]=F}q&&(h.node.timestamp=Date.now());return q},write:(h,k,m,v)=>{for(var q=0;q<v;q++)try{e(k[m+q])}catch(t){throw new B.Hf(29);}v&&(h.node.timestamp=Date.now());return q}});return B.Cg(a,c,g)},Kg:a=>{if(a.Ug||a.ji||a.link||a.Jf)return!0;if("undefined"!=typeof XMLHttpRequest)throw Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
if(ja)try{a.Jf=jb(ja(a.url),!0),a.Of=a.Jf.length}catch(c){throw new B.Hf(29);}else throw Error("Cannot load without read() or XMLHttpRequest.");},fh:(a,c,d,e,g)=>{function h(){this.Vg=!1;this.Tf=[]}h.prototype.get=function(q){if(!(q>this.length-1||0>q)){var t=q%this.chunkSize;return this.ph(q/this.chunkSize|0)[t]}};h.prototype.Gg=function(q){this.ph=q};h.prototype.dh=function(){var q=new XMLHttpRequest;q.open("HEAD",d,!1);q.send(null);if(!(200<=q.status&&300>q.status||304===q.status))throw Error("Couldn't load "+
d+". Status: "+q.status);var t=Number(q.getResponseHeader("Content-length")),F,U=(F=q.getResponseHeader("Accept-Ranges"))&&"bytes"===F;q=(F=q.getResponseHeader("Content-Encoding"))&&"gzip"===F;var l=1048576;U||(l=t);var w=this;w.Gg(E=>{var W=E*l,qa=(E+1)*l-1;qa=Math.min(qa,t-1);if("undefined"==typeof w.Tf[E]){var Th=w.Tf;if(W>qa)throw Error("invalid range ("+W+", "+qa+") or no bytes requested!");if(qa>t-1)throw Error("only "+t+" bytes available! programmer error!");var X=new XMLHttpRequest;X.open("GET",
d,!1);t!==l&&X.setRequestHeader("Range","bytes="+W+"-"+qa);X.responseType="arraybuffer";X.overrideMimeType&&X.overrideMimeType("text/plain; charset=x-user-defined");X.send(null);if(!(200<=X.status&&300>X.status||304===X.status))throw Error("Couldn't load "+d+". Status: "+X.status);W=void 0!==X.response?new Uint8Array(X.response||[]):jb(X.responseText||"",!0);Th[E]=W}if("undefined"==typeof w.Tf[E])throw Error("doXHR failed!");return w.Tf[E]});if(q||!t)l=t=1,l=t=this.ph(0).length,na("LazyFiles on gzip forces download of the whole file when length is accessed");
this.zh=t;this.yh=l;this.Vg=!0};if("undefined"!=typeof XMLHttpRequest){if(!ha)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var k=new h;Object.defineProperties(k,{length:{get:function(){this.Vg||this.dh();return this.zh}},chunkSize:{get:function(){this.Vg||this.dh();return this.yh}}});k={Ug:!1,Jf:k}}else k={Ug:!1,url:d};var m=B.Ih(a,c,k,e,g);k.Jf?m.Jf=k.Jf:k.url&&(m.Jf=null,m.url=k.url);Object.defineProperties(m,{Of:{get:function(){return this.Jf.length}}});
var v={};Object.keys(m.Kf).forEach(q=>{var t=m.Kf[q];v[q]=function(){B.Kg(m);return t.apply(null,arguments)}});v.read=(q,t,F,U,l)=>{B.Kg(m);q=q.node.Jf;if(l>=q.length)t=0;else{U=Math.min(q.length-l,U);if(q.slice)for(var w=0;w<U;w++)t[F+w]=q[l+w];else for(w=0;w<U;w++)t[F+w]=q.get(l+w);t=U}return t};v.jg=()=>{B.Kg(m);p();throw new B.Hf(48);};m.Kf=v;return m}};
function tb(a,c,d){if("/"===c.charAt(0))return c;a=-100===a?B.cwd():ub(a).path;if(0==c.length){if(!d)throw new B.Hf(44);return a}return bb(a+"/"+c)}
function vb(a,c,d){try{var e=a(c)}catch(h){if(h&&h.node&&bb(c)!==bb(B.dg(h.node)))return-54;throw h;}u[d>>2]=e.dev;u[d+8>>2]=e.ino;u[d+12>>2]=e.mode;x[d+16>>2]=e.nlink;u[d+20>>2]=e.uid;u[d+24>>2]=e.gid;u[d+28>>2]=e.rdev;z=[e.size>>>0,(y=e.size,1<=+Math.abs(y)?0<y?+Math.floor(y/4294967296)>>>0:~~+Math.ceil((y-+(~~y>>>0))/4294967296)>>>0:0)];u[d+40>>2]=z[0];u[d+44>>2]=z[1];u[d+48>>2]=4096;u[d+52>>2]=e.blocks;a=e.atime.getTime();c=e.mtime.getTime();var g=e.ctime.getTime();z=[Math.floor(a/1E3)>>>0,(y=
Math.floor(a/1E3),1<=+Math.abs(y)?0<y?+Math.floor(y/4294967296)>>>0:~~+Math.ceil((y-+(~~y>>>0))/4294967296)>>>0:0)];u[d+56>>2]=z[0];u[d+60>>2]=z[1];x[d+64>>2]=a%1E3*1E3;z=[Math.floor(c/1E3)>>>0,(y=Math.floor(c/1E3),1<=+Math.abs(y)?0<y?+Math.floor(y/4294967296)>>>0:~~+Math.ceil((y-+(~~y>>>0))/4294967296)>>>0:0)];u[d+72>>2]=z[0];u[d+76>>2]=z[1];x[d+80>>2]=c%1E3*1E3;z=[Math.floor(g/1E3)>>>0,(y=Math.floor(g/1E3),1<=+Math.abs(y)?0<y?+Math.floor(y/4294967296)>>>0:~~+Math.ceil((y-+(~~y>>>0))/4294967296)>>>
0:0)];u[d+88>>2]=z[0];u[d+92>>2]=z[1];x[d+96>>2]=g%1E3*1E3;z=[e.ino>>>0,(y=e.ino,1<=+Math.abs(y)?0<y?+Math.floor(y/4294967296)>>>0:~~+Math.ceil((y-+(~~y>>>0))/4294967296)>>>0:0)];u[d+104>>2]=z[0];u[d+108>>2]=z[1];return 0}var wb=void 0;function xb(){wb+=4;return u[wb-4>>2]}function ub(a){a=B.sg(a);if(!a)throw new B.Hf(8);return a}function yb(){n("missing function: setThrew");p(-1)}function zb(a){return 0===a%4&&(0!==a%100||0===a%400)}
var Ab=[0,31,60,91,121,152,182,213,244,274,305,335],Bb=[0,31,59,90,120,151,181,212,243,273,304,334];function Cb(a){return(zb(a.getFullYear())?Ab:Bb)[a.getMonth()]+a.getDate()-1}function Db(a){var c=Sa(a)+1,d=Eb(c);d&&Ta(a,sa,d,c);return d}var Fb=[],Gb;Gb=ia?()=>{var a=process.hrtime();return 1E3*a[0]+a[1]/1E6}:()=>performance.now();var Hb={};
function Ib(){if(!Jb){var a={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:("object"==typeof navigator&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:da||"./this.program"},c;for(c in Hb)void 0===Hb[c]?delete a[c]:a[c]=Hb[c];var d=[];for(c in a)d.push(c+"="+a[c]);Jb=d}return Jb}var Jb,Kb=[31,29,31,30,31,30,31,31,30,31,30,31],Lb=[31,28,31,30,31,30,31,31,30,31,30,31];
function Mb(a,c,d,e){function g(l,w,E){for(l="number"==typeof l?l.toString():l||"";l.length<w;)l=E[0]+l;return l}function h(l,w){return g(l,w,"0")}function k(l,w){function E(qa){return 0>qa?-1:0<qa?1:0}var W;0===(W=E(l.getFullYear()-w.getFullYear()))&&0===(W=E(l.getMonth()-w.getMonth()))&&(W=E(l.getDate()-w.getDate()));return W}function m(l){switch(l.getDay()){case 0:return new Date(l.getFullYear()-1,11,29);case 1:return l;case 2:return new Date(l.getFullYear(),0,3);case 3:return new Date(l.getFullYear(),
0,2);case 4:return new Date(l.getFullYear(),0,1);case 5:return new Date(l.getFullYear()-1,11,31);case 6:return new Date(l.getFullYear()-1,11,30)}}function v(l){var w=l.ng;for(l=new Date((new Date(l.og+1900,0,1)).getTime());0<w;){var E=l.getMonth(),W=(zb(l.getFullYear())?Kb:Lb)[E];if(w>W-l.getDate())w-=W-l.getDate()+1,l.setDate(1),11>E?l.setMonth(E+1):(l.setMonth(0),l.setFullYear(l.getFullYear()+1));else{l.setDate(l.getDate()+w);break}}E=new Date(l.getFullYear()+1,0,4);w=m(new Date(l.getFullYear(),
0,4));E=m(E);return 0>=k(w,l)?0>=k(E,l)?l.getFullYear()+1:l.getFullYear():l.getFullYear()-1}var q=u[e+40>>2];e={xi:u[e>>2],wi:u[e+4>>2],Eg:u[e+8>>2],bh:u[e+12>>2],Fg:u[e+16>>2],og:u[e+20>>2],$f:u[e+24>>2],ng:u[e+28>>2],Ii:u[e+32>>2],vi:u[e+36>>2],yi:q?A(q):""};d=A(d);q={"%c":"%a %b %d %H:%M:%S %Y","%D":"%m/%d/%y","%F":"%Y-%m-%d","%h":"%b","%r":"%I:%M:%S %p","%R":"%H:%M","%T":"%H:%M:%S","%x":"%m/%d/%y","%X":"%H:%M:%S","%Ec":"%c","%EC":"%C","%Ex":"%m/%d/%y","%EX":"%H:%M:%S","%Ey":"%y","%EY":"%Y","%Od":"%d",
"%Oe":"%e","%OH":"%H","%OI":"%I","%Om":"%m","%OM":"%M","%OS":"%S","%Ou":"%u","%OU":"%U","%OV":"%V","%Ow":"%w","%OW":"%W","%Oy":"%y"};for(var t in q)d=d.replace(new RegExp(t,"g"),q[t]);var F="Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" "),U="January February March April May June July August September October November December".split(" ");q={"%a":function(l){return F[l.$f].substring(0,3)},"%A":function(l){return F[l.$f]},"%b":function(l){return U[l.Fg].substring(0,3)},"%B":function(l){return U[l.Fg]},
"%C":function(l){return h((l.og+1900)/100|0,2)},"%d":function(l){return h(l.bh,2)},"%e":function(l){return g(l.bh,2," ")},"%g":function(l){return v(l).toString().substring(2)},"%G":function(l){return v(l)},"%H":function(l){return h(l.Eg,2)},"%I":function(l){l=l.Eg;0==l?l=12:12<l&&(l-=12);return h(l,2)},"%j":function(l){for(var w=0,E=0;E<=l.Fg-1;w+=(zb(l.og+1900)?Kb:Lb)[E++]);return h(l.bh+w,3)},"%m":function(l){return h(l.Fg+1,2)},"%M":function(l){return h(l.wi,2)},"%n":function(){return"\n"},"%p":function(l){return 0<=
l.Eg&&12>l.Eg?"AM":"PM"},"%S":function(l){return h(l.xi,2)},"%t":function(){return"\t"},"%u":function(l){return l.$f||7},"%U":function(l){return h(Math.floor((l.ng+7-l.$f)/7),2)},"%V":function(l){var w=Math.floor((l.ng+7-(l.$f+6)%7)/7);2>=(l.$f+371-l.ng-2)%7&&w++;if(w)53==w&&(E=(l.$f+371-l.ng)%7,4==E||3==E&&zb(l.og)||(w=1));else{w=52;var E=(l.$f+7-l.ng-1)%7;(4==E||5==E&&zb(l.og%400-1))&&w++}return h(w,2)},"%w":function(l){return l.$f},"%W":function(l){return h(Math.floor((l.ng+7-(l.$f+6)%7)/7),2)},
"%y":function(l){return(l.og+1900).toString().substring(2)},"%Y":function(l){return l.og+1900},"%z":function(l){l=l.vi;var w=0<=l;l=Math.abs(l)/60;return(w?"+":"-")+String("0000"+(l/60*100+l%60)).slice(-4)},"%Z":function(l){return l.yi},"%%":function(){return"%"}};d=d.replace(/%%/g,"\x00\x00");for(t in q)d.includes(t)&&(d=d.replace(new RegExp(t,"g"),q[t](e)));d=d.replace(/\0\0/g,"%");t=jb(d,!1);if(t.length>c)return 0;r.set(t,a);return t.length-1}var Nb=[];
function Ob(a){var c=Nb[a];c||(a>=Nb.length&&(Nb.length=a+1),Nb[a]=c=xa.get(a));return c}function Pb(a,c,d,e){a||(a=this);this.parent=a;this.Qf=a.Qf;this.vg=null;this.id=B.mi++;this.name=c;this.mode=d;this.If={};this.Kf={};this.rdev=e}
Object.defineProperties(Pb.prototype,{read:{get:function(){return 365===(this.mode&365)},set:function(a){a?this.mode|=365:this.mode&=-366}},write:{get:function(){return 146===(this.mode&146)},set:function(a){a?this.mode|=146:this.mode&=-147}},ji:{get:function(){return B.Rf(this.mode)}},Ug:{get:function(){return B.zg(this.mode)}}});B.vh=Pb;
B.gh=function(a,c,d,e,g,h,k,m,v,q){function t(l){function w(E){q&&q();m||B.yg(a,c,E,e,g,v);h&&h();Ha(U)}rb(l,F,w,()=>{k&&k();Ha(U)})||w(l)}var F=c?hb(bb(a+"/"+c)):a,U="cp "+F;Ga(U);"string"==typeof d?pb(d,l=>t(l),k):t(d)};B.ui();b.FS_createPath=B.Hg;b.FS_createDataFile=B.yg;b.FS_createPreloadedFile=B.gh;b.FS_unlink=B.unlink;b.FS_createLazyFile=B.fh;b.FS_createDevice=B.Uf;
var bc={U:function(){n("missing function: _ZN9tesseract11TessBaseAPI10GetOsdTextEi");p(-1)},X:function(){n("missing function: _ZN9tesseract11TessBaseAPI23ClearAdaptiveClassifierEv");p(-1)},P:function(){n("missing function: _ZN9tesseract11TessBaseAPI8DetectOSEPNS_9OSResultsE");p(-1)},F:function(){n("missing function: _ZNK9tesseract9OSResults12print_scoresEv");p(-1)},a:function(a,c,d,e){p(`Assertion failed: ${A(a)}, at: `+[c?A(c):"unknown filename",d,e?A(e):"unknown function"])},l:function(a,c,d){(new Ya(a)).gg(c,
d);Za=a;$a++;throw Za;},r:function(a,c,d){wb=d;try{var e=ub(a);switch(c){case 0:var g=xb();return 0>g?-28:B.hh(e,g).fd;case 1:case 2:return 0;case 3:return e.flags;case 4:return g=xb(),e.flags|=g,0;case 5:return g=xb(),ta[g+0>>1]=2,0;case 6:case 7:return 0;case 16:case 8:return-28;case 9:return u[Qb()>>2]=28,-1;default:return-28}}catch(h){if("undefined"==typeof B||"ErrnoError"!==h.name)throw h;return-h.Pf}},N:function(a,c){try{var d=ub(a);return vb(B.stat,d.path,c)}catch(e){if("undefined"==typeof B||
"ErrnoError"!==e.name)throw e;return-e.Pf}},K:function(a,c){try{if(0===c)return-28;var d=B.cwd(),e=Sa(d)+1;if(c<e)return-68;Ta(d,sa,a,c);return e}catch(g){if("undefined"==typeof B||"ErrnoError"!==g.name)throw g;return-g.Pf}},S:function(a,c,d){wb=d;try{var e=ub(a);switch(c){case 21509:case 21505:return e.tty?0:-59;case 21510:case 21511:case 21512:case 21506:case 21507:case 21508:return e.tty?0:-59;case 21519:if(!e.tty)return-59;var g=xb();return u[g>>2]=0;case 21520:return e.tty?-28:-59;case 21531:return g=
xb(),B.Tg(e,c,g);case 21523:return e.tty?0:-59;case 21524:return e.tty?0:-59;default:return-28}}catch(h){if("undefined"==typeof B||"ErrnoError"!==h.name)throw h;return-h.Pf}},L:function(a,c,d,e){try{c=A(c);var g=e&256;c=tb(a,c,e&4096);return vb(g?B.lstat:B.stat,c,d)}catch(h){if("undefined"==typeof B||"ErrnoError"!==h.name)throw h;return-h.Pf}},p:function(a,c,d,e){wb=e;try{c=A(c);c=tb(a,c);var g=e?xb():0;return B.open(c,d,g).fd}catch(h){if("undefined"==typeof B||"ErrnoError"!==h.name)throw h;return-h.Pf}},
A:function(a){try{return a=A(a),B.rmdir(a),0}catch(c){if("undefined"==typeof B||"ErrnoError"!==c.name)throw c;return-c.Pf}},M:function(a,c){try{return a=A(a),vb(B.stat,a,c)}catch(d){if("undefined"==typeof B||"ErrnoError"!==d.name)throw d;return-d.Pf}},B:function(a,c,d){try{return c=A(c),c=tb(a,c),0===d?B.unlink(c):512===d?B.rmdir(c):p("Invalid flags passed to unlinkat"),0}catch(e){if("undefined"==typeof B||"ErrnoError"!==e.name)throw e;return-e.Pf}},T:function(a){do{var c=x[a>>2];a+=4;var d=x[a>>
2];a+=4;var e=x[a>>2];a+=4;c=A(c);B.Hg("/",cb(c),!0,!0);B.yg(c,null,r.subarray(e,e+d),!0,!0,!0)}while(x[a>>2])},Q:function(){return!0},x:function(){throw Infinity;},E:function(a,c){a=new Date(1E3*(x[a>>2]+4294967296*u[a+4>>2]));u[c>>2]=a.getUTCSeconds();u[c+4>>2]=a.getUTCMinutes();u[c+8>>2]=a.getUTCHours();u[c+12>>2]=a.getUTCDate();u[c+16>>2]=a.getUTCMonth();u[c+20>>2]=a.getUTCFullYear()-1900;u[c+24>>2]=a.getUTCDay();u[c+28>>2]=(a.getTime()-Date.UTC(a.getUTCFullYear(),0,1,0,0,0,0))/864E5|0},G:function(a,
c){a=new Date(1E3*(x[a>>2]+4294967296*u[a+4>>2]));u[c>>2]=a.getSeconds();u[c+4>>2]=a.getMinutes();u[c+8>>2]=a.getHours();u[c+12>>2]=a.getDate();u[c+16>>2]=a.getMonth();u[c+20>>2]=a.getFullYear()-1900;u[c+24>>2]=a.getDay();u[c+28>>2]=Cb(a)|0;u[c+36>>2]=-(60*a.getTimezoneOffset());var d=(new Date(a.getFullYear(),6,1)).getTimezoneOffset(),e=(new Date(a.getFullYear(),0,1)).getTimezoneOffset();u[c+32>>2]=(d!=e&&a.getTimezoneOffset()==Math.min(e,d))|0},H:function(a){var c=new Date(u[a+20>>2]+1900,u[a+16>>
2],u[a+12>>2],u[a+8>>2],u[a+4>>2],u[a>>2],0),d=u[a+32>>2],e=c.getTimezoneOffset(),g=(new Date(c.getFullYear(),6,1)).getTimezoneOffset(),h=(new Date(c.getFullYear(),0,1)).getTimezoneOffset(),k=Math.min(h,g);0>d?u[a+32>>2]=Number(g!=h&&k==e):0<d!=(k==e)&&(g=Math.max(h,g),c.setTime(c.getTime()+6E4*((0<d?k:g)-e)));u[a+24>>2]=c.getDay();u[a+28>>2]=Cb(c)|0;u[a>>2]=c.getSeconds();u[a+4>>2]=c.getMinutes();u[a+8>>2]=c.getHours();u[a+12>>2]=c.getDate();u[a+16>>2]=c.getMonth();u[a+20>>2]=c.getYear();return c.getTime()/
1E3|0},C:function(a,c,d,e,g,h,k){try{var m=ub(e),v=B.jg(m,a,g,c,d),q=v.Gf;u[h>>2]=v.Ah;x[k>>2]=q;return 0}catch(t){if("undefined"==typeof B||"ErrnoError"!==t.name)throw t;return-t.Pf}},D:function(a,c,d,e,g,h){try{var k=ub(g);if(d&2){if(!B.isFile(k.node.mode))throw new B.Hf(43);if(!(e&2)){var m=sa.slice(a,a+c);B.pg(k,m,h,c,e)}}}catch(v){if("undefined"==typeof B||"ErrnoError"!==v.name)throw v;return-v.Pf}},z:function(a,c,d){function e(v){return(v=v.toTimeString().match(/\(([A-Za-z ]+)\)$/))?v[1]:"GMT"}
var g=(new Date).getFullYear(),h=new Date(g,0,1),k=new Date(g,6,1);g=h.getTimezoneOffset();var m=k.getTimezoneOffset();x[a>>2]=60*Math.max(g,m);u[c>>2]=Number(g!=m);a=e(h);c=e(k);a=Db(a);c=Db(c);m<g?(x[d>>2]=a,x[d+4>>2]=c):(x[d>>2]=c,x[d+4>>2]=a)},k:function(){p("")},u:function(a,c,d){Fb.length=0;var e;for(d>>=2;e=sa[c++];)d+=105!=e&d,Fb.push(105==e?u[d]:va[d++>>1]),++d;return Pa[a].apply(null,Fb)},m:function(){return Date.now()},O:Gb,R:function(a,c,d){sa.copyWithin(a,c,c+d)},y:function(a){var c=
sa.length;a>>>=0;if(2147483648<a)return!1;for(var d=1;4>=d;d*=2){var e=c*(1+.2/d);e=Math.min(e,a+100663296);var g=Math,h=g.min;e=Math.max(a,e);e+=(65536-e%65536)%65536;a:{var k=pa.buffer;try{pa.grow(h.call(g,2147483648,e)-k.byteLength+65535>>>16);wa();var m=1;break a}catch(v){}m=void 0}if(m)return!0}return!1},I:function(a,c){var d=0;Ib().forEach(function(e,g){var h=c+d;g=x[a+4*g>>2]=h;for(h=0;h<e.length;++h)r[g++>>0]=e.charCodeAt(h);r[g>>0]=0;d+=e.length+1});return 0},J:function(a,c){var d=Ib();x[a>>
2]=d.length;var e=0;d.forEach(function(g){e+=g.length+1});x[c>>2]=e;return 0},V:function(a){if(!noExitRuntime){if(b.onExit)b.onExit(a);ra=!0}ea(a,new Qa(a))},o:function(a){try{var c=ub(a);B.close(c);return 0}catch(d){if("undefined"==typeof B||"ErrnoError"!==d.name)throw d;return d.Pf}},q:function(a,c,d,e){try{a:{var g=ub(a);a=c;for(var h,k=c=0;k<d;k++){var m=x[a>>2],v=x[a+4>>2];a+=8;var q=B.read(g,r,m,v,h);if(0>q){var t=-1;break a}c+=q;if(q<v)break;"undefined"!==typeof h&&(h+=q)}t=c}x[e>>2]=t;return 0}catch(F){if("undefined"==
typeof B||"ErrnoError"!==F.name)throw F;return F.Pf}},v:function(a,c,d,e,g){try{c=d+2097152>>>0<4194305-!!c?(c>>>0)+4294967296*d:NaN;if(isNaN(c))return 61;var h=ub(a);B.Xf(h,c,e);z=[h.position>>>0,(y=h.position,1<=+Math.abs(y)?0<y?+Math.floor(y/4294967296)>>>0:~~+Math.ceil((y-+(~~y>>>0))/4294967296)>>>0:0)];u[g>>2]=z[0];u[g+4>>2]=z[1];h.Qg&&0===c&&0===e&&(h.Qg=null);return 0}catch(k){if("undefined"==typeof B||"ErrnoError"!==k.name)throw k;return k.Pf}},n:function(a,c,d,e){try{a:{var g=ub(a);a=c;for(var h,
k=c=0;k<d;k++){var m=x[a>>2],v=x[a+4>>2];a+=8;var q=B.write(g,r,m,v,h);if(0>q){var t=-1;break a}c+=q;"undefined"!==typeof h&&(h+=q)}t=c}x[e>>2]=t;return 0}catch(F){if("undefined"==typeof B||"ErrnoError"!==F.name)throw F;return F.Pf}},c:Rb,f:Sb,b:Tb,h:Ub,i:Vb,e:Wb,d:Xb,g:Yb,j:Zb,s:$b,t:ac,W:Mb,w:function(a,c,d,e){return Mb(a,c,d,e)}};
(function(){function a(d){d=d.exports;b.asm=d;pa=b.asm.Y;wa();xa=b.asm.uf;za.unshift(b.asm.Z);Ha("wasm-instantiate");return d}var c={a:bc};Ga("wasm-instantiate");if(b.instantiateWasm)try{return b.instantiateWasm(c,a)}catch(d){n("Module.instantiateWasm callback failed with error: "+d),ba(d)}Oa(c,function(d){a(d.instance)}).catch(ba);return{}})();
var cc=b._emscripten_bind_ParagraphJustification___destroy___0=function(){return(cc=b._emscripten_bind_ParagraphJustification___destroy___0=b.asm._).apply(null,arguments)},dc=b._emscripten_bind_BoolPtr___destroy___0=function(){return(dc=b._emscripten_bind_BoolPtr___destroy___0=b.asm.$).apply(null,arguments)},ec=b._emscripten_bind_TessResultRenderer_BeginDocument_1=function(){return(ec=b._emscripten_bind_TessResultRenderer_BeginDocument_1=b.asm.aa).apply(null,arguments)},fc=b._emscripten_bind_TessResultRenderer_AddImage_1=
function(){return(fc=b._emscripten_bind_TessResultRenderer_AddImage_1=b.asm.ba).apply(null,arguments)},gc=b._emscripten_bind_TessResultRenderer_EndDocument_0=function(){return(gc=b._emscripten_bind_TessResultRenderer_EndDocument_0=b.asm.ca).apply(null,arguments)},hc=b._emscripten_bind_TessResultRenderer_happy_0=function(){return(hc=b._emscripten_bind_TessResultRenderer_happy_0=b.asm.da).apply(null,arguments)},ic=b._emscripten_bind_TessResultRenderer_file_extension_0=function(){return(ic=b._emscripten_bind_TessResultRenderer_file_extension_0=
b.asm.ea).apply(null,arguments)},jc=b._emscripten_bind_TessResultRenderer_title_0=function(){return(jc=b._emscripten_bind_TessResultRenderer_title_0=b.asm.fa).apply(null,arguments)},kc=b._emscripten_bind_TessResultRenderer_imagenum_0=function(){return(kc=b._emscripten_bind_TessResultRenderer_imagenum_0=b.asm.ga).apply(null,arguments)},lc=b._emscripten_bind_TessResultRenderer___destroy___0=function(){return(lc=b._emscripten_bind_TessResultRenderer___destroy___0=b.asm.ha).apply(null,arguments)},mc=
b._emscripten_bind_LongStarPtr___destroy___0=function(){return(mc=b._emscripten_bind_LongStarPtr___destroy___0=b.asm.ia).apply(null,arguments)},nc=b._emscripten_bind_VoidPtr___destroy___0=function(){return(nc=b._emscripten_bind_VoidPtr___destroy___0=b.asm.ja).apply(null,arguments)},oc=b._emscripten_bind_ResultIterator_ResultIterator_1=function(){return(oc=b._emscripten_bind_ResultIterator_ResultIterator_1=b.asm.ka).apply(null,arguments)},pc=b._emscripten_bind_ResultIterator_Begin_0=function(){return(pc=
b._emscripten_bind_ResultIterator_Begin_0=b.asm.la).apply(null,arguments)},qc=b._emscripten_bind_ResultIterator_RestartParagraph_0=function(){return(qc=b._emscripten_bind_ResultIterator_RestartParagraph_0=b.asm.ma).apply(null,arguments)},rc=b._emscripten_bind_ResultIterator_IsWithinFirstTextlineOfParagraph_0=function(){return(rc=b._emscripten_bind_ResultIterator_IsWithinFirstTextlineOfParagraph_0=b.asm.na).apply(null,arguments)},sc=b._emscripten_bind_ResultIterator_RestartRow_0=function(){return(sc=
b._emscripten_bind_ResultIterator_RestartRow_0=b.asm.oa).apply(null,arguments)},tc=b._emscripten_bind_ResultIterator_Next_1=function(){return(tc=b._emscripten_bind_ResultIterator_Next_1=b.asm.pa).apply(null,arguments)},uc=b._emscripten_bind_ResultIterator_IsAtBeginningOf_1=function(){return(uc=b._emscripten_bind_ResultIterator_IsAtBeginningOf_1=b.asm.qa).apply(null,arguments)},vc=b._emscripten_bind_ResultIterator_IsAtFinalElement_2=function(){return(vc=b._emscripten_bind_ResultIterator_IsAtFinalElement_2=
b.asm.ra).apply(null,arguments)},wc=b._emscripten_bind_ResultIterator_Cmp_1=function(){return(wc=b._emscripten_bind_ResultIterator_Cmp_1=b.asm.sa).apply(null,arguments)},xc=b._emscripten_bind_ResultIterator_SetBoundingBoxComponents_2=function(){return(xc=b._emscripten_bind_ResultIterator_SetBoundingBoxComponents_2=b.asm.ta).apply(null,arguments)},yc=b._emscripten_bind_ResultIterator_BoundingBox_5=function(){return(yc=b._emscripten_bind_ResultIterator_BoundingBox_5=b.asm.ua).apply(null,arguments)},
zc=b._emscripten_bind_ResultIterator_BoundingBox_6=function(){return(zc=b._emscripten_bind_ResultIterator_BoundingBox_6=b.asm.va).apply(null,arguments)},Ac=b._emscripten_bind_ResultIterator_BoundingBoxInternal_5=function(){return(Ac=b._emscripten_bind_ResultIterator_BoundingBoxInternal_5=b.asm.wa).apply(null,arguments)},Bc=b._emscripten_bind_ResultIterator_Empty_1=function(){return(Bc=b._emscripten_bind_ResultIterator_Empty_1=b.asm.xa).apply(null,arguments)},Cc=b._emscripten_bind_ResultIterator_BlockType_0=
function(){return(Cc=b._emscripten_bind_ResultIterator_BlockType_0=b.asm.ya).apply(null,arguments)},Dc=b._emscripten_bind_ResultIterator_BlockPolygon_0=function(){return(Dc=b._emscripten_bind_ResultIterator_BlockPolygon_0=b.asm.za).apply(null,arguments)},Ec=b._emscripten_bind_ResultIterator_GetBinaryImage_1=function(){return(Ec=b._emscripten_bind_ResultIterator_GetBinaryImage_1=b.asm.Aa).apply(null,arguments)},Fc=b._emscripten_bind_ResultIterator_GetImage_5=function(){return(Fc=b._emscripten_bind_ResultIterator_GetImage_5=
b.asm.Ba).apply(null,arguments)},Gc=b._emscripten_bind_ResultIterator_Baseline_5=function(){return(Gc=b._emscripten_bind_ResultIterator_Baseline_5=b.asm.Ca).apply(null,arguments)},Hc=b._emscripten_bind_ResultIterator_RowAttributes_3=function(){return(Hc=b._emscripten_bind_ResultIterator_RowAttributes_3=b.asm.Da).apply(null,arguments)},Ic=b._emscripten_bind_ResultIterator_Orientation_4=function(){return(Ic=b._emscripten_bind_ResultIterator_Orientation_4=b.asm.Ea).apply(null,arguments)},Jc=b._emscripten_bind_ResultIterator_ParagraphInfo_4=
function(){return(Jc=b._emscripten_bind_ResultIterator_ParagraphInfo_4=b.asm.Fa).apply(null,arguments)},Kc=b._emscripten_bind_ResultIterator_ParagraphIsLtr_0=function(){return(Kc=b._emscripten_bind_ResultIterator_ParagraphIsLtr_0=b.asm.Ga).apply(null,arguments)},Lc=b._emscripten_bind_ResultIterator_GetUTF8Text_1=function(){return(Lc=b._emscripten_bind_ResultIterator_GetUTF8Text_1=b.asm.Ha).apply(null,arguments)},Mc=b._emscripten_bind_ResultIterator_SetLineSeparator_1=function(){return(Mc=b._emscripten_bind_ResultIterator_SetLineSeparator_1=
b.asm.Ia).apply(null,arguments)},Nc=b._emscripten_bind_ResultIterator_SetParagraphSeparator_1=function(){return(Nc=b._emscripten_bind_ResultIterator_SetParagraphSeparator_1=b.asm.Ja).apply(null,arguments)},Oc=b._emscripten_bind_ResultIterator_Confidence_1=function(){return(Oc=b._emscripten_bind_ResultIterator_Confidence_1=b.asm.Ka).apply(null,arguments)},Pc=b._emscripten_bind_ResultIterator_WordFontAttributes_8=function(){return(Pc=b._emscripten_bind_ResultIterator_WordFontAttributes_8=b.asm.La).apply(null,
arguments)},Qc=b._emscripten_bind_ResultIterator_WordRecognitionLanguage_0=function(){return(Qc=b._emscripten_bind_ResultIterator_WordRecognitionLanguage_0=b.asm.Ma).apply(null,arguments)},Rc=b._emscripten_bind_ResultIterator_WordDirection_0=function(){return(Rc=b._emscripten_bind_ResultIterator_WordDirection_0=b.asm.Na).apply(null,arguments)},Sc=b._emscripten_bind_ResultIterator_WordIsFromDictionary_0=function(){return(Sc=b._emscripten_bind_ResultIterator_WordIsFromDictionary_0=b.asm.Oa).apply(null,
arguments)},Tc=b._emscripten_bind_ResultIterator_WordIsNumeric_0=function(){return(Tc=b._emscripten_bind_ResultIterator_WordIsNumeric_0=b.asm.Pa).apply(null,arguments)},Uc=b._emscripten_bind_ResultIterator_HasBlamerInfo_0=function(){return(Uc=b._emscripten_bind_ResultIterator_HasBlamerInfo_0=b.asm.Qa).apply(null,arguments)},Vc=b._emscripten_bind_ResultIterator_HasTruthString_0=function(){return(Vc=b._emscripten_bind_ResultIterator_HasTruthString_0=b.asm.Ra).apply(null,arguments)},Wc=b._emscripten_bind_ResultIterator_EquivalentToTruth_1=
function(){return(Wc=b._emscripten_bind_ResultIterator_EquivalentToTruth_1=b.asm.Sa).apply(null,arguments)},Xc=b._emscripten_bind_ResultIterator_WordTruthUTF8Text_0=function(){return(Xc=b._emscripten_bind_ResultIterator_WordTruthUTF8Text_0=b.asm.Ta).apply(null,arguments)},Yc=b._emscripten_bind_ResultIterator_WordNormedUTF8Text_0=function(){return(Yc=b._emscripten_bind_ResultIterator_WordNormedUTF8Text_0=b.asm.Ua).apply(null,arguments)},Zc=b._emscripten_bind_ResultIterator_WordLattice_1=function(){return(Zc=
b._emscripten_bind_ResultIterator_WordLattice_1=b.asm.Va).apply(null,arguments)},$c=b._emscripten_bind_ResultIterator_SymbolIsSuperscript_0=function(){return($c=b._emscripten_bind_ResultIterator_SymbolIsSuperscript_0=b.asm.Wa).apply(null,arguments)},ad=b._emscripten_bind_ResultIterator_SymbolIsSubscript_0=function(){return(ad=b._emscripten_bind_ResultIterator_SymbolIsSubscript_0=b.asm.Xa).apply(null,arguments)},bd=b._emscripten_bind_ResultIterator_SymbolIsDropcap_0=function(){return(bd=b._emscripten_bind_ResultIterator_SymbolIsDropcap_0=
b.asm.Ya).apply(null,arguments)},cd=b._emscripten_bind_ResultIterator___destroy___0=function(){return(cd=b._emscripten_bind_ResultIterator___destroy___0=b.asm.Za).apply(null,arguments)},dd=b._emscripten_bind_TextlineOrder___destroy___0=function(){return(dd=b._emscripten_bind_TextlineOrder___destroy___0=b.asm._a).apply(null,arguments)},ed=b._emscripten_bind_ETEXT_DESC___destroy___0=function(){return(ed=b._emscripten_bind_ETEXT_DESC___destroy___0=b.asm.$a).apply(null,arguments)},fd=b._emscripten_bind_PageIterator_Begin_0=
function(){return(fd=b._emscripten_bind_PageIterator_Begin_0=b.asm.ab).apply(null,arguments)},gd=b._emscripten_bind_PageIterator_RestartParagraph_0=function(){return(gd=b._emscripten_bind_PageIterator_RestartParagraph_0=b.asm.bb).apply(null,arguments)},hd=b._emscripten_bind_PageIterator_IsWithinFirstTextlineOfParagraph_0=function(){return(hd=b._emscripten_bind_PageIterator_IsWithinFirstTextlineOfParagraph_0=b.asm.cb).apply(null,arguments)},jd=b._emscripten_bind_PageIterator_RestartRow_0=function(){return(jd=
b._emscripten_bind_PageIterator_RestartRow_0=b.asm.db).apply(null,arguments)},kd=b._emscripten_bind_PageIterator_Next_1=function(){return(kd=b._emscripten_bind_PageIterator_Next_1=b.asm.eb).apply(null,arguments)},ld=b._emscripten_bind_PageIterator_IsAtBeginningOf_1=function(){return(ld=b._emscripten_bind_PageIterator_IsAtBeginningOf_1=b.asm.fb).apply(null,arguments)},md=b._emscripten_bind_PageIterator_IsAtFinalElement_2=function(){return(md=b._emscripten_bind_PageIterator_IsAtFinalElement_2=b.asm.gb).apply(null,
arguments)},nd=b._emscripten_bind_PageIterator_Cmp_1=function(){return(nd=b._emscripten_bind_PageIterator_Cmp_1=b.asm.hb).apply(null,arguments)},od=b._emscripten_bind_PageIterator_SetBoundingBoxComponents_2=function(){return(od=b._emscripten_bind_PageIterator_SetBoundingBoxComponents_2=b.asm.ib).apply(null,arguments)},pd=b._emscripten_bind_PageIterator_BoundingBox_5=function(){return(pd=b._emscripten_bind_PageIterator_BoundingBox_5=b.asm.jb).apply(null,arguments)},qd=b._emscripten_bind_PageIterator_BoundingBox_6=
function(){return(qd=b._emscripten_bind_PageIterator_BoundingBox_6=b.asm.kb).apply(null,arguments)},rd=b._emscripten_bind_PageIterator_BoundingBoxInternal_5=function(){return(rd=b._emscripten_bind_PageIterator_BoundingBoxInternal_5=b.asm.lb).apply(null,arguments)},sd=b._emscripten_bind_PageIterator_Empty_1=function(){return(sd=b._emscripten_bind_PageIterator_Empty_1=b.asm.mb).apply(null,arguments)},td=b._emscripten_bind_PageIterator_BlockType_0=function(){return(td=b._emscripten_bind_PageIterator_BlockType_0=
b.asm.nb).apply(null,arguments)},ud=b._emscripten_bind_PageIterator_BlockPolygon_0=function(){return(ud=b._emscripten_bind_PageIterator_BlockPolygon_0=b.asm.ob).apply(null,arguments)},vd=b._emscripten_bind_PageIterator_GetBinaryImage_1=function(){return(vd=b._emscripten_bind_PageIterator_GetBinaryImage_1=b.asm.pb).apply(null,arguments)},wd=b._emscripten_bind_PageIterator_GetImage_5=function(){return(wd=b._emscripten_bind_PageIterator_GetImage_5=b.asm.qb).apply(null,arguments)},xd=b._emscripten_bind_PageIterator_Baseline_5=
function(){return(xd=b._emscripten_bind_PageIterator_Baseline_5=b.asm.rb).apply(null,arguments)},yd=b._emscripten_bind_PageIterator_Orientation_4=function(){return(yd=b._emscripten_bind_PageIterator_Orientation_4=b.asm.sb).apply(null,arguments)},zd=b._emscripten_bind_PageIterator_ParagraphInfo_4=function(){return(zd=b._emscripten_bind_PageIterator_ParagraphInfo_4=b.asm.tb).apply(null,arguments)},Ad=b._emscripten_bind_PageIterator___destroy___0=function(){return(Ad=b._emscripten_bind_PageIterator___destroy___0=
b.asm.ub).apply(null,arguments)},Bd=b._emscripten_bind_WritingDirection___destroy___0=function(){return(Bd=b._emscripten_bind_WritingDirection___destroy___0=b.asm.vb).apply(null,arguments)},Cd=b._emscripten_bind_WordChoiceIterator_WordChoiceIterator_1=function(){return(Cd=b._emscripten_bind_WordChoiceIterator_WordChoiceIterator_1=b.asm.wb).apply(null,arguments)},Dd=b._emscripten_bind_WordChoiceIterator_Next_0=function(){return(Dd=b._emscripten_bind_WordChoiceIterator_Next_0=b.asm.xb).apply(null,arguments)},
Ed=b._emscripten_bind_WordChoiceIterator_GetUTF8Text_0=function(){return(Ed=b._emscripten_bind_WordChoiceIterator_GetUTF8Text_0=b.asm.yb).apply(null,arguments)},Fd=b._emscripten_bind_WordChoiceIterator_Confidence_0=function(){return(Fd=b._emscripten_bind_WordChoiceIterator_Confidence_0=b.asm.zb).apply(null,arguments)},Gd=b._emscripten_bind_WordChoiceIterator___destroy___0=function(){return(Gd=b._emscripten_bind_WordChoiceIterator___destroy___0=b.asm.Ab).apply(null,arguments)},Hd=b._emscripten_bind_Box_get_x_0=
function(){return(Hd=b._emscripten_bind_Box_get_x_0=b.asm.Bb).apply(null,arguments)},Id=b._emscripten_bind_Box_get_y_0=function(){return(Id=b._emscripten_bind_Box_get_y_0=b.asm.Cb).apply(null,arguments)},Jd=b._emscripten_bind_Box_get_w_0=function(){return(Jd=b._emscripten_bind_Box_get_w_0=b.asm.Db).apply(null,arguments)},Kd=b._emscripten_bind_Box_get_h_0=function(){return(Kd=b._emscripten_bind_Box_get_h_0=b.asm.Eb).apply(null,arguments)},Ld=b._emscripten_bind_Box_get_refcount_0=function(){return(Ld=
b._emscripten_bind_Box_get_refcount_0=b.asm.Fb).apply(null,arguments)},Md=b._emscripten_bind_Box___destroy___0=function(){return(Md=b._emscripten_bind_Box___destroy___0=b.asm.Gb).apply(null,arguments)},Nd=b._emscripten_bind_TessPDFRenderer_TessPDFRenderer_3=function(){return(Nd=b._emscripten_bind_TessPDFRenderer_TessPDFRenderer_3=b.asm.Hb).apply(null,arguments)},Od=b._emscripten_bind_TessPDFRenderer_BeginDocument_1=function(){return(Od=b._emscripten_bind_TessPDFRenderer_BeginDocument_1=b.asm.Ib).apply(null,
arguments)},Pd=b._emscripten_bind_TessPDFRenderer_AddImage_1=function(){return(Pd=b._emscripten_bind_TessPDFRenderer_AddImage_1=b.asm.Jb).apply(null,arguments)},Qd=b._emscripten_bind_TessPDFRenderer_EndDocument_0=function(){return(Qd=b._emscripten_bind_TessPDFRenderer_EndDocument_0=b.asm.Kb).apply(null,arguments)},Rd=b._emscripten_bind_TessPDFRenderer_happy_0=function(){return(Rd=b._emscripten_bind_TessPDFRenderer_happy_0=b.asm.Lb).apply(null,arguments)},Sd=b._emscripten_bind_TessPDFRenderer_file_extension_0=
function(){return(Sd=b._emscripten_bind_TessPDFRenderer_file_extension_0=b.asm.Mb).apply(null,arguments)},Td=b._emscripten_bind_TessPDFRenderer_title_0=function(){return(Td=b._emscripten_bind_TessPDFRenderer_title_0=b.asm.Nb).apply(null,arguments)},Ud=b._emscripten_bind_TessPDFRenderer_imagenum_0=function(){return(Ud=b._emscripten_bind_TessPDFRenderer_imagenum_0=b.asm.Ob).apply(null,arguments)},Vd=b._emscripten_bind_TessPDFRenderer___destroy___0=function(){return(Vd=b._emscripten_bind_TessPDFRenderer___destroy___0=
b.asm.Pb).apply(null,arguments)},Wd=b._emscripten_bind_PixaPtr___destroy___0=function(){return(Wd=b._emscripten_bind_PixaPtr___destroy___0=b.asm.Qb).apply(null,arguments)},Xd=b._emscripten_bind_FloatPtr___destroy___0=function(){return(Xd=b._emscripten_bind_FloatPtr___destroy___0=b.asm.Rb).apply(null,arguments)},Yd=b._emscripten_bind_ChoiceIterator_ChoiceIterator_1=function(){return(Yd=b._emscripten_bind_ChoiceIterator_ChoiceIterator_1=b.asm.Sb).apply(null,arguments)},Zd=b._emscripten_bind_ChoiceIterator_Next_0=
function(){return(Zd=b._emscripten_bind_ChoiceIterator_Next_0=b.asm.Tb).apply(null,arguments)},$d=b._emscripten_bind_ChoiceIterator_GetUTF8Text_0=function(){return($d=b._emscripten_bind_ChoiceIterator_GetUTF8Text_0=b.asm.Ub).apply(null,arguments)},ae=b._emscripten_bind_ChoiceIterator_Confidence_0=function(){return(ae=b._emscripten_bind_ChoiceIterator_Confidence_0=b.asm.Vb).apply(null,arguments)},be=b._emscripten_bind_ChoiceIterator___destroy___0=function(){return(be=b._emscripten_bind_ChoiceIterator___destroy___0=
b.asm.Wb).apply(null,arguments)},ce=b._emscripten_bind_PixPtr___destroy___0=function(){return(ce=b._emscripten_bind_PixPtr___destroy___0=b.asm.Xb).apply(null,arguments)},de=b._emscripten_bind_UNICHARSET_get_script_from_script_id_1=function(){return(de=b._emscripten_bind_UNICHARSET_get_script_from_script_id_1=b.asm.Yb).apply(null,arguments)},ee=b._emscripten_bind_UNICHARSET_get_script_id_from_name_1=function(){return(ee=b._emscripten_bind_UNICHARSET_get_script_id_from_name_1=b.asm.Zb).apply(null,arguments)},
fe=b._emscripten_bind_UNICHARSET_get_script_table_size_0=function(){return(fe=b._emscripten_bind_UNICHARSET_get_script_table_size_0=b.asm._b).apply(null,arguments)},ge=b._emscripten_bind_UNICHARSET___destroy___0=function(){return(ge=b._emscripten_bind_UNICHARSET___destroy___0=b.asm.$b).apply(null,arguments)},he=b._emscripten_bind_IntPtr___destroy___0=function(){return(he=b._emscripten_bind_IntPtr___destroy___0=b.asm.ac).apply(null,arguments)},ie=b._emscripten_bind_Orientation___destroy___0=function(){return(ie=
b._emscripten_bind_Orientation___destroy___0=b.asm.bc).apply(null,arguments)},je=b._emscripten_bind_OSBestResult_get_orientation_id_0=function(){return(je=b._emscripten_bind_OSBestResult_get_orientation_id_0=b.asm.cc).apply(null,arguments)},ke=b._emscripten_bind_OSBestResult_get_script_id_0=function(){return(ke=b._emscripten_bind_OSBestResult_get_script_id_0=b.asm.dc).apply(null,arguments)},le=b._emscripten_bind_OSBestResult_get_sconfidence_0=function(){return(le=b._emscripten_bind_OSBestResult_get_sconfidence_0=
b.asm.ec).apply(null,arguments)},me=b._emscripten_bind_OSBestResult_get_oconfidence_0=function(){return(me=b._emscripten_bind_OSBestResult_get_oconfidence_0=b.asm.fc).apply(null,arguments)},ne=b._emscripten_bind_OSBestResult___destroy___0=function(){return(ne=b._emscripten_bind_OSBestResult___destroy___0=b.asm.gc).apply(null,arguments)},oe=b._emscripten_bind_Boxa_get_n_0=function(){return(oe=b._emscripten_bind_Boxa_get_n_0=b.asm.hc).apply(null,arguments)},pe=b._emscripten_bind_Boxa_get_nalloc_0=function(){return(pe=
b._emscripten_bind_Boxa_get_nalloc_0=b.asm.ic).apply(null,arguments)},qe=b._emscripten_bind_Boxa_get_refcount_0=function(){return(qe=b._emscripten_bind_Boxa_get_refcount_0=b.asm.jc).apply(null,arguments)},re=b._emscripten_bind_Boxa_get_box_0=function(){return(re=b._emscripten_bind_Boxa_get_box_0=b.asm.kc).apply(null,arguments)},se=b._emscripten_bind_Boxa___destroy___0=function(){return(se=b._emscripten_bind_Boxa___destroy___0=b.asm.lc).apply(null,arguments)},te=b._emscripten_bind_PixColormap_get_array_0=
function(){return(te=b._emscripten_bind_PixColormap_get_array_0=b.asm.mc).apply(null,arguments)},ue=b._emscripten_bind_PixColormap_get_depth_0=function(){return(ue=b._emscripten_bind_PixColormap_get_depth_0=b.asm.nc).apply(null,arguments)},ve=b._emscripten_bind_PixColormap_get_nalloc_0=function(){return(ve=b._emscripten_bind_PixColormap_get_nalloc_0=b.asm.oc).apply(null,arguments)},we=b._emscripten_bind_PixColormap_get_n_0=function(){return(we=b._emscripten_bind_PixColormap_get_n_0=b.asm.pc).apply(null,
arguments)},xe=b._emscripten_bind_PixColormap___destroy___0=function(){return(xe=b._emscripten_bind_PixColormap___destroy___0=b.asm.qc).apply(null,arguments)},ye=b._emscripten_bind_Pta_get_n_0=function(){return(ye=b._emscripten_bind_Pta_get_n_0=b.asm.rc).apply(null,arguments)},ze=b._emscripten_bind_Pta_get_nalloc_0=function(){return(ze=b._emscripten_bind_Pta_get_nalloc_0=b.asm.sc).apply(null,arguments)},Ae=b._emscripten_bind_Pta_get_refcount_0=function(){return(Ae=b._emscripten_bind_Pta_get_refcount_0=
b.asm.tc).apply(null,arguments)},Be=b._emscripten_bind_Pta_get_x_0=function(){return(Be=b._emscripten_bind_Pta_get_x_0=b.asm.uc).apply(null,arguments)},Ce=b._emscripten_bind_Pta_get_y_0=function(){return(Ce=b._emscripten_bind_Pta_get_y_0=b.asm.vc).apply(null,arguments)},De=b._emscripten_bind_Pta___destroy___0=function(){return(De=b._emscripten_bind_Pta___destroy___0=b.asm.wc).apply(null,arguments)},Ee=b._emscripten_bind_Pix_get_w_0=function(){return(Ee=b._emscripten_bind_Pix_get_w_0=b.asm.xc).apply(null,
arguments)},Fe=b._emscripten_bind_Pix_get_h_0=function(){return(Fe=b._emscripten_bind_Pix_get_h_0=b.asm.yc).apply(null,arguments)},Ge=b._emscripten_bind_Pix_get_d_0=function(){return(Ge=b._emscripten_bind_Pix_get_d_0=b.asm.zc).apply(null,arguments)},He=b._emscripten_bind_Pix_get_spp_0=function(){return(He=b._emscripten_bind_Pix_get_spp_0=b.asm.Ac).apply(null,arguments)},Ie=b._emscripten_bind_Pix_get_wpl_0=function(){return(Ie=b._emscripten_bind_Pix_get_wpl_0=b.asm.Bc).apply(null,arguments)},Je=b._emscripten_bind_Pix_get_refcount_0=
function(){return(Je=b._emscripten_bind_Pix_get_refcount_0=b.asm.Cc).apply(null,arguments)},Ke=b._emscripten_bind_Pix_get_xres_0=function(){return(Ke=b._emscripten_bind_Pix_get_xres_0=b.asm.Dc).apply(null,arguments)},Le=b._emscripten_bind_Pix_get_yres_0=function(){return(Le=b._emscripten_bind_Pix_get_yres_0=b.asm.Ec).apply(null,arguments)},Me=b._emscripten_bind_Pix_get_informat_0=function(){return(Me=b._emscripten_bind_Pix_get_informat_0=b.asm.Fc).apply(null,arguments)},Ne=b._emscripten_bind_Pix_get_special_0=
function(){return(Ne=b._emscripten_bind_Pix_get_special_0=b.asm.Gc).apply(null,arguments)},Oe=b._emscripten_bind_Pix_get_text_0=function(){return(Oe=b._emscripten_bind_Pix_get_text_0=b.asm.Hc).apply(null,arguments)},Pe=b._emscripten_bind_Pix_get_colormap_0=function(){return(Pe=b._emscripten_bind_Pix_get_colormap_0=b.asm.Ic).apply(null,arguments)},Qe=b._emscripten_bind_Pix_get_data_0=function(){return(Qe=b._emscripten_bind_Pix_get_data_0=b.asm.Jc).apply(null,arguments)},Re=b._emscripten_bind_Pix___destroy___0=
function(){return(Re=b._emscripten_bind_Pix___destroy___0=b.asm.Kc).apply(null,arguments)},Se=b._emscripten_bind_DoublePtr___destroy___0=function(){return(Se=b._emscripten_bind_DoublePtr___destroy___0=b.asm.Lc).apply(null,arguments)},Te=b._emscripten_bind_Dawg___destroy___0=function(){return(Te=b._emscripten_bind_Dawg___destroy___0=b.asm.Mc).apply(null,arguments)},Ue=b._emscripten_bind_BoxPtr___destroy___0=function(){return(Ue=b._emscripten_bind_BoxPtr___destroy___0=b.asm.Nc).apply(null,arguments)},
Ve=b._emscripten_bind_TessBaseAPI_TessBaseAPI_0=function(){return(Ve=b._emscripten_bind_TessBaseAPI_TessBaseAPI_0=b.asm.Oc).apply(null,arguments)},We=b._emscripten_bind_TessBaseAPI_Version_0=function(){return(We=b._emscripten_bind_TessBaseAPI_Version_0=b.asm.Pc).apply(null,arguments)},Xe=b._emscripten_bind_TessBaseAPI_SetInputName_1=function(){return(Xe=b._emscripten_bind_TessBaseAPI_SetInputName_1=b.asm.Qc).apply(null,arguments)},Ye=b._emscripten_bind_TessBaseAPI_GetInputName_0=function(){return(Ye=
b._emscripten_bind_TessBaseAPI_GetInputName_0=b.asm.Rc).apply(null,arguments)},Ze=b._emscripten_bind_TessBaseAPI_SetInputImage_1=function(){return(Ze=b._emscripten_bind_TessBaseAPI_SetInputImage_1=b.asm.Sc).apply(null,arguments)},$e=b._emscripten_bind_TessBaseAPI_GetInputImage_0=function(){return($e=b._emscripten_bind_TessBaseAPI_GetInputImage_0=b.asm.Tc).apply(null,arguments)},af=b._emscripten_bind_TessBaseAPI_GetSourceYResolution_0=function(){return(af=b._emscripten_bind_TessBaseAPI_GetSourceYResolution_0=
b.asm.Uc).apply(null,arguments)},bf=b._emscripten_bind_TessBaseAPI_GetDatapath_0=function(){return(bf=b._emscripten_bind_TessBaseAPI_GetDatapath_0=b.asm.Vc).apply(null,arguments)},cf=b._emscripten_bind_TessBaseAPI_SetOutputName_1=function(){return(cf=b._emscripten_bind_TessBaseAPI_SetOutputName_1=b.asm.Wc).apply(null,arguments)},df=b._emscripten_bind_TessBaseAPI_SetVariable_2=function(){return(df=b._emscripten_bind_TessBaseAPI_SetVariable_2=b.asm.Xc).apply(null,arguments)},ef=b._emscripten_bind_TessBaseAPI_SetDebugVariable_2=
function(){return(ef=b._emscripten_bind_TessBaseAPI_SetDebugVariable_2=b.asm.Yc).apply(null,arguments)},ff=b._emscripten_bind_TessBaseAPI_GetIntVariable_2=function(){return(ff=b._emscripten_bind_TessBaseAPI_GetIntVariable_2=b.asm.Zc).apply(null,arguments)},gf=b._emscripten_bind_TessBaseAPI_GetBoolVariable_2=function(){return(gf=b._emscripten_bind_TessBaseAPI_GetBoolVariable_2=b.asm._c).apply(null,arguments)},hf=b._emscripten_bind_TessBaseAPI_GetDoubleVariable_2=function(){return(hf=b._emscripten_bind_TessBaseAPI_GetDoubleVariable_2=
b.asm.$c).apply(null,arguments)},jf=b._emscripten_bind_TessBaseAPI_GetStringVariable_1=function(){return(jf=b._emscripten_bind_TessBaseAPI_GetStringVariable_1=b.asm.ad).apply(null,arguments)},kf=b._emscripten_bind_TessBaseAPI_SaveParameters_1=function(){return(kf=b._emscripten_bind_TessBaseAPI_SaveParameters_1=b.asm.bd).apply(null,arguments)},lf=b._emscripten_bind_TessBaseAPI_RestoreParameters_1=function(){return(lf=b._emscripten_bind_TessBaseAPI_RestoreParameters_1=b.asm.cd).apply(null,arguments)},
mf=b._emscripten_bind_TessBaseAPI_Init_2=function(){return(mf=b._emscripten_bind_TessBaseAPI_Init_2=b.asm.dd).apply(null,arguments)},nf=b._emscripten_bind_TessBaseAPI_Init_3=function(){return(nf=b._emscripten_bind_TessBaseAPI_Init_3=b.asm.ed).apply(null,arguments)},of=b._emscripten_bind_TessBaseAPI_Init_4=function(){return(of=b._emscripten_bind_TessBaseAPI_Init_4=b.asm.fd).apply(null,arguments)},pf=b._emscripten_bind_TessBaseAPI_GetInitLanguagesAsString_0=function(){return(pf=b._emscripten_bind_TessBaseAPI_GetInitLanguagesAsString_0=
b.asm.gd).apply(null,arguments)},qf=b._emscripten_bind_TessBaseAPI_InitForAnalysePage_0=function(){return(qf=b._emscripten_bind_TessBaseAPI_InitForAnalysePage_0=b.asm.hd).apply(null,arguments)},rf=b._emscripten_bind_TessBaseAPI_ReadConfigFile_1=function(){return(rf=b._emscripten_bind_TessBaseAPI_ReadConfigFile_1=b.asm.id).apply(null,arguments)},sf=b._emscripten_bind_TessBaseAPI_ReadDebugConfigFile_1=function(){return(sf=b._emscripten_bind_TessBaseAPI_ReadDebugConfigFile_1=b.asm.jd).apply(null,arguments)},
tf=b._emscripten_bind_TessBaseAPI_SetPageSegMode_1=function(){return(tf=b._emscripten_bind_TessBaseAPI_SetPageSegMode_1=b.asm.kd).apply(null,arguments)},uf=b._emscripten_bind_TessBaseAPI_GetPageSegMode_0=function(){return(uf=b._emscripten_bind_TessBaseAPI_GetPageSegMode_0=b.asm.ld).apply(null,arguments)},vf=b._emscripten_bind_TessBaseAPI_TesseractRect_7=function(){return(vf=b._emscripten_bind_TessBaseAPI_TesseractRect_7=b.asm.md).apply(null,arguments)},wf=b._emscripten_bind_TessBaseAPI_ClearAdaptiveClassifier_0=
function(){return(wf=b._emscripten_bind_TessBaseAPI_ClearAdaptiveClassifier_0=b.asm.nd).apply(null,arguments)},xf=b._emscripten_bind_TessBaseAPI_SetImage_1=function(){return(xf=b._emscripten_bind_TessBaseAPI_SetImage_1=b.asm.od).apply(null,arguments)},yf=b._emscripten_bind_TessBaseAPI_SetImage_5=function(){return(yf=b._emscripten_bind_TessBaseAPI_SetImage_5=b.asm.pd).apply(null,arguments)},zf=b._emscripten_bind_TessBaseAPI_SetImageFile_1=function(){return(zf=b._emscripten_bind_TessBaseAPI_SetImageFile_1=
b.asm.qd).apply(null,arguments)},Af=b._emscripten_bind_TessBaseAPI_SetSourceResolution_1=function(){return(Af=b._emscripten_bind_TessBaseAPI_SetSourceResolution_1=b.asm.rd).apply(null,arguments)},Bf=b._emscripten_bind_TessBaseAPI_SetRectangle_4=function(){return(Bf=b._emscripten_bind_TessBaseAPI_SetRectangle_4=b.asm.sd).apply(null,arguments)},Cf=b._emscripten_bind_TessBaseAPI_GetThresholdedImage_0=function(){return(Cf=b._emscripten_bind_TessBaseAPI_GetThresholdedImage_0=b.asm.td).apply(null,arguments)},
Df=b._emscripten_bind_TessBaseAPI_WriteImage_0=function(){return(Df=b._emscripten_bind_TessBaseAPI_WriteImage_0=b.asm.ud).apply(null,arguments)},Ef=b._emscripten_bind_TessBaseAPI_FindLines_0=function(){return(Ef=b._emscripten_bind_TessBaseAPI_FindLines_0=b.asm.vd).apply(null,arguments)},Ff=b._emscripten_bind_TessBaseAPI_GetGradient_0=function(){return(Ff=b._emscripten_bind_TessBaseAPI_GetGradient_0=b.asm.wd).apply(null,arguments)},Gf=b._emscripten_bind_TessBaseAPI_GetRegions_1=function(){return(Gf=
b._emscripten_bind_TessBaseAPI_GetRegions_1=b.asm.xd).apply(null,arguments)},Hf=b._emscripten_bind_TessBaseAPI_GetTextlines_2=function(){return(Hf=b._emscripten_bind_TessBaseAPI_GetTextlines_2=b.asm.yd).apply(null,arguments)},If=b._emscripten_bind_TessBaseAPI_GetTextlines_5=function(){return(If=b._emscripten_bind_TessBaseAPI_GetTextlines_5=b.asm.zd).apply(null,arguments)},Jf=b._emscripten_bind_TessBaseAPI_GetStrips_2=function(){return(Jf=b._emscripten_bind_TessBaseAPI_GetStrips_2=b.asm.Ad).apply(null,
arguments)},Kf=b._emscripten_bind_TessBaseAPI_GetWords_1=function(){return(Kf=b._emscripten_bind_TessBaseAPI_GetWords_1=b.asm.Bd).apply(null,arguments)},Lf=b._emscripten_bind_TessBaseAPI_GetConnectedComponents_1=function(){return(Lf=b._emscripten_bind_TessBaseAPI_GetConnectedComponents_1=b.asm.Cd).apply(null,arguments)},Mf=b._emscripten_bind_TessBaseAPI_GetComponentImages_4=function(){return(Mf=b._emscripten_bind_TessBaseAPI_GetComponentImages_4=b.asm.Dd).apply(null,arguments)},Nf=b._emscripten_bind_TessBaseAPI_GetComponentImages_7=
function(){return(Nf=b._emscripten_bind_TessBaseAPI_GetComponentImages_7=b.asm.Ed).apply(null,arguments)},Of=b._emscripten_bind_TessBaseAPI_GetThresholdedImageScaleFactor_0=function(){return(Of=b._emscripten_bind_TessBaseAPI_GetThresholdedImageScaleFactor_0=b.asm.Fd).apply(null,arguments)},Pf=b._emscripten_bind_TessBaseAPI_AnalyseLayout_0=function(){return(Pf=b._emscripten_bind_TessBaseAPI_AnalyseLayout_0=b.asm.Gd).apply(null,arguments)},Qf=b._emscripten_bind_TessBaseAPI_AnalyseLayout_1=function(){return(Qf=
b._emscripten_bind_TessBaseAPI_AnalyseLayout_1=b.asm.Hd).apply(null,arguments)},Rf=b._emscripten_bind_TessBaseAPI_Recognize_1=function(){return(Rf=b._emscripten_bind_TessBaseAPI_Recognize_1=b.asm.Id).apply(null,arguments)},Sf=b._emscripten_bind_TessBaseAPI_ProcessPages_4=function(){return(Sf=b._emscripten_bind_TessBaseAPI_ProcessPages_4=b.asm.Jd).apply(null,arguments)},Tf=b._emscripten_bind_TessBaseAPI_ProcessPage_6=function(){return(Tf=b._emscripten_bind_TessBaseAPI_ProcessPage_6=b.asm.Kd).apply(null,
arguments)},Uf=b._emscripten_bind_TessBaseAPI_GetIterator_0=function(){return(Uf=b._emscripten_bind_TessBaseAPI_GetIterator_0=b.asm.Ld).apply(null,arguments)},Vf=b._emscripten_bind_TessBaseAPI_GetUTF8Text_0=function(){return(Vf=b._emscripten_bind_TessBaseAPI_GetUTF8Text_0=b.asm.Md).apply(null,arguments)},Wf=b._emscripten_bind_TessBaseAPI_GetHOCRText_1=function(){return(Wf=b._emscripten_bind_TessBaseAPI_GetHOCRText_1=b.asm.Nd).apply(null,arguments)},Xf=b._emscripten_bind_TessBaseAPI_GetTSVText_1=function(){return(Xf=
b._emscripten_bind_TessBaseAPI_GetTSVText_1=b.asm.Od).apply(null,arguments)},Yf=b._emscripten_bind_TessBaseAPI_GetBoxText_1=function(){return(Yf=b._emscripten_bind_TessBaseAPI_GetBoxText_1=b.asm.Pd).apply(null,arguments)},Zf=b._emscripten_bind_TessBaseAPI_GetUNLVText_0=function(){return(Zf=b._emscripten_bind_TessBaseAPI_GetUNLVText_0=b.asm.Qd).apply(null,arguments)},$f=b._emscripten_bind_TessBaseAPI_GetOsdText_1=function(){return($f=b._emscripten_bind_TessBaseAPI_GetOsdText_1=b.asm.Rd).apply(null,
arguments)},ag=b._emscripten_bind_TessBaseAPI_MeanTextConf_0=function(){return(ag=b._emscripten_bind_TessBaseAPI_MeanTextConf_0=b.asm.Sd).apply(null,arguments)},bg=b._emscripten_bind_TessBaseAPI_AllWordConfidences_0=function(){return(bg=b._emscripten_bind_TessBaseAPI_AllWordConfidences_0=b.asm.Td).apply(null,arguments)},cg=b._emscripten_bind_TessBaseAPI_Clear_0=function(){return(cg=b._emscripten_bind_TessBaseAPI_Clear_0=b.asm.Ud).apply(null,arguments)},dg=b._emscripten_bind_TessBaseAPI_End_0=function(){return(dg=
b._emscripten_bind_TessBaseAPI_End_0=b.asm.Vd).apply(null,arguments)},eg=b._emscripten_bind_TessBaseAPI_ClearPersistentCache_0=function(){return(eg=b._emscripten_bind_TessBaseAPI_ClearPersistentCache_0=b.asm.Wd).apply(null,arguments)},fg=b._emscripten_bind_TessBaseAPI_IsValidWord_1=function(){return(fg=b._emscripten_bind_TessBaseAPI_IsValidWord_1=b.asm.Xd).apply(null,arguments)},gg=b._emscripten_bind_TessBaseAPI_IsValidCharacter_1=function(){return(gg=b._emscripten_bind_TessBaseAPI_IsValidCharacter_1=
b.asm.Yd).apply(null,arguments)},hg=b._emscripten_bind_TessBaseAPI_DetectOS_1=function(){return(hg=b._emscripten_bind_TessBaseAPI_DetectOS_1=b.asm.Zd).apply(null,arguments)},ig=b._emscripten_bind_TessBaseAPI_GetUnichar_1=function(){return(ig=b._emscripten_bind_TessBaseAPI_GetUnichar_1=b.asm._d).apply(null,arguments)},jg=b._emscripten_bind_TessBaseAPI_GetDawg_1=function(){return(jg=b._emscripten_bind_TessBaseAPI_GetDawg_1=b.asm.$d).apply(null,arguments)},kg=b._emscripten_bind_TessBaseAPI_NumDawgs_0=
function(){return(kg=b._emscripten_bind_TessBaseAPI_NumDawgs_0=b.asm.ae).apply(null,arguments)},lg=b._emscripten_bind_TessBaseAPI_oem_0=function(){return(lg=b._emscripten_bind_TessBaseAPI_oem_0=b.asm.be).apply(null,arguments)},mg=b._emscripten_bind_TessBaseAPI___destroy___0=function(){return(mg=b._emscripten_bind_TessBaseAPI___destroy___0=b.asm.ce).apply(null,arguments)},ng=b._emscripten_bind_OSResults_OSResults_0=function(){return(ng=b._emscripten_bind_OSResults_OSResults_0=b.asm.de).apply(null,
arguments)},og=b._emscripten_bind_OSResults_print_scores_0=function(){return(og=b._emscripten_bind_OSResults_print_scores_0=b.asm.ee).apply(null,arguments)},pg=b._emscripten_bind_OSResults_get_best_result_0=function(){return(pg=b._emscripten_bind_OSResults_get_best_result_0=b.asm.fe).apply(null,arguments)},qg=b._emscripten_bind_OSResults_get_unicharset_0=function(){return(qg=b._emscripten_bind_OSResults_get_unicharset_0=b.asm.ge).apply(null,arguments)},rg=b._emscripten_bind_OSResults___destroy___0=
function(){return(rg=b._emscripten_bind_OSResults___destroy___0=b.asm.he).apply(null,arguments)},sg=b._emscripten_bind_Pixa_get_n_0=function(){return(sg=b._emscripten_bind_Pixa_get_n_0=b.asm.ie).apply(null,arguments)},tg=b._emscripten_bind_Pixa_get_nalloc_0=function(){return(tg=b._emscripten_bind_Pixa_get_nalloc_0=b.asm.je).apply(null,arguments)},ug=b._emscripten_bind_Pixa_get_refcount_0=function(){return(ug=b._emscripten_bind_Pixa_get_refcount_0=b.asm.ke).apply(null,arguments)},vg=b._emscripten_bind_Pixa_get_pix_0=
function(){return(vg=b._emscripten_bind_Pixa_get_pix_0=b.asm.le).apply(null,arguments)},wg=b._emscripten_bind_Pixa_get_boxa_0=function(){return(wg=b._emscripten_bind_Pixa_get_boxa_0=b.asm.me).apply(null,arguments)},xg=b._emscripten_bind_Pixa___destroy___0=function(){return(xg=b._emscripten_bind_Pixa___destroy___0=b.asm.ne).apply(null,arguments)},yg=b._emscripten_enum_PageIteratorLevel_RIL_BLOCK=function(){return(yg=b._emscripten_enum_PageIteratorLevel_RIL_BLOCK=b.asm.oe).apply(null,arguments)},zg=
b._emscripten_enum_PageIteratorLevel_RIL_PARA=function(){return(zg=b._emscripten_enum_PageIteratorLevel_RIL_PARA=b.asm.pe).apply(null,arguments)},Ag=b._emscripten_enum_PageIteratorLevel_RIL_TEXTLINE=function(){return(Ag=b._emscripten_enum_PageIteratorLevel_RIL_TEXTLINE=b.asm.qe).apply(null,arguments)},Bg=b._emscripten_enum_PageIteratorLevel_RIL_WORD=function(){return(Bg=b._emscripten_enum_PageIteratorLevel_RIL_WORD=b.asm.re).apply(null,arguments)},Cg=b._emscripten_enum_PageIteratorLevel_RIL_SYMBOL=
function(){return(Cg=b._emscripten_enum_PageIteratorLevel_RIL_SYMBOL=b.asm.se).apply(null,arguments)},Dg=b._emscripten_enum_OcrEngineMode_OEM_TESSERACT_ONLY=function(){return(Dg=b._emscripten_enum_OcrEngineMode_OEM_TESSERACT_ONLY=b.asm.te).apply(null,arguments)},Eg=b._emscripten_enum_OcrEngineMode_OEM_LSTM_ONLY=function(){return(Eg=b._emscripten_enum_OcrEngineMode_OEM_LSTM_ONLY=b.asm.ue).apply(null,arguments)},Fg=b._emscripten_enum_OcrEngineMode_OEM_TESSERACT_LSTM_COMBINED=function(){return(Fg=b._emscripten_enum_OcrEngineMode_OEM_TESSERACT_LSTM_COMBINED=
b.asm.ve).apply(null,arguments)},Gg=b._emscripten_enum_OcrEngineMode_OEM_DEFAULT=function(){return(Gg=b._emscripten_enum_OcrEngineMode_OEM_DEFAULT=b.asm.we).apply(null,arguments)},Hg=b._emscripten_enum_OcrEngineMode_OEM_COUNT=function(){return(Hg=b._emscripten_enum_OcrEngineMode_OEM_COUNT=b.asm.xe).apply(null,arguments)},Ig=b._emscripten_enum_WritingDirection__WRITING_DIRECTION_LEFT_TO_RIGHT=function(){return(Ig=b._emscripten_enum_WritingDirection__WRITING_DIRECTION_LEFT_TO_RIGHT=b.asm.ye).apply(null,
arguments)},Jg=b._emscripten_enum_WritingDirection__WRITING_DIRECTION_RIGHT_TO_LEFT=function(){return(Jg=b._emscripten_enum_WritingDirection__WRITING_DIRECTION_RIGHT_TO_LEFT=b.asm.ze).apply(null,arguments)},Kg=b._emscripten_enum_WritingDirection__WRITING_DIRECTION_TOP_TO_BOTTOM=function(){return(Kg=b._emscripten_enum_WritingDirection__WRITING_DIRECTION_TOP_TO_BOTTOM=b.asm.Ae).apply(null,arguments)},Lg=b._emscripten_enum_PolyBlockType_PT_UNKNOWN=function(){return(Lg=b._emscripten_enum_PolyBlockType_PT_UNKNOWN=
b.asm.Be).apply(null,arguments)},Mg=b._emscripten_enum_PolyBlockType_PT_FLOWING_TEXT=function(){return(Mg=b._emscripten_enum_PolyBlockType_PT_FLOWING_TEXT=b.asm.Ce).apply(null,arguments)},Ng=b._emscripten_enum_PolyBlockType_PT_HEADING_TEXT=function(){return(Ng=b._emscripten_enum_PolyBlockType_PT_HEADING_TEXT=b.asm.De).apply(null,arguments)},Og=b._emscripten_enum_PolyBlockType_PT_PULLOUT_TEXT=function(){return(Og=b._emscripten_enum_PolyBlockType_PT_PULLOUT_TEXT=b.asm.Ee).apply(null,arguments)},Pg=
b._emscripten_enum_PolyBlockType_PT_EQUATION=function(){return(Pg=b._emscripten_enum_PolyBlockType_PT_EQUATION=b.asm.Fe).apply(null,arguments)},Qg=b._emscripten_enum_PolyBlockType_PT_INLINE_EQUATION=function(){return(Qg=b._emscripten_enum_PolyBlockType_PT_INLINE_EQUATION=b.asm.Ge).apply(null,arguments)},Rg=b._emscripten_enum_PolyBlockType_PT_TABLE=function(){return(Rg=b._emscripten_enum_PolyBlockType_PT_TABLE=b.asm.He).apply(null,arguments)},Sg=b._emscripten_enum_PolyBlockType_PT_VERTICAL_TEXT=function(){return(Sg=
b._emscripten_enum_PolyBlockType_PT_VERTICAL_TEXT=b.asm.Ie).apply(null,arguments)},Tg=b._emscripten_enum_PolyBlockType_PT_CAPTION_TEXT=function(){return(Tg=b._emscripten_enum_PolyBlockType_PT_CAPTION_TEXT=b.asm.Je).apply(null,arguments)},Ug=b._emscripten_enum_PolyBlockType_PT_FLOWING_IMAGE=function(){return(Ug=b._emscripten_enum_PolyBlockType_PT_FLOWING_IMAGE=b.asm.Ke).apply(null,arguments)},Vg=b._emscripten_enum_PolyBlockType_PT_HEADING_IMAGE=function(){return(Vg=b._emscripten_enum_PolyBlockType_PT_HEADING_IMAGE=
b.asm.Le).apply(null,arguments)},Wg=b._emscripten_enum_PolyBlockType_PT_PULLOUT_IMAGE=function(){return(Wg=b._emscripten_enum_PolyBlockType_PT_PULLOUT_IMAGE=b.asm.Me).apply(null,arguments)},Xg=b._emscripten_enum_PolyBlockType_PT_HORZ_LINE=function(){return(Xg=b._emscripten_enum_PolyBlockType_PT_HORZ_LINE=b.asm.Ne).apply(null,arguments)},Yg=b._emscripten_enum_PolyBlockType_PT_VERT_LINE=function(){return(Yg=b._emscripten_enum_PolyBlockType_PT_VERT_LINE=b.asm.Oe).apply(null,arguments)},Zg=b._emscripten_enum_PolyBlockType_PT_NOISE=
function(){return(Zg=b._emscripten_enum_PolyBlockType_PT_NOISE=b.asm.Pe).apply(null,arguments)},$g=b._emscripten_enum_PolyBlockType_PT_COUNT=function(){return($g=b._emscripten_enum_PolyBlockType_PT_COUNT=b.asm.Qe).apply(null,arguments)},ah=b._emscripten_enum_StrongScriptDirection_DIR_NEUTRAL=function(){return(ah=b._emscripten_enum_StrongScriptDirection_DIR_NEUTRAL=b.asm.Re).apply(null,arguments)},bh=b._emscripten_enum_StrongScriptDirection_DIR_LEFT_TO_RIGHT=function(){return(bh=b._emscripten_enum_StrongScriptDirection_DIR_LEFT_TO_RIGHT=
b.asm.Se).apply(null,arguments)},ch=b._emscripten_enum_StrongScriptDirection_DIR_RIGHT_TO_LEFT=function(){return(ch=b._emscripten_enum_StrongScriptDirection_DIR_RIGHT_TO_LEFT=b.asm.Te).apply(null,arguments)},dh=b._emscripten_enum_StrongScriptDirection_DIR_MIX=function(){return(dh=b._emscripten_enum_StrongScriptDirection_DIR_MIX=b.asm.Ue).apply(null,arguments)},eh=b._emscripten_enum_ParagraphJustification__JUSTIFICATION_UNKNOWN=function(){return(eh=b._emscripten_enum_ParagraphJustification__JUSTIFICATION_UNKNOWN=
b.asm.Ve).apply(null,arguments)},fh=b._emscripten_enum_ParagraphJustification__JUSTIFICATION_LEFT=function(){return(fh=b._emscripten_enum_ParagraphJustification__JUSTIFICATION_LEFT=b.asm.We).apply(null,arguments)},gh=b._emscripten_enum_ParagraphJustification__JUSTIFICATION_CENTER=function(){return(gh=b._emscripten_enum_ParagraphJustification__JUSTIFICATION_CENTER=b.asm.Xe).apply(null,arguments)},hh=b._emscripten_enum_ParagraphJustification__JUSTIFICATION_RIGHT=function(){return(hh=b._emscripten_enum_ParagraphJustification__JUSTIFICATION_RIGHT=
b.asm.Ye).apply(null,arguments)},ih=b._emscripten_enum_TextlineOrder__TEXTLINE_ORDER_LEFT_TO_RIGHT=function(){return(ih=b._emscripten_enum_TextlineOrder__TEXTLINE_ORDER_LEFT_TO_RIGHT=b.asm.Ze).apply(null,arguments)},jh=b._emscripten_enum_TextlineOrder__TEXTLINE_ORDER_RIGHT_TO_LEFT=function(){return(jh=b._emscripten_enum_TextlineOrder__TEXTLINE_ORDER_RIGHT_TO_LEFT=b.asm._e).apply(null,arguments)},kh=b._emscripten_enum_TextlineOrder__TEXTLINE_ORDER_TOP_TO_BOTTOM=function(){return(kh=b._emscripten_enum_TextlineOrder__TEXTLINE_ORDER_TOP_TO_BOTTOM=
b.asm.$e).apply(null,arguments)},lh=b._emscripten_enum_Orientation__ORIENTATION_PAGE_UP=function(){return(lh=b._emscripten_enum_Orientation__ORIENTATION_PAGE_UP=b.asm.af).apply(null,arguments)},mh=b._emscripten_enum_Orientation__ORIENTATION_PAGE_RIGHT=function(){return(mh=b._emscripten_enum_Orientation__ORIENTATION_PAGE_RIGHT=b.asm.bf).apply(null,arguments)},nh=b._emscripten_enum_Orientation__ORIENTATION_PAGE_DOWN=function(){return(nh=b._emscripten_enum_Orientation__ORIENTATION_PAGE_DOWN=b.asm.cf).apply(null,
arguments)},oh=b._emscripten_enum_Orientation__ORIENTATION_PAGE_LEFT=function(){return(oh=b._emscripten_enum_Orientation__ORIENTATION_PAGE_LEFT=b.asm.df).apply(null,arguments)},ph=b._emscripten_enum_PageSegMode_PSM_OSD_ONLY=function(){return(ph=b._emscripten_enum_PageSegMode_PSM_OSD_ONLY=b.asm.ef).apply(null,arguments)},qh=b._emscripten_enum_PageSegMode_PSM_AUTO_OSD=function(){return(qh=b._emscripten_enum_PageSegMode_PSM_AUTO_OSD=b.asm.ff).apply(null,arguments)},rh=b._emscripten_enum_PageSegMode_PSM_AUTO_ONLY=
function(){return(rh=b._emscripten_enum_PageSegMode_PSM_AUTO_ONLY=b.asm.gf).apply(null,arguments)},sh=b._emscripten_enum_PageSegMode_PSM_AUTO=function(){return(sh=b._emscripten_enum_PageSegMode_PSM_AUTO=b.asm.hf).apply(null,arguments)},th=b._emscripten_enum_PageSegMode_PSM_SINGLE_COLUMN=function(){return(th=b._emscripten_enum_PageSegMode_PSM_SINGLE_COLUMN=b.asm.jf).apply(null,arguments)},uh=b._emscripten_enum_PageSegMode_PSM_SINGLE_BLOCK_VERT_TEXT=function(){return(uh=b._emscripten_enum_PageSegMode_PSM_SINGLE_BLOCK_VERT_TEXT=
b.asm.kf).apply(null,arguments)},vh=b._emscripten_enum_PageSegMode_PSM_SINGLE_BLOCK=function(){return(vh=b._emscripten_enum_PageSegMode_PSM_SINGLE_BLOCK=b.asm.lf).apply(null,arguments)},wh=b._emscripten_enum_PageSegMode_PSM_SINGLE_LINE=function(){return(wh=b._emscripten_enum_PageSegMode_PSM_SINGLE_LINE=b.asm.mf).apply(null,arguments)},xh=b._emscripten_enum_PageSegMode_PSM_SINGLE_WORD=function(){return(xh=b._emscripten_enum_PageSegMode_PSM_SINGLE_WORD=b.asm.nf).apply(null,arguments)},yh=b._emscripten_enum_PageSegMode_PSM_CIRCLE_WORD=
function(){return(yh=b._emscripten_enum_PageSegMode_PSM_CIRCLE_WORD=b.asm.of).apply(null,arguments)},zh=b._emscripten_enum_PageSegMode_PSM_SINGLE_CHAR=function(){return(zh=b._emscripten_enum_PageSegMode_PSM_SINGLE_CHAR=b.asm.pf).apply(null,arguments)},Ah=b._emscripten_enum_PageSegMode_PSM_SPARSE_TEXT=function(){return(Ah=b._emscripten_enum_PageSegMode_PSM_SPARSE_TEXT=b.asm.qf).apply(null,arguments)},Bh=b._emscripten_enum_PageSegMode_PSM_SPARSE_TEXT_OSD=function(){return(Bh=b._emscripten_enum_PageSegMode_PSM_SPARSE_TEXT_OSD=
b.asm.rf).apply(null,arguments)},Ch=b._emscripten_enum_PageSegMode_PSM_RAW_LINE=function(){return(Ch=b._emscripten_enum_PageSegMode_PSM_RAW_LINE=b.asm.sf).apply(null,arguments)},Dh=b._emscripten_enum_PageSegMode_PSM_COUNT=function(){return(Dh=b._emscripten_enum_PageSegMode_PSM_COUNT=b.asm.tf).apply(null,arguments)};b._pixDestroy=function(){return(b._pixDestroy=b.asm.vf).apply(null,arguments)};b._ptaDestroy=function(){return(b._ptaDestroy=b.asm.wf).apply(null,arguments)};
b._boxaDestroy=function(){return(b._boxaDestroy=b.asm.xf).apply(null,arguments)};b._pixaDestroy=function(){return(b._pixaDestroy=b.asm.yf).apply(null,arguments)};b._pixReadMem=function(){return(b._pixReadMem=b.asm.zf).apply(null,arguments)};function Qb(){return(Qb=b.asm.Af).apply(null,arguments)}var Eh=b._free=function(){return(Eh=b._free=b.asm.Bf).apply(null,arguments)},Eb=b._malloc=function(){return(Eb=b._malloc=b.asm.Cf).apply(null,arguments)};
b._pixReadHeaderMem=function(){return(b._pixReadHeaderMem=b.asm.Df).apply(null,arguments)};function D(){return(D=b.asm.Ef).apply(null,arguments)}function Fh(){return(Fh=b.asm.Ff).apply(null,arguments)}b.___emscripten_embedded_file_data=392368;function Tb(a,c,d,e){var g=D();try{return Ob(a)(c,d,e)}catch(h){Fh(g);if(h!==h+0)throw h;yb()}}function Wb(a,c){var d=D();try{Ob(a)(c)}catch(e){Fh(d);if(e!==e+0)throw e;yb()}}
function Rb(a,c){var d=D();try{return Ob(a)(c)}catch(e){Fh(d);if(e!==e+0)throw e;yb()}}function Yb(a,c,d,e){var g=D();try{Ob(a)(c,d,e)}catch(h){Fh(g);if(h!==h+0)throw h;yb()}}function Xb(a,c,d){var e=D();try{Ob(a)(c,d)}catch(g){Fh(e);if(g!==g+0)throw g;yb()}}function Sb(a,c,d){var e=D();try{return Ob(a)(c,d)}catch(g){Fh(e);if(g!==g+0)throw g;yb()}}function Ub(a,c,d,e,g){var h=D();try{return Ob(a)(c,d,e,g)}catch(k){Fh(h);if(k!==k+0)throw k;yb()}}
function Zb(a,c,d,e,g){var h=D();try{Ob(a)(c,d,e,g)}catch(k){Fh(h);if(k!==k+0)throw k;yb()}}function Vb(a,c,d,e,g,h){var k=D();try{return Ob(a)(c,d,e,g,h)}catch(m){Fh(k);if(m!==m+0)throw m;yb()}}function ac(a,c,d,e,g,h,k,m,v,q){var t=D();try{Ob(a)(c,d,e,g,h,k,m,v,q)}catch(F){Fh(t);if(F!==F+0)throw F;yb()}}function $b(a,c,d,e,g,h){var k=D();try{Ob(a)(c,d,e,g,h)}catch(m){Fh(k);if(m!==m+0)throw m;yb()}}b.addRunDependency=Ga;b.removeRunDependency=Ha;b.FS_createPath=B.Hg;b.FS_createDataFile=B.yg;
b.FS_createLazyFile=B.fh;b.FS_createDevice=B.Uf;b.FS_unlink=B.unlink;b.setValue=Xa;b.getValue=Wa;b.FS_createPreloadedFile=B.gh;b.FS=B;var Gh;Fa=function Hh(){Gh||Ih();Gh||(Fa=Hh)};
function Ih(){function a(){if(!Gh&&(Gh=!0,b.calledRun=!0,!ra)){Ba=!0;b.noFSInit||B.gg.Sg||B.gg();B.sh=!1;Ra(za);aa(b);if(b.onRuntimeInitialized)b.onRuntimeInitialized();if(b.postRun)for("function"==typeof b.postRun&&(b.postRun=[b.postRun]);b.postRun.length;){var c=b.postRun.shift();Aa.unshift(c)}Ra(Aa)}}if(!(0<Da)){if(b.preRun)for("function"==typeof b.preRun&&(b.preRun=[b.preRun]);b.preRun.length;)Ca();Ra(ya);0<Da||(b.setStatus?(b.setStatus("Running..."),setTimeout(function(){setTimeout(function(){b.setStatus("")},
1);a()},1)):a())}}if(b.preInit)for("function"==typeof b.preInit&&(b.preInit=[b.preInit]);0<b.preInit.length;)b.preInit.pop()();Ih();function G(){}G.prototype=Object.create(G.prototype);G.prototype.constructor=G;G.prototype.Lf=G;G.Mf={};b.WrapperObject=G;function Jh(a){return(a||G).Mf}b.getCache=Jh;function H(a,c){var d=Jh(c),e=d[a];if(e)return e;e=Object.create((c||G).prototype);e.Gf=a;return d[a]=e}b.wrapPointer=H;b.castObject=function(a,c){return H(a.Gf,c)};b.NULL=H(0);
b.destroy=function(a){if(!a.__destroy__)throw"Error: Cannot destroy object. (Did you create it yourself?)";a.__destroy__();delete Jh(a.Lf)[a.Gf]};b.compare=function(a,c){return a.Gf===c.Gf};b.getPointer=function(a){return a.Gf};b.getClass=function(a){return a.Lf};var Kh=0,Lh=0,Mh=0,Nh=[],Oh=0;function I(){if(Oh){for(var a=0;a<Nh.length;a++)b._free(Nh[a]);Nh.length=0;b._free(Kh);Kh=0;Lh+=Oh;Oh=0}Kh||(Lh+=128,(Kh=b._malloc(Lh))||p());Mh=0}
function J(a){if("string"===typeof a){a=jb(a);var c=r;Kh||p();c=a.length*c.BYTES_PER_ELEMENT;c=c+7&-8;if(Mh+c>=Lh){0<c||p();Oh+=c;var d=b._malloc(c);Nh.push(d)}else d=Kh+Mh,Mh+=c;c=d;d=r;var e=c;switch(d.BYTES_PER_ELEMENT){case 2:e>>=1;break;case 4:e>>=2;break;case 8:e>>=3}for(var g=0;g<a.length;g++)d[e+g]=a[g];return c}return a}function Ph(){throw"cannot construct a ParagraphJustification, no constructor in IDL";}Ph.prototype=Object.create(G.prototype);Ph.prototype.constructor=Ph;
Ph.prototype.Lf=Ph;Ph.Mf={};b.ParagraphJustification=Ph;Ph.prototype.__destroy__=function(){cc(this.Gf)};function Qh(){throw"cannot construct a BoolPtr, no constructor in IDL";}Qh.prototype=Object.create(G.prototype);Qh.prototype.constructor=Qh;Qh.prototype.Lf=Qh;Qh.Mf={};b.BoolPtr=Qh;Qh.prototype.__destroy__=function(){dc(this.Gf)};function K(){throw"cannot construct a TessResultRenderer, no constructor in IDL";}K.prototype=Object.create(G.prototype);K.prototype.constructor=K;K.prototype.Lf=K;
K.Mf={};b.TessResultRenderer=K;K.prototype.BeginDocument=function(a){var c=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);return!!ec(c,a)};K.prototype.AddImage=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return!!fc(c,a)};K.prototype.EndDocument=function(){return!!gc(this.Gf)};K.prototype.happy=function(){return!!hc(this.Gf)};K.prototype.file_extension=function(){return A(ic(this.Gf))};K.prototype.title=K.prototype.title=function(){return A(jc(this.Gf))};K.prototype.imagenum=function(){return kc(this.Gf)};
K.prototype.__destroy__=function(){lc(this.Gf)};function Rh(){throw"cannot construct a LongStarPtr, no constructor in IDL";}Rh.prototype=Object.create(G.prototype);Rh.prototype.constructor=Rh;Rh.prototype.Lf=Rh;Rh.Mf={};b.LongStarPtr=Rh;Rh.prototype.__destroy__=function(){mc(this.Gf)};function Sh(){throw"cannot construct a VoidPtr, no constructor in IDL";}Sh.prototype=Object.create(G.prototype);Sh.prototype.constructor=Sh;Sh.prototype.Lf=Sh;Sh.Mf={};b.VoidPtr=Sh;Sh.prototype.__destroy__=function(){nc(this.Gf)};
function L(a){a&&"object"===typeof a&&(a=a.Gf);this.Gf=oc(a);Jh(L)[this.Gf]=this}L.prototype=Object.create(G.prototype);L.prototype.constructor=L;L.prototype.Lf=L;L.Mf={};b.ResultIterator=L;L.prototype.Begin=function(){pc(this.Gf)};L.prototype.RestartParagraph=function(){qc(this.Gf)};L.prototype.IsWithinFirstTextlineOfParagraph=function(){return!!rc(this.Gf)};L.prototype.RestartRow=function(){sc(this.Gf)};L.prototype.Next=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return!!tc(c,a)};
L.prototype.IsAtBeginningOf=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return!!uc(c,a)};L.prototype.IsAtFinalElement=function(a,c){var d=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);return!!vc(d,a,c)};L.prototype.Cmp=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return wc(c,a)};L.prototype.SetBoundingBoxComponents=function(a,c){var d=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);xc(d,a,c)};
L.prototype.BoundingBox=function(a,c,d,e,g,h){var k=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);g&&"object"===typeof g&&(g=g.Gf);h&&"object"===typeof h&&(h=h.Gf);return void 0===h?!!yc(k,a,c,d,e,g):!!zc(k,a,c,d,e,g,h)};
L.prototype.BoundingBoxInternal=function(a,c,d,e,g){var h=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);g&&"object"===typeof g&&(g=g.Gf);return!!Ac(h,a,c,d,e,g)};L.prototype.Empty=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return!!Bc(c,a)};L.prototype.BlockType=function(){return Cc(this.Gf)};L.prototype.BlockPolygon=function(){return H(Dc(this.Gf),M)};
L.prototype.GetBinaryImage=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return H(Ec(c,a),N)};L.prototype.GetImage=function(a,c,d,e,g){var h=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);g&&"object"===typeof g&&(g=g.Gf);return H(Fc(h,a,c,d,e,g),N)};
L.prototype.Baseline=function(a,c,d,e,g){var h=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);g&&"object"===typeof g&&(g=g.Gf);return!!Gc(h,a,c,d,e,g)};L.prototype.RowAttributes=function(a,c,d){var e=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);return!!Hc(e,a,c,d)};
L.prototype.Orientation=function(a,c,d,e){var g=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);Ic(g,a,c,d,e)};L.prototype.ParagraphInfo=function(a,c,d,e){var g=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);Jc(g,a,c,d,e)};L.prototype.ParagraphIsLtr=function(){return!!Kc(this.Gf)};
L.prototype.GetUTF8Text=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return A(Lc(c,a))};L.prototype.SetLineSeparator=function(a){var c=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);Mc(c,a)};L.prototype.SetParagraphSeparator=function(a){var c=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);Nc(c,a)};L.prototype.Confidence=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return Oc(c,a)};
L.prototype.WordFontAttributes=function(a,c,d,e,g,h,k,m){var v=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);g&&"object"===typeof g&&(g=g.Gf);h&&"object"===typeof h&&(h=h.Gf);k&&"object"===typeof k&&(k=k.Gf);m&&"object"===typeof m&&(m=m.Gf);return A(Pc(v,a,c,d,e,g,h,k,m))};L.prototype.WordRecognitionLanguage=function(){return A(Qc(this.Gf))};L.prototype.WordDirection=function(){return Rc(this.Gf)};
L.prototype.WordIsFromDictionary=function(){return!!Sc(this.Gf)};L.prototype.WordIsNumeric=function(){return!!Tc(this.Gf)};L.prototype.HasBlamerInfo=function(){return!!Uc(this.Gf)};L.prototype.HasTruthString=function(){return!!Vc(this.Gf)};L.prototype.EquivalentToTruth=function(a){var c=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);return!!Wc(c,a)};L.prototype.WordTruthUTF8Text=function(){return A(Xc(this.Gf))};L.prototype.WordNormedUTF8Text=function(){return A(Yc(this.Gf))};
L.prototype.WordLattice=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return A(Zc(c,a))};L.prototype.SymbolIsSuperscript=function(){return!!$c(this.Gf)};L.prototype.SymbolIsSubscript=function(){return!!ad(this.Gf)};L.prototype.SymbolIsDropcap=function(){return!!bd(this.Gf)};L.prototype.__destroy__=function(){cd(this.Gf)};function Uh(){throw"cannot construct a TextlineOrder, no constructor in IDL";}Uh.prototype=Object.create(G.prototype);Uh.prototype.constructor=Uh;Uh.prototype.Lf=Uh;
Uh.Mf={};b.TextlineOrder=Uh;Uh.prototype.__destroy__=function(){dd(this.Gf)};function Vh(){throw"cannot construct a ETEXT_DESC, no constructor in IDL";}Vh.prototype=Object.create(G.prototype);Vh.prototype.constructor=Vh;Vh.prototype.Lf=Vh;Vh.Mf={};b.ETEXT_DESC=Vh;Vh.prototype.__destroy__=function(){ed(this.Gf)};function O(){throw"cannot construct a PageIterator, no constructor in IDL";}O.prototype=Object.create(G.prototype);O.prototype.constructor=O;O.prototype.Lf=O;O.Mf={};b.PageIterator=O;
O.prototype.Begin=function(){fd(this.Gf)};O.prototype.RestartParagraph=function(){gd(this.Gf)};O.prototype.IsWithinFirstTextlineOfParagraph=function(){return!!hd(this.Gf)};O.prototype.RestartRow=function(){jd(this.Gf)};O.prototype.Next=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return!!kd(c,a)};O.prototype.IsAtBeginningOf=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return!!ld(c,a)};
O.prototype.IsAtFinalElement=function(a,c){var d=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);return!!md(d,a,c)};O.prototype.Cmp=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return nd(c,a)};O.prototype.SetBoundingBoxComponents=function(a,c){var d=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);od(d,a,c)};
O.prototype.BoundingBox=function(a,c,d,e,g,h){var k=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);g&&"object"===typeof g&&(g=g.Gf);h&&"object"===typeof h&&(h=h.Gf);return void 0===h?!!pd(k,a,c,d,e,g):!!qd(k,a,c,d,e,g,h)};
O.prototype.BoundingBoxInternal=function(a,c,d,e,g){var h=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);g&&"object"===typeof g&&(g=g.Gf);return!!rd(h,a,c,d,e,g)};O.prototype.Empty=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return!!sd(c,a)};O.prototype.BlockType=function(){return td(this.Gf)};O.prototype.BlockPolygon=function(){return H(ud(this.Gf),M)};
O.prototype.GetBinaryImage=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return H(vd(c,a),N)};O.prototype.GetImage=function(a,c,d,e,g){var h=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);g&&"object"===typeof g&&(g=g.Gf);return H(wd(h,a,c,d,e,g),N)};
O.prototype.Baseline=function(a,c,d,e,g){var h=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);g&&"object"===typeof g&&(g=g.Gf);return!!xd(h,a,c,d,e,g)};O.prototype.Orientation=function(a,c,d,e){var g=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);yd(g,a,c,d,e)};
O.prototype.ParagraphInfo=function(a,c,d,e){var g=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);zd(g,a,c,d,e)};O.prototype.__destroy__=function(){Ad(this.Gf)};function Wh(){throw"cannot construct a WritingDirection, no constructor in IDL";}Wh.prototype=Object.create(G.prototype);Wh.prototype.constructor=Wh;Wh.prototype.Lf=Wh;Wh.Mf={};b.WritingDirection=Wh;Wh.prototype.__destroy__=function(){Bd(this.Gf)};
function Xh(a){a&&"object"===typeof a&&(a=a.Gf);this.Gf=Cd(a);Jh(Xh)[this.Gf]=this}Xh.prototype=Object.create(G.prototype);Xh.prototype.constructor=Xh;Xh.prototype.Lf=Xh;Xh.Mf={};b.WordChoiceIterator=Xh;Xh.prototype.Next=function(){return!!Dd(this.Gf)};Xh.prototype.GetUTF8Text=function(){return A(Ed(this.Gf))};Xh.prototype.Confidence=function(){return Fd(this.Gf)};Xh.prototype.__destroy__=function(){Gd(this.Gf)};function P(){throw"cannot construct a Box, no constructor in IDL";}P.prototype=Object.create(G.prototype);
P.prototype.constructor=P;P.prototype.Lf=P;P.Mf={};b.Box=P;P.prototype.get_x=P.prototype.Og=function(){return Hd(this.Gf)};Object.defineProperty(P.prototype,"x",{get:P.prototype.Og});P.prototype.get_y=P.prototype.Pg=function(){return Id(this.Gf)};Object.defineProperty(P.prototype,"y",{get:P.prototype.Pg});P.prototype.get_w=P.prototype.Ng=function(){return Jd(this.Gf)};Object.defineProperty(P.prototype,"w",{get:P.prototype.Ng});P.prototype.get_h=P.prototype.Mg=function(){return Kd(this.Gf)};
Object.defineProperty(P.prototype,"h",{get:P.prototype.Mg});P.prototype.get_refcount=P.prototype.ag=function(){return Ld(this.Gf)};Object.defineProperty(P.prototype,"refcount",{get:P.prototype.ag});P.prototype.__destroy__=function(){Md(this.Gf)};function Q(a,c,d){I();a=a&&"object"===typeof a?a.Gf:J(a);c=c&&"object"===typeof c?c.Gf:J(c);d&&"object"===typeof d&&(d=d.Gf);this.Gf=Nd(a,c,d);Jh(Q)[this.Gf]=this}Q.prototype=Object.create(G.prototype);Q.prototype.constructor=Q;Q.prototype.Lf=Q;Q.Mf={};
b.TessPDFRenderer=Q;Q.prototype.BeginDocument=function(a){var c=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);return!!Od(c,a)};Q.prototype.AddImage=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return!!Pd(c,a)};Q.prototype.EndDocument=function(){return!!Qd(this.Gf)};Q.prototype.happy=function(){return!!Rd(this.Gf)};Q.prototype.file_extension=function(){return A(Sd(this.Gf))};Q.prototype.title=Q.prototype.title=function(){return A(Td(this.Gf))};Q.prototype.imagenum=function(){return Ud(this.Gf)};
Q.prototype.__destroy__=function(){Vd(this.Gf)};function Yh(){throw"cannot construct a PixaPtr, no constructor in IDL";}Yh.prototype=Object.create(G.prototype);Yh.prototype.constructor=Yh;Yh.prototype.Lf=Yh;Yh.Mf={};b.PixaPtr=Yh;Yh.prototype.__destroy__=function(){Wd(this.Gf)};function Zh(){throw"cannot construct a FloatPtr, no constructor in IDL";}Zh.prototype=Object.create(G.prototype);Zh.prototype.constructor=Zh;Zh.prototype.Lf=Zh;Zh.Mf={};b.FloatPtr=Zh;Zh.prototype.__destroy__=function(){Xd(this.Gf)};
function $h(a){a&&"object"===typeof a&&(a=a.Gf);this.Gf=Yd(a);Jh($h)[this.Gf]=this}$h.prototype=Object.create(G.prototype);$h.prototype.constructor=$h;$h.prototype.Lf=$h;$h.Mf={};b.ChoiceIterator=$h;$h.prototype.Next=function(){return!!Zd(this.Gf)};$h.prototype.GetUTF8Text=function(){return A($d(this.Gf))};$h.prototype.Confidence=function(){return ae(this.Gf)};$h.prototype.__destroy__=function(){be(this.Gf)};function ai(){throw"cannot construct a PixPtr, no constructor in IDL";}ai.prototype=Object.create(G.prototype);
ai.prototype.constructor=ai;ai.prototype.Lf=ai;ai.Mf={};b.PixPtr=ai;ai.prototype.__destroy__=function(){ce(this.Gf)};function bi(){throw"cannot construct a UNICHARSET, no constructor in IDL";}bi.prototype=Object.create(G.prototype);bi.prototype.constructor=bi;bi.prototype.Lf=bi;bi.Mf={};b.UNICHARSET=bi;bi.prototype.get_script_from_script_id=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return A(de(c,a))};
bi.prototype.get_script_id_from_name=function(a){var c=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);return ee(c,a)};bi.prototype.get_script_table_size=function(){return fe(this.Gf)};bi.prototype.__destroy__=function(){ge(this.Gf)};function ci(){throw"cannot construct a IntPtr, no constructor in IDL";}ci.prototype=Object.create(G.prototype);ci.prototype.constructor=ci;ci.prototype.Lf=ci;ci.Mf={};b.IntPtr=ci;ci.prototype.__destroy__=function(){he(this.Gf)};
function di(){throw"cannot construct a Orientation, no constructor in IDL";}di.prototype=Object.create(G.prototype);di.prototype.constructor=di;di.prototype.Lf=di;di.Mf={};b.Orientation=di;di.prototype.__destroy__=function(){ie(this.Gf)};function R(){throw"cannot construct a OSBestResult, no constructor in IDL";}R.prototype=Object.create(G.prototype);R.prototype.constructor=R;R.prototype.Lf=R;R.Mf={};b.OSBestResult=R;R.prototype.get_orientation_id=R.prototype.Yh=function(){return je(this.Gf)};
Object.defineProperty(R.prototype,"orientation_id",{get:R.prototype.Yh});R.prototype.get_script_id=R.prototype.ai=function(){return ke(this.Gf)};Object.defineProperty(R.prototype,"script_id",{get:R.prototype.ai});R.prototype.get_sconfidence=R.prototype.$h=function(){return le(this.Gf)};Object.defineProperty(R.prototype,"sconfidence",{get:R.prototype.$h});R.prototype.get_oconfidence=R.prototype.Xh=function(){return me(this.Gf)};Object.defineProperty(R.prototype,"oconfidence",{get:R.prototype.Xh});
R.prototype.__destroy__=function(){ne(this.Gf)};function S(){throw"cannot construct a Boxa, no constructor in IDL";}S.prototype=Object.create(G.prototype);S.prototype.constructor=S;S.prototype.Lf=S;S.Mf={};b.Boxa=S;S.prototype.get_n=S.prototype.eg=function(){return oe(this.Gf)};Object.defineProperty(S.prototype,"n",{get:S.prototype.eg});S.prototype.get_nalloc=S.prototype.fg=function(){return pe(this.Gf)};Object.defineProperty(S.prototype,"nalloc",{get:S.prototype.fg});
S.prototype.get_refcount=S.prototype.ag=function(){return qe(this.Gf)};Object.defineProperty(S.prototype,"refcount",{get:S.prototype.ag});S.prototype.get_box=S.prototype.Qh=function(){return H(re(this.Gf),ei)};Object.defineProperty(S.prototype,"box",{get:S.prototype.Qh});S.prototype.__destroy__=function(){se(this.Gf)};function T(){throw"cannot construct a PixColormap, no constructor in IDL";}T.prototype=Object.create(G.prototype);T.prototype.constructor=T;T.prototype.Lf=T;T.Mf={};b.PixColormap=T;
T.prototype.get_array=T.prototype.Oh=function(){return te(this.Gf)};Object.defineProperty(T.prototype,"array",{get:T.prototype.Oh});T.prototype.get_depth=T.prototype.Vh=function(){return ue(this.Gf)};Object.defineProperty(T.prototype,"depth",{get:T.prototype.Vh});T.prototype.get_nalloc=T.prototype.fg=function(){return ve(this.Gf)};Object.defineProperty(T.prototype,"nalloc",{get:T.prototype.fg});T.prototype.get_n=T.prototype.eg=function(){return we(this.Gf)};Object.defineProperty(T.prototype,"n",{get:T.prototype.eg});
T.prototype.__destroy__=function(){xe(this.Gf)};function M(){throw"cannot construct a Pta, no constructor in IDL";}M.prototype=Object.create(G.prototype);M.prototype.constructor=M;M.prototype.Lf=M;M.Mf={};b.Pta=M;M.prototype.get_n=M.prototype.eg=function(){return ye(this.Gf)};Object.defineProperty(M.prototype,"n",{get:M.prototype.eg});M.prototype.get_nalloc=M.prototype.fg=function(){return ze(this.Gf)};Object.defineProperty(M.prototype,"nalloc",{get:M.prototype.fg});
M.prototype.get_refcount=M.prototype.ag=function(){return Ae(this.Gf)};Object.defineProperty(M.prototype,"refcount",{get:M.prototype.ag});M.prototype.get_x=M.prototype.Og=function(){return H(Be(this.Gf),Zh)};Object.defineProperty(M.prototype,"x",{get:M.prototype.Og});M.prototype.get_y=M.prototype.Pg=function(){return H(Ce(this.Gf),Zh)};Object.defineProperty(M.prototype,"y",{get:M.prototype.Pg});M.prototype.__destroy__=function(){De(this.Gf)};
function N(){throw"cannot construct a Pix, no constructor in IDL";}N.prototype=Object.create(G.prototype);N.prototype.constructor=N;N.prototype.Lf=N;N.Mf={};b.Pix=N;N.prototype.get_w=N.prototype.Ng=function(){return Ee(this.Gf)};Object.defineProperty(N.prototype,"w",{get:N.prototype.Ng});N.prototype.get_h=N.prototype.Mg=function(){return Fe(this.Gf)};Object.defineProperty(N.prototype,"h",{get:N.prototype.Mg});N.prototype.get_d=N.prototype.Th=function(){return Ge(this.Gf)};
Object.defineProperty(N.prototype,"d",{get:N.prototype.Th});N.prototype.get_spp=N.prototype.ci=function(){return He(this.Gf)};Object.defineProperty(N.prototype,"spp",{get:N.prototype.ci});N.prototype.get_wpl=N.prototype.fi=function(){return Ie(this.Gf)};Object.defineProperty(N.prototype,"wpl",{get:N.prototype.fi});N.prototype.get_refcount=N.prototype.ag=function(){return Je(this.Gf)};Object.defineProperty(N.prototype,"refcount",{get:N.prototype.ag});N.prototype.get_xres=N.prototype.gi=function(){return Ke(this.Gf)};
Object.defineProperty(N.prototype,"xres",{get:N.prototype.gi});N.prototype.get_yres=N.prototype.hi=function(){return Le(this.Gf)};Object.defineProperty(N.prototype,"yres",{get:N.prototype.hi});N.prototype.get_informat=N.prototype.Wh=function(){return Me(this.Gf)};Object.defineProperty(N.prototype,"informat",{get:N.prototype.Wh});N.prototype.get_special=N.prototype.bi=function(){return Ne(this.Gf)};Object.defineProperty(N.prototype,"special",{get:N.prototype.bi});
N.prototype.get_text=N.prototype.di=function(){return A(Oe(this.Gf))};Object.defineProperty(N.prototype,"text",{get:N.prototype.di});N.prototype.get_colormap=N.prototype.Sh=function(){return H(Pe(this.Gf),T)};Object.defineProperty(N.prototype,"colormap",{get:N.prototype.Sh});N.prototype.get_data=N.prototype.Uh=function(){return Qe(this.Gf)};Object.defineProperty(N.prototype,"data",{get:N.prototype.Uh});N.prototype.__destroy__=function(){Re(this.Gf)};
function fi(){throw"cannot construct a DoublePtr, no constructor in IDL";}fi.prototype=Object.create(G.prototype);fi.prototype.constructor=fi;fi.prototype.Lf=fi;fi.Mf={};b.DoublePtr=fi;fi.prototype.__destroy__=function(){Se(this.Gf)};function gi(){throw"cannot construct a Dawg, no constructor in IDL";}gi.prototype=Object.create(G.prototype);gi.prototype.constructor=gi;gi.prototype.Lf=gi;gi.Mf={};b.Dawg=gi;gi.prototype.__destroy__=function(){Te(this.Gf)};
function ei(){throw"cannot construct a BoxPtr, no constructor in IDL";}ei.prototype=Object.create(G.prototype);ei.prototype.constructor=ei;ei.prototype.Lf=ei;ei.Mf={};b.BoxPtr=ei;ei.prototype.__destroy__=function(){Ue(this.Gf)};function V(){this.Gf=Ve();Jh(V)[this.Gf]=this}V.prototype=Object.create(G.prototype);V.prototype.constructor=V;V.prototype.Lf=V;V.Mf={};b.TessBaseAPI=V;V.prototype.Version=function(){return A(We(this.Gf))};
V.prototype.SetInputName=function(a){var c=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);Xe(c,a)};V.prototype.GetInputName=function(){return A(Ye(this.Gf))};V.prototype.SetInputImage=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);Ze(c,a)};V.prototype.GetInputImage=function(){return H($e(this.Gf),N)};V.prototype.GetSourceYResolution=function(){return af(this.Gf)};V.prototype.GetDatapath=function(){return A(bf(this.Gf))};
V.prototype.SetOutputName=function(a){var c=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);cf(c,a)};V.prototype.SetVariable=V.prototype.SetVariable=function(a,c){var d=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);c=c&&"object"===typeof c?c.Gf:J(c);return!!df(d,a,c)};V.prototype.SetDebugVariable=function(a,c){var d=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);c=c&&"object"===typeof c?c.Gf:J(c);return!!ef(d,a,c)};
V.prototype.GetIntVariable=function(a,c){var d=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);c&&"object"===typeof c&&(c=c.Gf);return!!ff(d,a,c)};V.prototype.GetBoolVariable=function(a,c){var d=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);c&&"object"===typeof c&&(c=c.Gf);return!!gf(d,a,c)};V.prototype.GetDoubleVariable=function(a,c){var d=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);c&&"object"===typeof c&&(c=c.Gf);return!!hf(d,a,c)};
V.prototype.GetStringVariable=function(a){var c=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);return A(jf(c,a))};V.prototype.Init=function(a,c,d,e){void 0===d&&void 0!==e&&(d=3);var g=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);c=c&&"object"===typeof c?c.Gf:J(c);e=e&&"object"===typeof e?e.Gf:J(e);d&&"object"===typeof d&&(d=d.Gf);return void 0===d&&void 0!==e?of(g,a,c,3,e):void 0===d?mf(g,a,c):void 0===e?nf(g,a,c,d):of(g,a,c,d,e)};V.prototype.GetInitLanguagesAsString=function(){return A(pf(this.Gf))};
V.prototype.InitForAnalysePage=function(){qf(this.Gf)};V.prototype.SaveParameters=function(){kf(this.Gf)};V.prototype.RestoreParameters=function(){lf(this.Gf)};V.prototype.ReadConfigFile=function(a){var c=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);rf(c,a)};V.prototype.ReadDebugConfigFile=function(a){var c=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);sf(c,a)};V.prototype.SetPageSegMode=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);tf(c,a)};V.prototype.GetPageSegMode=function(){return uf(this.Gf)};
V.prototype.TesseractRect=function(a,c,d,e,g,h,k){var m=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);g&&"object"===typeof g&&(g=g.Gf);h&&"object"===typeof h&&(h=h.Gf);k&&"object"===typeof k&&(k=k.Gf);return A(vf(m,a,c,d,e,g,h,k))};V.prototype.ClearAdaptiveClassifier=function(){wf(this.Gf)};
V.prototype.SetImage=function(a,c,d,e,g,h=1,k=0){var m=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);g&&"object"===typeof g&&(g=g.Gf);void 0===c||null===c?xf(m,a,h,k):yf(m,a,c,d,e,g,h,k)};V.prototype.SetImageFile=function(a=1,c=0){return zf(this.Gf,a,c)};V.prototype.SetSourceResolution=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);Af(c,a)};
V.prototype.SetRectangle=function(a,c,d,e){var g=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);Bf(g,a,c,d,e)};V.prototype.GetThresholdedImage=function(){return H(Cf(this.Gf),N)};V.prototype.WriteImage=function(a){Df(this.Gf,a)};V.prototype.GetRegions=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return H(Gf(c,a),S)};
V.prototype.GetTextlines=function(a,c,d,e,g){var h=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);g&&"object"===typeof g&&(g=g.Gf);return void 0===d?H(Hf(h,a,c),S):void 0===e?H(_emscripten_bind_TessBaseAPI_GetTextlines_3(h,a,c,d),S):void 0===g?H(_emscripten_bind_TessBaseAPI_GetTextlines_4(h,a,c,d,e),S):H(If(h,a,c,d,e,g),S)};
V.prototype.GetStrips=function(a,c){var d=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);return H(Jf(d,a,c),S)};V.prototype.GetWords=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return H(Kf(c,a),S)};V.prototype.GetConnectedComponents=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return H(Lf(c,a),S)};
V.prototype.GetComponentImages=function(a,c,d,e,g,h,k){var m=this.Gf;a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);g&&"object"===typeof g&&(g=g.Gf);h&&"object"===typeof h&&(h=h.Gf);k&&"object"===typeof k&&(k=k.Gf);return void 0===g?H(Mf(m,a,c,d,e),S):void 0===h?H(_emscripten_bind_TessBaseAPI_GetComponentImages_5(m,a,c,d,e,g),S):void 0===k?H(_emscripten_bind_TessBaseAPI_GetComponentImages_6(m,a,c,d,e,g,h),S):H(Nf(m,
a,c,d,e,g,h,k),S)};V.prototype.GetThresholdedImageScaleFactor=function(){return Of(this.Gf)};V.prototype.AnalyseLayout=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return void 0===a?H(Pf(c),O):H(Qf(c,a),O)};V.prototype.Recognize=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return Rf(c,a)};V.prototype.FindLines=function(){return Ef(this.Gf)};V.prototype.GetGradient=function(){return Ff(this.Gf)};
V.prototype.ProcessPages=function(a,c,d,e){var g=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);c=c&&"object"===typeof c?c.Gf:J(c);d&&"object"===typeof d&&(d=d.Gf);e&&"object"===typeof e&&(e=e.Gf);return!!Sf(g,a,c,d,e)};
V.prototype.ProcessPage=function(a,c,d,e,g,h){var k=this.Gf;I();a&&"object"===typeof a&&(a=a.Gf);c&&"object"===typeof c&&(c=c.Gf);d=d&&"object"===typeof d?d.Gf:J(d);e=e&&"object"===typeof e?e.Gf:J(e);g&&"object"===typeof g&&(g=g.Gf);h&&"object"===typeof h&&(h=h.Gf);return!!Tf(k,a,c,d,e,g,h)};V.prototype.GetIterator=function(){return H(Uf(this.Gf),L)};V.prototype.GetUTF8Text=function(){return A(Vf(this.Gf))};
V.prototype.GetHOCRText=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return A(Wf(c,a))};V.prototype.GetTSVText=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return A(Xf(c,a))};V.prototype.GetBoxText=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return A(Yf(c,a))};V.prototype.GetUNLVText=function(){return A(Zf(this.Gf))};V.prototype.GetOsdText=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return A($f(c,a))};V.prototype.MeanTextConf=function(){return ag(this.Gf)};
V.prototype.AllWordConfidences=function(){return H(bg(this.Gf),ci)};V.prototype.AdaptToWordStr=function(a,c){var d=this.Gf;I();a&&"object"===typeof a&&(a=a.Gf);c=c&&"object"===typeof c?c.Gf:J(c);return!!_emscripten_bind_TessBaseAPI_AdaptToWordStr_2(d,a,c)};V.prototype.Clear=function(){cg(this.Gf)};V.prototype.End=function(){dg(this.Gf)};V.prototype.ClearPersistentCache=function(){eg(this.Gf)};V.prototype.IsValidWord=function(a){var c=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);return fg(c,a)};
V.prototype.IsValidCharacter=function(a){var c=this.Gf;I();a=a&&"object"===typeof a?a.Gf:J(a);return!!gg(c,a)};V.prototype.DetectOS=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return!!hg(c,a)};V.prototype.GetUnichar=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return A(ig(c,a))};V.prototype.GetDawg=function(a){var c=this.Gf;a&&"object"===typeof a&&(a=a.Gf);return H(jg(c,a),gi)};V.prototype.NumDawgs=function(){return kg(this.Gf)};V.prototype.oem=function(){return lg(this.Gf)};
V.prototype.__destroy__=function(){mg(this.Gf)};function Y(){this.Gf=ng();Jh(Y)[this.Gf]=this}Y.prototype=Object.create(G.prototype);Y.prototype.constructor=Y;Y.prototype.Lf=Y;Y.Mf={};b.OSResults=Y;Y.prototype.print_scores=function(){og(this.Gf)};Y.prototype.get_best_result=Y.prototype.Ph=function(){return H(pg(this.Gf),R)};Object.defineProperty(Y.prototype,"best_result",{get:Y.prototype.Ph});Y.prototype.get_unicharset=Y.prototype.ei=function(){return H(qg(this.Gf),bi)};
Object.defineProperty(Y.prototype,"unicharset",{get:Y.prototype.ei});Y.prototype.__destroy__=function(){rg(this.Gf)};function Z(){throw"cannot construct a Pixa, no constructor in IDL";}Z.prototype=Object.create(G.prototype);Z.prototype.constructor=Z;Z.prototype.Lf=Z;Z.Mf={};b.Pixa=Z;Z.prototype.get_n=Z.prototype.eg=function(){return sg(this.Gf)};Object.defineProperty(Z.prototype,"n",{get:Z.prototype.eg});Z.prototype.get_nalloc=Z.prototype.fg=function(){return tg(this.Gf)};
Object.defineProperty(Z.prototype,"nalloc",{get:Z.prototype.fg});Z.prototype.get_refcount=Z.prototype.ag=function(){return ug(this.Gf)};Object.defineProperty(Z.prototype,"refcount",{get:Z.prototype.ag});Z.prototype.get_pix=Z.prototype.Zh=function(){return H(vg(this.Gf),ai)};Object.defineProperty(Z.prototype,"pix",{get:Z.prototype.Zh});Z.prototype.get_boxa=Z.prototype.Rh=function(){return H(wg(this.Gf),S)};Object.defineProperty(Z.prototype,"boxa",{get:Z.prototype.Rh});Z.prototype.__destroy__=function(){xg(this.Gf)};
(function(){function a(){b.RIL_BLOCK=yg();b.RIL_PARA=zg();b.RIL_TEXTLINE=Ag();b.RIL_WORD=Bg();b.RIL_SYMBOL=Cg();b.OEM_TESSERACT_ONLY=Dg();b.OEM_LSTM_ONLY=Eg();b.OEM_TESSERACT_LSTM_COMBINED=Fg();b.OEM_DEFAULT=Gg();b.OEM_COUNT=Hg();b.WRITING_DIRECTION_LEFT_TO_RIGHT=Ig();b.WRITING_DIRECTION_RIGHT_TO_LEFT=Jg();b.WRITING_DIRECTION_TOP_TO_BOTTOM=Kg();b.PT_UNKNOWN=Lg();b.PT_FLOWING_TEXT=Mg();b.PT_HEADING_TEXT=Ng();b.PT_PULLOUT_TEXT=Og();b.PT_EQUATION=Pg();b.PT_INLINE_EQUATION=Qg();b.PT_TABLE=Rg();b.PT_VERTICAL_TEXT=
Sg();b.PT_CAPTION_TEXT=Tg();b.PT_FLOWING_IMAGE=Ug();b.PT_HEADING_IMAGE=Vg();b.PT_PULLOUT_IMAGE=Wg();b.PT_HORZ_LINE=Xg();b.PT_VERT_LINE=Yg();b.PT_NOISE=Zg();b.PT_COUNT=$g();b.DIR_NEUTRAL=ah();b.DIR_LEFT_TO_RIGHT=bh();b.DIR_RIGHT_TO_LEFT=ch();b.DIR_MIX=dh();b.JUSTIFICATION_UNKNOWN=eh();b.JUSTIFICATION_LEFT=fh();b.JUSTIFICATION_CENTER=gh();b.JUSTIFICATION_RIGHT=hh();b.TEXTLINE_ORDER_LEFT_TO_RIGHT=ih();b.TEXTLINE_ORDER_RIGHT_TO_LEFT=jh();b.TEXTLINE_ORDER_TOP_TO_BOTTOM=kh();b.ORIENTATION_PAGE_UP=lh();
b.ORIENTATION_PAGE_RIGHT=mh();b.ORIENTATION_PAGE_DOWN=nh();b.ORIENTATION_PAGE_LEFT=oh();b.PSM_OSD_ONLY=ph();b.PSM_AUTO_OSD=qh();b.PSM_AUTO_ONLY=rh();b.PSM_AUTO=sh();b.PSM_SINGLE_COLUMN=th();b.PSM_SINGLE_BLOCK_VERT_TEXT=uh();b.PSM_SINGLE_BLOCK=vh();b.PSM_SINGLE_LINE=wh();b.PSM_SINGLE_WORD=xh();b.PSM_CIRCLE_WORD=yh();b.PSM_SINGLE_CHAR=zh();b.PSM_SPARSE_TEXT=Ah();b.PSM_SPARSE_TEXT_OSD=Bh();b.PSM_RAW_LINE=Ch();b.PSM_COUNT=Dh()}Ba?a():za.unshift(a)})();
Qh.prototype.getValue=function(a){return!!Wa(this.Gf+(a||0),"i8")};ci.prototype.getValue=function(a){return Wa(this.Gf+4*(a||0),"i32")};Zh.prototype.getValue=function(a){return Wa(this.Gf+4*(a||0),"float")};fi.prototype.getValue=function(a){return Wa(this.Gf+8*(a||0),"double")};ei.prototype.get=Yh.prototype.get=ai.prototype.get=function(a){return Wa(this.Gf+4*(a||0),"*")};function hi(){this.mg={}}hi.prototype.wrap=function(a,c){var d=Eb(4);Xa(d,0,"i32");return this.mg[a]=H(d,c)};
hi.prototype.bool=function(a){return this.wrap(a,Qh)};hi.prototype.i32=function(a){return this.wrap(a,ci)};hi.prototype.f32=function(a){return this.wrap(a,Zh)};hi.prototype.f64=function(a){return this.mg[a]=H(Eb(8),fi)};hi.prototype.peek=function(){var a={},c;for(c in this.mg)a[c]=this.mg[c].getValue();return a};hi.prototype.get=function(){var a={},c;for(c in this.mg)a[c]=this.mg[c].getValue(),Eh(this.mg[c].Gf);return a};
L.prototype.getBoundingBox=function(a){var c=new hi;this.BoundingBox(a,c.i32("x0"),c.i32("y0"),c.i32("x1"),c.i32("y1"));return c.get()};L.prototype.getBaseline=function(a){var c=new hi;a=!!this.Baseline(a,c.i32("x0"),c.i32("y0"),c.i32("x1"),c.i32("y1"));c=c.get();c.has_baseline=a;return c};L.prototype.getRowAttributes=function(){var a=new hi;this.RowAttributes(a.f32("row_height"),a.f32("descenders"),a.f32("ascenders"));return a.get()};
L.prototype.getWordFontAttributes=function(){var a=new hi,c=this.WordFontAttributes(a.bool("is_bold"),a.bool("is_italic"),a.bool("is_underlined"),a.bool("is_monospace"),a.bool("is_serif"),a.bool("is_smallcaps"),a.i32("pointsize"),a.i32("font_id"));a=a.get();a.font_name=c;return a};b.pointerHelper=hi;


  return TesseractCore.ready
}

);
})();
if (typeof exports === 'object' && typeof module === 'object')
  module.exports = TesseractCore;
else if (typeof define === 'function' && define['amd'])
  define([], function() { return TesseractCore; });
else if (typeof exports === 'object')
  exports["TesseractCore"] = TesseractCore;
````

## File: src/renderer/doc-css.js
````javascript
/* CSS готового документа: используется и для печати в приложении,
   и при выгрузке КП как HTML-файла (window.__DOC_CSS). */
window.__DOC_CSS = '/* ---------- Документ (A4, Arial) ---------- */\n@page { size: A4; margin: 12mm 14mm; }\n.page {\n  box-sizing: border-box; width: 210mm; min-height: 297mm; margin: 0 auto;\n  padding: 14mm 15mm; background: #fff; color: #000;\n  font-family: Arial, Helvetica, sans-serif; font-size: 10pt; line-height: 1.35;\n  box-shadow: 0 2px 16px rgba(0, 0, 0, .2);\n}\n.page * { box-sizing: border-box; }\n.page p { margin: 0; }\n.page .doc-title { text-align: center; font-size: 14pt; font-weight: bold; margin: 0 0 14px; }\n.page table { border-collapse: collapse; width: 100%; }\n.page .bank { margin-bottom: 12px; font-size: 9pt; }\n.page .bank td { border: 1px solid #000; padding: 4px 6px; vertical-align: top; }\n.page .bank .b-name { width: 50%; }\n.page .bank .b-lbl { width: 14%; white-space: nowrap; }\n.page .bank .b-val { width: 36%; font-weight: bold; white-space: nowrap; }\n.page .parties { margin-bottom: 12px; }\n.page .parties p { margin-bottom: 5px; }\n.page .items { font-size: 9pt; }\n.page .items th, .page .items td { border: 1px solid #000; padding: 3px 5px; vertical-align: top; }\n.page .items thead th {\n  background: #e6e6e6; font-weight: bold; text-align: center;\n  -webkit-print-color-adjust: exact; print-color-adjust: exact;\n}\n.page .items td.c { text-align: center; white-space: nowrap; }\n.page .items td.money { text-align: right; white-space: nowrap; }\n.page .cond { margin: 12px 0; break-inside: avoid; page-break-inside: avoid; }\n.page .cond h2 { font-size: 10pt; font-weight: bold; margin: 0 0 4px; }\n.page .cond p { margin: 0 0 3px; }\n.page .totals { width: 58%; margin: 8px 0 10px auto; break-inside: avoid; page-break-inside: avoid; }\n.page .totals .t-row { display: flex; justify-content: space-between; gap: 16px; padding: 2px 0; }\n.page .totals .t-row span:last-child { white-space: nowrap; }\n.page .totals .grand { font-weight: bold; }\n.page .words { margin: 8px 0 2px; }\n.page .count { margin-bottom: 20px; }\n.page .signs { margin-top: 22px; break-inside: avoid; page-break-inside: avoid; }\n.page .signs td { width: 33.33%; padding: 0 9px; vertical-align: bottom; }\n.page .signs .sign { display: flex; align-items: flex-end; gap: 6px; white-space: nowrap; font-size: 9.5pt; }\n.page .signs .line { flex: 1 1 auto; border-bottom: 1px solid #000; height: 1.15em; min-width: 30px; }\n@media print {\n  .page { width: auto; min-height: 0; margin: 0; padding: 0; box-shadow: none; }\n  .page .items thead { display: table-header-group; }\n  .page .items tr { break-inside: avoid; page-break-inside: avoid; }\n}\n';
````

## File: src/renderer/doc.css
````css
/* ---------- Документ (A4, Arial) ---------- */
@page { size: A4; margin: 12mm 14mm; }
.page {
  box-sizing: border-box; width: 210mm; min-height: 297mm; margin: 0 auto;
  padding: 14mm 15mm; background: #fff; color: #000;
  font-family: Arial, Helvetica, sans-serif; font-size: 10pt; line-height: 1.35;
  box-shadow: 0 2px 16px rgba(0, 0, 0, .2);
}
.page * { box-sizing: border-box; }
.page p { margin: 0; }
.page .doc-title { text-align: center; font-size: 14pt; font-weight: bold; margin: 0 0 14px; }
.page table { border-collapse: collapse; width: 100%; }
.page .bank { margin-bottom: 12px; font-size: 9pt; }
.page .bank td { border: 1px solid #000; padding: 4px 6px; vertical-align: top; }
.page .bank .b-name { width: 50%; }
.page .bank .b-lbl { width: 14%; white-space: nowrap; }
.page .bank .b-val { width: 36%; font-weight: bold; white-space: nowrap; }
.page .parties { margin-bottom: 12px; }
.page .parties p { margin-bottom: 5px; }
.page .items { font-size: 9pt; }
.page .items th, .page .items td { border: 1px solid #000; padding: 3px 5px; vertical-align: top; }
.page .items thead th {
  background: #e6e6e6; font-weight: bold; text-align: center;
  -webkit-print-color-adjust: exact; print-color-adjust: exact;
}
.page .items td.c { text-align: center; white-space: nowrap; }
.page .items td.money { text-align: right; white-space: nowrap; }
.page .cond { margin: 12px 0; break-inside: avoid; page-break-inside: avoid; }
.page .cond h2 { font-size: 10pt; font-weight: bold; margin: 0 0 4px; }
.page .cond p { margin: 0 0 3px; }
.page .totals { width: 58%; margin: 8px 0 10px auto; break-inside: avoid; page-break-inside: avoid; }
.page .totals .t-row { display: flex; justify-content: space-between; gap: 16px; padding: 2px 0; }
.page .totals .t-row span:last-child { white-space: nowrap; }
.page .totals .grand { font-weight: bold; }
.page .words { margin: 8px 0 2px; }
.page .count { margin-bottom: 20px; }
.page .signs { margin-top: 22px; break-inside: avoid; page-break-inside: avoid; }
.page .signs td { width: 33.33%; padding: 0 9px; vertical-align: bottom; }
.page .signs .sign { display: flex; align-items: flex-end; gap: 6px; white-space: nowrap; font-size: 9.5pt; }
.page .signs .line { flex: 1 1 auto; border-bottom: 1px solid #000; height: 1.15em; min-width: 30px; }
@media print {
  .page { width: auto; min-height: 0; margin: 0; padding: 0; box-shadow: none; }
  .page .items thead { display: table-header-group; }
  .page .items tr { break-inside: avoid; page-break-inside: avoid; }
}
````

## File: src/renderer/util.js
````javascript
/* =====================================================================
   util.js — чистые хелперы UI-модуля (без DOM, без IPC).
   Разделено из монолитного app.js (3.9): CSV, деньги, парсинг вставки,
   слияние строк, форматирование. УМД-модуль — работает и в Node, и в браузере.
   ===================================================================== */
'use strict';

(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.KPUtil = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  // parseNum — из ядра (core.js), если доступно; иначе локальный аналог.
  function parseNum(v) {
    if (typeof module !== 'undefined' && module.exports) {
      try { return require('../renderer/core.js').parseNum(v); } catch (e) { /* ниже */ }
    }
    if (typeof self !== 'undefined' && self.KPCore && typeof self.KPCore.parseNum === 'function') {
      return self.KPCore.parseNum(v);
    }
    const s = String(v == null ? '' : v).replace(/\s+/g, ' ').trim();
    if (!s) return NaN;
    let neg = false;
    let t = s.replace(/^-/, () => { neg = true; return ''; });
    t = t.replace(/₽/g, '').replace(/\s/g, '');
    if (!t) return NaN;
    let n;
    if (t.indexOf(',') >= 0 && t.indexOf('.') < 0) n = parseFloat(t.replace(/,/g, '.'));
    else if (t.indexOf('.') >= 0) n = parseFloat(t.replace(/,/g, '.'));
    else n = parseFloat(t);
    if (!Number.isFinite(n)) return NaN;
    return neg ? -n : n;
  }

  function isNumLike(v) {
    const s = String(v == null ? '' : v).trim();
    if (!s) return false;
    return /^[\d\s.,]+(?:\s₽)?$/.test(s) && !Number.isNaN(parseNum(s));
  }

  function uid() {
    let seq = uid._seq || 0;
    seq += 1;
    uid._seq = seq;
    return 'i' + Date.now().toString(36) + seq.toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function todayISO() {
    const d = new Date();
    const p = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  function isoToRu(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return m ? m[3] + '.' + m[2] + '.' + m[1] : (iso || '');
  }

  function oneLine(s) { return String(s == null ? '' : s).replace(/[\t\r\n]+/g, ' ').replace(/\s+/g, ' ').trim(); }

  function plainMoney(cents) { return (Math.round(cents) / 100).toFixed(2).replace('.', ','); }

  function csvCell(v) {
    const s = String(v == null ? '' : v);
    return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function toCsv(rows) { return '\uFEFF' + rows.map(r => r.map(csvCell).join(';')).join('\r\n'); }

  function isBlankRow(r) { return !(r.name || '').trim() && !(r.qty || '').trim() && !(r.unit || '').trim() && !(r.price || '').trim(); }

  function mergeRows(existing, incoming) {
    const rows = existing.slice();
    let merged = 0;
    for (const r of incoming) {
      const key = (r.name || '').trim().toLowerCase() + '|' + parseNum(r.price);
      const found = rows.find(x => (x.name || '').trim().toLowerCase() + '|' + parseNum(x.price) === key);
      if (found) {
        if (!found.priceKind && r.priceKind) found.priceKind = r.priceKind;
        found.qty = String(parseNum(found.qty) + parseNum(r.qty));
        if (found.sum !== '' && r.sum !== '') found.sum = String(parseNum(found.sum) + parseNum(r.sum));
        merged += 1;
      } else {
        rows.push(r);
      }
    }
    return { rows, merged };
  }

  /* парсинг вставленного текста/таблицы из Excel/PDF в строки позиций */
  function parsePasted(text) {
    const lines = String(text || '').replace(/\r\n?/g, '\n').split('\n').filter(l => l.trim() !== '');
    const split = line => {
      if (line.indexOf('\t') >= 0) return line.split('\t');
      if (line.indexOf(';') >= 0) return line.split(';');
      if (line.indexOf(',') >= 0) return line.split(',');
      if (line.indexOf('|') >= 0) return line.split('|');
      if (line.indexOf('.') >= 0 && /[.,]\s/.test(line)) return line.split(/\s[.,]\s/);
      return line.split(/\s{2,}|;/);
    };
    let table = lines.map(split);
    const out = [];
    let skipped = 0;
    if (!table.length) return { rows: out, skipped };

    let headIdx = -1;
    for (let i = 0; i < table.length; i++) {
      const h = table[i].map(c => c.toLowerCase().trim());
      if (h.some(c => /наименован|товар|позици/.test(c)) &&
          (h.some(c => /кол-?во|количеств/.test(c)) || h.some(c => /цена|стоимост/.test(c)))) {
        headIdx = i;
        break;
      }
    }
    if (headIdx >= 0 && table[headIdx].length >= 2 && /^(№|n|#)$/i.test(table[headIdx][0].trim())) {
      table = table.map(cols => cols.slice(1));
    }

    let head, hasHeader = false;
    let idx = { name: 0, qty: 1, unit: 2, price: 3 };
    if (headIdx >= 0) {
      head = table[headIdx].map(c => c.toLowerCase().trim());
      hasHeader = true;
      table = table.slice(headIdx + 1);
    } else {
      head = table[0].map(c => c.toLowerCase().trim());
      hasHeader = head.some(c => /наименован|товар|позици|кол-?во|количеств|цена|ед\.?\s*изм|единиц/.test(c));
    }
    if (hasHeader) {
      idx = { name: -1, qty: -1, unit: -1, price: -1 };
      head.forEach((c, i) => {
        if (idx.name < 0 && /наименован|товар|позици|описан/.test(c)) idx.name = i;
        else if (idx.qty < 0 && /кол-?во|количеств|^кол\.?$/.test(c)) idx.qty = i;
        else if (idx.unit < 0 && /ед\.?\s*изм|единиц|^ед\.?$/.test(c)) idx.unit = i;
        else if (idx.price < 0 && /цена|за\s*ед|стоимост/.test(c)) idx.price = i;
      });
      if (idx.name < 0) idx.name = 0;
      table = table.slice(0);
    }

    for (const cols of table) {
      let cells = cols.map(c => c.trim());
      if (!hasHeader && cells.length >= 5 && /^\d{1,4}$/.test(cells[0])) cells = cells.slice(1);
      if (cells.length < 2) { skipped += 1; continue; }
      if (/^(итог|всего|итоговая|итоговая сумма|в сумме|суммарно|общая|подпись)/i.test(cells.join(' '))) { skipped += 1; continue; }
      let name = cells[idx.name] || '';
      let qty = '', unit = '', price = '';
      if (hasHeader && idx.qty >= 0 && idx.price >= 0) {
        qty = cells[idx.qty] || '';
        unit = idx.unit >= 0 ? (cells[idx.unit] || '') : '';
        price = cells[idx.price] || '';
      } else {
        const rest = cells.slice(1);
        const numIdx = [];
        rest.forEach((c, i) => { if (isNumLike(c)) numIdx.push(i); });
        if (!numIdx.length) { skipped += 1; continue; }
        qty = rest[numIdx[0]];
        price = rest[numIdx[numIdx.length - 1]];
        const unitCand = rest.slice(numIdx[0] + 1, numIdx[numIdx.length - 1]).find(c => c && !isNumLike(c));
        if (unitCand) unit = unitCand;
      }
      if (!name || !isNumLike(price)) { skipped += 1; continue; }
      if (!isNumLike(qty)) qty = '1';
      out.push({ name, qty: String(parseNum(qty)), unit, price: String(parseNum(price)), category: '' });
    }
    return { rows: out, skipped };
  }

  return {
    uid, esc, todayISO, isoToRu, oneLine, plainMoney,
    csvCell, toCsv, isBlankRow, mergeRows, parsePasted,
    parseNum, isNumLike,
  };
});
````

## File: src/login-preload.js
````javascript
/* =====================================================================
   Preload окна входа в DeepSeek.
   Открывает chat.deepseek.com, добавляет кнопку «Готово — войти»,
   нажатие которой передаёт в главный процесс userToken из localStorage.
   Cookie считываются в главном процессе через session (включая HttpOnly).
   ===================================================================== */
const { ipcRenderer } = require('electron');

let btn = null;

function ensureButton() {
  if (btn && btn.isConnected) return;
  const host = document.body || document.documentElement;
  if (!host) return;
  btn = document.createElement('button');
  btn.textContent = 'Готово — войти в приложение';
  btn.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483647;' +
    'padding:10px 18px;font-size:14px;font-weight:bold;color:#fff;cursor:pointer;' +
    'border:1px solid #4a90d9;border-radius:8px;background:#2b6cb0;box-shadow:0 2px 8px rgba(0,0,0,.25);';
  btn.addEventListener('click', () => {
    let token = '';
    try { token = (localStorage.getItem('userToken') || '').trim(); } catch (e) { /* нет доступа */ }
    btn.disabled = true;
    btn.textContent = 'Вход…';
    ipcRenderer.send('ai-login-finish', token);
  });
  host.appendChild(btn);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', ensureButton);
} else {
  ensureButton();
}
// SPA может перерисовывать body — кнопку восстанавливаем, если её стерли
setInterval(ensureButton, 1000);
````

## File: src/ocr.js
````javascript
// OCR модуль — распознавание текста на изображениях через Tesseract.js.
// Работает полностью локально, без интернета: ядро (wasm) и языковые данные
// хранятся в assets/ocr. Используется из основного процесса Electron.
//
// Оптимизация памяти: worker создаётся лениво (по первому вызову) и
// **автоматически завершается** через ИДЛЕ секунд бездействия. Wasm-ядро
// и языковые данные занимают десятки МБ ОЗУ — при сворачивании worker
// память полностью освобождается. При повторном вызове worker создаётся
// заново (~0.5–1.5 с), что оправдано, если OCR используется редко.
'use strict';

const path = require('path');
const { createWorker } = require('tesseract.js');

const IDLE_MS = 60 * 1000; // завершаем worker, если 60 с не было распознавания

let workerPromise = null;
let idleTimer = null;

function ocrAssetsDir() {
  // assets/ocr лежит рядом с main.js: src/ -> ../assets/ocr
  return path.join(__dirname, '..', 'assets', 'ocr');
}

function clearIdle() {
  if (idleTimer) {
    clearTimeout(idleTimer);
    idleTimer = null;
  }
}

// Запустить таймер бездействия: через IDLE_MS освободить worker.
function armIdle() {
  clearIdle();
  idleTimer = setTimeout(() => { terminateWorker(); }, IDLE_MS);
  // не держи процесс из-за таймера: timer не удерживает EventLoop, но
  // в Electron-основном-процессе он живёт всё время жизни приложения.
}

async function getWorker() {
  if (!workerPromise) {
    workerPromise = createWorker(['rus', 'eng'], 1, {
      corePath: path.join(ocrAssetsDir(), 'core'),
      langPath: path.join(ocrAssetsDir(), 'lang'),
      // несжимаемая кэшировка не нужна; убираем кеширование, чтобы не писать в userData
      cacheMethod: 'none',
      logger: () => {},
    });
  }
  armIdle();
  return workerPromise;
}

// Распознать текст на изображении. Возвращает { text, confidence }.
async function recognizeImage(imageBuffer) {
  const worker = await getWorker();
  // Tesseract.js может принять Buffer или data URL; для Buffer без dataURL
  // передадим как есть — worker умеет читать Buffer.
  const { data } = await worker.recognize(imageBuffer, {}, {
    text: true,
    blocks: false,
  });
  armIdle(); // продлеваем «активность» после распознавания
  return { text: data.text || '', confidence: data.confidence || 0 };
}

async function terminateWorker() {
  clearIdle();
  if (workerPromise) {
    const w = workerPromise;
    workerPromise = null;
    try {
      const worker = await w;
      await worker.terminate();
    } catch (_) { /* ignore */ }
  }
}

module.exports = { recognizeImage, terminateWorker, getWorker };
````

## File: tests/deepseek.test.js
````javascript
/* Тесты чистых функций клиента DeepSeek web-API (без сети). */
const assert = require('assert');
const {
  BASE_URL, COMPLETION_PATH, APP_VERSION, WASM_CDN,
  messagesToPrompt, normalizeToken, cookieHeaderFromArray, extractJson, parseSse, baseHeaders,
} = require('../src/deepseek.js');

let pass = 0;
function ok(name, cond) {
  assert.ok(cond, name);
  pass++;
  console.log('ok ' + name);
}

/* константы */
ok('BASE_URL — chat.deepseek.com', BASE_URL === 'https://chat.deepseek.com');
ok('COMPLETION_PATH', COMPLETION_PATH === '/api/v0/chat/completion');
ok('APP_VERSION задан', typeof APP_VERSION === 'string' && APP_VERSION.length > 0);
ok('WASM_CDN', String(WASM_CDN).includes('sha3_wasm_bg'));

/* messagesToPrompt */
const prompt = messagesToPrompt([
  { role: 'system', content: 'Ты помощник' },
  { role: 'user', content: 'Счёт № 8628' },
  { role: 'assistant', content: 'Хорошо' },
]);
ok('messagesToPrompt объединяет блоки Role:', prompt.includes('User: Ты помощник'));
ok('messagesToPrompt включает User:', prompt.includes('User: Счёт № 8628'));
ok('messagesToPrompt включает Assistant:', prompt.includes('Assistant: Хорошо'));
ok('messagesToPrompt завершается Assistant:', prompt.trimEnd().endsWith('Assistant:'));
ok('messagesToPrompt для пустого — только Assistant:', messagesToPrompt([]).trim() === 'Assistant:');
ok('messagesToPrompt не ломается на строку', messagesToPrompt('abc').trim() === 'Assistant:');

/* normalizeToken */
ok('normalizeToken обрабатывает undefined', normalizeToken(undefined) === '');
ok('normalizeToken обрабатывает null', normalizeToken(null) === '');
ok('normalizeToken обрабатывает строку', normalizeToken('abc') === 'abc');
ok('normalizeToken обрабатывает число', normalizeToken(123) === '123');

/* cookieHeaderFromArray */
ok('cookieHeaderFromArray: массив cookie', cookieHeaderFromArray([
  { name: 'ds_session_id', value: 'sid' },
  { name: 'ab_test_cookie', value: 'x' },
]) === 'ds_session_id=sid; ab_test_cookie=x');
ok('cookieHeaderFromArray: пустое — бросает', typeof (() => { try { cookieHeaderFromArray(null); } catch (e) { return e.message; } })() === 'string');
ok('cookieHeaderFromArray: нет ds_session_id — бросает', (() => { try { cookieHeaderFromArray([{ name: 'a', value: '1' }]); } catch (e) { return e.message; } })().includes('ds_session_id'));

/* extractJson */
ok('extractJson — чистый объект', JSON.stringify(extractJson('{"a":1}')) === '{"a":1}');
ok('extractJson — с обёрткой', JSON.stringify(extractJson('Вот ответ:\n```json\n{"a":1}\n```')) === '{"a":1}');
ok('extractJson — в тексте', JSON.stringify(extractJson('some text {"b":2} tail')) === '{"b":2}');
ok('extractJson — массив', JSON.stringify(extractJson('[1,2,3]')) === '[1,2,3]');
ok('extractJson — null на бесполезный', extractJson('нет json') === null);
ok('extractJson — null на пустое', extractJson('') === null);

/* parseSse */
const sse = 'data: {"choices":[{"delta":{"content":"привет"}}]}\n\ndata: [DONE]\n\n';
const sseParsed = parseSse(sse);
ok('parseSse выделает delta.content', sseParsed.length === 1 && sseParsed[0].choices[0].delta.content === 'привет');
ok('parseSse пропускает [DONE]', sseParsed.length === 1);
const multi = parseSse('data: {"choices":[{"delta":{"content":"а"}}]}\n\ndata: {"choices":[{"delta":{"content":"б"}}]}\n\n');
ok('parseSse объединяет несколько chunks', multi.length === 2 && multi[1].choices[0].delta.content === 'б');
ok('parseSse на пустом — пустой массив', parseSse('').length === 0);

/* baseHeaders */
const h = baseHeaders('cookie-val', 'token-val');
ok('baseHeaders — Cookie', h.Cookie === 'cookie-val');
ok('baseHeaders — Authorization', h.Authorization === 'Bearer token-val');
ok('baseHeaders — Content-Type', h['Content-Type'] === 'application/json');
ok('baseHeaders — Origin', h.Origin === BASE_URL);

console.log('\n' + pass + ' тестов');
if (pass < 25) { console.error('FAIL'); process.exit(1); }
````

## File: .gitignore
````
node_modules/
dist/
*.log
.DS_Store
````

## File: tests/ids.js
````javascript
const fs = require('fs');
const { JSDOM } = require('jsdom');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '../src/renderer/index.html'), 'utf8');
const dom = new JSDOM(html);
const doc = dom.window.document;
const ids = Array.from(doc.querySelectorAll('[id]')).map(e => e.id);
const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
console.log('elements with id:', ids.length, 'duplicates:', JSON.stringify(dup));

// скрипты теперь во внешних файлах — складываем все для проверки ссылок на $('#id')
const script = [
  fs.readFileSync(path.join(__dirname, '../src/renderer/core.js'), 'utf8'),
  fs.readFileSync(path.join(__dirname, '../src/renderer/doc-css.js'), 'utf8'),
  fs.readFileSync(path.join(__dirname, '../src/renderer/app.js'), 'utf8'),
].join('\n');

const wanted = new Set();
for (const m of script.matchAll(/\$\('#([a-zA-Z0-9_-]+)'(?:\s*\+[^)]*)?\)/g)) wanted.add(m[1]);
for (const m of script.matchAll(/\$\('#([a-zA-Z0-9_-]+)'\s*\+/g)) wanted.add(m[1]);
const missing = [...wanted].filter(id => !ids.includes(id));
console.log('ids referenced by script:', wanted.size, 'missing in markup:', JSON.stringify(missing));

const labels = Array.from(doc.querySelectorAll('label[for]')).map(l => l.getAttribute('for'));
const badLabels = labels.filter(f => !ids.includes(f));
console.log('labels:', labels.length, 'broken:', JSON.stringify(badLabels));

const opens = (html.match(/<(div|section|table|form|details|main|header)\b/g) || []).length;
const closes = (html.match(/<\/(div|section|table|form|details|main|header)>/g) || []).length;
console.log('block tags open/close:', opens, closes);
````

## File: tests/run.js
````javascript
/* Прогон всех тестовых suite: ядро, интерфейс, парсер и правила, функции, разметка. */
const { execFileSync } = require('child_process');
const path = require('path');

const suites = [
  ['core.test.js', 'ядро расчёта'],
  ['ui.test.js', 'интерфейс'],
  ['parser.test.js', 'парсер счёта и правила'],
  ['features.test.js', 'дополнительные функции'],
  ['deepseek.test.js', 'клиент DeepSeek'],
  ['xlsx.test.js', 'парсер xlsx'],
  ['ids.js', 'разметка и id'],
];

let failed = 0;
for (const [file, label] of suites) {
  const p = path.join(__dirname, file);
  try {
    const out = execFileSync(process.execPath, [p], { encoding: 'utf8' });
    const pass = (out.match(/^ok/gm) || []).length;
    console.log('PASS  ' + label + ' (' + file + '): ' + pass + ' тестов');
  } catch (e) {
    failed++;
    console.log('FAIL  ' + label + ' (' + file + ')');
    const out = (e.stdout || '') + (e.stderr || '');
    console.log(out.split('\n').slice(-25).join('\n'));
  }
}

console.log(failed ? '\nЕСТЬ ОШИБКИ: ' + failed + ' suite провалено' : '\nВСЕ TEST-SUITE ПРОХОДЯТ');
process.exit(failed ? 1 : 0);
````

## File: tests/xlsx.test.js
````javascript
/* Тесты парсера .xlsx (readXlsx/parseSheet/parseSharedStrings/readZip)
   из src/main.js — чистые функции, без Electron.
   Используем сгенерированные в памяти xlsx-файлы (как пишет Excel). */
const assert = require('assert');
const zlib = require('zlib');
const fs = require('fs');
const os = require('os');
const path = require('path');

const TMP = path.join(os.tmpdir(), 'kpflw-xlsx-test');
fs.mkdirSync(TMP, { recursive: true });

// Вырезаем нужные функции из main.js и запускаем их как модуль
const src = fs.readFileSync(path.join(__dirname, '../src/main.js'), 'utf8');
const start = src.indexOf('function readZip');
const end = src.lastIndexOf('ipcMain.handle');
const code = src.slice(start, end);
const { readXlsx, parseSheet, parseSharedStrings } = new Function('zlib', 'fs', 'path', code + '\nreturn { readXlsx, parseSheet, parseSharedStrings };')(zlib, fs, path);

/* ---- генератор zip/xlsx (то же, что Excel записывает) ---- */
function crc32(buf) {
  let c, crc = 0xffffffff;
  const table = [];
  for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; table[n] = c; }
  for (let i = 0; i < buf.length; i++) crc = table[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}
function makeZip(files) {
  const parts = []; const central = []; let offset = 0;
  for (const [name, content] of files) {
    const comp = zlib.deflateRawSync(content);
    const nameBuf = Buffer.from(name, 'utf8');
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4); local.writeUInt16LE(0x0800, 6); local.writeUInt16LE(8, 8);
    local.writeUInt16LE(0, 10); local.writeUInt16LE(0, 12);
    local.writeUInt32LE(crc32(content), 14);
    local.writeUInt32LE(comp.length, 18); local.writeUInt32LE(content.length, 22);
    local.writeUInt16LE(nameBuf.length, 26); local.writeUInt16LE(0, 28);
    parts.push(local, nameBuf, comp);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0);
    cen.writeUInt16LE(20, 4); cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0x0800, 8); cen.writeUInt16LE(8, 10);
    cen.writeUInt16LE(0, 12); cen.writeUInt16LE(0, 14);
    cen.writeUInt32LE(crc32(content), 16);
    cen.writeUInt32LE(comp.length, 20); cen.writeUInt32LE(content.length, 24);
    cen.writeUInt16LE(nameBuf.length, 28); cen.writeUInt16LE(0, 30); cen.writeUInt16LE(0, 32);
    cen.writeUInt16LE(0, 34); cen.writeUInt16LE(0, 36);
    cen.writeUInt32LE(offset, 42);
    central.push(cen, nameBuf);
    offset += local.length + nameBuf.length + comp.length;
  }
  const cdSize = central.reduce((s, b) => s + b.length, 0);
  const endBuf = Buffer.alloc(22);
  endBuf.writeUInt32LE(0x06054b50, 0);
  endBuf.writeUInt16LE(files.length, 8); endBuf.writeUInt16LE(files.length, 10);
  endBuf.writeUInt32LE(cdSize, 12); endBuf.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, ...central, endBuf]);
}
function makeXlsx(sheetXml, sharedStrings) {
  const ssXml = sharedStrings && sharedStrings.length
    ? '<?xml version="1.0"?><sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="' + sharedStrings.length + '" uniqueCount="' + sharedStrings.length + '">' +
      sharedStrings.map(s => '<si><t>' + s + '</t></si>').join('') + '</sst>'
    : '<?xml version="1.0"?><sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"/>';
  return makeZip([
    ['[Content_Types].xml', '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/></Types>'],
    ['xl/workbook.xml', '<?xml version="1.0"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheets><sheet name="Лист1" sheetId="1" r:id="rId1" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"/></sheets></workbook>'],
    ['xl/sharedStrings.xml', ssXml],
    ['xl/worksheets/sheet1.xml', sheetXml],
  ]);
}

let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok', n, '-', name); };

t('xlsx: читает строки с shared strings и числами', () => {
  fs.writeFileSync(TMP + '/test-a.xlsx', makeXlsx(
    '<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>' +
    '<row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c><c r="C1" t="s"><v>2</v></c></row>' +
    '<row r="2"><c r="A2" t="s"><v>3</v></c><c r="B2"><v>12</v></c><c r="C2"><v>980</v></c></row>' +
    '</sheetData></worksheet>',
    ['Наименование', 'Кол-во', 'Цена', 'Воздуховод круглый Ø315 L=1000', 'шт.']
  ));
  const rows = readXlsx(TMP + '/test-a.xlsx');
  assert.strictEqual(rows.length, 2);
  assert.deepStrictEqual(rows[0], ['Наименование', 'Кол-во', 'Цена']);
  assert.deepStrictEqual(rows[1], ['Воздуховод круглый Ø315 L=1000', '12', '980']);
});

t('xlsx: самозакрывающиеся пустые ячейки не сдвигают столбцы', () => {
  // реальный Excel записывает пустые ячейки как <c r="B1"/> — они не должны
  // «съедать» следующую ячейку
  const sheetXml = '<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>' +
    '<row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1"/><c r="C1" t="s"><v>1</v></c><c r="D1"><v>980</v></c></row>' +
    '<row r="2"><c r="A2" t="s"><v>2</v></c><c r="B2"/><c r="C2" t="s"><v>1</v></c><c r="D2"><v>1450</v></c></row>' +
    '</sheetData></worksheet>';
  fs.writeFileSync(TMP + '/test-b.xlsx', makeXlsx(sheetXml, ['Воздуховод круглый Ø315', 'шт.', 'Отвод круглый Ø315 90°']));
  const rows = readXlsx(TMP + '/test-b.xlsx');
  assert.strictEqual(rows.length, 2);
  assert.strictEqual(rows[0][0], 'Воздуховод круглый Ø315');
  assert.strictEqual(rows[0][1], '', 'пустая ячейка B1 не должна сдвигать');
  assert.strictEqual(rows[0][2], 'шт.', 'C1 на месте');
  assert.strictEqual(rows[0][3], '980', 'D1 на месте');
  assert.strictEqual(rows[1][0], 'Отвод круглый Ø315 90°');
  assert.strictEqual(rows[1][2], 'шт.');
  assert.strictEqual(rows[1][3], '1450');
});

t('xlsx: формулы — берётся результат <v>', () => {
  const sheetXml = '<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>' +
    '<row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1"><v>12</v></c><c r="C1"><f>B1*10</f><v>120</v></c></row>' +
    '</sheetData></worksheet>';
  fs.writeFileSync(TMP + '/test-c.xlsx', makeXlsx(sheetXml, ['Воздуховод круглый Ø315']));
  const rows = readXlsx(TMP + '/test-c.xlsx');
  assert.strictEqual(rows[0][2], '120');
});

t('xlsx: inline strings', () => {
  const sheetXml = '<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>' +
    '<row r="1"><c r="A1" t="inlineStr"><is><t>Воздуховод круглый Ø315</t></is></c></row>' +
    '</sheetData></worksheet>';
  fs.writeFileSync(TMP + '/test-d.xlsx', makeXlsx(sheetXml, []));
  const rows = readXlsx(TMP + '/test-d.xlsx');
  assert.strictEqual(rows[0][0], 'Воздуховод круглый Ø315');
});

t('xlsx: несколько листов — читается первый', () => {
  const sheet1 = '<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c></row></sheetData></worksheet>';
  const sheet2 = '<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c></row></sheetData></worksheet>';
  const buf = makeZip([
    ['[Content_Types].xml', '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/></Types>'],
    ['xl/workbook.xml', '<?xml version="1.0"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheets><sheet name="Лист1" sheetId="1" r:id="rId1" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"/></sheets></workbook>'],
    ['xl/sharedStrings.xml', '<?xml version="1.0"?><sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><si><t>Воздуховод</t></si></sst>'],
    ['xl/worksheets/sheet1.xml', sheet1],
    ['xl/worksheets/sheet2.xml', sheet2],
  ]);
  fs.writeFileSync(TMP + '/test-e.xlsx', buf);
  const rows = readXlsx(TMP + '/test-e.xlsx');
  assert.strictEqual(rows[0][0], 'Воздуховод');
});

t('xlsx: rich text shared string — собирается текст', () => {
  const rows = parseSharedStrings('<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><si><t>Воздуховод </t><t>круглый Ø315</t></si></sst>');
  assert.strictEqual(rows[0], 'Воздуховод круглый Ø315');
});

t('xlsx: все листы читаются (позиции на втором листе)', () => {
  const sheet1 = '<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c></row></sheetData></worksheet>';
  const sheet2 = '<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1"><v>12</v></c></row></sheetData></worksheet>';
  const buf = makeZip([
    ['[Content_Types].xml', '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/></Types>'],
    ['xl/workbook.xml', '<?xml version="1.0"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheets><sheet name="Лист1" sheetId="1" r:id="rId1" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"/><sheet name="Лист2" sheetId="2" r:id="rId2" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"/></sheets></workbook>'],
    ['xl/sharedStrings.xml', '<?xml version="1.0"?><sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><si><t>Воздуховод круглый Ø315</t></si><si><t>шт.</t></si></sst>'],
    ['xl/worksheets/sheet1.xml', sheet1],
    ['xl/worksheets/sheet2.xml', sheet2],
  ]);
  fs.writeFileSync(TMP + '/test-f.xlsx', buf);
  const rows = readXlsx(TMP + '/test-f.xlsx');
  assert.strictEqual(rows.length, 2, 'строки из обоих листов: ' + JSON.stringify(rows));
  assert.strictEqual(rows[0][0], 'Воздуховод круглый Ø315');
  assert.strictEqual(rows[1][0], 'Воздуховод круглый Ø315');
  assert.strictEqual(rows[1][1], '12', 'число со второго листа');
});

console.log('\nALL XLSX PARSER TESTS PASSED (' + n + ')');
````

## File: src/deepseek.js
````javascript
/* =====================================================================
   Клиент DeepSeek (бесплатный, через web-API chat.deepseek.com).
   Встроен в приложение напрямую — без отдельного прокси-сервера.

   Протокол (эмулирует deepseek-free-api / Ametist298):
   1. Авторизация: cookie + Bearer-токен (userToken из localStorage).
   2. Создание сессии: POST /api/v0/chat_session/create.
   3. Proof-of-Work: POST /api/v0/chat/create_pow_challenge → решаем
      SHA3-WASM → base64-ответ в заголовке X-DS-PoW-Response.
   4. Completion: POST /api/v0/chat/completion → SSE-стрим.

   Модель по умолчанию: deepseek-reasoner.
   ===================================================================== */
'use strict';

const fs = require('fs');
const path = require('path');
const http = require('http');

const BASE_URL = 'https://chat.deepseek.com';
const COMPLETION_PATH = '/api/v0/chat/completion';
const SESSION_PATH = '/api/v0/chat_session/create';
const POW_PATH = '/api/v0/chat/create_pow_challenge';
const APP_VERSION = '2.0.0';
// 3.7: официальный API DeepSeek (api.deepseek.com) — простой, без PoW/WAF.
const OFFICIAL_BASE_URL = 'https://api.deepseek.com';
const OFFICIAL_COMPLETION_PATH = '/chat/completions';
// WASM-модуль PoW. На сборке скачиваем в assets/deepseek/; при отсутствии
// — качаем из CDN при первом использовании.
const WASM_CDN = 'https://fe-static.deepseek.com/chat/static/sha3_wasm_bg.7b9ca65ddd.wasm';

/* ---------- чистые вспомогательные функции (тестируемые) ---------- */

/* messages OpenAI → промпту DeepSeek (User/Assistant) */
function messagesToPrompt(messages) {
  const list = Array.isArray(messages) ? messages : [];
  return list
    .map((m) => {
      if (!m || typeof m !== 'object') return '';
      const role = m.role === 'assistant' ? 'Assistant' : 'User';
      let content = '';
      if (typeof m.content === 'string') content = m.content;
      else if (Array.isArray(m.content))
        content = m.content.filter((c) => c && c.type === 'text').map((c) => c.text).join('\n');
      return `${role}: ${content}`;
    })
    .filter(Boolean)
    .join('\n\n') + '\n\nAssistant:';
}

/* нормализация токена: может приходить как строка, {"value": "..."}, JSON-строка */
function normalizeToken(inputToken) {
  const token = String(inputToken || '').trim();
  if (!token) return '';
  try {
    const parsed = JSON.parse(token);
    if (typeof parsed === 'string') return parsed.trim();
    if (parsed && typeof parsed.value === 'string') return parsed.value.trim();
  } catch (e) { /* не JSON — оставляем как есть */ }
  return token;
}

/* cookie-массив → заголовок Cookie */
function cookieHeaderFromArray(parsed) {
  if (!Array.isArray(parsed)) throw new Error('Cookie data must be a JSON array.');
  const usable = parsed.filter((cookie) => cookie && cookie.name && 'value' in cookie);
  if (!usable.some((cookie) => cookie.name === 'ds_session_id'))
    throw new Error('Cookie file does not contain ds_session_id.');
  return usable.map((cookie) => `${cookie.name}=${cookie.value}`).join('; ');
}

/* извлечь JSON из текстового ответа модели (маркировка, обёртки и т.п.) */
function extractJson(text) {
  if (!text) return null;
  const s = String(text).trim();
  // 1) чистый JSON
  try { return JSON.parse(s); } catch (e) { /* не чистый */ }
  // 2) JSON в ```json ... ``` или ``` ... ```
  const fence = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) {
    try { return JSON.parse(fence[1].trim()); } catch (e) { /* не parse */ }
  }
  // 3) первый {...} или [...] по порядку
  const start = s.search(/[[{]/);
  if (start >= 0) {
    // найдём парную скобку
    let depth = 0, inStr = false, esc = false, end = -1;
    const open = s[start];
    const close = open === '{' ? '}' : ']';
    for (let i = start; i < s.length; i++) {
      const ch = s[i];
      if (inStr) {
        if (esc) esc = false;
        else if (ch === '\\') esc = true;
        else if (ch === '"') inStr = false;
      } else {
        if (ch === '"') inStr = true;
        else if (ch === open) depth++;
        else if (ch === close) { depth--; if (depth === 0) { end = i; break; } }
      }
    }
    if (end > start) {
      try { return JSON.parse(s.slice(start, end + 1)); } catch (e) { /* не parse */ }
    }
  }
  return null;
}

/* разбор SSE-текста в массив чанков (data: ...) */
function parseSse(text) {
  const out = [];
  for (const line of String(text || '').split('\n')) {
    const t = line.trim();
    if (!t || !t.startsWith('data:')) continue;
    const data = t.slice(5).trim();
    if (data === '[DONE]') continue;
    try { out.push(JSON.parse(data)); } catch (e) { /* игнорируем битые чанки */ }
  }
  return out;
}

/* ---------- SHA3-WASM PoW-solver ---------- */

let wasmSolverPromise = null;

async function loadWasmSolver(wasmPath, cachePath) {
  if (wasmSolverPromise) return wasmSolverPromise;
  wasmSolverPromise = (async () => {
    let wasmBuffer;
    if (wasmPath && fs.existsSync(wasmPath)) {
      wasmBuffer = fs.readFileSync(wasmPath);
    } else {
      // качаем из CDN при отсутствии локального файла
      const res = await fetch(WASM_CDN);
      if (!res.ok) throw new Error(`Failed to load PoW WASM: HTTP ${res.status}`);
      wasmBuffer = Buffer.from(await res.arrayBuffer());
      // кэшируем в пользовательской директории (гарантирована запись)
      try {
        const dir = cachePath ? path.dirname(cachePath) : path.dirname(wasmPath || path.join(process.cwd(), 'deepseek-wasm'));
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'sha3_wasm_bg.wasm'), wasmBuffer);
      } catch (e) { /* кэш невозможен — продолжаем */ }
    }
    const { instance } = await WebAssembly.instantiate(wasmBuffer, { wbg: {} });
    return new DeepSeekHash(instance.exports);
  })();
  return wasmSolverPromise;
}

class DeepSeekHash {
  constructor(wasmInstance) {
    this.wasmInstance = wasmInstance;
    this.offset = 0;
    this.cachedUint8Memory = null;
    this.cachedTextEncoder = new TextEncoder();
  }
  getCachedUint8Memory() {
    if (this.cachedUint8Memory === null || this.cachedUint8Memory.byteLength === 0)
      this.cachedUint8Memory = new Uint8Array(this.wasmInstance.memory.buffer);
    return this.cachedUint8Memory;
  }
  encodeString(text, allocate, reallocate) {
    if (!reallocate) {
      const encoded = this.cachedTextEncoder.encode(text);
      const ptr = allocate(encoded.length, 1) >>> 0;
      this.getCachedUint8Memory().subarray(ptr, ptr + encoded.length).set(encoded);
      this.offset = encoded.length;
      return ptr;
    }
    const strLength = text.length;
    let ptr = allocate(strLength, 1) >>> 0;
    const memory = this.getCachedUint8Memory();
    let asciiLength = 0;
    for (; asciiLength < strLength; asciiLength += 1) {
      const charCode = text.charCodeAt(asciiLength);
      if (charCode > 127) break;
      memory[ptr + asciiLength] = charCode;
    }
    if (asciiLength !== strLength) {
      if (asciiLength > 0) text = text.slice(asciiLength);
      ptr = reallocate(ptr, strLength, asciiLength + text.length * 3, 1) >>> 0;
      const result = this.cachedTextEncoder.encodeInto(
        text,
        this.getCachedUint8Memory().subarray(ptr + asciiLength, ptr + asciiLength + text.length * 3),
      );
      asciiLength += result.written;
      ptr = reallocate(ptr, asciiLength + text.length * 3, asciiLength, 1) >>> 0;
    }
    this.offset = asciiLength;
    return ptr;
  }
  calculateHash(algorithm, challenge, salt, difficulty, expireAt) {
    if (algorithm !== 'DeepSeekHashV1') throw new Error(`Unsupported algorithm: ${algorithm}`);
    const prefix = `${salt}_${expireAt}_`;
    const retptr = this.wasmInstance.__wbindgen_add_to_stack_pointer(-16);
    try {
      const ptr0 = this.encodeString(challenge, this.wasmInstance.__wbindgen_export_0, this.wasmInstance.__wbindgen_export_1);
      const len0 = this.offset;
      const ptr1 = this.encodeString(prefix, this.wasmInstance.__wbindgen_export_0, this.wasmInstance.__wbindgen_export_1);
      const len1 = this.offset;
      this.wasmInstance.wasm_solve(retptr, ptr0, len0, ptr1, len1, difficulty);
      const dataView = new DataView(this.wasmInstance.memory.buffer);
      const status = dataView.getInt32(retptr, true);
      const value = dataView.getFloat64(retptr + 8, true);
      return status === 0 ? undefined : value;
    } finally {
      this.wasmInstance.__wbindgen_add_to_stack_pointer(16);
    }
  }
}

async function solvePow(challenge, wasmPath, cachePath) {
  if (challenge.algorithm !== 'DeepSeekHashV1')
    throw new Error(`Unsupported PoW algorithm: ${challenge.algorithm}`);
  const expireAt = challenge.expire_at ?? challenge.expireAt;
  if (typeof expireAt !== 'number') throw new Error('PoW challenge is missing expire_at.');
  const solver = await loadWasmSolver(wasmPath, cachePath);
  const answer = solver.calculateHash(challenge.algorithm, challenge.challenge, challenge.salt, Number(challenge.difficulty), expireAt);
  if (!Number.isInteger(answer)) throw new Error('PoW solver did not return a valid integer answer.');
  return answer;
}

/* ---------- HTTP-клиент ---------- */

function baseHeaders(cookieHeader, token) {
  const headers = {
    'User-Agent':
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36',
    Accept: '*/*',
    'Accept-Language': 'ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7',
    'Accept-Encoding': 'gzip, deflate, br',
    'Content-Type': 'application/json',
    Origin: BASE_URL,
    Referer: `${BASE_URL}/`,
    Cookie: cookieHeader || '',
    // браузерные Sec-Fetch-* и client-hints: без них CloudFront/WAF DeepSeek
    // отклоняет запрос из Node-fetch как «не браузер»
    'Sec-Fetch-Dest': 'empty',
    'Sec-Fetch-Mode': 'cors',
    'Sec-Fetch-Site': 'same-origin',
    'Sec-Fetch-User': '?1',
    'sec-ch-ua': '"Chromium";v="148", "Google Chrome";v="148", "Not?A_Brand";v="99"',
    'sec-ch-ua-mobile': '?0',
    'sec-ch-ua-platform': '"macOS"',
    'X-App-Version': APP_VERSION,
    'x-client-platform': 'web',
    'x-client-version': APP_VERSION,
    'x-client-locale': 'ru',
    'x-client-timezone-offset': String(-new Date().getTimezoneOffset() * 60),
  };
  const tok = normalizeToken(token);
  if (tok) headers.Authorization = `Bearer ${tok}`;
  return headers;
}

/* 3.7: официальный API DeepSeek — POST /chat/completions с Bearer apiKey.
   Stream-режим: SSE (stream=true) или обычный JSON при stream=false.
   onText(text) — по частям. Возвращает полный текст. */
async function completeOfficial({ apiKey, prompt, modelType = 'deepseek-chat', onText = null, stream = true, transport = null }) {
  const doFetch = transport || ((url, opts) => fetch(url, opts));
  const body = {
    model: modelType,
    messages: [{ role: 'user', content: prompt }],
    stream,
  };
  const res = await doFetch(`${OFFICIAL_BASE_URL}${OFFICIAL_COMPLETION_PATH}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  let json;
  try { json = JSON.parse(text); } catch (e) {
    throw new Error(`Expected JSON from DeepSeek official API, got HTTP ${res.status}: ${text.slice(0, 200)}`);
  }
  if (res.status === 401 || res.status === 403) {
    const err = new Error('Неверный или отсутствующий API-ключ DeepSeek (официальный API).');
    err.isAuthError = true;
    throw err;
  }
  if (!res.ok) {
    throw new Error(`DeepSeek official API error: HTTP ${res.status}, ${JSON.stringify(json).slice(0, 200)}`);
  }
  if (json.error) {
    const err = new Error(`DeepSeek official API error: ${json.error.message || JSON.stringify(json.error)}`);
    err.isAuthError = json.error.code === 'authentication_error';
    throw err;
  }
  if (stream && json.choices && json.choices[0] && json.choices[0].delta) {
    // упакованный SSE: данные уже разобраны fetch-ом, но тут — JSON, читаем content
    let full = '';
    const delta = json.choices[0].delta && json.choices[0].delta.content;
    if (delta) { full += delta; if (onText) onText(delta); }
    return full;
  }
  const full = (json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content) || '';
  if (onText) onText(full);
  return full;
}

class DeepSeekClient {
  constructor({ cookieHeader, token, wasmPath, cachePath = null, debug = false, transport = null }) {
    this.cookieHeader = cookieHeader || '';
    this.token = normalizeToken(token || '');
    this.wasmPath = wasmPath || null;
    this.cachePath = cachePath || null;
    this.debug = debug;
    // transport: функция request(url, {method, headers, body}) → { status, ok, text(), headers }
    // По умолчанию — global fetch. В Electron-приложении передаётся
    // transport через Chromium-сетевой стек (net) — это даёт browser TLS
    // fingerprint и пропускает CloudFront/WAF, блокирующий Node-fetch.
    this.transport = transport || ((url, opts) => fetch(url, opts));
  }

  _headers() { return baseHeaders(this.cookieHeader, this.token); }

  async _request(reqPath, { method = 'GET', body } = {}) {
    const res = await this.transport(`${BASE_URL}${reqPath}`, {
      method,
      headers: this._headers(),
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const text = await res.text();
    // CloudFront/WAF иногда блокирует запрос ещё до DeepSeek
    if (res.status === 403 && /CloudFront|request could not be satisfied|AccessDenied/i.test(text)) {
      const err = new Error('Запрос к DeepSeek отклонён защитой (CloudFront/WAF). Проверьте, что авторизация корректна и возможно потребуется перезалогиниться.');
      err.isCloudFrontBlock = true;
      throw err;
    }
    let json;
    try { json = JSON.parse(text); } catch (e) {
      if (res.status === 401 || res.status === 403) {
        const err = new Error(`Auth required: HTTP ${res.status}`);
        err.isAuthError = true;
        throw err;
      }
      throw new Error(`Expected JSON from ${reqPath}, got HTTP ${res.status}: ${text.slice(0, 180)}`);
    }
    if (res.status === 401 || res.status === 403 || (json && (json.code === 40002 || json.code === 40003))) {
      const err = new Error(`Auth required: code ${json && json.code}`);
      err.isAuthError = true;
      throw err;
    }
    if (!res.ok || (json.code !== undefined && json.code !== 0))
      throw new Error(`DeepSeek API error at ${reqPath}: HTTP ${res.status}, code ${json.code}, msg ${json.msg || ''}`);
    return json;
  }

  async createSession() {
    const json = await this._request(SESSION_PATH, { method: 'POST', body: {} });
    const session = json && json.data && json.data.biz_data && json.data.biz_data.chat_session;
    if (!session || !session.id)
      throw new Error(`Cannot read chat session id: ${JSON.stringify(json).slice(0, 300)}`);
    return session.id;
  }

  async createPowHeader(targetPath) {
    const json = await this._request(POW_PATH, { method: 'POST', body: { target_path: targetPath } });
    const challenge = json && json.data && json.data.biz_data && json.data.biz_data.challenge;
    if (!challenge) throw new Error(`Cannot read PoW challenge: ${JSON.stringify(json).slice(0, 300)}`);
    const answer = await solvePow(challenge, this.wasmPath, this.cachePath);
    const payload = {
      algorithm: challenge.algorithm,
      challenge: challenge.challenge,
      salt: challenge.salt,
      answer,
      signature: challenge.signature,
      target_path: targetPath,
    };
    return Buffer.from(JSON.stringify(payload), 'utf8').toString('base64');
  }

  /* вызов модели. onText(text) — по частям (SSE). Возвращает полный текст. */
  async complete({ prompt, modelType = 'deepseek-reasoner', onText = null, thinkingEnabled = false, searchEnabled = false }) {
    const sessionId = await this.createSession();
    const pow = await this.createPowHeader(COMPLETION_PATH);
    const body = {
      chat_session_id: sessionId,
      parent_message_id: null,
      model_type: modelType,
      preempt: false,
      prompt,
      ref_file_ids: [],
      thinking_enabled: thinkingEnabled,
      search_enabled: searchEnabled,
    };
    const res = await this.transport(`${BASE_URL}${COMPLETION_PATH}`, {
      method: 'POST',
      headers: { ...this._headers(), Accept: 'text/event-stream', 'X-DS-PoW-Response': pow },
      body: JSON.stringify(body),
    });
    const contentType = String((res.headers && res.headers.get && res.headers.get('content-type')) || '');
    if (!res.ok || !contentType.includes('text/event-stream')) {
      const text = await res.text();
      if (res.status === 403 && /CloudFront|request could not be satisfied|AccessDenied/i.test(text)) {
        const err = new Error('Запрос к DeepSeek отклонён защитой (CloudFront/WAF). Проверьте авторизацию или перезалогиньтесь.');
        err.isCloudFrontBlock = true;
        throw err;
      }
      if (res.status === 401 || res.status === 403) {
        const err = new Error('Auth required during completion');
        err.isAuthError = true;
        throw err;
      }
      throw new Error(`Completion failed: HTTP ${res.status}: ${text.slice(0, 1000)}`);
    }
    let full = '';
    let buffer = '';
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const parts = buffer.split('\n');
      buffer = parts.pop();
      for (const part of parts) {
        const t = part.trim();
        if (!t || !t.startsWith('data:')) continue;
        const data = t.slice(5).trim();
        if (data === '[DONE]') continue;
        try {
          const chunk = JSON.parse(data);
          const delta = chunk.choices && chunk.choices[0] && chunk.choices[0].delta && chunk.choices[0].delta.content;
          if (delta) {
            full += delta;
            if (onText) onText(delta);
          }
        } catch (e) { /* игнорируем битые чанки */ }
      }
    }
    return full;
  }
}

module.exports = {
  BASE_URL,
  COMPLETION_PATH,
  APP_VERSION,
  WASM_CDN,
  DeepSeekClient,
  completeOfficial,
  DeepSeekHash,
  messagesToPrompt,
  normalizeToken,
  cookieHeaderFromArray,
  extractJson,
  parseSse,
  solvePow,
  loadWasmSolver,
  baseHeaders,
};
````

## File: README.md
````markdown
# Помощник по КП

Настольное приложение для составления коммерческих предложений (КП): ввод
счетов от разных поставщиков, расчёт с наценками и НДС, шаблоны условий
поставки и оплаты, профили «от кого», реестр КП, загрузка позиций из файлов
Excel, разбор счетов из текстовых PDF, живой промежуточный итог, выгрузка
позиций и реестра в CSV.

## Возможности

- Ввод нескольких счетов от разных поставщиков.
- Перед началом — три вопроса: покупатель, условия поставки, условия оплаты.
- Наценка на счёт: **ползунок** — задаётся на каждом счёте отдельно после
  загрузки PDF (и в шапке счёта); «Компания Приоритет» — без наценки. Порог
  150 000 ₽ — пересчёт один раз на глобальную наценку-замену. НДС 22% из суммы с НДС.
- Объединённый список позиций: сортировка по категориям и размеру, сквозная
  нумерация.
- Формат A4: заголовок, банковские реквизиты, таблица с зелёным заголовком,
  условия, итог и сумма прописью, подписи.
- Разбор счёта из текста: текстовые PDF вставляются текстом, а фото и сканы
  распознаёт нейросеть Tesseract.js (**работает локально, без интернета**):
  кнопка «Распознать фото» в окне разбора счёта.
- Загрузка позиций из файлов Excel (.xlsx, .csv) кнопкой «Загрузить Excel»
  в шапке счёта, а также вставка таблицы из Excel (Ctrl+V).
- Защита от ошибок при разборе: подписи (директор/президент/зам/бухгалтер)
  и итоговые строки не попадают в позиции; не распознанные строки со списком
  показываются в PDF-разборе; проверка «кол-во × цена = сумма» с ⚠ в строке.
- Одинаковые позиции внутри одного счёта **складываются** по количеству;
  если такая же позиция (наименование + кол-во + цена) есть в другом счёте,
  в КП её берут из одного и дают предупреждение в проверке.
- Живой промежуточный итог (позиции, итого с НДС, НДС) — пересчитывается
  при редактировании, без нажатия «Сформировать КП».
- Реестр КП, шаблоны условий, профили поставщиков, настройка наценок/порога/НДС.
- Экспорт позиций и реестра в CSV, ссылка на реестр в Google Sheets.
- Портативная Windows-версия: не требует установки, данные хранятся в
  файле рядом с программой.

## Разработка

```bash
npm install
npm start          # запуск приложения (разработка)
npm test           # тесты: ядро, интерфейс, парсер, функции, разметка
```

Структура:

```
src/main.js             основной процесс (окно, файлы, PDF, IPC)
src/preload.js          мост между интерфейсом и основным процессом
src/renderer/           интерфейс (index.html, core.js — ядро расчёта,
                        app.js — интерфейс, styles.css, doc.css)
tests/                  тестовые suite
build/icon.png         иконка приложения
```

## Сборка портативной версии (Windows)

Сборка происходит на GitHub Actions (`.github/workflows/build.yml`): каждый
пуш в ветку собирает `КП-Помощник-<версия>-portable.exe` и публикует его в
GitHub Releases (с автоматическим рассмотрением при необходимости).

Локально (на Windows с Node.js):

```bat
npm install
npm run portable
```

Файл `dist/КП-Помощник-1.0.0-portable.exe` — самодостаточный портативный
исполняемый файл: не требует установки, распаковывается во временную
папку при запуске. Данные (черновики, реестр, шаблоны, профили, настройки)
хранятся в папке данных пользователя — `%APPDATA%/kpflw-assistant` — и
не теряются между запусками; для переноса на другой компьютер достаточно
скопировать папку.

## Данные

Все данные приложения (черновики, реестр, шаблоны условий, профили,
настройки, последний номер КП) хранятся в одном файле `store.json` в
папке данных. Для переноса на другой компьютер скопируйте этот файл.

## Ограничения

- Разбор счёта: текстовые PDF вставляются текстом; фото и сканы распознаются
  нейросетью Tesseract.js локально (кнопка «Распознать фото»). Чёткость фото
  влияет на качество — сверяйте строки в окне разбора.
- Прямая запись в Google Sheets не реализована: реестр выгружается в CSV
  или копируется строкой для вставки.
````

## File: tests/core.test.js
````javascript
const assert = require('assert');
const path = require('path');
// ядро теперь — UMD-модуль, требуется как есть
const api = require(path.join(__dirname, '../src/renderer/core.js'));

const { fmtCents, parseDisplayed, fmtQty, parseNum, isNumLike, markupCents, lineSumCents, vatFromTotalCents,
  toCents, moneyToWords, wordsToInt, detectCategory, isPriority, calculate, priceKindToBase, CATEGORIES } = api;

const NB = '\u00A0';
let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok', n, '-', name); };

t('fmtCents', () => {
  assert.strictEqual(fmtCents(14800000), '148' + NB + '000,00');
  assert.strictEqual(fmtCents(0), '0,00');
  assert.strictEqual(fmtCents(5), '0,05');
  assert.strictEqual(fmtCents(123456789), '1' + NB + '234' + NB + '567,89');
  assert.strictEqual(fmtCents(-12345), '−123,45');
});
t('parseDisplayed', () => {
  assert.strictEqual(parseDisplayed('1' + NB + '234,56'), 123456);
  assert.strictEqual(parseDisplayed('0,05'), 5);
});
t('fmtQty', () => {
  assert.strictEqual(fmtQty(10), '10');
  assert.strictEqual(fmtQty(10.5), '10,5');
  assert.strictEqual(fmtQty(1.3333), '1,333');
});
t('parseNum', () => {
  assert.strictEqual(parseNum('1 234,56'), 1234.56);
  assert.strictEqual(parseNum('1\u00A0234,56'), 1234.56);
  assert.strictEqual(parseNum('980,00'), 980);
  assert.strictEqual(parseNum('1,234.56'), 1234.56);
  assert.strictEqual(parseNum('1.234,56'), 1234.56);
  assert.strictEqual(parseNum('1,234,567'), 1234567);
  assert.strictEqual(parseNum('5 000,00 руб.'), 5000);
  assert.ok(Number.isNaN(parseNum('')));
  assert.ok(isNumLike('12,5'));
  assert.ok(!isNumLike('шт.'));
});
t('markup rounding (half up, no float drift)', () => {
  assert.strictEqual(markupCents(toCents(100.10), 15), 11512); // 115,115 -> 115,12
  assert.strictEqual(markupCents(toCents(100.10), 20), 12012);
  assert.strictEqual(markupCents(toCents(980), 15), 112700);
  assert.strictEqual(markupCents(toCents(85), 15), 9775);
  assert.strictEqual(markupCents(toCents(0.01), 15), 1);
});
t('line sum', () => {
  assert.strictEqual(lineSumCents(11512, 2.5), 28780);
  assert.strictEqual(lineSumCents(11512, 0.6), 6907);
  assert.strictEqual(lineSumCents(10001, 0.5), 5001);
  assert.strictEqual(lineSumCents(5, 0.3), 2); // 1.5 -> 2
});
t('vat 22/122', () => {
  assert.strictEqual(vatFromTotalCents(8048000), 1451279);
  assert.strictEqual(vatFromTotalCents(12200), 2200);
  assert.strictEqual(vatFromTotalCents(61), 11);
  assert.strictEqual(vatFromTotalCents(183), 33);
});
t('sum in words', () => {
  const w = c => moneyToWords(c).text;
  assert.strictEqual(w(100), 'Один рубль 00 копеек');
  assert.strictEqual(w(200), 'Два рубля 00 копеек');
  assert.strictEqual(w(500), 'Пять рублей 00 копеек');
  assert.strictEqual(w(2100), 'Двадцать один рубль 00 копеек');
  assert.strictEqual(w(100000), 'Одна тысяча рублей 00 копеек');
  assert.strictEqual(w(200000), 'Две тысячи рублей 00 копеек');
  assert.strictEqual(w(500000), 'Пять тысяч рублей 00 копеек');
  assert.strictEqual(w(15000000), 'Сто пятьдесят тысяч рублей 00 копеек');
  assert.strictEqual(w(111100), 'Одна тысяча сто одиннадцать рублей 00 копеек');
  assert.strictEqual(w(123456789), 'Один миллион двести тридцать четыре тысячи пятьсот шестьдесят семь рублей 89 копеек');
  assert.strictEqual(w(0), 'Ноль рублей 00 копеек');
  assert.strictEqual(w(8048000), 'Восемьдесят тысяч четыреста восемьдесят рублей 00 копеек');
  assert.strictEqual(w(101), 'Один рубль 01 копейка');
  assert.strictEqual(w(102), 'Один рубль 02 копейки');
  assert.strictEqual(w(105), 'Один рубль 05 копеек');
  assert.strictEqual(w(111), 'Один рубль 11 копеек');
});
t('words round trip', () => {
  for (let i = 0; i < 3000; i++) {
    const c = Math.floor(Math.random() * 5e9);
    const m = moneyToWords(c);
    assert.strictEqual(wordsToInt(m.text.split(/\s+/).slice(0, -3).join(' ')), Math.floor(c / 100));
  }
});
t('category detection: null without rules, keyword-based with rules', () => {
  // Без правил — категорий нет (null), не фиктивное «Прочее»
  assert.strictEqual(detectCategory('Воздуховод круглый Ø315'), null);
  assert.strictEqual(detectCategory('Кронштейн'), null);
  assert.strictEqual(detectCategory(''), null);
  // С правилами пользователя — подбираем по ключевым словам
  const rules = [
    { category: 0, keywords: ['воздуховод круглый', 'труба'] },
    { category: 1, keywords: ['воздуховод прямоугольный'] },
    { category: 5, keywords: ['шумоглушитель'] },
    { category: 7, keywords: ['клапан'] },
  ];
  assert.strictEqual(detectCategory('Воздуховод круглый Ø315 L=1000', rules), 0);
  assert.strictEqual(detectCategory('Воздуховод прямоугольный 500x300', rules), 1);
  assert.strictEqual(detectCategory('Шумоглушитель ГТК 315', rules), 5);
  assert.strictEqual(detectCategory('Клапан обратный КО', rules), 7);
  // не подходит ни одно правило — null
  assert.strictEqual(detectCategory('Кронштейн', rules), null);
});

t('priority detection', () => {
  assert.ok(isPriority('ООО "Компания "Приоритет"'));
  assert.ok(isPriority('ООО «Компания «Приоритет»'));
  assert.ok(isPriority('Компания Приоритет'));
  assert.ok(isPriority('Приоритет'));
  assert.ok(isPriority('ООО "Компания "Приоритет", ИНН 7810483172'));
  assert.ok(isPriority('ООО Ромашка, ИНН 7810483172'));
  assert.ok(!isPriority('ООО «Приоритет-Строй»'));
  assert.ok(!isPriority('ООО «ВентКомплект»'));
  assert.ok(!isPriority(''));
});

const row = (name, qty, price, unit, category) => ({ name, qty, price, unit: unit || 'шт.', category: category == null ? '' : category });
const demo = () => ({
  invoices: [
    { supplier: 'ООО "Компания "Приоритет"', rows: [
      row('Воздуховод прямоугольный 500x300', 10, 1450, 'м²'),
      row('Клапан обратный КО 500x300', 2, 3200),
      row('Решётка вентиляционная 300x150', 8, 450),
    ] },
    { supplier: 'ООО «ВентКомплект»', rows: [
      row('Воздуховод круглый Ø315 L=1000', 12, 980),
      row('Отвод круглый Ø315 90°', 6, 620),
      row('Переход круглый Ø315/Ø250', 4, 540),
      row('Тройник круглый Ø315', 2, 890),
    ] },
    { supplier: 'ООО «ТеплоИзол»', rows: [
      row('Изоляция трубная K-FLEX ST 28x13', 20, 85, 'м'),
      row('Изоляция рулонная K-FLEX AIR 10 мм', 15, 640, 'м²'),
      row('Шумоглушитель ГТК 315', 1, 7800),
      row('Дроссель-клапан Ø315', 3, 1150),
      row('Диффузор круглый Ø200', 6, 780),
    ] },
  ],
  deliveryLine: null,
});

t('demo: 15% -> below threshold -> 20%', () => {
  const r = calculate(demo(), { thresholdEnabled: true });
  assert.strictEqual(r.count, 12);
  assert.strictEqual(r.expectedCount, 12);
  assert.strictEqual(r.invoiceCount, 3);
  assert.strictEqual(r.total15Cents, 7814750);
  assert.strictEqual(r.useAlt, true);
  assert.strictEqual(r.pct, 20);
  assert.strictEqual(r.totalCents, 8048000);
  assert.strictEqual(r.vatCents, 1451279);
  // Категории по умолчанию выключены — сортировка по названию
  assert.deepStrictEqual(r.items.map(i => i.name), [
    'Изоляция рулонная K-FLEX AIR 10 мм',
    'Изоляция трубная K-FLEX ST 28x13',
    'Диффузор круглый Ø200',
    'Решётка вентиляционная 300x150',
    'Дроссель-клапан Ø315',
    'Тройник круглый Ø315',
    'Шумоглушитель ГТК 315',
    'Отвод круглый Ø315 90°',
    'Переход круглый Ø315/Ø250',
    'Воздуховод круглый Ø315 L=1000',
    'Воздуховод прямоугольный 500x300',
    'Клапан обратный КО 500x300',
  ]);
  assert.deepStrictEqual(r.items.map(i => i.no), [1,2,3,4,5,6,7,8,9,10,11,12]);
  // Приоритет без наценки
  const prio = r.items.filter(i => i.priority);
  assert.strictEqual(prio.length, 3);
  prio.forEach(i => assert.strictEqual(i.priceCents, i.baseCents));
  // цены с 20%
  const byName = Object.fromEntries(r.items.map(i => [i.name, i]));
  assert.strictEqual(byName['Воздуховод круглый Ø315 L=1000'].priceCents, 117600);
  assert.strictEqual(byName['Воздуховод круглый Ø315 L=1000'].sumCents, 1411200);
  assert.strictEqual(byName['Изоляция трубная K-FLEX ST 28x13'].priceCents, 10200);
  assert.strictEqual(byName['Изоляция трубная K-FLEX ST 28x13'].sumCents, 204000);
  // сумма строк = итог
  assert.strictEqual(r.items.reduce((a, i) => a + i.sumCents, 0), r.totalCents);
  assert.strictEqual(r.words.text, 'Восемьдесят тысяч четыреста восемьдесят рублей 00 копеек');
  assert.strictEqual(r.bySupplier.length, 3);
  assert.strictEqual(r.bySupplier[0].finalCents, 2450000);
  assert.strictEqual(r.bySupplier[1].finalCents, 2330400);
  assert.strictEqual(r.bySupplier[2].finalCents, 3267600);
});

t('above threshold: keep 15%', () => {
  const m = demo();
  m.invoices[1].rows[0].qty = 200; // 200 * 980 = 196 000
  const r = calculate(m, { thresholdEnabled: true });
  assert.ok(r.total15Cents >= 15000000);
  assert.strictEqual(r.useAlt, false);
  assert.strictEqual(r.pct, 15);
  const it = r.items.find(i => i.name === 'Воздуховод круглый Ø315 L=1000');
  assert.strictEqual(it.priceCents, 112700);
  assert.strictEqual(it.sumCents, 22540000);
});

t('exactly at threshold: keep 15%', () => {
  const m = { invoices: [{ supplier: 'ООО X', rows: [row('Товар', 1, 130434.78)] }], deliveryLine: null };
  const r = calculate(m, { thresholdEnabled: true });
  assert.strictEqual(r.total15Cents, 15000000); // 130434.78 * 1.15 = 150000.00 (150000 - 0.003 -> 149999.997 -> 150000.00)
  assert.strictEqual(r.useAlt, false);
});

t('just below threshold: 20%', () => {
  const m = { invoices: [{ supplier: 'ООО X', rows: [row('Товар', 1, 130434.77)] }], deliveryLine: null };
  const r = calculate(m, { thresholdEnabled: true });
  assert.strictEqual(r.total15Cents, 14999999);
  assert.strictEqual(r.useAlt, true);
  assert.strictEqual(r.pct, 20);
  assert.strictEqual(r.totalCents, 15652172);
});

t('identical positions stay separate + size sorting', () => {
  const m = { invoices: [
    { supplier: 'A', rows: [row('Воздуховод круглый Ø400', 1, 100), row('Воздуховод круглый Ø160', 1, 100), row('Воздуховод круглый Ø315', 1, 100)] },
    { supplier: 'B', rows: [row('Воздуховод круглый Ø315', 2, 100), row('Воздуховод круглый Ø200', 1, 100)] },
    { supplier: 'C', rows: [row('Воздуховод прямоугольный 400x200', 1, 100), row('Воздуховод прямоугольный 300x150', 1, 100), row('Воздуховод прямоугольный 300x100', 1, 100)] },
  ], deliveryLine: null };
  const r = calculate(m);
  assert.strictEqual(r.count, 8);
  // Категории выключены — сортировка по названию (с числовым сравнением)
  assert.deepStrictEqual(r.items.map(i => i.name), [
    'Воздуховод круглый Ø160', 'Воздуховод круглый Ø200', 'Воздуховод прямоугольный 300x100',
    'Воздуховод прямоугольный 300x150', 'Воздуховод круглый Ø315', 'Воздуховод круглый Ø315',
    'Воздуховод круглый Ø400', 'Воздуховод прямоугольный 400x200',
  ]);
});

t('manual category override', () => {
  // Категории — данные правил: ручная категория-название уважается при сортировке.
  const m = { invoices: [{ supplier: 'A', rows: [row('Шумоглушитель ГТК 315', 1, 100, 'шт.', 'Шумоглушители'), row('Отвод', 1, 100)] }], deliveryLine: null };
  const rules = { categoryRules: [
    { category: 'Воздуховоды', keywords: ['воздуховод'] },
    { category: 'Отводы', keywords: ['отвод'] },
    { category: 'Шумоглушители', keywords: ['шумоглуш'] },
  ] };
  const r = calculate(m, rules);
  assert.deepStrictEqual(r.items.map(i => i.name), ['Отвод', 'Шумоглушитель ГТК 315']);
});

t('delivery line: last, no markup, counts in threshold', () => {
  const m = { invoices: [{ supplier: 'A', rows: [row('Товар', 1, 100000)] }], deliveryLine: { cost: 5000 } };
  const r = calculate(m, { thresholdEnabled: true });
  assert.strictEqual(r.count, 2);
  assert.strictEqual(r.expectedCount, 2);
  assert.strictEqual(r.items[1].name, 'Доставка');
  assert.strictEqual(r.items[1].priceCents, 500000);
  assert.strictEqual(r.total15Cents, 11500000 + 500000); // 100000*1.15 = 115000
  assert.strictEqual(r.totalCents, 12000000 + 500000);
  assert.strictEqual(r.pct, 20); // 120 000 < 150 000
});

t('delivery line can push total over the threshold', () => {
  const base = { invoices: [{ supplier: 'A', rows: [row('Товар', 1, 120000)] }], deliveryLine: null };
  assert.strictEqual(calculate(base, { thresholdEnabled: true }).pct, 20); // 138 000 < 150 000
  const withDelivery = { invoices: base.invoices, deliveryLine: { cost: 20000 } };
  const r = calculate(withDelivery, { thresholdEnabled: true });
  assert.strictEqual(r.total15Cents, 13800000 + 2000000);
  assert.strictEqual(r.pct, 15);
  assert.strictEqual(r.totalCents, 15800000);
  assert.strictEqual(r.items[1].name, 'Доставка');
});

t('fractional qty and blank rows', () => {
  const m = { invoices: [{ supplier: 'A', rows: [
    row('Изоляция', 2.5, 100.10, 'м'), { name: '', qty: '', price: '', unit: '' }, row('Отвод', 1, 0),
  ] }], deliveryLine: null };
  const r = calculate(m);
  assert.strictEqual(r.count, 2);
  // Категории выключены — сортировка по названию: «Изоляция» перед «Отводом»
  assert.strictEqual(r.items[0].name, 'Изоляция');
  assert.strictEqual(r.items[0].priceCents, 11512);   // 100,10 × 1,15 = 115,12 (порог выключен — 15%)
  assert.strictEqual(r.items[0].sumCents, 28780);      // 115,12 × 2,5
  assert.strictEqual(r.items[1].name, 'Отвод');
  assert.strictEqual(r.items[1].priceCents, 0);
});

t('per-invoice markup via slider', () => {
  // Наценку можно задать на каждом счёте отдельно (ползунок); «Приоритет» — без наценки
  const m = {
    invoices: [
      { supplier: 'ООО "Компания "Приоритет"', rows: [row('Воздуховод круглый Ø315', 10, 1000)] },
      { supplier: 'ООО «ВентКомплект»', markup: 30, rows: [row('Отвод круглый Ø315', 10, 1000)] },
      { supplier: 'ООО «ТеплоИзол»', markup: 5, rows: [row('Изоляция рулонная', 10, 1000)] },
    ],
    deliveryLine: null,
  };
  const r = calculate(m, { markup: 15, markupAlt: 20, thresholdCents: 0, vat: 22 });
  const prio = r.items.find(i => i.name === 'Воздуховод круглый Ø315');
  const vent = r.items.find(i => i.name === 'Отвод круглый Ø315');
  const iso = r.items.find(i => i.name === 'Изоляция рулонная');
  assert.strictEqual(prio.priceCents, 100000);      // без наценки
  assert.strictEqual(vent.priceCents, 130000);      // +30%
  assert.strictEqual(iso.priceCents, 105000);       // +5%
  const g = {};
  r.bySupplier.forEach(x => { g[x.supplier] = x; });
  assert.strictEqual(g['ООО «ВентКомплект»'].markup, 30);
  assert.strictEqual(g['ООО «ТеплоИзол»'].markup, 5);
});

t('per-invoice markup falls back to global', () => {
  // Если на цену не задана — берётся глобальная rules.markup
  const m = { invoices: [{ supplier: 'ООО X', rows: [row('Товар', 1, 100000)] }], deliveryLine: null };
  const r = calculate(m, { markup: 12, markupAlt: 20, thresholdCents: 0, vat: 22 });
  assert.strictEqual(r.items[0].markup, 12);
  assert.strictEqual(r.bySupplier[0].markup, 12);
});


t('priceKindToBase: incl converts to base, excl/default keep price', () => {
  assert.strictEqual(priceKindToBase(980, 'incl', 22), 80328);   // 980 с НДС 22% -> 803,28
  assert.strictEqual(priceKindToBase(980, 'excl', 22), 98000);
  assert.strictEqual(priceKindToBase(980, '', 22), 98000);
  assert.strictEqual(priceKindToBase(980, undefined, 22), 98000);
});

t('calculate: priceKind incl uses price-without-NDS as markup base', () => {
  // «1000 с НДС 22%» -> база 819,67; наценка 20% -> 983,61; кол-во 10
  const m = { invoices: [{ supplier: 'ООО X', rows: [{ name: 'Товар', qty: 10, price: 1000, unit: 'шт.', priceKind: 'incl', category: '' }] }], deliveryLine: null };
  const r = calculate(m, { markup: 20, markupAlt: 20, thresholdCents: 0, vat: 22 });
  const it = r.items[0];
  assert.strictEqual(it.baseCents, 81967);            // 1000 * 100 / 122 = 819,67
  assert.strictEqual(it.priceCents, 98360);           // 81967 * 1.2 = 983,60 (floor)
  assert.strictEqual(it.sumCents, 983600);            // * 10
});

t('calculate: priceKind excl/default keeps price as base (no change)', () => {
  const m = { invoices: [{ supplier: 'ООО X', rows: [{ name: 'Товар', qty: 10, price: 1000, unit: 'шт.', priceKind: 'excl', category: '' }] }], deliveryLine: null };
  const r = calculate(m, { markup: 20, markupAlt: 20, thresholdCents: 0, vat: 22 });
  assert.strictEqual(r.items[0].baseCents, 100000);
  assert.strictEqual(r.items[0].priceCents, 120000);
});

console.log('\nALL CORE TESTS PASSED (' + n + ')');
````

## File: tests/parser.test.js
````javascript
const assert = require('assert');
const path = require('path');
const api = require(path.join(__dirname, '../src/renderer/core.js'));
const { parseInvoiceText, parsePositionLine, calculate, DEFAULT_RULES, vatFromTotalCents } = api;

let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok', n, '-', name); };
const pick = rows => rows.map(r => [r.name, r.qty, r.unit, r.price, r.sum, r.ok]);

t('typical 1C invoice (spaces)', () => {
  const text = [
    'Счет на оплату № 123 от 01.12.2026',
    'Поставщик: ООО «ВентКомплект» ИНН 7810000000 КПП 781001001',
    'Покупатель: ООО «Компания «Приоритет» ИНН 7810483172',
    '№ Наименование товара Кол-во Ед. изм. Цена Сумма',
    '1 Воздуховод круглый Ø315 L=1000 12 шт. 980,00 11 760,00',
    '2 Отвод круглый Ø315 90° 6 шт. 620,00 3 720,00',
    '3 Переход круглый Ø315/Ø250 4 шт. 540,00 2 160,00',
    '4 Тройник круглый Ø315 2 шт. 890,00 1 780,00',
    'Итого 19 420,00',
    'В том числе НДС 20%: 3 236,67',
    'Всего наименований 4, на сумму 19 420,00',
    'Руководитель ____________ / Иванов И. И. /',
    'Главный бухгалтер ____________ / Петрова П. П. /',
  ].join('\n');
  const r = parseInvoiceText(text);
  assert.strictEqual(r.supplier, 'ООО «ВентКомплект»');
  assert.strictEqual(r.rows.length, 4, JSON.stringify(r.rows));
  assert.deepStrictEqual(pick(r.rows), [
    ['Воздуховод круглый Ø315 L=1000', 12, 'шт.', 980, 11760, true],
    ['Отвод круглый Ø315 90°', 6, 'шт.', 620, 3720, true],
    ['Переход круглый Ø315/Ø250', 4, 'шт.', 540, 2160, true],
    ['Тройник круглый Ø315', 2, 'шт.', 890, 1780, true],
  ]);
  assert.strictEqual(r.skipped, 0);
});

t('tab-separated columns + units with digits', () => {
  const text = [
    'Поставщик: ООО «ТеплоИзол», ИНН 7811000000, КПП 781101001',
    '1\tИзоляция трубная K-FLEX ST 28x13\t20\tм\t85,00\t1 700,00',
    '2\tИзоляция рулонная K-FLEX AIR 10 мм\t15\tм²\t640,00\t9 600,00',
    '3\tШумоглушитель ГТК 315\t1\tшт.\t7 800,00\t7 800,00',
  ].join('\n');
  const r = parseInvoiceText(text);
  assert.strictEqual(r.supplier, 'ООО «ТеплоИзол»');
  assert.deepStrictEqual(pick(r.rows), [
    ['Изоляция трубная K-FLEX ST 28x13', 20, 'м', 85, 1700, true],
    ['Изоляция рулонная K-FLEX AIR 10 мм', 15, 'м²', 640, 9600, true],
    ['Шумоглушитель ГТК 315', 1, 'шт.', 7800, 7800, true],
  ]);
});

t('name and numbers on different lines', () => {
  const text = [
    '1 Воздуховод круглый Ø315 L=1000',
    '12 шт. 980,00 11 760,00',
    '2 Отвод круглый Ø315 90°',
    '6 шт. 620,00 3 720,00',
  ].join('\n');
  const r = parseInvoiceText(text);
  assert.deepStrictEqual(pick(r.rows), [
    ['Воздуховод круглый Ø315 L=1000', 12, 'шт.', 980, 11760, true],
    ['Отвод круглый Ø315 90°', 6, 'шт.', 620, 3720, true],
  ]);
});

t('no units, name ends with a size', () => {
  const text = [
    'Поставщик ООО «Склад»',
    'Клапан обратный КО 500x300 2 3 200,00 6 400,00',
    'Решётка вентиляционная 300x150 8 450,00 3 600,00',
    'Воздуховод Ø315 12 980,00 11 760,00',
  ].join('\n');
  const r = parseInvoiceText(text);
  assert.deepStrictEqual(pick(r.rows), [
    ['Клапан обратный КО 500x300', 2, '', 3200, 6400, true],
    ['Решётка вентиляционная 300x150', 8, '', 450, 3600, true],
    ['Воздуховод Ø315', 12, '', 980, 11760, true],
  ]);
});

t('VAT breakdown after the sum', () => {
  const r = parseInvoiceText('1 Воздуховод прямоугольный 500x300 10 м² 1 450,00 14 500,00 2 416,67 16 916,67');
  assert.deepStrictEqual(pick(r.rows), [['Воздуховод прямоугольный 500x300', 10, 'м²', 1450, 14500, true]]);
});

t('discounted sum is kept with a warning', () => {
  const r = parseInvoiceText('1 Товар 10 шт. 100,00 950,00');
  assert.deepStrictEqual(pick(r.rows), [['Товар', 10, 'шт.', 100, 950, false]]);
});

t('missing qty: row is kept with a warning', () => {
  const r = parseInvoiceText('1 Шумоглушитель ГТК 315 шт. 7 800,00 7 800,00');
  // количество берётся из последнего числа перед единицей, поэтому «315» уходит в количество — строка помечается
  assert.deepStrictEqual(pick(r.rows), [['Шумоглушитель ГТК', 315, 'шт.', 7800, 7800, false]]);
});

t('no sum in the line', () => {
  const r = parseInvoiceText('1 Тройник круглый Ø315 2 шт. 890,00');
  assert.deepStrictEqual(pick(r.rows), [['Тройник круглый Ø315', 2, 'шт.', 890, null, true]]);
  const r2 = parseInvoiceText('Кронштейн 5 1 200,00');
  assert.deepStrictEqual(pick(r2.rows), [['Кронштейн', 5, '', 1200, null, true]]);
});

t('service lines are not positions', () => {
  const text = [
    'Итого 19 420,00',
    'В том числе НДС 20%: 3 236,67',
    'Банк получателя: АО «Банк» БИК 044030706',
    'ИНН 7810000000 КПП 781001001',
    'тел.: (812) 449-26-12',
    'Счет на оплату № 123 от 01.12.2026',
    '12 шт. 980,00 11 760,00',
  ].join('\n');
  const r = parseInvoiceText(text);
  assert.strictEqual(r.rows.length, 0, JSON.stringify(r.rows));
  assert.strictEqual(r.skipped, 0);
});

t('a line like "Фамилия Имя 12 345,00" is taken as a position without a sum', () => {
  // отличить подпись от позиции нельзя — пользователь снимает галочку в списке
  const r = parseInvoiceText('Иванов Иван 12 345,00');
  assert.deepStrictEqual(pick(r.rows), [['Иванов Иван', 12, '', 345, null, true]]);
});

t('fractional qty and NBSP', () => {
  const r = parseInvoiceText('1 Изоляция рулонная K-FLEX AIR 10 мм 15,5 м² 640,00 9 920,00');
  assert.deepStrictEqual(pick(r.rows), [['Изоляция рулонная K-FLEX AIR 10 мм', 15.5, 'м²', 640, 9920, true]]);
  const r2 = parseInvoiceText('1 Товар 2,5 шт. 1\u00A0000,10 2\u00A0500,25');
  assert.deepStrictEqual(pick(r2.rows), [['Товар', 2.5, 'шт.', 1000.1, 2500.25, true]]);
});

t('custom rules', () => {
  const model = { invoices: [{ supplier: 'ООО X', rows: [{ name: 'Товар', qty: 1, price: 100000, unit: 'шт.', category: '' }] }], deliveryLine: null };
  const d = calculate(model);
  assert.deepStrictEqual(d.rules, DEFAULT_RULES);
  assert.strictEqual(d.pct, 15);                 // порог по умолчанию выключен — наценка остаётся 15%
  // порог явно включён: 115 000 < 150 000 -> замена на markupAlt 20%
  const rt = calculate(model, { markup: 15, markupAlt: 20, thresholdCents: 15000000, vat: 20, thresholdEnabled: true });
  assert.strictEqual(rt.pct, 20);
  // итог 110 000 >= порога 50 000 -> наценка остаётся 10%
  const r = calculate(model, { markup: 10, markupAlt: 25, thresholdCents: 5000000, vat: 20, thresholdEnabled: true });
  assert.strictEqual(r.pct, 10);
  assert.strictEqual(r.totalCents, 11000000);
  assert.strictEqual(r.vatCents, vatFromTotalCents(11000000, 20));
  assert.strictEqual(r.vatCents, 1833333);
  // порог 20M: итог 110 000 < 200 000 -> замена на 25%
  const r2 = calculate(model, { markup: 10, markupAlt: 25, thresholdCents: 20000000, vat: 20, thresholdEnabled: true });
  assert.strictEqual(r2.pct, 25);                // 110 000 < 200 000
  assert.strictEqual(r2.totalCents, 12500000);
  assert.strictEqual(vatFromTotalCents(100, 0), 0);
});

t('thousands groups are not torn apart when the sum roughly matches', () => {
  // «3 200,00» — это 3 200,00, а не «3» и «200,00»: 2 × 3 = 6 «сходится», но это случайность
  const r = parseInvoiceText('Клапан обратный КО 500x300 2 шт. 3 200,00 6 000,00');
  assert.deepStrictEqual(pick(r.rows), [['Клапан обратный КО 500x300', 2, 'шт.', 3200, 6000, false]]);
  const r2 = parseInvoiceText('Товар 3 шт. 2 300,00 6 000,00');
  assert.deepStrictEqual(pick(r2.rows), [['Товар', 3, 'шт.', 2300, 6000, false]]);
  const r3 = parseInvoiceText('Клапан обратный КО 500x300 2 шт. 3 200,00 6 400,00');
  assert.deepStrictEqual(pick(r3.rows), [['Клапан обратный КО 500x300', 2, 'шт.', 3200, 6400, true]]);
});

t('qty / price / sum without a unit are still separated', () => {
  const one = (line, exp) => assert.deepStrictEqual(pick(parseInvoiceText(line).rows), [exp]);
  one('Товар 3 200,00 600,00', ['Товар', 3, '', 200, 600, true]);
  one('Товар 2 300,00 600,00', ['Товар', 2, '', 300, 600, true]);
  one('Товар 12 980,00 11 760,00', ['Товар', 12, '', 980, 11760, true]);
  one('Кронштейн 5 1 200,00', ['Кронштейн', 5, '', 1200, null, true]);
  one('Товар 300 шт. 2 600,00', ['Товар', 300, 'шт.', 2600, null, true]);
});

t('tab or two spaces between columns are never a thousands separator', () => {
  const one = (line, exp) => assert.deepStrictEqual(pick(parseInvoiceText(line).rows), [exp]);
  one('Товар 2 шт.\t3 200,00\t6 400,00', ['Товар', 2, 'шт.', 3200, 6400, true]);
  one('Товар 2  3 200,00  6 400,00', ['Товар', 2, '', 3200, 6400, true]);
  one('Товар 3  200,00  600,00', ['Товар', 3, '', 200, 600, true]);
  one('Товар 2 шт. 3\u00A0200,00 6\u00A0400,00', ['Товар', 2, 'шт.', 3200, 6400, true]);
});

t('VAT columns after the sum do not break the row', () => {
  const one = (line, exp) => assert.deepStrictEqual(pick(parseInvoiceText(line).rows), [exp]);
  one('Товар 2 шт. 3 200,00 6 400,00 1 066,67 7 466,67', ['Товар', 2, 'шт.', 3200, 6400, true]);
  one('1 Воздуховод прямоугольный 500x300 10 м² 1 450,00 2 416,67 14 500,00', ['Воздуховод прямоугольный 500x300', 10, 'м²', 1450, 14500, true]);
});

t('supplier is taken from the requisites block when there is no "Поставщик:" label', () => {
  const a = parseInvoiceText([
    'ООО «ВентКомплект»',
    'ИНН 7810000000 КПП 781001001',
    '1 Воздуховод круглый Ø315 L=1000 12 шт. 980,00 11 760,00',
  ].join('\n'));
  assert.strictEqual(a.supplier, 'ООО «ВентКомплект»');
  assert.strictEqual(a.rows.length, 1);
  const b = parseInvoiceText('ООО «Склад» ИНН 7810000000\n1 Товар 2 шт. 300,00 600,00');
  assert.strictEqual(b.supplier, 'ООО «Склад»');
  assert.strictEqual(b.rows.length, 1);
  // подпись «Поставщик:» важнее реквизитов
  const c = parseInvoiceText('ООО «Ромашка» ИНН 7700000000\nПоставщик: ООО «ВентКомплект» ИНН 7810000000');
  assert.strictEqual(c.supplier, 'ООО «ВентКомплект»');
});


t('signature words (директор/президент/зам) are skipped as positions', () => {
  const r = parseInvoiceText([
    '1 Товар А 2 шт. 300,00 600,00',
    'Директор ____ 12 345,00',
    'Генеральный директор Иванов 5 000,00',
    'Зам 7 200,00',
  ].join('\n'));
  assert.strictEqual(r.rows.length, 1, JSON.stringify(pick(r.rows)));
  assert.strictEqual(r.rows[0].name, 'Товар А');
});

t('new units (штук/комплекта/баллон) are recognized', () => {
  const a = parseInvoiceText('1 Кран 2 штук 300,00 600,00');
  assert.strictEqual(a.rows.length, 1, JSON.stringify(pick(a.rows)));
  assert.strictEqual(a.rows[0].unit, 'штук');
  const b = parseInvoiceText('1 Устройство 3 комплекта 100,00 300,00');
  assert.strictEqual(b.rows.length, 1, JSON.stringify(pick(b.rows)));
  assert.strictEqual(b.rows[0].unit, 'комплекта');
});

t('skippedLines collects unparsed lines with 2+ numbers', () => {
  const r = parseInvoiceText([
    '1 Товар А 2 шт. 300,00 600,00',
    'Исх 12/01 13/02',
  ].join('\n'));
  assert.strictEqual(r.rows.length, 1);
  assert.strictEqual(r.skipped, 1);
  assert.strictEqual(r.skippedLines.length, 1);
  assert.ok(r.skippedLines[0].includes('Исх'), r.skippedLines[0]);
});

t('groups cell-per-line table (PDF-style rows)', () => {
  // Счёт, выведенный по одной ячейке на строку, как в типичном PDF-счёте
  const text = [
    '№',
    'Код',
    'Товары (работы, услуги)',
    'Количество',
    'Цена',
    'Ставка',
    'НДС',
    'Сумма НДС',
    'Сумма',
    '1',
    '00-00019154',
    'Рулонная изоляция Rockwool Wired mat 105 ALU1',
    '25х1000х7 (7m2)',
    '6',
    'упак',
    '3 825,80',
    '22%',
    '5 050,06',
    '22 954,81',
    'Итого:',
    '22 954,81',
  ].join('\n');
  const r = parseInvoiceText(text);
  assert.strictEqual(r.rows.length, 1, 'ровно одна позиция');
  const row = r.rows[0];
  assert.ok(row.name.includes('Рулонная изоляция'), row.name);
  assert.strictEqual(row.qty, 6);
  assert.strictEqual(row.unit, 'упак');
  assert.strictEqual(row.price, 3825.8);
  assert.strictEqual(row.sum, 22954.81);
  assert.strictEqual(row.ok, true);
});


t('header columns: price without NDS taken as base, NDS rate not mistaken for price', () => {
  const text = [
    'Поставщик: ООО «ВентКомплект» ИНН 7810000000',
    '№ Наименование Кол-во Ед. изм. Цена без НДС Цена с НДС Ставка НДС Сумма',
    '1 Воздуховод круглый Ø315 12 шт. 803,28 980,00 22 11 760,00',
    '2 Отвод круглый Ø315 90° 6 шт. 508,20 620,00 22 3 720,00',
    'Итого 15 480,00',
  ].join('\n');
  const r = parseInvoiceText(text);
  assert.strictEqual(r.supplier, 'ООО «ВентКомплект»');
  assert.strictEqual(r.rows.length, 2, JSON.stringify(r.rows));
  const [a, b] = r.rows;
  assert.strictEqual(a.name, 'Воздуховод круглый Ø315');
  assert.strictEqual(a.qty, 12);
  assert.strictEqual(a.unit, 'шт');
  assert.strictEqual(a.price, 803.28);       // база — без НДС
  assert.strictEqual(a.priceKind, 'excl');
  assert.strictEqual(a.sum, 11760);          // сумма — с НДС
  assert.strictEqual(a.ok, true);
  assert.strictEqual(b.price, 508.2);
  assert.strictEqual(b.priceKind, 'excl');
  assert.strictEqual(b.sum, 3720);
  assert.strictEqual(b.ok, true);
  assert.strictEqual(r.skipped, 0);
});

t('header only «price with NDS»: priceKind = incl', () => {
  const text = [
    '№ Наименование Кол-во Ед. Цена с НДС Сумма',
    '1 Кран 10 шт. 980,00 9 800,00',
  ].join('\n');
  const r = parseInvoiceText(text);
  assert.strictEqual(r.rows.length, 1);
  const row = r.rows[0];
  assert.strictEqual(row.name, 'Кран');
  assert.strictEqual(row.price, 980);
  assert.strictEqual(row.priceKind, 'incl');
  assert.strictEqual(row.sum, 9800);
  assert.strictEqual(row.ok, true);
});

t('header with «ставка НДС» column: rate is not taken as price', () => {
  const text = [
    '№ Наименование Кол-во Ед. Цена Ставка НДС Сумма',
    '1 Вентиль 5 шт. 1 200,00 22 6 000,00',
  ].join('\n');
  const r = parseInvoiceText(text);
  assert.strictEqual(r.rows.length, 1);
  const row = r.rows[0];
  assert.strictEqual(row.name, 'Вентиль');
  assert.strictEqual(row.price, 1200);
  assert.strictEqual(row.sum, 6000);
  assert.strictEqual(row.ok, true);
});

t('without header: heuristic still works and priceKind defaults', () => {
  const text = '1 Воздуховод круглый Ø315 L=1000 12 шт. 980,00 11 760,00';
  const r = parseInvoiceText(text);
  assert.strictEqual(r.rows.length, 1);
  const row = r.rows[0];
  assert.strictEqual(row.name, 'Воздуховод круглый Ø315 L=1000');
  assert.strictEqual(row.price, 980);
  assert.strictEqual(row.sum, 11760);
  assert.strictEqual(row.ok, true);
  assert.strictEqual(row.priceKind, undefined);
});

console.log('\nALL PARSER/RULES TESTS PASSED (' + n + ')');
````

## File: .github/workflows/build.yml
````yaml
name: Сборка портативной версии

on:
  push:
    branches: [main]
  workflow_dispatch:
    inputs:
      release_tag:
        description: 'Тег релиза для публикации .exe (оставьте пустым, чтобы только артефакт)'
        required: false
        default: ''
  release:
    types: [published]

permissions:
  contents: write

jobs:
  build-portable:
    name: Windows portable .exe
    runs-on: windows-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Установка зависимостей
        run: npm ci

      - name: Тесты
        run: npm test

      - name: Загрузка PoW-WASM DeepSeek (до сборки, чтобы вошёл в exe)
        # WASM-модуль proof-of-work качаем в assets ДО сборки, чтобы AI не зависел
        # от сетевого скачивания при первом запросе (и обходил блок CloudFront)
        shell: pwsh
        run: |
          $dir = "assets/deepseek"
          New-Item -ItemType Directory -Force -Path $dir | Out-Null
          $url = "https://fe-static.deepseek.com/chat/static/sha3_wasm_bg.7b9ca65ddd.wasm"
          $out = Join-Path $dir "sha3_wasm_bg.wasm"
          try {
            Invoke-WebRequest -Uri $url -OutFile $out -UseBasicParsing
            Write-Host "WASM downloaded: $((Get-Item $out).Length) bytes"
          } catch {
            Write-Host "WARN: не удалось скачать WASM ($($_.Exception.Message)) — AI будет качать при первом запросе"
          }

      - name: Сборка портативной версии
        run: npm run portable

      - name: Переименование портативного файла
        # electron-builder на Windows не сохраняет кириллицу в имени артефакта —
        # переименовываем в «КП-Помощник-<версия>-portable.exe»
        shell: pwsh
        run: |
          $version = node -p "require('./package.json').version"
          $exe = Get-ChildItem dist\*.exe | Select-Object -First 1
          Rename-Item $exe.FullName "КП-Помощник-$version-portable.exe"
          Get-ChildItem dist\*.exe | Select-Object Name, Length

      - name: Артефакт
        if: github.event_name == 'push' || github.event_name == 'workflow_dispatch'
        uses: actions/upload-artifact@v4
        with:
          name: portable-exe
          path: dist/*.exe

      - name: Публикация в Release
        if: github.event_name == 'release' || (github.event_name == 'workflow_dispatch' && github.event.inputs.release_tag != '')
        uses: softprops/action-gh-release@v2
        with:
          tag_name: ${{ github.event.release.tag_name || github.event.inputs.release_tag }}
          files: dist/*.exe
          generate_release_notes: true
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
````

## File: src/renderer/core.js
````javascript
/* =====================================================================
   Ядро: расчёт, категории, сортировка, форматирование, сумма прописью,
   разбор текста счёта. Не обращается к странице: работает и в браузере
   (window.KPCore), и в Node (require) — поэтому тестируется без браузера.
   ===================================================================== */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.KPCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
'use strict';
/* =====================================================================
   Ядро: расчёт, категории, сортировка, форматирование, сумма прописью.
   Чистые функции без обращения к странице.
   ===================================================================== */

const CATEGORIES = [
  'Воздуховоды круглые',
  'Воздуховоды прямоугольные',
  'Отводы',
  'Переходы',
  'Тройники',
  'Шумоглушители',
  'Дроссель-клапаны',
  'Клапаны',
  'Решётки',
  'Диффузоры',
  'Изоляция трубная',
  'Изоляция рулонная',
  'Прочее',
];
const THRESHOLD_CENTS = 15000000;   // 150 000,00 ₽
const MARKUP_DEFAULT = 15;          // % для поставщиков, кроме «Компании Приоритет»
const MARKUP_ALT = 20;              // % при пересчёте, если итог с 15% меньше порога
const VAT_RATE = 22;                // НДС, %
/* Правила расчёта можно менять в настройках — это значения по умолчанию.
   thresholdEnabled — включает скрытую автозамену наценки по порогу (по умолчанию выключена:
   наценка всегда остаётся той, что явно задал пользователь).
   categoryRules — пользовательские категории ([] = категории выключены). */
const DEFAULT_RULES = { markup: MARKUP_DEFAULT, markupAlt: MARKUP_ALT, thresholdCents: THRESHOLD_CENTS, vat: VAT_RATE, thresholdEnabled: false, categoryRules: [] };

/* ---------- Деньги в копейках (целые), округление «половина вверх» ---------- */
function round2(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }
function toCents(n) { return Math.round((Number(n) + Number.EPSILON) * 100); }
function markupCents(baseCents, pct) { return Math.floor(baseCents * (100 + pct) / 100 + 0.5 + 1e-9); }
function lineSumCents(priceCents, qty) { return Math.floor(priceCents * qty + 0.5 + 1e-9); }
function vatFromTotalCents(totalCents, rate) {
  const r = rate == null ? VAT_RATE : Number(rate);
  if (!(r > 0)) return 0;
  const den = 100 + r;
  return Math.floor((totalCents * r * 2 + den) / (2 * den));
}

/* Цена из счёта: priceKind — из какой колонки взята цена.
   'incl' — «цена с НДС»: переводим в базу (без НДС) по ставке rate.
   'excl'/'' — «цена без НДС» (или не указано): база = цена. */
function priceKindToBase(priceCents, kind, rate) {
  const c = toCents(priceCents);
  if (kind === 'incl') {
    const r = rate == null ? VAT_RATE : Number(rate);
    if (r > 0) return Math.round(c * 100 / (100 + r));
  }
  return c;
}

/* ---------- Форматирование: 1 234,56 ---------- */
function fmtCents(cents) {
  const neg = cents < 0;
  const abs = Math.abs(Math.round(cents));
  const rub = Math.floor(abs / 100);
  const kop = abs % 100;
  const rubStr = String(rub).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  return (neg ? '−' : '') + rubStr + ',' + String(kop).padStart(2, '0');
}
function parseDisplayed(str) {
  const s = String(str || '').replace(/[\s\u00A0\u202F]/g, '').replace(',', '.');
  const n = Number(s);
  return Number.isFinite(n) ? Math.round(n * 100) : NaN;
}
function fmtQty(q) {
  if (!Number.isFinite(q)) return '';
  return String(Math.round(q * 1000) / 1000).replace('.', ',');
}
function parseNum(v) {
  if (typeof v === 'number') return v;
  let s = String(v == null ? '' : v).replace(/[\s\u00A0\u202F]/g, '').replace(/(?:руб\.?|₽|р\.)$/i, '');
  if (!s) return NaN;
  const commas = (s.match(/,/g) || []).length;
  const dots = (s.match(/\./g) || []).length;
  if (commas && dots) {
    s = s.lastIndexOf(',') > s.lastIndexOf('.')
      ? s.replace(/\./g, '').replace(',', '.')
      : s.replace(/,/g, '');
  } else if (commas > 1) {
    s = s.replace(/,/g, '');
  } else if (dots > 1) {
    s = s.replace(/\./g, '');
  } else if (commas === 1) {
    s = s.replace(',', '.');
  }
  return Number(s);
}
function isNumLike(v) {
  const s = String(v == null ? '' : v).trim();
  return s !== '' && Number.isFinite(parseNum(s));
}

/* ---------- Сумма прописью ---------- */
const W_ONES_M = ['', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'];
const W_ONES_F = ['', 'одна', 'две', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'];
const W_TEENS = ['десять', 'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 'пятнадцать',
  'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'];
const W_TENS = ['', '', 'двадцать', 'тридцать', 'сорок', 'пятьдесят', 'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто'];
const W_HUND = ['', 'сто', 'двести', 'триста', 'четыреста', 'пятьсот', 'шестьсот', 'семьсот', 'восемьсот', 'девятьсот'];

function plural(n, one, two, five) {
  const a = Math.abs(n) % 100;
  const b = a % 10;
  if (a > 10 && a < 20) return five;
  if (b > 1 && b < 5) return two;
  if (b === 1) return one;
  return five;
}
function tripletToWords(n, female) {
  const out = [];
  const h = Math.floor(n / 100) % 10;
  const t = Math.floor(n / 10) % 10;
  const u = n % 10;
  if (h) out.push(W_HUND[h]);
  if (t === 1) out.push(W_TEENS[u]);
  else {
    if (t) out.push(W_TENS[t]);
    if (u) out.push((female ? W_ONES_F : W_ONES_M)[u]);
  }
  return out.join(' ');
}
function intToWords(n) {
  if (n === 0) return 'ноль';
  const parts = [];
  const millions = Math.floor(n / 1e6);
  const thousands = Math.floor(n / 1e3) % 1000;
  const rest = n % 1000;
  if (millions) parts.push(tripletToWords(millions, false), plural(millions, 'миллион', 'миллиона', 'миллионов'));
  if (thousands) parts.push(tripletToWords(thousands, true), plural(thousands, 'тысяча', 'тысячи', 'тысяч'));
  if (rest) parts.push(tripletToWords(rest, false));
  return parts.join(' ');
}
function moneyToWords(totalCents) {
  const rub = Math.floor(totalCents / 100);
  const kop = totalCents % 100;
  const rubWords = intToWords(rub);
  const rubWord = plural(rub, 'рубль', 'рубля', 'рублей');
  const kopWord = plural(kop, 'копейка', 'копейки', 'копеек');
  const kopStr = String(kop).padStart(2, '0');
  return {
    rub, kop, rubWord, kopWord, kopStr,
    text: rubWords.charAt(0).toUpperCase() + rubWords.slice(1) + ' ' + rubWord + ' ' + kopStr + ' ' + kopWord,
  };
}
/* Обратный разбор прописи — для самопроверки */
function wordsToInt(words) {
  const map = { 'ноль': 0 };
  W_ONES_M.forEach((w, i) => { if (w) map[w] = i; });
  W_ONES_F.forEach((w, i) => { if (w && !(w in map)) map[w] = i; });
  W_TEENS.forEach((w, i) => { map[w] = 10 + i; });
  W_TENS.forEach((w, i) => { if (w) map[w] = i * 10; });
  W_HUND.forEach((w, i) => { if (w) map[w] = i * 100; });
  let total = 0, cur = 0, seen = false;
  for (const raw of String(words || '').toLowerCase().split(/\s+/)) {
    const w = raw.trim();
    if (!w) continue;
    if (w in map) { cur += map[w]; seen = true; }
    else if (/^тысяч/.test(w)) { total += cur * 1000; cur = 0; seen = true; }
    else if (/^миллион/.test(w)) { total += cur * 1e6; cur = 0; seen = true; }
    else return null;
  }
  return seen ? total + cur : null;
}

/* ---------- Категории (опционально; пользовательские данные, не ядро) ----------
   categoryRules — массив { category, keywords }, задаётся в настройках UI.
   Без правил — нет категорий (null), а не фиктивное «Прочее». */
function detectCategory(name, categoryRules) {
  const s = String(name || '').toLowerCase().replace(/ё/g, 'е');
  if (!categoryRules || !categoryRules.length) return null;
  if (!s.trim()) return null;
  for (let i = 0; i < categoryRules.length; i++) {
    const rule = categoryRules[i];
    if (!rule || rule.category == null) continue;
    const kws = rule.keywords || [];
    const hit = kws.some(function (k) {
      const kk = String(k || '').toLowerCase();
      return kk && s.indexOf(kk) >= 0;
    });
    if (hit) return rule.category;
  }
  return null;
}
/* Сортировка корректно работает и без категорий (null) */

/* ---------- Сортировка по типоразмеру ---------- */
function sizeKey(name) {
  const s = String(name || '').toLowerCase().replace(/,/g, '.');
  return (s.match(/\d+(?:\.\d+)?/g) || []).map(Number);
}
function compareItems(a, b, categoryRules) {
  if (!!a.last !== !!b.last) return a.last ? 1 : -1;
  // Сортировка по категории: порядок — по правилам категорий (categoryRules).
  // category — либо индекс (число), либо название (строка) или null (без категории).
  const orderIdx = (cat) => {
    if (cat == null) return null;
    if (categoryRules && categoryRules.length) {
      const i = categoryRules.findIndex(r => r && r.category === cat);
      if (i >= 0) return i;
    }
    return typeof cat === 'number' ? cat : null;
  };
  const ca = orderIdx(a.category), cb = orderIdx(b.category);
  // Без категории — в начале; категории — по порядку в правилах.
  if (ca == null && cb != null) return -1;
  if (cb == null && ca != null) return 1;
  if (ca != null && cb != null && ca !== cb) return ca - cb;
  const ka = sizeKey(a.name), kb = sizeKey(b.name);
  if (!ka.length && !kb.length) return a.name.localeCompare(b.name, 'ru', { numeric: true });
  if (!ka.length) return 1;
  if (!kb.length) return -1;
  const len = Math.min(ka.length, kb.length);
  for (let i = 0; i < len; i++) if (ka[i] !== kb[i]) return ka[i] - kb[i];
  if (ka.length !== kb.length) return ka.length - kb.length;
  return a.name.localeCompare(b.name, 'ru', { numeric: true });
}

/* ---------- «Своя компания» (приоритетный поставщик, без наценки) ----------
   Профиль компании — пользовательские данные (название + ИНН), не константы.
   При вызове без аргумента myCompany — откат к разумному значению по умолчанию (сохраняет
   старое поведение), чтобы ядро оставалось универсальным. */
const DEFAULT_MY_COMPANY = { name: 'Компания Приоритет', inn: '7810483172' };
function normName(s) {
  return String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/[«»"'()\s.,\-]+/g, ' ').trim();
}
function isPriority(supplier, myCompany) {
  const raw = String(supplier || '');
  const company = (myCompany && (myCompany.inn || myCompany.name)) ? myCompany : null;
  const base = company || DEFAULT_MY_COMPANY;
  // 1) по ИНН — точное совпадение (10–12 цифр)
  if (base.inn) {
    const inn = String(base.inn).replace(/[^\d]/g, '');
    if (inn && /\d/.test(raw)) {
      const m = String(raw).match(/\d{10,12}/);
      if (m && m[0] === inn) return true;
    }
  }
  // 2) по нормализованному названию
  const n = normName(raw);
  if (base.name && n) {
    const cn = normName(base.name);
    if (cn && (n === cn || n.indexOf(cn) === 0 || n.indexOf(' ' + cn) >= 0)) return true;
  }
  // откат без явного профиля — старое поведение по названию «Приоритет»
  if (!company) {
    if (/(^|\s)компания приоритет(\s|$)/.test(n)) return true;
    const core = n.replace(/^(ооо|оао|зао|пао|ип)\s+/, '').replace(/^компания\s+/, '');
    if (core === 'приоритет') return true;
  }
  return false;
}

/* ---------- Расчёт КП ---------- */
function calculate(model, rules) {
  const R = Object.assign({}, DEFAULT_RULES, rules || {});
  const items = [];
  const invoiceIdx = new Set();
  (model.invoices || []).forEach((inv, ii) => {
    const supplier = String(inv.supplier || '').trim();
    const priority = isPriority(supplier);
    (inv.rows || []).forEach((r, ri) => {
      const name = String(r.name || '').trim();
      if (!name && !r.qty && !r.price && !r.unit) return;        // пустая строка
      invoiceIdx.add(ii);
      items.push({
        origin: 'invoice', invIndex: ii, rowIndex: ri,
        supplier, priority, fixed: !!r.fixed, last: false,
        name, qty: Number(r.qty), unit: String(r.unit || '').trim(),
        baseCents: priceKindToBase(r.price, r.priceKind, R.vat),

        category: (r.category === '' || r.category == null) ? detectCategory(name, R.categoryRules) : (typeof r.category === 'number' ? r.category : String(r.category)),
      });
    });
  });
  const sourceRows = items.length;
  const dl = model.deliveryLine;
  if (dl && Number(dl.cost) > 0) {
    items.push({
      origin: 'delivery', supplier: '', priority: false, fixed: true, last: true,
      name: String(dl.name || 'Доставка'), qty: 1, unit: 'усл.',
      baseCents: toCents(dl.cost), category: (R.categoryRules && R.categoryRules.length) ? R.categoryRules.length : null,
    });
  }

  const priceAt = (pct, it) => (it.fixed || it.priority) ? it.baseCents : markupCents(it.baseCents, pct);
  const sumAt = prices => items.map((it, i) => lineSumCents(prices[i], it.qty));
  const totalOf = sums => sums.reduce((a, b) => a + b, 0);

  // Наценка: у каждого счёта (поставщика) — собственная (per-invoice).
  // Если для счёта не задано, берётся глобальная R.markup. «Приоритет» — без наценки.
  const invMarkup = new Map();
  (model.invoices || []).forEach((inv, ii) => {
    const m = Number(inv.markup);
    invMarkup.set(ii, Number.isFinite(m) && m >= 0 ? m : R.markup);
  });
  items.forEach(it => { if (it.origin === 'invoice') it.markup = invMarkup.get(it.invIndex); });

  // Шаг 1: всё КП с наценкой каждого счёта («Приоритет» — без изменений)
  const pBase = items.map(it => priceAt(it.markup, it));
  const sBase = sumAt(pBase);
  const totalBase = totalOf(sBase);

  // Шаг 2: порог, пересчёт один раз — глобальная наценка-замена для всех не-приоритетных
  // Примерно по умолчанию выключен: наценка остаётся явно заданной пользователем.
  const thresholdEnabled = !!R.thresholdEnabled;
  const useAlt = thresholdEnabled && totalBase < R.thresholdCents;
  const pct = useAlt ? R.markupAlt : R.markup;
  const prices = useAlt ? items.map(it => priceAt(R.markupAlt, it)) : pBase;
  const sums = useAlt ? sumAt(prices) : sBase;
  items.forEach((it, i) => { it.priceCents = prices[i]; it.sumCents = sums[i]; });

  // разбивка по поставщикам — в порядке счетов
  const bySupplier = [];
  const map = new Map();
  items.forEach(it => {
    if (it.origin !== 'invoice') return;
    if (!map.has(it.supplier)) {
      // markup — базовая пер-индивидуальная; effMarkup — реально применённая (порог может заменить)
      const g = { supplier: it.supplier, priority: it.priority, count: 0, baseCents: 0, finalCents: 0,
        markup: it.markup, effMarkup: useAlt ? R.markupAlt : it.markup };
      map.set(it.supplier, g); bySupplier.push(g);
    }
    const g = map.get(it.supplier);
    g.count += 1;
    g.baseCents += lineSumCents(it.baseCents, it.qty);
    g.finalCents += it.sumCents;
  });

  items.sort(function (a, b) { return compareItems(a, b, R.categoryRules); });
  items.forEach((it, i) => { it.no = i + 1; });

  // Повторы одной позиции в разных счетах (наименование + кол-во + цена).
  // Берём такую позицию из одного счёта и даём предупреждение.
  const warnings = [];
  const byPos = new Map();   // ключ: наименование|кол-во|цена -> { invIndex, supplier }
  items.forEach(it => {
    if (it.origin !== 'invoice') return;
    const key = it.name.trim().toLowerCase() + '|' + it.qty + '|' + it.baseCents;
    const first = byPos.get(key);
    if (first) {
      warnings.push({
        name: it.name, qty: it.qty, priceCents: it.baseCents,
        invA: first.supplier, invB: it.supplier,
      });
    } else {
      byPos.set(key, { invIndex: it.invIndex, supplier: it.supplier });
    }
  });

  const totalCents = totalOf(sums);

  return {
    items, sourceRows, expectedCount: sourceRows + (items.length - sourceRows),
    invoiceCount: invoiceIdx.size,
    count: items.length,
    totalCents, total15Cents: totalBase, vatCents: vatFromTotalCents(totalCents, R.vat),
    warnings,
    pct, useAlt, bySupplier, rules: R,
    hasMarkupItems: items.some(it => !it.fixed && !it.priority),
    invMarkup, words: moneyToWords(totalCents),
  };
}

/* =====================================================================
   Разбор текста счёта без ИИ: ищем строки вида
   «наименование … кол-во [ед.] цена [сумма]» и сверяем кол-во × цену с суммой.
   ===================================================================== */
const SEP_GROUP = '\u00A0';   // неразрывный пробел — разделитель тысяч внутри числа
const SEP_HARD = '\u2007';    // табуляция или два пробела — граница столбцов
const SEP_CLASS = ' \\u00A0\\u2007';   // эти же разделители внутри набора символов RegExp
const SEP_ONE = new RegExp('^[' + SEP_CLASS + ']$');
const INV_NUM = '(?:\\d{1,3}(?:[ \\u00A0]\\d{3})+(?:[.,]\\d{1,2})?|\\d+(?:[.,]\\d{1,2})?)';
const INV_UNIT = '(?:шт|штук|м2|м²|м3|м³|мм|см|м|кг|г|т|л|компл|комплекта|усл|ед|пог\\.? м|рул|упак|пар|м/п|м\\.п\\.?|кв\\.? м|баллон)\\.?';
const INV_SKIP = /^(итого|всего|в том числе|ндс|сумма|к оплате|руководител|главный бухгалтер|бухгалтер|менеджер|директор|генеральный директор|президент|зам|заместитель|поставщик|покупатель|заказчик|грузополучатель|получатель|основание|комментар|банк|бик|инн|кпп|р\/с|к\/с|адрес|тел|факс|e-?mail|сайт|www|договор|счет|счёт|оплата|условия|гарантия|срок|подпис|печать|дата|реквизиты|реквизи|наименование|заголовок|примечан|примечание|номер|страна|город)/i;
const INV_UNIT_ONLY = /^(?:шт|м2|м²|м3|м³|мм|см|м|кг|г|т|л|компл|усл|ед|рул|упак|пар)\.?$/i;

/* Пробелы в строке счёта: одиночный пробел неоднозначен (может быть и тысячным разделителем, и границей столбцов),
   неразрывный пробел — тысячный разделитель, табуляция или два пробела — граница столбцов */
function invNormalize(line) {
  return String(line || '')
    .replace(/[\u202F\u2009]/g, SEP_GROUP)
    .replace(/\t/g, SEP_HARD)
    .replace(/ {2,}/g, SEP_HARD)
    .replace(/ +/g, ' ')
    .trim();
}
/* Все разбиения строки чисел на отдельные числа: пробел может быть разделителем тысяч или чисел */
function invNumberSplits(str, offset, maxParts) {
  const out = [];
  const parts = [];
  const re = new RegExp('^' + INV_NUM + '$');
  const n = str.length;
  (function rec(pos) {
    if (pos >= n) { if (parts.length) out.push(parts.slice()); return; }
    if (parts.length >= maxParts) return;
    for (let end = pos + 1; end <= n; end++) {
      if (end < n && !SEP_ONE.test(str[end])) continue;
      const piece = str.slice(pos, end);
      if (!re.test(piece)) continue;
      parts.push({ raw: piece, value: parseNum(piece), start: offset + pos, end: offset + end, sep: end < n ? str[end] : '' });
      rec(end + 1);
      parts.pop();
    }
  })(0);
  return out;
}
function invCountNums(str) {
  const m = String(str).match(new RegExp(INV_NUM, 'g'));
  return m ? m.length : 0;
}
/* Штраф за «разрыв» тысячной группы: «3 200,00» — это 3 200,00, а не «3» и «200,00».
   Граница столбцов (табуляция, два пробела) числом не считается; между кол-вом и ценой разрыв не штрафуется. */
function invGroupBreak(a, b) {
  if (a.sep === SEP_HARD) return 0;
  if (/[.,]/.test(a.raw) || a.raw.length > 3) return 0;
  if (!/^\d{3}(?:[.,]|$)/.test(b.raw)) return 0;
  return a.sep === SEP_GROUP ? 1.5 : 0.8;
}
/* Кандидат на позицию. rank: 0 — сумма сошлась, 0.5 — сошлась не первым числом, 1 — расхождение до 10%,
   2 — сошлось плохо, 3 — суммы нет. score = rank + штраф за разорванные тысячные группы */
function invCandidate(name, qty, unit, pieces, anchored, start, parts) {
  if (!(qty > 0) || !pieces.length || pieces.length > 4) return null;
  const nums = pieces.map(x => x.value);
  const price = nums[0];
  if (!(price >= 0)) return null;
  const rest = nums.slice(1);
  const target = qty * price;
  let sum = null, ok = false, rank;
  const hitIdx = rest.findIndex(v => Math.abs(v - target) <= 0.02);
  if (hitIdx === 0) { sum = rest[0]; ok = true; rank = 0; }
  else if (hitIdx > 0) { sum = rest[hitIdx]; ok = true; rank = 0.5; }
  else if (rest.length) {
    sum = rest[0];
    const err = Math.abs(target - sum) / Math.max(Math.abs(sum), 0.01);
    if (err <= 0.1) { ok = false; rank = 1; }
    else if (anchored) { ok = false; rank = 2; }
    else return null;
  } else {
    ok = true; rank = anchored ? 0 : 3;
  }
  let score = rank;
  for (let i = 0; i + 1 < pieces.length; i++) score += invGroupBreak(pieces[i], pieces[i + 1]);
  name = String(name || '').replace(/^[\s.,;:)\-–]+/, '').replace(/[\s.,;:\-–]+$/, '');
  if (name.length < 3 || INV_UNIT_ONLY.test(name) || INV_SKIP.test(name)) return null;
  return { name: name, qty: qty, unit: unit || '', price: price, sum: sum, ok: ok, rank: rank, score: score, start: start || 0, parts: parts || nums.length };
}
function parsePositionLine(line) {
  let body = invNormalize(line).replace(/\s*(?:руб\.?|₽)\s*$/i, '');
  const lead = /^(\d{1,4})[.)]?\s+(?=\S)/.exec(body);
  if (lead && invCountNums(body.slice(lead[0].length)) >= 2) body = body.slice(lead[0].length);

  const cands = [];
  // 1) строка с единицей измерения: «… кол-во ед. цена [сумма …]»
  const unitRe = new RegExp('\\s(' + INV_UNIT + ')(?=\\s|$)', 'gi');
  const headRe = new RegExp('^(.*?)\\s+(' + INV_NUM + ')$');
  const tailRe = new RegExp('^[\\d.,' + SEP_CLASS + ']+$');
  let um;
  while ((um = unitRe.exec(body)) !== null) {
    const hm = headRe.exec(body.slice(0, um.index));
    if (!hm) continue;
    const tail = body.slice(um.index + um[0].length).trim();
    if (!tail || !tailRe.test(tail)) continue;
    invNumberSplits(tail, body.length - tail.length, 4).forEach(split => {
      const c = invCandidate(hm[1], parseNum(hm[2]), um[1], split, true, um.index, split.length);
      if (c) cands.push(c);
    });
  }
  // 2) без единицы: последние числа — кол-во, цена, [сумма …]
  const sm = new RegExp('\\d[\\d.,' + SEP_CLASS + ']*$').exec(body);
  if (sm) {
    const suffix = sm[0].replace(/[\s.,]+$/, '');
    invNumberSplits(suffix, sm.index, 7).forEach(split => {
      [4, 3, 2].forEach(k => {
        if (split.length < k) return;
        const first = split[split.length - k];
        if (first.start === 0 || !/\s/.test(body[first.start - 1])) return;   // число должно отделяться пробелом
        const name = body.slice(0, first.start).trim();
        if (!name) return;
        const c = invCandidate(name, first.value, '', split.slice(split.length - k + 1), false, first.start, k);
        if (c) cands.push(c);
      });
    });
  }
  cands.sort((a, b) => a.score - b.score || a.parts - b.parts || a.start - b.start);
  return cands[0] || null;
}
function invCleanSupplier(s) {
  return String(s || '')
    .replace(/\s*,?\s*(?:ИНН|КПП|ОГРН|Адрес|р\/с|БИК|тел\.?|факс|e-?mail)(?=\s|$).*$/i, '')
    .replace(/[.,;:\-–]+$/, '').trim();
}
/* Объединить ячейки таблицы, выведенной по одной ячейке на строку (как в типичных
   счетах из PDF: №, Код, наименование, кол-во, ед., цена, ставка НДС, сумма НДС,
   сумма — каждая в своей строке). Возвращает новые строки: строки таблицы склеены
   в одну с разделителем SEP_HARD, остальное без изменений. */
function groupCellRows(lines) {
  // начало таблицы: строка «№» или заголовок со «Сумма» + «Количество»/«Цена»
  let start = -1;
  for (let i = 0; i < lines.length; i++) {
    if (/^№$/.test(lines[i]) ||
        (/сумм/i.test(lines[i]) && (/кол-?во/i.test(lines[i]) || /цен/i.test(lines[i])))) {
      start = i;
      break;
    }
  }
  if (start < 0) return lines;
  // область данных: от первой строки-номера до «Итого».
  // Заголовок (между «№» и первым номером) оставляем как есть.
  let dataStart = start + 1;
  while (dataStart < lines.length && !/^\d{1,4}$/.test(lines[dataStart])) dataStart++;
  if (dataStart >= lines.length) return lines;   // нет данных — только заголовок
  // граница таблицы: «Итого»/«Всего» — ищем уже после данных, чтобы не
  // перехватить заголовочную строку «НДС»
  let end = lines.length;
  for (let i = dataStart; i < lines.length; i++) {
    if (/^(итого|всего|в том числе)/i.test(lines[i])) { end = i; break; }
  }
  const out = lines.slice(0, dataStart);
  const region = lines.slice(dataStart, end);
  const moneyRe = new RegExp(INV_NUM, 'g');
  const unitRe2 = new RegExp('\\b(' + INV_UNIT + ')\\b', 'i');
  const isPureInt = l => /^\d{1,4}$/.test(l);
  const complete = b => {
    const joined = b.join(' ');
    const hasUnit = unitRe2.test(joined);
    const moneyCount = (joined.match(moneyRe) || []).length;
    return moneyCount >= 2 || (hasUnit && moneyCount >= 1);
  };
  let buf = [];
  for (let i = 0; i < region.length; i++) {
    const line = region[i];
    // отбрось стоящие отдельно проценты («22%» — колонка «Ставка НДС»)
    if (/^\d{1,3}%$/.test(line)) continue;
    const next = region[i + 1] || '';
    // чистое целое — кандидат на номер строки. Но если следующая строка —
    // единица измерения, это кол-во в текущей строке, а не новый номер.
    const isRowNum = isPureInt(line) && !INV_UNIT_ONLY.test(next);
    if (isRowNum && (buf.length === 0 || complete(buf))) {
      if (buf.length) out.push(buf.join(SEP_HARD));
      buf = [line];
    } else {
      buf.push(line);
    }
  }
  if (buf.length) out.push(buf.join(SEP_HARD));
  out.push.apply(out, lines.slice(end));
  return out;
}

/* =====================================================================
   Разбор по заголовкам колонок (пункт «разбор по заголовкам»).
   Находим строку-заголовок таблицы счёта, по ней строим схему колонок
   (номер, наименование, кол-во, ед., цена без НДС / с НДС, ставка НДС,
   сумма НДС, сумма) и по схеме распределяем значения в строках данных —
   вместо «первое число = цена».
   ===================================================================== */
const SCH_KEYWORDS = [
  { key: 'no',     re: /№|номер/i, kind: 'text' },
  { key: 'name',   re: /наименование|наимен|название|наим\./i, kind: 'text' },
  { key: 'qty',    re: /кол-?\s*во|колличество|количество|кол\./i, kind: 'num' },
  { key: 'unit',   re: /ед\.?\s*(?:изм|единиц)?|единиц/i, kind: 'text' },
  { key: 'excl',   re: /без\s*ндс/i, kind: 'num' },
  { key: 'incl',   re: /(?<![\w])с\s*ндс/i, kind: 'num' },
  { key: 'vatRate',re: /ставка\s*ндс|ставк[аи]\s*н/i, kind: 'num' },
  { key: 'vatSum', re: /сумма\s*ндс/i, kind: 'num' },
  { key: 'sum',    re: /(?<![\w])сумма(?!\s*ндс)|итог(?: по строк|ной)?/i, kind: 'num' },
];

/* Определить строку-заголовок и построить схему колонок в порядке следования. */
function detectColumnSchema(lines) {
  let best = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const hits = [];
    for (const kw of SCH_KEYWORDS) {
      const m = kw.re.exec(line);
      if (m) hits.push({ key: kw.key, kind: kw.kind, pos: m.index });
    }
    if (hits.length < 3) continue;
    // должна быть наименование + хотя бы два числовых колонки (или кол-во + цена/сумма)
    const hasName = hits.some(h => h.key === 'name');
    const numHits = hits.filter(h => h.kind === 'num');
    if (!hasName || numHits.length < 2) continue;
    hits.sort((a, b) => a.pos - b.pos);
    // объединим «цена» (без/с НДС) — если оба, оставляем в порядке появления
    const cols = [];
    const seen = new Set();
    for (const h of hits) {
      if (seen.has(h.key)) continue;
      // «с НДС» не должна претендовать на колонку, если уже есть «без НДС» в разных местах —
      // но оба важны; пропускаем только точное дублирование того же ключа
      seen.add(h.key);
      cols.push({ key: h.key, kind: h.kind });
    }
    const score = hits.length + numHits.length;
    if (!best || score > best.score) best = { index: i, cols, score };
  }
  if (!best) return null;
  // после-единичные числовые колонки: цена(без/с), ставка, сумма НДС, сумма — по порядку
  const afterUnit = best.cols.filter(c => c.key !== 'no' && c.key !== 'name' && c.key !== 'qty' && c.key !== 'unit');
  const numericAfter = afterUnit.filter(c => c.kind === 'num');
  const sumIdx = numericAfter.findIndex(c => c.key === 'sum');
  return { headerIndex: best.index, cols: best.cols, numericAfter, sumIdx,
    hasPrice: numericAfter.some(c => c.key === 'excl' || c.key === 'incl') };
}

/* По схеме разобрать строку данных. Возвращает кандидат позиции или null.
   Базовая цена — из колонки «без НДС» (если есть), иначе «с НДС».
   Сверка «кол-во × цена = сумма» — по цене с НДС (сумма всегда с НДС). */
function parseRowBySchema(line, schema) {
  const unitRe = new RegExp('(' + INV_UNIT + ')(?=\\s|$)', 'gi');
  let um = unitRe.exec(line);
  if (!um) return null;                       // нет единицы — пускаем на геуристику
  const unit = um[1].replace(/\.$/, '');
  const before = line.slice(0, um.index).trim();
  const after = line.slice(um.index + um[0].length).trim();

  // все числа до единицы; последнее — кол-во (оно прямо перед единицей)
  const numRe = new RegExp(INV_NUM, 'g');
  const beforeNums = [];
  let bm;
  while ((bm = numRe.exec(before)) !== null) beforeNums.push({ value: parseNum(bm[0]), start: bm.index });
  if (!beforeNums.length) return null;
  const qty = beforeNums[beforeNums.length - 1].value;
  if (!(qty > 0)) return null;
  const qtyStart = beforeNums[beforeNums.length - 1].start;
  let nameText = before.slice(0, qtyStart).replace(/^[\s.,;:)\-–]+/, '').replace(/[\s.,;:\-–]+$/, '');
  if (schema.cols.some(c => c.key === 'no')) nameText = nameText.replace(/^\d{1,4}\s*/, '');
  if (!nameText || INV_SKIP.test(nameText) || INV_UNIT_ONLY.test(nameText)) return null;

  const numCols = schema.numericAfter;          // [excl?, incl?, vatRate?, vatSum?, sum]
  const want = numCols.length;
  if (!want) return null;
  const splits = invNumberSplits(after, 0, want + 1);
  let best = null;
  for (const sp of splits) {
    if (sp.length !== want) continue;
    const nums = sp.map(x => x.value);
    // индексы колонок
    const exclIdx = numCols.findIndex(c => c.key === 'excl');
    const inclIdx = numCols.findIndex(c => c.key === 'incl');
    const sumIdx = numCols.findIndex(c => c.key === 'sum');
    const priceIdx = exclIdx >= 0 ? exclIdx : (inclIdx >= 0 ? inclIdx : 0);
    const basePrice = nums[priceIdx];
    if (!(basePrice >= 0)) continue;
    // цена для сверки: с НДС, если есть, иначе база
    const checkIdx = inclIdx >= 0 ? inclIdx : priceIdx;
    const checkPrice = nums[checkIdx];
    const sum = sumIdx >= 0 ? nums[sumIdx] : null;
    const target = qty * checkPrice;
    let ok = false, rank;
    if (sum != null && Math.abs(target - sum) <= 0.02) { ok = true; rank = 0; }
    else {
      const err = sum != null ? Math.abs(target - sum) / Math.max(Math.abs(sum), 0.01) : 0;
      if (err <= 0.1) { ok = false; rank = 1; }
      else { ok = false; rank = 2; }
    }
    let score = rank;
    for (let i = 0; i + 1 < sp.length; i++) score += invGroupBreak(sp[i], sp[i + 1]);
    const priceKind = priceIdx === exclIdx ? 'excl' : (priceIdx === inclIdx ? 'incl' : '');
    const c = { name: nameText, qty: qty, unit: unit, price: basePrice, sum: sum,
      ok: ok, rank: rank, score: score, start: um.index, parts: nums.length, priceKind: priceKind };
    if (!best || c.score < best.score) best = c;
  }
  return best;
}

function parseInvoiceText(text) {
  const lines = groupCellRows(String(text || '').replace(/\r\n?/g, '\n').split('\n').map(invNormalize).filter(Boolean));
  const tailOnly = new RegExp('^' + INV_NUM + '(?:\\s+' + INV_UNIT + ')?\\s+' + INV_NUM + '(?:\\s+' + INV_NUM + ')*$', 'i');
  const rows = [];
  let skipped = 0;
  const skippedLines = [];
  const labelRe = /^(?:поставщик|продавец|исполнитель)\s*[:\-–]\s*(.+)$/i;
  let supplier = '';
  for (let i = 0; i < lines.length && !supplier; i++) {       // сначала ищем подпись «Поставщик:»
    const pm = labelRe.exec(lines[i]);
    if (pm) supplier = invCleanSupplier(pm[1]);
  }
  const schema = detectColumnSchema(lines);                 // разбор по заголовкам колонок
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (labelRe.test(line)) continue;
    if (schema && i === schema.headerIndex) continue;        // строка-заголовок
    // реквизиты без подписи «Поставщик:»: «ООО «…» ИНН …» или «ООО «…»» + строка «ИНН …»
    if (!supplier && /^(?:ООО|АО|ОАО|ЗАО|ПАО|ИП)\s+\S/i.test(line) &&
        (/(?:\s|^)(?:ИНН|КПП|ОГРН)(?=\s|$|\d)/i.test(line) || /^(?:ИНН|КПП|ОГРН)(?=\s|$|\d)/i.test(lines[i + 1] || ''))) {
      supplier = invCleanSupplier(line);
      continue;
    }
    if (INV_SKIP.test(line)) continue;
    if (tailOnly.test(line)) continue;                    // «12 шт. 980,00 11 760,00» — хвост без наименования
    let c = null;
    if (schema && i > schema.headerIndex) c = parseRowBySchema(line, schema);   // приоритет — по колонкам
    if (!c) c = parsePositionLine(line);                   // откат — геуристика
    if (!c && i + 1 < lines.length && tailOnly.test(lines[i + 1])) {   // наименование и числа на разных строках
      c = parsePositionLine(line + SEP_HARD + lines[i + 1]);
      if (c) i += 1;
    }
    if (c) rows.push(c);
    else if (invCountNums(line) >= 2 && /[a-zа-яё]/i.test(line)) {
      skipped += 1;
      skippedLines.push(line.slice(0, 80));
    }
  }
  return { supplier: supplier, rows: rows, skipped: skipped, skippedLines: skippedLines };
}

/* извлечь JSON из текстового ответа модели (обёртки, ```json, первый блок) */
function extractJson(text) {
  if (!text) return null;
  const s = String(text).trim();
  try { return JSON.parse(s); } catch (e) { /* не чистый */ }
  const fence = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) { try { return JSON.parse(fence[1].trim()); } catch (e) { /* не parse */ } }
  const start = s.search(/[[{]/);
  if (start >= 0) {
    let depth = 0, inStr = false, esc = false, end = -1;
    const open = s[start], close = open === '{' ? '}' : ']';
    for (let i = start; i < s.length; i++) {
      const ch = s[i];
      if (inStr) { if (esc) esc = false; else if (ch === '\\') esc = true; else if (ch === '"') inStr = false; }
      else { if (ch === '"') inStr = true; else if (ch === open) depth++; else if (ch === close) { depth--; if (depth === 0) { end = i; break; } } }
    }
    if (end > start) { try { return JSON.parse(s.slice(start, end + 1)); } catch (e) { /* не parse */ } }
  }
  return null;
}

  return {
    CATEGORIES,
    THRESHOLD_CENTS,
    MARKUP_DEFAULT,
    MARKUP_ALT,
    VAT_RATE,
    DEFAULT_RULES,
    round2,
    toCents,
    markupCents,
    lineSumCents,
    vatFromTotalCents,
    priceKindToBase,
    fmtCents,
    parseDisplayed,
    fmtQty,
    parseNum,
    isNumLike,
    W_ONES_M,
    W_ONES_F,
    W_TEENS,
    W_TENS,
    W_HUND,
    plural,
    tripletToWords,
    intToWords,
    moneyToWords,
    wordsToInt,
    detectCategory,
    sizeKey,
    compareItems,
    normName,
    isPriority,
    DEFAULT_MY_COMPANY,
    calculate,
    SEP_GROUP,
    SEP_HARD,
    SEP_CLASS,
    SEP_ONE,
    INV_NUM,
    INV_UNIT,
    INV_SKIP,
    INV_UNIT_ONLY,
    invNormalize,
    invNumberSplits,
    invCountNums,
    invGroupBreak,
    invCandidate,
    parsePositionLine,
    invCleanSupplier,
    detectColumnSchema,
    parseRowBySchema,
    parseInvoiceText,
    extractJson,
  };
});
````

## File: src/preload.js
````javascript
/* =====================================================================
   Preload: единственный мост между интерфейсом и основным процессом.
   Интерфейс видит только эти методы через window.kp.
   ===================================================================== */
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('kp', {
  storeGet: (key) => ipcRenderer.invoke('store:get', key),
  storeSet: (key, value) => ipcRenderer.invoke('store:set', key, value),
  saveFile: (filename, content) => ipcRenderer.invoke('save-file', filename, content),
  saveToFolder: (folder, filename, content) => ipcRenderer.invoke('save-to-folder', folder, filename, content),
  openFolder: (folder) => ipcRenderer.invoke('open-folder', folder),
  desktop: () => ipcRenderer.invoke('desktop-path'),
  pickPdf: () => ipcRenderer.invoke('pick-pdf'),
  pickFile: (kind) => ipcRenderer.invoke('pick-file', kind),
  pickImage: () => ipcRenderer.invoke('pick-image'),
  ocrImage: (filePath) => ipcRenderer.invoke('ocr-image', filePath),
  aiGetAuth: () => ipcRenderer.invoke('ai-get-auth'),
  aiSetAuth: (cookieHeader, token, apiKey) => ipcRenderer.invoke('ai-set-auth', cookieHeader, token, apiKey),
  aiLogin: () => ipcRenderer.invoke('ai-login'),
  aiComplete: (messages, opts) => ipcRenderer.invoke('ai-complete', messages, opts),
  printToPdf: (html, suggestedName) => ipcRenderer.invoke('print-to-pdf', html, suggestedName),
  copy: (text, done) => ipcRenderer.invoke('copy-text', text).then((ok) => { if (done) done(); }, () => { if (done) done(); }),
  openExternal: (url) => ipcRenderer.invoke('open-external', url),
  exportXlsx: (filename, sheets) => ipcRenderer.invoke('export-xlsx', filename, sheets),
  onUpdateAvailable: (cb) => {
    const listener = (e, data) => cb(data);
    ipcRenderer.on('update-available', listener);
    return () => ipcRenderer.removeListener('update-available', listener);
  },
});
````

## File: tests/ui.test.js
````javascript
const fs = require('fs');
const assert = require('assert');
const { JSDOM } = require('jsdom');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '../src/renderer/index.html'), 'utf8');
/* jsdom не загружает внешние <script src> — вставляем ядро и интерфейс вline */
const _core = fs.readFileSync(path.join(__dirname, '../src/renderer/core.js'), 'utf8');
const _doccss = fs.readFileSync(path.join(__dirname, '../src/renderer/doc-css.js'), 'utf8');
const _ui = fs.readFileSync(path.join(__dirname, '../src/renderer/app.js'), 'utf8');
const htmlInlined = html
  .split('<script src="core.js"></script>').join('<script>' + _core + '</script>')
  .split('<script src="doc-css.js"></script>').join('<script>' + _doccss + '</script>')
  .split('<script src="app.js"></script>').join('<script>' + _ui + '</script>');

const norm = x => String(x).replace(/\s+/g, ' ').trim();
const readBlob = (win, blob) => new Promise((res, rej) => {
  const r = new win.FileReader();
  r.onload = () => res(String(r.result));
  r.onerror = () => rej(r.error);
  r.readAsText(blob);
});

async function boot(storage) {
  const errors = [];
  const dom = new JSDOM(htmlInlined, {
    url: 'http://localhost/kp.html',
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    beforeParse(win) {
      win.Element.prototype.scrollIntoView = function () {};
      win.print = () => { win.__printed = (win.__printed || 0) + 1; };
      win.URL.createObjectURL = blob => { win.__captured = blob; return 'blob:test'; };
      win.URL.revokeObjectURL = () => {};
      win.HTMLAnchorElement.prototype.click = function () {};
      for (const [k, v] of Object.entries(storage || {})) win.localStorage.setItem(k, v);
    },
    virtualConsole: new (require('jsdom').VirtualConsole)().on('jsdomError', e => errors.push('jsdomError: ' + e.message)),
  });
  const win = dom.window, doc = win.document;
  const $ = s => doc.querySelector(s);
  const $$ = s => Array.from(doc.querySelectorAll(s));
  const setVal = (sel, val, evt) => { const el = $(sel); el.value = val; el.dispatchEvent(new win.Event(evt || 'input', { bubbles: true })); return el; };
  const click = sel => $(sel).click();
  const radio = (name, val) => { const r = doc.querySelector(`input[name="${name}"][value="${val}"]`); r.checked = true; r.dispatchEvent(new win.Event('change', { bubbles: true })); };
  const check = (sel, checked) => { const el = $(sel); el.checked = !!checked; el.dispatchEvent(new win.Event('change', { bubbles: true })); return el; };
  const text = sel => norm($(sel).textContent);
  const val = sel => $(sel).value;
  const hidden = sel => $(sel).hidden;
  const dumpStorage = () => Object.fromEntries(Object.keys(win.localStorage).map(k => [k, win.localStorage.getItem(k)]));
  return { win, doc, $, $$, setVal, click, radio, check, text, val, hidden, errors, storage: dumpStorage, getCaptured: () => win.__captured };
}

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok', n, '-', name); };

(async () => {
  await t('empty form: no calculation, errors listed', async () => {
    const a = await boot();
    assert.strictEqual(a.val('#number'), '1');
    assert.ok(a.hidden('#preview'));
    assert.ok(a.hidden('#doc-wrap'));
    a.click('#btn-generate');
    assert.ok(!a.hidden('#errors'));
    const err = a.text('#errors');
    // Покупатель, условия поставки/оплаты/доставки — опциональны; обязательна хотя бы одна позиция
    assert.ok(err.includes('позицию'), 'no "позицию" in: ' + err);
    assert.ok(!err.includes('Покупатель'), 'Покупатель должен быть опциональным');
    assert.ok(!err.includes('доставка'), 'Доставка должна быть опциональной');
    assert.ok(!err.includes('Срок поставки'), 'Срок поставки должен быть опциональным');
    assert.ok(!err.includes('оплаты'), 'Оплата должна быть опциональной');
    assert.ok(a.hidden('#preview'));
    assert.ok(a.hidden('#doc-wrap'));
    assert.ok(a.$('#sec-invoices').classList.contains('section-invalid'));
    assert.deepStrictEqual(a.errors, []);
  });

  await t('minimal document: number + date + one position, no buyer/conditions', async () => {
    const a = await boot();          // старт с пустыми условиями
    a.setVal('#number', '1000');
    // очистим реквизиты поставщика — блок сторон должен пропасть
    a.win.eval("['sup-name','sup-inn','sup-kpp','sup-address','sup-phone','sup-bank','sup-bik','sup-ks','sup-rs'].forEach(function(id){var e=document.getElementById(id); if(e){e.value=''; e.dispatchEvent(new Event('input',{bubbles:true}));}});");
    // заполним одну позицию без поставщика и условий
    a.win.eval("(function(){var r=document.querySelector('.invoice [data-row]');var f=r.querySelector('[data-f=\\'name\\']');f.value='Труба';f.dispatchEvent(new Event('input',{bubbles:true}));var q=r.querySelector('[data-f=\\'qty\\']');q.value='10';q.dispatchEvent(new Event('input',{bubbles:true}));var p=r.querySelector('[data-f=\\'price\\']');p.value='1000';p.dispatchEvent(new Event('input',{bubbles:true}));})()");
    a.click('#btn-generate');
    assert.ok(a.hidden('#errors'), a.text('#errors'));
    assert.ok(!a.hidden('#doc-wrap'));
    assert.ok(a.text('#doc .doc-title').includes('Коммерческое предложение № 1000'), a.text('#doc .doc-title'));
    assert.ok(a.text('#doc [data-total]'), 'итог присутствует');
    // нет блоков сторон и условий, если не заполнено
    assert.ok(!a.$('#doc .parties'), 'нет блока сторон при пустом покупателе/поставщике');
    assert.ok(!a.$('#doc .cond'), 'нет блока условий при пустых условиях');
    assert.strictEqual(a.$$('#doc .items tbody tr').length, 1);
  });

  await t('example: full document + checks', async () => {
    const a = await boot();
    a.click('#btn-example');
    assert.strictEqual(a.val('#number'), '1');
    a.click('#btn-settings');
    a.check('#rule-threshold-enabled', true);
    a.click('#settings-ok');
    a.click('#btn-generate');
    assert.ok(a.hidden('#errors'), a.text('#errors'));
    assert.ok(!a.hidden('#preview'));
    assert.ok(!a.hidden('#doc-wrap'));
    const NB = ' '; // text() normalises NBSP to a plain space; raw NBSP is checked separately
    assert.strictEqual(a.text('#doc .doc-title'), 'Коммерческое предложение № 1 от ' + a.$('#date').value.split('-').reverse().join('.'));
    assert.ok(a.text('#doc .bank').includes('ФИЛИАЛ ПАО "БАНК УРАЛСИБ" В Г.САНКТ-ПЕТЕРБУРГ'));
    assert.ok(a.text('#doc .bank').includes('044030706'));
    assert.ok(a.text('#doc .bank').includes('30101810800000000706'));
    assert.ok(a.text('#doc .bank').includes('40702810322120001587'));
    assert.ok(a.text('#doc .parties').includes('ООО "Компания "Приоритет", ИНН 7810483172, КПП 781101001, 192148, Санкт-Петербург, Железнодорожный пр-кт, д. 40 Литер 3, тел.: (812) 449-26-12; 449-26-21; бухгалтерия 449-70-91'));
    assert.ok(a.text('#doc .parties').includes('ООО «Ромашка»'));
    const heads = a.$$('#doc .items thead th').map(th => th.textContent);
    assert.deepStrictEqual(heads, ['№', 'Наименование', 'Кол-во', 'Ед.', 'Цена с НДС', 'Сумма с НДС']);
    const rows = a.$$('#doc .items tbody tr');
    assert.strictEqual(rows.length, 12);
    assert.deepStrictEqual(rows.map(tr => norm(tr.children[0].textContent)), ['1','2','3','4','5','6','7','8','9','10','11','12']);
    // Категории выключены — порядок по названию
    assert.deepStrictEqual(rows.map(tr => norm(tr.children[1].textContent)), [
      'Изоляция рулонная K-FLEX AIR 10 мм', 'Изоляция трубная K-FLEX ST 28x13', 'Диффузор круглый Ø200',
      'Решётка вентиляционная 300x150', 'Дроссель-клапан Ø315', 'Тройник круглый Ø315',
      'Шумоглушитель ГТК 315', 'Отвод круглый Ø315 90°', 'Переход круглый Ø315/Ø250',
      'Воздуховод круглый Ø315 L=1000', 'Воздуховод прямоугольный 500x300', 'Клапан обратный КО 500x300',
    ]);
    // rows[0] — «Изоляция рулонная» (ТеплоИзол, +20%): 640 × 1,20 = 768; ×15 = 11 520
    assert.strictEqual(norm(rows[0].children[4].textContent), '768,00');
    assert.strictEqual(norm(rows[0].children[5].textContent), '11' + NB + '520,00');
    // Приоритет без наценки — «Решётка» (позиция 4 в новом порядке): 450,00
    assert.strictEqual(norm(rows[3].children[4].textContent), '450,00');
    assert.strictEqual(a.$('#doc [data-total]').textContent, '80\u00A0480,00'); // неразрывный пробел
    assert.strictEqual(a.text('#doc [data-total]'), '80' + NB + '480,00');
    assert.strictEqual(a.text('#doc [data-vat]'), '14' + NB + '512,79');
    assert.strictEqual(a.text('#doc [data-words]'), 'Восемьдесят тысяч четыреста восемьдесят рублей 00 копеек');
    assert.ok(a.text('#doc .count').includes('Всего наименований 12'));
    assert.ok(a.text('#doc .cond').includes('Доставка: включена, стоимость — 5' + NB + '000,00 руб., до объекта: г. Москва, ул. Ленина, д. 1'));
    assert.ok(a.text('#doc .cond').includes('Срок поставки: 10 рабочих дней с момента оплаты'));
    assert.ok(a.text('#doc .cond').includes('Оплата: Частичная оплата: предоплата 50% в течение 3 рабочих дней с даты выставления счёта; остаток по факту поставки в течение 5 рабочих дней.'));
    assert.strictEqual(a.$$('#doc .signs td').length, 3);
    assert.ok(a.text('#doc .signs').includes('Руководитель Пазюк А. М.'));
    assert.ok(a.text('#doc .signs').includes('Бухгалтер Шпак Е. В.'));
    assert.ok(a.text('#doc .signs').includes('Менеджер Пономарев А. А.'));
    // проверка
    assert.strictEqual(a.$$('#checks .check-line.bad').length, 0, a.text('#checks'));
    const chk = a.text('#checks');
    assert.ok(chk.includes('Позиции: 12 из 12'));
    assert.ok(chk.includes('Сумма строк 80' + NB + '480,00 = «Итого с НДС» 80' + NB + '480,00'));
    assert.ok(chk.includes('НДС 22%: 80' + NB + '480,00 × 22 / 122 = 14' + NB + '512,79'));
    assert.ok(chk.includes('совпадает'));
    assert.ok(chk.includes('Промежуточный итог: 78' + NB + '147,50 ₽ < 150 000 ₽ → пересчитали по порогу с 20%'), chk);
    assert.ok(chk.includes('ООО "Компания "Приоритет" — 3 поз., без наценки, 24' + NB + '500,00 ₽'));
    assert.ok(chk.includes('ООО «ВентКомплект» — 4 поз., +20%, 23' + NB + '304,00 ₽'));
    // номер сохранён как использованный
    assert.strictEqual(a.text('#btn-next'), 'Новое КП № 2 →');
    assert.strictEqual(a.doc.title, 'КП № 1 от ' + a.$('#date').value.split('-').reverse().join('.'));
    assert.deepStrictEqual(a.errors, []);
  });

  await t('numbering: next KP gets 1001, survives reload', async () => {
    const a = await boot();
    a.click('#btn-example');
    a.click('#btn-generate');
    assert.strictEqual(a.val('#number'), '1');
    assert.strictEqual(a.win.localStorage.getItem('kp-assistant.lastNumber.v1'), '1');
    // «Новое КП» — следующий номер, форма чистая
    a.click('#btn-next');
    assert.strictEqual(a.val('#number'), '2');
    assert.strictEqual(a.val('#buyer'), '');
    assert.ok(a.hidden('#preview'));
    assert.strictEqual(a.$$('.invoice').length, 1);
    assert.strictEqual(a.val('#date'), new Date().toISOString().slice(0, 10));
    // перезагрузка с сохранённым черновиком — тот же номер
    const b = await boot(a.storage());
    assert.strictEqual(b.val('#number'), '2');
    assert.strictEqual(b.val('#sup-name'), 'ООО "Компания "Приоритет"');
    // перезагрузка без черновика — следующий свободный номер
    const c = await boot({ 'kp-assistant.lastNumber.v1': '1000' });
    assert.strictEqual(c.val('#number'), '1001');
    const d = await boot({ 'kp-assistant.lastNumber.v1': '1042' });
    assert.strictEqual(d.val('#number'), '1043');
    // счётчик не уменьшается, если ввели номер вручную меньше
    const e = await boot({ 'kp-assistant.lastNumber.v1': '1010' });
    e.click('#btn-example');
    e.setVal('#number', '1005');
    e.click('#btn-generate');
    assert.strictEqual(e.win.localStorage.getItem('kp-assistant.lastNumber.v1'), '1010');
    e.click('#btn-next');
    assert.strictEqual(e.val('#number'), '1011');
  });

  await t('stale: edits after generation are flagged; print recalculates', async () => {
    const a = await boot();
    a.click('#btn-example');
    a.click('#btn-generate');
    assert.ok(a.hidden('#stale'));
    a.setVal('#buyer', 'ООО «Другая»');
    assert.ok(!a.hidden('#stale'));
    a.click('#btn-print');
    assert.strictEqual(a.win.__printed, 1);
    assert.ok(a.hidden('#stale'));
    assert.ok(a.text('#doc .parties').includes('ООО «Другая»'));
    // очистка опционального поля (покупатель) не блокирует печать
    a.setVal('#buyer', '');
    a.click('#btn-print');
    assert.ok(a.hidden('#errors'));
    assert.ok(a.hidden('#stale'));
    assert.strictEqual(a.win.__printed, 2);
  });

  await t('manual rows: Enter adds row, badges, priority button', async () => {
    const a = await boot();
    const invId = a.$('.invoice').dataset.inv;
    const inv = () => a.$('.invoice[data-inv="' + invId + '"]');
    const setField = (rowEl, f, v) => { const el = rowEl.querySelector(`[data-f="${f}"]`); el.value = v; el.dispatchEvent(new a.win.Event('input', { bubbles: true })); };
    let row = inv().querySelector('[data-row]');
    setField(row, 'name', 'Отвод круглый Ø200');
    // Категории выключены по умолчанию — в селекте «Без категории»
    assert.ok(row.querySelector('select[data-f="category"] option[value=""]').textContent.includes('Без категории'));
    setField(row, 'qty', '2');
    setField(row, 'unit', 'шт.');
    setField(row, 'price', '1 000,00');
    assert.ok(inv().querySelector('[data-role="badge"]').textContent.includes('поставщик не указан'));
    assert.strictEqual(inv().querySelector('[data-role="meta"]').textContent, 'Позиций: 1 · Сумма по счёту: 2\u00A0000,00 ₽');
    // Enter на последнем поле последней строки -> новая строка
    row.querySelector('[data-f="price"]').dispatchEvent(new a.win.KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    const rows = inv().querySelectorAll('[data-row]');
    assert.strictEqual(rows.length, 2);
    row = rows[1];
    setField(row, 'name', 'Клапан обратный');
    setField(row, 'qty', '1');
    setField(row, 'price', '500');
    // поставщик
    const sup = inv().querySelector('[data-f="supplier"]');
    sup.value = 'ООО «Приоритет-Строй»'; sup.dispatchEvent(new a.win.Event('input', { bubbles: true }));
    assert.ok(inv().querySelector('[data-role="badge"]').textContent.includes('наценка'));
    sup.value = 'ООО "Компания "Приоритет"'; sup.dispatchEvent(new a.win.Event('input', { bubbles: true }));
    assert.ok(inv().querySelector('[data-role="badge"]').textContent.includes('без наценки'));
    assert.strictEqual(inv().querySelector('[data-role="meta"]').textContent, 'Позиций: 2 · Сумма по счёту: 2\u00A0500,00 ₽');
    // чекбокс «Приоритет» на первом счёте
    const inv2El = a.$('.invoice');
    a.click(`[data-inv="${inv2El.dataset.inv}"] [data-act="inv-priority"]`);
    assert.strictEqual(a.$('.invoice [data-f="supplier"]').value, 'ООО "Компания "Приоритет"');
    // условия
    a.setVal('#buyer', 'ООО «Ромашка»');
    a.radio('delivery-included', 'no');
    assert.ok(a.hidden('#f-delivery-cost'));
    a.setVal('#delivery-term', '5 дней');
    a.setVal('#payment-type', 'postpay', 'change');
    assert.ok(a.hidden('#f-payment-percent'));
    a.setVal('#payment-term', 'в течение 3 дней');
    a.click('#btn-generate');
    assert.ok(a.hidden('#errors'), a.text('#errors'));
    const rowsDoc = a.$$('#doc .items tbody tr');
    assert.strictEqual(rowsDoc.length, 2);
    assert.strictEqual(norm(rowsDoc[0].children[1].textContent), 'Отвод круглый Ø200');
    assert.strictEqual(norm(rowsDoc[0].children[4].textContent), '1 000,00');
    assert.strictEqual(norm(rowsDoc[1].children[4].textContent), '500,00');
    assert.strictEqual(a.text('#doc [data-total]'), '2 500,00');
    assert.strictEqual(a.text('#doc [data-total]'), '2 500,00');
    assert.ok(a.text('#doc .cond').includes('Доставка: не включена'));
    assert.ok(a.text('#doc .cond').includes('Оплата: Оплата по факту поставки в течение 3 дней.'));
    assert.ok(a.text('#checks').includes('Наценка не применяется'));
  });

  await t('paste from Excel: direct Ctrl+V', async () => {
    const a = await boot();
    a.click('[data-act="inv-add"]');
    assert.strictEqual(a.$$('.invoice').length, 2);
    const inv = a.$$('.invoice')[1];
    const invId = inv.dataset.inv;
    // без заголовков, 3 столбца, разделитель — точка с запятой (вставка в пустую строку-заготовку)
    const target = a.$$(`[data-inv="${invId}"] [data-row]`)[0];
    const nameInput = target.querySelector('[data-f="name"]');
    let ev = new a.win.Event('paste', { bubbles: true, cancelable: true });
    ev.clipboardData = { getData: () => 'Клапан обратный;4;1500,50\nРешётка 300x150;8;450' };
    nameInput.dispatchEvent(ev);
    assert.ok(ev.defaultPrevented);
    assert.strictEqual(a.$$(`[data-inv="${invId}"] [data-row]`).length, 2);
    // вставка с заголовками и пустой ценой
    const target2 = a.$$(`[data-inv="${invId}"] [data-row]`)[1];
    ev = new a.win.Event('paste', { bubbles: true, cancelable: true });
    ev.clipboardData = { getData: () => '№\tНаименование\tКол-во\tЕд. изм.\tЦена\n1\tВоздуховод круглый Ø315\t12\tшт.\t980,00\n2\tОтвод круглый Ø315\t6\tшт.\t620,00\n4\tБез цены\t1\tшт.\t' };
    target2.querySelector('[data-f="name"]').dispatchEvent(ev);
    assert.ok(ev.defaultPrevented);
    const all = a.$$(`[data-inv="${invId}"] [data-row]`);
    assert.strictEqual(all.length, 4);
    assert.deepStrictEqual(all.map(r => r.querySelector('[data-f="name"]').value), ['Клапан обратный', 'Решётка 300x150', 'Воздуховод круглый Ø315', 'Отвод круглый Ø315']);
    // проверка: 4 позиции, сортировка по категориям
    const sup = a.$(`[data-inv="${invId}"] [data-f="supplier"]`);
    sup.value = 'ООО «ВентКомплект»'; sup.dispatchEvent(new a.win.Event('input', { bubbles: true }));
    a.setVal('#buyer', 'ООО «Ромашка»');
    a.radio('delivery-included', 'yes');
    a.setVal('#delivery-cost', '3 000,00');
    a.setVal('#delivery-where', 'г. Псков');
    a.setVal('#delivery-term', '7 дней');
    a.setVal('#payment-type', 'prepay', 'change');
    assert.strictEqual(a.$('#payment-percent').value, '100');
    a.setVal('#payment-term', 'в течение 2 дней');
    a.click('#btn-generate');
    assert.ok(a.hidden('#errors'), a.text('#errors'));
    // Категории выключены — сортировка по названию
    assert.deepStrictEqual(a.$$('#doc .items tbody tr').map(tr => norm(tr.children[1].textContent)), [
      'Решётка 300x150', 'Воздуховод круглый Ø315', 'Отвод круглый Ø315', 'Клапан обратный',
    ]);
    assert.ok(a.text('#doc .cond').includes('Доставка: включена, стоимость — 3 000,00 руб., до объекта: г. Псков'));
    assert.ok(a.text('#doc .cond').includes('Оплата: Предоплата 100% в течение 2 дней.'));
    assert.strictEqual(a.$$('#checks .check-line.bad').length, 0, a.text('#checks'));
  });

  await t('manual category assignment', async () => {
    // Категории — пользовательские данные: включаем через правила хранилища
    const storage = {
      'kp-assistant.rules.v1': JSON.stringify({
        markup: 15, markupAlt: 20, threshold: 150000, vat: 22, thresholdEnabled: false,
        categoryRules: [
          { category: 'Воздуховоды', keywords: ['воздуховод', 'труба'] },
          { category: 'Отводы', keywords: ['отвод'] },
          { category: 'Клапаны', keywords: ['клапан'] },
          { category: 'Шумоглушители', keywords: ['шумоглуш'] },
        ],
      }),
    };
    const a = await boot(storage);
    a.click('#btn-example');
    a.click('#btn-generate');
    const rows = a.$$('#doc .items tbody tr');
    assert.strictEqual(rows.length, 12);
    assert.ok(a.text('#checks').includes('Позиции: 12 из 12'));
    // ручная категория: «Шумоглушитель» -> «Шумоглушители» (последняя категория)
    const inv = a.$$('.invoice')[2];
    const row = Array.from(inv.querySelectorAll('[data-row]')).find(r => r.querySelector('[data-f="name"]').value.includes('Шумоглушитель'));
    const sel = row.querySelector('select[data-f="category"]');
    sel.value = 'Шумоглушители'; sel.dispatchEvent(new a.win.Event('change', { bubbles: true }));
    a.click('#btn-generate');
    const names = a.$$('#doc .items tbody tr').map(tr => norm(tr.children[1].textContent));
    assert.strictEqual(names[names.length - 1], 'Шумоглушитель ГТК 315');
  });

  await t('printable document: rendered in #doc', async () => {
    const a = await boot();
    a.click('#btn-example');
    a.click('#btn-generate');
    assert.ok(a.text('#doc .doc-title').includes('Коммерческое предложение № 1'), a.text('#doc .doc-title'));
    assert.ok(a.text('#doc [data-total]'), 'total present');
    assert.ok(a.text('#doc [data-vat]'), 'vat present');
    assert.ok(a.text('#doc [data-words]'), 'words present');
    assert.ok(a.text('#doc .cond').includes('Условия поставки и оплаты'));
    // самодостаточность: нет внешних ссылок на стили в рендере
    assert.ok(!/<script|<link/.test(a.$('#doc').innerHTML));
  });

  await t('AI-block: presence and auth-status', async () => {
    const a = await boot();
    assert.ok(a.$('#sec-ai'), 'no #sec-ai section');
    assert.ok(a.$('#ai-categorize'), 'no #ai-categorize button');
    assert.ok(a.$('#ai-check'), 'no #ai-check button');
    a.click('#btn-settings');
    assert.ok(a.$('#ai-cookie'), 'no #ai-cookie in settings');
    assert.ok(a.$('#ai-token'), 'no #ai-token in settings');
    assert.ok(a.$('#ai-model'), 'no #ai-model in settings');
    assert.ok(a.$('#ai-login'), 'no #ai-login button in settings');
    assert.strictEqual(a.val('#ai-model'), 'deepseek-reasoner');
    // без авторизации — статус «не настроено»
    assert.ok(a.text('#ai-status').includes('не настроено'), 'status: ' + a.text('#ai-status'));
  });

  await t('AI-block: action without auth shows error', async () => {
    const a = await boot();
    // добавим позицию, чтобы AI-действие дошло до вызова модели
    const nameInput = a.$$('.invoice')[0].querySelector('[data-f="name"]');
    nameInput.value = 'Воздуховод круглый Ø315';
    nameInput.dispatchEvent(new a.win.Event('input', { bubbles: true }));
    a.click('#ai-categorize');
    // aiCall без auth ошибается синхронно — результат показывается
    await new Promise(r => setTimeout(r, 50));
    assert.ok(!a.hidden('#ai-result'), 'ai-result hidden');
    assert.ok(a.text('#ai-result').includes('Не настроена авторизация'), 'ai-result: ' + a.text('#ai-result'));
  });

  await t('AI-block: login button without bridge shows toast', async () => {
    const a = await boot();
    a.click('#btn-settings');
    a.click('#ai-login');
    await new Promise(r => setTimeout(r, 30));
    assert.ok(a.text('#toast').includes('Окно входа'), 'toast: ' + a.text('#toast'));
  });

  await t('draft autosave + restore', async () => {
    const a = await boot();
    a.setVal('#buyer', 'ООО «Тест»');
    a.radio('delivery-included', 'no');
    a.setVal('#delivery-term', '3 дня');
    a.setVal('#payment-type', 'postpay', 'change');
    a.setVal('#payment-term', 'сразу');
    a.setVal('#sup-phone', '123-45-67');
    a.click('[data-act="inv-add"]');
    const sup = a.$$('.invoice')[1].querySelector('[data-f="supplier"]');
    sup.value = 'ООО «Поставщик 2»'; sup.dispatchEvent(new a.win.Event('input', { bubbles: true }));
    await new Promise(r => setTimeout(r, 500));
    assert.ok(a.text('#autosave-note').includes('сохранён'));
    const b = await boot(a.storage());
    assert.strictEqual(b.val('#buyer'), 'ООО «Тест»');
    assert.strictEqual(b.val('#payment-type'), 'postpay');
    assert.ok(b.$('input[name="delivery-included"][value="no"]').checked);
    assert.ok(b.hidden('#f-delivery-cost'));
    assert.strictEqual(b.val('#sup-phone'), '123-45-67');
    assert.strictEqual(b.$$('.invoice').length, 2);
    assert.strictEqual(b.$$('.invoice')[1].querySelector('[data-f="supplier"]').value, 'ООО «Поставщик 2»');
    // битый черновик — приложение всё равно открывается
    const c = await boot({ 'kp-assistant.draft.v1': '{oops' });
    assert.strictEqual(c.val('#number'), '1');
    assert.deepStrictEqual(c.errors, []);
  });

  await t('responsible surname: prompt at startup replaces manager signer', async () => {
    // первый запуск — модальное окно фамилии открыто
    const a = await boot();
    assert.ok(!a.hidden('#resp-overlay'), 'modal should open on first run');
    assert.strictEqual(a.val('#number'), '1', 'numbering starts from 1');
    // ввод фамилии и сохранение
    a.setVal('#resp-input', 'Иванов');
    a.click('#resp-ok');
    assert.ok(a.hidden('#resp-overlay'), 'modal closed');
    assert.strictEqual(JSON.parse(a.storage()['kp-assistant.responsible.v1']), 'Иванов');
    // фамилия подставляется в подпись менеджера вместо дефолтного значения
    a.click('#btn-example');
    a.click('#btn-generate');
    assert.ok(a.text('#doc .signs').includes('Менеджер Иванов'), a.text('#doc .signs'));
    assert.ok(!a.text('#doc .signs').includes('Пономарев'), 'default manager replaced');
    // при повторном запуске с сохранённой фамилией окно не появляется
    const b = await boot({ 'kp-assistant.responsible.v1': JSON.stringify('Иванов') });
    assert.ok(b.hidden('#resp-overlay'), 'modal not shown when already set');
  });

  console.log('\nALL UI TESTS PASSED (' + n + ')');
})().catch(e => { console.error(e); process.exit(1); });
````

## File: src/renderer/index.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Помощник по КП</title>
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'none'; object-src 'none'; base-uri 'none'">
<link rel="stylesheet" href="styles.css">
<link rel="stylesheet" href="doc.css" id="doc-css-link">
</head>
<body>

<header class="topbar no-print">
  <div class="topbar-inner">
    <div class="brand">
      <span class="brand-mark">КП</span>
      <div>
        <div class="brand-title">Помощник по КП</div>
        <div class="brand-sub">Работает офлайн · данные никуда не отправляются</div>
      </div>
    </div>
    <div class="topbar-actions">
      <button class="btn" id="btn-registry" title="История сформированных КП">Реестр КП</button>
      <button class="btn" id="btn-settings" title="Наценки, порог, НДС и AI">Настройки</button>
      <button class="btn" id="btn-new" title="Следующий номер, чистая форма">Новое КП</button>
    </div>
  </div>
</header>

<main class="wrap no-print" id="editor">
  <p class="lead">Номер, дата и хотя бы одна позиция обязательны. Покупатель, условия поставки/оплаты/доставки и названия поставщиков — по желанию: КП формируется и без них.</p>

  <section class="card" id="sec-buyer">
    <h2><span class="step">1</span> Покупатель</h2>
    <div class="grid">
      <div class="field col-3">
        <label for="number">Номер КП</label>
        <input id="number" type="text" inputmode="numeric">
      </div>
      <div class="field col-3">
        <label for="date">Дата</label>
        <input id="date" type="date">
      </div>
      <div class="field col-12">
        <label for="buyer">Покупатель <span class="tag opt">необязательно</span></label>
        <textarea id="buyer" rows="2" placeholder="ООО «Ромашка», ИНН, КПП, адрес"></textarea>
      </div>
    </div>
  </section>

  <section class="card" id="sec-delivery">
    <h2><span class="step">2</span> Условия поставки <span class="tag opt">необязательно</span></h2>
    <div class="grid">
      <div class="field col-3">
        <span class="lbl">Доставка</span>
        <div class="radios" id="delivery-included">
          <label><input type="radio" name="delivery-included" value="yes"> Включена</label>
          <label><input type="radio" name="delivery-included" value="no"> Нет</label>
        </div>
      </div>
      <div class="field col-3" id="f-delivery-cost">
        <label for="delivery-cost">Стоимость доставки</label>
        <input id="delivery-cost" type="text" placeholder="5 000,00 или «бесплатно»">
      </div>
      <div class="field col-6" id="f-delivery-where">
        <label for="delivery-where">Куда доставить</label>
        <input id="delivery-where" type="text" placeholder="г. Москва, ул. Ленина, д. 1">
      </div>
      <div class="field col-12">
        <label for="delivery-term">Срок поставки</label>
        <input id="delivery-term" type="text" placeholder="10 рабочих дней с момента оплаты">
      </div>
    </div>
  </section>

  <section class="card" id="sec-payment">
    <h2><span class="step">3</span> Условия оплаты <span class="tag opt">необязательно</span></h2>
    <div class="grid">
      <div class="field col-4">
        <label for="payment-type">Тип оплаты</label>
        <select id="payment-type">
          <option value="">— выберите —</option>
          <option value="prepay">Предоплата</option>
          <option value="postpay">По факту</option>
          <option value="partial">Частичная</option>
        </select>
      </div>
      <div class="field col-4" id="f-payment-percent">
        <label for="payment-percent">Предоплата, %</label>
        <input id="payment-percent" type="text" inputmode="decimal" placeholder="100">
      </div>
      <div class="field col-4" id="f-payment-term">
        <label for="payment-term">Срок оплаты</label>
        <input id="payment-term" type="text" placeholder="в течение 5 рабочих дней">
      </div>
      <div class="field col-12" id="f-payment-rest">
        <label for="payment-rest">Остаток оплаты (для частичной)</label>
        <input id="payment-rest" type="text" placeholder="по факту поставки в течение 5 рабочих дней">
      </div>
    </div>
  </section>

  <section class="card" id="sec-invoices">
    <h2><span class="step">4</span> Счета поставщиков</h2>
    <p class="hint" style="margin: -6px 0 12px">Добавьте счёт от каждого поставщика (название поставщика — необязательно). Позиции вводите построчно (Enter — следующее поле, Enter в «Цене» — новая строка) или загрузите из файла. На первом счёте можно поставить «Приоритет» — его позиции без наценки.</p>
    <datalist id="supplier-list"></datalist>
    <div id="invoices"></div>
  </section>

  <section class="card" id="sec-ai">
    <h2><span class="step">5</span> AI-помощник</h2>
    <p class="hint" style="margin: -6px 0 12px">DeepSeek помогает быстрее готовить КП. Для начала включите AI в «Настройки → AI-помощник».</p>
    <div class="inline">
      <button class="btn" id="ai-categorize" type="button">AI: категории для позиций</button>
      <button class="btn" id="ai-check" type="button">AI: проверить формулировки</button>
      <span class="hint" id="ai-busy"></span>
    </div>
    <div id="ai-result" hidden style="margin-top: 10px"></div>
  </section>

  <section class="card live" id="sec-live" hidden>
    <h2>Промежуточный итог <span class="tag opt">авто</span></h2>
    <div class="grid">
      <div class="field col-4"><label>Позиций</label><div class="static" id="live-count">—</div></div>
      <div class="field col-4"><label>Итого с НДС</label><div class="static money" id="live-total">—</div></div>
      <div class="field col-4"><label>НДС 22%</label><div class="static money" id="live-vat">—</div></div>
    </div>
    <p class="hint" id="live-note"></p>
  </section>

  <details class="card" id="sec-supplier">
    <summary>Поставщик, банк и подписанты</summary>
    <div class="grid">
      <div class="field col-6"><label for="sup-name">Наименование поставщика</label><input id="sup-name" type="text"></div>
      <div class="field col-3"><label for="sup-inn">ИНН</label><input id="sup-inn" type="text"></div>
      <div class="field col-3"><label for="sup-kpp">КПП</label><input id="sup-kpp" type="text"></div>
      <div class="field col-6"><label for="sup-address">Адрес</label><input id="sup-address" type="text"></div>
      <div class="field col-6"><label for="sup-phone">Телефоны</label><input id="sup-phone" type="text"></div>
      <div class="field col-6"><label for="sup-bank">Банк получателя</label><input id="sup-bank" type="text"></div>
      <div class="field col-3"><label for="sup-bik">БИК</label><input id="sup-bik" type="text"></div>
      <div class="field col-3"><label for="sup-ks">к/с</label><input id="sup-ks" type="text"></div>
      <div class="field col-3"><label for="sup-rs">р/с</label><input id="sup-rs" type="text"></div>
      <div class="field col-4"><label for="sign-director">Руководитель</label><input id="sign-director" type="text"></div>
      <div class="field col-4"><label for="sign-accountant">Бухгалтер</label><input id="sign-accountant" type="text"></div>
      <div class="field col-4"><label for="sign-manager">Менеджер</label><input id="sign-manager" type="text"></div>
    </div>
    <p class="hint"><button class="btn" id="btn-reset-supplier" type="button">Вернуть реквизиты по умолчанию</button></p>
  </details>

  <div class="generate-bar">
    <div id="errors" class="errors" hidden></div>
    <button class="btn primary big" id="btn-generate" type="button">Сформировать КП</button>
    <button class="btn" id="btn-example" type="button" title="Заполнить примером">Пример</button>
    <button class="btn" id="btn-clear" type="button" title="Убрать все счета, остальное оставить">Очистить счета</button>
    <span class="hint" id="autosave-note"></span>
  </div>
</main>

<section class="preview no-print" id="preview" hidden>
  <div class="preview-toolbar">
    <button class="btn" id="btn-print" type="button">Печать</button>
    <button class="btn primary" id="btn-pdf" type="button">Сохранить в PDF</button>
    <button class="btn" id="btn-excel" type="button">Скачать КП (Excel)</button>
    <span class="spacer"></span>
    <button class="btn" id="btn-next" type="button">Новое КП →</button>
  </div>
  <div id="stale" class="stale" hidden>Данные изменились после расчёта. Нажмите «Сформировать КП», чтобы пересчитать документ.</div>
  <button id="undo-toast" class="undo-toast" type="button" hidden>Отменить последнее действие (Ctrl+Z)</button>
  <div class="card checks" id="checks"></div>
</section>

<div class="doc-wrap" id="doc-wrap" hidden>
  <div class="page" id="doc"></div>
</div>

<div class="overlay no-print" id="settings-overlay" hidden>
  <div class="modal">
    <h3>Настройки</h3>
    <div class="grid">
      <div class="field col-3"><label for="rule-markup">Наценка, %</label><input id="rule-markup" type="text" inputmode="decimal"></div>
      <div class="field col-3"><label for="rule-markup-alt">Наценка при пересчёте, %</label><input id="rule-markup-alt" type="text" inputmode="decimal"></div>
      <div class="field col-3"><label for="rule-threshold">Порог, ₽</label><input id="rule-threshold" type="text" inputmode="decimal"></div>
      <div class="field col-3"><label for="rule-vat">НДС, %</label><input id="rule-vat" type="text" inputmode="decimal"></div>
      <div class="field col-12"><label class="check"><input type="checkbox" id="rule-threshold-enabled"> Включить автозамену наценки по порогу (иначе наценка остаётся явно заданной)</label></div>
    </div>
    <hr class="sep">
    <h3>AI-помощник (DeepSeek)</h3>
    <p class="hint">Нажмите «Войти в DeepSeek» — откроется окно: войдите и нажмите «Готово — войти в приложение». Cookie и токен сохранятся автоматически.</p>
    <div class="inline" style="margin-bottom: 10px">
      <button class="btn primary" id="ai-login" type="button">Войти в DeepSeek</button>
      <span class="hint" id="ai-status">не настроено</span>
    </div>
    <div class="grid">
      <div class="field col-12"><label for="ai-cookie">Cookie (или оставьте пустым — соберётся автоматически)</label><textarea id="ai-cookie" rows="2" placeholder="ds_session_id=...; другой=..."></textarea></div>
      <div class="field col-12"><label for="ai-token">Токен (userToken)</label><input id="ai-token" type="password" placeholder="значение userToken"></div>
      <div class="field col-12"><label for="ai-apikey">API-ключ DeepSeek (ds-...) — официальный API, вместо cookie+токен</label><input id="ai-apikey" type="password" placeholder="ds-... (можно оставить пустым)"></div>
      <div class="field col-6"><label for="ai-model">Модель</label>
        <select id="ai-model">
          <option value="deepseek-reasoner">deepseek-reasoner (с рассуждением)</option>
          <option value="deepseek-chat">deepseek-chat (быстрее)</option>
        </select>
      </div>
    </div>
    <div class="modal-actions">
      <button class="btn" id="settings-reset" type="button">По умолчанию</button>
      <button class="btn" id="settings-cancel" type="button">Отмена</button>
      <button class="btn primary" id="settings-ok" type="button">Сохранить</button>
    </div>
  </div>
</div>

<div class="overlay no-print" id="registry-overlay" hidden>
  <div class="modal wide">
    <h3>Реестр КП</h3>
    <div class="inline" style="margin-bottom: 10px">
      <input id="registry-search" type="text" placeholder="Поиск по номеру, покупателю, поставщику">
      <button class="btn" id="registry-csv" type="button">Скачать CSV</button>
      <button class="btn" id="registry-sheet" type="button">Открыть в Google Sheets</button>
    </div>
    <div class="reg-wrap">
      <table class="reg">
        <thead><tr><th>№</th><th>Дата</th><th>Покупатель</th><th>Позиций</th><th>Наценка</th><th>Итого с НДС</th><th></th></tr></thead>
        <tbody id="registry-body"></tbody>
      </table>
    </div>
    <div class="field" style="margin-top: 10px">
      <label for="sheet-url">Ссылка на таблицу Google Sheets</label>
      <input id="sheet-url" type="text" placeholder="https://docs.google.com/spreadsheets/d/…">
    </div>
    <p class="hint">Каждое сформированное КП попадает сюда автоматически. «Строка» копирует данные для вставки в Google Sheets, «Открыть» возвращает КП в форму.</p>
    <div class="modal-actions">
      <button class="btn" id="registry-open-folder" type="button">Открыть папку реестра</button>
      <button class="btn" id="registry-close" type="button">Закрыть</button>
    </div>
  </div>
</div>

<div class="overlay no-print" id="pdf-overlay" hidden>
  <div class="modal wide">
    <h3>Разбор счёта (PDF, фото, скан)</h3>
    <p class="hint">Вставьте текст счёта (Ctrl+V) или откройте PDF-файл. Найдутся строки вида «наименование — количество — ед. — цена — сумма». Для фото или скан нажмите «Распознать фото».</p>
    <textarea id="pdf-text" placeholder="Поставщик: ООО «ВентКомплект» ИНН 7810000000&#10;1 Воздуховод круглый Ø315 L=1000 12 шт. 980,00 11 760,00&#10;2 Отвод круглый Ø315 90° 6 шт. 620,00 3 720,00"></textarea>
    <div class="modal-actions" style="margin-top: 8px">
      <span class="hint" id="pdf-info"></span>
      <button class="btn" id="pdf-pick" type="button">Открыть PDF-файл</button>
      <button class="btn" id="pdf-ocr" type="button" title="Загрузить фото или скан и прочитать текст нейросетью">Распознать фото</button>
      <button class="btn" id="pdf-ai" type="button" title="AI (DeepSeek) распознаст позиции из текста счёта">AI: распознать позиции</button>
      <button class="btn" id="pdf-cancel" type="button">Отмена</button>
      <button class="btn primary" id="pdf-parse" type="button">Распознать</button>
    </div>
    <div id="pdf-result" hidden>
      <div class="field" style="margin: 12px 0 8px">
        <label for="pdf-supplier">Поставщик из текста счёта (подставится, если поле поставщика пустое)</label>
        <input id="pdf-supplier" type="text">
      </div>
      <div class="field" style="margin: 8px 0">
        <label for="pdf-markup">Наценка для этого счёта (ползунком): <span id="pdf-markup-val"></span></label>
        <input id="pdf-markup" type="range" min="0" max="100" step="0.5" value="15">
        <div class="hint">На «Компании Приоритет» наценка не ставится — для её счёта ползунок не нужен.</div>
      </div>
      <div class="rows-wrap">
        <table class="rows" id="pdf-table">
          <thead><tr><th></th><th>№</th><th>Наименование</th><th>Кол-во</th><th>Ед.</th><th>Цена с НДС</th><th>Сумма в счёте</th></tr></thead>
          <tbody></tbody>
        </table>
      </div>
      <div id="pdf-skipped"></div>
      <div class="modal-actions">
        <span class="hint" id="pdf-warn"></span>
        <button class="btn primary" id="pdf-add" type="button">Добавить выбранные</button>
      </div>
    </div>
  </div>
</div>

<div class="overlay no-print" id="resp-overlay" hidden>
  <div class="modal">
    <h3>Ответственный</h3>
    <p class="hint">Укажите фамилию ответственного. Она подставится в поле «Менеджер» в готовом КП вместо дефолтного значения.</p>
    <div class="field" style="margin-top: 10px">
      <label for="resp-input">Фамилия ответственного</label>
      <input id="resp-input" type="text" placeholder="например, Иванов">
    </div>
    <div class="modal-actions">
      <button class="btn" id="resp-skip" type="button">Пропустить</button>
      <button class="btn primary" id="resp-ok" type="button">Сохранить</button>
    </div>
  </div>
</div>

<div class="toast no-print" id="toast"></div>
<noscript><p style="padding:16px">Для работы приложения нужен JavaScript.</p></noscript>
<script src="core.js"></script>
<script src="doc-css.js"></script>
<script src="util.js"></script>
<script src="app.js"></script>
</body>
</html>
````

## File: src/renderer/styles.css
````css
:root {
    /* Palette: calm slate-ink + single blue accent, neutral surfaces */
    --bg: #eef1f5;
    --panel: #ffffff;
    --ink: #1f2733;
    --muted: #6b7688;
    --line: #e2e6ec;
    --line-strong: #d3d9e1;
    --soft: #f6f7f9;
    --soft-bg: #fafbfc;
    --accent: #2f6fdb;
    --accent-dark: #2359b8;
    --accent-soft: #eaf0fb;
    --ok: #15803d;
    --ok-bg: #ecf8f0;
    --bad: #c0281c;
    --bad-bg: #fcece9;
    --warn: #9a6b00;
    --warn-bg: #fbf1d8;
  }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  html, body { margin: 0; }
  body {
    font: 14px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      "Helvetica Neue", Arial, sans-serif;
    color: var(--ink);
    background: var(--bg);
  }
  button, input, select, textarea { font: inherit; color: inherit; }

  /* ---------- Верхняя панель ---------- */
  .topbar {
    background: var(--panel);
    border-bottom: 1px solid var(--line);
  }
  .topbar-inner {
    max-width: 1120px; margin: 0 auto; padding: 14px 20px;
    display: flex; align-items: center; justify-content: space-between;
    gap: 16px; flex-wrap: wrap;
  }
  .brand { display: flex; align-items: center; gap: 12px; }
  .brand-mark {
    width: 40px; height: 40px; border-radius: 10px;
    background: linear-gradient(135deg, var(--accent), var(--accent-dark));
    color: #fff; display: grid; place-items: center;
    font-weight: 700; letter-spacing: .5px; font-size: 15px;
    box-shadow: 0 2px 8px rgba(47, 111, 219, .3);
  }
  .brand-title { font-size: 17px; font-weight: 700; letter-spacing: -.2px; }
  .brand-sub { font-size: 12px; color: var(--muted); }
  .topbar-actions { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }

  /* ---------- Кнопки ---------- */
  .btn {
    border: 1px solid var(--line-strong); background: var(--panel);
    border-radius: 8px; padding: 8px 14px; cursor: pointer; white-space: nowrap;
    font-size: 14px; transition: background .15s, border-color .15s, box-shadow .15s, transform .05s;
  }
  .btn:hover { background: var(--soft); border-color: var(--accent); }
  .btn:active { transform: translateY(1px); }
  .btn.primary {
    background: var(--accent); border-color: var(--accent); color: #fff;
    font-weight: 600; box-shadow: 0 2px 10px rgba(47, 111, 219, .3);
  }
  .btn.primary:hover { background: var(--accent-dark); border-color: var(--accent-dark); }
  .btn.big { padding: 12px 30px; font-size: 15px; }
  .btn.danger { color: var(--bad); border-color: #e6c5c0; }
  .btn.danger:hover { background: var(--bad-bg); }
  .btn.icon { padding: 4px 9px; line-height: 1.2; }
  .btn.small { padding: 5px 10px; font-size: 13px; }

  /* ---------- Форма ---------- */
  .wrap { max-width: 1120px; margin: 0 auto; padding: 20px 20px 0; }
  .lead { color: var(--muted); margin: 0 0 14px; font-size: 13px; }
  .card {
    background: var(--panel); border: 1px solid var(--line); border-radius: 12px;
    padding: 18px 20px; margin-bottom: 16px;
    box-shadow: 0 1px 2px rgba(31, 39, 51, .04);
  }
  .card h2 {
    margin: 0 0 14px; font-size: 16px; color: var(--ink);
    display: flex; align-items: center; gap: 9px; flex-wrap: wrap;
    letter-spacing: -.2px;
  }
  .step {
    display: inline-grid; place-items: center; width: 24px; height: 24px; border-radius: 7px;
    background: var(--accent-soft); color: var(--accent-dark);
    font-size: 13px; font-weight: 700; flex: none;
  }
  .tag {
    font-size: 11px; font-weight: 500; border: 1px solid var(--line-strong);
    border-radius: 999px; padding: 1px 9px; color: var(--muted);
  }
  .tag.req { color: var(--bad); border-color: #e6c5c0; }
  .tag.opt { color: var(--muted); }
  .grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 14px; }
  .col-3 { grid-column: span 3; }
  .col-4 { grid-column: span 4; }
  .col-6 { grid-column: span 6; }
  .col-12 { grid-column: span 12; }
  .field { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
  .field > label, .lbl { font-size: 12px; color: var(--muted); font-weight: 500; }
  .live .static {
    font-size: 18px; font-weight: 700; color: var(--ink);
    padding: 6px 0 2px; border-bottom: 2px solid var(--accent-soft);
  }
  .live .static.money { color: var(--accent-dark); }
  .live h2 { margin-bottom: 12px; }
  #ai-result {
    border: 1px dashed var(--line-strong); border-radius: 8px;
    padding: 10px 14px; background: var(--soft-bg); font-size: 13px;
  }
  #ai-result .check-line { margin: 0; }
  .static.ok { color: var(--ok); font-size: 13px; font-weight: 600; }

  /* ---------- Поля ввода ---------- */
  input[type=text], input[type=date], select, textarea {
    border: 1px solid var(--line-strong); border-radius: 8px; padding: 9px 11px;
    background: var(--panel); width: 100%; min-width: 0;
    transition: border-color .15s, box-shadow .15s, background .15s;
  }
  textarea { resize: vertical; }
  input:focus, select:focus, textarea:focus {
    outline: none; border-color: var(--accent); background: #fff;
    box-shadow: 0 0 0 3px rgba(47, 111, 219, .16);
  }
  input::placeholder, textarea::placeholder { color: #a8b0bd; }
  .invalid { border-color: var(--bad) !important; background: var(--bad-bg) !important; }
  .section-invalid { border-color: var(--bad) !important; box-shadow: 0 0 0 3px rgba(192, 40, 28, .14); }
  .radios { display: flex; gap: 20px; padding: 7px 0; flex-wrap: wrap; }
  .radios label, .check { display: flex; align-items: center; gap: 7px; cursor: pointer; font-size: 14px; }
  .radios input, .priority-mark input { accent-color: var(--accent); width: 16px; height: 16px; cursor: pointer; }
  .check { margin-top: 10px; color: var(--muted); font-size: 13px; }
  .hint { font-size: 12px; color: var(--muted); margin: 6px 0 0; }
  details.card > summary { cursor: pointer; font-weight: 700; }
  details.card[open] > summary { margin-bottom: 12px; }

  /* ---------- Счета ---------- */
  .invoice {
    border: 1px solid var(--line); border-radius: 12px; margin-bottom: 14px; overflow: hidden;
    box-shadow: 0 1px 2px rgba(31, 39, 51, .04);
  }
  .invoice-head {
    display: flex; gap: 12px; align-items: flex-end; padding: 12px 14px;
    background: var(--soft); border-bottom: 1px solid var(--line); flex-wrap: wrap;
  }
  .invoice-head .field { flex: 1 1 260px; }
  .markup-field { flex: 0 1 230px; }
  .markup-field label { display: flex; align-items: center; gap: 7px; font-size: 12px; color: var(--muted); font-weight: 500; }
  input[type=range] { accent-color: var(--accent); width: 100%; }
  .badge {
    display: inline-block; font-size: 11px; font-weight: 600; padding: 3px 10px; border-radius: 999px;
    border: 1px solid var(--line-strong); color: var(--muted); white-space: nowrap; margin-bottom: 7px;
    background: var(--panel);
  }
  .badge.prio { color: var(--ok); border-color: #c4e6d0; background: var(--ok-bg); }
  .badge.markup { color: var(--warn); border-color: #ecd6a6; background: var(--warn-bg); }
  .priority-mark {
    display: inline-flex; align-items: center; gap: 6px; cursor: pointer; white-space: nowrap;
    font-size: 13px; margin-bottom: 7px; user-select: none;
  }
  .rows-wrap { overflow-x: auto; }
  table.rows { width: 100%; border-collapse: collapse; min-width: 900px; }
  table.rows th {
    text-align: left; font-size: 11px; color: var(--muted); font-weight: 600;
    padding: 9px 10px; border-bottom: 1px solid var(--line); text-transform: uppercase;
    letter-spacing: .4px; background: var(--soft);
  }
  table.rows td { padding: 4px 8px; border-bottom: 1px solid #f0f2f5; vertical-align: middle; }
  table.rows tr:last-child td { border-bottom: 0; }
  table.rows tr:hover td { background: var(--soft-bg); }
  table.rows td.no { width: 34px; text-align: center; color: var(--muted); }
  table.rows td.w-qty { width: 96px; }
  table.rows td.w-unit { width: 84px; }
  table.rows td.w-price { width: 124px; }
  table.rows td.w-kind { width: 96px; }
  table.rows td.w-cat { width: 236px; }
  table.rows td.w-del { width: 44px; text-align: center; }
  table.rows input, table.rows select { padding: 6px 8px; font-size: 13px; }
  .invoice-foot {
    display: flex; justify-content: space-between; align-items: center; gap: 10px;
    padding: 10px 14px; flex-wrap: wrap; font-size: 12px; color: var(--muted);
    background: var(--soft);
  }

  /* ---------- Кнопка формирования ---------- */
  .generate-bar {
    position: sticky; bottom: 0; z-index: 5;
    background: rgba(246, 247, 249, .97); backdrop-filter: blur(6px);
    padding: 14px 0 16px; display: flex; gap: 12px; align-items: center; flex-wrap: wrap;
    border-top: 1px solid var(--line);
  }
  .errors {
    flex: 1 1 100%; background: var(--bad-bg); border: 1px solid #e6c5c0; color: var(--bad);
    border-radius: 8px; padding: 10px 14px;
  }
  .errors ul { margin: 6px 0 0; padding-left: 18px; }

  /* ---------- Окно вставки ---------- */
  .overlay {
    position: fixed; inset: 0; background: rgba(31, 39, 51, .45); z-index: 50;
    display: grid; place-items: center; padding: 16px;
  }
  .modal {
    background: var(--panel); border: 1px solid var(--line); border-radius: 14px;
    width: min(780px, 100%); padding: 20px; box-shadow: 0 24px 60px rgba(31, 39, 51, .25);
  }
  .modal h3 { margin: 0 0 8px; font-size: 17px; }
  .modal textarea {
    height: 220px; font-family: Consolas, "Courier New", monospace; font-size: 12px; white-space: pre;
  }
  .modal-actions { display: flex; justify-content: flex-end; align-items: center; gap: 8px; margin-top: 14px; }
  .modal-actions .hint { margin: 0 auto 0 0; }
  .modal.wide { width: min(1080px, 100%); max-height: calc(100vh - 32px); overflow: auto; }
  .inline { display: flex; gap: 8px; align-items: center; }
  .inline > select, .inline > input { flex: 1 1 auto; }
  .tag-warn { color: var(--warn); }
  .skip-list { margin: 6px 0 0; padding-left: 18px; font-size: 12px; color: var(--warn); max-height: 120px; overflow: auto; }
  .skip-list li { margin: 2px 0; }
  #pdf-skipped { margin: 8px 0; }
  #pdf-skipped:empty { display: none; }
  .reg-wrap { max-height: 46vh; overflow: auto; border: 1px solid var(--line); border-radius: 8px; }
  table.reg { width: 100%; border-collapse: collapse; font-size: 13px; }
  table.reg th {
    position: sticky; top: 0; background: var(--soft); text-align: left; font-size: 11px;
    color: var(--muted); font-weight: 600; padding: 8px 10px; border-bottom: 1px solid var(--line);
    text-transform: uppercase; letter-spacing: .4px;
  }
  table.reg td { padding: 8px 10px; border-bottom: 1px solid #f0f2f5; vertical-align: top; }
  table.reg td.num { text-align: right; white-space: nowrap; }
  table.reg td.acts { white-space: nowrap; text-align: right; }
  table.reg td.acts .btn + .btn { margin-left: 4px; }
  table.reg .empty { text-align: center; color: var(--muted); padding: 18px; }
  .modal .rows-wrap { max-height: 40vh; overflow: auto; border: 1px solid var(--line); border-radius: 8px; }
  .modal table.rows { min-width: 760px; }
  .modal table.rows td.w-chk { width: 34px; text-align: center; }
  .modal table.rows td.w-sum { width: 130px; color: var(--muted); white-space: nowrap; }

  /* ---------- Результат ---------- */
  .preview { max-width: 1120px; margin: 0 auto; padding: 20px 20px 0; }
  .preview-toolbar { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-bottom: 14px; }
  .preview-toolbar .spacer { flex: 1 1 auto; }
  .stale {
    background: var(--warn-bg); border: 1px solid #ecd6a6; color: var(--warn);
    border-radius: 8px; padding: 9px 14px; margin-bottom: 14px;
  }
  /* 3.15: тост-кнопка «отменить» — поверхность под действие */
  .undo-toast {
    position: fixed; right: 22px; bottom: 22px; z-index: 60;
    background: var(--ink); color: #fff; border: 1px solid var(--accent);
    border-radius: 10px; padding: 11px 18px; font-size: 14px; cursor: pointer;
    box-shadow: 0 8px 24px rgba(31, 39, 51, 0.28);
    transition: opacity 0.2s, transform 0.2s;
  }
  .undo-toast:hover { background: var(--accent-dark); }
  /* чекбокс «порог» в настройках — совпадает с современным стилем форм */
  #rule-threshold-enabled {
    width: 16px; height: 16px; accent-color: var(--accent); cursor: pointer;
    vertical-align: middle; margin-right: 6px;
  }
  /* поле API-ключа в настройках AI */
  #ai-apikey { width: 100%; }
  .checks h3 { margin: 0 0 8px; font-size: 15px; }
  .check-line { display: flex; gap: 8px; padding: 4px 0; font-size: 13px; }
  .check-line .ico { color: var(--ok); font-weight: 700; flex: none; }
  .check-line.bad { color: var(--bad); }
  .check-line.bad .ico { color: var(--bad); }
  .check-line.warn { color: var(--warn); }
  .check-line.warn .ico { color: var(--warn); }
  .check-sup { color: var(--muted); font-size: 12px; margin: 8px 0 0; padding-left: 26px; }
  .check-sup div { padding: 1px 0; }
  .doc-wrap { overflow-x: auto; padding: 20px 12px 60px; }

  .toast {
    position: fixed; right: 18px; bottom: 18px; z-index: 60;
    background: var(--ink); color: #fff; padding: 11px 16px; border-radius: 9px;
    box-shadow: 0 10px 28px rgba(31, 39, 51, .3); opacity: 0; transform: translateY(8px);
    transition: opacity .2s, transform .2s; pointer-events: none; font-size: 13px;
  }
  .toast.show { opacity: 1; transform: none; }

  @media (max-width: 760px) {
    .col-3, .col-4, .col-6 { grid-column: span 12; }
  }
  @media print {
    .no-print { display: none !important; }
    body { background: #fff; }
    .doc-wrap { padding: 0; overflow: visible; }
  }
````

## File: src/main.js
````javascript
/* =====================================================================
   Основной процесс приложения «Помощник по КП».
   - открывает и хранит окно,
   - хранит данные в файле рядом с программой,
   - открывает PDF-счета и сохраняет КП в PDF без диалога печати.
   ===================================================================== */
const { app, BrowserWindow, ipcMain, dialog, shell, Menu, session, net } = require('electron');
const path = require('path');
const fs = require('fs');

/* ---------- HTTP-transport через Chromium-сетевой стек (net) ----------
   CloudFront/WAF на chat.deepseek.com блокирует Node-fetch по TLS
   fingerprint. Electron `net` использует Chromium-сеть — запрос проходит
   как настоящий браузер. Возвращает объект, совместимый с fetch-Response
   (имеет status, ok, headers.get, text() и body.getReader() для SSE). */
function makeNetTransport() {
  return async function netTransport(url, { method = 'GET', headers, body } = {}) {
    return new Promise((resolve, reject) => {
      const req = net.request(url);
      const respHeaders = {};
      let collected = '';
      const reader = {
        _resolve: null,
        _chunks: [],
        _done: false,
        async read() {
          if (this._chunks.length) return { value: this._chunks.shift(), done: false };
          if (this._done) return { value: undefined, done: true };
          return new Promise((res) => { this._resolve = res; });
        },
        _push(chunk) {
          if (this._resolve) { this._resolve({ value: chunk, done: false }); this._resolve = null; }
          else this._chunks.push(chunk);
        },
        _finish() {
          this._done = true;
          if (this._resolve) { this._resolve({ value: undefined, done: true }); this._resolve = null; }
        },
      };
      req.on('response', (response) => {
        response.headers.forEach((value, key) => { respHeaders[key] = value; });
        let controller = null;
        const stream = new ReadableStream({
          start(c) { controller = c; },
        });
        response.on('data', (chunk) => {
          collected += chunk.toString('utf8');
          if (controller) controller.enqueue(chunk);
        });
        response.on('end', () => {
          if (controller) controller.close();
          resolve({
            status: response.statusCode,
            ok: response.statusCode >= 200 && response.statusCode < 300,
            headers: { get: (k) => respHeaders[k.toLowerCase()] || respHeaders[k] || null },
            text: async () => collected,
            body: stream,
          });
        });
        response.on('error', (err) => { if (controller) controller.error(err); reject(err); });
      });
      req.on('error', (err) => { reader._finish(); reject(err); });
      if (headers) for (const [k, v] of Object.entries(headers)) req.setHeader(k, v);
      if (body !== undefined && body !== null) req.write(body);
      req.end();
    });
  };
}

const isDev = !app.isPackaged && process.env.KP_DEV === '1';

/* ---------- Оптимизация запуска и ОЗУ ----------
   Приложение — форма без графических нагрузок. GPU-акселерация Chromium
   тратит время на инициализацию подсистемы и дольше держит ОЗУ.
   Печать/PDF используют software-render, поэтому отключение безопасно и
   ускоряет старт, снижая пороговое потребление памяти. */
if (!isDev) {
  app.disableHardwareAcceleration();
}
app.commandLine.appendSwitch('disable-gpu-compositing');

/* ---------- Хранилище ---------- */
/* 3.11: хранилище разделено по зонам — не один крупный store.json,
   а отдельные файлы: settings, draft, registry, deepseek, others.
   API store:get/store:set остаётся прежним; чтение объединяет зоны. */
let storeFiles = null;

function dataDir() {
  // в инсталляции/портативной сборке — рядом с приложением; в разработке — в профилях
  try {
    return path.join(app.getPath('userData'), 'kp-data');
  } catch (e) {
    return path.join(process.cwd(), 'kp-data');
  }
}

// зона по ключу: настройки/реестр/черновик/DeepSeek
const ZONE_KEYS = {
  'kp-assistant.rules.v1': 'settings',
  'kp-assistant.profiles.v1': 'settings',
  'kp-assistant.templates.v1': 'settings',
  'kp-assistant.suppliers.v1': 'settings',
  'kp-assistant.lastNumber.v1': 'settings',
  'kp-assistant.sheetUrl.v1': 'settings',
  'kp-assistant.responsible.v1': 'settings',
  'kp-assistant.draft.v1': 'draft',
  'kp-assistant.registry.v1': 'registry',
  'kp-assistant.deepseek.v1': 'deepseek',
};
function zoneOf(key) { return ZONE_KEYS[key] || 'others'; }

function storePaths() {
  if (storeFiles) return storeFiles;
  const dir = dataDir();
  fs.mkdirSync(dir, { recursive: true });
  storeFiles = {
    settings: path.join(dir, 'settings.json'),
    draft: path.join(dir, 'draft.json'),
    registry: path.join(dir, 'registry.json'),
    deepseek: path.join(dir, 'deepseek.json'),
    others: path.join(dir, 'store.json'),
  };
  return storeFiles;
}

function storeReadZone(zone) {
  try {
    const p = storePaths()[zone];
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch (e) { return {}; }
}

function storeWriteZone(zone, obj) {
  const p = storePaths()[zone];
  const tmp = p + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 2), 'utf8');
  fs.renameSync(tmp, p);
}

function storeLoad() {
  const paths = storePaths();
  const data = {};
  for (const zone of Object.keys(paths)) {
    const zoneData = storeReadZone(zone);
    for (const k of Object.keys(zoneData)) data[k] = zoneData[k];
  }
  return data;
}

function storeSave(obj) {
  // запись — по зонам: каждая зона сохраняется в свой файл
  const byZone = {};
  for (const k of Object.keys(obj)) {
    const z = zoneOf(k);
    (byZone[z] = byZone[z] || {})[k] = obj[k];
  }
  for (const zone of Object.keys(byZone)) {
    // дописываем в зону те ключи, которые уже есть в файле
    const existing = storeReadZone(zone);
    const merged = Object.assign(existing, byZone[zone]);
    storeWriteZone(zone, merged);
  }
}

ipcMain.handle('store:get', (e, key) => {
  const data = storeLoad();
  return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
});

ipcMain.handle('store:set', (e, key, value) => {
  const data = storeLoad();
  data[key] = value;
  storeSave(data);
  return true;
});

/* ---------- Сохранение файлов ---------- */
ipcMain.handle('save-file', async (e, filename, content) => {
  const ext = path.extname(filename).replace(/^\./, '').toLowerCase();
  const { canceled, filePath } = await dialog.showSaveDialog({
    title: 'Сохранить файл',
    defaultPath: filename,
    filters: ext ? [{ name: 'Файл', extensions: [ext] }] : [{ name: 'Любой файл', extensions: ['*'] }],
  });
  if (canceled || !filePath) return { canceled: true };
  fs.writeFileSync(filePath, content, 'utf8');
  shell.showItemInFolder(filePath);
  return { canceled: false, filePath };
});

/* Сохранение в указанную папку без диалога (реестр КП на рабочем столе).
   Создаёт папку, если её нет, перезаписывает файл с таким именем. */
ipcMain.handle('save-to-folder', async (e, folder, filename, content) => {
  try {
    if (!folder) return { ok: false, error: 'нет папки' };
    fs.mkdirSync(folder, { recursive: true });
    const filePath = path.join(folder, filename);
    fs.writeFileSync(filePath, content, 'utf8');
    return { ok: true, filePath };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

/* Открытие папки в файловом explorer'е */
ipcMain.handle('open-folder', async (e, folder) => {
  try { if (folder) shell.openPath(folder); return { ok: true }; }
  catch (err) { return { ok: false, error: err.message }; }
});

/* Путъ к папке «Рабочий стол» */
ipcMain.handle('desktop-path', () => {
  try { return { ok: true, path: app.getPath('desktop') }; }
  catch (e) { return { ok: false, path: '' }; }
});

/* ---------- Открытие PDF-счета ---------- */
ipcMain.handle('pick-pdf', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    title: 'Счет для заполнения (PDF)',
    properties: ['openFile'],
    filters: [{ name: 'PDF', extensions: ['pdf'] }, { name: 'Любой файл', extensions: ['*'] }],
  });
  if (canceled || !filePaths.length) return { canceled: true, text: '', filePath: '' };
  const filePath = filePaths[0];
  let text = '';
  try {
    text = extractText(filePath);
  } catch (err) {
    text = '';
  }
  return { canceled: false, text, filePath };
});

/* извлекаем текст из PDF без сторонних зависимостей: разбираем
   FlateDecode-потоки страниц и берём текстовые операторы (Tj/TJ).
   Для текстовых PDF достаточно; сканированные счета не читаем. */
/* =====================================================================
   Извлечение текста из PDF.
   Поддерживает:
   - простые шрифты (WinAnsi/Simple) — строки в скобках () и hex <>;
   - составные шрифты Type0/CID с Encoding /Identity-H и ToUnicode CMap:
     текст — это 2-байтные CID-коды, которые переводятся в символы через
     CMap, привязанный к текущему шрифту (оператор Tf).
   ===================================================================== */

/* 3.8: лимит размера PDF (50 МБ). 3.10: защита от ошибок разбора —
   некорректный файл даёт читаемую ошибку, а не падение приложения. */
const PDF_MAX_BYTES = 50 * 1024 * 1024;
function extractText(filePath) {
  let raw;
  try {
    const st = fs.statSync(filePath);
    if (st.size > PDF_MAX_BYTES) {
      const err = new Error('Файл PDF слишком большой (более 50 МБ) — разбор отменён.');
      err.isTooLarge = true;
      throw err;
    }
    raw = fs.readFileSync(filePath);
  } catch (e) {
    if (e.isTooLarge) throw e;
    const err = new Error('Не удалось прочитать PDF-файл: ' + e.message);
    err.isReadError = true;
    throw err;
  }
  if (!raw || raw.length === 0) {
    const err = new Error('PDF-файл пустой.');
    err.isReadError = true;
    throw err;
  }

  // ---- 1. Разобрали объекты PDF ----
  let objs;
  try {
    objs = parsePdfObjects(raw);
  } catch (e) {
    const err = new Error('Не удалось разобрать PDF (некорректный файл): ' + e.message);
    err.isParseError = true;
    throw err;
  }

  // ---- 2. Собрать CMap для каждого шрифта ----
  // cmapsByFont: {fontObjNum -> Map(cid -> char)}
  const cmapsByFont = new Map();
  for (const [num, body] of Object.entries(objs)) {
    const tu = /\/ToUnicode\s+(\d+)\s+0\s+R/.exec(body);
    if (!tu) continue;
    const cmapObj = objs[tu[1]];
    if (!cmapObj) continue;
    const stream = objStream(cmapObj);
    if (!stream) continue;
    const text = inflateIfZlib(stream).toString('latin1');
    if (text.includes('beginbfchar') || text.includes('beginbfrange')) {
      cmapsByFont.set(Number(num), parseCMap(text));
    }
  }

  // ---- 3. Собрать mapping: шрифт-имя (F1/F2/…) → CMap ----
  // Для этого ищем в объектах страницы /Font << /F1 9 0 R … >>,
  // затем по номеру шрифта-объекта берём его CMap.
  const fontCmaps = {}; // { "F1": Map, ... }
  for (const [num, body] of Object.entries(objs)) {
    const fm = /\/Font\s*<<([^>]*)>>/.exec(body);
    if (!fm) continue;
    const refRe = /\/(F\d+)\s+(\d+)\s+0\s+R/g;
    let rm;
    while ((rm = refRe.exec(fm[1]))) {
      const fontObjNum = rm[2];
      if (cmapsByFont.has(Number(fontObjNum))) {
        fontCmaps[rm[1]] = cmapsByFont.get(Number(fontObjNum));
      }
    }
  }

  // Декодировщик строки для шрифта: 2-байтные коды → символы через CMap.
  // Если CMap отсутствует — как UTF-16BE, если печатно, иначе latin1.
  const decodeForFont = (cmap) => (bytes) => {
    if (!cmap) return decodeGeneric(bytes);
    let out = '';
    for (let i = 0; i + 1 < bytes.length; i += 2) {
      const code = (bytes[i] << 8) | bytes[i + 1];
      out += cmap.get(code) || '';
    }
    return out;
  };

  // ---- 4. Разобрали content-потоки (только с Tf/Tj/TJ) ----
  const streams = collectStreams(raw);
  const out = [];
  for (const st of streams) {
    const data = inflateIfZlib(st);
    if (!data) continue;
    const s = data.toString('latin1');
    // пропускаем не-content-стримы (font-программы, изображения и т.п.)
    if (!/\bTf\b/.test(s) && !/\bT[jJ]\b/.test(s)) continue;
    const text = parseContentStream(s, fontCmaps, decodeForFont);
    if (text) out.push(text);
  }
  return out.join('\n');
}

/* ---- утилиты ---- */
function inflateIfZlib(bytes) {
  const b = Buffer.from(bytes);
  try {
    if (b[0] === 0x78 || (b[0] === 0x1f && b[1] === 0x8b)) {
      return zlib.inflateSync(b);
    }
  } catch (e) { /* не zlib — оставляем как есть */ }
  return b;
}

function inflate(bytes) {
  const zlib = require('zlib');
  return zlib.inflateSync(Buffer.from(bytes));
}

/* собрать все stream-потоки из PDF (нативный Buffer.indexOf — быстрый) */
function collectStreams(raw) {
  const streams = [];
  let i = 0;
  while (i < raw.length) {
    const idx = raw.indexOf('stream', i);
    if (idx < 0) break;
    let s = idx + 6;
    if (raw[s] === 0x0d && raw[s + 1] === 0x0a) s += 2;
    else if (raw[s] === 0x0a) s += 1;
    let e = raw.indexOf('endstream', s);
    if (e < 0) break;
    streams.push(raw.subarray(s, e));
    i = e + 9;
  }
  return streams;
}

/* разобрать объекты PDF: {num: bodyText}.
   Ищем «N 0 obj», объект заканчивается на «endobj». */
function parsePdfObjects(raw) {
  const objs = {};
  const latin = raw.toString('latin1');
  const pat = /\d+\s+0\s+obj/g;
  let m;
  while ((m = pat.exec(latin))) {
    const num = m[0].split(/\s+/)[0];
    const objStart = m.index + m[0].length;
    const endTag = raw.indexOf('endobj', objStart);
    if (endTag < 0) break;
    objs[num] = latin.slice(objStart, endTag);
  }
  return objs;
}

/* вытащить содержимое stream из объекта (если есть) */
function objStream(body) {
  const sm = /stream\r?\n?/.exec(body);
  if (!sm) return null;
  const start = sm.index + sm[0].length;
  const end = body.indexOf('endstream', start);
  if (end < 0) return null;
  return Buffer.from(body.slice(start, end), 'latin1');
}

/* разобрать ToUnicode CMap: извлекаем beginbfchar/beginbfrange пары.
   Пропускаем begincodespacerange (это диапазон кодов, а не mapping). */
function parseCMap(cmapText) {
  const map = new Map();
  // убираем блок codespacerange, чтобы не перехватить <0000> <FFFF>
  const body = cmapText.replace(/begincodespacerange[\s\S]*?endcodespacerange/g, '');
  const re = /<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>/g;
  let m;
  while ((m = re.exec(body))) {
    const cid = parseInt(m[1], 16);
    const uni = parseInt(m[2], 16);
    map.set(cid, String.fromCharCode(uni));
  }
  return map;
}

/* разобрать content-стрим: следить за Tf (текущий шрифт), декодировать Tj/TJ.
   В TJ-массиве [ (str) num (str) ... ] все строки — части одной строки,
   их нужно конкатенировать; числовые элементы — регулировка интервала.
   Блок BT ... ET — одна печатная строка (в типичных счетах в нём один Td
   и один TJ); поэтому разбиваем по BT/ET и конкатенируем всё внутри блока.
   Также учитываем Td/TD/T* как перенос строки для более сложных документов. */
function parseContentStream(s, fontCmaps, decodeForFont) {
  const lines = [];
  let curFont = null;
  let curLine = [];   // чарки текущей строки

  const flush = () => {
    if (curLine.length) {
      lines.push(curLine.join(''));
      curLine = [];
    }
  };

  // разобьём на BT...ET блоки; всё вне блоков (предоператоры) пропускаем,
  // но ловим Tf, чтобы знать шрифт.
  const blockRe = /BT([\s\S]*?)ET/g;
  let bm;
  while ((bm = blockRe.exec(s))) {
    const block = bm[1];
    // текущий шрифт: ищем Tf в блоке
    const tfm = /(\/(F\d+)\s+[\d.]+\s+Tf)/.exec(block);
    if (tfm) curFont = tfm[2];

    // TJ-массивы: все (...) и <...> внутри — части одной строки
    const tjRe = /\[([^\]]*)\]\s*TJ/g;
    let tm;
    while ((tm = tjRe.exec(block))) {
      const inner = tm[1];
      const dec = decodeForFont(fontCmaps[curFont]);
      const subRe = /(?:\((?:[^()\\]|\\.|(?:\((?:[^()\\]|\\.)*\)))*\)|<[0-9a-fA-F]+>)/g;
      let sm;
      while ((sm = subRe.exec(inner))) {
        const piece = decodePiece(sm[0], dec);
        if (piece) curLine.push(piece);
      }
      continue;
    }
    // Tj: одна строка (литерная или hex)
    const tj2Re = /((?:\([^()\\]|\\.)*\)|<[0-9a-fA-F]+>)\s*Tj/g;
    let t2m;
    while ((t2m = tj2Re.exec(block))) {
      const dec = decodeForFont(fontCmaps[curFont]);
      const piece = decodePiece(t2m[1], dec);
      if (piece) curLine.push(piece);
    }
    // в этом PDF каждый BT..ET — одна строка, поэтому после блока flush
    flush();
  }
  flush();
  return lines.filter(l => l && l.trim()).join('\n');
}

/* декодировать одну строку-фрагмент ((…) или <…>) через dec(bytes) */
function decodePiece(str, dec) {
  let bytes;
  if (str[0] === '(') {
    const raw = unEscape(str.slice(1, str.length - 1));
    // unEscape возвращает строку по кодам (latin1); переведём в массив байт
    bytes = [];
    for (let i = 0; i < raw.length; i++) bytes.push(raw.charCodeAt(i) & 0xff);
  } else {
    const clean = str.slice(1, -1).replace(/[^0-9a-fA-F]/g, '');
    bytes = [];
    for (let i = 0; i + 1 < clean.length; i += 2) {
      bytes.push(parseInt(clean.slice(i, i + 2), 16));
    }
  }
  return dec(bytes);
}

/* декодировать строку без CMap: UTF-16BE если печатно, иначе latin1 */
function decodeGeneric(bytes) {
  let utf16 = '';
  for (let i = 0; i + 1 < bytes.length; i += 2) {
    utf16 += String.fromCharCode((bytes[i] << 8) | bytes[i + 1]);
  }
  const printable = s => {
    let good = 0;
    for (const ch of s) {
      if (ch === '\n' || ch === '\r' || ch === '\t' || ch === ' ') good++;
      else if (ch.codePointAt(0) >= 0x20 && ch.codePointAt(0) !== 0x7f) good++;
    }
    return s.length ? good / s.length : 0;
  };
  return printable(utf16) >= 0.9 ? utf16 : Buffer.from(bytes).toString('latin1');
}

function unEscape(s) {
  let out = '';
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '\\') {
      const n = s[i + 1];
      if (n === '(' || n === ')' || n === '\\') { out += n; i++; }
      else if (n === 'n') { out += '\n'; i++; }
      else if (n === 'r') { out += '\r'; i++; }
      else if (n === 't') { out += '\t'; i++; }
      else if (n === '0' || (n >= '0' && n <= '7')) {
        // октальный escape: до 3 значащих цифр (\001, \377)
        const oct = s.slice(i + 1, i + 4).match(/^[0-7]{1,3}/);
        out += String.fromCharCode(parseInt(oct ? oct[0] : n, 8));
        i += (oct ? oct[0].length : 1); // +1 не нужен: for-цикл уже сделает i++
      } else { out += n; i++; }
    } else out += s[i];
  }
  return out;
}

/* ---------- PDF из готового документа ---------- */
ipcMain.handle('print-to-pdf', async (e, html, suggestedName) => {
  const win = new BrowserWindow({
    show: false,
    webPreferences: { offscreen: false, contextIsolation: true },
  });
  try {
    await win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
    const { canceled, filePath } = await dialog.showSaveDialog({
      title: 'Сохранить КП в PDF',
      defaultPath: suggestedName,
      filters: [{ name: 'PDF', extensions: ['pdf'] }],
    });
    if (canceled || !filePath) return { canceled: true };
    const data = await win.webContents.printToPDF({
      pageSize: { width: 595.28, height: 841.89 }, // A4 в пунктах
      printBackground: true,
      margins: { top: 0.47, bottom: 0.47, left: 0.55, right: 0.55 }, // ~12/14 мм
    });
    fs.writeFileSync(filePath, data);
    shell.showItemInFolder(filePath);
    return { canceled: false, filePath };
  } finally {
    win.destroy();
  }
});

/* ---------- Буфер обмена и внешний браузер ---------- */
ipcMain.handle('copy-text', (e, text) => {
  const { clipboard } = require('electron');
  clipboard.writeText(String(text));
  return true;
});

ipcMain.handle('open-external', (e, url) => {
  if (typeof url === 'string' && /^https?:\/\//i.test(url)) shell.openExternal(url);
  return true;
});

/* ---------- Экспорт в XLSX (Excel) ---------- */
/* Минимальный .xlsx: zip (store, без сжатия) + XML. Excel и LibreOffice
   открывают такое файл. Данные — таблицы: массив листов, каждый лист —
   массив рядов, каждый ряд — массив значений (строка/число/пустое). */
ipcMain.handle('export-xlsx', async (e, filename, sheets) => {
  const data = buildXlsx(sheets);
  const { canceled, filePath } = await dialog.showSaveDialog({
    title: 'Сохранить в Excel',
    defaultPath: filename,
    filters: [{ name: 'Excel', extensions: ['xlsx'] }],
  });
  if (canceled || !filePath) return { canceled: true };
  fs.writeFileSync(filePath, data);
  shell.showItemInFolder(filePath);
  return { canceled: false, filePath };
});

/* 3.5: все листы (arr), не только первый. 3.6: форматирование —
   жирный заголовок, ширина колонок, числовые форматы, итоговые строки. */
function buildXlsx(sheets) {
  const arr = (Array.isArray(sheets) ? sheets : [sheets]).filter(sh => sh && Array.isArray(sh.rows));
  const parts = [];
  const n = arr.length;
  // [Content_Types].xml
  let ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
    '<Default Extension="xml" ContentType="application/xml"/>' +
    '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
    '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>';
  for (let i = 0; i < n; i++) {
    ct += '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>';
  }
  ct += '</Types>';
  parts.push(['[Content_Types].xml', ct]);
  parts.push(['_rels/.rels',
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
    '</Relationships>']);
  // workbook.xml — все листы с именами (рестрикт 31 знак, уникальность)
  const sheetNames = arr.map((sh, i) => {
    const raw = String(sh.name || 'Лист' + (i + 1)).replace(/[\\/*?\[\]:]/g, ' ').slice(0, 31) || 'Лист' + (i + 1);
    return { name: raw, id: i + 1 };
  });
  const used = new Set();
  sheetNames.forEach(sn => { let v = sn.name, k = 2; while (used.has(v.toLowerCase())) { v = sn.name.slice(0, 29) + '(' + k + ')'; k++; } used.add(v.toLowerCase()); sn.name = v; });
  parts.push(['xl/workbook.xml',
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
    '<sheets>' + sheetNames.map((sn, i) => '<sheet name="' + escXml(sn.name) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>').join('') + '</sheets></workbook>']);
  let rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">';
  for (let i = 0; i < n; i++) {
    rels += '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>';
  }
  rels += '</Relationships>';
  parts.push(['xl/_rels/workbook.xml.rels', rels]);

  // styles.xml: 0 — без стиля, 1 — заголовок (жирный), 2 — итог (жирный)
  parts.push(['xl/styles.xml',
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    '<fonts count="3"><font><sz val="11"/><name val="Calibri"/></font>' +
    '<font><b/><sz val="11"/><name val="Calibri"/></font>' +
    '<font><b/><sz val="12"/><name val="Calibri"/></font></fonts>' +
    '<fills count="1"><fill><patternFill patternType="none"/></fill></fills>' +
    '<borders count="1"><border/></borders>' +
    '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
    '<cellXfs count="3">' +
    '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
    '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +
    '<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +
    '</cellXfs></styleSheet>']);

  const isTotal = (row) => row.length > 0 && /^(Итого|В том числе|Всего)/.test(String(row[0]));

  for (let si = 0; si < n; si++) {
    const sheet = arr[si];
    const rowsXml = sheet.rows.map((row, ri) => {
      const header = row.length > 0 && String(row[0]).trim() === '№';
      const total = isTotal(row);
      const cells = row.map((val, ci) => {
        const ref = colRef(ci) + (ri + 1);
        let style = '';
        if (header || total) style = ' s="' + (total ? '2' : '1') + '"';
        if (val == null || val === '') return '<c r="' + ref + '"' + style + '/>';
        if (typeof val === 'number' && Number.isFinite(val)) {
          return '<c r="' + ref + '"' + style + '><v>' + val + '</v></c>';
        }
        return '<c r="' + ref + '"' + style + ' t="inlineStr"><is><t xml:space="preserve">' + escXml(String(val)) + '</t></is></c>';
      }).join('');
      return '<row r="' + (ri + 1) + '"' + ((header || total) ? ' ht="20" customHeight="1"' : '') + '>' + cells + '</row>';
    }).join('');
    const widths = sheet.rows.reduce((m, r) => r.forEach((v, i) => { const len = String(v == null ? '' : v).length; if (len > (m[i] || 0)) m[i] = len; return m; }), []);
    const colsXml = widths.map((w, i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + Math.min(42, Math.max(10, w + 3)) + '" customWidth="1"/>').join('');
    parts.push(['xl/worksheets/sheet' + (si + 1) + '.xml',
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<cols>' + colsXml + '</cols>' +
      '<sheetData>' + rowsXml + '</sheetData></worksheet>']);
  }

  return zipStore(parts.map(p => [p[0], Buffer.from(p[1], 'utf8')]));
}

function escXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
function colRef(n) {
  let s = '';
  n += 1;
  while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); }
  return s;
}
/* zip-архив без сжатия (store): локальные заголовки + центральная directory */
function zipStore(files) {
  const chunks = [];
  const central = [];
  let offset = 0;
  for (const [name, data] of files) {
    const nameBuf = Buffer.from(name, 'utf8');
    const crc = crc32(data);
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4);       // version
    lh.writeUInt16LE(0, 6);        // flags
    lh.writeUInt16LE(0, 8);        // method = store
    lh.writeUInt16LE(0, 10); lh.writeUInt16LE(0, 12);
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(data.length, 18);
    lh.writeUInt32LE(data.length, 22);
    lh.writeUInt16LE(nameBuf.length, 26);
    lh.writeUInt16LE(0, 28);
    chunks.push(lh, nameBuf, data);

    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0);
    ch.writeUInt16LE(20, 4); ch.writeUInt16LE(20, 6);
    ch.writeUInt16LE(0, 8); ch.writeUInt16LE(0, 10);
    ch.writeUInt16LE(0, 12); ch.writeUInt16LE(0, 14);
    ch.writeUInt32LE(crc, 16);
    ch.writeUInt32LE(data.length, 20);
    ch.writeUInt32LE(data.length, 24);
    ch.writeUInt16LE(nameBuf.length, 28);
    ch.writeUInt16LE(0, 30); ch.writeUInt16LE(0, 32); ch.writeUInt16LE(0, 34);
    ch.writeUInt16LE(0, 36); ch.writeUInt32LE(0, 38);
    ch.writeUInt32LE(offset, 42);
    central.push(Buffer.concat([ch, nameBuf]));
    offset += 30 + nameBuf.length + data.length;
  }
  const cd = Buffer.concat(central);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4); eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(cd.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);
  return Buffer.concat([Buffer.concat(chunks), cd, eocd]);
}
function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (~c) >>> 0;
}

/* ---------- Выбор изображения для распознавания ---------- */
ipcMain.handle('pick-image', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    title: 'Фото или скан счёта для распознавания',
    properties: ['openFile'],
    filters: [{
      name: 'Изображения',
      extensions: ['png', 'jpg', 'jpeg', 'bmp', 'tif', 'tiff', 'webp'],
    }, { name: 'Любой файл', extensions: ['*'] }],
  });
  if (canceled || !filePaths.length) return { canceled: true };
  return { canceled: false, filePath: filePaths[0] };
});

/* ---------- Распознавание текста на изображениях (OCR) ---------- */
/* Фото/скан счёта → текст → затем parseInvoiceText. Работает локально,
   без интернета, через Tesseract.js (ядро и языки в assets/ocr). */
ipcMain.handle('ocr-image', async (e, filePath) => {
  try {
    const raw = fs.readFileSync(filePath);
    const { recognizeImage } = require('./ocr.js');
    const result = await recognizeImage(raw);
    return { canceled: false, text: result.text, confidence: result.confidence };
  } catch (err) {
    return { canceled: false, text: '', confidence: 0, error: err.message };
  }
});

/* =====================================================================
   AI-помощник на базе DeepSeek (бесплатный web-API).
   Авторизация хранится в store: { cookieHeader, token }.
   ===================================================================== */
const DEEPSEEK_AUTH_KEY = 'kp-assistant.deepseek.v1';

function deepseekAuth() {
  const data = storeReadZone('deepseek');
  return data[DEEPSEEK_AUTH_KEY] || null;
}

function deepseekWasmPath() {
  // assets/deepseek/sha3_wasm_bg.wasm — в сборке; fallback — cwd
  try {
    return path.join(app.getAppPath(), 'assets', 'deepseek', 'sha3_wasm_bg.wasm');
  } catch (e) {
    return path.join(process.cwd(), 'assets', 'deepseek', 'sha3_wasm_bg.wasm');
  }
}

function deepseekWasmCachePath() {
  // пользовательская директория — там гарантирована запись (портативная сборка)
  try {
    return path.join(dataDir(), 'deepseek', 'sha3_wasm_bg.wasm');
  } catch (e) {
    return path.join(process.cwd(), 'kp-data', 'deepseek', 'sha3_wasm_bg.wasm');
  }
}

ipcMain.handle('ai-get-auth', async () => {
  const auth = deepseekAuth();
  return { cookieHeader: auth ? auth.cookieHeader : '', token: auth ? auth.token : '', apiKey: auth ? auth.apiKey : '' };
});

ipcMain.handle('ai-set-auth', async (e, cookieHeader, token, apiKey) => {
  const data = storeLoad();
  data[DEEPSEEK_AUTH_KEY] = {
    cookieHeader: String(cookieHeader || ''),
    token: String(token || ''),
    apiKey: String(apiKey || '').trim(),
  };
  storeSave(data);
  return { ok: true };
});

/* вызов модели. messages — массив сообщений или строка.
   При наличии API-ключа (ds-...) — официальный API, иначе веб-клиент. */
ipcMain.handle('ai-complete', async (e, messages, opts) => {
  try {
    const auth = deepseekAuth();
    const modelType = (opts && opts.model) || 'deepseek-reasoner';
    const msgList = Array.isArray(messages) ? messages : [{ role: 'user', content: String(messages || '') }];
    // 3.7: официальный API гипотетически поддерживает model deepseek-chat
    const apiKey = auth && auth.apiKey ? String(auth.apiKey).trim() : '';
    if (apiKey) {
      const { completeOfficial } = require('./deepseek.js');
      const text = await completeOfficial({
        apiKey, prompt: msgList.map(m => (m && m.role === 'assistant' ? 'Assistant: ' : 'User: ') + String((m && m.content) || '')).join('\n\n'),
        modelType: modelType === 'deepseek-reasoner' ? 'deepseek-chat' : modelType,
        transport: makeNetTransport(),
      });
      return { ok: true, text };
    }
    if (!auth || !auth.cookieHeader || !auth.token) {
      return { ok: false, error: 'Не настроена авторизация DeepSeek (cookie + токен) или API-ключ.' };
    }
    const { DeepSeekClient, messagesToPrompt } = require('./deepseek.js');
    const prompt = messagesToPrompt(msgList);
    const client = new DeepSeekClient({
      cookieHeader: auth.cookieHeader,
      token: auth.token,
      wasmPath: deepseekWasmPath(),
      cachePath: deepseekWasmCachePath(),
      transport: makeNetTransport(),
    });
    const text = await client.complete({ prompt, modelType, thinkingEnabled: false, searchEnabled: false });
    return { ok: true, text };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

/* Окно входа в DeepSeek.
   Открывает chat.deepseek.com во вложенном окне с прелоадом, который
   добавляет кнопку «Готово — войти». При нажатии собираем cookie
   (через session — ловим и HttpOnly) и userToken из localStorage,
   сохраняем авторизацию и закрываем окно. */
let loginWindow = null;

ipcMain.handle('ai-login', async () => {
  try {
    if (loginWindow && !loginWindow.isDestroyed()) { loginWindow.close(); loginWindow = null; }
    const win = new BrowserWindow({
      width: 1080,
      height: 740,
      title: 'Вход в DeepSeek',
      parent: mainWindow || undefined,
      modal: false,
      webPreferences: {
        preload: path.join(__dirname, 'login-preload.js'),
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: false,
      },
    });
    loginWindow = win;
    win.setMenuBarVisibility(false);
    // CloudFront/WAF на chat.deepseek.com блокирует Electron-User-Agent —
    // подменяем на стандартный Chrome. 3.12: UA — по платформе, не хардкод Windows.
    const platformTag = { win32: 'Windows NT 10.0; Win64; x64', darwin: 'Macintosh; Intel Mac OS X 10_15_7', linux: 'X11; Linux x86_64' }[process.platform] || 'Windows NT 10.0; Win64; x64';
    win.webContents.setUserAgent('Mozilla/5.0 (' + platformTag + ') AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36');
    let loadFailed = null;
    win.webContents.on('did-fail-load', (e, code, desc, url) => {
      if (url === 'https://chat.deepseek.com/' || url.startsWith('https://chat.deepseek.com')) {
        loadFailed = 'Не удалось загрузить chat.deepseek.com (' + (desc || code) + '). Проверьте интернет или блокировку CloudFront.';
      }
    });
    // внешние ссылки ( если DeepSeek открывает их ) — в систему, а не в приложение
    win.webContents.setWindowOpenHandler(({ url }) => {
      if (/^https?:\/\//i.test(url)) shell.openExternal(url);
      return { action: 'deny' };
    });
    win.loadURL('https://chat.deepseek.com/');

    const finish = new Promise((resolve) => {
      win.webContents.on('ipc-message', async (event, channel, token) => {
        if (channel !== 'ai-login-finish') return;
        try {
          // cookie для домена chat.deepseek.com
          const cookies = await session.defaultSession.cookies.get({ domain: 'chat.deepseek.com' });
          const cookieHeader = cookies.map(c => c.name + '=' + c.value).join('; ');
          const data = storeLoad();
          data[DEEPSEEK_AUTH_KEY] = { cookieHeader: cookieHeader, token: String(token || '') };
          storeSave(data);
          resolve({ ok: true, cookieHeader: cookieHeader, token: String(token || '') });
        } catch (err) {
          resolve({ ok: false, error: err.message });
        } finally {
          try { win.close(); } catch (e) { /* уже закрыто */ }
          loginWindow = null;
        }
      });
    });

    return await Promise.race([
      finish,
      new Promise((resolve) => win.once('closed', () => resolve({
        ok: false,
        error: loadFailed || 'Окно входа закрыто без авторизации',
      }))),
    ]);
  } catch (err) {
    loginWindow = null;
    return { ok: false, error: err.message };
  }
});

/* =====================================================================
   Чтение XLSX (Excel): распаковка zip + разбор XML.
   Без сторонних зависимостей. Возвращает массив рядов, каждый ряд —
   массив значений клеток (строки/числа/пустое).
   ===================================================================== */
const zlib = require('zlib');

function readZip(buf) {
  // Сканируем локальные заголовки файлов (подходит для большинства zip)
  // Локальный заголовок: sig(4) ver(2) flags(2) method(2) time(2) date(2)
  //   crc(4) compSize(4) uncompSize(4) nameLen(2) extraLen(2) name...
  const files = new Map();
  let i = 0;
  while (i + 4 <= buf.length) {
    if (buf.readUInt32LE(i) !== 0x04034b50) break;       // local file header
    const method = buf.readUInt16LE(i + 8);
    const compSize = buf.readUInt32LE(i + 18);
    const nameLen = buf.readUInt16LE(i + 26);
    const extraLen = buf.readUInt16LE(i + 28);
    const name = buf.slice(i + 30, i + 30 + nameLen).toString('utf8');
    const dataStart = i + 30 + nameLen + extraLen;
    const data = buf.slice(dataStart, dataStart + compSize);
    let content;
    try {
      content = method === 8 ? zlib.inflateRawSync(data) : data;
    } catch (e) {
      content = data;
    }
    files.set(name, content);
    i = dataStart + compSize;
  }
  return files;
}

function xmlText(s) {
  return s.replace(/<[^>]+>/g, '');
}

function parseSharedStrings(xml) {
  if (!xml) return [];
  const out = [];
  const re = /<si\b[^>]*>([\s\S]*?)<\/si>/g;
  let m;
  while ((m = re.exec(xml))) {
    // собрать все <t> в si (может быть несколько для rich text)
    const parts = [];
    const tre = /<t\b[^>]*>([\s\S]*?)<\/t>/g;
    let t;
    while ((t = tre.exec(m[1]))) parts.push(xmlText(t[1]));
    out.push(parts.join(''));
  }
  return out;
}

function colToIndex(ref) {
  const m = /^([A-Z]+)/.exec(ref);
  if (!m) return 0;
  let n = 0;
  for (const ch of m[1]) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n - 1;
}

function parseSheet(xml, shared) {
  const rows = [];
  const rowRe = /<row\b[^>]*>([\s\S]*?)<\/row>/g;
  let rm;
  while ((rm = rowRe.exec(xml))) {
    const cells = [];
    // ячейки: <c ...>...</c> и самозакрывающиеся <c .../>
    // (пустые ячейки Excel записываются именно как <c r="B1"/>)
    const cellRe = /<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g;
    let cm;
    let autoIdx = 0;
    while ((cm = cellRe.exec(rm[1]))) {
      const attrs = cm[1];
      const body = cm[2] || '';
      const refM = /r="([A-Z]+\d+)"/.exec(attrs);
      const typeM = /t="([^"]+)"/.exec(attrs);
      const type = typeM ? typeM[1] : 'n';
      let val = '';
      const vM = /<v\b[^>]*>([\s\S]*?)<\/v>/.exec(body);
      const isM = /<is\b[^>]*>([\s\S]*?)<\/is>/.exec(body);
      if (type === 's' && vM) {
        val = shared[parseInt(vM[1], 10)] != null ? shared[parseInt(vM[1], 10)] : '';
      } else if (type === 'inlineStr' && isM) {
        val = xmlText(isM[1]);
      } else if (vM) {
        val = xmlText(vM[1]);
      }
      const idx = refM ? colToIndex(refM[1]) : autoIdx;
      cells[idx] = val;
      autoIdx = Math.max(autoIdx, idx) + 1;
    }
    rows.push(cells);
  }
  return rows;
}

function readXlsx(filePath) {
  const buf = fs.readFileSync(filePath);
  const zip = readZip(buf);
  let shared = [];
  if (zip.has('xl/sharedStrings.xml')) shared = parseSharedStrings(zip.get('xl/sharedStrings.xml').toString('utf8'));
  // найти все листы (sheet1, sheet2, ...) в порядке файла
  const sheetNames = Array.from(zip.keys()).filter(k => /^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort((a, b) => {
    const na = parseInt(/sheet(\d+)\.xml$/.exec(a)[1], 10);
    const nb = parseInt(/sheet(\d+)\.xml$/.exec(b)[1], 10);
    return na - nb;
  });
  if (!sheetNames.length) throw new Error('В файле нет листов');
  // собрать все листы в один массив строк
  const allRows = [];
  for (const name of sheetNames) {
    const sheetRows = parseSheet(zip.get(name).toString('utf8'), shared);
    for (const r of sheetRows) if (r && r.length) allRows.push(r);
  }
  return allRows;
}

/* ---------- Загрузка файла (PDF / Excel / CSV) ---------- */
ipcMain.handle('pick-file', async (e, kind) => {
  const isExcel = kind === 'excel';
  const filters = isExcel
    ? [{ name: 'Excel и CSV', extensions: ['xlsx', 'csv'] }, { name: 'Любой файл', extensions: ['*'] }]
    : [{ name: 'PDF', extensions: ['pdf'] }, { name: 'Любой файл', extensions: ['*'] }];
  const { canceled, filePaths } = await dialog.showOpenDialog({
    title: isExcel ? 'Загрузить КП из Excel' : 'Загрузить счёт из PDF',
    properties: ['openFile'],
    filters,
  });
  if (canceled || !filePaths.length) return { canceled: true };
  const filePath = filePaths[0];
  const ext = path.extname(filePath).toLowerCase();
  try {
    if (isExcel) {
      if (ext === '.csv') {
        return { canceled: false, filePath, kind: 'csv', text: fs.readFileSync(filePath, 'utf8') };
      }
      if (ext === '.xlsx') {
        const rows = readXlsx(filePath);
        return { canceled: false, filePath, kind: 'xlsx', rows };
      }
      // неизвестный расширение — попробуем как csv
      return { canceled: false, filePath, kind: 'csv', text: fs.readFileSync(filePath, 'utf8') };
    }
    // PDF
    const text = extractText(filePath);
    return { canceled: false, filePath, kind: 'pdf', text };
  } catch (err) {
    return { canceled: false, filePath, kind: 'error', error: err.message };
  }
});

/* ---------- Окно ---------- */
let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1320,
    height: 880,
    minWidth: 1024,
    minHeight: 700,
    title: 'Помощник по КП',
    backgroundColor: '#eef1f5',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });
  mainWindow.setMenuBarVisibility(false);
  if (isDev) {
    mainWindow.loadURL('http://127.0.0.1:8000/src/renderer/index.html');
  } else {
    mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  }
  // внешние ссылки (Google Sheets и т.п.) открываются в системе, а не в приложении
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  mainWindow.on('closed', () => { mainWindow = null; });
}

/* 3.13: проверка обновлений — при старте опрашиваем GitHub Releases
   latest и сравниваем с текущей версией. При новейшей версии — уведомление. */
function appVersion() {
  try { return require('../package.json').version; } catch (e) { return '0.0.0'; }
}
function checkForUpdates() {
  const https = require('https');
  const cur = appVersion();
  const req = https.get({
    hostname: 'api.github.com', path: '/repos/quickfid/kpflw/releases/latest',
    headers: { 'User-Agent': 'kpflw-app', 'Accept': 'application/vnd.github+json' },
    timeout: 6000,
  }, (res) => {
    let body = '';
    res.on('data', (d) => { body += d; });
    res.on('end', () => {
      try {
        const data = JSON.parse(body);
        const tag = String(data.tag_name || '').replace(/^v/, '');
        if (tag && tag !== cur && compareVersions(tag, cur) > 0) {
          const main = BrowserWindow.getAllWindows()[0];
          if (main) {
            main.webContents.send('update-available', { version: tag, url: data.html_url });
          }
        }
      } catch (e) { /* ignore */ }
    });
  });
  req.on('error', () => {});
  req.on('timeout', () => { req.destroy(); });
}
function compareVersions(a, b) {
  const pa = String(a).split('.').map(x => parseInt(x, 10) || 0);
  const pb = String(b).split('.').map(x => parseInt(x, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const da = pa[i] || 0, db = pb[i] || 0;
    if (da !== db) return da - db;
  }
  return 0;
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
  // проверка обновлений — без задержки при старте, но в фоне
  setTimeout(checkForUpdates, 2500);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
````

## File: tests/features.test.js
````javascript
const fs = require('fs');
const assert = require('assert');
const { JSDOM, VirtualConsole } = require('jsdom');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '../src/renderer/index.html'), 'utf8');
/* jsdom не загружает внешние <script src> — вставляем ядро и интерфейс вline */
const _core = fs.readFileSync(path.join(__dirname, '../src/renderer/core.js'), 'utf8');
const _doccss = fs.readFileSync(path.join(__dirname, '../src/renderer/doc-css.js'), 'utf8');
const _ui = fs.readFileSync(path.join(__dirname, '../src/renderer/app.js'), 'utf8');
const htmlInlined = html
  .split('<script src="core.js"></script>').join('<script>' + _core + '</script>')
  .split('<script src="doc-css.js"></script>').join('<script>' + _doccss + '</script>')
  .split('<script src="app.js"></script>').join('<script>' + _ui + '</script>');

const norm = x => String(x).replace(/\s+/g, ' ').trim();
const readBlob = (win, blob) => new Promise((res, rej) => {
  const r = new win.FileReader();
  r.onload = () => res(String(r.result));
  r.onerror = () => rej(r.error);
  r.readAsText(blob);
});

async function boot(storage) {
  const errors = [];
  const dom = new JSDOM(htmlInlined, {
    url: 'http://localhost/kp.html',
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    beforeParse(win) {
      win.Element.prototype.scrollIntoView = function () {};
      win.print = () => { win.__printed = (win.__printed || 0) + 1; };
      win.open = (url) => { win.__opened = url; return null; };
      win.URL.createObjectURL = blob => { win.__captured = blob; return 'blob:test'; };
      win.URL.revokeObjectURL = () => {};
      win.HTMLAnchorElement.prototype.click = function () {};
      Object.defineProperty(win.navigator, 'clipboard', { configurable: true, value: { writeText: t => { win.__copied = t; return Promise.resolve(); } } });
      for (const [k, v] of Object.entries(storage || {})) win.localStorage.setItem(k, v);
    },
    virtualConsole: new VirtualConsole().on('jsdomError', e => errors.push('jsdomError: ' + e.message)),
  });
  const win = dom.window, doc = win.document;
  const $ = s => doc.querySelector(s);
  const $$ = s => Array.from(doc.querySelectorAll(s));
  const setVal = (sel, val, evt) => { const el = $(sel); el.value = val; el.dispatchEvent(new win.Event(evt || 'input', { bubbles: true })); return el; };
  const click = sel => $(sel).click();
  const radio = (name, val) => { const r = doc.querySelector(`input[name="${name}"][value="${val}"]`); r.checked = true; r.dispatchEvent(new win.Event('change', { bubbles: true })); };
  const check = (sel, checked) => { const el = $(sel); el.checked = !!checked; el.dispatchEvent(new win.Event('change', { bubbles: true })); return el; };
  const text = sel => norm($(sel).textContent);
  const val = sel => $(sel).value;
  const hidden = sel => $(sel).hidden;
  const dumpStorage = () => Object.fromEntries(Object.keys(win.localStorage).map(k => [k, win.localStorage.getItem(k)]));
  return { win, doc, $, $$, setVal, click, radio, check, text, val, hidden, errors, storage: dumpStorage, getCaptured: () => win.__captured, getOpened: () => win.__opened };
}

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok', n, '-', name); };
const NB = ' ';
const parseCsvLine = line => {
  const out = []; let cur = '', q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) { if (ch === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true;
    else if (ch === ';') { out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur);
  return out;
};

(async () => {
  await t('settings: custom markup / threshold / VAT are applied and survive reload', async () => {
    const a = await boot();
    a.click('#btn-example');
    a.click('#btn-settings');
    assert.ok(!a.hidden('#settings-overlay'));
    assert.strictEqual(a.val('#rule-markup'), '15');
    assert.strictEqual(a.val('#rule-markup-alt'), '20');
    assert.strictEqual(a.val('#rule-threshold'), '150000');
    assert.strictEqual(a.val('#rule-vat'), '22');
    a.setVal('#rule-markup', '10');
    a.setVal('#rule-markup-alt', '25');
    a.setVal('#rule-threshold', '1 000 000');
    a.setVal('#rule-vat', '20');
    a.check('#rule-threshold-enabled', true);
    a.click('#settings-ok');
    assert.ok(a.hidden('#settings-overlay'));
    assert.ok(a.text('#invoices .badge.markup').includes('наценка +10%'), a.text('#invoices .badge.markup'));
    a.click('#btn-generate');
    assert.ok(a.hidden('#errors'), a.text('#errors'));
    const chk = a.text('#checks');
    assert.strictEqual(a.$$('#checks .check-line.bad').length, 0, chk);
    assert.ok(chk.includes('НДС 20%: 82' + NB + '812,50 × 20 / 120 = 13' + NB + '802,08'), chk);
    assert.ok(chk.includes('Промежуточный итог: 75' + NB + '815,00 ₽ < 1 000 000 ₽ → пересчитали по порогу с 25%'), chk);
    assert.ok(a.text('#doc .totals').includes('В том числе НДС (20%)'));
    assert.strictEqual(a.text('#doc [data-total]'), '82' + NB + '812,50');
    assert.strictEqual(a.text('#doc [data-vat]'), '13' + NB + '802,08');

    const b = await boot(a.storage());
    b.click('#btn-settings');
    assert.strictEqual(b.val('#rule-markup'), '10');
    assert.strictEqual(b.val('#rule-vat'), '20');
    b.click('#settings-cancel');
    b.click('#btn-example');
    b.click('#btn-generate');
    assert.ok(b.text('#checks').includes('пересчитали по порогу с 25%'), b.text('#checks'));
    // «По умолчанию» возвращает 15/20/150 000/22
    b.click('#btn-settings');
    b.click('#settings-reset');
    assert.strictEqual(b.val('#rule-markup'), '15');
    assert.strictEqual(b.val('#rule-threshold'), '150000');
    b.click('#settings-cancel');
    assert.ok(b.hidden('#settings-overlay'));
    b.click('#btn-generate');
    assert.ok(b.text('#checks').includes('НДС 20%'), 'отмена не меняет сохранённые правила');
    assert.deepStrictEqual(b.errors, []);
  });

  await t('settings: garbage input falls back to defaults', async () => {
    const a = await boot();
    a.click('#btn-settings');
    a.setVal('#rule-markup', 'abc');
    a.setVal('#rule-markup-alt', '-5');
    a.setVal('#rule-threshold', '');
    a.setVal('#rule-vat', '500');
    a.check('#rule-threshold-enabled', true);
    a.click('#settings-ok');
    a.click('#btn-example');
    a.click('#btn-generate');
    const chk = a.text('#checks');
    assert.strictEqual(a.$$('#checks .check-line.bad').length, 0, chk);
    assert.ok(chk.includes('Промежуточный итог: 78' + NB + '147,50 ₽ < 150 000 ₽ → пересчитали по порогу с 20%'), chk);
    assert.ok(chk.includes('НДС 22%'), chk);
    assert.deepStrictEqual(a.errors, []);
  });

  await t('PDF text parsing: rows are recognised, checked and added to the invoice', async () => {
    const a = await boot();
    a.click('.invoice [data-act="inv-pdf"]');
    assert.ok(!a.hidden('#pdf-overlay'));
    a.setVal('#pdf-text', [
      'Поставщик: ООО «ВентКомплект» ИНН 7810000000',
      'Счет на оплату № 123 от 01.12.2026',
      '1 Воздуховод круглый Ø315 L=1000 12 шт. 980,00 11 760,00',
      '2 Отвод круглый Ø315 90° 6 шт. 620,00 3 720,00',
      '3 Шумоглушитель ГТК 315 1 шт. 7 800,00 7 800,00',
      'Итого 23 280,00',
    ].join('\n'));
    a.click('#pdf-parse');
    assert.ok(!a.hidden('#pdf-result'));
    assert.strictEqual(a.$$('#pdf-table tbody tr').length, 3, a.text('#pdf-info'));
    assert.strictEqual(a.val('#pdf-supplier'), 'ООО «ВентКомплект»');
    const vals = a.$$('#pdf-table tbody tr').map(tr => Array.from(tr.querySelectorAll('input')).map(i => i.value));
    assert.deepStrictEqual(vals, [
      ['on', 'Воздуховод круглый Ø315 L=1000', '12', 'шт.', '980,00'],
      ['on', 'Отвод круглый Ø315 90°', '6', 'шт.', '620,00'],
      ['on', 'Шумоглушитель ГТК 315', '1', 'шт.', '7800,00'],
    ]);
    assert.strictEqual(a.$$('#pdf-table .tag-warn').length, 0);
    // снять галочку со второй строки и добавить
    a.$$('#pdf-table tbody tr')[1].querySelector('input[data-f="use"]').checked = false;
    a.click('#pdf-add');
    assert.ok(a.hidden('#pdf-overlay'));
    const inv = a.$('.invoice');
    assert.strictEqual(inv.querySelector('input[data-f="supplier"]').value, 'ООО «ВентКомплект»');
    const rows = Array.from(inv.querySelectorAll('tbody tr')).map(tr => Array.from(tr.querySelectorAll('input')).map(i => i.value));
    assert.deepStrictEqual(rows.map(r => r.slice(0, 4)), [
      ['Воздуховод круглый Ø315 L=1000', '12', 'шт.', '980'],
      ['Шумоглушитель ГТК 315', '1', 'шт.', '7800'],
    ]);
    assert.ok(norm(inv.textContent).includes('Позиций: 2 · Сумма по счёту: 19' + NB + '560,00 ₽'), norm(inv.textContent));
    assert.deepStrictEqual(a.errors, []);
  });

  await t('PDF header invoice: priceKind flows to row and markup base is without NDS', async () => {
    const a = await boot();
    a.click('.invoice [data-act="inv-pdf"]');
    a.setVal('#pdf-text', [
      'Поставщик: ООО «ВентКомплект» ИНН 7810000000',
      '№ Наименование Кол-во Ед. Цена с НДС Сумма',
      '1 Воздуховод круглый Ø315 12 шт. 980,00 11 760,00',
    ].join('\n'));
    a.click('#pdf-parse');
    assert.strictEqual(a.$$('#pdf-table tbody tr').length, 1);
    // подсказка «с НДС» отображается в превью
    assert.ok(norm(a.text('#pdf-table')).includes('с НДС'), a.text('#pdf-table'));
    a.click('#pdf-add');
    // цена остаётся 980, ноpriceKind = incl — база для наценки без НДС
    const row = a.$('.invoice tbody tr');
    assert.strictEqual(row.querySelector('input[data-f="price"]').value, '980');
    // формирование: 980 с НДС -> база 803,28; порог выключен -> наценка 15% -> 923,77; *12
    a.click('#btn-generate');
    assert.ok(a.hidden('#errors'), a.text('#errors'));
    const total = a.text('#doc [data-total]');
    // 803,28 * 1,15 = 923,77; * 12 = 11 085,24
    assert.ok(total.includes('11' + NB + '085,24'), 'итог: ' + total);
    assert.deepStrictEqual(a.errors, []);
  });

  await t('PDF loader: markup slider sets per-invoice markup', async () => {
    const a = await boot();
    a.click('.invoice [data-act="inv-pdf"]');
    assert.ok(!a.hidden('#pdf-overlay'));
    // ползунок по умолчанию = глобальной наценке
    assert.strictEqual(a.val('#pdf-markup'), '15');
    assert.ok(a.text('#pdf-markup-val').includes('15%'));
    // поставить 33,5 и проверить отображение
    a.setVal('#pdf-markup', '33.5', 'input');
    assert.ok(a.text('#pdf-markup-val').includes('33,5%'));
    a.setVal('#pdf-text', ['Поставщик: ООО «ВентКомплект» ИНН 7810000000', '1 Воздуховод круглый Ø315 10 шт. 1000,00 10 000,00'].join('\n'));
    a.click('#pdf-parse');
    assert.strictEqual(a.$$('#pdf-table tbody tr').length, 1);
    a.click('#pdf-add');
    assert.ok(a.hidden('#pdf-overlay'));
    // наценка сохранилась в счёте и отобразилась в бейдже и шапке
    const inv = a.$('.invoice');
    assert.strictEqual(inv.querySelector('input[data-f="markup"]').value, '33.5');
    assert.ok(a.text('#invoices .badge.markup').includes('наценка +33,5%'), a.text('#invoices .badge.markup'));
    assert.ok(inv.textContent.includes('33,5%'));
    assert.deepStrictEqual(a.errors, []);
  });

  await t('PDF text parsing: mismatched sum is flagged; empty text is reported', async () => {
    const a = await boot();
    a.click('.invoice [data-act="inv-pdf"]');
    a.click('#pdf-parse');
    assert.ok(!a.hidden('#pdf-result'));
    assert.strictEqual(a.$$('#pdf-table tbody tr').length, 0);
    assert.ok(a.text('#pdf-warn').includes('не найдены'));
    a.setVal('#pdf-text', 'Клапан обратный КО 500x300 2 шт. 3 200,00 6 000,00');
    a.click('#pdf-parse');
    assert.strictEqual(a.$$('#pdf-table tbody tr').length, 1);
    assert.strictEqual(a.$$('#pdf-table .tag-warn').length, 1);
    assert.ok(a.text('#pdf-info').includes('с несовпадением суммы: 1'));
    a.click('#pdf-cancel');
    assert.ok(a.hidden('#pdf-overlay'));
    assert.strictEqual(a.$$('.invoice tbody tr').length, 1, 'отмена не добавляет строки');
    assert.deepStrictEqual(a.errors, []);
  });

  await t('ocr: photo is recognised, text lands in the field and parses into rows', async () => {
    const a = await boot();
    a.click('.invoice [data-act="inv-pdf"]');
    assert.ok(!a.hidden('#pdf-overlay'));
    // симуляция main-процесса: pickImage → файл, ocrImage → текст счёта
    a.win.kp = {
      pickImage: async () => ({ canceled: false, filePath: '/tmp/scan.jpg' }),
      ocrImage: async () => ({ canceled: false, text: 'Поставщик: ООО «ВентКомплект» ИНН 7810000000\n1 Воздуховод круглый Ø315 12 шт. 980,00 11 760,00\n2 Отвод круглый Ø315 90° 6 шт. 620,00 3 720,00', confidence: 91 }),
    };
    a.click('#pdf-ocr');
    await new Promise(r => setTimeout(r, 30));
    assert.ok(a.val('#pdf-text').includes('Воздуховод круглый'), 'OCR text lands in #pdf-text: ' + a.val('#pdf-text'));
    assert.ok(a.text('#pdf-info').includes('Изображение'), 'info shows source file');
    // разбор выполнен автоматически
    assert.ok(!a.hidden('#pdf-result'), 'parse ran after OCR');
    assert.strictEqual(a.$$('#pdf-table tbody tr').length, 2);
    assert.strictEqual(a.val('#pdf-supplier'), 'ООО «ВентКомплект»');
    a.click('#pdf-add');
    assert.ok(a.hidden('#pdf-overlay'));
    assert.ok(a.$$('#invoices input[data-f="name"]').some(el => el.value.includes('Воздуховод')), 'rows added to invoice');
    assert.deepStrictEqual(a.errors, []);
  });

  await t('ocr: canceled image dialog changes nothing', async () => {
    const a = await boot();
    a.click('.invoice [data-act="inv-pdf"]');
    a.win.kp = { pickImage: async () => ({ canceled: true }) };
    a.click('#pdf-ocr');
    await new Promise(r => setTimeout(r, 20));
    assert.strictEqual(a.val('#pdf-text'), '', 'no text on cancel');
    assert.deepStrictEqual(a.errors, []);
  });

  await t('registry: generated KP is recorded, searchable, reopenable and deletable', async () => {
    const a = await boot();
    assert.strictEqual(a.text('#btn-registry'), 'Реестр КП (0)');
    a.click('#btn-example');
    a.click('#btn-settings');
    a.check('#rule-threshold-enabled', true);
    a.click('#settings-ok');
    a.click('#btn-generate');
    assert.strictEqual(a.text('#btn-registry'), 'Реестр КП (1)');
    const reg = JSON.parse(a.storage()['kp-assistant.registry.v1']);
    assert.strictEqual(reg.length, 1);
    assert.strictEqual(reg[0].number, '1');
    assert.strictEqual(reg[0].count, 12);
    assert.strictEqual(reg[0].pct, 20);
    assert.strictEqual(reg[0].totalCents, 8048000);
    assert.strictEqual(reg[0].vatCents, 1451279);
    assert.ok(reg[0].buyer.includes('Ромашка'));
    assert.ok(reg[0].suppliers.includes('ВентКомплект'));
    assert.ok(reg[0].snapshot);

    // второе КП
    a.click('#btn-example');
    assert.strictEqual(a.val('#number'), '2');
    a.setVal('#buyer', 'ООО «Василёк»');
    a.click('#btn-generate');
    assert.strictEqual(a.text('#btn-registry'), 'Реестр КП (2)');

    a.click('#btn-registry');
    assert.ok(!a.hidden('#registry-overlay'));
    assert.deepStrictEqual(a.$$('#registry-body tr').map(tr => norm(tr.children[0].textContent)), ['1', '2']);
    assert.strictEqual(a.val('#sheet-url'), 'https://docs.google.com/spreadsheets/d/1C9-9oIB-64Hu3PTFzKivmqMKjP8ok-TRYn2jFds8qK4/edit');
    a.setVal('#registry-search', 'васил');
    assert.deepStrictEqual(a.$$('#registry-body tr').map(tr => norm(tr.children[0].textContent)), ['2']);
    a.setVal('#registry-search', '1');
    assert.strictEqual(norm(a.$('#registry-body tr').children[5].textContent), '80' + NB + '480,00');
    a.setVal('#registry-search', 'zzz');
    assert.ok(a.text('#registry-body').includes('Пока нет'));

    // «Строка» — копирование для Google Sheets
    a.setVal('#registry-search', '');
    a.$$('#registry-body [data-act="reg-copy"]')[0].click();
    await new Promise(r => setTimeout(r, 0));   // navigator.clipboard отрабатывает асинхронно
    assert.ok(a.text('#toast').includes('Google Sheets'));
    const row = a.win.__copied.split('\t');
    assert.strictEqual(row.length, 11);
    assert.strictEqual(row[0], '1');
    assert.strictEqual(row[1], a.$('#date').value.split('-').reverse().join('.'));
    assert.strictEqual(row[2], 'ООО «Ромашка», ИНН 7700000000, КПП 770001001, г. Москва, ул. Ленина, д. 1');
    assert.deepStrictEqual(row.slice(3, 7), ['12', '20', '80480,00', '14512,79']);
    assert.strictEqual(row[7], 'ООО "Компания "Приоритет", ООО «ВентКомплект», ООО «ТеплоИзол»');
    assert.strictEqual(row[9], '10 рабочих дней с момента оплаты');

    // «Открыть» возвращает КП в форму
    a.click('#registry-close');
    a.click('#btn-new');
    assert.strictEqual(a.val('#number'), '3');
    assert.ok(a.hidden('#preview'));
    a.click('#btn-registry');
    a.$$('#registry-body [data-act="reg-open"]')[0].click();
    assert.ok(a.hidden('#registry-overlay'));
    assert.strictEqual(a.val('#number'), '1');
    assert.ok(!a.hidden('#preview'));
    assert.strictEqual(a.$$('#doc .items tbody tr').length, 12);
    assert.ok(a.text('#doc .parties').includes('Ромашка'));
    assert.strictEqual(a.text('#btn-registry'), 'Реестр КП (2)', 'повторная генерация не создаёт дубль');

    // удаление в два клика
    a.click('#btn-registry');
    const del = a.$$('#registry-body [data-act="reg-del"]')[0];
    del.click();
    assert.strictEqual(del.textContent, 'Точно удалить?');
    assert.strictEqual(a.$$('#registry-body tr').length, 2);
    del.click();
    assert.strictEqual(a.$$('#registry-body tr').length, 1);
    assert.strictEqual(a.text('#btn-registry'), 'Реестр КП (1)');
    assert.deepStrictEqual(a.errors, []);
  });

  await t('registry: Google Sheets link can be changed and is remembered', async () => {
    const a = await boot();
    a.click('#btn-registry');
    a.click('#registry-sheet');
    assert.strictEqual(a.getOpened(), 'https://docs.google.com/spreadsheets/d/1C9-9oIB-64Hu3PTFzKivmqMKjP8ok-TRYn2jFds8qK4/edit');
    a.setVal('#sheet-url', 'https://docs.google.com/spreadsheets/d/ABC/edit', 'change');
    a.click('#registry-sheet');
    assert.strictEqual(a.getOpened(), 'https://docs.google.com/spreadsheets/d/ABC/edit');
    const b = await boot(a.storage());
    b.click('#btn-registry');
    assert.strictEqual(b.val('#sheet-url'), 'https://docs.google.com/spreadsheets/d/ABC/edit');
    b.setVal('#sheet-url', '', 'change');
    assert.strictEqual(b.val('#sheet-url'), 'https://docs.google.com/spreadsheets/d/1C9-9oIB-64Hu3PTFzKivmqMKjP8ok-TRYn2jFds8qK4/edit');
    assert.deepStrictEqual(a.errors, []);
    assert.deepStrictEqual(b.errors, []);
  });

  await t('CSV: registry export', async () => {
    const a = await boot();
    a.click('#btn-example');
    a.click('#btn-settings');
    a.check('#rule-threshold-enabled', true);
    a.click('#settings-ok');
    a.click('#btn-generate');

    a.click('#btn-registry');
    a.click('#registry-csv');
    const reg = (await readBlob(a.win, a.getCaptured())).replace(/^\uFEFF/, '').split('\r\n');
    assert.strictEqual(reg.length, 2);
    assert.strictEqual(reg[0], '№ КП;Дата;Покупатель;Позиций;Наценка, %;Итого с НДС, ₽;В т.ч. НДС, ₽;Поставщики;Доставка;Срок поставки;Оплата');
    const cells = parseCsvLine(reg[1]);
    assert.strictEqual(cells.length, 11);
    assert.strictEqual(cells[0], '1');
    assert.strictEqual(cells[2], 'ООО «Ромашка», ИНН 7700000000, КПП 770001001, г. Москва, ул. Ленина, д. 1');
    assert.strictEqual(cells[3], '12');
    assert.strictEqual(cells[4], '20');
    assert.strictEqual(cells[5], '80480,00');
    assert.strictEqual(cells[6], '14512,79');
    assert.strictEqual(cells[8], 'включена, стоимость — 5 000,00 руб., до объекта: г. Москва, ул. Ленина, д. 1');
    assert.strictEqual(cells[10], 'Частичная оплата: предоплата 50% в течение 3 рабочих дней с даты выставления счёта; остаток по факту поставки в течение 5 рабочих дней.');
    assert.deepStrictEqual(a.errors, []);
  });

  await t('CSV: stale document is recalculated before export', async () => {
    const a = await boot();
    a.click('#btn-example');
    a.click('#btn-generate');
    a.setVal('#buyer', 'ООО «Новый покупатель»');
    assert.ok(!a.hidden('#stale'));
    // registry export uses the last generated snapshot; stale persists until «Сформировать КП»
    a.click('#btn-registry');
    a.click('#registry-csv');
    const reg = (await readBlob(a.win, a.getCaptured())).replace(/^\uFEFF/, '');
    assert.ok(reg.length > 0);
    assert.ok(!a.hidden('#stale'));
    a.click('#btn-generate');
    assert.ok(a.hidden('#stale'));
    assert.deepStrictEqual(a.errors, []);
  });

  await t('overlays: Escape and click on the backdrop close them', async () => {
    const a = await boot();
    const esc = () => a.doc.dispatchEvent(new a.win.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    const backdrop = id => a.$(id).dispatchEvent(new a.win.MouseEvent('click', { bubbles: true }));
    for (const [open, id] of [['#btn-settings', '#settings-overlay'], ['#btn-registry', '#registry-overlay']]) {
      a.click(open); assert.ok(!a.hidden(id));
      esc(); assert.ok(a.hidden(id), 'Escape: ' + id);
      a.click(open); assert.ok(!a.hidden(id));
      backdrop(id); assert.ok(a.hidden(id), 'backdrop: ' + id);
    }
    a.click('.invoice [data-act="inv-pdf"]');
    assert.ok(!a.hidden('#pdf-overlay'));
    esc(); assert.ok(a.hidden('#pdf-overlay'));
    assert.deepStrictEqual(a.errors, []);
  });

  await t('live summary: shows count, total and VAT while editing (no generate needed)', async () => {
    const a = await boot();
    a.click('#btn-example');
    // пример добавляет счёт с позициями — живой блок должен появиться
    assert.ok(!a.hidden('#sec-live'), 'sec-live visible after example');
    assert.ok(/^\d+$/.test(a.text('#live-count')), a.text('#live-count'));
    assert.ok(/₽|\d/.test(a.text('#live-total')), a.text('#live-total'));
    assert.ok(/₽|\d/.test(a.text('#live-vat')), a.text('#live-vat'));
    // удалить все строки → блок сворачивается (кнопка «Очистить счета»)
    a.click('#btn-clear');
    assert.ok(a.hidden('#sec-live'), 'sec-live hidden when no rows');
    assert.deepStrictEqual(a.errors, []);
  });

  await t('excel: load positions from an .xlsx file into an invoice', async () => {
    const a = await boot();
    a.click('#btn-example');
    // добавим пустой счёт, чтобы загрузить в него
    const before = a.$$('#invoices [data-act="inv-excel"]');
    assert.ok(before.length >= 1, 'inv-excel button present');
    // симуляция main-процесса: pickFile('excel') → xlsx rows (массив строк)
    const xlsxRows = [
      ['№', 'Наименование', 'Кол-во', 'Ед.', 'Цена', 'Сумма'],
      ['1', 'Воздуховод круглый Ø315 L=1000', '12', 'шт.', '980', '11760'],
      ['2', 'Отвод круглый Ø315 90°', '6', 'шт.', '620', '3720'],
    ];
    a.win.kp = { pickFile: async () => ({ canceled: false, filePath: '/tmp/kp.xlsx', kind: 'xlsx', rows: xlsxRows }) };
    a.click('.invoice [data-act="inv-excel"]');
    // подождать асинхронного ввода
    await new Promise(r => setTimeout(r, 30));
    const names = a.$$('#invoices input[data-f="name"]').map(el => el.value);
    assert.ok(names.some(x => x.includes('Воздуховод круглый')), 'loaded name 1: ' + JSON.stringify(names));
    assert.ok(names.some(x => x.includes('Отвод круглый')), 'loaded name 2: ' + JSON.stringify(names));
    assert.deepStrictEqual(a.errors, []);
  });

  await t('excel: canceled file dialog adds nothing', async () => {
    const a = await boot();
    a.click('#btn-example');
    const countBefore = a.$$('#invoices input[data-f="name"]').filter(el => el.value).length;
    a.win.kp = { pickFile: async () => ({ canceled: true }) };
    a.click('.invoice [data-act="inv-excel"]');
    await new Promise(r => setTimeout(r, 20));
    const countAfter = a.$$('#invoices input[data-f="name"]').filter(el => el.value).length;
    assert.strictEqual(countAfter, countBefore, 'no rows added on cancel');
    assert.deepStrictEqual(a.errors, []);
  });


  await t('merge: identical positions inside one invoice are summed (not skipped)', async () => {
    const a = await boot();
    a.click('#btn-clear');
    a.click('.invoice [data-act="inv-pdf"]');
    // одна позиция: кол-во 5, цена 1000
    a.setVal('#pdf-text', ['Поставщик: ООО «ВентКомплект» ИНН 7810000000', '1 Воздуховод круглый Ø315 5 шт. 1000,00 5 000,00'].join('\n'));
    a.click('#pdf-parse');
    a.click('#pdf-add');
    assert.strictEqual(a.$$('#invoices input[data-f="name"]').filter(el => el.value).length, 1);
    // добавим такую же позицию (то же наименование и цена), но кол-во 3 — должно сложиться в 8
    const name0 = a.$('input[data-f="name"]').value;
    const xlsxRows = [['№', 'Наименование', 'Кол-во', 'Ед.', 'Цена', 'Сумма'],
      ['1', name0, '3', 'шт.', '1000,00', '3000,00']];
    a.win.kp = { pickFile: async () => ({ canceled: false, filePath: '/t.xlsx', kind: 'xlsx', rows: xlsxRows }) };
    a.click('.invoice [data-act="inv-excel"]');
    await new Promise(r => setTimeout(r, 30));
    // одна строка, но кол-во стало 5 + 3 = 8
    assert.strictEqual(a.$$('#invoices input[data-f="name"]').filter(el => el.value).length, 1, 'one row after merge');
    const qtyEl = a.$('input[data-f="qty"]');
    assert.strictEqual(qtyEl.value, '8', 'qty summed: ' + qtyEl.value);
    assert.deepStrictEqual(a.errors, []);
  });

  await t('cross-invoice: same position+qty in another invoice warns and takes from one', async () => {
    const a = await boot();
    // заполним обязательные поля через «Пример», затем очистим счёта
    a.click('#btn-example');
    a.click('#btn-clear');
    // два счёта с одинаковой позицией: наименование, кол-во 5, цена 1000
    a.click('.invoice [data-act="inv-pdf"]');
    a.setVal('#pdf-text', ['Поставщик: ООО «ВентКомплект» ИНН 7810000000', '1 Воздуховод круглый Ø315 5 шт. 1000,00 5 000,00'].join('\n'));
    a.click('#pdf-parse');
    a.click('#pdf-add');
    // второй счёт
    a.click('[data-act="inv-add"]');
    const secondPdf = a.$$('.invoice')[1].querySelector('[data-act="inv-pdf"]');
    secondPdf.click();
    a.setVal('#pdf-text', ['Поставщик: ООО «ТеплоИзол» ИНН 7810000001', '1 Воздуховод круглый Ø315 5 шт. 1000,00 5 000,00'].join('\n'));
    a.click('#pdf-parse');
    a.click('#pdf-add');
    a.click('#btn-generate');
    const chk = a.text('#checks');
    assert.ok(chk.includes('Повторы позиций в разных счетах'), 'warning shown: ' + chk);
    assert.ok(chk.includes('Воздуховод круглый Ø315'), 'warning names the position');
    assert.deepStrictEqual(a.errors, []);
  });

  await t('sum check: qty×price mismatch vs invoice sum shows a warning in the row', async () => {
    const a = await boot();
    a.click('#btn-clear');
    a.click('.invoice [data-act="inv-pdf"]');
    // строка с расхождением: кол-во 10 × цена 1000 = 10 000, но в счёте сумма 9 000,00
    a.setVal('#pdf-text', ['Поставщик: ООО «ВентКомплект» ИНН 7810000000', '1 Воздуховод круглый Ø315 10 шт. 1000,00 9 000,00'].join('\n'));
    a.click('#pdf-parse');
    // в PDF-таблице уже стоит ⚠
    assert.ok(a.$$('#pdf-table .tag-warn').length >= 1, 'warning in PDF table');
    a.click('#pdf-add');
    assert.ok(a.hidden('#pdf-overlay'));
    // ⚠ сохраняется в строке счёта после добавления (sum прокинута в row)
    assert.ok(a.$$('#invoices .tag-warn').length >= 1, 'warning kept in invoice row');
    assert.deepStrictEqual(a.errors, []);
  });

  await t('parsePasted: разные разделители (; , |) при загрузке Excel', async () => {
    const a = await boot();
    a.click('#btn-clear');
    // симуляция загрузки Excel с разделителем ';' и шапкой
    let rows = [['Наименование', 'Кол-во', 'Ед.', 'Цена'], ['Воздуховод круглый Ø315', '12', 'шт.', '980']];
    a.win.kp = { pickFile: async () => ({ canceled: false, filePath: '/tmp/a.csv', kind: 'csv', text: rows.map(r => r.join(';')).join('\n') }) };
    a.click('.invoice [data-act="inv-excel"]');
    await new Promise(r => setTimeout(r, 30));
    assert.ok(a.$$('#invoices input[data-f="name"]').some(el => el.value.includes('Воздуховод круглый')), 'parsed with ;');

    // разделитель ','
    rows = [['Наименование', 'Кол-во', 'Ед.', 'Цена'], ['Отвод круглый Ø315 90°', '6', 'шт.', '620']];
    a.win.kp = { pickFile: async () => ({ canceled: false, filePath: '/tmp/b.csv', kind: 'csv', text: rows.map(r => r.join(',')).join('\n') }) };
    a.click('.invoice [data-act="inv-excel"]');
    await new Promise(r => setTimeout(r, 30));
    assert.ok(a.$$('#invoices input[data-f="name"]').some(el => el.value.includes('Отвод круглый')), 'parsed with ,');

    // разделитель '|'
    rows = [['Наименование', 'Кол-во', 'Ед.', 'Цена'], ['Тройник круглый Ø315', '2', 'шт.', '890']];
    a.win.kp = { pickFile: async () => ({ canceled: false, filePath: '/tmp/c.csv', kind: 'csv', text: rows.map(r => r.join('|')).join('\n') }) };
    a.click('.invoice [data-act="inv-excel"]');
    await new Promise(r => setTimeout(r, 30));
    assert.ok(a.$$('#invoices input[data-f="name"]').some(el => el.value.includes('Тройник круглый')), 'parsed with |');
    assert.deepStrictEqual(a.errors, []);
  });

  await t('parsePasted: платёжное поручение — заголовок не на первой строке, строка ИТОГ', async () => {
    const a = await boot();
    a.click('#btn-clear');
    // сверху реквизиты банка, затем заголовок таблицы, затем позиции, затем ИТОГ
    const rows = [
      ['ФИЛИАЛ ПАО "БАНК УРАЛСИБ" В Г.САНКТ-ПЕТЕРБУРГ', 'г. Санкт-Петербург', '', '', '', '', '', '', ''],
      ['БИК', '044030706', 'Сч. №', '30101810800000000706', '', '', '', '', ''],
      ['№', 'Код', 'Товары (работы, услуги)', 'Количество', 'Ед.', 'Цена', 'Ставка НДС', 'Сумма НДС', 'Сумма'],
      ['1', '00-00019154', 'Рулонная изоляция Rockwool Wired mat 105 ALU1', '6', 'упак', '3 825,80', '22%', '5 050,06', '22 954,81'],
      ['2', '00-00019155', 'Отвод круглый Ø315 90°', '2', 'шт', '620,00', '22%', '272,80', '1 512,80'],
      ['', '', 'ИТОГ', '', '', '', '', '', '24 467,61'],
    ];
    a.win.kp = { pickFile: async () => ({ canceled: false, filePath: '/tmp/pay.xlsx', kind: 'xlsx', rows }) };
    a.click('.invoice [data-act="inv-excel"]');
    await new Promise(r => setTimeout(r, 30));
    const names = a.$$('#invoices input[data-f="name"]').map(el => el.value);
    assert.ok(names.some(v => v.includes('Рулонная изоляция')), 'позиция 1 распознана');
    assert.ok(names.some(v => v.includes('Отвод круглый')), 'позиция 2 распознана');
    assert.ok(!names.some(v => /^ИТОГ/.test(v.trim())), 'строка ИТОГ не добавлена');
    assert.deepStrictEqual(a.errors, []);
  });

  console.log('\nALL FEATURE TESTS PASSED (' + n + ')');
})().catch(e => { console.error(e); process.exit(1); });
````

## File: src/renderer/app.js
````javascript
(function () {
  'use strict';

  /* Ядро работает и в браузере (window.KPCore), и в Node; здесь берём
     из него все функции расчёта и парсинга. */
  const KP = window.KPCore || {};
  /* 3.9: чистые хелперы вынесены в util.js (window.KPUtil).
     Если util.js не загружен — используются локальные аналоги. */
  const U = window.KPUtil || {};
  const { CATEGORIES, DEFAULT_RULES, toCents, lineSumCents, vatFromTotalCents, fmtCents,
    parseDisplayed, fmtQty, parseNum, isNumLike, plural, wordsToInt, detectCategory,
    isPriority, calculate, parseInvoiceText } = KP;

  const DEFAULT_SUPPLIER = {
    name: 'ООО "Компания "Приоритет"',
    inn: '7810483172',
    kpp: '781101001',
    address: '192148, Санкт-Петербург, Железнодорожный пр-кт, д. 40 Литер 3',
    phone: '(812) 449-26-12; 449-26-21; бухгалтерия 449-70-91',
    bank: 'ФИЛИАЛ ПАО "БАНК УРАЛСИБ" В Г.САНКТ-ПЕТЕРБУРГ',
    bik: '044030706',
    ks: '30101810800000000706',
    rs: '40702810322120001587',
  };
  const DEFAULT_SIGNERS = { director: 'Пазюк А. М.', accountant: 'Шпак Е. В.', manager: 'Пономарев А. А.' };
  const LS = {
    draft: 'kp-assistant.draft.v1', last: 'kp-assistant.lastNumber.v1', suppliers: 'kp-assistant.suppliers.v1',
    rules: 'kp-assistant.rules.v1', profiles: 'kp-assistant.profiles.v1', templates: 'kp-assistant.templates.v1',
    registry: 'kp-assistant.registry.v1', sheetUrl: 'kp-assistant.sheetUrl.v1',
    responsible: 'kp-assistant.responsible.v1',
  };
  /* Таблица реестра в Google Sheets (можно заменить в окне реестра) */
  const DEFAULT_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1C9-9oIB-64Hu3PTFzKivmqMKjP8ok-TRYn2jFds8qK4/edit';
  const REG_HEADERS = ['№ КП', 'Дата', 'Покупатель', 'Позиций', 'Наценка, %', 'Итого с НДС, ₽', 'В т.ч. НДС, ₽', 'Поставщики', 'Доставка', 'Срок поставки', 'Оплата'];

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  let uidSeq = 0;
  function uid() {
    if (U.uid) return U.uid();
    uidSeq += 1;
    return 'i' + Date.now().toString(36) + uidSeq.toString(36) + Math.random().toString(36).slice(2, 6);
  }
  function esc(s) {
    if (U.esc) return U.esc(s);
    return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }
  function todayISO() {
    if (U.todayISO) return U.todayISO();
    const d = new Date(), p = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function isoToRu(iso) {
    if (U.isoToRu) return U.isoToRu(iso);
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return m ? m[3] + '.' + m[2] + '.' + m[1] : (iso || '');
  }
  /* Хранилище: в приложении данные лежат в файле рядом с программой
     (через IPC), в браузере — в localStorage. */
  function lsGet(key, fallback) {
    try {
      if (window.kp && window.kp.storeGet) {
        const v = window.kp.storeGet(key);
        return v == null ? fallback : JSON.parse(v);
      }
      const v = localStorage.getItem(key);
      return v == null ? fallback : JSON.parse(v);
    } catch (e) { return fallback; }
  }
  function lsSet(key, value) {
    try {
      if (window.kp && window.kp.storeSet) return window.kp.storeSet(key, value);
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) { return false; }
  }
  function lastNumber() { const n = parseInt(lsGet(LS.last, 0), 10); return Number.isFinite(n) ? n : 0; }
  function nextNumber() { return String(lastNumber() + 1); }

  /* ---------- Состояние ---------- */
  function newRow() { return { id: uid(), name: '', qty: '', unit: '', price: '', priceKind: '', category: '', sum: '' }; }
  function newInvoice() { return { id: uid(), supplier: '', markup: '', rows: [newRow()] }; }
  function defaultState() {
    return {
      number: nextNumber(), date: todayISO(),
      supplier: Object.assign({}, DEFAULT_SUPPLIER),
      buyer: '',
      delivery: { included: '', cost: '', where: '', term: '', asLine: false },
      payment: { type: '', percent: '', term: '', rest: '' },
      signers: Object.assign({}, DEFAULT_SIGNERS, getResponsible() ? { manager: getResponsible() } : {}),
      invoices: [newInvoice()],
    };
  }
  function loadDraft() {
    const d = lsGet(LS.draft, null);
    if (!d || typeof d !== 'object' || !Array.isArray(d.invoices)) return null;
    const st = defaultState();
    st.number = String(d.number == null ? st.number : d.number);
    st.date = d.date || st.date;
    st.buyer = String(d.buyer || '');
    st.supplier = Object.assign({}, DEFAULT_SUPPLIER, d.supplier || {});
    st.delivery = Object.assign({}, st.delivery, d.delivery || {});
    st.payment = Object.assign({}, st.payment, d.payment || {});
    st.signers = Object.assign({}, DEFAULT_SIGNERS, d.signers || {});
    st.invoices = d.invoices.map(inv => ({
      id: inv.id || uid(),
      supplier: String(inv.supplier || ''),
      rows: (Array.isArray(inv.rows) ? inv.rows : []).map(r => ({
        id: r.id || uid(), name: String(r.name || ''), qty: String(r.qty == null ? '' : r.qty),
        unit: String(r.unit || ''), price: String(r.price == null ? '' : r.price),
        priceKind: String(r.priceKind || ''),
        category: r.category == null ? '' : String(r.category),
      })),
    }));
    if (!st.invoices.length) st.invoices = [newInvoice()];
    return st;
  }

  let state = loadDraft() || defaultState();
  let generated = null;   // результат последнего расчёта
  let stale = false;
  let pdfTarget = null;
  let saveTimer = null;
  let toastTimer = null;

  /* ---------- Правила расчёта (наценки, порог, НДС) ---------- */
  function sanitizeRules(raw) {
    const num = (v, def, min, max) => { const n = parseNum(v); return Number.isFinite(n) && n >= min && n <= max ? n : def; };
    const r = raw || {};
    return {
      markup: num(r.markup, DEFAULT_RULES.markup, 0, 1000),
      markupAlt: num(r.markupAlt, DEFAULT_RULES.markupAlt, 0, 1000),
      threshold: num(r.threshold, DEFAULT_RULES.thresholdCents / 100, 0, 1e12),
      vat: num(r.vat, DEFAULT_RULES.vat, 0, 100),
      thresholdEnabled: !!(r && r.thresholdEnabled),
      categoryRules: Array.isArray(r && r.categoryRules) ? r.categoryRules.map(c => ({
        category: String(c && c.category != null ? c.category : ''),
        keywords: Array.isArray(c && c.keywords) ? c.keywords.map(k => String(k).toLowerCase()).filter(Boolean) : [],
      })).filter(c => c.category) : [],
    };
  }
  let rules = sanitizeRules(lsGet(LS.rules, null));
  function coreRules() {
    return { markup: rules.markup, markupAlt: rules.markupAlt, thresholdCents: Math.round(rules.threshold * 100), vat: rules.vat, thresholdEnabled: rules.thresholdEnabled, categoryRules: rules.categoryRules || [] };
  }
  function rate(v) { return String(v).replace('.', ','); }
  function openSettings() {
    $('#rule-markup').value = rate(rules.markup);
    $('#rule-markup-alt').value = rate(rules.markupAlt);
    $('#rule-threshold').value = rate(rules.threshold);
    $('#rule-vat').value = rate(rules.vat);
    $('#rule-threshold-enabled').checked = !!rules.thresholdEnabled;
    // AI-auth: загружаем из хранилища
    aiLoadAuth();
    $('#settings-overlay').hidden = false;
  }
  function closeSettings() { $('#settings-overlay').hidden = true; }
  function saveSettings() {
    rules = sanitizeRules({
      markup: $('#rule-markup').value, markupAlt: $('#rule-markup-alt').value,
      threshold: $('#rule-threshold').value, vat: $('#rule-vat').value,
      thresholdEnabled: $('#rule-threshold-enabled').checked,
      categoryRules: (rules.categoryRules || []),
    });
    lsSet(LS.rules, rules);
    // AI-auth сохраняем
    aiSaveAuth();
    closeSettings();
    renderInvoices();
    if (generated) { stale = true; $('#stale').hidden = false; }
    toast('Настройки расчёта сохранены');
  }
  /* ---------- AI-помощник (DeepSeek) ---------- */
  let aiAuth = { cookieHeader: '', token: '', apiKey: '', model: 'deepseek-reasoner' };

  async function aiLoadAuth() {
    try {
      const a = await window.kp.aiGetAuth();
      aiAuth.cookieHeader = a.cookieHeader || '';
      aiAuth.token = a.token || '';
      aiAuth.apiKey = a.apiKey || '';
    } catch (e) { /* не в приложении — браузере */ }
    $('#ai-cookie').value = aiAuth.cookieHeader;
    $('#ai-token').value = aiAuth.token;
    $('#ai-apikey').value = aiAuth.apiKey;
    $('#ai-model').value = aiAuth.model;
    aiUpdateStatus();
  }
  function aiUpdateStatus() {
    const el = $('#ai-status');
    if (!el) return;
    if ((aiAuth.cookieHeader && aiAuth.token) || aiAuth.apiKey) {
      el.textContent = 'настроено';
      el.className = 'static ok';
    } else {
      el.textContent = 'не настроено';
      el.className = 'static';
    }
  }
  async function aiSaveAuth() {
    aiAuth.cookieHeader = $('#ai-cookie').value.trim();
    aiAuth.token = $('#ai-token').value.trim();
    aiAuth.apiKey = $('#ai-apikey').value.trim();
    aiAuth.model = $('#ai-model').value;
    try { await window.kp.aiSetAuth(aiAuth.cookieHeader, aiAuth.token, aiAuth.apiKey); } catch (e) { /* браузер */ }
    aiUpdateStatus();
  }
  /* окно входа в DeepSeek: открывает chat.deepseek.com,
     пользователь входит и нажимает «Готово» — IPC сохраняет cookie+токен */
  async function aiLogin() {
    if (!window.kp || typeof window.kp.aiLogin !== 'function') {
      toast('Окно входа доступно только в приложении');
      return;
    }
    const btn = $('#ai-login');
    if (btn) { btn.disabled = true; btn.textContent = 'Вход…'; }
    try {
      const res = await window.kp.aiLogin();
      if (res && res.ok) {
        toast('Вход в DeepSeek выполнен — авторизация сохранена');
      } else {
        toast('Вход не выполнен: ' + ((res && res.error) || 'закрыто без авторизации'));
      }
    } catch (e) {
      toast('Ошибка входа: ' + (e && e.message ? e.message : 'неизвестно'));
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Войти в DeepSeek'; }
      await aiLoadAuth();
    }
  }

  /* вызов модели; cb(err, text) */
  async function aiCall(messages, cb) {
    if (!aiAuth.cookieHeader || !aiAuth.token) {
      cb(new Error('Не настроена авторизация DeepSeek. Откройте «Настройки → AI-помощник» и укажите cookie + токен.'));
      return;
    }
    if (!window.kp || typeof window.kp.aiComplete !== 'function') {
      cb(new Error('AI-соединение недоступно. Запущите приложение в портативной сборке (где AI встроена).'));
      return;
    }
    const busy = $('#ai-busy');
    if (busy) { busy.textContent = 'AI работает…'; }
    try {
      const res = await window.kp.aiComplete(messages, { model: aiAuth.model });
      if (res.ok) cb(null, res.text);
      else cb(new Error(res.error || 'Ошибка AI'));
    } catch (e) {
      cb(e);
    } finally {
      if (busy) { busy.textContent = ''; }
    }
  }

  function aiCollectPositions() {
    const out = [];
    state.invoices.forEach((inv, invIdx) => {
      inv.rows.forEach((r, idx) => {
        if (isBlankRow(r)) return;
        out.push({ key: invIdx + ':' + idx, invoice: invIdx + 1, row: idx + 1, name: r.name, qty: r.qty, unit: r.unit, price: r.price, category: r.category });
      });
    });
    return out;
  }

  /* AI: подбор категорий для всех позиций */
  function aiCategorize() {
    const positions = aiCollectPositions();
    if (!positions.length) { toast('Нет позиций для анализа'); return; }
    const list = positions.map((p, i) => (i + 1) + '. ' + (p.name || '(пустое)')).join('\n');
    const cr = rules.categoryRules || [];
    const catList = cr.map(c => c.category).filter(Boolean);
    const msg = 'Ты помощник по формированию коммерческих предложений (КП).' +
      (catList.length ? ' Есть список категорий для сортировки: ' + catList.join('; ') + '.' +
        'Проанализируй список позиций и для каждой выбери одну категорию из этого списка (точное совпадение).' +
        'Если позицию нельзя однозначно отнести — выбери «Без категории».' :
        'Категоризация выключена — можно не указывать категории.') +
      'Возвращай ТОЛЬКО JSON: {"items":[{"i":номер,"category":"название категории"}]} без пояснений.\n\nПозиции:\n' + list;
    aiCall([{ role: 'user', content: msg }], (err, text) => {
      if (err) { aiResult(err.message, true); return; }
      const json = aiExtract(text);
      if (!json || !Array.isArray(json.items)) { aiResult('AI вернул некорректный JSON: ' + String(text).slice(0, 200), true); return; }
      // применим категории — по позиции по номеру в списке
      let applied = 0;
      positions.forEach((p, i) => {
        const item = json.items.find((it) => Number(it.i) === i + 1);
        if (item && item.category && catList.indexOf(item.category) >= 0) {
          const [invIdx, rowIdx] = p.key.split(':').map(Number);
          state.invoices[invIdx].rows[rowIdx].category = item.category;
          applied++;
        }
      });
      renderInvoices();
      aiResult('Категории применены к ' + applied + ' позиций.', false);
    });
  }

  /* AI: проверка формулировок */
  function aiCheck() {
    const positions = aiCollectPositions();
    if (!positions.length) { toast('Нет позиций для анализа'); return; }
    const list = positions.map((p, i) => (i + 1) + '. ' + (p.name || '(пустое)')).join('\n');
    const msg = 'Ты помощник по формированию коммерческого предложения (КП). Проверь формулировки позиций:' +
      'они должны быть чёткими, без опечаток, с указанием размера/типа/производителя где уместно.' +
      'Исправь неясные или сбитые формулировки. Возвращай ТОЛЬКО JSON: {"items":[{"i":номер,"name":"исправленное наименование"}]} без пояснений.' +
      'Если наименование уже корректно — оставь без изменений.\n\nПозиции:\n' + list;
    aiCall([{ role: 'user', content: msg }], (err, text) => {
      if (err) { aiResult(err.message, true); return; }
      const json = aiExtract(text);
      if (!json || !Array.isArray(json.items)) { aiResult('AI вернул некорректный JSON: ' + String(text).slice(0, 200), true); return; }
      let applied = 0;
      positions.forEach((p, i) => {
        const item = json.items.find((it) => Number(it.i) === i + 1);
        if (item && item.name && item.name !== p.name) {
          const [invIdx, rowIdx] = p.key.split(':').map(Number);
          state.invoices[invIdx].rows[rowIdx].name = item.name;
          applied++;
        }
      });
      renderInvoices();
      aiResult('Формулировки обновлены в ' + applied + ' позиций.', false);
    });
  }

  function aiResult(msg, isError) {
    const el = $('#ai-result');
    el.hidden = false;
    el.innerHTML = '<div class="check-line ' + (isError ? 'warn' : 'ok') + '">' + esc(msg) + '</div>';
    toast(isError ? 'Ошибка AI' : 'AI: ' + msg);
  }

  function aiExtract(text) {
    if (window.KPCore && typeof window.KPCore.extractJson === 'function') return window.KPCore.extractJson(text);
    // fallback в простой парсер
    try { return JSON.parse(String(text).trim()); } catch (e) { return null; }
  }

  /* AI: распознавание позиций из текста счёта (в PDF-overlay) */
  async function aiParsePdfText() {
    const text = ($('#pdf-text').value || '').trim();
    if (!text) { toast('Сначала вставьте текст счёта'); return; }
    $('#pdf-info').textContent = 'AI распознаёт позиции…';
    const msg = 'Ты помощник по обработке счетов поставщиков. Из текста счёта выдели позиции (товары/работы/услуги).' +
      'Для каждой позиции: наименование, количество, единицу измерения, цену, сумму.' +
      'Игнорируй реквизиты (ИНН, банк, подписи, итоговые строки, номера). Возвращай ТОЛЬКО JSON: {"supplier":"название","items":[{"name":"…","qty":…,"unit":"…","price":…,"sum":…}]} без пояснений.' +
      'Числа — как числа (с плавающей точкой). Если единицу не определить — оставь "".\n\nТекст счёта:\n' + text;
    aiCall([{ role: 'user', content: msg }], (err, out) => {
      if (err) {
        $('#pdf-info').textContent = '';
        aiResult(err.message, true);
        return;
      }
      const json = aiExtract(out);
      if (!json || !Array.isArray(json.items)) { aiResult('AI вернул некорректный JSON: ' + String(out).slice(0, 200), true); return; }
      // показываем результат в таблице pdf
      renderPdfAiResult(json);
    });
  }

  function renderPdfAiResult(json) {
    const tbody = $('#pdf-table tbody');
    tbody.innerHTML = json.items.map((it, i) =>
      '<tr>' +
      '<td><input type="checkbox" data-f="use" checked></td>' +
      '<td>' + (i + 1) + '</td>' +
      '<td><input type="text" data-f="name" value="' + esc(it.name || '') + '"></td>' +
      '<td><input type="text" data-f="qty" value="' + esc(it.qty || '') + '"></td>' +
      '<td><input type="text" data-f="unit" value="' + esc(it.unit || '') + '"></td>' +
      '<td><input type="text" data-f="price" value="' + esc(it.price || '') + '"></td>' +
      '<td data-f="sum">' + esc(it.sum || '') + '</td>' +
      '</tr>'
    ).join('');
    if (json.supplier) { $('#pdf-supplier').value = json.supplier; }
    $('#pdf-result').hidden = false;
    $('#pdf-info').textContent = 'AI-распознавание: ' + json.items.length + ' позиций';
    $('#pdf-warn').textContent = 'Проверьте строки: исправьте или снимите галочку, затем нажмите «Добавить выбранные».';
    $('#pdf-skipped').innerHTML = '';
  }
  function resetSettings() {
    $('#rule-markup').value = String(DEFAULT_RULES.markup);
    $('#rule-markup-alt').value = String(DEFAULT_RULES.markupAlt);
    $('#rule-threshold').value = String(DEFAULT_RULES.thresholdCents / 100);
    $('#rule-vat').value = String(DEFAULT_RULES.vat);
  }

  /* ---------- Реестр КП ---------- */
  function loadRegistry() {
    const list = lsGet(LS.registry, []);
    return Array.isArray(list) ? list : [];
  }
  function saveRegistry(list) {
    if (lsSet(LS.registry, list)) return true;
    return lsSet(LS.registry, list.map(e => Object.assign({}, e, { snapshot: null })));   // не хватило места — без черновиков
  }
  /* Папка реестра КП на рабочем столе: <рабочий стол>/Реестр КП */
  const REGISTRY_DIR_NAME = 'Реестр КП';
  async function registryFolder() {
    let desk = '';
    if (window.kp && window.kp.desktop) {
      const r = await window.kp.desktop();
      if (r && r.ok && r.path) desk = r.path;
    }
    if (!desk) desk = '';
    return desk ? (desk.replace(/[\\/]+$/, '') + '/' + REGISTRY_DIR_NAME) : '';
  }
  /* Выгрузить готовый документ в папку реестра (без диалога). */
  async function exportKpToDesktop() {
    if (!generated) return;
    if (!window.kp || !window.kp.saveToFolder) return;
    const folder = await registryFolder();
    if (!folder) return;
    const html = buildDocHtml();
    if (!html) return;
    const fname = 'КП-' + state.number + '_' + isoToRu(state.date).replace(/\./g, '-') + '.html';
    const res = await window.kp.saveToFolder(folder, fname, html);
    if (res && res.ok) toast('КП выгружено в папку реестра');
  }
  function oneLine(s) { return U.oneLine ? U.oneLine(s) : String(s == null ? '' : s).replace(/[\t\r\n]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function plainMoney(cents) { return U.plainMoney ? U.plainMoney(cents) : (Math.round(cents) / 100).toFixed(2).replace('.', ','); }
  function upsertRegistry(res) {
    const entry = {
      number: state.number, date: state.date, buyer: state.buyer.trim(), count: res.count, pct: res.pct,
      totalCents: res.totalCents, vatCents: res.vatCents,
      suppliers: res.bySupplier.map(g => g.supplier).join(', '),
      delivery: deliveryText(state.delivery), term: state.delivery.term.trim(), payment: paymentText(state.payment),
      snapshot: JSON.parse(JSON.stringify(state)),
    };
    const list = loadRegistry();
    const i = list.findIndex(e => String(e.number) === String(entry.number));
    if (i >= 0) list[i] = entry; else list.push(entry);
    list.sort((a, b) => (parseInt(a.number, 10) || 0) - (parseInt(b.number, 10) || 0));
    saveRegistry(list);
    updateRegistryButton();
  }
  function updateRegistryButton() { $('#btn-registry').textContent = 'Реестр КП (' + loadRegistry().length + ')'; }
  function regRowValues(e) {
    return [e.number, isoToRu(e.date), oneLine(e.buyer), e.count, rate(e.pct), plainMoney(e.totalCents), plainMoney(e.vatCents),
      oneLine(e.suppliers), oneLine(e.delivery), oneLine(e.term), oneLine(e.payment)];
  }
  function renderRegistry() {
    const q = $('#registry-search').value.trim().toLowerCase();
    const list = loadRegistry().filter(e => !q || [e.number, e.buyer, e.suppliers]
      .some(v => String(v == null ? '' : v).toLowerCase().includes(q)));
    $('#registry-body').innerHTML = list.length ? list.map(e =>
      '<tr data-num="' + esc(e.number) + '">' +
        '<td>' + esc(e.number) + '</td>' +
        '<td>' + esc(isoToRu(e.date)) + '</td>' +
        '<td>' + esc(oneLine(e.buyer)) + '</td>' +
        '<td class="num">' + e.count + '</td>' +
        '<td class="num">' + rate(e.pct) + '%</td>' +
        '<td class="num">' + fmtCents(e.totalCents) + '</td>' +
        '<td class="acts">' +
          '<button class="btn small" type="button" data-act="reg-open"' + (e.snapshot ? '' : ' disabled title="Черновик не сохранён"') + '>Открыть</button>' +
          '<button class="btn small" type="button" data-act="reg-copy">Строка</button>' +
          '<button class="btn small danger" type="button" data-act="reg-del">Удалить</button>' +
        '</td></tr>').join('')
      : '<tr><td colspan="7" class="empty">Пока нет сформированных КП</td></tr>';
  }
  function openRegistry() {
    $('#registry-search').value = '';
    $('#sheet-url').value = lsGet(LS.sheetUrl, DEFAULT_SHEET_URL) || '';
    renderRegistry();
    $('#registry-overlay').hidden = false;
  }
  function closeRegistry() { $('#registry-overlay').hidden = true; }
  function openFromRegistry(num) {
    const e = loadRegistry().find(x => String(x.number) === String(num));
    if (!e || !e.snapshot) { toast('Черновик этого КП не сохранён'); return; }
    state = JSON.parse(JSON.stringify(e.snapshot));
    closeRegistry();
    resetView();
    if (generate(true)) {
      $('#preview').scrollIntoView({ behavior: 'smooth', block: 'start' });
      toast('КП № ' + num + ' открыто');
    }
  }
  function copyRegRow(num) {
    const e = loadRegistry().find(x => String(x.number) === String(num));
    if (e) copyText(regRowValues(e).join('\t'), 'Строка скопирована — вставьте в Google Sheets');
  }
  function copyText(text, okMsg) {
    const done = () => toast(okMsg || 'Скопировано');
    if (window.kp && window.kp.copy) { window.kp.copy(text, done); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
    else fallbackCopy(text, done);
  }
  function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { toast('Не удалось скопировать'); }
    ta.remove();
  }
  function deleteRegEntry(num) {
    saveRegistry(loadRegistry().filter(e => String(e.number) !== String(num)));
    renderRegistry(); updateRegistryButton();
    toast('КП № ' + num + ' удалено из реестра');
  }
  function onRegistryClick(e) {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const tr = btn.closest('[data-num]');
    if (!tr) return;
    const num = tr.dataset.num, act = btn.dataset.act;
    if (act === 'reg-open') openFromRegistry(num);
    else if (act === 'reg-copy') copyRegRow(num);
    else if (act === 'reg-del') {
      if (btn.dataset.armed) { deleteRegEntry(num); return; }
      btn.dataset.armed = '1'; btn.textContent = 'Точно удалить?';
      setTimeout(() => { if (btn.isConnected) { delete btn.dataset.armed; btn.textContent = 'Удалить'; } }, 3000);
    }
  }

  /* ---------- CSV ---------- */
  function csvCell(v) {
    if (U.csvCell) return U.csvCell(v);
    const s = String(v == null ? '' : v);
    return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function toCsv(rows) { return U.toCsv ? U.toCsv(rows) : '\uFEFF' + rows.map(r => r.map(csvCell).join(';')).join('\r\n'); }
  function exportRegistryCsv() {
    download('Реестр-КП.csv', toCsv([REG_HEADERS].concat(loadRegistry().map(regRowValues))), 'text/csv;charset=utf-8');
  }
  /* Экспорт в Excel (.xlsx): две листа — «КП» (итоговая таблица) и «Позиции».
     В приложении вызывает нативное сохранение через основной процесс;
     в браузере отключается. */
  function exportExcel() {
    if (!generated) return;
    if (stale && !generate(true)) return;
    if (!window.kp || !window.kp.exportXlsx) {
      toast('Excel-сохранение доступно только в приложении');
      return;
    }
    const res = generated.res;
    // лист «КП» — как на печатной форме: №, наименование, кол-во, ед., цена, сумма + итоговые строки
    const docRows = [
      ['Коммерческое предложение № ' + state.number + ' от ' + isoToRu(state.date)],
      [],
      ['№', 'Наименование', 'Кол-во', 'Ед.', 'Цена с НДС', 'Сумма с НДС'],
    ];
    res.items.forEach(it => docRows.push([it.no, it.name, fmtQty(it.qty), it.unit, plainMoney(it.priceCents), plainMoney(it.sumCents)]));
    docRows.push([]);
    docRows.push(['Итого с НДС', '', '', '', '', plainMoney(res.totalCents)]);
    docRows.push(['В том числе НДС (' + rate(res.rules.vat) + '%)', '', '', '', '', plainMoney(res.vatCents)]);
    docRows.push(['Всего наименований', res.count, '', '', '', '']);

    // лист «Позиции» — расширенная таблица
    const posRows = [['№', 'Наименование', 'Кол-во', 'Ед.', 'Цена с НДС', 'Сумма с НДС', 'Поставщик', 'Категория']];
    res.items.forEach(it => posRows.push([it.no, it.name, fmtQty(it.qty), it.unit, plainMoney(it.priceCents), plainMoney(it.sumCents),
      it.origin === 'delivery' ? 'Доставка' : it.supplier, it.category || '']));

    window.kp.exportXlsx('КП-' + state.number + '_' + isoToRu(state.date).replace(/\./g, '-') + '.xlsx',
      [{ name: 'КП', rows: docRows }, { name: 'Позиции', rows: posRows }]);
  }

  /* ---------- Разбор счёта из PDF (текст, без ИИ) ---------- */
  function openPdf(invId) {
    pdfTarget = invId;
    $('#pdf-text').value = '';
    $('#pdf-info').textContent = '';
    $('#pdf-warn').textContent = '';
    $('#pdf-result').hidden = true;
    // ползунок наценки: предзаполняем текущей наценкой счёта или глобальной
    const cur = pdfTarget && findInvoice(pdfTarget);
    const mp0 = Number.isFinite(parseNum(cur && cur.markup)) && parseNum(cur && cur.markup) >= 0 ? parseNum(cur.markup) : rules.markup;
    $('#pdf-markup').value = String(mp0);
    $('#pdf-markup-val').textContent = rate(mp0) + '%';
    $('#pdf-overlay').hidden = false;
    setTimeout(() => $('#pdf-text').focus(), 30);
  }
  function closePdf() { $('#pdf-overlay').hidden = true; pdfTarget = null; }
  function bindPdfMarkup() {
    const el = $('#pdf-markup');
    if (!el) return;
    el.addEventListener('input', () => {
      const v = parseNum(el.value);
      $('#pdf-markup-val').textContent = rate(Number.isFinite(v) ? v : 0) + '%';
    });
  }
  /* Нативный выбор PDF-файла: текст извлекается в основном процессе
     (без сторонних зависимостей) и ложится в поле для проверки. */
  async function pickPdfFile() {
    if (!window.kp || !window.kp.pickPdf) {
      toast('Откройте PDF-счёт и вставьте текст вручную');
      return;
    }
    const res = await window.kp.pickPdf();
    if (res && res.canceled) return;
    const text = (res && res.text) || '';
    $('#pdf-text').value = text;
    $('#pdf-info').textContent = res.filePath ? 'Файл: ' + res.filePath : '';
    if (!text.trim()) {
      $('#pdf-warn').textContent = 'В этом PDF нет текста — вероятно, это скан. Разобрать нельзя.';
    } else {
      $('#pdf-warn').textContent = '';
      runPdfParse();
    }
  }
  /* Распознать фото/скан счёта через Tesseract.js (локально, без интернета).
     Результат ложится в поле #pdf-text, затем обычный разбор строк. */
  async function pickImageForOcr() {
    if (!window.kp || !window.kp.pickImage || !window.kp.ocrImage) {
      toast('Распознавание фото доступно только в приложении');
      return;
    }
    const picked = await window.kp.pickImage();
    if (!picked || picked.canceled) return;
    toast('Распознаю изображение…');
    const res = await window.kp.ocrImage(picked.filePath);
    if (res && res.error) { toast('Ошибка распознавания: ' + res.error); return; }
    const text = (res && res.text) || '';
    $('#pdf-text').value = text;
    $('#pdf-info').textContent = 'Изображение: ' + picked.filePath +
      (res && res.confidence != null ? ' · уверенность ' + Math.round(res.confidence) + '%' : '');
    if (!text.trim()) {
      $('#pdf-warn').textContent = 'Текст на изображении не распознан. Снимите фото чётко, при необходимости увеличьте разборчивость и попробуйте ещё раз.';
    } else {
      $('#pdf-warn').textContent = '';
      runPdfParse();
      // runPdfParse перезаписывает #pdf-info — добавляем источник к результату
      const srcInfo = 'Изображение: ' + picked.filePath +
        (res && res.confidence != null ? ' · уверенность ' + Math.round(res.confidence) + '%' : '');
      $('#pdf-info').textContent = (($('#pdf-info').textContent || '') + ' · ' + srcInfo).trim();
      toast('Текст распознан, проверяйте строки');
    }
  }

  async function pickExcelFile(invId) {
    if (!window.kp || !window.kp.pickFile) {
      toast('Загрузка из файла доступна только в приложении');
      return;
    }
    const res = await window.kp.pickFile('excel');
    if (!res || res.canceled) return;
    if (res.kind === 'error') { toast('Ошибка файла: ' + (res.error || 'не удалось прочитать')); return; }
    let text;
    if (res.kind === 'xlsx') {
      // rows — массив массивов строк; превращаем в TSV для общего parsePasted
      text = (res.rows || []).map(r => (r || []).map(c => c == null ? '' : String(c)).join('\t')).join('\n');
    } else {
      text = res.text || '';
    }
    if (!text.trim()) { toast('В файле нет данных для загрузки'); return; }
    const parsed = parsePasted(text);
    if (!parsed.rows.length) {
      // диагностика: что в файле и какие столбцы видны
      const lines = text.split('\n').filter(l => l.trim()).slice(0, 3);
      const preview = lines.map(l => l.replace(/\t/g, ' | ').slice(0, 80)).join('\n');
      toast('Не удалось распознать позиции в файле. Проверьте, что есть столбцы «Наименование / Кол-во / Ед. / Цена». Прелюдий файла: ' + preview);
      return;
    }
    const inv = findInvoice(invId);
    if (!inv) return;
    const all = parsed.rows.map(r => Object.assign(newRow(), r));
    if (inv.rows.length === 1 && isBlankRow(inv.rows[0])) inv.rows = [];
    const { rows: merged, mergedCount } = mergeRows(inv.rows, all);
    inv.rows = merged;
    renderInvoices(); touch();
    toast('Загружено позиций: ' + all.length + (parsed.skipped ? ', пропущено: ' + parsed.skipped : '') + (mergedCount ? ', складывано в одну: ' + mergedCount : ''));
  }

  function runPdfParse() {
    const parsed = parseInvoiceText($('#pdf-text').value);
    const bad = parsed.rows.filter(r => !r.ok).length;
    $('#pdf-table tbody').innerHTML = parsed.rows.map((r, i) =>
      '<tr data-i="' + i + '" data-kind="' + esc(r.priceKind) + '">' +
        '<td class="w-chk"><input type="checkbox" data-f="use" checked></td>' +
        '<td class="no">' + (i + 1) + '</td>' +
        '<td><input type="text" data-f="name" value="' + esc(r.name) + '"></td>' +
        '<td class="w-qty"><input type="text" data-f="qty" value="' + esc(fmtQty(r.qty)) + '"></td>' +
        '<td class="w-unit"><input type="text" data-f="unit" value="' + esc(r.unit) + '"></td>' +
        '<td class="w-price"><input type="text" data-f="price" value="' + esc(plainMoney(toCents(r.price))) + '"></td>' +
        '<td class="w-kind">' + (r.priceKind === 'incl' ? 'с НДС' : (r.priceKind === 'excl' ? 'без НДС' : '')) + '</td>' +
        '<td class="w-sum" data-f="sum">' + (r.sum == null ? '—' : fmtCents(toCents(r.sum))) +
          (r.ok ? '' : ' <span class="tag-warn" title="Кол-во × цена не совпадает с суммой в счёте">⚠</span>') + '</td>' +
      '</tr>').join('');
    $('#pdf-supplier').value = parsed.supplier || '';
    $('#pdf-info').textContent = 'Найдено позиций: ' + parsed.rows.length +
      (parsed.skipped ? ', не разобрано строк: ' + parsed.skipped : '') +
      (bad ? ', с несовпадением суммы: ' + bad : '');
    // список строк, которые не распознались — чтобы пользователь мог увидеть и вручную добавить
    const sk = parsed.skippedLines || [];
    $('#pdf-skipped').innerHTML = sk.length
      ? '<b>Не разобрано (' + sk.length + '):</b><ul class="skip-list">' + sk.map(s => '<li>' + esc(s) + '</li>').join('') + '</ul>'
      : '';
    $('#pdf-warn').textContent = parsed.rows.length
      ? 'Проверьте строки: исправьте или снимите галочку, затем нажмите «Добавить выбранные».'
      : 'Строки вида «наименование — кол-во — цена» не найдены. Попробуйте вставить текст счёта целиком.';
    $('#pdf-result').hidden = false;
  }
  function addPdfRows() {
    const inv = findInvoice(pdfTarget);
    if (!inv) { closePdf(); return; }
    const rows = $$('#pdf-table tbody tr').filter(tr => $('input[data-f="use"]', tr).checked).map(tr => {
      const v = f => $('input[data-f="' + f + '"]', tr).value;
      const sumCell = $('td[data-f="sum"]', tr);
      const sum = sumCell ? (sumCell.textContent || '').replace(/[^\d.,]/g, '') : '';
      return Object.assign(newRow(), { name: v('name').trim(), qty: String(parseNum(v('qty'))), unit: v('unit').trim(), price: String(parseNum(v('price'))), priceKind: tr.getAttribute('data-kind') || '', category: '', sum: sum });
    }).filter(r => r.name && parseNum(r.qty) > 0 && parseNum(r.price) >= 0);
    if (!rows.length) { toast('Не выбрано ни одной корректной строки'); return; }
    const sup = $('#pdf-supplier').value.trim();
    if (sup && !inv.supplier.trim()) inv.supplier = sup;
    const mp = parseNum($('#pdf-markup').value);
    if (Number.isFinite(mp) && mp >= 0) inv.markup = String(mp);
    if (inv.rows.length === 1 && isBlankRow(inv.rows[0])) inv.rows = [];
    const { rows: merged, mergedCount } = mergeRows(inv.rows, rows);
    inv.rows = merged;
    closePdf();
    renderInvoices(); touch();
    toast('Добавлено позиций: ' + rows.length + (mergedCount ? ', складывано в одну: ' + mergedCount : ''));
  }

  /* ---------- Уведомления ---------- */
  function toast(msg) {
    if (undoStack.length === 0) { const el = $('#undo-toast'); if (el) el.hidden = true; }
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }
  function autosave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      const ok = lsSet(LS.draft, state);
      $('#autosave-note').textContent = ok ? 'Черновик сохранён в браузере' : 'Автосохранение недоступно — пользуйтесь «Сохранить черновик»';
    }, 400);
  }
  /* 3.14: undo-буфер — последний удалённый элемент (строка или счёт)
     можно восстановить кнопкой «Отменить» (Ctrl+Z или тап по тосту). */
  let undoStack = [];   // { kind, invId, rowId?, invoice? }
  function pushUndo(entry) { undoStack.push(entry); if (undoStack.length > 20) undoStack.shift(); }
  function undoLast() {
    const entry = undoStack.pop();
    if (!entry) { toast('Nothing to undo'); return; }
    if (entry.kind === 'row') {
      const inv = findInvoice(entry.invId);
      if (inv) {
        const r = entry.row;
        if (!r) return;
        // восстанавливаем в исходную позицию
        const at = Math.max(0, Math.min(entry.rowIndex, inv.rows.length));
        inv.rows.splice(at, 0, r);
        renderInvoices(); touch();
        toast('Строка восстановлена');
      }
    } else if (entry.kind === 'invoice') {
      const inv = entry.invoice;
      if (inv && !findInvoice(inv.id)) {
        state.invoices.splice(entry.index, 0, inv);
        renderInvoices(); touch();
        toast('Счёт восстановлен');
      }
    }
  }
  function showUndoToast() {
    const el = $('#undo-toast');
    if (!el) return;
    el.hidden = false;
    el.textContent = 'Отменить последнее действие (Ctrl+Z)';
    clearTimeout(el._timer);
    el._timer = setTimeout(() => { el.hidden = true; }, 5000);
  }

  function touch() {
    if (generated) { stale = true; $('#stale').hidden = false; }
    $('#errors').hidden = true;
    updateLive();
    autosave();
  }

  /* ---------- Живой промежуточный итог (без полной валидации) ---------- */
  function updateLive() {
    const el = $('#sec-live');
    if (!el) return;
    let total = 0;
    let cnt = 0;
    for (const inv of state.invoices) {
      for (const r of inv.rows) {
        if (isBlankRow(r)) continue;
        cnt += 1;
        total += lineSumCents(toCents(parseNum(r.price)), parseNum(r.qty));
      }
    }
    if (!cnt) { el.hidden = true; return; }
    el.hidden = false;
    $('#live-count').textContent = String(cnt);
    $('#live-total').textContent = fmtCents(total);
    $('#live-vat').textContent = fmtCents(vatFromTotalCents(total, coreRules().vat));
    const R = coreRules();
    const base = total; // без учёта наценки — итоги по ценам счёта
    $('#live-note').textContent = 'Сумма по ценам счёта. Наценка и порог применяются при формировании КП.';
  }

  /* ---------- Форма ---------- */
  const SUP_FIELDS = ['name', 'inn', 'kpp', 'address', 'phone', 'bank', 'bik', 'ks', 'rs'];
  const SIGN_FIELDS = ['director', 'accountant', 'manager'];

  function syncFormFromState() {
    $('#number').value = state.number;
    $('#date').value = state.date;
    $('#buyer').value = state.buyer;
    $('#delivery-cost').value = state.delivery.cost;
    $('#delivery-where').value = state.delivery.where;
    $('#delivery-term').value = state.delivery.term;
    $$('input[name="delivery-included"]').forEach(r => { r.checked = r.value === state.delivery.included; });
    $('#payment-type').value = state.payment.type;
    $('#payment-percent').value = state.payment.percent;
    $('#payment-term').value = state.payment.term;
    $('#payment-rest').value = state.payment.rest;
    SUP_FIELDS.forEach(k => { $('#sup-' + k).value = state.supplier[k] || ''; });
    SIGN_FIELDS.forEach(k => { $('#sign-' + k).value = state.signers[k] || ''; });
    updateVisibility();
  }
  function updateVisibility() {
    const yes = state.delivery.included === 'yes';
    $('#f-delivery-cost').hidden = !yes;
    $('#f-delivery-where').hidden = !yes;
    const t = state.payment.type;
    $('#f-payment-percent').hidden = !(t === 'prepay' || t === 'partial');
    $('#f-payment-rest').hidden = t !== 'partial';
    $('#f-payment-term').hidden = !t;
  }
  function bindStatic() {
    $('#number').addEventListener('input', e => { state.number = e.target.value; touch(); });
    $('#date').addEventListener('input', e => { state.date = e.target.value; touch(); });
    $('#buyer').addEventListener('input', e => { state.buyer = e.target.value; touch(); });
    $('#delivery-included').addEventListener('change', e => {
      if (e.target.name !== 'delivery-included') return;
      state.delivery.included = e.target.value;
      updateVisibility(); touch();
    });
    $('#delivery-cost').addEventListener('input', e => { state.delivery.cost = e.target.value; touch(); });
    $('#delivery-where').addEventListener('input', e => { state.delivery.where = e.target.value; touch(); });
    $('#delivery-term').addEventListener('input', e => { state.delivery.term = e.target.value; touch(); });
    $('#payment-type').addEventListener('change', e => {
      state.payment.type = e.target.value;
      if (e.target.value === 'prepay' && !state.payment.percent.trim()) state.payment.percent = '100';
      if (e.target.value === 'partial' && !state.payment.percent.trim()) state.payment.percent = '50';
      if (e.target.value === 'postpay') state.payment.percent = '';
      $('#payment-percent').value = state.payment.percent;
      updateVisibility(); touch();
    });
    $('#payment-percent').addEventListener('input', e => { state.payment.percent = e.target.value; touch(); });
    $('#payment-term').addEventListener('input', e => { state.payment.term = e.target.value; touch(); });
    $('#payment-rest').addEventListener('input', e => { state.payment.rest = e.target.value; touch(); });
    SUP_FIELDS.forEach(k => $('#sup-' + k).addEventListener('input', e => { state.supplier[k] = e.target.value; touch(); }));
    SIGN_FIELDS.forEach(k => $('#sign-' + k).addEventListener('input', e => { state.signers[k] = e.target.value; touch(); }));
    $('#btn-reset-supplier').addEventListener('click', () => {
      state.supplier = Object.assign({}, DEFAULT_SUPPLIER);
      state.signers = Object.assign({}, DEFAULT_SIGNERS);
      syncFormFromState(); touch();
    });
  }

  /* ---------- Счета ---------- */
  function isBlankRow(r) { return U.isBlankRow ? U.isBlankRow(r) : !r.name.trim() && !r.qty.trim() && !r.unit.trim() && !r.price.trim(); }

  // Сложение одинаковых позиций внутри одного счёта: если по наименованию и цене
  // уже есть строка, к её количеству прибавляем новое (и сумму, если обе есть).
  function mergeRows(existing, incoming) {
    if (U.mergeRows) return U.mergeRows(existing, incoming);
    const rows = existing.slice();
    let merged = 0;
    for (const r of incoming) {
      const key = (r.name || '').trim().toLowerCase() + '|' + parseNum(r.price);
      const found = rows.find(x => (x.name || '').trim().toLowerCase() + '|' + parseNum(x.price) === key);
      if (found) {
        if (!found.priceKind && r.priceKind) found.priceKind = r.priceKind;
        found.qty = String(parseNum(found.qty) + parseNum(r.qty));
        if (found.sum !== '' && r.sum !== '') found.sum = String(parseNum(found.sum) + parseNum(r.sum));
        merged += 1;
      } else {
        rows.push(r);
      }
    }
    return { rows, merged };
  }

  function rowHtml(r, j) {
    // Категории — пользовательские данные (rules.categoryRules), не константы ядра.
    const cr = rules.categoryRules || [];
    const auto = detectCategory(r.name, cr);
    const catName = (r.category === '' || r.category == null) ? auto : r.category;
    const opts = ['<option value="">' + esc(catName ? 'Авто: ' + catName : 'Без категории') + '</option>']
      .concat(cr.map((c, k) =>
        '<option value="' + esc(c.category) + '"' + (String(r.category) === String(c.category) ? ' selected' : '') + '>' + esc(c.category) + '</option>')).join('');
    // ⚠ если из счёта есть сумма, а кол-во × цена не совпадает
    const q = parseNum(r.qty), p = parseNum(r.price), s = parseNum(r.sum);
    const sumBad = (r.sum != null && r.sum !== '' && Number.isFinite(q) && Number.isFinite(p) && Number.isFinite(s)
      && Math.abs(q * p - s) > 0.02);
    return '<tr data-row="' + r.id + '">' +
      '<td class="no">' + (j + 1) + '</td>' +
      '<td><input type="text" data-f="name" value="' + esc(r.name) + '" placeholder="Наименование"></td>' +
      '<td class="w-qty"><input type="text" inputmode="decimal" data-f="qty" value="' + esc(r.qty) + '" placeholder="1"></td>' +
      '<td class="w-unit"><input type="text" data-f="unit" value="' + esc(r.unit) + '" placeholder="шт."></td>' +
      '<td class="w-price"><input type="text" inputmode="decimal" data-f="price" value="' + esc(r.price) + '" placeholder="0,00">' +
        (sumBad ? ' <span class="tag-warn" title="Кол-во × цена не совпадает со суммой из счёта">⚠</span>' : '') + '</td>' +
      '<td class="w-cat"><select data-f="category">' + opts + '</select></td>' +
      '<td class="w-del"><button class="btn icon danger" type="button" data-act="row-del" title="Удалить строку">✕</button></td>' +
      '</tr>';
  }
  function invoiceHtml(inv, i) {
    return '<div class="invoice" data-inv="' + inv.id + '">' +
      '<div class="invoice-head">' +
        '<div class="field"><label>Счёт ' + (i + 1) + ' · поставщик</label>' +
          '<input type="text" list="supplier-list" data-f="supplier" value="' + esc(inv.supplier) + '" placeholder="по желанию"></div>' +
        '<div class="field markup-field"><label>Наценка: <span data-role="markup-val"></span></label>' +
          '<input type="range" min="0" max="100" step="0.5" data-f="markup" value="' + (Number.isFinite(parseNum(inv.markup)) && parseNum(inv.markup) >= 0 ? parseNum(inv.markup) : rules.markup) + '"></div>' +
        '<span class="badge" data-role="badge"></span>' +
        (i === 0
          ? '<label class="priority-mark" title="Отметить как поставщик приоритета (без наценки)"><input type="checkbox" data-act="inv-priority"' + (inv.priority ? ' checked' : '') + '> Приоритет</label>'
          : '') +
        '<button class="btn" type="button" data-act="inv-pdf" title="Загрузить PDF-счёт и разобрать позиции">Загрузить PDF</button>' +
        '<button class="btn" type="button" data-act="inv-excel" title="Загрузить позиции из файла .xlsx/.csv">Загрузить Excel</button>' +
        '<button class="btn danger" type="button" data-act="inv-del">Удалить счёт</button>' +
      '</div>' +
      '<div class="rows-wrap"><table class="rows"><thead><tr>' +
        '<th>№</th><th>Наименование</th><th>Кол-во</th><th>Ед.</th><th>Цена с НДС</th><th>Категория (для сортировки)</th><th></th>' +
      '</tr></thead><tbody>' + inv.rows.map(rowHtml).join('') + '</tbody></table></div>' +
      '<div class="invoice-foot"><button class="btn" type="button" data-act="row-add">+ Позиция</button>' +
        '<span data-role="meta"></span></div>' +
      '</div>';
  }
  function renderInvoices() {
    $('#invoices').innerHTML = state.invoices.map(invoiceHtml).join('') +
      '<button class="btn" type="button" data-act="inv-add">+ Добавить счёт</button>';
    state.invoices.forEach(inv => {
      const el = $('.invoice[data-inv="' + inv.id + '"]');
      if (el) updateInvoiceMeta(el, inv);
    });
    renderSupplierList();
    updateLive();
  }
  function updateInvoiceMeta(invEl, inv) {
    let n = 0, sum = 0;
    inv.rows.forEach(r => {
      if (isBlankRow(r)) return;
      n += 1;
      const p = parseNum(r.price), q = parseNum(r.qty);
      if (p >= 0 && q > 0) sum += lineSumCents(toCents(p), q);
    });
    const badge = $('[data-role="badge"]', invEl);
    const mpVal = $('[data-role="markup-val"]', invEl);
    if (mpVal) {
      const mp = parseNum(inv.markup);
      mpVal.textContent = (Number.isFinite(mp) && mp >= 0 ? rate(mp) : rate(rules.markup)) + '%';
    }
    if (!inv.supplier.trim()) { badge.className = 'badge'; badge.textContent = 'поставщик не указан'; }
    else if (isPriority(inv.supplier)) { badge.className = 'badge prio'; badge.textContent = 'Приоритет — без наценки'; }
    else {
      const mp = parseNum(inv.markup);
      const mpOk = Number.isFinite(mp) && mp >= 0;
      badge.className = 'badge markup';
      badge.textContent = 'наценка +' + (mpOk ? rate(mp) : rate(rules.markup)) + '%';
    }
    $('[data-role="meta"]', invEl).textContent = 'Позиций: ' + n + ' · Сумма по счёту: ' + fmtCents(sum) + ' ₽';
  }
  function findInvoice(id) { return state.invoices.find(x => x.id === id); }
  function focusField(invId, rowId, f) {
    const invEl = $('.invoice[data-inv="' + invId + '"]');
    if (!invEl) return;
    const rowEl = rowId ? $('.invoice[data-inv="' + invId + '"] [data-row="' + rowId + '"]') : invEl;
    const el = rowEl && $('[data-f="' + f + '"]', rowEl);
    if (el) { el.focus(); if (el.select) el.select(); }
  }
  function addRow(invId) {
    const inv = findInvoice(invId);
    if (!inv) return;
    // если последняя строка пустая — просто переводим на неё фокус
    const last = inv.rows[inv.rows.length - 1];
    if (last && isBlankRow(last)) { focusField(invId, last.id, 'name'); return; }
    const r = newRow();
    inv.rows.push(r);
    renderInvoices(); touch();
    focusField(invId, r.id, 'name');
  }
  function removeRow(invId, rowId) {
    const inv = findInvoice(invId);
    if (!inv) return;
    const idx = inv.rows.findIndex(r => r.id === rowId);
    const row = idx >= 0 ? inv.rows[idx] : null;
    inv.rows = inv.rows.filter(r => r.id !== rowId);
    if (!inv.rows.length) inv.rows.push(newRow());
    if (row) { pushUndo({ kind: 'row', invId, row, rowIndex: idx }); showUndoToast(); }
    renderInvoices(); touch();
  }
  function addInvoice() {
    const inv = newInvoice();
    state.invoices.push(inv);
    renderInvoices(); touch();
    focusField(inv.id, null, 'supplier');
  }
  function removeInvoice(invId) {
    const idx = state.invoices.findIndex(x => x.id === invId);
    const inv = idx >= 0 ? state.invoices[idx] : null;
    state.invoices = state.invoices.filter(x => x.id !== invId);
    if (!state.invoices.length) state.invoices.push(newInvoice());
    if (inv) { pushUndo({ kind: 'invoice', invId, invoice: inv, index: idx }); showUndoToast(); }
    renderInvoices(); touch();
  }
  function renderSupplierList() {
    const names = new Set(lsGet(LS.suppliers, []));
    names.add(DEFAULT_SUPPLIER.name);
    state.invoices.forEach(inv => { if (inv.supplier.trim()) names.add(inv.supplier.trim()); });
    $('#supplier-list').innerHTML = Array.from(names).map(n => '<option value="' + esc(n) + '"></option>').join('');
  }

  function onInvoicesInput(e) {
    const t = e.target, f = t.dataset.f;
    if (!f) return;
    const invEl = t.closest('[data-inv]');
    const inv = invEl && findInvoice(invEl.dataset.inv);
    if (!inv) return;
    if (f === 'supplier') {
      inv.supplier = t.value;
      updateInvoiceMeta(invEl, inv);
    } else if (f === 'markup') {
      const mp = parseNum(t.value);
      inv.markup = (Number.isFinite(mp) && mp >= 0 && mp <= 1000) ? String(mp) : '';
      updateInvoiceMeta(invEl, inv);
    } else {
      const rowEl = t.closest('[data-row]');
      const row = rowEl && inv.rows.find(r => r.id === rowEl.dataset.row);
      if (!row) return;
      row[f] = t.value;
      if (f === 'name' && row.category === '') {
        const opt = $('select[data-f="category"] option[value=""]', rowEl);
        if (opt) { const ac = detectCategory(row.name, rules.categoryRules || []); opt.textContent = ac ? 'Авто: ' + ac : 'Без категории'; }
      }
      updateInvoiceMeta(invEl, inv);
    }
    touch();
  }
  function onInvoicesClick(e) {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const act = btn.dataset.act;
    const invEl = btn.closest('[data-inv]');
    const inv = invEl && findInvoice(invEl.dataset.inv);
    if (act === 'inv-add') addInvoice();
    else if (act === 'inv-del' && inv) removeInvoice(inv.id);
    else if (act === 'inv-priority' && inv) {
      inv.priority = e.target.type === 'checkbox' ? e.target.checked : !inv.priority;
      if (inv.priority) inv.supplier = DEFAULT_SUPPLIER.name;
      else if (isPriority(inv.supplier)) inv.supplier = '';
      renderInvoices(); touch();
      const rows = inv.rows;
      if (rows.length) focusField(inv.id, rows[0].id, 'name');
    }
    else if (act === 'inv-excel' && inv) pickExcelFile(inv.id);
    else if (act === 'inv-pdf' && inv) openPdf(inv.id);
    else if (act === 'row-add' && inv) addRow(inv.id);
    else if (act === 'row-del' && inv) {
      const rowEl = btn.closest('[data-row]');
      if (rowEl) removeRow(inv.id, rowEl.dataset.row);
    }
  }
  function onInvoicesKeydown(e) {
    if (e.key === 'z' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); undoLast(); return; }
    if (e.key !== 'Enter') return;
    const t = e.target;
    if (!t.dataset || !t.dataset.f || t.tagName === 'SELECT') return;
    const invEl = t.closest('[data-inv]');
    if (!invEl) return;
    e.preventDefault();
    const inv = findInvoice(invEl.dataset.inv);
    if (!inv) return;
    const rowEl = t.closest('[data-row]');
    if (!rowEl) {                                   // Enter в поле поставщика — к первой позиции
      const first = $('[data-row] input[data-f="name"]', invEl);
      if (first) first.focus(); else addRow(inv.id);
      return;
    }
    const inputs = $$('input', rowEl);              // наименование, кол-во, ед., цена
    const i = inputs.indexOf(t);
    if (i >= 0 && i < inputs.length - 1) { inputs[i + 1].focus(); inputs[i + 1].select(); return; }
    const isLast = inv.rows.length && inv.rows[inv.rows.length - 1].id === rowEl.dataset.row;
    if (isLast) { addRow(inv.id); return; }         // Enter в цене последней строки — новая строка
    const next = rowEl.nextElementSibling;
    const el = next && $('input[data-f="name"]', next);
    if (el) el.focus();
  }
  function onInvoicesPaste(e) {
    const t = e.target;
    if (!t.dataset || t.dataset.f !== 'name') return;
    const text = (e.clipboardData || window.clipboardData).getData('text');
    if (!/[\n\t]/.test(text)) return;
    e.preventDefault();
    const parsed = parsePasted(text);
    if (!parsed.rows.length) { toast('Не удалось распознать строки'); return; }
    const invEl = t.closest('[data-inv]');
    const rowEl = t.closest('[data-row]');
    const inv = findInvoice(invEl.dataset.inv);
    const idx = inv.rows.findIndex(r => r.id === rowEl.dataset.row);
    const newRows = parsed.rows.map(r => Object.assign(newRow(), r));
    if (isBlankRow(inv.rows[idx])) inv.rows.splice(idx, 1, ...newRows);
    else inv.rows.splice(idx + 1, 0, ...newRows);
    renderInvoices(); touch();
    toast('Добавлено позиций: ' + parsed.rows.length + (parsed.skipped ? ', пропущено: ' + parsed.skipped : ''));
  }

  /* ---------- Разбор вставки из Excel ---------- */
  function parsePasted(text) {
    if (U.parsePasted) return U.parsePasted(text);
    const lines = String(text || '').replace(/\r\n?/g, '\n').split('\n').filter(l => l.trim() !== '');
    const split = line => {
      if (line.indexOf('\t') >= 0) return line.split('\t');
      if (line.indexOf(';') >= 0) return line.split(';');
      if (line.indexOf(',') >= 0) return line.split(',');
      if (line.indexOf('|') >= 0) return line.split('|');
      if (line.indexOf('.') >= 0 && /[.,]\s/.test(line)) return line.split(/\s[.,]\s/);
      return line.split(/\s{2,}|;/);
    };
    let table = lines.map(split);
    const out = [];
    let skipped = 0;
    if (!table.length) return { rows: out, skipped };

    // ищем строку-заголовок таблицы в любой позиции: сверху могут быть
    // реквизиты (банк, № счёта) — header узнаём по ключевым словам
    let headIdx = -1;
    for (let i = 0; i < table.length; i++) {
      const h = table[i].map(c => c.toLowerCase().trim());
      if (h.some(c => /наименован|товар|позици/.test(c)) &&
          (h.some(c => /кол-?во|количеств/.test(c)) || h.some(c => /цена|стоимост/.test(c)))) {
        headIdx = i;
        break;
      }
    }
    // ведущий столбец «№» в шапке — убираем его из всех строк
    if (headIdx >= 0 && table[headIdx].length >= 2 && /^(№|n|#)$/i.test(table[headIdx][0].trim())) {
      table = table.map(cols => cols.slice(1));
    }

    let head, hasHeader = false;
    let idx = { name: 0, qty: 1, unit: 2, price: 3 };
    if (headIdx >= 0) {
      head = table[headIdx].map(c => c.toLowerCase().trim());
      hasHeader = true;
      table = table.slice(headIdx + 1);
    } else {
      head = table[0].map(c => c.toLowerCase().trim());
      hasHeader = head.some(c => /наименован|товар|позици|кол-?во|количеств|цена|ед\.?\s*изм|единиц/.test(c));
    }
    if (hasHeader) {
      idx = { name: -1, qty: -1, unit: -1, price: -1 };
      head.forEach((c, i) => {
        if (idx.name < 0 && /наименован|товар|позици|описан/.test(c)) idx.name = i;
        else if (idx.qty < 0 && /кол-?во|количеств|^кол\.?$/.test(c)) idx.qty = i;
        else if (idx.unit < 0 && /ед\.?\s*изм|единиц|^ед\.?$/.test(c)) idx.unit = i;
        else if (idx.price < 0 && /цена|за\s*ед|стоимост/.test(c)) idx.price = i;
      });
      if (idx.name < 0) idx.name = 0;
      table = table.slice(0);
    }

    for (const cols of table) {
      let cells = cols.map(c => c.trim());
      // ведущий столбец «№» — пропускаем (только без заголовка:
      // при заголовке индексы уже учитывают все колонки)
      if (!hasHeader && cells.length >= 5 && /^\d{1,4}$/.test(cells[0])) cells = cells.slice(1);
      if (cells.length < 2) { skipped += 1; continue; }
      // строки «ИТОГ/Всего/итоговая сумма» — не позиции
      if (/^(итог|всего|итоговая|итоговая сумма|в сумме|суммарно|общая|подпись)/i.test(cells.join(' '))) { skipped += 1; continue; }
      let name = cells[idx.name] || '';
      let qty = '', unit = '', price = '';
      if (hasHeader && idx.qty >= 0 && idx.price >= 0) {
        qty = cells[idx.qty] || '';
        unit = idx.unit >= 0 ? (cells[idx.unit] || '') : '';
        price = cells[idx.price] || '';
      } else {
        const rest = cells.slice(1);
        const numIdx = [];
        rest.forEach((c, i) => { if (isNumLike(c)) numIdx.push(i); });
        if (!numIdx.length) { skipped += 1; continue; }
        qty = rest[numIdx[0]];
        price = rest[numIdx[numIdx.length - 1]];
        const unitCand = rest.slice(numIdx[0] + 1, numIdx[numIdx.length - 1]).find(c => c && !isNumLike(c));
        if (unitCand) unit = unitCand;
      }
      if (!name || !isNumLike(price)) { skipped += 1; continue; }
      if (!isNumLike(qty)) qty = '1';
      out.push({ name, qty: String(parseNum(qty)), unit, price: String(parseNum(price)), category: '' });
    }
    return { rows: out, skipped };
  }

  /* ---------- Проверка заполнения ---------- */
  function validate() {
    const errs = [];
    if (!/^\d+$/.test(state.number.trim())) errs.push({ id: 'number', msg: 'Номер КП' });
    if (!state.date) errs.push({ id: 'date', msg: 'Дата КП' });
    // Покупатель, условия поставки/оплаты/доставки и название поставщика — опциональны.

    const d = state.delivery;
    if (d.included === 'yes' && d.asLine && !(parseNum(d.cost) > 0)) {
      errs.push({ id: 'delivery-cost', msg: 'Для отдельной строки доставки укажите стоимость числом' });
    }

    let filled = 0;
    state.invoices.forEach((inv, i) => {
      const rows = inv.rows.filter(r => !isBlankRow(r));
      if (!rows.length) return;                       // пустой счёт-заготовка не считается
      filled += rows.length;
      const n = 'Счёт ' + (i + 1);
      rows.forEach(r => {
        const m = n + ', строка ' + (inv.rows.indexOf(r) + 1);
        if (!r.name.trim()) errs.push({ inv: inv.id, row: r.id, f: 'name', msg: m + ': наименование' });
        if (!(parseNum(r.qty) > 0)) errs.push({ inv: inv.id, row: r.id, f: 'qty', msg: m + ': количество' });
        const pr = parseNum(r.price);
        if (!(pr >= 0)) errs.push({ inv: inv.id, row: r.id, f: 'price', msg: m + ': цена' });
      });
    });
    if (!filled) errs.push({ id: 'sec-invoices', msg: 'Добавьте хотя бы одну позицию из счёта' });
    return errs;
  }
  function clearInvalid() {
    $$('.invalid').forEach(el => el.classList.remove('invalid'));
    $$('.section-invalid').forEach(el => el.classList.remove('section-invalid'));
  }
  function showErrors(errs) {
    const box = $('#errors');
    box.innerHTML = '<b>Без этих данных КП не формируется:</b><ul>' + errs.map(e => '<li>' + esc(e.msg) + '</li>').join('') + '</ul>';
    box.hidden = false;
    let first = null;
    errs.forEach(e => {
      let el = null;
      if (e.inv) {
        const rowSel = e.row ? ' [data-row="' + e.row + '"]' : '';
        el = $('.invoice[data-inv="' + e.inv + '"]' + rowSel + ' [data-f="' + e.f + '"]');
      } else {
        el = document.getElementById(e.id);
      }
      if (!el) return;
      if (el.tagName === 'SECTION') el.classList.add('section-invalid');
      else el.classList.add('invalid');
      if (!first) first = el;
    });
    if (first) {
      if (first.closest && first.closest('details')) first.closest('details').open = true;
      first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    toast('Заполните обязательные поля');
  }

  /* ---------- Тексты условий ---------- */
  function deliveryText(d) {
    if (d.included === 'yes') {
      const num = parseNum(d.cost);
      let s = 'включена';
      if (d.cost.trim()) s += ', стоимость — ' + (Number.isFinite(num) ? fmtCents(toCents(num)) + ' руб.' : d.cost.trim());
      if (d.asLine) s += ' (указана в таблице)';
      if (d.where.trim()) s += ', до объекта: ' + d.where.trim();
      return s;
    }
    if (d.included === 'no') return 'не включена';
    return '';
  }
  function paymentText(p) {
    const term = p.term.trim();
    const pc = p.percent.trim();
    if (p.type === 'prepay') return 'Предоплата ' + pc + '% ' + term + '.';
    if (p.type === 'postpay') return 'Оплата по факту поставки ' + term + '.';
    if (p.type === 'partial') return 'Частичная оплата: предоплата ' + pc + '% ' + term + '; остаток ' + p.rest.trim() + '.';
    return '';
  }

  /* ---------- Документ ---------- */
  function buildModel() {
    const d = state.delivery;
    return {
      invoices: state.invoices.map(inv => ({
        supplier: inv.supplier,
        rows: inv.rows.filter(r => !isBlankRow(r)).map(r => ({
          name: r.name, qty: parseNum(r.qty), unit: r.unit, price: parseNum(r.price), priceKind: r.priceKind, category: r.category,
        })),
      })),
      deliveryLine: (d.included === 'yes' && d.asLine && parseNum(d.cost) > 0) ? { cost: parseNum(d.cost) } : null,
    };
  }
  function renderDoc(res) {
    const s = state.supplier;
    const dateRu = isoToRu(state.date);
    const supParts = [s.name, s.inn ? 'ИНН ' + s.inn : '', s.kpp ? 'КПП ' + s.kpp : '', s.address, s.phone ? 'тел.: ' + s.phone : '']
      .map(x => (x || '').trim()).filter(Boolean);
    const buyer = state.buyer.trim();

    // строки таблицы позиций
    const rows = res.items.map(it =>
      '<tr>' +
        '<td class="c">' + it.no + '</td>' +
        '<td>' + esc(it.name) + '</td>' +
        '<td class="c">' + esc(fmtQty(it.qty)) + '</td>' +
        '<td class="c">' + esc(it.unit) + '</td>' +
        '<td class="money">' + fmtCents(it.priceCents) + '</td>' +
        '<td class="money">' + fmtCents(it.sumCents) + '</td>' +
      '</tr>').join('');

    // блок банковских реквизитов — только если что-то заполнено
    const bankBlock = (s.bank || s.bik || s.ks || s.rs) ? (
      '<table class="bank">' +
        '<tr><td class="b-name" rowspan="2">Банк получателя<br><b>' + esc(s.bank) + '</b></td>' +
            '<td class="b-lbl">БИК</td><td class="b-val">' + esc(s.bik) + '</td></tr>' +
        '<tr><td class="b-lbl">Сч. №</td><td class="b-val">' + esc(s.ks) + '</td></tr>' +
        '<tr><td class="b-name">Получатель<br><b>' + esc(s.name) + '</b><br>' +
              esc([s.inn ? 'ИНН ' + s.inn : '', s.kpp ? 'КПП ' + s.kpp : ''].filter(Boolean).join('&nbsp;&nbsp;&nbsp;')) + '</td>' +
            '<td class="b-lbl">р/с</td><td class="b-val">' + esc(s.rs) + '</td></tr>' +
      '</table>') : '';

    // блок сторон — только если есть хотя бы что-то
    const parties = (supParts.length || buyer)
      ? '<div class="parties">' +
        (supParts.length ? '<p><b>Поставщик:</b> ' + esc(supParts.join(', ')) + '</p>' : '') +
        (buyer ? '<p><b>Покупатель:</b> ' + esc(buyer).replace(/\n/g, '<br>') + '</p>' : '') +
        '</div>'
      : '';

    // условия — только заполненные пункты
    const condParts = [];
    const delText = deliveryText(state.delivery);
    if (delText) condParts.push('<p><b>Доставка:</b> ' + esc(delText) + '</p>');
    if (state.delivery.term.trim()) condParts.push('<p><b>Срок поставки:</b> ' + esc(state.delivery.term.trim()) + '</p>');
    const payText = paymentText(state.payment);
    if (payText) condParts.push('<p><b>Оплата:</b> ' + esc(payText) + '</p>');
    const condBlock = condParts.length
      ? '<div class="cond"><h2>Условия поставки и оплаты</h2>' + condParts.join('') + '</div>'
      : '';

    const sign = (role, name) => '<td><div class="sign"><span>' + role + '</span> <span class="line"></span> <span>' + esc(name) + '</span></div></td>';

    return '<h1 class="doc-title">Коммерческое предложение № ' + esc(state.number.trim()) + ' от ' + esc(dateRu) + '</h1>' +
      bankBlock +
      parties +
      '<table class="items">' +
        '<colgroup><col style="width:6%"><col style="width:42%"><col style="width:9%"><col style="width:8%"><col style="width:17.5%"><col style="width:17.5%"></colgroup>' +
        '<thead><tr><th>№</th><th>Наименование</th><th>Кол-во</th><th>Ед.</th><th>Цена с НДС</th><th>Сумма с НДС</th></tr></thead>' +
        '<tbody>' + rows + '</tbody>' +
      '</table>' +
      condBlock +
      '<div class="totals">' +
        '<div class="t-row grand"><span>Итого с НДС:</span><span data-total>' + fmtCents(res.totalCents) + '</span></div>' +
        '<div class="t-row"><span>В том числе НДС (' + rate(res.rules.vat) + '%):</span><span data-vat>' + fmtCents(res.vatCents) + '</span></div>' +
      '</div>' +
      '<p class="words">Сумма прописью: <b data-words>' + esc(res.words.text) + '</b></p>' +
      '<p class="count">Всего наименований ' + res.count + ', на сумму ' + fmtCents(res.totalCents) + ' руб.</p>' +
      '<table class="signs"><tr>' +
        sign('Руководитель', state.signers.director) +
        sign('Бухгалтер', state.signers.accountant) +
        sign('Менеджер', state.signers.manager) +
      '</tr></table>';
  }

  /* ---------- Самопроверка по готовому документу ---------- */
  function verifyDoc(docEl, res) {
    const lines = [];
    const trs = $$('.items tbody tr', docEl);   // только строки таблицы позиций
    const totalCents = parseDisplayed($('[data-total]', docEl).textContent);
    const vatCents = parseDisplayed($('[data-vat]', docEl).textContent);
    const wordsTxt = $('[data-words]', docEl).textContent;
    let sum = 0;
    trs.forEach(tr => { sum += parseDisplayed(tr.lastElementChild.textContent); });

    lines.push({ ok: trs.length === res.count && res.count === res.expectedCount,
      text: 'Позиции: ' + trs.length + ' из ' + res.expectedCount + ' — все на месте (счетов: ' + res.invoiceCount + ')' });
    lines.push({ ok: sum === totalCents && totalCents === res.totalCents,
      text: 'Сумма строк ' + fmtCents(sum) + ' = «Итого с НДС» ' + fmtCents(totalCents) });

    const vatExp = vatFromTotalCents(totalCents, res.rules.vat);
    lines.push({ ok: vatCents === vatExp && vatCents === res.vatCents,
      text: 'НДС ' + rate(res.rules.vat) + '%: ' + fmtCents(totalCents) + ' × ' + rate(res.rules.vat) + ' / ' + (100 + res.rules.vat) + ' = ' + fmtCents(vatExp) });

    const tokens = wordsTxt.trim().split(/\s+/);
    const ri = tokens.findIndex(w => /^рубл/.test(w));
    let wordsOk = false;
    if (ri > 0) {
      const rub = wordsToInt(tokens.slice(0, ri).join(' '));
      const kop = parseInt(tokens[ri + 1], 10);
      wordsOk = rub === Math.floor(totalCents / 100) && kop === totalCents % 100 &&
        tokens[ri] === plural(rub, 'рубль', 'рубля', 'рублей');
    }
    lines.push({ ok: wordsOk, text: 'Прописью: «' + wordsTxt + '» — ' + (wordsOk ? 'совпадает' : 'НЕ совпадает') });

    const R = res.rules;
    const thr = fmtCents(R.thresholdCents).replace(/,00$/, '') + ' ₽';   // 150 000 ₽ без копеек
    const cmp = res.total15Cents < R.thresholdCents ? '<' : '≥';
    const t15 = fmtCents(res.total15Cents);
    let mark;
    if (!res.hasMarkupItems) {
      mark = 'Наценка не применяется: все позиции от «Компании Приоритет». Итог: ' + t15 + ' ₽ ' + cmp + ' ' + thr + '.';
    } else {
      const marks = res.bySupplier.filter(g => !g.priority).map(g => g.supplier + ' +' + rate(g.markup) + '%');
      const marksTxt = marks.length ? marks.join('; ') : '';
      if (res.useAlt) {
        mark = 'Наценка по счёту (Приоритет — без изменений): ' + marksTxt + '. Промежуточный итог: ' + t15 + ' ₽ ' + cmp + ' ' + thr + ' → пересчитали по порогу с ' + rate(R.markupAlt) + '%.';
      } else {
        mark = 'Наценка по счёту (Приоритет — без изменений): ' + marksTxt + '. Промежуточный итог: ' + t15 + ' ₽ ' + cmp + ' ' + thr + ' → оставили без пересчёта.';
      }
    }
    lines.push({ ok: true, text: mark });

    // Повторы одной позиции в разных счетах — предупреждение (берём из одного)
    if (res.warnings && res.warnings.length) {
      const w = res.warnings.map(x => '«' + x.name + '» × ' + fmtQty(x.qty) + ' по цене ' + fmtCents(x.priceCents) + ' ₽ — есть в «' + x.invA + '» и «' + x.invB + '»').join('; ');
      lines.push({ ok: true, warn: true, text: 'Повторы позиций в разных счетах (' + res.warnings.length + '): ' + w + ' — в КП позицию взяли из одного счёта.' });
    }

    const sup = res.bySupplier.map(g =>
      '<div>' + esc(g.supplier) + ' — ' + g.count + ' поз., ' + (g.priority ? 'без наценки' : '+' + rate(g.effMarkup) + '%') +
      ', ' + fmtCents(g.finalCents) + ' ₽</div>').join('');
    const dl = res.items.find(it => it.origin === 'delivery');
    return { lines, sup: sup + (dl ? '<div>Доставка — ' + fmtCents(dl.sumCents) + ' ₽</div>' : '') };
  }
  function renderChecks(v) {
    return '<h3>Проверка</h3>' +
      v.lines.map(l => '<div class="check-line' + (l.ok ? '' : ' bad') + (l.warn ? ' warn' : '') + '"><span class="ico">' + (l.ok ? (l.warn ? '⚠' : '✓') : '✗') + '</span><span>' + esc(l.text) + '</span></div>').join('') +
      '<div class="check-sup">' + v.sup + '</div>';
  }
  function checksAsText() {
    const v = generated && generated.verify;
    if (!v) return '';
    return 'ПРОВЕРКА\n' + v.lines.map(l => (l.ok ? (l.warn ? '⚠ ' : '✓ ') : '✗ ') + l.text).join('\n');
  }

  /* ---------- Формирование ---------- */
  function generate(silent) {
    clearInvalid();
    const errs = validate();
    if (errs.length) {
      if (generated) { stale = true; $('#stale').hidden = false; }
      showErrors(errs);
      return false;
    }
    state.number = state.number.trim();
    const res = calculate(buildModel(), coreRules());
    const docEl = $('#doc');
    docEl.innerHTML = renderDoc(res);
    const verify = verifyDoc(docEl, res);
    $('#checks').innerHTML = renderChecks(verify);
    generated = { res, verify };
    stale = false;
    $('#stale').hidden = true;
    $('#preview').hidden = false;
    $('#doc-wrap').hidden = false;
    $('#errors').hidden = true;

    const n = parseInt(state.number, 10);
    if (n > lastNumber()) lsSet(LS.last, n);
    const known = new Set(lsGet(LS.suppliers, []));
    state.invoices.forEach(i => { if (i.supplier.trim()) known.add(i.supplier.trim()); });
    lsSet(LS.suppliers, Array.from(known).slice(-200));
    upsertRegistry(res);
    exportKpToDesktop();   // выгружаем документ в папку «Реестр КП» на рабочем столе
    document.title = 'КП № ' + state.number + ' от ' + isoToRu(state.date);
    $('#btn-next').textContent = 'Новое КП № ' + (n + 1) + ' →';
    autosave();
    if (!silent) {
      $('#preview').scrollIntoView({ behavior: 'smooth', block: 'start' });
      toast('КП № ' + state.number + ' сформировано');
    }
    return true;
  }

  /* ---------- Файлы ---------- */
  function download(filename, content, mime) {
    if (window.kp && window.kp.saveFile) { window.kp.saveFile(filename, content); return; }
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function docFileName(ext) {
    return 'КП-' + state.number + '_' + isoToRu(state.date).replace(/\./g, '-') + '.' + ext;
  }
  function buildDocHtml() {
    if (!generated) return '';
    const css = (typeof window.__DOC_CSS === 'string' && window.__DOC_CSS) || ($('#doc-css') ? $('#doc-css').textContent : '');
    const title = 'КП № ' + state.number + ' от ' + isoToRu(state.date);
    return '<!DOCTYPE html>\n<html lang="ru">\n<head>\n<meta charset="utf-8">\n<title>' + esc(title) + '</title>\n<style>\n' +
      css + '\nbody { margin: 0; background: #eaeff7; font-family: Arial, Helvetica, sans-serif; }\n' +
      '.toolbar { max-width: 210mm; margin: 0 auto; padding: 12px 0; }\n' +
      '.toolbar button { font: bold 14px Arial, sans-serif; padding: 9px 18px; border: 0; border-radius: 8px; background: #2257d4; color: #fff; cursor: pointer; }\n' +
      '@media print { .toolbar { display: none !important; } body { background: #fff; } }\n' +
      '</style>\n</head>\n<body>\n<div class="toolbar"><button onclick="window.print()">Печать / Сохранить в PDF</button></div>\n' +
      $('#doc').innerHTML + '\n</body>\n</html>';
  }
  /* Сохранение КП в PDF без диалога печати: документ печатается в основной
     процесс и сохраняется в файл (имя предлагается, можно поменять). */
  function saveDocPdf() {
    const html = buildDocHtml();
    if (!html) return;
    if (window.kp && window.kp.printToPdf) window.kp.printToPdf(html, docFileName('pdf'));
    else { toast('PDF-сохранение доступно только в приложении'); }
  }

  /* ---------- Новое КП ---------- */
  function resetView() {
    generated = null; stale = false;
    $('#preview').hidden = true;
    $('#doc-wrap').hidden = true;
    $('#doc').innerHTML = '';
    $('#errors').hidden = true;
    document.title = 'Помощник по КП';
    clearInvalid();
    syncFormFromState();
    renderInvoices();
    autosave();
  }
  function newKp() {
    const keep = { supplier: state.supplier, signers: state.signers };
    state = defaultState();
    state.supplier = keep.supplier;
    state.signers = keep.signers;
    resetView();
    $('#number').focus();
    toast('Новое КП № ' + state.number);
  }
  function clearInvoices() {
    state.invoices = [newInvoice()];
    renderInvoices(); touch();
    focusField(state.invoices[0].id, null, 'supplier');
  }
  function fillExample() {
    const row = (name, qty, unit, price) => ({ id: uid(), name, qty, unit, price, category: '' });
    state = defaultState();
    state.buyer = 'ООО «Ромашка», ИНН 7700000000, КПП 770001001, г. Москва, ул. Ленина, д. 1';
    state.delivery = { included: 'yes', cost: '5 000,00', where: 'г. Москва, ул. Ленина, д. 1', term: '10 рабочих дней с момента оплаты', asLine: false };
    state.payment = { type: 'partial', percent: '50', term: 'в течение 3 рабочих дней с даты выставления счёта', rest: 'по факту поставки в течение 5 рабочих дней' };
    state.invoices = [
      { id: uid(), supplier: DEFAULT_SUPPLIER.name, rows: [
        row('Воздуховод прямоугольный 500x300', '10', 'м²', '1 450,00'),
        row('Клапан обратный КО 500x300', '2', 'шт.', '3 200,00'),
        row('Решётка вентиляционная 300x150', '8', 'шт.', '450,00'),
      ] },
      { id: uid(), supplier: 'ООО «ВентКомплект»', rows: [
        row('Воздуховод круглый Ø315 L=1000', '12', 'шт.', '980,00'),
        row('Отвод круглый Ø315 90°', '6', 'шт.', '620,00'),
        row('Переход круглый Ø315/Ø250', '4', 'шт.', '540,00'),
        row('Тройник круглый Ø315', '2', 'шт.', '890,00'),
      ] },
      { id: uid(), supplier: 'ООО «ТеплоИзол»', rows: [
        row('Изоляция трубная K-FLEX ST 28x13', '20', 'м', '85,00'),
        row('Изоляция рулонная K-FLEX AIR 10 мм', '15', 'м²', '640,00'),
        row('Шумоглушитель ГТК 315', '1', 'шт.', '7 800,00'),
        row('Дроссель-клапан Ø315', '3', 'шт.', '1 150,00'),
        row('Диффузор круглый Ø200', '6', 'шт.', '780,00'),
      ] },
    ];
    resetView();
    renderInvoices();
    updateLive();
    toast('Пример заполнен — нажмите «Сформировать КП»');
  }

  /* ---------- Ответственный (фамилия при запуске) ---------- */
  function getResponsible() { return String(lsGet(LS.responsible, '') || '').trim(); }
  function applyResponsible(surname) {
    const v = (surname || '').trim();
    if (v) state.signers.manager = v;   // заменяем «Пономарёв А. А.» на указанную фамилию
    syncFormFromState();
  }
  function openResponsibleModal() {
    $('#resp-input').value = getResponsible();
    $('#resp-overlay').hidden = false;
    setTimeout(() => $('#resp-input').focus(), 30);
  }
  function closeResponsibleModal() { $('#resp-overlay').hidden = true; }

  /* ---------- Запуск ---------- */
  // подставляем сохранённую фамилию ответственного вместо дефолтного менеджера
  applyResponsible(getResponsible());
  bindStatic();
  syncFormFromState();
  renderInvoices();
  updateRegistryButton();
  // при запуске предлагаем вписать фамилию ответственного (если ещё не указана)
  if (!getResponsible()) openResponsibleModal();

  $('#invoices').addEventListener('input', onInvoicesInput);
  $('#invoices').addEventListener('change', onInvoicesInput);
  $('#invoices').addEventListener('click', onInvoicesClick);
  $('#invoices').addEventListener('keydown', onInvoicesKeydown);
  $('#invoices').addEventListener('paste', onInvoicesPaste);

  $('#btn-generate').addEventListener('click', () => generate(false));
  const undoEl = $('#undo-toast');
  if (undoEl) undoEl.addEventListener('click', () => undoLast());
  // 3.13: уведомление о доступной новейшей версии
  if (window.kp && typeof window.kp.onUpdateAvailable === 'function') {
    window.kp.onUpdateAvailable((info) => {
      toast('Доступна новая версия v' + (info && info.version ? info.version : '') + ' — обновите приложение');
    });
  }
  $('#btn-clear').addEventListener('click', clearInvoices);
  $('#btn-example').addEventListener('click', fillExample);
  $('#btn-new').addEventListener('click', newKp);
  $('#btn-next').addEventListener('click', newKp);
  $('#btn-print').addEventListener('click', () => {
    if (stale && !generate(true)) return;   // не печатаем устаревший документ
    window.print();
  });
  $('#btn-pdf').addEventListener('click', () => {
    if (stale && !generate(true)) return;
    saveDocPdf();
  });
  $('#btn-excel').addEventListener('click', () => {
    exportExcel();
  });

  /* Настройки расчёта */
  $('#btn-settings').addEventListener('click', openSettings);
  $('#settings-cancel').addEventListener('click', closeSettings);
  $('#settings-reset').addEventListener('click', resetSettings);
  $('#settings-ok').addEventListener('click', saveSettings);
  $('#settings-overlay').addEventListener('click', e => { if (e.target === $('#settings-overlay')) closeSettings(); });

  /* Запрос фамилии ответственного при запуске */
  $('#resp-ok').addEventListener('click', () => {
    const v = $('#resp-input').value.trim();
    if (v) lsSet(LS.responsible, v);
    applyResponsible(v);
    closeResponsibleModal();
    toast(v ? 'Фамилия ответственного: ' + v : 'Фамилия не указана');
  });
  $('#resp-skip').addEventListener('click', () => { closeResponsibleModal(); });
  $('#resp-overlay').addEventListener('click', e => { if (e.target === $('#resp-overlay')) closeResponsibleModal(); });

  /* Реестр */
  $('#btn-registry').addEventListener('click', openRegistry);
  $('#registry-close').addEventListener('click', closeRegistry);
  $('#registry-search').addEventListener('input', renderRegistry);
  $('#registry-csv').addEventListener('click', exportRegistryCsv);
  $('#registry-body').addEventListener('click', onRegistryClick);
  $('#sheet-url').addEventListener('change', () => {
    const url = $('#sheet-url').value.trim();
    lsSet(LS.sheetUrl, url || DEFAULT_SHEET_URL);
    if (!url) $('#sheet-url').value = DEFAULT_SHEET_URL;
  });
  $('#registry-sheet').addEventListener('click', () => {
    const url = $('#sheet-url').value.trim() || DEFAULT_SHEET_URL;
    lsSet(LS.sheetUrl, url);
    if (window.kp && window.kp.openExternal) window.kp.openExternal(url);
    else window.open(url, '_blank', 'noopener');
  });
  $('#registry-overlay').addEventListener('click', e => { if (e.target === $('#registry-overlay')) closeRegistry(); });

  /* Открыть папку реестра КП на рабочем столе */
  $('#registry-open-folder').addEventListener('click', async () => {
    if (!window.kp || !window.kp.openFolder) return;
    const folder = await registryFolder();
    if (!folder) { toast('Не удалось определить папку реестра'); return; }
    const res = await window.kp.openFolder(folder);
    if (!res || !res.ok) toast('Не удалось открыть папку: ' + ((res && res.error) || ''));
  });

  /* Разбор PDF-счёта */
  $('#pdf-cancel').addEventListener('click', closePdf);
  bindPdfMarkup();
  $('#pdf-pick').addEventListener('click', pickPdfFile);
  $('#pdf-ocr').addEventListener('click', pickImageForOcr);
  $('#pdf-parse').addEventListener('click', runPdfParse);
  $('#pdf-ai').addEventListener('click', aiParsePdfText);
  $('#pdf-add').addEventListener('click', addPdfRows);

  $('#ai-categorize').addEventListener('click', aiCategorize);
  $('#ai-check').addEventListener('click', aiCheck);
  $('#ai-login').addEventListener('click', aiLogin);
  $('#pdf-overlay').addEventListener('click', e => { if (e.target === $('#pdf-overlay')) closePdf(); });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!$('#settings-overlay').hidden) closeSettings();
    else if (!$('#registry-overlay').hidden) closeRegistry();
    else if (!$('#pdf-overlay').hidden) closePdf();
  });
})();
````

## File: package.json
````json
{
  "name": "kpflw",
  "productName": "Помощник по КП",
  "version": "1.8.0",
  "description": "Помощник по коммерческим предложениям: расчёт, шаблоны условий, реестр, разбор счётов — портативное приложение",
  "main": "src/main.js",
  "private": true,
  "license": "MIT",
  "scripts": {
    "start": "electron .",
    "dev": "KP_DEV=1 electron .",
    "portable": "electron-builder --win portable",
    "test": "node tests/run.js"
  },
  "devDependencies": {
    "electron": "45.6.0",
    "electron-builder": "26.18.0",
    "jsdom": "24.1.3"
  },
  "build": {
    "appId": "com.kpflw.assistant",
    "productName": "Помощник по КП",
    "copyright": "Copyright © 2026",
    "directories": {
      "output": "dist",
      "buildResources": "build"
    },
    "files": [
      "assets/**/*",
      "src/main.js",
      "src/preload.js",
      "src/login-preload.js",
      "src/deepseek.js",
      "src/ocr.js",
      "src/renderer/index.html",
      "src/renderer/core.js",
      "src/renderer/doc-css.js",
      "src/renderer/app.js",
      "src/renderer/styles.css",
      "src/renderer/doc.css",
      "package.json",
      "!**/tesseract.js-core/tesseract-core-lstm*",
      "!**/tesseract.js-core/tesseract-core-simd.wasm*",
      "!**/tesseract.js-core/tesseract-core.wasm*",
      "!**/tesseract.js-core/tesseract-core-simd.js",
      "!**/tesseract.js-core/tesseract-core.js",
      "!**/tesseract.js-core/tesseract-core-simd-lstm.wasm.js"
    ],
    "win": {
      "icon": "build/icon.png",
      "target": [
        {
          "target": "portable",
          "arch": [
            "x64"
          ]
        }
      ]
    },
    "portable": {
      "artifactName": "КП-Помощник-${version}-portable.exe"
    }
  },
  "dependencies": {
    "tesseract.js": "^5.1.1"
  }
}
````
