// 六爻排卦：爻由下而上，6 老陰（動）、7 少陽、8 少陰、9 老陽（動）
// 納甲：[內卦天干, 外卦天干, 內卦三支, 外卦三支]（地支用 Z 的序號）
const NJ={乾:['甲','壬',[0,2,4],[6,8,10]],坤:['乙','癸',[7,5,3],[1,11,9]],震:['庚','庚',[0,2,4],[6,8,10]],巽:['辛','辛',[1,11,9],[7,5,3]],
坎:['戊','戊',[2,4,6],[8,10,0]],離:['己','己',[3,1,11],[9,7,5]],艮:['丙','丙',[4,6,8],[10,0,2]],兌:['丁','丁',[5,3,1],[11,9,7]]};
const GW={乾:3,兌:3,離:1,震:0,巽:0,坎:4,艮:2,坤:2};          // 八宮五行（WX 序號）
const LQ=['兄弟','子孫','妻財','官鬼','父母'],LS=['青龍','朱雀','勾陳','螣蛇','白虎','玄武'];
const SHI=[6,1,2,3,4,5,4,3],SHN=['本宮','一世','二世','三世','四世','五世','遊魂','歸魂'];
const GQ={};for(const k of GK)gong(k).forEach((n,i)=>GQ[n]={g:k,i,shi:SHI[i]});
const QUAN={乾:'乾為天',坤:'坤為地',震:'震為雷',巽:'巽為風',坎:'坎為水',離:'離為火',艮:'艮為山',兌:'兌為澤'};
const fullname=b=>{const n=gname(b),lo=gk(b.slice(0,3)),up=gk(b.slice(3));return lo===up?QUAN[lo]:GUA[up][3]+GUA[lo][3]+n};
// 裝卦：b 為六個 0/1，pal 為取六親用的宮
const zhuang=(b,pal)=>{const lo=gk(b.slice(0,3)),up=gk(b.slice(3));return b.map((_,i)=>{const t=i<3?lo:up,z=NJ[t][i<3?2:3][i%3];return{g:NJ[t][i<3?0:1],z,w:ZW[z],q:LQ[(ZW[z]-GW[pal]+5)%5]}})};
const ZJ=[[11,0],[2,3],[5,6],[8,9],[1,4],[4,7],[7,10]];        // 進神：亥→子、寅→卯、巳→午、申→酉，土 丑→辰→未→戌
const chong=(a,b)=>(a-b+12)%12===6,he=(a,b)=>REL.六合.p.some(p=>p.includes(a)&&p.includes(b)&&a!==b);
const rel5=(a,b)=>(b-a+5)%5;                                       // a 對 b：0 同、1 我生、2 我剋、3 剋我、4 生我
const kongOf=d=>{const x=Math.floor((d%60)/10);return[(10-2*x+12)%12,(11-2*x+12)%12]};       // 旬空
// 月令旺衰：月建五行對爻
const WS=['旺','相','死','囚','休'];   // 月對爻：同、生、剋、被剋、被生
function liuyao(code,day,mz){
  const v=[...code].map(Number),b=v.map(x=>x&1),bb=v.map(x=>x===9?0:x===6?1:x&1),mv=v.map(x=>x===6||x===9);
  const n=gname(b),q=GQ[n],pal=q.g,L=zhuang(b,pal),dong=mv.some(Boolean),nb=dong?gname(bb):null;
  const B=dong?zhuang(bb,pal):null,ying=(q.shi+2)%6+1,dg=day%10,dz=day%12,kong=kongOf(day),six=[0,0,1,1,2,3,4,4,5,5][dg];
  const pure=zhuang([...GUA[pal].slice(0,3),...GUA[pal].slice(0,3)],pal),has=new Set(L.map(x=>x.q));
  return{n,full:fullname(b),pal,pw:GW[pal],idx:q.i,shi:q.shi,ying,nb,nfull:dong?fullname(bb):null,nq:dong?GQ[nb]:null,kong,day,mz,
   yao:L.map((x,i)=>{const o={...x,i,yang:b[i],move:mv[i],shen:LS[(six+i)%6],shi:i+1===q.shi,ying:i+1===ying,fu:has.has(pure[i].q)?null:pure[i],notes:[]};
     if(mz!=null){const r=rel5(ZW[mz],x.w);o.yue=x.z===mz?'臨月建':chong(x.z,mz)?'月破':WS[r]}
     if(day!=null){o.ri=x.z===dz?'臨日':chong(x.z,dz)?'日沖':['日扶','日生','日剋','日平','日平'][rel5(ZW[dz],x.w)];if(he(x.z,dz))o.ri+='、日合'}
     o.kong=kong.includes(x.z);
     if(mz!=null&&day!=null&&chong(x.z,dz)){const strong=/旺|相|臨月/.test(o.yue);o.ri+=mv[i]?(strong?'':'，沖散'):strong?'，暗動':'，日破'}
     if(mv[i]){const c=B[i];o.bian=c;const r=rel5(c.w,x.w);o.hua=c.z===x.z?'伏吟':chong(c.z,x.z)?'反吟（化沖）':ZJ.some(p=>p[0]===x.z&&p[1]===c.z)?'化進神':ZJ.some(p=>p[1]===x.z&&p[0]===c.z)?'化退神':['化比','回頭生','回頭剋','化耗','化洩'][r];if(kong.includes(c.z))o.hua+='、化空'}
     return o})}}
// 卦的特性：六沖卦、六合卦
const isChong=y=>[0,1,2].every(i=>chong(y[i].z,y[i+3].z)),isHe=y=>[0,1,2].every(i=>he(y[i].z,y[i+3].z));
// 太陽黃經（低精度，誤差約一分鐘），用來由日期定月建
function sunLon(ms){const jd=ms/864e5+2440587.5,T=(jd-2451545)/36525,L=280.46646+36000.76983*T,M=(357.52911+35999.05029*T)*Math.PI/180;
  const C=(1.914602-.004817*T)*Math.sin(M)+.019993*Math.sin(2*M)+.000289*Math.sin(3*M);return((L+C-.00569-.00478*Math.sin((125.04-1934.136*T)*Math.PI/180))%360+360)%360}
// 臺灣時間 y-m-d h:mi → 日干支序號、月建支序號
function riyue(y,m,d,h=12,mi=0){const ms=Date.UTC(y,m-1,d,h-8,mi);const day=(((Date.UTC(y,m-1,d)-Date.UTC(2024,0,1))/864e5)%60+60)%60;
  const mz=(Math.floor(((sunLon(ms)-315+360)%360)/30)+2)%12;return{day,mz}}

/* ---------- 畫面 ---------- */
const YN={6:'老陰',7:'少陽',8:'少陰',9:'老陽'},YCN={6:'三字',7:'一背',8:'兩背',9:'三背'};
const ybar=(yang,mv)=>`<span class="yb${yang?'':' yin'}"></span><i class="ym">${mv?(yang?'○':'×'):''}</i>`;
function lyView(r){const C=r.yao,ch=isChong(C),hh=isHe(C),w=x=>wx(x.q+' '+x.g+Z[x.z],x.w);
  const rows=[...C].reverse().map(y=>[y.shen,`<span class="ln">${ybar(y.yang,y.move)}${w(y)}${y.shi?'<b class="sy">世</b>':y.ying?'<b class="sy">應</b>':''}</span>${y.fu?`<br><small>伏 ${wx(y.fu.q+y.fu.g+Z[y.fu.z],y.fu.w)}</small>`:''}`,
    y.move?`<span class="ln">${ybar(!y.yang,0)}${w(y.bian)}</span><br><small>${y.hua}</small>`:'',[y.yue&&y.yue.replace('臨月建','臨月'),y.ri&&y.ri.replace(/[，、]/g,'<br>'),y.kong?'<b class="bad">空</b>':''].filter(Boolean).join('<br>')]);
  return`<div class="ly"><p class="lyh"><b>${r.full}</b>　${r.pal}宮${SHN[r.idx]}・${WX[r.pw]}${r.nfull?`　→　<b>${r.nfull}</b>`:''}<br><small>${r.mz!=null?Z[r.mz]+'月　':''}${r.day!=null?JZ(r.day)+'日　旬空 '+r.kong.map(i=>Z[i]).join(''):''}${ch?'　六沖卦':''}${hh?'　六合卦':''}</small></p>${table(['神','本卦','變卦','月日'],rows)}</div>`}
const lyfig=(el,a)=>{const[c,d,m]=a.split('|');el.innerHTML=lyView(liuyao(c,JZ60.indexOf(d),Z.indexOf(m)))};
const JZ60=[...Array(60)].map((_,i)=>JZ(i));
function lytool(el){const now=new Date,pad=n=>String(n).padStart(2,'0');
  const d=el.dataset.d||`${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`,t=el.dataset.t||`${pad(now.getHours())}:${pad(now.getMinutes())}`,c=el.dataset.c||'',log=el.dataset.l||'';
  el.dataset.d=d;el.dataset.t=t;el.dataset.c=c;const[y,m,dd]=d.split('-').map(Number),[h,mi]=t.split(':').map(Number),R=riyue(y,m,dd,h,mi);
  const rows=[5,4,3,2,1,0].map(i=>{const v=c[i];return`<div class="lyr"><span>${['初','二','三','四','五','上'][i]}爻</span>${v?`<button data-a="yt" data-i="${i}" aria-label="${['初','二','三','四','五','上'][i]}爻，${YN[v]}，點一下切換">${ybar(+v&1,v==='6'||v==='9')}<small>${YN[v]}</small></button>`:'<span class="lye">—</span>'}</div>`}).join('');
  el.innerHTML=`<div class="lyd"><label>日期 <input type="date" data-y="d" value="${d}"></label><label>時間 <input type="time" data-y="t" value="${t}"></label></div><p style="margin:6px 0">${Z[R.mz]}月　${JZ(R.day)}日</p>
  <div class="lyb">${rows}</div><div class="chips" style="justify-content:center">${c.length<6?`<button data-a="ys">搖第 ${c.length+1} 次</button>`:''}<button data-a="yr">隨機起一卦</button><button data-a="yc">重來</button></div>
  <output>${c.length<6?(log||'搖三枚硬幣，數「背」有幾個，或直接按上面的按鈕。已搖的爻可以點一下切換。'):log}</output>${c.length===6?lyView(liuyao(c,R.day,R.mz)):''}`}
const coin=()=>[0,1,2].reduce(s=>s+2+(Math.random()<.5),0);
const lyact={ys(b,f){const v=coin();f.dataset.c+=v;f.dataset.l=`第 ${f.dataset.c.length} 次：${YCN[v]}，${YN[v]}。`;lytool(f)},
 yr(b,f){f.dataset.c=[...Array(6)].map(coin).join('');f.dataset.l='';lytool(f)},yc(b,f){f.dataset.c='';f.dataset.l='';lytool(f)},
 yt(b,f){const i=+b.dataset.i,c=[...f.dataset.c];c[i]={7:8,8:9,9:6,6:7}[c[i]];f.dataset.c=c.join('');f.dataset.l='';lytool(f);f.querySelector(`[data-i="${i}"]`)?.focus()}};
