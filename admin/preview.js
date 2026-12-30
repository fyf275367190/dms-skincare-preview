const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function render(path){
 const d=JSON.parse(JSON.stringify(data),(k,v)=>typeof v==='string'?esc(v):v)
 const group=d.栏目, url=(i,j)=>'./preview.html?page=/read/'+i+'/'+j
 const [,i,j]=path.match(/^\/read\/(\d+)\/(\d+)$/)||[]
 const article=group[i]?.词条[j]
 if(path!=='/'&&!article)return
 const logo='<a href="./preview.html" class="logo"><strong>'+d.标识+'</strong><span>'+d.品牌+'<small>'+d.副标+'</small></span></a>'
 const phone='<a class="phone" href="tel:'+d.电话+'"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-4 1Q5 18 3 7q-1-4 1-4Z"/></svg>'+d.电话+'</a>'
 const heading=(en,cn)=>'<div class="label">'+en+'</div><h2>'+cn+'</h2>'
 return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${article?article.标题+' | ':''}${d.品牌} · ${d.副标} | 昆山皮肤管理</title><meta name="description" content="${article?.正文||d.介绍}"><link rel="stylesheet" href="../style.css">
<header><div class="wrap">${logo}<nav>${['首页','护理特色','关于我们','护理项目','门店环境','联系我们'].map((n,i)=>`<a href="./preview.html${['','#features','#about','#beauty','#space','#contact'][i]}">${n}</a>`).join('')}</nav>${phone}<button aria-label="展开导航" onclick="document.querySelector('nav').classList.toggle('open')">☰</button></div></header>
${article?`<main class="wrap split detail ${i==='4'?'poster':''}"><div><a href="./preview.html#directory">首页　/　${group[i].名称}</a><h1>${article.标题}</h1><p>${article.正文}</p><a class="btn" href="#contact">联系门店　→</a></div><img src="${article.图片}" alt="${article.标题}"></main>`:`
<section class="hero">
${d.轮播.map((a,i)=>`<div class="slide ${i?'':'active'}"><img src="${a.图片}" alt="${a.标题}"><div class="wrap"><div class="label">${d.标识} SKINCARE LAB</div><h1>${a.标题}</h1><div class="sub">${a.说明}</div><a href="#beauty" class="btn">探索护理项目 <span>⟶</span></a></div></div>`).join('')}
<div class="wrap controls"><div id="counter"></div><button id="play"></button><button aria-label="上一张" onclick="show(-1)">←</button><button aria-label="下一张" onclick="show(1)">→</button></div></section>
<section class="wrap" id="features">
<div class="featurepic"><img loading="lazy" src="${d.特色配图}" alt="门店护理实拍"></div>
<div>${heading('OUR APPROACH',group[5].名称)}
${group[5].词条.map((a,j)=>`<a class="point" href="${url(5,j)}"><span>${j===0?'1':String(j+1).padStart(2,'0')}</span><div><h3>${a.标题}</h3><p>${a.正文}</p></div><span>↗</span></a>`).join('')}</div></section>
<section class="wrap split" id="about"><div>${heading('ABOUT US',d.介绍标题)}<p>${d.介绍}</p><a class="more" href="./preview.html?page=/read/0/0">品牌故事　⟶</a> <a class="more" href="./preview.html?page=/read/0/5">跨城到店　⟶</a><p>${d.服务人群简介}</p><a href="./preview.html?page=/read/0/1" class="more">服务人群　⟶</a></div><img src="${d.介绍图片}" alt="门店前台"></section>
<section id="care"><div class="wrap">${heading('SKIN CONCERNS',group[1].名称)}<p>以下为常见肌肤困扰，门店提供日常美容护理，疾病诊疗请咨询皮肤科医生。</p><a class="more" href="#beauty">查看${group[4].名称} ↓</a><div class="grid">${group[1].词条.map((a,j)=>`<a href="${url(1,j)}"><img loading="lazy" src="${a.图片}" alt="${a.标题}"><b>↗</b>${a.标题}</a>`).join('')}</div></div></section>
<section id="beauty" class="wrap">${heading('SKIN CARE',group[4].名称)}<div class="grid posters">${group[4].词条.map((a,j)=>`<a href="${url(4,j)}"><img loading="lazy" src="${a.图片}" alt="${a.标题}"><b>↗</b>${a.标题}</a>`).join('')}</div></section>
<section id="gallery" class="wrap"><div class="gallery">${d.品牌图集.map(a=>`<button onclick="zoom(this)" aria-label="放大${a.标题}"><img loading="lazy" src="${a.图片}" alt="${a.标题}"></button>`).join('')}</div></section>
<section id="service"><div class="wrap">${heading('OUR SERVICE','服务细节')}<div class="services">${d.服务细节.map(a=>`<div><h3>${a.标题}</h3><p>${a.正文}</p></div>`).join('')}</div><div class="partner">${heading('PARTNERS','合作品牌与仪器')}<p>${d.合作介绍}</p></div></div></section>
<section id="space" class="wrap">${heading('OUR SPACE','门店环境')}<div class="grid">${d.环境.map(a=>`<button onclick="zoom(this)"><img loading="lazy" src="${a.图片}" alt="${a.标题}">${a.标题}</button>`).join('')}</div></section>`}
<section id="contact"><div class="wrap">${heading('CONTACT US','联系我们')}<div>${phone}<p>微信号　${d.微信号}<br>营业时间　${d.营业时间}<br>${d.地址}</p></div><button onclick="zoom(this)"><img src="${d.微信}" alt="微信二维码">扫码咨询纪院长</button></div></section>
<footer class="wrap" id="directory">${group.map((g,i)=>`<div><h3>${g.名称}</h3>${g.词条.map((a,j)=>`<a href="${url(i,j)}">${a.标题}</a>`).join('')}${i===0?'<a href="#contact">联系我们</a>':''}</div>`).join('')}</footer>
<dialog onclick="this.close()"><img alt="大图"><br>点击关闭</dialog>
<script>
const slides=[...document.querySelectorAll('.slide')], play=document.querySelector('#play')
let index=0,timer,paused=false
function schedule(){
 clearTimeout(timer)
 if(slides.length>1&&!paused&&!document.hidden)timer=setTimeout(()=>show(1),5000)
}
function show(n){
 index=(index+n+slides.length)%slides.length
 slides.forEach((s,i)=>s.classList.toggle('active',index===i))
 const num=n=>String(n).padStart(2,'0')
 document.querySelector('#counter').innerHTML=num(index+1)+'<i><em style="width:'+100/slides.length+'%;left:'+index*100/slides.length+'%"></em></i>'+num(slides.length)
 play.textContent=paused?'▶':'Ⅱ'
 play.title=paused?'自动播放':'暂停轮播'
 play.setAttribute('aria-label',play.title)
 schedule()
}
if(slides.length>1){
 play.onclick=()=>{paused=!paused;show(0)}
 document.addEventListener('visibilitychange',schedule)
 show(0)
}else if(play)play.parentElement.remove()
function zoom(b){let m=document.querySelector('dialog');m.querySelector('img').src=b.querySelector('img').src;m.showModal()}
const nav=document.querySelector('nav');nav.onclick=()=>nav.classList.remove('open')
function mark(){for(let a of nav.children)a.classList.toggle('current',a.href===location.href)}
mark();window.onhashchange=mark
</script></html>`
}

let data
store().then(v=>{
 data=v
 const page=new URLSearchParams(location.search).get('page')
 const html=render(page||'/')||render('/')
 document.open()
 document.write(html.replace('</body>','<a href="./" style="position:fixed;z-index:8;bottom:12px;right:12px;background:#672534;color:white;padding:7px 13px;border-radius:6px;font-size:13px">验收预览 · 返回后台</a></body>'))
 document.close()
 window.addEventListener('storage',e=>{if(e.key==='dms-draft-v3')location.reload()})
 if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())
}).catch(()=>document.body.textContent='预览加载失败，请允许浏览器保存网站数据。')
