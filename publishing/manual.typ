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
#logo #h(1fr) #small(d.code)
#v(22mm)
#text(size:54pt,weight:"bold",font:("Outfit",)+family)[#d.name]
#v(3mm)
#text(size:21pt,fill:blue,weight:"bold")[#tr("产品资料与常见问题","Product guide & support")]
#v(10mm)
#image(d.cover,width:100%,height:107mm,fit:"contain")
#v(1fr)
#line(length:100%,stroke:2pt+blue)
#strong[#tr("参考版","Reference edition") · #d.lang] #h(1fr) #d.date
#small(tr("本资料不替代对应型号的安装说明和安全手册。","Not a substitute for model-specific installation and safety instructions."))
#pagebreak()
#set page(header:[#small[AFitBot  /  #d.name #h(1fr) #d.code] #v(2mm) #rule],footer:[#rule #v(2mm) #small[docs.afitbot.com #h(1fr) #context counter(page).display("1 / 1",both:true)]])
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
    block(width:100%,below:0pt,above:if major {7pt} else {1pt},inset:(left:if major {3mm} else {9mm},right:3mm,y:7pt),fill:if major {rgb("efedff")} else {white})[
      #set text(size:if major {12pt} else {10.5pt},weight:if major {"bold"} else {"regular"})
      #grid(columns:(14mm,1fr,10mm),text(fill:blue,num),item.body,align(right,str(pg)))
    ]
  }
  [#metadata(entries) <indexdata>]
}
#pagebreak(weak:true)
#let body-leading = if en {1.18em} else {1.38em}
#let depth = 1
#for b in d.blocks {
  if b.kind=="chapter" {
    pagebreak(weak:true)
    depth = 1
    heading(level:1,b.body)
  } else if b.kind=="section" or b.kind=="label" {
    depth = if b.kind=="section" or b.atRoot {2} else {3}
    heading(level:depth,b.body)
  }
  else if b.kind=="figure" {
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
    block(width:100%,inset:(left:indent(depth) + 4mm),above:9pt,below:12pt)[
      #set par(leading:body-leading,spacing:1.25em)
      #h(2em, weak:false)#b.body
    ]
  }
}
#v(1fr)
#rule
#small[AFitBot  /  #tr("技术支持","Technical support") #h(1fr) info\@afitbot.com]
