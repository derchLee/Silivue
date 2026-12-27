import {addTour,videoPath,icons} from './tour-pages.mjs';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');
const origin = 'https://silivue.upupdays.com';
const appStore = 'https://apps.apple.com/us/app/silivue/id6806790470?mt=12';
const source = fs.readFileSync(path.join(dist, 'app.js'), 'utf8');
const dictionaries = vm.runInNewContext(source.split("let activeLanguage = 'en';")[0] + '\nJSON.parse(JSON.stringify(translations))');
const template = fs.readFileSync(path.join(root, 'index.template.html'), 'utf8');
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const locales = { en: 'en', ko: 'ko', de: 'de', zh: 'zh-Hans' };
const pagePath = language => language === 'en' ? '/' : `/${language}/`;
const nav = {en:'Practical monitoring guides',ko:'모니터링 가이드 (영어)',de:'Praktische Anleitungen (Englisch)',zh:'系统监控指南（英语）'};
const guides = [
  {slug:'memory-pressure-vs-ram-usage', title:'Memory pressure vs RAM usage: what should you watch?', description:'Understand memory pressure, compressed memory and swap, and learn how to check them before deciding what to close.', image:'memory', sections:[
    ['High RAM usage alone is not a diagnosis','macOS uses available memory for caching. A high used-memory percentage can occur during normal work. Memory pressure adds context by reflecting how the system is managing available memory. Look at pressure, responsiveness and the workload together.'],
    ['Check the current state first','Open Activity Monitor and select Memory. Look at Memory Pressure, Compressed memory and Swap Used. Swap is disk space used to support memory management; a nonzero value alone does not establish a fault or identify a memory leak.'],
    ['Compare before and after a change','When pressure stays high and the system feels slow, save your work and close an application or browser tabs you no longer need. Check whether pressure settles. Do not force-quit unfamiliar system processes simply because they appear in the list.'],
    ['Keep a local history','Silivue shows memory information and historical trends from the menu bar. Its Health summary and Performance Replay can highlight detected pressure. Use Activity Monitor for per-process details; a workload label is not proof that an app caused the problem.']
  ], source:'https://support.apple.com/guide/activity-monitor/view-memory-usage-actmntr1004/mac'},
  {slug:'monitor-cpu-from-menu-bar',title:'How to monitor CPU usage from the menu bar',description:'Make sense of user, system and idle CPU usage, spot sustained load, and review recent activity with Silivue.',image:'cpu',sections:[
    ['Start with the workload','Launching an app, compiling code, syncing files and video calls can raise CPU usage. A brief spike is different from sustained load. Check what you were doing, how long the load lasts and whether the computer is less responsive.'],
    ['Read user, system and idle together','Silivue displays CPU activity for user work and system work, plus idle capacity. These systemwide readings help you follow changes. They are not the same as a per-process percentage, whose scale can differ across multiple cores.'],
    ['Use the history to add context','Open Silivue from the menu bar, choose More, then CPU to see its detail view. The chart covers the available local samples. A fresh installation needs time to build history; empty periods do not mean the CPU was idle.'],
    ['Investigate with Activity Monitor','If high load persists, use Open Activity Monitor to inspect individual processes. Save work before closing apps. Performance Replay reviews the latest 15 minutes of samples, but does not attribute a system event to a specific application.']
  ],source:'https://support.apple.com/guide/activity-monitor/view-cpu-activity-actmntr43452/mac'},
  {slug:'network-speed-vs-internet-speed',title:'Network transfer rate is not your internet speed',description:'Learn what live upload and download readings show, why quiet periods are normal, and how to read network history.',image:'network',sections:[
    ['A live reading measures current traffic','The upload and download rates in a system monitor describe traffic passing through network interfaces now. They do not measure the maximum speed of your internet plan. Low traffic while no transfer is running is normal.'],
    ['Know which units you are comparing','A byte contains eight bits. Providers often quote connection speeds in bits per second, while a monitor may display bytes per second. Convert units before comparing values and remember that protocol overhead affects real transfers.'],
    ['Look for an activity pattern','Downloads, cloud sync, backups and video calls can create spikes. Silivue displays current upload and download rates with daily totals and history. A spike tells you traffic occurred, not which remote destination or application caused it.'],
    ['Choose the right next check','To understand per-process traffic, inspect the Network tab in Activity Monitor. To assess connection capacity, use a dedicated speed test when other transfers are quiet. Silivue does not provide an internet speed test or a packet inspection tool.']
  ],source:'https://support.apple.com/guide/activity-monitor/view-network-activity-actmntr1006/mac'}
];
function alternateTags() {
  return Object.entries(locales).map(([key, lang])=>`<link rel="alternate" hreflang="${lang}" href="${origin}${pagePath(key)}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${origin}/">`;
}
function write(relative, html) {
  const filename=path.join(dist,relative);fs.mkdirSync(path.dirname(filename),{recursive:true});fs.writeFileSync(filename,html);
}
for (const [language, lang] of Object.entries(locales)) {
  const copy=dictionaries[language], url=origin+pagePath(language);
  let html=template.replace('<html lang="en">',`<html lang="${lang}">`);
  html=html.replace(/<([a-z0-9]+)([^>]*\bdata-i18n="([^"]+)"[^>]*)>([\s\S]*?)<\/\1>/g,(_,tag,attrs,key)=>{
    if(copy[key]===undefined)throw new Error(`Missing translation ${language}:${key}`);
    return `<${tag}${attrs}>${copy[key]}</${tag}>`;
  });
  html=html.replace(/<title>.*?<\/title>/,`<title>${esc(copy.pageTitle)}</title>`)
    .replace(/<meta name="description"[^>]*>/,`<meta name="description" content="${esc(copy.description)}">`)
    .replace(/<meta property="og:title"[^>]*>/,`<meta property="og:title" content="${esc(copy.pageTitle)}">`)
    .replace(/<meta property="og:description"[^>]*>/,`<meta property="og:description" content="${esc(copy.description)}">`)
    .replace(/https:\/\/silivue-system-monitor\.chinalidq6\.chatgpt\.site/g,origin)
    .replaceAll('href="assets/','href="/assets/').replaceAll('src="assets/','src="/assets/')
    .replace('href="styles.css"','href="/styles.css"').replace('src="app.js"','src="/app.js"')
    .replaceAll('href="privacy.html?lang=en"',`href="/privacy.html?lang=${language}"`)
    .replace(/(<a class="button primary download" href=")[^"]+/,`$1${appStore.replaceAll('&','&amp;')}&amp;l=${{en:'en-US',ko:'ko',de:'de',zh:'zh-Hans'}[language]}`)
    .replaceAll('href="#"',`href="${pagePath(language)}"`);
  html=html.replace(/<option value="([^"]+)"(?: selected)?>/g,(_,key)=>`<option value="${key}"${key===language?' selected':''}>`);
  html=html.replace(/(<img[^>]*data-alt="([^"]+)"[^>]*>)/g,(tag,_,key)=>tag.replace(/alt="[^"]*"/,`alt="${esc(copy[key])}"`));
  html=html.replace('<h3 id="metric-title">See where the work goes.</h3>',`<h3 id="metric-title">${copy.cpuTitle}</h3>`)
    .replace('View user, system and idle CPU usage alongside the historical trend.',copy.cpuBody);
  html=addTour({html,language,locales,origin,write,esc,pagePath,copy});
  const structured={ '@context':'https://schema.org','@type':'SoftwareApplication',name:'Silivue',applicationCategory:'UtilitiesApplication',operatingSystem:'macOS 13 or later',url,downloadUrl:appStore,inLanguage:lang,description:copy.description,image:origin+'/assets/site-icon-512.png',screenshot:['overview','health','replay','cpu','memory','network','disk'].map(key=>origin+'/assets/'+key+'.webp'),author:{'@type':'Organization',name:'Silivue',url:origin,email:'lidongqiang_java@163.com'}};
  html=html.replace('</head>',`<link rel="canonical" href="${url}">\n${alternateTags()}\n<meta property="og:url" content="${url}">\n<meta name="twitter:card" content="summary_large_image">\n<script type="application/ld+json">${JSON.stringify(structured)}</script>\n</head>`);
  const links=Object.entries(locales).map(([key,value])=>`<a href="${pagePath(key)}" hreflang="${value}">${{en:'English',ko:'한국어',de:'Deutsch',zh:'简体中文'}[key]}</a>`).join(' · ');
  const guideLinks=guides.map(g=>`<li><a href="/guides/${g.slug}/">${g.title}</a></li>`).join('');
  html=html.replace('</main>',`<section class="wrap seo-guides"><h2>${nav[language]}</h2><ul>${guideLinks}</ul><nav aria-label="Languages">${links}</nav></section></main>`);
  write(language==='en'?'index.html':`${language}/index.html`,html);
}
for (const guide of guides) {
  const url=`${origin}/guides/${guide.slug}/`;
  write(`guides/${guide.slug}/index.html`,`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(guide.title)} | Silivue</title><meta name="description" content="${esc(guide.description)}"><link rel="canonical" href="${url}"><link rel="stylesheet" href="/styles.css">${icons}<meta property="og:title" content="${esc(guide.title)}"><meta property="og:description" content="${esc(guide.description)}"><meta property="og:url" content="${url}"><meta property="og:type" content="article"><meta property="og:image" content="${origin}/assets/${guide.image}.webp"><meta name="twitter:card" content="summary_large_image"></head><body><header class="header"><a class="brand" href="/">Silivue</a><nav><a href="/#features">Features</a><a href="/#support">Support</a><a href="/privacy.html">Privacy</a></nav></header><main class="wrap guide"><p class="eyebrow">SYSTEM MONITORING GUIDE</p><h1>${guide.title}</h1><p class="lead">${guide.description}</p><figure class="screen"><img src="/assets/${guide.image}.webp" alt="Silivue ${guide.image} monitoring interface" width="1500" height="1050"><figcaption class="small">Actual app screenshot. Readings vary with system activity.</figcaption></figure>${guide.sections.map(([heading,body])=>`<section><h2>${heading}</h2><p>${body}</p></section>`).join('')}<p>Reference: <a href="${guide.source}">Apple Activity Monitor User Guide</a>.</p><p><a class="button primary" href="${appStore.replaceAll('&','&amp;')}&amp;l=en-US">View Silivue on the App Store</a></p><nav aria-label="Related guides"><h2>Related guides</h2><ul>${guides.filter(g=>g.slug!==guide.slug).map(g=>`<li><a href="/guides/${g.slug}/">${g.title}</a></li>`).join('')}</ul><a href="/">Back to Silivue</a></nav></main></body></html>`);
}
const privacy=fs.readFileSync(path.join(dist,'privacy.html'),'utf8');
if(!privacy.includes(icons))write('privacy.html',privacy.replace('</head>',icons+'\n</head>'));
const urls=['/', '/ko/', '/de/', '/zh/', ...Object.keys(locales).map(videoPath), ...guides.map(g=>`/guides/${g.slug}/`), '/privacy.html'];
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(p=>`\n<url><loc>${origin}${p}</loc></url>`).join('')}\n</urlset>\n`);
write('robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
console.log(`Generated ${urls.length} indexable URLs for ${origin}`);
