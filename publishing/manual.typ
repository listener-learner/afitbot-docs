#let d = json("data.json")
#let en = d.lang == "en"
#let tr(c,e) = if en {e} else {c}
#let blue = rgb("5151fc")
#let ink = rgb("19181f")
#let muted = rgb("62616c")
#let linecolor = rgb("dedee8")
#let family = ("Inter", d.fallback)
#set text(font:family, lang:tr("zh","en"),size:11pt,fill:ink)
#set par(leading:0.68em,spacing:0.9em)
#set page(paper:"a4",margin:(x:19mm,y:22mm))
#let logo = image("logo.png",width:36mm)
#let small(body) = text(size:9pt,fill:muted,body)
#let rule = line(length:100%,stroke:0.55pt+linecolor)
#let product = if d.model == none {d.name} else {d.name + " " + d.model}
#let manual = tr("用户使用手册", "User Manual")
#logo #h(1fr) #small(d.code)
#v(22mm)
#text(size:54pt,weight:"bold",font:("Outfit",)+family)[#product]
#v(3mm)
#text(size:21pt,fill:blue,weight:"bold",if d.model != none {manual} else {tr("使用指南 · 预览版","User guide · Preview")})
#if d.model != none [
  #v(3mm)
  #small[#tr("产品型号", "Model"): #d.model · #tr("文档版本", "Document version"): #d.version]
]
#v(10mm)
#if d.cover != none { image(d.cover,width:100%,height:107mm,fit:"contain") } else {
  v(18mm)
  for b in d.blocks.filter(x=>x.kind=="chapter").slice(0,4) {
    rule
    v(3mm)
    text(size:15pt,b.body)
    v(5mm)
  }
}
#v(1fr)
#line(length:100%,stroke:2pt+blue)
#strong[#tr("参考版","Reference edition") · #d.lang] #h(1fr) #d.date
#linebreak()
#small(tr("本资料不替代对应型号的安装说明和安全手册。","Not a substitute for model-specific installation and safety instructions."))
#pagebreak()
#let header-label = if d.model != none {manual} else {d.code}
#let footer-label = if d.model != none {d.version} else {"docs.afitbot.com"}
#set page(header:[#small[AFitBot #product #h(1fr) #header-label] #v(2mm) #rule],footer:[#rule #v(2mm) #small[#footer-label #h(1fr) #context counter(page).display("1 / 1",both:true)]])
#set heading(numbering:"1.1.1")
#let indent(level) = (level - 1) * 4mm
#show heading: it => context {
  let n = it.level
  let serial = counter(heading).display("1.1.1")
  block(width:100%,above:(18pt,17pt,12pt).at(n - 1),below:8pt,sticky:true,inset:(left:indent(n)))[
    #set text(size:(21pt,15pt,12pt).at(n - 1),weight:"bold")
    #set par(leading:0.55em)
    #grid(columns:(auto,1fr),gutter:3mm,text(fill:blue,serial),it.body)
  ]
}
#text(size:23pt,weight:"bold")[#tr("目录","Contents")]
#v(6mm)
#context {
  let entries = ()
  for item in query(heading).filter(x=>x.level<=2) {
    let loc = item.location()
    let num = numbering("1.1",..counter(heading).at(loc))
    let pg = loc.page()
    let major = item.level==1
    entries.push((num:num,pg:pg,y:loc.position().y.pt()))
    block(width:100%,below:0pt,above:if major {4pt} else {1pt},inset:(left:if major {3mm} else {9mm},right:3mm,y:3pt),fill:if major {rgb("efedff")} else {white})[
      #set text(size:if major {12pt} else {10.5pt},weight:if major {"bold"} else {"regular"})
      #link(loc,grid(columns:(14mm,1fr,10mm),text(fill:blue,num),item.body,align(right,str(pg))))
    ]
  }
  [#metadata(entries) <indexdata>]
}
#pagebreak(weak:true)
#let body-leading = if d.name=="App" {0.82em} else if en {1.18em} else {1.38em}
#let app-shot(item) = block(width:100%,breakable:false)[
  #set par(leading:0.55em,spacing:2mm)
  #set text(size:10pt)
  #image(item.src,width:100%)

  #text(weight:"bold",fill:blue,item.lead)#item.body.slice(item.lead.len())
]
#let depth = 1
#for (i,b) in d.blocks.enumerate() {
  if b.kind=="pagebreak" {
    pagebreak(weak:true)
  } else if b.kind=="chapter" or b.kind=="article" {
    depth = if b.kind=="chapter" {1} else {2}
    heading(level:depth,b.body)
  } else if b.kind=="section" or b.kind=="label" {
    depth = if d.grouped {3} else if b.kind=="section" or b.atRoot {2} else {3}
    heading(level:depth,b.body)
  } else if b.kind=="steps" {
    block(width:100%,breakable:false,above:9pt,below:12pt,
      grid(columns:(1fr,1fr),column-gutter:6mm,..b.items.map(app-shot)))
  } else if b.kind=="figure" and b.appScreen {
    align(center,block(width:94mm,align(left,app-shot(b))))
  } else if b.kind=="figure" {
    figure(image(b.src,width:100%,height:69mm,fit:"contain"),caption:small(b.body))
  } else if b.kind=="table" {
    let rows=b.rows
    let cols=rows.first().len()
    set text(size:9.5pt)
    table(columns:if cols==2 {(30%,70%)} else {cols},inset:7pt,stroke:0.4pt+linecolor,
      fill:(_,y)=>if y==0 {blue} else if calc.odd(y) {rgb("f8f8fb")},
      table.header(..rows.first().map(x=>text(fill:white,weight:"bold",x))),..rows.slice(1).flatten())
  } else if b.kind=="notice" {
    block(width:100%,inset:10pt,fill:rgb("f8f8fb"),stroke:(left:3pt+rgb(b.color)),b.body)
  } else if b.kind=="video" {
    grid(columns:(28mm,1fr),gutter:6mm,image(b.src,width:28mm),link(b.url,b.body))
  } else {
    // Local paragraph settings prevent headings and tables from inheriting body leading.
    let introduces-steps = d.blocks.at(i+1,default:(kind:"")).kind=="steps"
    block(width:100%,sticky:introduces-steps,inset:(left:indent(depth) + 4mm),above:9pt,below:12pt)[
      #set par(leading:body-leading,spacing:1.25em)
      #h(2em, weak:false)#for part in b.at("parts",default:((text:b.body),)) {
        if "url" in part {link(part.url,text(fill:blue,part.text))} else {part.text}
      }
    ]
  }
}
#v(1fr)
#rule
#small[AFitBot  /  #tr("技术支持","Technical support") #h(1fr) info\@afitbot.com]
