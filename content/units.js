// 每個單元檔呼叫 U({...}) 登記自己。課號由順序決定；中途插入的課要寫 k，id 變成 u11-k，不影響其他課的編號
window.UNITS=[];window.U=u=>{let n=0;u.lessons.forEach(l=>{l.id=u.id+'-'+(l.k||++n);l.u=u});UNITS.push(u)};
// 插入課程：ADD('u11','sym',4,{...}) 放在第 4 課之後；位置省略則放最後
window.ADD=(uid,k,after,l)=>{const u=UNITS.find(x=>x.id===uid),i=after==null?u.lessons.length:u.lessons.findIndex(x=>x.id===uid+'-'+after)+1;l.id=uid+'-'+k;l.u=u;u.lessons.splice(i,0,l)};
