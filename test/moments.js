// node test/moments.js name out.png : short film strips of the page. ribbon | stop | live (a deal while it plays) | coda | dim | six
const {boot}=require('./page.js'),C=require('@napi-rs/canvas'),fs=require('fs');const [,,k,out]=process.argv;(async()=>{const strip=async(a,ts,dt=16)=>{const S=[];for(const t of ts){await a.run(t,null,dt);S.push(await C.loadImage(a.W.__png()))}const c=C.createCanvas(ts.length*300,568),g=c.getContext('2d');S.forEach((s,i)=>g.drawImage(s,i*300,0,298,565));fs.writeFileSync(out,c.toBuffer('image/png'));console.log(a.errors)};
const a=await boot({dpr:1,ls:{dance:'polka',hand:[0,1,2,3,1,0,3,2],tapped:true}});await a.run(300,null,40);
if(k==='ribbon'){a.d.querySelector('[data-s="1"]').click();await strip(a,[1300,150,120,160,200,500])}
if(k==='stop'){a.$('play').click();await a.run(3000,null,40);a.$('play').click();await strip(a,[60,120,150,200,300,900])}
if(k==='live'){a.$('play').click();await a.run(3000,null,40);a.$('deal').click();await strip(a,[150,250,200,250,300,600])}
if(k==='coda'){a.$('play').click();let hit=0;while(!a.show.blaze||a.show.blaze<.5)await a.run(32,null,32);await strip(a,[60,200,350,500,1000,2600])}
if(k==='dim'){a.$('play').click();while(a.show.act!==5)await a.run(64,null,64);await strip(a,[500,1400,400,150,100,300],32)}
})()
