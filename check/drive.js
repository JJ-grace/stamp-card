// 只給畫面檢查用：假資料，不碰真的儲存空間、不連資料庫
const mem=()=>{const m={};return new Proxy({getItem:k=>k in m?m[k]:null,setItem(k,v){m[k]=String(v)},removeItem(k){delete m[k]},key:i=>Object.keys(m)[i]??null},{get:(t,k)=>k==='length'?Object.keys(m).length:t[k]})};
for(const n of ['localStorage','sessionStorage'])Object.defineProperty(window,n,{value:mem()});
const CONFIG={url:'https://example.invalid',key:'x'},K='a'.repeat(32),STEP=new URLSearchParams(location.search).get('s'),P=['star','fish','flower','smile','paw','heart'];
const mk=(id,born,fruit,name,n,reward)=>({id,born,fruit,name,open:[],gone:false,last:null,card:n==null?null:{id:'c'+id,size:10,reward,stamps:Array.from({length:n},(_,i)=>({s:'s'+i,p:P[i%6]}))}});
const ice={t:'r',icon:'ice',name:'冰淇淋'},first=STEP.startsWith('first'),none=first||STEP.startsWith('later');
const kids=[mk('k1',1,'melon','小安',none?null:3,ice)];if(!first)kids.push(mk('k2',2,'grape','小樂',6,ice));if(STEP==='set4')kids.push(mk('k3',3,'straw','名字最長可以到十個字',1,ice),mk('k4',4,'blue','豆豆',1,ice));
const rewards=first?[]:[['r1','ice','冰淇淋'],['r2','slide','去公園'],['r3','book','故事書']].map(([id,icon,name],i)=>({id,icon,name,born:i,gone:false}));
localStorage.setItem('stampcard.key',K);localStorage.setItem('stampcard.fams',JSON.stringify([{k:K,c:'ABCD2345WXYZ'}]));
window.fetch=async(u,o)=>{const b=JSON.parse(o.body);return{ok:true,json:async()=>b.p_ops?await new Promise(()=>{}):{ok:true,rev:1,state:b.p_rev?null:{kids,rewards}}}};
