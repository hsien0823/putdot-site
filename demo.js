/* 官網示範。資料只在這一頁的記憶體裡，不會儲存，也不會送出。 */
{
const zh=document.documentElement.lang.startsWith('zh'),L=(en,tw)=>zh?tw:en;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const same=s=>s.trim().toLowerCase();

// 房間：名稱、在格局圖上占幾欄（一排 12 欄）、櫃子
const rooms=[
 [L('Living room','客廳'),4,[L('TV cabinet','電視櫃'),L('Shoe cabinet','鞋櫃')]],
 [L('Master bedroom','主臥室'),4,[L('Wardrobe','衣櫃'),L('Nightstand','床頭櫃')]],
 [L('Second bedroom','次臥室'),4,[L('Wardrobe','衣櫃'),L('Under the bed','床底')]],
 [L('Kitchen','廚房'),7,[L('Base cabinet','下櫃'),L('Wall cabinet','吊櫃')]],
 [L('Bathroom','浴室'),5,[L('Mirror cabinet','鏡櫃'),L('Shelf','置物架')]],
 [L('Study','書房'),4,[L('Bookcase','書櫃'),L('Desk drawer','書桌抽屜')]],
 [L('Balcony','陽台'),4,[L('Locker','置物櫃'),L('Tool rack','工具架')]],
 [L('Storage room','儲藏室'),4,[L('Shelves','層架'),L('Storage boxes','收納箱')]]
].map(([name,span,cabs])=>({name,span,cabs}));

let id=0;
const add=(icon,name,room,cab,spot='')=>({id:++id,icon,name,room,cab,spot});
const items=[
 add('🔑',L('Spare keys','備用鑰匙'),0,0,L('left drawer','左邊抽屜')),
 add('🩹',L('First aid kit','急救箱'),4,0),
 add('🧥',L('Winter coat','冬季外套'),1,0),
 add('🔌',L('Extension cord','延長線'),7,0,L('second shelf','第二層')),
 add('🔦',L('Flashlight','手電筒'),3,0),
 add('🪛',L('Screwdriver','螺絲起子'),7,1,L('toolbox','工具箱')),
 add('🎧',L('Headphones','耳機'),5,1),
 add('🥽',L('Swim goggles','泳鏡'),6,0)
];
const things=[['🕶️',L('Sunglasses','太陽眼鏡')],['📷',L('Old camera','舊相機')],['🧸',L('Teddy bear','小熊玩偶')],
 ['🔋',L('Spare batteries','備用電池')],['📚',L('Photo albums','相簿')],['✂️',L('Scissors','剪刀')]];
const place=i=>[rooms[i.room].name,rooms[i.room].cabs[i.cab],i.spot].filter(Boolean).join(L(', ','・'));
const find=q=>items.filter(i=>same(i.name+' '+place(i)).includes(same(q)));
const count=n=>zh?`${n} 樣`:n===1?'1 item':`${n} items`;

/* 格局圖：先畫一次，之後只換亮起的房間和圓點，圓點才會滑過去 */
function makePlan(el,tap){
 el.classList.add('plan');
 el.innerHTML=rooms.map((r,n)=>`<button type="button" data-n="${n}" style="grid-column:span ${r.span}">${esc(r.name)}<small></small></button>`).join('')+'<i hidden></i>';
 const dot=el.querySelector('i'),btn=[...el.querySelectorAll('button')];let at=null;
 const move=()=>{dot.hidden=!at;if(!at)return;const b=btn[at.room];
  dot.style.transform=`translate(${b.offsetLeft+b.offsetWidth*(at.cab?.8:.2)}px,${b.offsetTop+b.offsetHeight*.82}px)`};
 el.onclick=e=>{const b=e.target.closest('button');if(b)tap(+b.dataset.n)};
 const ro=new ResizeObserver(move);ro.observe(el);
 return (room,item)=>{at=item||null;btn.forEach((b,n)=>{b.setAttribute('aria-pressed',n===room);
  b.querySelector('small').textContent=count(items.filter(i=>i.room===n).length)});move()};
}

/* ---- 首屏：整間房子的俯視圖，圖面 720 × 600 ---- */
// 每間的範圍 [x,y,寬,高]、名稱位置、兩個櫃子的位置（順序和 rooms 相同）
const spots=[
 [[10,10,300,230],[232,222],[[185,28],[28,206]]],
 [[320,10,200,190],[420,152],[[381,178],[494,37]]],
 [[530,10,180,190],[618,168],[[682,75],[580,122]]],
 [[10,250,210,160],[136,392],[[34,380],[115,270]]],
 [[490,250,220,160],[570,382],[[665,270],[689,365]]],
 [[230,250,250,160],[420,340],[[310,268],[350,381]]],
 [[10,420,300,170],[160,505],[[33,465],[250,571]]],
 [[320,420,390,170],[440,530],[[600,443],[640,540]]]
];
// 家具：a 主體、b 暗面、c 亮面
const R=(x,y,w,h,r=5,c='a')=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const C=(x,y,r,c='a')=>`<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
const P=(d,c='l')=>`<path class="${c}" d="${d}"/>`;
const plant=(x,y,r=17)=>C(x,y,r*.62,'b')+[0,60,120,180,240,300].map(t=>`<ellipse class="g" cx="${x}" cy="${y-r*.62}" rx="${r*.3}" ry="${r*.62}" transform="rotate(${t} ${x} ${y})"/>`).join('');
const bed=(x,y,w,h,n)=>R(x,y,w,h,8,'b')+R(x+4,y+8,w-8,h-12,7,'c')+Array.from({length:n},(_,i)=>R(x+9+i*((w-14)/n),y+13,(w-14)/n-6,24,7,'a')).join('')+R(x+4,y+48,w-8,h-52,7)+P(`M${x+4} ${y+60}H${x+w-4}`);
const art=[
 ()=>R(72,78,176,104,10,'r')+P('M84 88H236V172H84Z')+R(60,14,150,26,4)+P('M110 14V40M160 14V40')+R(92,30,86,5,2,'b')
  +C(160,112,23,'b')+C(158,109,21,'c')+R(84,150,152,46,12,'b')+R(84,150,152,36,12)+R(98,146,60,30,8,'c')+R(162,146,60,30,8,'c')
  +R(16,178,25,54,4)+P('M16 205H41')+plant(282,38),
 ()=>R(346,96,148,42,8,'r')+bed(368,14,104,122,2)+R(478,20,32,32,5)+C(494,36,8,'c')+R(330,20,32,32,5)+R(326,162,112,34,4)+P('M363 162V196M400 162V196'),
 ()=>C(640,104,32,'r')+bed(544,14,72,122,1)+R(660,18,45,116,4)+P('M660 57H705M660 96H705')+C(640,104,9,'c'),
 ()=>R(14,254,38,152,4)+R(54,254,120,28,4)+P('M94 254V282M134 254V282M14 330H52')+R(20,340,26,30,6,'b')+C(27,274,6,'b')+C(41,274,6,'b')+C(27,292,6,'b')+C(41,292,6,'b')
  +[[136,302],[136,370],[102,336],[170,336]].map(([x,y])=>C(x,y,11,'b')).join('')+C(136,336,29)+C(136,336,24,'c'),
 ()=>R(496,256,92,48,16)+R(502,262,80,36,14,'c')+C(570,280,3,'b')+R(630,254,74,30,5)+R(648,259,38,19,9,'c')+R(676,330,28,74,4)+P('M676 354H704M676 380H704')+R(500,348,16,40,5)+`<ellipse class="c" cx="530" cy="368" rx="17" ry="14"/>`+R(596,316,54,30,8,'r'),
 ()=>R(262,298,126,60,10,'r')+R(238,254,146,28,4)+[250,262,274,292,304,322,340,352,366].map((x,i)=>R(x,258,8,20,1,i%3?'c':'b')).join('')+R(246,362,130,42,5)+R(286,368,42,26,3,'c')+C(306,342,16,'b')+C(306,340,13,'c')+plant(460,384,16),
 ()=>P('M10 462H310M10 504H310M10 546H310M85 420V590M160 420V590M235 420V590','t')+R(16,428,34,74,4)+P('M16 465H50')+R(196,556,108,28,4)+P('M232 556V584M268 556V584')+plant(40,562,22)+plant(88,568,16)+plant(284,446,20)+R(196,464,44,48,10,'b')+R(200,464,36,40,9,'c'),
 ()=>R(492,426,210,34,4)+P('M544 426V460M596 426V460M648 426V460')+R(503,433,26,20,3,'c')+R(557,433,26,20,3,'c')+R(660,433,28,20,3,'c')
  +R(588,512,56,56,4)+P('M588 540H644')+R(650,500,50,44,4,'b')+P('M675 500V544')+R(652,550,42,34,4,'c')+R(330,548,64,34,5,'b')+R(336,552,52,26,4)
];
const box=$('#plan');
box.innerHTML=`<svg viewBox="0 0 720 600" aria-hidden="true"><defs><radialGradient id="lamp"><stop offset="0" stop-color="#fff6dd" stop-opacity=".85"/><stop offset="1" stop-color="#fff6dd" stop-opacity="0"/></radialGradient></defs>
 <rect class="wall" width="720" height="600" rx="22"/><rect class="hall" x="320" y="210" width="390" height="30" rx="3"/>
 ${spots.map(([[x,y,w,h]],n)=>`<g class="room" data-n="${n}"><rect class="f" x="${x}" y="${y}" width="${w}" height="${h}" rx="${[0,2,6,7].includes(n)?12:4}"/><ellipse class="lamp" cx="${x+w/2}" cy="${y+h/2}" rx="${w/2}" ry="${h/2}" fill="url(#lamp)"/>${art[n]()}</g>`).join('')}
 <path class="door" d="M310 212v26h10v-26zM462 200v10h40v-10zM622 200v10h36v-10zM176 240v10h32v-10zM420 240v10h42v-10zM596 240v10h28v-10zM120 410v10h46v-10zM400 410v10h46v-10z"/></svg>
 ${spots.map(([[x,y,w,h],[lx,ly]],n)=>`<button type="button" data-n="${n}" style="left:${x/7.2}%;top:${y/6}%;width:${w/7.2}%;height:${h/6}%"><span style="left:${(lx-x)/w*100}%;top:${(ly-y)/h*100}%">${esc(rooms[n].name)}</span></button>`).join('')}<div class="dots"></div><i></i>`;
const pin=box.querySelector('i'),xy=i=>spots[i.room][2][i.cab],pos=([x,y])=>`left:${x/7.2}%;top:${y/6}%`;
function hero(room,item){
 for(const e of box.querySelectorAll('[data-n]')){const on=+e.dataset.n===room;e.classList.toggle('on',on);if(e.tagName==='BUTTON')e.setAttribute('aria-pressed',on)}
 // 小螢幕上靠邊的房間名稱不要跑出去
 const s=room>=0&&box.querySelector(`button[data-n="${room}"] span`);
 if(s){s.style.marginLeft='';const a=s.getBoundingClientRect(),b=box.getBoundingClientRect();s.style.marginLeft=Math.min(0,b.right-4-a.right)+Math.max(0,b.left+4-a.left)+'px'}
 box.querySelector('.dots').innerHTML=items.map(i=>`<b style="${pos(xy(i))}"></b>`).join('');
 pin.hidden=!item;if(item)pin.style.cssText=pos(xy(item));
}
const q=$('#q'),ans=$('#ans');
const showItem=i=>{hero(i.room,i);ans.innerHTML=`<span aria-hidden="true">${i.icon}</span><div><b>${esc(i.name)}</b><p>${esc(place(i))}</p></div>`};
const showRoom=n=>{const l=items.filter(i=>i.room===n);hero(n);
 ans.innerHTML=`<div><b>${esc(rooms[n].name)}</b>${l.length?`<div class="in">${l.map(i=>`<button type="button" data-i="${i.id}">${i.icon} ${esc(i.name)}</button>`).join('')}</div>`
  :`<p>${L('Nothing logged here yet.','這裡還沒有東西。')}</p>`}</div>`};
// 開場自己找幾樣東西給人看，一碰就停
let tour=0;const stop=()=>{clearInterval(tour);tour=0;ans.setAttribute('aria-live','polite')};
box.onclick=e=>{const b=e.target.closest('button');if(b){stop();q.value='';showRoom(+b.dataset.n)}};
ans.onclick=e=>{const b=e.target.closest('[data-i]');if(b){stop();showItem(items.find(i=>i.id==b.dataset.i))}};
const look=()=>{stop();if(!q.value.trim())return;const hit=find(q.value)[0];if(hit)return showItem(hit);hero(-1);
 ans.innerHTML=`<div><b>${L('Not logged yet','還沒記過這樣東西')}</b><p>${L('Try “keys” or “coat”, or <a href="#how">log it in the demo</a>.','試試「鑰匙」或「外套」，或到<a href="#how">下面的示範</a>記一樣。')}</p></div>`};
q.oninput=look;q.onfocus=stop;
$('#find').onsubmit=e=>{e.preventDefault();look();q.blur()};
$('#tries').innerHTML=[2,3,6].map(n=>`<button type="button" data-i="${n}">${esc(items[n].name)}</button>`).join('');
$('#tries').onclick=e=>{const b=e.target.closest('button');if(b){stop();const i=items[b.dataset.i];q.value=i.name;showItem(i)}};
showItem(items[0]);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const order=[2,3,6,0];let k=0;
 tour=setInterval(()=>{if(document.hidden)return;showItem(items[order[k++]]);if(k===order.length)stop()},2800)}

/* ---- 手機示範 ---- */
const app=$('#app'),steps=[...document.querySelectorAll('.guide li')];
let view='log',pick=0,draft=null,cur=items[0],last=null,timer;
const stepOf={log:0,place:1,items:2,detail:3};
const input=(k,label,val,max)=>`<label>${label}<input id="${k}" value="${esc(val)}" maxlength="${max}" autocomplete="off"></label>`;
const card=i=>`<button type="button" data-open="${i.id}"${i===last?' class="new"':''}><span>${i.icon}</span><b>${esc(i.name)}</b><small>${esc(place(i))}</small></button>`;
const screens={
 log:()=>`<h4>${L('Log Items','記錄物品')}</h4><p class="sub">${L('Tap something on the shelf, then the shutter.','點架上的一樣東西，再按快門。')}</p>
  <div class="shelf">${things.map(([i,n],k)=>`<button type="button" data-pick="${k}" aria-label="${esc(n)}" aria-pressed="${k===pick}">${i}</button>`).join('')}</div>
  <button type="button" class="shut" data-do="shoot" aria-label="${L('Take photo','拍照')}"></button>`,
 place:()=>`<div class="pic">${draft.icon}</div>${input('nm',L('What is it?','這是什麼？'),draft.name,40)}
  <b>${L('Where is it?','放在哪裡？')}</b>
  <div class="rooms">${rooms.map((r,n)=>`<button type="button" data-room="${n}" aria-pressed="${n===draft.room}">${esc(r.name)}</button>`).join('')}</div>
  <div class="cabs">${rooms[draft.room].cabs.map((c,n)=>`<button type="button" data-cab="${n}" aria-pressed="${n===draft.cab}">${esc(c)}</button>`).join('')}</div>
  ${input('sp',L('Where inside? (optional)','櫃子裡的哪裡？（可不填）'),draft.spot,40)}
  <button type="button" class="save" data-do="save">${L('Save','儲存')}</button>`,
 items:()=>`<h4>${L('Items','物品')}</h4><input id="s" type="search" placeholder="${L('What are you looking for?','找什麼東西？')}" aria-label="${L('Search items','搜尋物品')}" autocomplete="off" style="flex:none;margin:0"><div class="cards"></div>`,
 detail:()=>`<button type="button" class="back" data-go="items">‹ ${L('Items','物品')}</button><div class="pic">${cur.icon}</div>
  <div><h4>${esc(cur.name)}</h4><p class="sub">${esc(place(cur))}</p></div><div id="mini"></div>
  <button type="button" class="save" data-do="edit">${L('Move / Edit','搬位置／修改')}</button>`,
 home:()=>`<h4>${L('My Home','我的家')}</h4><p class="sub">${L('Tap a room to see what’s inside.','點房間看裡面有什麼。')}</p><div id="mini"></div><div class="list"></div>`
};
const cards=()=>{const s=app.querySelector('#s').value,l=find(s).sort((a,b)=>(b===last)-(a===last));
 const c=app.querySelector('.cards');c.innerHTML=l.map(card).join('')||`<p class="sub" style="grid-column:1/-1">${L('Nothing found. Try another word.','找不到，換個說法試試。')}</p>`};
const ready=()=>{const b=app.querySelector('.save');if(view==='place')b.disabled=draft.cab<0||!draft.name.trim()};
function draw(){
 const tab={log:'log',place:'log',items:'items',detail:'items',home:'home'}[view];
 app.innerHTML=`<div class="scr">${screens[view]()}</div><nav aria-label="${L('Demo tabs','示範分頁')}">${[['home',L('My Home','我的家')],['log',L('Log','記錄')],['items',L('Items','物品')]]
  .map(([k,n])=>`<button type="button" data-go="${k}"${k===tab?' aria-current="page"':''}>${n}</button>`).join('')}</nav>`;
 if(view==='items')cards();
 if(view==='place')ready();
 if(view==='detail')makePlan(app.querySelector('#mini'),n=>{view='home';draw();openRoom(n)})(cur.room,cur);
 if(view==='home'){mini=makePlan(app.querySelector('#mini'),openRoom);mini(-1)}
 if(view in stepOf)steps.forEach((s,n)=>{const on=n===stepOf[view];s.classList.toggle('on',on);s.firstElementChild.setAttribute('aria-expanded',on)});
}
let mini;
function openRoom(n){mini(n);const l=items.filter(i=>i.room===n);
 app.querySelector('.list').innerHTML=l.map(i=>`<button type="button" data-open="${i.id}"><span>${i.icon}</span><div><b>${esc(i.name)}</b><small>${esc(rooms[n].cabs[i.cab])}</small></div></button>`).join('')||`<p class="sub">${L('Nothing logged here yet.','這裡還沒有東西。')}</p>`}
const newDraft=()=>({icon:things[pick][0],name:things[pick][1],room:0,cab:-1,spot:'',old:null});
function toast(t){clearTimeout(timer);app.querySelector('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;app.append(d);timer=setTimeout(()=>d.remove(),3200)}
const go=v=>{view=v;draw()};
// 重畫會換掉被按的按鈕，把鍵盤焦點放回同一顆
const keep=(sel,x)=>{const old=app.querySelector('.rooms')?.scrollLeft,top=app.querySelector('.scr').scrollTop;draw();
 app.querySelector('.scr').scrollTop=top;const r=app.querySelector('.rooms');if(r)r.scrollLeft=x??old;app.querySelector(sel)?.focus({preventScroll:true})};
app.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.go)go(d.go);
 else if(d.open){cur=items.find(i=>i.id==d.open);go('detail')}
 else if(d.pick){pick=+d.pick;keep(`[data-pick="${pick}"]`)}
 else if(d.room){draft.room=+d.room;draft.cab=-1;keep(`[data-room="${d.room}"]`)}
 else if(d.cab){draft.cab=+d.cab;keep(`[data-cab="${d.cab}"]`)}
 else if(d.do==='shoot'){draft=newDraft();go('place');app.classList.remove('flash');void app.offsetWidth;app.classList.add('flash')}
 else if(d.do==='edit'){draft={...cur,old:cur};go('place')}
 else if(d.do==='save'){
  const {old,...v}=draft;v.name=v.name.trim();v.spot=v.spot.trim();
  if(old){Object.assign(old,v);last=old;cur=old;go('detail');toast(L('Moved. The floor plan is updated.','改好了，格局圖也更新了。'))}
  else{last=add(v.icon,v.name,v.room,v.cab,v.spot);items.push(last);cur=last;go('items');toast(L(`Saved. Try searching for “${v.name}”.`,`記好了，搜尋「${v.name}」看看。`))}
  stop();showItem(last);q.value='';
 }};
app.oninput=e=>{if(e.target.id==='s')cards();if(e.target.id==='nm'){draft.name=e.target.value;ready()}if(e.target.id==='sp')draft.spot=e.target.value};
app.onkeydown=e=>{if(e.key==='Enter'&&e.target.matches('input'))e.target.blur()};
steps.forEach((s,n)=>s.firstElementChild.onclick=()=>{if(n===1&&!draft)draft=newDraft();if(n===1&&draft.old)draft=newDraft();go(['log','place','items','detail'][n])});
draw();
}
