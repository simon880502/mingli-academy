// 每個單元檔呼叫 U({...}) 登記自己
window.UNITS=[];window.U=u=>{u.lessons.forEach((l,i)=>{l.id=u.id+'-'+(i+1);l.u=u});UNITS.push(u)};
