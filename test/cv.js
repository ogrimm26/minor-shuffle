// a canvas-backed document for the drawing code
const C=require('@napi-rs/canvas'),fs=require('fs');C.GlobalFonts.registerFromPath((process.env.FONTS||'test/fonts')+'/abril.ttf','Abril Fatface');C.GlobalFonts.registerFromPath((process.env.FONTS||'test/fonts')+'/figtree.ttf','Figtree');global.Path2D=C.Path2D;global.document={createElement:()=>C.createCanvas(10,10)};
exports.C=C;exports.load=(names,ret)=>(0,eval)('(()=>{'+names.map(n=>fs.readFileSync('src/'+n+'.js','utf8').replace('"use strict";','').replace(/if \(typeof module[^\n]*/,'')).join('\n;')+'\n;return '+ret+'})()');
