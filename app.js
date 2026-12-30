'use strict';
const $=(s,r=document)=>r.querySelector(s),app=$('#app'),L=()=>UNITS.flatMap(u=>u.lessons);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const KEY='mingli1';let S={done:{},srs:{},wrong:{}};
const merge=o=>{for(const k of['done','srs','wrong'])if(o&&o[k]&&typeof o[k]==='object')S[k]=o[k];if(o&&o.last)S.last=String(o.last);if(o&&/^u\d+$/.test(o.deck))S.deck=o.deck};
try{merge(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const today=()=>{const d=new Date;return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const rnd=n=>Math.floor(Math.random()*n),shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const table=(h,r)=>`<div class="scroll"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(x=>`<tr>${x.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const wx=(c,w)=>`<span class="${CLS[WX[w]]}">${c}</span>`,gc=i=>wx(G[i],gw(i)),zc=i=>wx(Z[i],ZW[i]);

/* ---------- 圖與表 ---------- */
const pt=(i,r)=>{const a=(i*30+75)*Math.PI/180;return[200+r*Math.cos(a),200+r*Math.sin(a)]};
function wheel(el,mode,sel){
  const R=REL[mode],on=new Set,hit=R.p.map((p,i)=>i).filter(i=>sel==null||R.p[i].includes(sel));hit.forEach(i=>R.p[i].forEach(x=>on.add(x)));
  const lines=hit.map(i=>{const p=R.p[i].map(x=>pt(x,122).map(n=>n.toFixed(1)).join());return p.length>1?`<polygon points="${p.join(' ')}" fill="${p.length>2?'var(--fred)':'none'}" fill-opacity=".13" stroke="var(--fred)" stroke-width="4" stroke-linejoin="round"/>`:`<circle cx="${pt(R.p[i][0],122)[0]}" cy="${pt(R.p[i][0],122)[1]}" r="9" fill="var(--fred)"/>`}).join('');
  el.innerHTML=`<svg viewBox="0 0 400 400" role="group" aria-label="十二地支圓盤"><circle cx="200" cy="200" r="196" fill="var(--fred)"/><circle cx="200" cy="200" r="189" fill="var(--disc)"/><circle cx="200" cy="200" r="130" fill="none" stroke="var(--fred)" stroke-width="2"/>${lines}${Z.map((z,i)=>{const[x,y]=pt(i,159);return`<g data-a="wz" data-i="${i}" role="button" tabindex="0" aria-label="${z}"><circle cx="${x}" cy="${y}" r="27" fill="${on.has(i)&&sel!=null?'var(--fred)':'var(--bg)'}" stroke="var(--fred)" stroke-width="${i===sel?5:1.5}"/><text x="${x}" y="${y+9}" text-anchor="middle" font-size="27" font-weight="700" fill="${on.has(i)&&sel!=null?'light-dark(#fff,#5a0d04)':`var(--${WX[ZW[i]]})`}">${z}</text></g>`}).join('')}</svg><div class="chips">${Object.keys(REL).map(k=>`<button data-a="wm" data-m="${k}" aria-pressed="${k===mode}">${k}</button>`).join('')}</div><output>${sel==null?'點一個地支，看它和誰有關係。':hit.length?hit.map(i=>R.p[i].map(x=>Z[x]).join('')+' '+(R.n[i]||mode)).join('、'):Z[sel]+' 沒有這種關係'}</output>`;
  el.dataset.m=mode;el.dataset.s=sel??'';
}
function palace(el,c,dir,hit){
  const v=p=>((c-1+dir*(p-5)+18)%9)+1;
  el.innerHTML=`<div class="nine">${PAL.map(p=>`<div class="${p===hit?'hit':''}"><b>${v(p)}</b>${PN[p]}</div>`).join('')}</div><p style="margin:10px 0 0">入中的數字</p><div class="chips">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-a="pc" data-n="${n}" aria-pressed="${n===c}">${n}</button>`).join('')}</div><div class="chips"><button data-a="pd" data-n="1" aria-pressed="${dir>0}">順飛</button><button data-a="pd" data-n="-1" aria-pressed="${dir<0}">逆飛</button><button data-a="pp">播放路線</button></div>`;
  el.dataset.c=c;el.dataset.d=dir;
}
function five(el,me){
  const P=i=>{const a=(i*72-90)*Math.PI/180;return[170+120*Math.cos(a),160+120*Math.sin(a)]},rel=['同我','我生','我剋','剋我','生我'];
  const arr=(a,b,d)=>{const[x,y]=P(a),[u,v]=P(b),l=Math.hypot(u-x,v-y),k=34/l;return`<line x1="${x+(u-x)*k}" y1="${y+(v-y)*k}" x2="${u-(u-x)*(k+.03)}" y2="${v-(v-y)*(k+.03)}" stroke="var(--${d?'dim':'red'})" stroke-width="${d?2:4}" ${d?'stroke-dasharray="5 5"':''} marker-end="url(#${d?'ad':'ar'})"/>`};
  const mk=(id,c)=>`<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="${id==='ad'?7:4.5}" markerHeight="${id==='ad'?7:4.5}" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--${c})"/></marker>`;
  el.innerHTML=`<svg viewBox="0 0 340 312" role="group" aria-label="五行生剋圖"><defs>${mk('ar','red')}${mk('ad','dim')}</defs>${[0,1,2,3,4].map(i=>arr(i,(i+1)%5)+arr(i,(i+2)%5,1)).join('')}${WX.map((w,i)=>{const[x,y]=P(i);return`<g data-a="fv" data-i="${i}" role="button" tabindex="0" aria-label="${w}"><circle cx="${x}" cy="${y}" r="31" fill="var(--${w})" stroke="var(--ink)" stroke-width="${i===me?4:0}"/><text x="${x}" y="${y}" text-anchor="middle" font-size="22" font-weight="700" fill="var(--bg)">${w}</text><text x="${x}" y="${y+19}" text-anchor="middle" font-size="14" fill="var(--bg)">${rel[(i-me+5)%5]}</text></g>`}).join('')}</svg><output>實線相生，虛線相剋。點一個五行，以它為「我」。</output>`;
}
// 左手掌：四指各三節加指尖，十二支定位
const PPOS={2:[0,3],3:[0,2],4:[0,1],5:[0,0],6:[1,0],7:[2,0],8:[3,0],9:[3,1],10:[3,2],11:[3,3],0:[2,3],1:[1,3]};
function palm(el,ask,ans){
  const top=[34,8,20,52];
  el.innerHTML=`<svg viewBox="0 0 340 400" role="group" aria-label="左手掌地支定位"><path d="M78 262 C40 250 22 214 14 190 C4 168 30 156 42 178 C54 200 66 214 78 218 Z M74 232 H322 V330 C322 372 290 396 240 396 H160 C112 396 74 350 74 300 Z" fill="var(--disc)"/>${[0,1,2,3].map(f=>`<rect x="${78+f*62}" y="${top[f]}" width="56" height="${270-top[f]}" rx="27" fill="var(--disc)"/>`).join('')}${Z.map((z,i)=>{const[f,r]=PPOS[i],h=(246-top[f]-30)/3,x=106+f*62,y=top[f]+30+r*h;const show=ask==null||i===ans||(ans!=null&&i===ask);return`<g data-a="pz" data-i="${i}" role="button" tabindex="0" aria-label="${show?z:'指節'}"><circle cx="${x}" cy="${y}" r="23" fill="${ask!=null&&ans!=null&&i===ask?'var(--木)':i===ans?'var(--red)':'var(--bg)'}" stroke="var(--red)" stroke-width="1.5"/><text x="${x}" y="${y+8}" text-anchor="middle" font-size="22" font-weight="700" fill="${ans!=null&&(i===ask||i===ans)?'var(--bg)':'var(--ink)'}">${show?z:''}</text></g>`}).join('')}<text x="198" y="330" text-anchor="middle" font-size="18" fill="var(--ink)">左手掌心朝自己</text></svg><output>${ask==null?'從無名指根的子開始，順時針走一圈。':ans==null?`<b class="big">「${Z[ask]}」在哪裡？</b>`:ans===ask?'答對了。':`「${Z[ask]}」在綠色的位置。`}</output><div class="row"><button class="btn" data-a="pq">${ask==null?'遮住，考我':'下一題'}</button>${ask==null?'':'<button class="btn two" data-a="ps">顯示全部</button>'}</div>`;
  el.dataset.q=ask??'';el.dataset.d=ans??'';
}
const DR={hu:['五虎遁',()=>{const y=rnd(10),m=rnd(12);return[`${G[y]}年的${Z[(m+2)%12]}月，天干是？`,G[huG(y,m)],G,`${G[y]}年起${G[huG(y,0)]}寅，數到${Z[(m+2)%12]}是${G[huG(y,m)]}。`]}],
shu:['五鼠遁',()=>{const d=rnd(10),h=rnd(12);return[`${G[d]}日的${Z[h]}時，天干是？`,G[shuG(d,h)],G,`${G[d]}日起${G[shuG(d,0)]}子，數到${Z[h]}是${G[shuG(d,h)]}。`]}],
shen:['十神',()=>{const a=rnd(10),b=rnd(10);return[`${G[a]}日主見${G[b]}，是什麼十神？`,shen(a,b),SS,`${G[a]}屬${WX[gw(a)]}，${G[b]}屬${WX[gw(b)]}，陰陽${(a^b)&1?'不同':'相同'}。`]}],
ju:['奇門定局',()=>{const j=JU[rnd(24)],d=rnd(60),y=yuan(d),n='上中下'[y],f=JZ(d-d%5);return[`${j[0]}後的${JZ(d)}日，用幾局？`,String(j[2+y]),[1,2,3,4,5,6,7,8,9].map(String),`符頭${f}，${n}元。${j[0]}${j.slice(2).join('、')}，${j[1]>0?'陽':'陰'}遁${j[2+y]}局。`]}],
di:['奇門地盤',()=>{const y=rnd(2),j=1+rnd(9),i=1+rnd(8),p=n9(j+(y?1:-1)*i);return[`${y?'陽':'陰'}遁${j}局，${QD[i]}在幾宮？`,String(p),[1,2,3,4,5,6,7,8,9].map(String),`從${j}宮起戊，${y?'遞增':'遞減'}數：${QD.slice(0,i+1).map((g,k)=>g+n9(j+(y?1:-1)*k)).join('、')}。`]}],
rel:['沖合害',()=>{const k=['六合','六沖','六害'][rnd(3)],p=REL[k].p[rnd(6)],s=rnd(2);return[`和${Z[p[s]]}${k}的是？`,Z[p[1-s]],Z,`${Z[p[0]]}${Z[p[1]]}${k}。`]}]};
function drill(el,k){const[q,a,o,w]=DR[k][1]();el.dataset.k=k;el.dataset.ok=a;el.dataset.w=w;el.innerHTML=`<p class="big" style="margin:0"><b>${q}</b></p><div class="chips">${o.map(x=>`<button data-a="da" data-v="${x}">${x}</button>`).join('')}</div><output>隨機練習，答完可以一直換題。</output>`}

const gan=()=>`<div class="gua">${GK.map(k=>`<div><span class="yao">${[2,1,0].map(i=>`<i class="${GUA[k][i]?'':'y'}"></i>`).join('')}</span><b class="kai">${k}</b><small>${GUA[k][3]}，${GUA[k][4]}</small></div>`).join('')}</div>`;
const FIG={five:e=>five(e,0),wheel:(e,a)=>wheel(e,a||'六合'),palace:e=>palace(e,5,1),palm:e=>palm(e),drill:(e,a)=>drill(e,a),qimen:(e,a)=>qm(e,a==='tool'?'陽1庚午':a),keying:e=>keying(e,'戊'),menke:e=>menke(e,'休'),liuyao:(e,a)=>a==='tool'?lytool(e):lyfig(e,a),gong9:e=>gong9(e,'base'),sym:e=>symc(e,'門'),zeshi:e=>zs(e,'陽1生'),gua:e=>e.innerHTML=gan(),
luoshu:e=>e.innerHTML=`<div class="nine">${PAL.map(p=>`<div><b>${p}</b>${PN[p]}</div>`).join('')}</div>`,
pan:e=>e.innerHTML=`<div class="pill">${[['時',6,6],['日',0,0],['月',0,0],['年',9,3]].map(([n,g,z])=>`<div><small>${n}柱</small><b class="kai">${gc(g)}<br>${zc(z)}</b></div>`).join('')}</div><output>由右至左是年、月、日、時</output>`};
const TAB={jiazi:()=>table(['旬','十組干支','空亡'],[0,1,2,3,4,5].map(x=>[JZ(x*10),[...Array(10)].map((_,i)=>JZ(x*10+i)).join('　'),Z[(10-2*x+12)%12]+Z[(11-2*x+12)%12]])),
nayin:()=>table(['干支','納音','干支','納音'],[...Array(15)].map((_,i)=>[i,i+15].flatMap(j=>[JZ(j*2)+' '+JZ(j*2+1),wx(NY[j],WX.indexOf(NY[j][2]))]))),
bagong:()=>table(['宮','本宮','一世','二世','三世','四世','五世','遊魂','歸魂'],[...'乾坎艮震巽離坤兌'].map(k=>[k,...gong(k)])),
shishen:()=>table(['日主',...G],G.map((g,i)=>[gc(i),...G.map((_,j)=>shen(i,j))])),
jieqi:()=>table(['月','節（月初）','中氣（月中）'],JQ),
mengong:()=>table(['門',...QR.map(p=>PN[p][0]+p)],MO.map(m=>[m,...QR.map(p=>{const t=mengong(m,p);return/[迫墓]/.test(t)?`<span class="bad">${t}</span>`:t})])),
ju:()=>table(['節氣','遁','上元','中元','下元'],JU.map(([j,y,...a])=>[j,y>0?'陽':'陰',...a]))};

/* ---------- 奇門 ---------- */
const QC=c=>/休|生門|開門|值符|太陰|六合|九天|天輔|天心|天任|天禽|[乙丙丁戊]/.test(c)?'good':/白虎|天蓬|天芮|死門|庚/.test(c)?'bad':'',qs=c=>`<span class="${QC(c)}">${c}</span>`;
// 參數：陽1庚午，後面可加 /地、/天、/門、/神 只看一層
function qm(el,a,sel){
  const[v,ly='全']=a.split('/'),yang=v[0]==='陽',ju=+v[1],h=[...Array(60).keys()].find(i=>JZ(i)===v.slice(2)),q=qimen(yang,ju,h),on=x=>ly==='全'||ly===x,tool=el.dataset.x==='tool';
  const cell=p=>{if(p===5)return`<div class="mid"><b>${yang?'陽':'陰'}遁${'一二三四五六七八九'[ju-1]}局</b><span>${v.slice(2)}時</span><small>值符 ${q.fu}<br>值使 ${q.shi}</small></div>`;const c=q.P[p];
    return`<button data-a="qp" data-p="${p}" aria-pressed="${p===sel}"><small>${PN[p][0]}${p}${q.kongP.includes(p)?' 空':''}${q.maP===p?' 馬':''}</small><span>${on('神')?qs(c.shen):'&nbsp;'}</span><span>${on('天')?qs(c.xing)+' '+c.tian.map(qs).join(''):'&nbsp;'}</span><span>${on('門')?qs(c.men):''} ${on('地')?c.di.map(qs).join(''):'&nbsp;'}</span></button>`};
  const say=p=>{const c=q.P[p];return`<b>${PN[p][0]}宮（${PN[p].slice(1)}）</b><br>${c.tian.flatMap(t=>c.di.map(d=>{const k=KM[t+d];return`${t}加${d}：${k[0]}，${k[2]}`})).join('<br>')}<br>${c.men[0]}加${QM[p][0]}：${MK[c.men[0]+QM[p][0]][1]}<br>${qnote(q,p).join('、')}`};
  const op=(n,l,c)=>`<select data-q="${n}" aria-label="${l}">${c}</select>`,o=(x,s,t=x)=>`<option value="${x}" ${x===s?'selected':''}>${t}</option>`;
  el.innerHTML=(tool?`<div class="qsel">${op('y','陰陽遁',['陽','陰'].map(x=>o(x,v[0],x+'遁')).join(''))}${op('j','局數',[1,2,3,4,5,6,7,8,9].map(x=>o(x,ju,x+' 局')).join(''))}${op('h','時辰干支',[...Array(60)].map((_,i)=>o(JZ(i),v.slice(2),JZ(i)+'時')).join(''))}</div>`:'')+`<div class="qm">${PAL.map(cell).join('')}</div><div class="chips">${['全','地','天','門','神'].map(x=>`<button data-a="ql" data-l="${x}" aria-pressed="${x===ly}">${x==='全'?'全部':(x==='門'?'人':x)+'盤'}</button>`).join('')}</div><output>${sel?say(sel):'點一宮，看格局和檢查結果。紅字為吉，藍字為大凶。'}</output>`;
  el.dataset.v=v+'/'+ly;el.dataset.p=sel||'';
}
function keying(el,a){el.innerHTML=`<p style="margin:0">天盤干</p><div class="chips">${KO.map(g=>`<button data-a="ky" data-g="${g}" aria-pressed="${g===a}">${g}</button>`).join('')}</div>${table(['組合','格名','吉凶','意思'],KO.map(d=>{const k=KM[a+d];return[a+'加'+d,k[0],`<span class="${{吉:'good',凶:'bad'}[k[1]]||''}">${k[1]}</span>`,k[2]]}))}`}

const YC=v=>`<span class="${{吉:'good',凶:'bad'}[v]||''}">${v}</span>`;
function menke(el,a){el.innerHTML=`<p style="margin:0">落宮的門</p><div class="chips">${MO.map(g=>`<button data-a="mk" data-g="${g}" aria-pressed="${g===a}">${g}</button>`).join('')}</div>${table(['加在哪個門的本宮','吉凶','意思'],MO.map(d=>[a+'加'+d,YC(MK[a+d][0]),MK[a+d][1]]))}${table(['加三奇六儀','吉凶','意思'],KO.map(d=>[a+'加'+d,YC(MK[a+d][0]),MK[a+d][1]]))}`}
function symc(el,g,n){const D=SY[g],k=D[n]?n:Object.keys(D)[0],u=g==='門'?'門':'';el.innerHTML=`<div class="chips">${Object.keys(SY).map(x=>`<button data-a="sg" data-g="${x}" aria-pressed="${x===g}">${{門:'八門',星:'九星',神:'八神',干:'天干'}[x]}</button>`).join('')}</div><div class="chips">${Object.keys(D).map(x=>`<button data-a="sn" data-n="${x}" aria-pressed="${x===k}">${x}${u}</button>`).join('')}</div>${table([k+u,''],SF.map((f,i)=>[f,f==='吉凶'?YC(D[k][i]):D[k][i]]))}`;el.dataset.g=g}
function gong9(el,m){const GU={1:'坎',2:'坤',3:'震',4:'巽',5:'中',6:'乾',7:'兌',8:'艮',9:'離'},WXP={1:'水',2:'土',3:'木',4:'木',5:'土',6:'金',7:'金',8:'土',9:'火'},xy=p=>{const i=PAL.indexOf(p);return[i%3*100+50,(i/3|0)*100+50]};
  const M={base:['宮位',[],'每一宮的數、卦、方位、五行。顏色就是五行。'],fei:['照數字飛',[1,2,3,4,5,6,7,8,9],'1→2→3⋯⋯→9，會穿過中宮。布地盤、值使走宮都用這條。'],zhuan:['照外圈轉',[1,8,3,4,9,2,7,6,1],'1→8→3→4→9→2→7→6，順時針繞一圈，不經過中宮。轉星、門、神都用這條。'],dui:['對宮',[],'對宮兩數相加是 10：1和9、2和8、3和7、4和6。']};
  const pts=M[m][1].map(xy),path=pts.length?`<polyline points="${pts.map(q=>q.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="${m==='zhuan'?'0':'7 5'}" marker-mid="url(#ar)" marker-end="url(#ar)" opacity=".6"/>`:'',
  dui=m==='dui'?[[1,9],[2,8],[3,7],[4,6]].map(([a,b])=>{const[p,q]=[xy(a),xy(b)];return`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="currentColor" stroke-width="2.5" opacity=".45"/>`}).join(''):'',
  step=m==='fei'||m==='zhuan'?p=>{const k=M[m][1].indexOf(p);return k<0?'':`<circle cx="${xy(p)[0]+33}" cy="${xy(p)[1]-33}" r="12" fill="var(--red)"/><text x="${xy(p)[0]+33}" y="${xy(p)[1]-28}" text-anchor="middle" font-size="14" fill="var(--on)" font-weight="700">${k+1}</text>`}:()=>'';
  el.innerHTML=`<svg viewBox="-4 -4 308 308" role="img" aria-label="九宮格：${M[m][0]}" style="max-width:360px;color:var(--ink)"><defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>${PAL.map((p,i)=>`<rect x="${i%3*100}" y="${(i/3|0)*100}" width="100" height="100" fill="${p===5?'var(--soft)':'none'}" stroke="var(--red)" stroke-width="2"/>`).join('')}${dui}${path}${PAL.map(p=>{const[x,y]=xy(p);return`<g paint-order="stroke" stroke="var(--bg)" stroke-width="5" stroke-linejoin="round" class="${CLS[WXP[p]]}"><text x="${x}" y="${y-8}" text-anchor="middle" font-size="34" font-weight="700" fill="currentColor">${p}</text><text x="${x}" y="${y+18}" text-anchor="middle" font-size="16" fill="currentColor">${GU[p]}${p===5?'':'・'+WXP[p]}</text><text x="${x}" y="${y+38}" text-anchor="middle" font-size="13" fill="var(--dim)" stroke="var(--bg)">${p===5?'中央・土':PN[p].slice(1)}</text></g>`}).join('')}${PAL.map(step).join('')}</svg><div class="chips" style="justify-content:center">${Object.entries(M).map(([k,v])=>`<button data-a="g9" data-n="${k}" aria-pressed="${k===m}">${v[0]}</button>`).join('')}</div><output>${M[m][2]}</output>`}
function zs(el,v){const[y,j,m]=v,r=zeshi(y==='陽',+j,m),o=(x,s,t=x)=>`<option value="${x}" ${x===s?'selected':''}>${t}</option>`;
  el.innerHTML=`<div class="qsel"><select data-z="0" aria-label="陰陽遁">${['陽','陰'].map(x=>o(x,y,x+'遁')).join('')}</select><select data-z="1" aria-label="局數">${[...'123456789'].map(x=>o(x,j,x+' 局')).join('')}</select><select data-z="2" aria-label="要用的門">${[['休','休門：感情、見人'],['生','生門：求財'],['開','開門：事業、出行']].map(x=>o(x[0],m,x[1])).join('')}</select></div>${r.length?table(['日','時','方位','同宮'],r.sort((a,b)=>!a.qi-!b.qi||a.h-b.h).map(x=>[x.days.join(''),`<span class="nw">${JZ(x.h)}</span>`,PN[x.p].slice(1)+'（'+PN[x.p][0]+x.p+'）',(x.qi?`<b class="good">${x.qi}奇</b> `:'')+x.xing+'、'+x.shen])):'<p>這個局沒有合格的時辰。</p>'}<output>共 ${r.length} 個，有三奇的排在前面。日欄已經拿掉五不遇時。</output>`;el.dataset.v=v}

/* ---------- 課文轉換 ---------- */
const inl=s=>esc(s).replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(m,a,b)=>T[a]?`<button class="term" data-a="term" data-t="${a}">${b||a}</button>`:(b||a)).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
function md(t){
  return t.trim().split(/\n/).reduce((a,l)=>{ // 先依行型分組
    const k=/^\|/.test(l)?'t':/^- /.test(l)?'u':/^\d+\. /.test(l)?'o':/^> /.test(l)?'q':/^### /.test(l)?'h':/^\{\{/.test(l)?'f':l.trim()?'p':'';
    const e=a[a.length-1];if(k&&e&&e.k===k&&!'hf'.includes(k))e.l.push(l);else a.push({k,l:[l]});return a},[]).map(({k,l})=>{
    if(k==='t'){const r=l.filter(x=>!/^\|[-|]+$/.test(x)).map(x=>x.replace(/^\||\|$/g,'').replace(/\[\[([^\]|]+)\|/g,'[[$1\u0001').split('|').map(c=>inl(c.replace(/\u0001/g,'|').trim())));return table(r[0],r.slice(1))}
    if(k==='u')return`<ul>${l.map(x=>`<li>${inl(x.slice(2))}</li>`).join('')}</ul>`;
    if(k==='o')return`<ol>${l.map(x=>`<li>${inl(x.replace(/^\d+\. /,''))}</li>`).join('')}</ol>`;
    if(k==='q')return`<blockquote>${l.map(x=>inl(x.slice(2))).join('<br>')}</blockquote>`;
    if(k==='h')return`<h3>${inl(l[0].slice(4))}</h3>`;
    if(k==='f'){const[n,a]=l[0].replace(/[{}]/g,'').split(':');return TAB[n]?TAB[n]():`<div class="fig ${n==='wheel'?'wheel':''}" data-f="${n}" data-x="${a||''}"></div>`}
    return k?`<p>${l.map(inl).join('<br>')}</p>`:''}).join('');
}
const figs=()=>document.querySelectorAll('[data-f]').forEach(e=>FIG[e.dataset.f](e,e.dataset.x));
let QS=[];
const quiz=qs=>{QS=qs;return qs.map((q,i)=>`<div class="q" data-q="${i}"><p>${esc(q[0])}</p>${shuf(q.slice(1,-1)).map(o=>`<button data-a="ans">${esc(o)}</button>`).join('')}<div class="why" role="status"></div></div>`).join('')};
const qof=l=>l.q.map((q,i)=>Object.assign([...q],{id:l.id+'q'+i}));

/* ---------- 頁面 ---------- */
const NEXT=[['紫微斗數','十二宮、十四主星、四化、三方四正、大限流年']];
const STAGE={u1:'第一階段　共同基礎',u8:'第二階段　總論與八字',u10:'第三階段　奇門遁甲',u14:'第四階段　六爻'};
const pages={
home(){const all=L(),must=all.filter(l=>l.m),d=must.filter(l=>S.done[l.id]).length,n=must.find(l=>!S.done[l.id])||all.find(l=>!S.done[l.id])||all[0];
  app.innerHTML=`<div class="field hero"><div class="wrap"><div><h1>命理學堂</h1><p>先學陰陽干支，再學八字、奇門和六爻。必修 ${must.length} 課，已完成 ${d} 課。</p><a class="btn" href="#${n.id}">${d?'繼續':'開始'}：${n.t}</a></div><div class="wheel" data-f="wheel" data-x="三合"></div></div></div><div class="wrap">${UNITS.map(u=>`${STAGE[u.id]?`<h2 class="stage">${STAGE[u.id]}</h2>`:''}<section class="unit"><header><h2>${u.name}</h2><span>${u.use}</span></header><ol>${u.lessons.map(l=>`<li><a href="#${l.id}"><i class="${S.done[l.id]?'ok':''}">${S.done[l.id]?'✓':''}</i>${l.t}<small>${l.m?'':'進階'}</small></a></li>`).join('')}<li><a href="#quiz-${u.id}"><i></i>單元測驗</a></li></ol></section>`).join('')}<section class="unit"><h2>之後會加的單元</h2><dl>${NEXT.map(x=>`<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join('')}</dl></section></div>`},
lesson(l){S.last=l.id;const all=L(),i=all.indexOf(l),nx=all[i+1];
  app.innerHTML=`<div class="field"><div class="wrap"><a href="#home">${l.u.name}</a><h1>${l.t.length>9?l.t.replace('：','：<br>'):l.t}</h1>${l.m?'':'<p>進階課，可以之後再回來看。</p>'}</div></div><article class="wrap body">${md(l.b)}<h3>小測驗</h3>${quiz(qof(l))}<div class="row"><button class="btn" data-a="done" data-id="${l.id}">${S.done[l.id]?'已完成，取消標記':'標記為完成'}</button>${nx?`<a class="btn two" href="#${nx.id}">下一課：${nx.t}</a>`:''}</div></article>`;save()},
unitquiz(u){app.innerHTML=`<div class="field"><div class="wrap"><a href="#home">課程</a><h1>${u.name}測驗</h1><p>從這個單元隨機抽十題，答錯的會自動進閃卡。</p></div></div><div class="wrap">${quiz(shuf(u.lessons.flatMap(qof)).slice(0,10))}<p class="big" id="score" role="status"></p><button class="btn" data-a="redo">換一組題目</button></div>`},
cards(){const t=today(),due=deck().filter(c=>S.srs[c.id]&&S.srs[c.id][1]<=t),sel=S.deck||'u1',nw=deck().filter(c=>!S.srs[c.id]&&c.u===sel);
  if(!sess)sess={list:[...shuf(due),...nw.slice(0,10)],open:false,n:0};const c=sess.list[0];
  app.innerHTML=`<div class="field"><div class="wrap"><h1>閃卡</h1><p>記得的會隔更久才出現，忘記的會馬上再考。</p></div></div><div class="wrap"><label for="dk">新卡來自</label><select id="dk">${UNITS.map(u=>`<option value="${u.id}" ${u.id===sel?'selected':''}>${u.name}</option>`).join('')}</select>${c?`<button class="card" data-a="flip">${sess.open?`<span>${esc(c.q)}</span>`:''}<span class="kai">${esc(sess.open?c.a:c.q)}</span><small>${sess.open?esc(c.w||''):'點一下看答案'}</small></button>${sess.open?'<div class="row"><button class="btn two" data-a="g0">忘了</button><button class="btn" data-a="g1">記得</button></div>':''}<p>這一輪還有 ${sess.list.length} 張</p>`:`<p class="big">${sess.n?`這一輪複習完了，共 ${sess.n} 張。`:'這個單元目前沒有要複習的卡。'}</p><button class="btn" data-a="more">再來十張新卡</button>`}</div>`},
tables(){const t=(id,n=0)=>{const l=L().find(x=>x.id===id),x=document.createElement('div');x.innerHTML=md(l.b);return x.querySelectorAll('.scroll')[n].outerHTML};
  const z=r=>Z.map((_,i)=>REL[r].p.find(p=>p.includes(i))).map((p,i)=>p?p.filter(x=>x!==i).map(x=>Z[x]).join('')||'自刑':'');const R=Object.keys(REL).map(z);
  const X=[['十天干',table(['干','五行','陰陽','五合','祿'],G.map((g,i)=>[gc(i),WX[gw(i)],i%2?'陰':'陽',G[(i+5)%10]+' 化'+WX[(i%5+2)%5],LU[i]]))],['十二地支',t('u5-1')],['地支藏干',table(['支','五行','藏干'],Z.map((_,i)=>[zc(i),WX[ZW[i]],[...CANG[i]].map(c=>gc(G.indexOf(c))).join(' ')]))],['地支關係總表',table(['支',...Object.keys(REL)],Z.map((_,i)=>[zc(i),...R.map(c=>c[i])]))],['五行類象',t('u1-4')],['旺相休囚死',t('u1-3',1)],['十神對照',TAB.shishen()],['十神意義',t('u9-4')],['六十甲子與旬空',TAB.jiazi()],['納音',TAB.nayin()],['十二長生',t('u6-3')],['羊刃與墓庫',t('u6-4',1)+t('u6-4',2)],['天乙貴人',t('u6-5')],['驛馬、桃花、華蓋',t('u6-5',1)],['五虎遁（年干找月干）',t('u7-4')],['五鼠遁（日干找時干）',t('u7-5')],['二十四節氣',TAB.jieqi()],['八卦類象',t('u3-4')],['後天八卦與洛書數',t('u3-3')],['先天八卦',t('u3-2')],['八宮六十四卦',TAB.bagong()],['奇門局數',TAB.ju()],['六爻納甲',t('u14-5')],['六爻世應',t('u14-4')+t('u14-4',1)],['六爻六神起法',t('u14-7')+t('u14-7',1)],['六爻月建日辰',t('u14-8')+t('u14-8',1)+t('u14-8',3)],['六爻用神與原忌仇',t('u15-1')+t('u15-1',1)+t('u15-2')],['六爻變爻',t('u15-4',1)],['六沖卦與六合卦',t('u15-5')],['六爻吉凶速查',t('u15-15',1)+t('u15-15',2)],['奇門符號詳解',Object.entries(SY).map(([g,D])=>table([g,...SF],Object.entries(D).map(([k,v])=>[`<span class="nw">${k}</span>`,...v]))).join('')],['奇門門宮關係',TAB.mengong()],['奇門門的旺衰',t('u11-ws')],['奇門角色對照',t('u12-sum')],['奇門排盤檢查',t('u10-sum')],['地支關係與判斷',t('u5-sum')],['奇門八門',t('u11-1')],['奇門九星',t('u11-2')],['奇門八神',t('u11-3')],['奇門十干',t('u11-4')],['奇門擊刑與入墓',t('u11-7')+t('u11-7',1)],['五不遇時',t('u11-7',2)],['奇門用神',t('u11-8')],['奇門八十一格',table(['組合','格名','吉凶','意思'],Object.entries(KM).map(([k,v])=>[k[0]+'加'+k[1],...v]))],['奇門八門剋應',table(['組合','吉凶','意思'],Object.entries(MK).map(([k,v])=>[k[0]+'加'+k[1],...v]))],['奇門八宮類象',t('u12-2')+t('u12-2',1)],['奇門吉門可用宮',t('u12-1')],['奇門失物與找人',t('u12-7')+t('u12-7',1)]];
  const term=(k,v)=>`<dt>${k}</dt>${typeof v==='string'?`<dd>${v}</dd>`:Object.entries(v).map(([a,b])=>`<dd><b>${a}</b>：${b}</dd>`).join('')}`;
  app.innerHTML=`<div class="field"><div class="wrap"><h1>速查</h1></div></div><div class="wrap"><label for="s">搜尋表格、名詞和課文</label><input type="search" id="s" placeholder="例如：桃花、用神、寅"><div id="hits"></div><div id="tl">${X.map(([n,h])=>`<details data-n="${n}"><summary>${n}</summary>${h}</details>`).join('')}<details><summary>名詞解釋</summary><dl>${Object.entries(T).map(([k,v])=>term(k,v)).join('')}</dl></details></div></div>`;
  $('#s').oninput=e=>{const v=e.target.value.trim();$('#tl').hidden=!!v;const snip=l=>{const s=l.b.replace(/\{\{.*?\}\}|[*#>|\[\]]|-{2,}/g,' ').replace(/\s+/g,' '),i=s.indexOf(v);return i<0?'':esc(s.slice(Math.max(0,i-14),i+34))};
    const tt=Object.entries(T).filter(([k])=>k.includes(v)),ts=X.filter(x=>x[0].includes(v)),ls=L().filter(l=>(l.t+l.b).includes(v)).sort((a,b)=>b.t.includes(v)-a.t.includes(v));
    $('#hits').innerHTML=!v?'':(tt.length?`<dl>${tt.map(x=>term(...x)).join('')}</dl>`:'')+ts.map(([n,h])=>`<details ${ts.length<2?'open':''}><summary>${n}</summary>${h}</details>`).join('')+ls.map(l=>`<p><a href="#${l.id}"><b>${l.t}</b></a><br>${snip(l)}</p>`).join('')||'<p>找不到，換個字試試。</p>'}},
tools(){app.innerHTML=`<div class="field"><div class="wrap wheel"><h1>工具</h1><div data-f="wheel" data-x="六沖"></div></div></div><div class="wrap body"><h3>快速練習</h3><div class="chips" id="dm">${Object.entries(DR).map(([k,v],i)=>`<button data-a="dm" data-k="${k}" aria-pressed="${!i}">${v[0]}</button>`).join('')}</div><div class="fig" data-f="drill" data-x="hu" id="dr"></div><h3>掌訣定位</h3><div class="fig" data-f="palm"></div><h3>六爻排卦器</h3><p>日期和時間決定月建、日辰（以節氣換月，用裝置的時間）。搖六次，或直接隨機起卦，用來核對手排的卦。</p><div class="fig" data-f="liuyao" data-x="tool"></div><h3>奇門排盤器</h3><p>先在「符頭」那一課學會定局，再選局數和時辰干支，用來核對手排的盤。轉盤法，中五寄坤。</p><div class="fig" data-f="qimen" data-x="tool"></div><h3>擇時找方</h3><p>先定好當天的局數，再選要用的門。條件見「擇時擇方」那一課。</p><div class="fig" data-f="zeshi"></div><h3>九宮飛布</h3><div class="fig" data-f="palace"></div><h3>五行生剋</h3><div class="fig" data-f="five"></div><h3>備份學習進度</h3><p>進度只存在這台裝置。換手機前，把下面這串文字存起來，到新裝置貼上後按「還原」。</p><textarea id="bk" rows="4" aria-label="進度備份文字"></textarea><div class="row"><button class="btn" data-a="cp">複製備份</button><button class="btn two" data-a="rs">還原</button></div><p id="bm" role="status"></p></div>`;$('#bk').value=JSON.stringify(S)}
};
/* ---------- 閃卡 ---------- */
let sess=null,DK;
function deck(){if(!DK){DK=[];const a=(u,q,x,w)=>DK.push({id:u+'|'+q,u,q,a:x,w});
  WX.forEach((w,i)=>{a('u1',w+'生？',WX[(i+1)%5]);a('u1',w+'剋？',WX[(i+2)%5]);a('u1','生'+w+'的是？',WX[(i+4)%5])});
  [...'春夏秋冬'].forEach((s,i)=>{const w=[0,1,3,4][i];[1,4,3,2].forEach((k,j)=>a('u1',s+'天'+'相休囚死'[j]+'的是？',WX[(w+k)%5]))});
  PAL.filter(p=>p!==5).forEach(p=>{a('u2','洛書 '+p+' 在哪一宮？',PN[p][0]+'宮',PN[p].slice(1)+'方')});
  GK.forEach((k,i)=>{a('u3',k+'卦的先天數？',String(i+1));a('u3',k+'卦代表的自然？',GUA[k][3],'口訣：'+k+GUA[k][4])});
  G.forEach((g,i)=>{a('u4',g+'的陰陽五行？',(i%2?'陰':'陽')+WX[gw(i)]);a('u4',g+'和誰合？化什麼？',G[(i+5)%10]+'，化'+WX[(i%5+2)%5]);a('u6',g+'的祿在？',LU[i])});
  Z.forEach((z,i)=>{a('u5',z+'的陰陽五行、生肖？',(i%2?'陰':'陽')+WX[ZW[i]]+'，'+SX[i]);a('u5',z+'藏哪些干？',CANG[i]);['六合','六沖','六害'].forEach(r=>{const p=REL[r].p.find(p=>p.includes(i));a('u5',z+r+'誰？',Z[p.find(x=>x!==i)])});a('u5',z+'屬於哪個三合局？',(j=>REL.三合.p[j].map(x=>Z[x]).join('')+REL.三合.n[j])(REL.三合.p.findIndex(p=>p.includes(i))))});
  [0,1,2,3,4,5].forEach(x=>a('u6',JZ(x*10)+'旬空亡？',Z[(22-2*x)%12]+Z[(23-2*x)%12]));
  [['木','亥','卯','未'],['火','寅','午','戌'],['金','巳','酉','丑'],['水','申','子','辰']].forEach(x=>a('u6',x[0]+'的長生、帝旺、墓？',x.slice(1).join('、')));
  [0,1,2,3,4].forEach(i=>{a('u7',G[i]+G[i+5]+'年，寅月的天干？',G[huG(i,0)]);a('u7',G[i]+G[i+5]+'日，子時的天干？',G[shuG(i,0)])});JQ.forEach(j=>a('u7',j[0]+'月的節和中氣？',j[1]+'、'+j[2]));
  ['以日干為主論命的是誰？|徐子平','六爻納甲源自誰？|京房','三式是哪三種？|太乙、奇門、六壬','以農曆排盤的是哪一門？|紫微斗數'].forEach(x=>a('u8',...x.split('|')));
  JU.forEach(([j,y,...n])=>a('u10',j+'三元是幾局？',n.join('、'),y>0?'陽遁':'陰遁'));QR.forEach(p=>a('u10',PN[p][0]+p+'宮原本的星和門？',QX[p]+'、'+QM[p]));QD.slice(0,6).forEach((g,i)=>a('u10',JZ(i*10)+'藏在？',g));
  Object.values(SY).forEach((D,i)=>Object.entries(D).forEach(([k,v])=>a('u11',k+(i?'':'門')+'的核心意思？',v[2],v[0]+'，'+v[1])));Object.keys(XING).forEach(g=>a('u11',g+'儀在哪一宮擊刑？',PN[XING[g]][0]+XING[g]));[['乙','乾6（另說坤2）'],['丙','乾6'],['丁','艮8']].forEach(x=>a('u11',x[0]+'奇入墓在？',x[1]));
  '戊丙 丙戊 戊丁 乙丙 乙丁 丁壬 辛丁 癸戊 乙辛 辛乙 丁癸 癸丁 庚丙 丙庚 庚癸 庚壬 庚己 戊庚 庚戊 癸癸'.split(' ').forEach(k=>a('u11',k[0]+'加'+k[1]+'是什麼格？',KM[k][0],KM[k][1]+'：'+KM[k][2]));
  [['休','水'],['生','土'],['傷','木'],['杜','木'],['景','火'],['死','土'],['驚','金'],['開','金']].forEach(x=>a('u11',x[0]+'門的五行？',x[1]));['求財看哪個門？|生門','問工作看哪個門？|開門','考試的文章看？|丁','疾病看哪顆星？|天芮','感情中女方、男方看？|乙、庚'].forEach(x=>a('u11',...x.split('|')));
  ['休門選方，哪四宮可用？|震3、巽4、兌7、乾6','生門選方，哪三宮可用？|乾6、兌7、離9','開門選方，哪四宮可用？|坎1、坤2、兌7、艮8','投資的本金和利潤看？|戊、生門','借貸的出借者和借款者看？|值符、值使','討債的債主、欠債人、討債人？|值符、天乙、傷門','訴訟的原告、被告、法官？|值符、天乙、開門','天乙是什麼？|值符落宮的地盤原星','占雨看哪兩顆星？|天蓬、天柱','失物看哪個干？|時干','找人時躲藏的方向看？|杜門','比賽的主隊看？|地盤時干','急事沒時間擇方，往哪裡走？|值符落宮'].forEach(x=>a('u12',...x.split('|')));
  GK.forEach(k=>{a('u14',k+'卦在內卦的納甲？',NJ[k][0]+NJ[k][2].map(i=>Z[i]).join(''));a('u14',k+'卦在外卦的納甲？',NJ[k][1]+NJ[k][3].map(i=>Z[i]).join(''));a('u14',k+'宮的五行？',WX[GW[k]])});
  SHN.forEach((n,i)=>a('u14',n+'卦，世在第幾爻？',['初','二','三','四','五','上'][SHI[i]-1]+'爻','應在'+['初','二','三','四','五','上'][(SHI[i]+2)%6]+'爻'));
  G.forEach((g,i)=>a('u14',g+'日起卦，初爻的六神？',LS[[0,0,1,1,2,3,4,4,5,5][i]]));
  for(let k=0;k<64;k++){const b=[0,1,2,3,4,5].map(i=>k>>i&1),q=GQ[gname(b)];a('u14',fullname(b)+'屬哪一宮？',q.g+'宮'+SHN[q.i],'世在'+['初','二','三','四','五','上'][q.shi-1]+'爻')}
  LQ.forEach((q,i)=>{a('u15',q+'的原神？',LQ[(i+4)%5]);a('u15',q+'的忌神？',LQ[(i+2)%5])});
  ['問工作的用神？|官鬼','問考試看哪兩個六親？|父母、官鬼','問錢的用神？|妻財','男占感情的用神？|妻財','女占感情的用神？|官鬼','房屋、車、合約的用神？|父母','失物的用神？|妻財','占天氣，雨看？|父母','求財最忌什麼動？|兄弟','考試最忌什麼動？|子孫','靜爻的應期？|逢值或逢沖之日','動爻的應期？|逢合或逢值之日','空亡的應期？|出空、填實或沖空','六沖卦有哪十個？|八純卦、天雷無妄、雷天大壯','旺相的靜爻被日沖，叫？|暗動','休囚的靜爻被日沖，叫？|日破'].forEach(x=>a('u15',...x.split('|')));
  SS.forEach((s,i)=>a('u9',['同我','我生','我剋','剋我','生我'][i>>1]+'，陰陽'+(i&1?'不同':'相同')+'？',s))}
  const w=L().flatMap(qof).filter(q=>S.wrong[q.id]).map(q=>({id:'w'+q.id,u:'',q:q[0],a:q[1],w:q[q.length-1]}));return[...DK,...w]}
function grade(ok){const c=sess.list.shift(),b=(S.srs[c.id]||[0])[0];const nb=ok?Math.min(b+1,6):0;S.srs[c.id]=[nb,today()+[0,1,3,7,14,30,60][nb]];if(ok)sess.n++;else sess.list.splice(Math.min(3,sess.list.length),0,c);sess.open=false;save();pages.cards()}

/* ---------- 互動 ---------- */
const timers=new WeakMap;
const act={close:()=>$('#pop').close(),
term(b){const k=b.dataset.t,v=T[k];$('#popt').textContent=k;$('#popb').innerHTML=typeof v==='string'?`<p>${v}</p>`:Object.entries(v).map(([a,c])=>`<p><b>${a}</b><br>${c}</p>`).join('');$('#pop').showModal()},
wz(b,f){const i=+b.dataset.i;wheel(f,f.dataset.m,f.dataset.s===String(i)?null:i)},wm(b,f){wheel(f,b.dataset.m,f.dataset.s===''?null:+f.dataset.s)},
fv:(b,f)=>five(f,+b.dataset.i),
qp(b,f){const p=+b.dataset.p;qm(f,f.dataset.v,f.dataset.p===String(p)?0:p)},ql(b,f){qm(f,f.dataset.v.split('/')[0]+'/'+b.dataset.l,+f.dataset.p)},ky:(b,f)=>keying(f,b.dataset.g),mk:(b,f)=>menke(f,b.dataset.g),...lyact,g9:(b,f)=>gong9(f,b.dataset.n),sg:(b,f)=>symc(f,b.dataset.g),sn:(b,f)=>symc(f,f.dataset.g,b.dataset.n),
pc(b,f){clearInterval(timers.get(f));palace(f,+b.dataset.n,+f.dataset.d)},pd(b,f){clearInterval(timers.get(f));palace(f,+f.dataset.c,+b.dataset.n)},
pp(b,f){clearInterval(timers.get(f));let i=0;const r=[5,6,7,8,9,1,2,3,4],go=()=>{palace(f,+f.dataset.c,+f.dataset.d,r[i]);if(i++>8||!f.isConnected)clearInterval(timers.get(f))};timers.set(f,setInterval(go,650));go()},
pq:(b,f)=>palm(f,(+(f.dataset.q||0)+1+rnd(11))%12),ps:(b,f)=>palm(f),pz(b,f){if(f.dataset.q!==''&&f.dataset.d==='')palm(f,+f.dataset.q,+b.dataset.i)},
da(b,f){const ok=b.dataset.v===f.dataset.ok;f.querySelectorAll('.chips button').forEach(x=>{x.disabled=true;x.setAttribute('aria-pressed',x.dataset.v===f.dataset.ok)});$('output',f).innerHTML=`${ok?'答對了。':'不對。'}${f.dataset.w}<br><button class="btn" data-a="dn" style="margin-top:10px">下一題</button>`},
dn:(b,f)=>drill(f,f.dataset.k),dm(b){$('#dm').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));drill($('#dr'),b.dataset.k)},
ans(b){const d=b.closest('.q');if(d.dataset.z)return;const q=QS[+d.dataset.q],ok=b.textContent===q[1];d.dataset.z=ok?1:2;d.querySelectorAll('button').forEach(x=>{if(x.textContent===q[1])x.className='good'});if(!ok){b.className='bad';S.wrong[q.id]=1;S.srs['w'+q.id]=[0,today()];sess=null}$('.why',d).textContent=(ok?'答對了。':'答錯了，已加入閃卡。')+q[q.length-1];save();
  const s=$('#score'),a=document.querySelectorAll('.q[data-z]');if(s&&a.length===QS.length)s.textContent=`答對 ${document.querySelectorAll('.q[data-z="1"]').length} 題，共 ${QS.length} 題。`},
done(b){const k=b.dataset.id;if(S.done[k]){delete S.done[k];b.textContent='標記為完成'}else{S.done[k]=1;b.textContent='已完成，取消標記'}save()},
redo(){route()},flip(){sess.open=!sess.open;pages.cards()},g0:()=>grade(0),g1:()=>grade(1),more(){sess=null;pages.cards()},
cp(){navigator.clipboard.writeText($('#bk').value).then(()=>$('#bm').textContent='已複製。',()=>{$('#bk').select();$('#bm').textContent='無法自動複製，請長按上面的文字複製。'})},
rs(){try{const o=JSON.parse($('#bk').value);if(!o||typeof o.done!=='object')throw 0;merge(o);save();sess=null;$('#bm').textContent='已還原。'}catch(e){$('#bm').textContent='這串文字不是有效的備份，進度沒有改變。'}}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act[b.dataset.a](b,b.closest('[data-f]'))});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('g[data-a]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
document.addEventListener('change',e=>{if(e.target.dataset.q){const f=e.target.closest('[data-f]'),g=n=>f.querySelector(`[data-q="${n}"]`).value,n=e.target.dataset.q;qm(f,g('y')+g('j')+g('h')+'/'+f.dataset.v.split('/')[1],+f.dataset.p);f.querySelector(`[data-q="${n}"]`).focus()}if(e.target.dataset.z){const f=e.target.closest('[data-f]'),n=e.target.dataset.z;zs(f,[0,1,2].map(i=>f.querySelector(`[data-z="${i}"]`).value).join(''));f.querySelector(`[data-z="${n}"]`).focus()}if(e.target.dataset.y){const f=e.target.closest('[data-f]'),n=e.target.dataset.y;if(e.target.value){f.dataset[n]=e.target.value;lytool(f);f.querySelector(`[data-y="${n}"]`).focus()}}if(e.target.id==='dk'){S.deck=e.target.value;save();sess=null;pages.cards()}});
function route(){const h=location.hash.slice(1)||'home',l=L().find(x=>x.id===h),u=h.startsWith('quiz-')&&UNITS.find(x=>'quiz-'+x.id===h);
  if($('#pop').open)$('#pop').close();if(h==='cards')sess=null;l?pages.lesson(l):u?pages.unitquiz(u):(pages[['cards','tables','tools'].includes(h)?h:'home'])();figs();
  document.querySelectorAll('#nav a').forEach(a=>{const c=a.hash==='#'+h||(a.hash==='#home'&&!['#cards','#tables','#tools'].includes('#'+h));c?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});scrollTo(0,0)}
addEventListener('hashchange',route);route();
if('serviceWorker'in navigator)try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
