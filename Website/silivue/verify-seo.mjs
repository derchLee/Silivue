import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const root=path.dirname(fileURLToPath(import.meta.url));
const dist=path.join(root,'dist');
const origin='https://silivue.upupdays.com';
const locales={en:'/',ko:'/ko/',de:'/de/',zh:'/zh/'};
const source=fs.readFileSync(path.join(dist,'app.js'),'utf8');
const copies=vm.runInNewContext(source.split("let activeLanguage = 'en';")[0]+'\nJSON.parse(JSON.stringify(translations))');
const sitemap=fs.readFileSync(path.join(dist,'sitemap.xml'),'utf8');
const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert.equal(urls.length,12);
assert.equal(new Set(urls).size,urls.length);
for(const url of urls){
  const pathname=new URL(url).pathname;
  const filename=path.join(dist,pathname.endsWith('/')?pathname+'index.html':pathname);
  assert.ok(fs.existsSync(filename),`Missing sitemap target ${url}`);
  const html=fs.readFileSync(filename,'utf8');
  assert.ok(html.includes('href="/assets/site-icon-96.png"'), 'Missing favicon '+url);
  if(pathname!='/privacy.html') {
    assert.ok(html.includes(`<link rel="canonical" href="${url}">`),`Missing canonical ${url}`);
    assert.equal((html.match(/<h1\b/g)||[]).length,1);
    for(const match of html.matchAll(/(?:poster|src|href)="(\/[^"?#]*)(?:[^\"]*)"/g)){
      const p=match[1]; if(p==='/')continue;
      assert.ok(fs.existsSync(path.join(dist,p.endsWith('/')?p+'index.html':p)),`Broken local link ${p} in ${url}`);
    }
  }
}
for(const [locale,pathname] of Object.entries(locales)){
  const html=fs.readFileSync(path.join(dist,pathname,'index.html'),'utf8');
  assert.ok(html.includes(copies[locale].heroBody),`Missing static translation ${locale}`);
  assert.ok(html.includes(copies[locale].cpuTitle),`Missing metric translation ${locale}`);
  assert.equal((html.match(/rel="alternate" hreflang=/g)||[]).length,5);
  assert.ok(!html.includes('chinalidq6.chatgpt.site'));
  const json=html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1];
  assert.equal(JSON.parse(json).url,origin+pathname);
  assert.equal((html.match(/<summary\b/g)||[]).length,10);
  assert.equal((html.match(/-detail\.webp"/g)||[]).length,6);
  const tour=fs.readFileSync(path.join(dist,pathname,'tour/index.html'),'utf8');
  for(const page of [html,tour]){
    assert.ok(page.includes('preload="none"'));
    assert.equal((page.match(/<track /g)||[]).length,4);
    assert.equal((page.match(/ default>/g)||[]).length,1);
    assert.ok(page.includes('srclang="'+(locale==='zh'?'zh-Hans':locale)+'" default>'));
    assert.equal((page.match(/rel="alternate" hreflang=/g)||[]).length,5);
  }
  const video=JSON.parse(tour.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.equal(video['@type'],'VideoObject');
  assert.equal(video.url,origin+pathname+'tour/');
  assert.equal(video.duration,'PT35S');
  assert.equal(video.hasPart.length,7);
  const vtt=fs.readFileSync(path.join(dist,'assets','tour-'+locale+'.vtt'),'utf8');
  assert.ok(vtt.startsWith('WEBVTT\n\n'));
  assert.equal((vtt.match(/-->/g)||[]).length,7);
  for(const [i,clip] of video.hasPart.entries()){
    assert.equal(clip.startOffset,i*5);
    assert.equal(clip.endOffset,i*5+5);
    assert.ok(tour.includes('data-time="'+clip.startOffset+'"'));
    if(i)assert.ok(html.includes('href="'+pathname+'tour/?t='+clip.startOffset+'"'));
  }
}
assert.ok(fs.readFileSync(path.join(dist,'robots.txt'),'utf8').includes(`Sitemap: ${origin}/sitemap.xml`));
// Check runtime links on every static language route and preserve legacy query links.
for(const [locale,pathname] of Object.entries(locales)){
  const elements=new Map(),download=[{}],policies=[{}],image={setAttribute(){},removeAttribute(){},addEventListener(){}};
  function element(key){if(!elements.has(key))elements.set(key,{...image});return elements.get(key);}
  let redirected='';
  const context={URL,URLSearchParams,document:{documentElement:{},querySelector:element,getElementById:element,querySelectorAll:s=>s==='.download'?download:s==='.policy-link'?policies:[]},location:{href:origin+pathname,pathname,hash:'',search:'',assign(url){redirected=url},replace(url){redirected=url}},history:{replaceState(){}},localStorage:{setItem(){}},navigator:{language:'de'}};
  vm.runInNewContext(source,context);
  assert.equal(new URL(download[0].href).searchParams.get('l'),{en:'en-US',ko:'ko',de:'de',zh:'zh-Hans'}[locale]);
  assert.equal(policies[0].href,`/privacy.html?lang=${locale}`);
  vm.runInNewContext("chooseMetric('network')",context);
  assert.equal(elements.get('metric-image').src,'/assets/network.webp');
  assert.equal(redirected,'');
  context.location.search='?lang=ko';vm.runInNewContext(source, {...context}, {timeout:1000});assert.equal(redirected,'/ko/');
}
console.log('Verified 12 sitemap URLs, 4 locales, FAQs, media links, subtitles, chapters, metadata and language/download links.');
