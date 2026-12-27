import fs from 'node:fs';
import text from './tour-copy.mjs';

const tour=JSON.parse(fs.readFileSync(new URL('./tour.json',import.meta.url),'utf8'));
const langs={en:'English',ko:'한국어',de:'Deutsch',zh:'简体中文'};
const clock=s=>'00:'+String(s).padStart(2,'0');
const base='/assets/';
const movie=base+'silivue-tour.mp4', poster=base+'tour-poster.webp';
export const icons='<link rel="icon" type="image/png" sizes="96x96" href="/assets/site-icon-96.png"><link rel="apple-touch-icon" sizes="180x180" href="/assets/site-icon-180.png">';
export const videoPath=l=>l==='en'?'/tour/':'/'+l+'/tour/';

export function addTour({html,language:l,locales,origin,write,esc,pagePath,copy}) {
  const t=text[l], lang=locales[l], url=origin+videoPath(l);
  const duration=tour.seconds*tour.chapters.length;
  const times=tour.chapters.map((_,i)=>i*tour.seconds);
  const cues=times.map((start,i)=>`00:${clock(start)}.000 --> 00:${clock(start+tour.seconds)}.000\n${t.cues[i]}\n`);
  write('assets/tour-'+l+'.vtt','WEBVTT\n\n'+cues.join('\n'));
  const tracks=Object.keys(langs).map(k=>`<track kind="subtitles" src="/assets/tour-${k}.vtt" label="${langs[k]}" srclang="${locales[k]}"${k===l?' default':''}>`).join('\n');
  const player=`<video controls playsinline preload="none" width="1600" height="900" poster="${poster}" aria-label="${esc(t.title)}">
    <source src="${movie}" type="video/mp4">${tracks}<a href="${movie}">${t.watch}</a>
  </video>`;
  const intro=`<section class="wrap tour" id="tour">
    <div><p class="eyebrow"><span class="status-dot"></span>Silivue &nbsp; / &nbsp; 00:35</p>
    <h2>${t.title}</h2><p>${t.intro}</p><a class="text-link" href="${videoPath(l)}">${t.more} ↗</a></div>
    <figure>${player}<figcaption class="small">${t.note}</figcaption></figure>
  </section>`;
  const faq=`<h3>${t.faq}</h3>`+t.items.map(([question,answer,alt],i)=>{
    const name=tour.chapters[i+1];
    return `<details id="faq-${name}"><summary>${esc(question)}</summary><p>${esc(answer)}</p>
      <a href="/assets/${name}.webp"><img loading="lazy" src="/assets/${name}-detail.webp" alt="${esc(alt)}"></a>
      <a class="jump" href="${videoPath(l)}?t=${times[i+1]}">▶ &nbsp;${clock(times[i+1])} &nbsp; ${t.labels[i+1]}</a></details>`;
  }).join('\n');
  const chapters=times.map((s,i)=>`<li><a data-time="${s}" href="?t=${s}"><time datetime="PT${s}S">${clock(s)}</time><strong>${t.labels[i]}</strong><span>${t.cues[i]}</span></a></li>`).join('\n');
  const video={'@context':'https://schema.org','@type':'VideoObject',name:t.title,description:t.intro,url,thumbnailUrl:origin+poster,contentUrl:origin+movie,
    uploadDate:tour.created,duration:'PT'+duration+'S',inLanguage:'en',transcript:t.cues.join(' '),
    hasPart:times.map((s,i)=>({'@type':'Clip',name:t.labels[i],startOffset:s,endOffset:s+tour.seconds,url:url+'?t='+s}))};
  const alternates=Object.keys(langs).map(k=>`<link rel="alternate" hreflang="${locales[k]}" href="${origin+videoPath(k)}">`).join('\n');
  const languages=Object.keys(langs).map(k=>`<a href="${videoPath(k)}" lang="${locales[k]}" hreflang="${locales[k]}"${l===k?' aria-current="page"':''}>${langs[k]}</a>`).join('');
  write(videoPath(l).slice(1)+'index.html',`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)} | ${esc(t.watch)}</title><meta name="description" content="${esc(t.intro)}">
<link rel="canonical" href="${url}">${alternates}<link rel="alternate" hreflang="x-default" href="${origin}/tour/">
${icons}<link rel="stylesheet" href="/styles.css"><meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.intro)}">
<meta property="og:image" content="${origin+poster}"><meta property="og:type" content="video.other">
<meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(video)}</script>
<script defer src="/tour.js"></script></head><body>
<header class="header watch-nav"><a class="brand" href="${pagePath(l)}"><img src="/assets/site-icon-96.png" width="40" height="40" alt="">Silivue</a><nav>${languages}</nav></header>
<main class="wrap watch"><h1>${t.title}</h1>
<figure>${player}<figcaption class="small">${t.note}</figcaption></figure>
<p>${t.intro}</p><h2>${t.chapters}</h2><ol>${chapters}</ol>
<div class="actions"><a class="button primary" href="${pagePath(l)}#features">${t.back}</a><a class="text-link" href="${pagePath(l)}#faq">${t.faq}</a><a class="text-link" href="/privacy.html?lang=${l}">${copy.policy}</a></div></main></body></html>`);
  return html.replace('<!-- icons -->',icons).replace('<!-- watch -->',t.watch).replace('<!-- tour -->',intro).replace('<!-- faq -->',faq);
}
