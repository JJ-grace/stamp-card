// 真的瀏覽器：動畫、手勢、返回、鍵盤。?w=320,402
const out=[],wait=ms=>new Promise(r=>setTimeout(r,ms)),say=(n,v,x='')=>{out.push((v?'ok   ':'FAIL ')+n+(v?'':' '+JSON.stringify(x)));o.textContent=out.join('\n')};
const H={320:568,375:640,402:662,430:740};
async function run(w){
  const f=document.createElement('iframe');f.style.border=0;f.width=w;f.height=H[w];f.src='app.html?s=test&v='+Date.now();document.getElementById('f').replaceChildren(f);await new Promise(r=>f.onload=r);await wait(700);
  const W=f.contentWindow,D=W.document,$=s=>D.querySelector(s),T=s=>{const e=$(s);if(!e)throw Error('沒有 '+s);e.click()},box=s=>$(s).getBoundingClientRect(),h2=()=>$('#sheet h2').textContent,N=n=>w+' '+n;
  const ptr=(t,e,y)=>e.dispatchEvent(new W.PointerEvent(t,{bubbles:true,pointerId:1,clientX:w/2,clientY:y,isPrimary:true,pointerType:'touch'}));
  const same=new Set,mark=()=>{const a=box('#sheet form'),x=box('[data-do=close]'),u=$('.up');same.add([a.top,a.height,x.left,x.top].map(Math.round).join())};
  T('#set');await wait(400);mark();const top0=box('#sheet form').top;say(N('設定：抽屜上緣留了可以點的地方'),top0>=44,top0);
  if(w>=375)say(N('設定：兩個小朋友不用捲'),$('#body').scrollHeight<=$('#body').clientHeight+1,[$('#body').scrollHeight,$('#body').clientHeight]);
  T('[data-do=rewards]');await wait(90);const mid=[...D.querySelectorAll('.pg')];say(N('進去時兩頁一起滑'),mid.length===2&&mid[1].getBoundingClientRect().left>2&&mid[0].getBoundingClientRect().left<0,mid.map(e=>e.getBoundingClientRect().left));
  W.other({t:'reward_edit',reward:'x0',icon:'ball',name:'別支手機改的'});W.dispatchEvent(new W.Event('online'));await wait(30);say(N('滑到一半別支手機有變動：動畫沒斷，內容更新'),D.querySelectorAll('.pg').length===2&&$('#body').textContent.includes('別支手機改的'),$('#body').textContent.slice(0,60));
  await wait(400);mark();say(N('滑完只剩一頁，停在正中'),D.querySelectorAll('.pg').length===1&&Math.abs(box('.pg').left)<1);
  const b=$('#body');b.scrollTop=200;const st=b.scrollTop;say(N('清單捲得動'),st>100,st);T('[data-do=reward][data-id=x5]');await wait(400);mark();say(N('進到獎品是從最上面'),h2()==='修改獎品'&&$('#body').scrollTop===0);
  T('.up');await wait(400);mark();say(N('回來還在剛才捲到的地方'),h2()==='獎品清單'&&Math.abs($('#body').scrollTop-st)<2,[$('#body').scrollTop,st]);
  T('.up');await wait(350);T('[data-do=more]');await wait(350);mark();T('.up');await wait(350);T('#sheet [data-do=kid][data-id=k1]');await wait(350);mark();T('[data-do=del-kid]');await wait(350);mark();say(N('每一頁的上緣、高度、✕ 都在同一個位置'),same.size===1,[...same]);
  say(N('沒有左右超出'),[...D.querySelectorAll('#sheet *')].every(e=>{const r=e.getBoundingClientRect();return!r.width||r.right<=w+1}));
  T('#body [data-do=back]');await wait(350);
  // 鍵盤
  const i=$('#kname');i.focus();W.keyboard(w===320?240:300,30);await wait(50);{const v=W.visualViewport,F=box('#sheet form'),a=i.getBoundingClientRect(),x=box('[data-do=close]'),k=box('#ok');say(N('鍵盤打開：標題、輸入格、存好都在鍵盤上面'),x.top>=v.offsetTop&&F.bottom<=v.offsetTop+v.height+1&&a.top>=box('#body').top&&a.bottom<=box('#body').bottom+1&&k.bottom<=v.offsetTop+v.height,[x.top,F.bottom,a.top,a.bottom,box('#body').bottom,v.height])}
  W.keyboard(0);await wait(30);say(N('鍵盤收起來就回原樣'),Math.round(box('#sheet form').top)===Math.round(top0));
  i.value='改一半';i.dispatchEvent(new W.Event('input',{bubbles:true}));T('[data-do=fruit][data-id=straw]');say(N('選水果時不會收鍵盤、字還在'),D.activeElement===i&&i.isConnected&&i.value==='改一半');
  W.history.back();await wait(500);say(N('返回：回設定，說沒有存'),h2()==='設定'&&/沒有存/.test($('#toast').textContent),[h2(),$('#toast').textContent]);W.history.back();await wait(500);say(N('再返回：關掉，網站還在'),$('#sheet').hidden&&!!$('#hit')&&!$('#app').inert);
  // 往下拉
  T('#set');await wait(350);let hd=$('#sheet header h2');ptr('pointerdown',hd,80);ptr('pointermove',hd,120);say(N('往下拉會跟著手指'),Math.round(box('#sheet form').top-top0)===40,box('#sheet form').top-top0);await wait(250);ptr('pointerup',hd,120);await wait(350);const back=!$('#sheet').hidden&&Math.round(box('#sheet form').top)===Math.round(top0);
  hd=$('#sheet header h2');ptr('pointerdown',hd,80);ptr('pointermove',hd,230);ptr('pointerup',hd,230);await wait(500);say(N('拉一點點會彈回去，拉多就關掉'),back&&$('#sheet').hidden,[back,$('#sheet').hidden]);
  // 聲音開關真的會滑
  T('#set');await wait(350);T('[role=switch]');await wait(60);const m=new W.DOMMatrix(W.getComputedStyle($('.sw'),'::after').transform).e;say(N('聲音開關用滑的'),m>0&&m<22,m);T('[role=switch]');
  // 連按
  T('[data-do=more]');T('.up');T('[data-do=rewards]');T('.up');T('[data-do=more]');await wait(900);say(N('連按很快也不會亂'),h2()==='更多'&&D.querySelectorAll('.pg').length===1&&W.history.state?.sc===2,[h2(),W.history.state]);
  T('[data-do=close]');T('#set');await wait(600);say(N('關到一半又打開'),!$('#sheet').hidden&&h2()==='設定'&&W.history.state?.sc===1&&Math.round(box('#sheet form').top)===Math.round(top0),W.history.state);T('[data-do=close]');await wait(500);
}
(async()=>{for(const w of(new URLSearchParams(location.search).get('w')||'402').split(','))try{await run(+w)}catch(e){say(w+' 中斷 '+e.message,false)}out.push(out.some(x=>x.startsWith('FAIL'))?'有沒過的':'全過');o.textContent=out.join('\n');document.title='done'})();
