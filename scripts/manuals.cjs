// Read the same rendered articles as the help center; no dependency on translated heading IDs.
const fs=require('node:fs'), path=require('node:path');
const {NodeCompiler}=require('@myriaddreamin/typst-ts-node-compiler');
const {load}=require('cheerio'), sharp=require('sharp');
const {decompress}=require('wawoff2');
const guides=require('../publishing/guides.json');
const build=path.resolve(process.argv[2] || 'build'), out=path.join(build,'manuals');
const read=fs.readFileSync;
const clean=s=>s.replace(/\u200b/g,'').trim();

function article(file){
  const $=load(read(file));
  $('.hash-link').remove();
  const root=$('.theme-doc-markdown');
  const title=clean(root.find('h1').first().text());
  if(!title) throw Error('Missing title: '+file);
  const blocks=[{kind:'chapter',body:title}];
  const paragraph=(el,prefix='')=>{
    const parts=[];
    if(prefix)parts.push({text:prefix});
    function visit(node){
      if(node.type==='text') parts.push({text:node.data});
      else if(node.name==='a' && node.attribs.href){
        const url=new URL(node.attribs.href,$('link[rel=canonical]').attr('href'));
        parts.push({text:$(node).text(),...(['https:','mailto:'].includes(url.protocol)?{url:url.href}:{})});
      }else for(const child of node.children||[])visit(child);
    }
    visit(el[0]);
    blocks.push({kind:'text',body:clean(el.text()),parts});
  };
  root.children().each((_,node)=>{
    const el=$(node), body=clean(el.text());
    if(el.is('header,h1'))return;
    const steps=el.is('.af-app-steps');
    const appScreen=steps||el.is('figure.af-app-shot');
    const figures=[];
    el.find('img').add(el.filter('img')).each((_,img)=>{
      const src=$(img).attr('src');
      if(!src)return;
      let source;
      if(appScreen&&src.startsWith('data:image/webp;base64,')){
        // Docusaurus inlines small screenshots instead of emitting a file.
        source=Buffer.from(src.split(',')[1],'base64');
      }else{
        const url=new URL(src,$('link[rel=canonical]').attr('href'));
        if(url.origin!=='https://docs.afitbot.com')return;
        source=path.resolve(build,'.'+decodeURIComponent(url.pathname));
        if(!source.startsWith(build+path.sep))throw Error('Invalid image path: '+src);
      }
      const caption=$(img).closest('figure.af-app-shot').find('figcaption');
      const lead=clean(caption.children('strong').first().text());
      figures.push({kind:'figure',source,appScreen,lead,body:clean(caption.text())||$(img).attr('alt')||title});
    });
    if(appScreen&&figures.length!==(steps?2:1)){
      throw Error('Incomplete illustrated steps: '+file);
    }
    if(steps)blocks.push({kind:'steps',items:figures});
    else blocks.push(...figures);
    if(appScreen||!body)return;
    if(el.is('h2'))blocks.push({kind:'section',body});
    else if(el.is('h3,h4'))blocks.push({kind:'label',atRoot:false,body});
    else if(el.is('blockquote,.alert'))blocks.push({kind:'notice',body,color:'805100'});
    else if(el.is('ul,ol'))el.children('li').each((i,li)=>paragraph($(li),el.is('ol')?`${i+1}. `:'• '));
    else if(el.is('table'))blocks.push({kind:'table',rows:el.find('tr').toArray().map(row=>$(row).children().toArray().map(cell=>clean($(cell).text())))});
    else paragraph(el);
  });
  return blocks;
}
async function guide(name,lang,fontBlobs){
  const spec=guides[name], base=path.join(build,lang==='en'?'en':'','docs');
  const stem=require('../publishing/manualStem.cjs')(name,lang);
  const dir=path.resolve('.docusaurus','publishing',stem);
  fs.mkdirSync(dir,{recursive:true});
  const write=(file,data)=>fs.writeFileSync(path.join(dir,file),data);
  write('manual.typ',read('publishing/manual.typ'));
  write('logo.png',read('static/img/afitbot/logo/wordmark-color.png'));
  const cover=name==='Smith'||name==='App'?'cover.jpg':null;
  if(name==='Smith')write(cover,await sharp('static/img/afitbot/home-scenes/smith-hero-v2.webp').resize({width:1400,withoutEnlargement:true}).jpeg().toBuffer());
  if(name==='App')write(cover,read(`publishing/covers/app-${lang}.jpg`));
  const grouped=Boolean(spec.sections);
  const page=id=>article(path.join(base,id+'.html'));
  const blocks=grouped ? spec.sections.flatMap(section=>[
    {kind:'chapter',body:lang==='en'?section.en:section.label},
    ...section.items.flatMap(id=>{
      const items=page(id);
      if(section.items.length===1){
        // Single-page chapters use their own H2s for the second-level contents.
        items.shift();
        for(const block of items)if(block.kind==='section')block.kind='article';
      }else items[0].kind='article';
      return items;
    }),
  ]) : spec.pages.flatMap(page);
  if(spec.appendix?.length){
    if(!grouped)blocks.push({kind:'pagebreak'});
    blocks.push(...spec.appendix.flatMap(page));
  }
  let imageCount=0;
  const figures=blocks.flatMap(b=>b.kind==='steps'?b.items:[b]).filter(b=>b.kind==='figure');
  for(const block of figures){
    block.src=`figure-${++imageCount}.png`;
    write(block.src,await sharp(block.source).rotate().resize({width:1400,withoutEnlargement:true}).png().toBuffer());
    delete block.source;
  }
  const fallback=process.platform==='win32'?'Microsoft YaHei':process.platform==='darwin'?'PingFang SC':'Noto Sans CJK SC';
  const code=`AFB-${name.toUpperCase()}-${lang.toUpperCase()} · v${spec.version}`;
  write('data.json',JSON.stringify({name,lang,cover,blocks,grouped,fallback,code,date:spec.date,model:spec.model??null,version:`v${spec.version}`}));
  const compiler=NodeCompiler.create({workspace:dir,fontArgs:[{fontBlobs}]});
  const result=compiler.compile({mainFilePath:path.join(dir,'manual.typ')});
  result.printDiagnostics();if(result.hasError())throw Error(stem);
  const entries=compiler.query(result.result,{selector:'<indexdata>'})[0]?.value;
  if(!entries?.length||entries.length!==blocks.filter(b=>['chapter',grouped?'article':'section'].includes(b.kind)).length)throw Error('Incomplete contents: '+stem);
  fs.writeFileSync(path.join(out,stem+'.pdf'),compiler.pdf(result.result));
  // Keep earlier offline HTML links usable without a second layout engine.
  fs.writeFileSync(path.join(out,stem+'.html'),`<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${stem}</title><meta http-equiv="refresh" content="0; url=${stem}.pdf"><a href="${stem}.pdf">${stem} PDF</a></html>`);
  console.log(stem, entries.length, 'TOC entries');
}
(async()=>{
  const fonts=[];
  for(const f of ['inter-latin-400','inter-latin-700','outfit-latin-700']){
    const buf=read(`node_modules/@fontsource/${f.split('-')[0]}/files/${f}-normal.woff2`);
    fonts.push(Buffer.from(await decompress(buf)));
  }
  fs.mkdirSync(out,{recursive:true});
  for(const lang of ['zh-CN','en'])for(const name of Object.keys(guides))await guide(name,lang,fonts);
})().catch(e=>{console.error(e);process.exitCode=1});
