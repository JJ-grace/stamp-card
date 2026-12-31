// 只給畫面檢查用：假資料，不碰真的儲存空間、不連資料庫
const mem=()=>{const m={};return new Proxy({getItem:k=>k in m?m[k]:null,setItem(k,v){m[k]=String(v)},removeItem(k){delete m[k]},key:i=>Object.keys(m)[i]??null},{get:(t,k)=>k==='length'?Object.keys(m).length:t[k]})};
for(const n of ['localStorage','sessionStorage'])Object.defineProperty(window,n,{value:mem()});
const CONFIG={url:'https://example.invalid',key:'x'},K='a'.repeat(32),STEP=new URLSearchParams(location.search).get('s'),P=['star','fish','flower','smile','paw','heart'];
const mk=(id,born,fruit,name,n,reward)=>({id,born,fruit,name,open:[],gone:false,last:null,card:n==null?null:{id:'c'+id,size:10,reward,stamps:Array.from({length:n},(_,i)=>({s:'s'+i,p:P[i%6]}))}});
const ice={t:'r',icon:'ice',name:'冰淇淋'},first=STEP.startsWith('first'),none=first||STEP.startsWith('later');
const kids=[mk('k1',1,'melon','小安',none?null:3,ice)];if(!first)kids.push(mk('k2',2,'grape','小樂',6,ice));if(STEP==='set4')kids.push(mk('k3',3,'straw','名字最長可以到十個字',1,ice),mk('k4',4,'blue','豆豆',1,ice));
const rewards=first?[]:(STEP==='none'?[]:[['r1','ice','冰淇淋'],['r2','slide','去公園'],['r3','book','故事書'],['r4','gift','名字最長可以打到十四個字喔好'],...(STEP==='test'?Array.from({length:12},(_,i)=>['x'+i,'ball','氣球'+i]):[])]).map(([id,icon,name],i)=>({id,icon,name,born:i,gone:false}));
localStorage.setItem('stampcard.key',K);localStorage.setItem('stampcard.fams',JSON.stringify([{k:K,c:'ABCD2345WXYZ'}]));
const DB={rev:1,kids,rewards},one=(l,id)=>l.find(x=>x.id===id);
const act=o=>{const k=one(DB.kids,o.kid),r=one(DB.rewards,o.reward);({kid_edit:()=>{k.name=o.name;k.fruit=o.fruit},kid_gone:()=>k.gone=o.gone,reward_add:()=>DB.rewards.push({id:o.reward,born:o.born,icon:o.icon,name:o.name,gone:false}),reward_edit:()=>{r.icon=o.icon;r.name=o.name},reward_gone:()=>r.gone=o.gone,stamp:()=>k.card.stamps.push({s:o.s,p:o.p})})[o.t]?.();DB.rev++};
window.other=act; // 假裝另一支手機做的
window.fetch=async(u,o)=>{const b=JSON.parse(o.body);b.p_ops?.forEach(act);const st=JSON.parse(JSON.stringify({kids:DB.kids,rewards:DB.rewards}));return{ok:true,json:async()=>b.p_ops?{ok:true,rev:DB.rev,results:b.p_ops.map(x=>({id:x.id})),state:st}:{ok:true,rev:DB.rev,state:b.p_rev===DB.rev?null:st}}};
// 假的鍵盤
const VV=new EventTarget;Object.assign(VV,{scale:1,offsetTop:0,height:innerHeight});Object.defineProperty(window,'visualViewport',{value:VV});
window.keyboard=(h,top=0)=>{VV.height=innerHeight-h;VV.offsetTop=top;VV.dispatchEvent(new Event('resize'))};
