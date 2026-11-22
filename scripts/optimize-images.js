import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
const root='public/assets/images', output='public/assets/responsive';
const dimensions={}; let generated=0;
async function walk(dir){
  for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
    const input=path.join(dir,entry.name);
    if(entry.isDirectory()){await walk(input);continue;}
    if(!entry.name.endsWith('.webp'))continue;
    const relative=path.relative(root,input).replaceAll('\\','/');
    const meta=await sharp(input).metadata();
    const widths=[480,960,1440].filter(w=>w<meta.width);
    dimensions['/assets/images/'+relative]={width:meta.width,height:meta.height,widths};
    for(const width of widths){
      const target=path.join(output,relative.replace(/\.webp$/,`-${width}.webp`));
      if(fs.existsSync(target)&&fs.statSync(target).mtimeMs>=fs.statSync(input).mtimeMs)continue;
      fs.mkdirSync(path.dirname(target),{recursive:true});
      await sharp(input).resize({width}).webp({quality:82,effort:4}).toFile(target);generated++;
    }
  }
}
await walk(root);
fs.writeFileSync('src/data/imageDimensions.json',JSON.stringify(dimensions,null,2)+'\n');
console.log(`Responsive images: ${generated} variants generated, ${Object.keys(dimensions).length} source dimensions recorded.`);
