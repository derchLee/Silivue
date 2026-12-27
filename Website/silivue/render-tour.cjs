// Run with Node, sharp and ffmpeg (libx264). Originals are never modified.
const sharp = require('sharp');
const {spawn} = require('node:child_process');
const {once} = require('node:events');
const fs = require('node:fs');
process.chdir(__dirname);
const assets = 'dist/assets/';
const width=1600, height=900, fps=24, seconds=5;
const scenes = [
  // Screen, accent, headline, chapter label, focused area in source pixels.
  ['overview','#4be7ec',['Your system,','at a glance.'],'Menu bar',[20,122,730,932]],
  ['cpu','#4be7ec',['Where does','CPU time go?'],'CPU',[12,364,1480,112]],
  ['memory','#bc91ff',['Check the','pressure.'],'Memory',[9,493,1482,127]],
  ['network','#57e5b4',['Follow live','traffic.'],'Network',[10,215,1480,130]],
  ['disk','#62e0d5',['How much','space is left?'],'Disk',[12,214,1472,165]],
  ['health','#6de2ac',['Spot patterns','over time.'],'Health',[6,222,1450,306]],
  ['replay','#ffb471',['What just','happened?'],'15-minute replay',[14,512,1466,155]]
];
const svg = content => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" font-family="Helvetica Neue,Arial,sans-serif">${content}</svg>`);
function artwork(i, color, [a,b], label){
  const lines = Array.from({length:29},(_,j)=>`<path d="M-10 ${715+j*6} C 360 ${700+j*8} 450 ${460+j*11} 840 ${600+j*9} S 1370 ${1000-j*5} 1720 ${290+j*18}" fill="none" stroke="${color}" stroke-opacity=".14"/>`).join('');
  return svg(`<defs><radialGradient id="halo" cx="72%" cy="44%" r="58%"><stop stop-color="${color}" stop-opacity=".26"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>
  <rect width="1600" height="900" fill="#080e1c"/><rect width="1600" height="900" fill="url(#halo)"/>${lines}
  <text x="144" y="112" fill="#f1f6ff" font-size="39" font-weight="bold">Silivue</text>
  <text x="80" y="324" fill="${color}" font-size="24" letter-spacing="3" font-weight="bold">${label.toUpperCase()}</text>
  <g font-size="${i?75:94}" font-weight="bold" letter-spacing="-3">
    <text x="75" y="435" fill="#f5f7ff">${a}</text>
    <text x="75" y="${i?520:536}" fill="${color}">${b}</text>
  </g>
  <text x="80" y="625" font-size="22" fill="#acbbd0">0${i+1}  /  07</text>
  <path stroke="#425367" stroke-width="4" d="M205 617H491" />
  <path stroke="${color}" stroke-width="4" d="M205 617H${205+286*i/7}" />`);
}
async function render(i){
  const [name,color,title,label,focus]=scenes[i];
  const screen=sharp(assets+name+'.webp');
  const src=await screen.metadata();
  const {data,info}=await screen.resize(950,720,{fit:'inside'}).png().toBuffer({resolveWithObject:true});
  const left=Math.round((i?1060:1110)-info.width/2),top=Math.round(412-info.height/2);
  const logo=await sharp(assets+'site-icon-96.png').resize(52).png().toBuffer();
  const shot=sharp(artwork(i,color,title,label)).composite([
    {input:logo,top:72,left:76},{input:data,top,left}
  ]).removeAlpha();
  const still=await shot.png().toBuffer();
  if(!i)await sharp(still).webp({quality:91}).toFile(assets+'tour-poster.webp');
  const [x,y,w,h]=focus.map(v=>Math.round(v*info.width/src.width));
  // Draw attention to a real reading without modifying it.
  const overlay=svg(`<rect x="${left+x}" y="${top+y}" width="${w}" height="${h}" rx="10" fill="none" stroke="${color}" stroke-width="4"/>
    <circle cx="${left+x+w-12}" cy="${top+y}" r="8" fill="${color}"/>`);
  const base=await sharp(still).removeAlpha().raw().toBuffer();
  const lit=await sharp(await sharp(still).composite([{input:overlay}]).png().toBuffer()).removeAlpha().raw().toBuffer();
  if(base.length!==width*height*3||lit.length!==base.length)throw Error('Invalid frame');
  return {base,lit,color:Buffer.from(color.slice(1),'hex')};
}
const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
function blend(a,b,k){
  if(k===0||k===1)return Buffer.from(k?b:a);
  const out=Buffer.allocUnsafe(a.length);
  for(let i=0;i<a.length;i++)out[i]=a[i]+(b[i]-a[i])*k+.5;
  return out;
}
async function main(){
  const frames=await Promise.all(scenes.map((_,i)=>render(i)));
  const proc=spawn(process.env.FFMPEG||'ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',width+'x'+height,'-r',String(fps),'-i','pipe:0','-an','-c:v','libx264','-crf','16','-preset','fast','-pix_fmt','yuv420p','-movflags','+faststart',assets+'silivue-tour.mp4'],{stdio:['pipe','inherit','inherit']});
  const done=once(proc,'close');
  for(const [i,{base,lit,color}] of frames.entries()){
    for(let n=0;n<fps*seconds;n++){
      const t=n/fps;
      let frame=blend(base,lit,smooth((t-1)/.42)*smooth((4.45-t)/.45));
      const start=205+Math.floor(286*i/7),end=205+Math.round(286*(i+t/seconds)/7);
      for(let y=615;y<619;y++)frame.fill(color,(width*y+start)*3,(width*y+end)*3);
      if(i<frames.length-1&&t>4.55)frame=blend(frame,frames[i+1].base,smooth((t-4.55)/.45));
      if(!proc.stdin.write(frame))await once(proc.stdin,'drain');
    }
    console.log(scenes[i][0]);
  }
  proc.stdin.end();
  if((await done)[0])throw Error('Video encoding failed');
  // The same focused crops are used in the feature explanations.
  for(const [name,,,,[left,top,width,height]] of scenes.slice(1)){
    await sharp(assets+name+'.webp').extract({left,top,width,height}).webp({quality:95}).toFile(assets+name+'-detail.webp');
  }
  fs.writeFileSync('tour.json',JSON.stringify({seconds,chapters:scenes.map(([name])=>name),created:new Date().toISOString()},null,2)+'\n');
}
main().catch(error=>{console.error(error);process.exitCode=1});
