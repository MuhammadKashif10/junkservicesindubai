const sharp=require('sharp');const files=process.argv.slice(3);const out=process.argv[2];
(async()=>{const W=480,H=300;const comps=[];for(let i=0;i<files.length;i++){const b=await sharp('public/blog/'+files[i]).resize(W,H,{fit:'contain',background:'#000'}).toBuffer();comps.push({input:b,left:(i%3)*W,top:Math.floor(i/3)*H});}
await sharp({create:{width:W*3,height:H*Math.ceil(files.length/3),channels:3,background:'#333'}}).composite(comps).jpeg({quality:80}).toFile(out);
for(const f of files){const m=await sharp('public/blog/'+f).metadata();console.log(f,m.width+'x'+m.height);}})();
