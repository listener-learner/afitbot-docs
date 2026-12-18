// Docusaurus HTML -> structured source -> Typst -> self-contained paged reader.
const fs=require('node:fs'),path=require('node:path');
const {NodeCompiler}=require('@myriaddreamin/typst-ts-node-compiler');
const {load}=require('cheerio'),sharp=require('sharp'),qr=require('qrcode');
const {decompress}=require('wawoff2');
const build=path.resolve('build'),out=path.join(build,'manuals');
const names=['Vision','Smith','Mate'];
const headings={Smith:[0,2,5,3],Vision:[2,4,3,0],Mate:[0,1,2]};
const read=p=>fs.readFileSync(p);
const clean=s=>s.replace(/\u200b/g,'').trim();
function doc(file){
  const $=load(read(file));$('.hash-link').remove();
  return $('.theme-doc-markdown').children().toArray().map(el=>$(el));
}
async function guide(name,lang,fontBlobs){
  const en=lang==='en',base=path.join(build,en?'en':'','docs');
  const stem=`AFitBot-${name}-${lang}`;
  const dir=path.resolve('.docusaurus','publishing',stem);
  fs.mkdirSync(dir,{recursive:true});
  const write=(file,data)=>fs.writeFileSync(path.join(dir,file),data);
  write('manual.typ',read('publishing/manual.typ'));
  write('logo.png',read('static/img/afitbot/logo/wordmark-color.png'));
  const blocks=[],photos=[];
  let atRoot=true;
  const add=(kind,body,extra)=>{
    if(kind==='chapter'||kind==='section')atRoot=kind==='chapter';
    blocks.push({kind,body,...(kind==='label'?{atRoot}:{}),...extra});
  };
  const product=doc(path.join(base,'products',name.toLowerCase()+'.html'));
  const support=doc(path.join(base,'support.html'));
  const ids=en?['afitbot-vision','afitbot-smith','afitbot-mate','general']:['智能健身应用','智能史密斯','智能健身伴侣','通用咨询'];
  const pos=ids.map(id=>support.findIndex(el=>el.attr('id')===id));
  if(pos.some((x,i)=>x<0||(i&&x<=pos[i-1])))throw Error('Check support headings');
  const idx=names.indexOf(name);
  let cover,section=-1,skip=false;
  for(const el of product){
    const tag=el[0].name,body=clean(el.text());
    if(tag==='header')continue;
    if(/^h[23]$/.test(tag)){
      if(/^(与同类方案|了解适合|How AFitBot Smith Compares|Explore the Possibilities)/i.test(body))break;
      skip=/^(核心亮点|Get Highlights|Mate Highlights)$/.test(body);
      if(skip)continue;
      const spec=/^(硬件规格|Hardware Specification)/.test(body);
      if(tag==='h2')add('chapter',en?'Product overview':'产品概览');
      else if(spec)add('chapter',en?'Specifications':'技术规格');
      else {section++;add('section',body)}
      continue;
    }
    if(skip||/PRD|SRS/.test(body))continue;
    if(el.attr('data-video')){
      const url=el.attr('data-video'),src=`qr-${blocks.length}.png`;
      write(src,await qr.toBuffer(url));add('video',clean(el.find('figcaption').text()),{src,url});continue;
    }
    if(el.hasClass('alert')){add('notice',body,{color:el.hasClass('alert--danger')?'b42338':el.hasClass('alert--warning')?'805100':'5151fc'});continue}
    if(el.find('img').length){
      const img=el.find('img').first(),url=img.attr('src');
      const file=/^data:image\/(webp|jpeg|png);base64,/.test(url)?Buffer.from(url.split(',')[1],'base64'):path.resolve(build,'.'+decodeURIComponent(url));
      if(typeof file==='string'&&!file.startsWith(build+path.sep))throw Error('Invalid manual asset');
      const src=`photo-${photos.length}.jpg`;
      write(src,await sharp(file).resize({width:1400,withoutEnlargement:true}).flatten({background:'white'}).jpeg({quality:88}).toBuffer());
      if(!cover){cover=src;photos.push(null)}else photos.push({kind:'figure',src,body:img.attr('alt')||name});
      continue;
    }
    if(el.is('p:has(>em:only-child)')||!body)continue;
    if(tag==='table'){
      const rows=el.find('tr').toArray().map(row=>row.children.filter(x=>['td','th'].includes(x.name)).map(cell=>clean(el.find('td,th').filter((_,x)=>x===cell).text())));
      if(rows.some(row=>row.length!==rows[0].length))throw Error('Non-rectangular table');
      add('table','',{rows});
    }else add(tag==='h4'?'label':'text',body);
  }
  // Place gallery illustrations alongside their related sections instead of stacking them before the text.
  const sections=blocks.filter(b=>b.kind==='section');
  photos.slice(1).forEach((photo,i)=>{
    const target=sections[headings[name][i]]||sections[0];
    const at=blocks.indexOf(target);blocks.splice(at+1,0,photo);
  });
  add('chapter',en?'Troubleshooting':'常见问题');
  for(const el of support.slice(pos[idx]+1,pos[idx+1]))add(el.is('h4')?'label':'text',clean(el.text()).replace(/可参考上方的标定视频。|See the calibration video above\./g,''));
  const fallback=process.platform==='win32'?'Microsoft YaHei':process.platform==='darwin'?'PingFang SC':'Noto Sans CJK SC';
  const data={name,lang,cover,blocks,fallback,code:`AFB-${name.toUpperCase()}-${lang.toUpperCase()} · REF`,date:new Date().toISOString().slice(0,10)};
  write('data.json',JSON.stringify(data,null,2));
  const compiler=NodeCompiler.create({workspace:dir,fontArgs:[{fontBlobs}]});
  const result=compiler.compile({mainFilePath:path.join(dir,'manual.typ')});
  result.printDiagnostics();if(result.hasError())throw Error(stem);
  const svg=compiler.plainSvg(result.result);
  const [,,w,h]=svg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
  const pages=Math.round(h/w*210/297);
  if(!(pages>=3)||svg.includes('<script'))throw Error('Unexpected output');
  const html=`<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${stem}</title><style>body{margin:0;background:#e9e9ef}main{margin:18px auto;max-width:850px;position:relative}svg.typst-doc{display:block;width:100%;height:auto}hr{position:absolute;left:0;width:100%;margin:0;border:0;border-top:2px solid #ccc;pointer-events:none}</style><main>${svg}${Array.from({length:pages-1},(_,i)=>`<hr style="top:${100*(i+1)/pages}%">`).join('')}</main></html>`;
  const entries=compiler.query(result.result,{selector:'<indexdata>'})[0]?.value;
  const titles=blocks.filter(b=>['chapter','section'].includes(b.kind)||b.atRoot);
  if(!entries?.length||entries.length!==titles.length||entries.some(e=>e.pg<3||e.pg>pages))throw Error('Incomplete contents: '+stem);
  const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  // A real HTML contents page keeps navigation accessible even if the viewer drops SVG links.
  const rows=entries.map(({num,pg},i)=>`<a class="${num.includes('.')?'sub':'major'}" href="#sec-${i}"><b>${num}</b><span>${escape(titles[i].body)}</span><strong>${pg}</strong></a>`).join('');
  const targets=entries.map(({pg,y},i)=>`<i id="sec-${i}" style="top:${100*((pg-1)/pages+y/h)}%"></i>`).join('');
  const toc=`<nav aria-label="${en?'Contents':'目录'}" style="top:${100/pages}%;height:${100/pages}%"><header>AFitBot　/　${name}<span>${data.code}</span></header><h1>${en?'Contents':'目录'}</h1>${rows}<footer>docs.afitbot.com<span>2 / ${pages}</span></footer></nav>`;
  const css=`main{container-type:inline-size}nav{box-sizing:border-box;position:absolute;left:0;width:100%;background:white;color:#19181f;padding:4% 9%;font:1.82cqw/1.55 Inter,Arial,'Microsoft YaHei',sans-serif}nav header,nav footer{display:flex;justify-content:space-between;color:#62616c;font-size:1.5cqw;padding:1cqw 0;border-bottom:1px solid #dedee8}nav footer{position:absolute;bottom:3%;width:82%;border-top:1px solid #dedee8;border-bottom:none}nav h1{font-size:4cqw;margin:5cqw 0 3cqw}nav a{display:grid;grid-template-columns:7cqw 1fr 5cqw;gap:1cqw;align-items:baseline;color:inherit;text-decoration:none;padding:1.25cqw 1.6cqw;border-bottom:1px solid #dedee8}nav .major{font-weight:bold;background:#efedff;margin-top:1.5cqw;font-size:2.1cqw}nav .sub{padding-left:5cqw}nav b,nav a:hover{color:#3535d0}nav strong{text-align:right}main>i{position:absolute;left:0;scroll-margin-top:3rem}`;
  // Render the cover without SVG glyph references or xlink images in embedded viewers.
  const asset=(file,type)=>`data:image/${type};base64,${read(path.join(dir,file)).toString('base64')}`;
  const front=`<section class="front" style="height:${100/pages}%"><header><img alt="AFitBot" src="${asset('logo.png','png')}"><span>${escape(data.code)}</span></header><h1>${name}</h1><h2>${en?'Product guide &amp; support':'产品资料与常见问题'}</h2><img class="product" alt="AFitBot ${name}" src="${asset(cover,'jpeg')}"><footer><b>${en?'Reference edition':'参考版'} · ${lang}</b><time>${data.date}</time><p>${en?'Not a substitute for model-specific installation and safety instructions.':'本资料不替代对应型号的安装说明和安全手册。'}</p></footer></section>`;
  const coverCss=`.front{position:absolute;top:0;left:0;width:100%;background:white;color:#19181f;box-sizing:border-box;padding:9%;font:1.6cqw/1.5 Arial,'Microsoft YaHei',sans-serif;display:flex;flex-direction:column}.front header{display:flex;align-items:center;justify-content:space-between;color:#62616c}.front header img{width:23%}.front h1{font-size:9cqw;line-height:1.1;letter-spacing:-.04em;margin:10cqw 0 1cqw}.front h2{color:#5151fc;font-size:3.6cqw;margin:0}.front .product{width:100%;height:57cqw;object-fit:contain;margin:auto}.front footer{border-top:.35cqw solid #5151fc;padding-top:2cqw}.front time{float:right}.front p{margin:1cqw 0 0;color:#62616c}`;
  const output=html.replace(/\n    <g>\s*[\s\S]*?\n    <\/g>/,'').replace('</style>',css+coverCss+'</style>').replace('</main>',front+toc+targets+'</main>');
  fs.writeFileSync(path.join(out,stem+'.html'),output);console.log(stem,pages,'pages',entries.length,'entries',entries.map(e=>e.pg).join(','));
}
(async()=>{
  const fonts=[];
  for(const f of ['inter-latin-400','inter-latin-700','outfit-latin-700']){
    const buf=read(`node_modules/@fontsource/${f.split('-')[0]}/files/${f}-normal.woff2`);
    fonts.push(Buffer.from(await decompress(buf)));
  }
  fs.mkdirSync(out,{recursive:true});
  for(const lang of ['zh-CN','en'])for(const name of names)await guide(name,lang,fonts);
})().catch(e=>{console.error(e);process.exitCode=1});
