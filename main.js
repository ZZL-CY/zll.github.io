/* ---------- data ---------- */
const arts=[
 {char:'脍',name:'快刀切真鲜',dish:'顺德鱼生',img:'images/dish-yusheng.webp',
  desc:'活水静养、精准放血，鱼肉彻底褪去泥腥。星厨手起刀落，下刀快稳，薄如蝉翼，纹理纤毫毕现，低温增脆锁住爽脆。精选生生鲩鱼，六十天净水吊养、仿生溪流“运动健身”，一鱼一码全程可溯。上桌莹白铺冰盘，佐配料一筷捞起，风生水起。',
  quote:'食不厌精，脍不厌细'},
 {char:'焗',name:'生焗鲜上鲜',dish:'红胡椒焗大黄鱼',img:'images/dish-juyu.webp',
  desc:'无水鲜焗，砂锅聚拢高温，猛火催镬气，红胡椒的辛香与九层塔的异香层层渗入鱼身，高温凝鲜锁汁。甄选闽东大黄鱼，鱼身金黄饱满，肉白若凝脂。揭盖上桌，热气裹香扑面而来。',
  quote:'以焗锁鲜，原味升华'},
 {char:'蒸',name:'驭时出本味',dish:'头菜蒸龙趸',img:'images/dish-longdan.webp',
  desc:'矜贵的龙趸营养丰富，滋粥樓选用鲜活游水龙趸，大厨每日去鳞起肉，厚薄拿捏刚好，甄选精华部位。传承顺德六艺的蒸法，鲜活龙趸搭配滋粥樓晒制的咸香头菜，每一块鱼肉均匀裹上酱汁。夹一箸，细嫩鲜味在舌尖尽情绽放。',
  quote:'蒸时出本味'},
 {char:'焖',name:'一煲和百味',dish:'老姜焖泉水鸭',img:'images/dish-ya.webp',
  desc:'新鲜食材先煎出本味焦香，料头提韵，酱汁入煲，小火慢焖，再大火收汁至浓稠油亮。老姜拍裂煸香，鸭肉翻炒至皮黄出油，加盖慢焖至酥而不烂、入味透彻。揭盖一瞬，是家常里动人的香气。',
  quote:'一煲和味，暖到心底'},
 {char:'炒',name:'猛火出镬气',dish:'爽脆芽菜炒鲮鱼松',img:'images/dish-chaoyu.webp',
  desc:'铁锅赤红，猛火翻卷，高温颠勺间食材快速翻飞。鲮鱼起肉手工剁茸，顺一个方向摔打上劲至鱼胶黏手；配当日新鲜芽菜猛火快炒。一脆一弹，一清一鲜，简单食材被激出纯粹的鲜香。',
  quote:'以火成艺，以鲜动人'},
 {char:'酿',name:'薄酿传家味',dish:'煎酿三宝',img:'images/dish-niang.webp',
  desc:'肉馅精准嵌入瓜椒的肌理，全凭手工薄酿的巧劲。指尖轻拢慢捻，荤素严丝合缝。小火慢煎定其型，大火添镬气增其香。尖椒清鲜微辣，鲮鱼饼与墨鱼饼爽口弹牙。',
  quote:'以手成艺，以味相融'}
];
const dishes=[
 {name:'顺德炭火烧鹅',cat:'dish',badge:'必点招牌',img:'images/dish-goose.webp',desc:'荔枝木入窑，炭火恒温，皮脆肉嫩汁多，出炉只卖三十分钟。'},
 {name:'经典风生水起',cat:'dish',badge:'六艺 · 脍',img:'images/dish-fengsheng.webp',desc:'优选国家一级饮用水源滋养，一鱼一码可溯源的生生鲩，片片鱼生薄如蝉翼、红白肌理，加入罗氏虾、三文鱼等十多种配料，入口冰鲜嫩甜。'},
 {name:'红胡椒焗大黄鱼',cat:'dish',badge:'六艺 · 焗',img:'images/dish-juyu.webp',desc:'闽东大黄鱼，砂锅无水鲜焗，红胡椒与九层塔层层渗香，高温凝鲜锁汁。'},
 {name:'顺德拆鱼羹',cat:'dish',badge:'顺德菜',img:'images/dish-fishsoup.webp',desc:'“一鱼八味”头菜，1 斤鱼起 2 斤汤，加入木耳丝、柠檬丝，料足味鲜。'},
 {name:'三味黄金油条',cat:'tea',badge:'顺德早茶',img:'images/dish-youtiao2.webp',desc:'扁担头、菊花芯、丝瓜络，自然发酵低温醒面，配三色蘸酱。'},
 {name:'老姜焖泉水鸭',cat:'dish',badge:'六艺 · 焖',img:'images/dish-ya.webp',desc:'老姜拍裂煸香，鸭肉煎至皮黄出油，小火慢焖至酥而不烂，大火收汁挂勺。'},
 {name:'头菜蒸龙趸',cat:'dish',badge:'六艺 · 蒸',img:'images/dish-longdan.webp',desc:'鲜活游水龙趸去鳞起肉，配滋粥樓晒制的咸香头菜，传承六艺蒸法，鱼肉细嫩鲜味十足。'},
 {name:'爽脆芽菜炒鲮鱼松',cat:'dish',badge:'六艺 · 炒',img:'images/dish-chaoyu.webp',desc:'鲮鱼手工剁茸摔打上劲，配当日芽菜猛火快炒，一脆一弹，一清一鲜。'},
 {name:'煎酿三宝',cat:'tea',badge:'六艺 · 酿',img:'images/dish-niang.webp',desc:'尖椒、鲮鱼饼、墨鱼饼手工薄酿，小火慢煎定形，大火添镬气增香。'},
 {name:'招牌三杯鸡',cat:'dish',badge:'顺德菜',img:'images/dish-chicken.webp',desc:'放养走地鸡，皮爽肉鲜，秘制三杯酱汁，香气围着锅边转。'},
 {name:'香芋酥皮双奶',cat:'tea',badge:'顺德早茶',img:'images/dish-milk.webp',desc:'顺德水牛奶，层层酥皮高温烘焙，松化香口，奶香四溢。'},
 {name:'粥水火锅',cat:'hotpot',badge:'粥水火锅',img:'images/dish-lao.webp',desc:'水米融洽，柔腻如一，顺德饮食精髓“不鲜不食，越食越鲜”的佼佼者，有米之香却无米之粒，粥水锅涮尽天下可涮之物。'}
];
const stores=[
 {city:'gz',name:'番禺广场总店',open:'2006.11.28',feat:'近 800 餐位 · 34 间包房',addr:'番禺区番禺广场兴泰路 239 号（近 3/18/22 号线番禺广场地铁 E 口）',tel:'020-84620888'},
 {city:'gz',name:'南村万博长隆商圈店',open:'2013.07.26',feat:'1100 餐位 · 50 间主题厅房',addr:'番禺区兴南大道 33 号桥兴商务大厦 2 楼',tel:'020-34691188'},
 {city:'gz',name:'滋粥樓小馆 · IFC 国金天地店',open:'2019.06.01',feat:'珠江新城 · 精致小馆',addr:'天河区珠江西路 5 号广州 IFC 国金天地 4 层 403',tel:'020-83625036'},
 {city:'gy',name:'未来方舟店',open:'2016.01.09',feat:'600 座 · 岭南风情空间',addr:'贵阳市云岩区中天未来方舟 G6 组团 2-7-8',tel:'0851-86709777'},
 {city:'gy',name:'金融城店',open:'2018.12.08',feat:'720 餐位 · 包间与大厅兼备',addr:'贵阳市观山湖区恒大中央公园 E9 幢 4-1 号、5-1 号',tel:'0851-86504777'},
 {city:'gy',name:'滋粥樓尚品 · 荔星店',open:'2023.09.20',feat:'新派精致顺德菜',addr:'贵阳市观山湖区黔灵山路 266 号荔星广场三层 L325 号',tel:'0851-88058777'}
];

/* ---------- six arts wheel ---------- */
const wheelEl=document.getElementById('wheelRing');
const pointer=document.getElementById('wheelPointer');
const core=document.getElementById('wheelCore');
let currentArt=0;
wheelEl.innerHTML=arts.map((a,i)=>`<button class="wheel-node${i===0?' on':''}" data-i="${i}" aria-label="${a.char}"><b>${a.char}</b></button>`).join('');

function layoutWheel(){
  const orbit=document.querySelector('.six-orbit');
  const size=orbit.clientWidth||520;
  const small=size<420;
  const nodeR=small?58:76;
  const R=size/2-nodeR/2-(small?8:12);
  [...wheelEl.children].forEach((n,i)=>{
    n.style.width=n.style.height=nodeR+'px';
    n.style.margin=`${-nodeR/2}px 0 0 ${-nodeR/2}px`;
    const ang=(-90+i*60)*Math.PI/180;
    n.style.transform=`translate(${Math.cos(ang)*R}px,${Math.sin(ang)*R}px)`;
    n.querySelector('b').style.fontSize=(small?27:34)+'px';
  });
  pointer.style.height=R+'px';
  const coreSize=small?148:196;
  core.style.width=core.style.height=coreSize+'px';
  core.style.margin=`${-coreSize/2}px 0 0 ${-coreSize/2}px`;
}

function selectArt(i,animate){
  currentArt=i;
  const a=arts[i];
  const apply=()=>{
    document.getElementById('coreChar').textContent=a.char;
    document.getElementById('coreName').textContent=a.name;
    document.getElementById('coreDish').textContent='代表菜 · '+a.dish;
    document.getElementById('sixCat').textContent='顺德六艺 · '+a.char;
    document.getElementById('sixArtName').textContent=a.name;
    document.getElementById('sixArtDish').textContent='代表菜：'+a.dish;
    document.getElementById('sixDesc').textContent=a.desc;
    document.getElementById('sixQuote').textContent=a.quote;
    document.getElementById('sixWm').textContent=a.char;
    const img=document.getElementById('sixPhoto');
    if(a.img){img.src=a.img;img.style.display='block'}else{img.style.display='none'}
  };
  pointer.style.transform=`rotate(${i*60}deg)`;
  wheelEl.querySelectorAll('.wheel-node').forEach((n,idx)=>n.classList.toggle('on',idx===i));
  if(animate){
    core.classList.add('swap');
    setTimeout(()=>{apply();core.classList.remove('swap')},160);
  } else { apply() }
}

wheelEl.addEventListener('click',e=>{
  const b=e.target.closest('.wheel-node');if(!b)return;
  selectArt(+b.dataset.i,true);
});
let wheelResize;
window.addEventListener('resize',()=>{
  clearTimeout(wheelResize);
  wheelResize=setTimeout(()=>{layoutWheel();pointer.style.transform=`rotate(${currentArt*60}deg)`},150);
});
layoutWheel();
selectArt(0,false);

/* ---------- render ---------- */
const dishGrid=document.getElementById('dishGrid');
dishGrid.innerHTML=dishes.map((d,i)=>`<article class="dish-card reveal delay-${i%4}" data-cat="${d.cat}" data-i="${i}">
  <div class="dish-img"><img src="${d.img}" alt="${d.name}" loading="lazy"><span class="dish-badge">${d.badge}</span></div>
  <div class="dish-body"><div class="dish-name">${d.name}</div><p class="dish-desc">${d.desc}</p></div>
</article>`).join('');
const storeGrid=document.getElementById('storeGrid');
storeGrid.innerHTML=stores.map((s,i)=>`<article class="store-card reveal delay-${i%3}" data-city="${s.city}">
  <div class="store-name">${s.name}</div><div class="store-open">开业于 ${s.open}</div><div class="store-feat">${s.feat}</div><p class="store-addr">${s.addr}</p>
  <a class="store-tel" href="tel:${s.tel.replace(/-/g,'')}">${s.tel}<span>点击拨号 →</span></a>
</article>`).join('');

/* ---------- scroll effects ---------- */
const header=document.getElementById('header'),progress=document.getElementById('progress'),toTop=document.getElementById('toTop'),heroBg=document.getElementById('heroBg');
const sections=[...document.querySelectorAll('section[id]')];
const navLinks=[...document.querySelectorAll('.nav-links a')];
function onScroll(){
  const y=window.scrollY;
  progress.style.width=(y/(document.documentElement.scrollHeight-window.innerHeight)*100)+'%';
  header.classList.toggle('solid',y>60);
  toTop.classList.toggle('show',y>600);
  if(y<window.innerHeight) heroBg.style.transform=`translateY(${y*.22}px) scale(1.06)`;
  let cur='';
  sections.forEach(s=>{if(y>=s.offsetTop-140) cur=s.id});
  navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur));
}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
toTop.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
document.getElementById('menuBtn').onclick=()=>document.getElementById('navLinks').classList.toggle('open');
navLinks.forEach(a=>a.onclick=()=>document.getElementById('navLinks').classList.remove('open'));

/* reveal + counters */
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}
}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
setTimeout(()=>document.querySelectorAll('.reveal:not(.in)').forEach(el=>{
  const r=el.getBoundingClientRect();
  if(r.top<window.innerHeight&&r.bottom>0)el.classList.add('in');
}),1600);
const countIO=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  const el=e.target,target=+el.dataset.count,start=performance.now();
  function step(now){const p=Math.min((now-start)/1200,1);el.firstChild.textContent=Math.round(target*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)}
  requestAnimationFrame(step);countIO.unobserve(el);
}),{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>countIO.observe(el));

/* ---------- dish modal ---------- */
const mask=document.getElementById('modalMask');
dishGrid.addEventListener('click',e=>{
  const card=e.target.closest('.dish-card');if(!card)return;
  const d=dishes[+card.dataset.i];
  document.getElementById('modalImg').style.backgroundImage=`url(${d.img})`;
  document.getElementById('modalTag').textContent=d.badge;
  document.getElementById('modalTitle').textContent=d.name;
  document.getElementById('modalDesc').textContent=d.desc;
  mask.classList.add('open');document.body.style.overflow='hidden';
});
function closeModal(){mask.classList.remove('open');document.body.style.overflow=''}
document.getElementById('modalClose').onclick=closeModal;
mask.onclick=e=>{if(e.target===mask)closeModal()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

/* ---------- goose timer ---------- */
const C=2*Math.PI*102,ring=document.getElementById('ringFg');
ring.style.strokeDasharray=C;ring.style.strokeDashoffset=0;
let left=30*60,timer=null,fast=false;
const num=document.getElementById('timerNum'),state=document.getElementById('timerState');
function paint(){
  const m=String(Math.floor(left/60)).padStart(2,'0'),s=String(left%60).padStart(2,'0');
  num.textContent=m+':'+s;
  ring.style.strokeDashoffset=C*(1-left/(30*60));
  if(left===30*60){state.textContent='等待出炉 · 点下方按钮开始';ring.style.stroke='var(--gold)'}
  else if(left>20*60){state.textContent='黄金赏味期 · 皮最脆，趁热吃';ring.style.stroke='var(--gold-light)'}
  else if(left>10*60){state.textContent='风味正好 · 这一炉还很香';ring.style.stroke='var(--gold)'}
  else if(left>0){state.textContent='最后十分钟 · 别再等啦';ring.style.stroke='#d9803f'}
  else{state.textContent='刚好三十分钟 · 新鲜出炉，趁热吃';ring.style.stroke='var(--gold-light)';clearInterval(timer);timer=null;openFresh()}
}
function start(){
  if(timer)return;
  if(left<=0)left=30*60;
  paint();
  timer=setInterval(()=>{left-=fast?60:1;if(left<0)left=0;paint()},1000);
}
document.getElementById('timerStart').onclick=start;
document.getElementById('timerSpeed').onclick=e=>{fast=!fast;e.target.textContent=fast?'演示加速 ×1':'演示加速 ×60'};
document.getElementById('timerReset').onclick=()=>{clearInterval(timer);timer=null;left=30*60;paint()};
const freshMask=document.getElementById('freshMask');
function openFresh(){freshMask.classList.add('open');document.body.style.overflow='hidden'}
function closeFresh(){freshMask.classList.remove('open');document.body.style.overflow=''}
document.getElementById('freshClose').onclick=closeFresh;
freshMask.onclick=e=>{if(e.target===freshMask)closeFresh()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeFresh()});
document.querySelectorAll('.step').forEach(s=>s.onclick=()=>{document.querySelectorAll('.step').forEach(x=>x.classList.remove('on'));s.classList.add('on')});
paint();

/* ---------- stores ---------- */
document.getElementById('cityTabs').addEventListener('click',e=>{
  const b=e.target.closest('.city-tab');if(!b)return;
  document.querySelectorAll('.city-tab').forEach(x=>x.classList.toggle('on',x===b));
  document.querySelectorAll('.store-card').forEach(c=>c.classList.toggle('hide',b.dataset.city!=='all'&&c.dataset.city!==b.dataset.city));
});
