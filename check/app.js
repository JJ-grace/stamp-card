/* 集章卡：家人共用版 */
(()=>{
/* ───────── 圖：全部自己畫，viewBox 都是 100×100 ───────── */
// 章：單色墨水印，白色是沒沾到墨的地方。free = 一開始就能用
const face='<g fill="#fff"><circle cx="40" cy="47" r="4.5"/><circle cx="60" cy="47" r="4.5"/></g><path d="M41 58q9 9 18 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>';
const petals=[0,60,120,180,240,300].map(a=>`<circle cx="50" cy="23" r="16.5" transform="rotate(${a} 50 50)"/>`).join('');
const STAMPS=[
 {id:'star',name:'星星',free:1,c:'#f29a00',d:`<path d="M50 11 61.5 36 89 39.500 68.500 58.500 74 86 50 72 26 86 31.500 58.500 11 39.500 38.500 36Z" stroke="#f29a00" stroke-width="11" stroke-linejoin="round"/>${face}`},
 {id:'flower',name:'小花',free:1,c:'#e63e78',d:`${petals}<circle cx="50" cy="50" r="19"/><circle cx="50" cy="50" r="15" fill="#fff"/><circle cx="50" cy="50" r="9"/>`},
 {id:'paw',name:'腳印',free:1,c:'#8b5430',d:'<ellipse cx="18" cy="45" rx="10" ry="13.500" transform="rotate(-24 18 45)"/><ellipse cx="38" cy="24" rx="11" ry="15" transform="rotate(-8 38 24)"/><ellipse cx="62" cy="24" rx="11" ry="15" transform="rotate(8 62 24)"/><ellipse cx="82" cy="45" rx="10" ry="13.500" transform="rotate(24 82 45)"/><path d="M50 46c13 0 17 10 23 17 9 11 2 26-11 25-5 0-8-2-12-2s-7 2-12 2c-13 1-20-14-11-25 6-7 10-17 23-17Z"/>'},
 {id:'smile',name:'笑臉',free:1,c:'#f2661b',d:'<circle cx="50" cy="50" r="42"/><g fill="#fff"><ellipse cx="36" cy="42" rx="5.500" ry="7.500"/><ellipse cx="64" cy="42" rx="5.500" ry="7.500"/><path d="M27 57h46c0 13-10 22-23 22S27 70 27 57Z"/></g><path d="M39 72c5-7 17-7 22 0-6 5-16 5-22 0Z"/>'},
 {id:'heart',name:'愛心',free:1,c:'#dc2038',d:'<path d="M50 88C18 66 8 50 8 34 8 20 18 11 30 11c9 0 16 5 20 12 4-7 11-12 20-12 12 0 22 9 22 23 0 16-10 32-42 54Z"/><path d="M20 36c0-8 5-13 12-13" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'},
 {id:'fish',name:'小魚',free:1,c:'#1a7fd4',d:'<path d="M66 50 92 28c4 14 4 30 0 44Z" stroke="#1a7fd4" stroke-width="5" stroke-linejoin="round"/><path d="M42 26 52 11c8 4 12 10 13 17Z"/><ellipse cx="41" cy="50" rx="35" ry="26"/><circle cx="25" cy="44" r="6.500" fill="#fff"/><circle cx="24" cy="44" r="3"/><g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M40 35q9 7 0 14M40 52q9 7 0 14M55 41q9 8 0 17M12 57q5 3 9 0"/></g>'},
 {id:'dino',name:'恐龍',c:'#2b9348',d:'<path d="M40 26 52 24 48 38 62 37 58 50 73 51 68 62" stroke="#2b9348" stroke-width="4" stroke-linejoin="round"/><path d="M8 24C8 13 17 8 26 9c10 1 16 8 16 18 0 7-2 10 2 15 5 5 14 5 22 11 9 7 14 17 27 17 3 0 4 4 1 6-6 4-14 5-21 3v8c0 3-2 5-5 5h-6c-3 0-5-2-5-5v-6H42v6c0 3-2 5-5 5h-6c-3 0-5-2-5-5V72c-4-10-2-21-3-31-1-3-3-4-6-4-6-1-9-6-9-13Z"/><circle cx="24" cy="20" r="4" fill="#fff"/><path d="M11 29q6 3 12 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><g fill="#fff"><circle cx="45" cy="60" r="4"/><circle cx="58" cy="66" r="4.500"/><circle cx="37" cy="50" r="3"/></g>'},
 {id:'rocket',name:'火箭',c:'#5140cf',d:'<path d="M33 48 15 66v17l18-10ZM67 48l18 18v17L67 73Z"/><path d="M50 5c14 11 20 27 20 43 0 10-2 19-5 26H35c-3-7-5-16-5-26C30 32 36 16 50 5Z"/><circle cx="50" cy="38" r="11" fill="#fff"/><circle cx="50" cy="38" r="6"/><path d="M36 62h28" stroke="#fff" stroke-width="4"/><path d="M39 78h22c0 9-5 11-11 19-6-8-11-10-11-19Z"/>'},
 {id:'crown',name:'皇冠',c:'#c98a00',d:'<path d="M14 32 34 50 50 20 66 50 86 32 79 74H21Z" stroke="#c98a00" stroke-width="6" stroke-linejoin="round"/><circle cx="14" cy="29" r="8"/><circle cx="50" cy="16" r="9"/><circle cx="86" cy="29" r="8"/><rect x="18" y="80" width="64" height="9" rx="4.500"/><g fill="#fff"><circle cx="50" cy="61" r="6.500"/><circle cx="32" cy="63" r="4"/><circle cx="68" cy="63" r="4"/></g>'},
 {id:'rainbow',name:'彩虹',c:'#d93a4c',d:'<g fill="none" stroke-width="10"><path d="M12 72a38 38 0 0 1 76 0" stroke="#e0384b"/><path d="M23 72a27 27 0 0 1 54 0" stroke="#f0a012"/><path d="M34 72a16 16 0 0 1 32 0" stroke="#2f8fd8"/></g><g fill="#7a8fb8"><path d="M8 84a9 9 0 0 1 3-17 11 11 0 0 1 21 2 8 8 0 0 1 3 15ZM65 84a9 9 0 0 1 3-17 11 11 0 0 1 21 2 8 8 0 0 1 3 15Z"/></g>'},
 {id:'butterfly',name:'蝴蝶',c:'#a22fc4',d:'<path d="M46 46C38 20 18 10 9 18s-2 34 34 36ZM54 46c8-26 28-36 37-28s2 34-34 36Z"/><path d="M45 54c-22 0-31 12-27 24s22 12 28-12ZM55 54c22 0 31 12 27 24s-22 12-28-12Z"/><rect x="45.500" y="32" width="9" height="50" rx="4.500"/><path d="M48 33C46 22 41 17 36 15M52 33c2-11 7-16 12-18" fill="none" stroke="#a22fc4" stroke-width="3.500" stroke-linecap="round"/><g fill="#fff"><circle cx="24" cy="30" r="6.500"/><circle cx="76" cy="30" r="6.500"/><circle cx="31" cy="71" r="5"/><circle cx="69" cy="71" r="5"/></g>'},
 {id:'train',name:'火車',c:'#cf3a22',d:'<path d="M10 20h36v9h-4v14h16V28h-4v-9h20v9h-4v15h10c7 0 11 6 11 13v14H8V43h5V29h-3Z"/><rect x="19" y="32" width="17" height="14" rx="2" fill="#fff"/><path d="M12 58h76" stroke="#fff" stroke-width="4"/><circle cx="26" cy="76" r="14"/><circle cx="56" cy="78" r="12"/><circle cx="80" cy="78" r="12"/><g fill="#fff"><circle cx="26" cy="76" r="6"/><circle cx="56" cy="78" r="5"/><circle cx="80" cy="78" r="5"/></g>'},
 {id:'cat',name:'小貓',c:'#39406a',d:'<path d="M14 10c10 2 17 8 22 14 9-3 19-3 28 0 5-6 12-12 22-14 3 13 3 24 1 33 3 6 4 11 4 16 0 19-18 31-41 31S9 78 9 59c0-5 1-10 4-16-2-9-2-20 1-33Z"/><g fill="#fff"><ellipse cx="33" cy="52" rx="7" ry="9"/><ellipse cx="67" cy="52" rx="7" ry="9"/><path d="M45 64h10l-5 6Z"/></g><circle cx="34" cy="53" r="4"/><circle cx="66" cy="53" r="4"/><path d="M50 70c0 7-9 8-11 3M50 70c0 7 9 8 11 3M20 66 6 63M20 73 7 76M80 66l14-3M80 73l13 3" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'},
 {id:'whale',name:'鯨魚',c:'#0f6ea8',d:'<path d="M6 60c0-20 15-32 34-32 22 0 30 16 41 18 5 1 8-3 8-8-7 0-12-5-12-13 6-1 11 1 14 5 2-5 6-8 6-8 5 8 2 16-3 19 3 27-14 47-46 47C22 88 6 78 6 60Z"/><circle cx="23" cy="55" r="4.500" fill="#fff"/><path d="M8 66c8 8 20 8 28 1M42 84c-2-5-2-10 0-15M54 84c-2-6-1-12 2-17M66 79c-1-5 1-10 4-14" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/><path d="M36 24c0-8-3-13-11-13M38 24c0-8 3-13 11-13" fill="none" stroke="#0f6ea8" stroke-width="5" stroke-linecap="round"/>'},
];
// 小朋友的水果，連底色一起決定
const eyes=(x,y,g=9,c='#3a2320')=>`<g fill="${c}"><circle cx="${x-g}" cy="${y}" r="3.600"/><circle cx="${x+g}" cy="${y}" r="3.600"/></g><path d="M${x-5} ${y+6}q5 5 10 0" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
const FRUITS=[
 {id:'melon',name:'西瓜',bg:'#5cc98a',deep:'#0a3d23',soft:'#e2f6ea',d:`<g transform="translate(-4 -15) scale(1.08 1.22)"><path d="M6 34a45 45 0 0 0 88 0Z" fill="#1f8f4d"/><path d="M12 34a39 39 0 0 0 76 0Z" fill="#eafbd8"/><path d="M17 34a34 34 0 0 0 66 0Z" fill="#ff5464"/><g fill="#5a1420"><ellipse cx="28" cy="43" rx="2.300" ry="3.600"/><ellipse cx="72" cy="43" rx="2.300" ry="3.600"/><ellipse cx="38" cy="59" rx="2.300" ry="3.600"/><ellipse cx="62" cy="59" rx="2.300" ry="3.600"/></g>${eyes(50,44,9)}</g>`},
 {id:'grape',name:'葡萄',bg:'#ab90f0',deep:'#2b1460',soft:'#efe9ff',d:`<path d="M50 24c0-8 3-13 8-17" stroke="#7a5232" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 20c8-10 22-10 30-3-7 9-20 12-30 3Z" fill="#4db05f"/><g fill="#7a48c9"><circle cx="26" cy="38" r="14"/><circle cx="50" cy="34" r="14"/><circle cx="74" cy="38" r="14"/><circle cx="38" cy="78" r="13"/><circle cx="62" cy="78" r="13"/><circle cx="50" cy="86" r="11"/></g><g fill="#8d5ddb"><circle cx="33" cy="57" r="15"/><circle cx="67" cy="57" r="15"/><circle cx="50" cy="56" r="17"/></g><circle cx="21" cy="33" r="3.500" fill="#cdb4ff"/><circle cx="69" cy="33" r="3.500" fill="#cdb4ff"/>${eyes(50,55,9,'#fff')}`},
 {id:'straw',name:'草莓',bg:'#ff9fbd',deep:'#650d33',soft:'#ffe8ef',d:`<path d="M50 94C30 88 11 62 13 42c2-16 20-20 37-14 17-6 35-2 37 14 2 20-17 46-37 52Z" fill="#f0344f"/><path d="M50 32c-10 8-22 6-28-3 8-1 11-3 14-9 5 2 9 1 12-6h4c3 7 7 8 12 6 3 6 6 8 14 9-6 9-18 11-28 3Z" fill="#3fa557"/><g fill="#ffd98a"><ellipse cx="26" cy="46" rx="2" ry="3"/><ellipse cx="74" cy="46" rx="2" ry="3"/><ellipse cx="32" cy="66" rx="2" ry="3"/><ellipse cx="68" cy="66" rx="2" ry="3"/><ellipse cx="50" cy="78" rx="2" ry="3"/></g>${eyes(50,52,10,'#4b0716')}`},
 {id:'orange',name:'橘子',bg:'#ffab47',deep:'#572800',soft:'#fff0dc',d:`<circle cx="50" cy="56" r="37" fill="#f57f17"/><path d="M50 93a37 37 0 0 0 26-63c6 26-8 50-26 63Z" fill="#dd6a08"/><path d="M50 23c2-6 1-9-1-13" stroke="#7a5232" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 19c8-11 22-11 30-4-7 9-20 13-30 4Z" fill="#4db05f"/><circle cx="31" cy="40" r="5" fill="#ffc078"/>${eyes(48,56,11)}`},
 {id:'banana',name:'香蕉',bg:'#ffd94a',deep:'#4a3600',soft:'#fff5cc',d:`<path d="M72 8c4-1 8 1 8 4l-1 9c13 26 1 62-32 69-15 3-29-2-35-10-2-4 1-7 5-7 27-1 47-20 50-52Z" fill="#ffc61a" stroke="#b97f00" stroke-width="3" stroke-linejoin="round"/><path d="M75 24c6 26-7 51-35 60" fill="none" stroke="#d99a00" stroke-width="3" stroke-linecap="round"/><path d="M71 9c4-2 8 0 9 3l-1 7-9 1Z" fill="#6b4a12"/><path d="M12 80c-2-3 0-7 5-7l3 9Z" fill="#6b4a12"/>${eyes(59,56,8)}`},
 {id:'blue',name:'藍莓',bg:'#86b6ff',deep:'#0c2a60',soft:'#e6f0ff',d:`<circle cx="50" cy="55" r="38" fill="#3f63c9"/><path d="M50 93a38 38 0 0 0 28-64c4 28-10 52-28 64Z" fill="#2f4da6"/><path d="M50 12l6 11 13-3-4 12 9 8-13 3-3 9-8-6-8 6-3-9-13-3 9-8-4-12 13 3Z" fill="#22377d"/><circle cx="25" cy="46" r="5" fill="#9db7ff"/>${eyes(49,66,11,'#fff')}`},
 {id:'apple',name:'蘋果',bg:'#ff8474',deep:'#5a0f0b',soft:'#ffe9e5',d:`<path d="M50 29c-9-7-24-6-32 4-10 13-5 38 9 53 7 8 15 8 23 4 8 4 16 4 23-4 14-15 19-40 9-53-8-10-23-11-32-4Z" fill="#d92b2b"/><path d="M73 86c14-15 19-40 9-53-3-4-8-7-13-8 9 21 2 47-12 66 6 1 11-1 16-5Z" fill="#b81e22"/><path d="M50 30c-1-9 1-15 5-20" stroke="#6b4a2a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M55 22c5-11 18-13 27-9-4 10-16 15-27 9Z" fill="#4db05f"/><ellipse cx="27" cy="45" rx="4.500" ry="7" fill="#ff8b80" transform="rotate(20 27 45)"/>${eyes(48,57,11,'#fff')}`},
 {id:'pine',name:'鳳梨',bg:'#52cbc6',deep:'#053c3b',soft:'#ddf6f4',d:`<path d="M50 36C40 30 28 26 24 14c10 0 15 4 19 9-1-8 2-15 7-20 5 5 8 12 7 20 4-5 9-9 19-9-4 12-16 16-26 22Z" fill="#2f9a50"/><ellipse cx="50" cy="64" rx="27" ry="32" fill="#ffbe2e"/><g stroke="#dd8f0c" stroke-width="3" fill="none"><path d="M26 52l30 42M35 38l40 38M24 70l16 24M50 32l27 28M74 52 44 94M65 38 25 76M76 70 60 94M50 32 23 60"/></g><ellipse cx="50" cy="64" rx="18" ry="13" fill="#ffd467"/>${eyes(50,61,9)}`},
];
// 獎品圖
const GIFTS=[
 {id:'ice',name:'冰淇淋',d:'<path d="M28 52h44L50 95Z" fill="#e3a24f"/><path d="M36 54l22 26M50 54l14 14M64 54 42 80M50 54 36 68" stroke="#b97a2a" stroke-width="3"/><path d="M24 52c-6 0-9-9-2-13C20 22 33 8 50 8s30 14 28 31c7 4 4 13-2 13-3 5-10 5-13 1-4 5-11 5-14 0-3 5-10 4-13-1-3 4-10 4-12 0Z" fill="#ff9db8"/><path d="M33 32c1-8 6-13 13-15" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="57" cy="9" r="7" fill="#d9203a"/><g stroke-width="4" stroke-linecap="round"><path d="M60 26l5 4" stroke="#4aa3e0"/><path d="M48 36l5-3" stroke="#ffd23f"/><path d="M66 40h5" stroke="#57b86a"/></g>'},
 {id:'cake',name:'蛋糕',d:'<path d="M10 58h80v26a7 7 0 0 1-7 7H17a7 7 0 0 1-7-7Z" fill="#f2c078"/><path d="M10 71h80v7H10Z" fill="#e2465f"/><path d="M10 50a10 10 0 0 1 10-10h60a10 10 0 0 1 10 10v12c0 6-8 6-9 0-1 8-11 8-12 0-1 6-11 6-12 0-1 8-11 8-12 0-1 6-11 6-12 0-1 8-11 8-12 0-1 6-11 6-11 0Z" fill="#fff" stroke="#e7b9c4" stroke-width="2.500"/><g stroke-width="6" stroke-linecap="round"><path d="M30 38V25" stroke="#4aa3e0"/><path d="M50 38V25" stroke="#e2465f"/><path d="M70 38V25" stroke="#57b86a"/></g><g fill="#ffb01f"><path d="M30 6c6 7 5 13 0 13s-6-6 0-13ZM50 6c6 7 5 13 0 13s-6-6 0-13ZM70 6c6 7 5 13 0 13s-6-6 0-13Z"/></g>'},
 {id:'cookie',name:'餅乾',d:'<path d="M50 9a41 41 0 1 0 41 43c-7 2-13-2-14-9-8 2-14-5-12-12-8 0-15-9-15-22Z" fill="#d99a52"/><path d="M50 91a41 41 0 0 0 41-39c-2 .6-4 .6-6 0-4 19-20 31-43 30-7 0-13-2-18-5 7 9 16 14 26 14Z" fill="#b97a35"/><g fill="#5b3219"><circle cx="35" cy="33" r="6"/><circle cx="28" cy="55" r="5"/><circle cx="50" cy="50" r="6.500"/><circle cx="66" cy="62" r="5.500"/><circle cx="45" cy="72" r="5.500"/></g><g fill="#d99a52"><circle cx="72" cy="15" r="4"/><circle cx="84" cy="27" r="3"/></g>'},
 {id:'car',name:'玩具車',d:'<path d="M24 50c4-16 9-24 20-24h16c10 0 15 8 21 24Z" fill="#cfe9fb" stroke="#b81f2c" stroke-width="6"/><path d="M52 27v22" stroke="#b81f2c" stroke-width="6"/><path d="M6 60c0-8 5-12 12-12h64c8 0 13 6 13 13v11a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5Z" fill="#e8323f"/><path d="M6 66h89v6a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5Z" fill="#b81f2c"/><g fill="#2b2f3f"><circle cx="28" cy="76" r="13"/><circle cx="73" cy="76" r="13"/></g><g fill="#dfe4ee"><circle cx="28" cy="76" r="5.500"/><circle cx="73" cy="76" r="5.500"/></g><circle cx="90" cy="58" r="4" fill="#ffd23f"/>'},
 {id:'block',name:'積木',d:'<rect x="8" y="54" width="40" height="38" rx="5" fill="#2f86dd"/><rect x="52" y="54" width="40" height="38" rx="5" fill="#f2b705"/><path d="M50 8 74 50H26Z" fill="#e8434e" stroke="#e8434e" stroke-width="5" stroke-linejoin="round"/><path d="M8 82h40v5a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5Z" fill="#1f66b0"/><path d="M52 82h40v5a5 5 0 0 1-5 5H57a5 5 0 0 1-5-5Z" fill="#c98f00"/><circle cx="28" cy="69" r="8" fill="#fff"/><rect x="64" y="61" width="16" height="16" rx="2" fill="#fff"/>'},
 {id:'book',name:'故事書',d:'<path d="M50 26C38 15 20 15 7 20v62c13-5 31-5 43 6 12-11 30-11 43-6V20c-13-5-31-5-43 6Z" fill="#2f7fc4"/><path d="M50 27C40 18 26 17 13 20v54c13-3 27-2 37 7 10-9 24-10 37-7V20c-13-3-27-2-37 7Z" fill="#fff"/><path d="M50 27v54" stroke="#b9cbdc" stroke-width="3"/><path d="M69 32l4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1Z" fill="#ffc21a"/><circle cx="30" cy="42" r="9" fill="#ff8f6b"/><path d="M19 62c8-2 15-1 22 3" stroke="#7fb86a" stroke-width="5" stroke-linecap="round" fill="none"/>'},
 {id:'tv',name:'看卡通',d:'<path d="M36 8l14 15L66 7" stroke="#6a4a8c" stroke-width="5" stroke-linecap="round" fill="none"/><rect x="7" y="22" width="86" height="62" rx="12" fill="#8a5fc0"/><rect x="15" y="30" width="70" height="46" rx="7" fill="#a9e0ff"/><path d="M15 64c12-10 24-10 35 0s23 8 35-2v7a7 7 0 0 1-7 7H22a7 7 0 0 1-7-7Z" fill="#62bd68"/><circle cx="71" cy="42" r="7" fill="#ffd23f"/><circle cx="40" cy="56" r="13" fill="#ff9d5c"/><path d="M29 50l1-12 9 6ZM51 50l-1-12-9 6Z" fill="#ff9d5c"/><circle cx="35.500" cy="55" r="2.300"/><circle cx="44.500" cy="55" r="2.300"/><path d="M36 60q4 4 8 0" stroke="#000" stroke-width="2.200" fill="none"/><path d="M27 84l-4 9M73 84l4 9" stroke="#5f3e8d" stroke-width="7" stroke-linecap="round"/>'},
 {id:'bear',name:'玩偶',d:'<g fill="#b87840"><circle cx="24" cy="25" r="14"/><circle cx="76" cy="25" r="14"/><circle cx="50" cy="45" r="35"/><ellipse cx="50" cy="86" rx="30" ry="13"/></g><circle cx="24" cy="25" r="7" fill="#e9b98a"/><circle cx="76" cy="25" r="7" fill="#e9b98a"/><ellipse cx="50" cy="56" rx="17" ry="13" fill="#f3d2ac"/><g fill="#38211a"><circle cx="36" cy="40" r="4.500"/><circle cx="64" cy="40" r="4.500"/><ellipse cx="50" cy="51" rx="6" ry="4.500"/></g><path d="M50 55v4M43 60q7 6 14 0" stroke="#38211a" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M50 83 32 75v17ZM50 83l18-8v17Z" fill="#e2465f"/><circle cx="50" cy="83" r="5" fill="#b8263f"/>'},
 {id:'ball',name:'氣球',d:'<path d="M31 62c6 14 14 18 17 34M70 58c-6 16-17 20-21 38M50 48v48" stroke="#7d8597" stroke-width="2.500" fill="none"/><ellipse cx="28" cy="40" rx="20" ry="24" fill="#2f8fe0"/><ellipse cx="73" cy="37" rx="19" ry="23" fill="#ffbf1f"/><ellipse cx="50" cy="29" rx="21" ry="25" fill="#ec3f55"/><path d="M50 54l-5 6h10ZM27 64l-3 6h9ZM74 60l-5 6h9Z" fill="#7d8597"/><g stroke="#fff" stroke-width="4.500" stroke-linecap="round" fill="none"><path d="M39 24c1-6 4-9 8-11M15 35c1-4 2-6 5-8"/></g>'},
 {id:'slide',name:'去公園',d:'<path d="M4 90h92" stroke="#6cbb5a" stroke-width="9" stroke-linecap="round"/><path d="M22 88V24M42 88V24" stroke="#2f7fc4" stroke-width="6" stroke-linecap="round"/><path d="M22 74h20M22 60h20M22 46h20" stroke="#2f7fc4" stroke-width="5"/><path d="M40 36c22 2 22 44 52 46" stroke="#f0463f" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M42 33c24 3 25 42 50 45" stroke="#ffa39e" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M12 25 32 7l20 18Z" fill="#ffc21a" stroke="#ffc21a" stroke-width="4" stroke-linejoin="round"/><circle cx="80" cy="22" r="9" fill="#ffd95a"/>'},
 {id:'ring',name:'玩水',d:'<path d="M2 74c8-7 16-7 24 0s16 7 24 0 16-7 24 0 16 7 24 0v22H2Z" fill="#55b8ea"/><circle cx="50" cy="45" r="28" fill="none" stroke="#fff" stroke-width="20"/><circle cx="50" cy="45" r="28" fill="none" stroke="#f0463f" stroke-width="20" stroke-dasharray="22 22"/><circle cx="50" cy="45" r="38" fill="none" stroke="#a82d2a" stroke-width="2.500"/><circle cx="50" cy="45" r="18" fill="none" stroke="#a82d2a" stroke-width="2.500"/><path d="M2 84c8-7 16-7 24 0s16 7 24 0 16-7 24 0 16 7 24 0v12H2Z" fill="#2f96d4"/>'},
 {id:'gift',name:'小禮物',d:'<rect x="14" y="46" width="72" height="46" rx="5" fill="#2fa58a"/><path d="M14 78h72v9a5 5 0 0 1-5 5H19a5 5 0 0 1-5-5Z" fill="#1f8069"/><rect x="8" y="31" width="84" height="19" rx="5" fill="#3cc0a2"/><path d="M43 31h14v61H43Z" fill="#ffc21a"/><path d="M50 31C36 33 22 27 24 16c2-9 20-9 26 15ZM50 31c14 2 28-4 26-15-2-9-20-9-26 15Z" fill="#ffd95a" stroke="#d99a00" stroke-width="3.500" stroke-linejoin="round"/>'},
];
const UI={
 copy:'<g fill="none" stroke="currentColor" stroke-width="9" stroke-linejoin="round"><rect x="34" y="34" width="50" height="54" rx="9"/><path d="M20 66V21a9 9 0 0 1 9-9h37" stroke-linecap="round"/></g>',
 plus:'<path d="M50 18v64M18 50h64" stroke="currentColor" stroke-width="13" stroke-linecap="round"/>',
 x:'<path d="M24 24l52 52M76 24 24 76" stroke="currentColor" stroke-width="12" stroke-linecap="round"/>',
 gear:`<g fill="currentColor">${[0,45,90,135].map(a=>`<rect x="41" y="6" width="18" height="88" rx="6" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="32"/></g><circle cx="50" cy="50" r="14" fill="var(--deep)"/>`,
 more:'<path d="M36 18 68 50 36 82" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>',
 back:'<path d="M64 18 32 50 64 82" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>',
 lock:'<rect x="16" y="42" width="68" height="50" rx="12" fill="currentColor"/><path d="M30 46V32a20 20 0 0 1 40 0v14" fill="none" stroke="currentColor" stroke-width="12"/>',
 peel:'<circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="10" stroke-dasharray="16 10"/><path d="M32 50h36" stroke="currentColor" stroke-width="12" stroke-linecap="round"/>',
};
const by=list=>Object.fromEntries(list.map(x=>[x.id,x]));
const ST=by(STAMPS),FR=by(FRUITS),GI=by(GIFTS);
const sym=(p,x)=>`<symbol id="${p}-${x.id}" viewBox="0 0 100 100"><g${x.c?` fill="${x.c}"`:''}>${x.d}</g></symbol>`;
const $=id=>document.getElementById(id);
$('defs').innerHTML=STAMPS.map(x=>sym('s',x)).join('')+FRUITS.map(x=>sym('f',x)).join('')+GIFTS.map(x=>sym('g',x)).join('');
const pic=(ref,cls='')=>`<svg viewBox="0 0 100 100" aria-hidden="true"${cls?` class="${cls}"`:''}><use href="#${ref}"/></svg>`;
const ico=n=>`<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">${UI[n]}</svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const still=matchMedia('(prefers-reduced-motion:reduce)');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const clone=o=>JSON.parse(JSON.stringify(o));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);

/* ───────── 資料 ─────────
   base  = 伺服器確認過的樣子；queue = 這支手機做了、還沒確認的動作；S = base 加上 queue，也就是畫面。
   每個動作有自己的 id，先寫進這支手機再送出，沒網路、關掉再開、重送都不會多算或漏算。 */
const SIZES=[10,20,30];               // 想加格數，加在這裡就好
const P='stampcard.';
let KEY=null,NS=null;                 // 由家庭碼算出來的密鑰；家庭碼本身不會送出去
let gate=null,making=false;           // gate = 還在選要開哪一家
let CODE=null;                        // 這一家的家庭碼，存不進手機時只記在這裡
let era=0;                            // 每換一家加 1，上一家還沒回來的回覆就不理它
let base={rev:0,kids:{},rewards:{}},queue=[],S={kids:{},rewards:{}};
let ui={kid:null,pat:{},sound:true,notes:[],sheet:null,draft:null};
let ready=false,localOK=true,net=''; // net: '' 正常、'bad' 連不上
const alive=col=>Object.values(S[col]).filter(d=>!d.gone).sort((a,b)=>a.born-b.born||(a.id<b.id?-1:1));
const kid=()=>{const k=S.kids[ui.kid];return k&&!k.gone?k:alive('kids')[0]};
const isOpen=(k,id)=>ST[id]?.free||k.open.includes(id);
const full=k=>k.card&&k.card.stamps.length>=k.card.size;
const put_=(k,v)=>{try{localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v));localOK=true}catch{localOK=false}};
const get_=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}};
const del_=k=>{try{localStorage.removeItem(k)}catch{}};
function keep(){if(NS)put_(NS+'ui',{kid:ui.kid,pat:ui.pat,sound:ui.sound,notes:ui.notes,tip:ui.tip})}
/* 家庭碼：12 個字，沒有 0 O 1 I L，約 7.9×10^17 種。和說話遊戲的碼各自獨立，不能互用。
   密鑰 = SHA-256(固定字樣 + 家庭碼) 的前 32 個十六進位字，資料庫只存密鑰再算一次的 SHA-256。 */
const ABC='23456789ABCDEFGHJKMNPQRSTUVWXYZ';
function newCode(){let c='';while(c.length<12)for(const n of crypto.getRandomValues(new Uint8Array(24)))if(n<248&&c.length<12)c+=ABC[n%31];return c}
const showCode=c=>c.match(/.{4}/g).join('-');
function readCode(t){ // 大小寫、全形、空格、橫線都可以；整段訊息貼進來也找得到
  const x=t.normalize('NFKC').toUpperCase().replace(/HTTPS?:\/\/[!-~]+/g,' '),a=`[${ABC}]{4}`,sep='[\\s\\-\u2010-\u2015]*',four=`(${a}${sep}${a}${sep}${a})(?![A-Z0-9])`;
  const m=x.match(new RegExp('家庭碼\\s*:?\\s*'+four))||x.match(new RegExp('(?:^|[^A-Z0-9])'+four)); // 先找「家庭碼：」後面的
  const c=(m?m[1]:x).replace(/[^A-Z0-9]/g,'');
  return new RegExp(`^[${ABC}]{12}$`).test(c)?c:null;
}
const invite=c=>`一起幫小朋友蓋章！\n1. 打開集章卡：${SITE}\n2. 按「輸入家庭碼，和家人共用」\n3. 家庭碼：${showCode(c)}\n這組碼只給家人，請不要轉傳。`;
async function keyOf(code){const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('stampcard-family|'+code));return[...new Uint8Array(h)].slice(0,16).map(b=>b.toString(16).padStart(2,'0')).join('')}

// 這支手機記得哪些家：key = 平常用的那家，fams = 全部 [{k:密鑰,c:家庭碼}]。舊版只存密鑰，沒有家庭碼
const good=s=>/^[a-z0-9]{32}$/.test(s||'')?s:null;
const raw=k=>{try{return localStorage.getItem(k)}catch{return null}};
const saved=()=>good(raw(P+'key'));
function fams(){
  const out=[];
  for(const x of [saved(),...[get_(P+'fams')].flat()]){
    const f=typeof x==='string'?{k:x,c:null}:x;if(!good(f?.k))continue;
    const had=out.find(y=>y.k===f.k);if(had)had.c||=f.c||null;else out.push({k:f.k,c:f.c||null});
  }
  return out;
}
const codeOf=k=>fams().find(f=>f.k===k)?.c||(k===KEY?CODE:null);
function remember(k,c){const all=fams();put_(P+'fams',[{k,c:c||all.find(f=>f.k===k)?.c||null},...all.filter(f=>f.k!==k)]);put_(P+'key',k)}
function forget(k){
  const left=fams().filter(f=>f.k!==k);put_(P+'fams',left);
  if(saved()===k)left[0]?put_(P+'key',left[0].k):del_(P+'key');
}
const who=k=>{const n=Object.values(get_(P+k.slice(0,6)+'.base')?.kids||{}).filter(x=>!x.gone).sort((a,b)=>a.born-b.born).map(x=>x.name);return n.length?n.slice(0,3).join('、')+(n.length>3?' 等':''):'還沒加小朋友'};
const SITE=location.origin+location.pathname+'?openExternalBrowser=1'; // 參數是給 LINE 的：用手機的瀏覽器開，不用 LINE 裡面的
const standalone=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;

// 跟資料庫裡 stampcard.apply 同一套規則；回傳 '' = 可以，其他 = 不行的原因
function apply(st,o){
  if(o.t==='kid_add'){st.kids[o.kid]??={id:o.kid,born:o.born,fruit:o.fruit,name:o.name,open:[],gone:false,card:null,last:null};return''}
  if(o.t==='reward_add'){st.rewards[o.reward]??={id:o.reward,born:o.born,icon:o.icon,name:o.name,gone:false};return''}
  if(o.t.startsWith('reward_')){
    const r=st.rewards[o.reward];if(!r)return'gone';
    if(o.t==='reward_edit'){r.icon=o.icon;r.name=o.name}else r.gone=o.gone;
    return'';
  }
  const k=st.kids[o.kid],c=k?.card;
  if(!k)return'gone';
  if(o.t==='kid_edit'){k.fruit=o.fruit;k.name=o.name;return''}
  if(o.t==='kid_gone'){k.gone=o.gone;return''}
  if(k.gone)return'gone';
  if(o.t==='card_open'){if(c)return'has_card';k.card={id:o.card,size:o.size,reward:o.reward,stamps:[]};return''}
  if(o.t==='unredeem'){
    if(c||k.last?.id!==o.card)return'card';
    const{unlocked,...was}=k.last;k.card=was;k.last=null;
    if(unlocked)k.open=k.open.filter(x=>x!==was.reward.id);
    return'';
  }
  if(!c||c.id!==o.card)return'card';
  if(o.t==='card_edit'){if(o.size<c.stamps.length)return'size';c.size=o.size;c.reward=o.reward;return''}
  if(o.t==='stamp'){if(full(k))return'full';c.stamps.push({s:o.s,p:o.p});return''}
  if(o.t==='peel'){c.stamps=c.stamps.filter(x=>x.s!==o.s);return''}
  if(o.t==='redeem'){
    if(!full(k))return'notfull';
    const w=c.reward,unlocked=w.t==='s'&&!k.open.includes(w.id);
    k.last={...c,unlocked};k.card=null;if(unlocked)k.open.push(w.id);
    return'';
  }
  return'bad';
}
function rebuild(){S=clone({kids:base.kids,rewards:base.rewards});for(const o of queue)apply(S,o)}
function op(t,args){
  const o={id:uid()+uid(),n:Math.max(Date.now(),(queue.at(-1)?.n||0)+1),t,...args};
  const no=apply(S,o);if(no)return no;
  queue.push(o);put_(NS+'op.'+o.id,o);keep();
  clearTimeout(lateT);lateT=setTimeout(warn,3000);
  lastTouch=Date.now();sync();
  return'';
}
function loadOps(){ // 上次沒送完的，或同一支手機另一個分頁留下的
  const have=new Set(queue.map(o=>o.id));let more=false;
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(NS+'op.')&&!have.has(k.slice((NS+'op.').length))){const o=get_(k);if(o?.id){queue.push(o);more=true}}}}catch{}
  if(more){queue.sort((a,b)=>a.n-b.n);rebuild()}
  return more;
}

/* ───────── 跟伺服器同步 ───────── */
let busy=false,again=false,known=false,fails=0,timer,lateT,lastTouch=Date.now();
async function call(fn,body){
  const ctl=new AbortController,t=setTimeout(()=>ctl.abort(),12000);
  try{
    const r=await fetch(CONFIG.url+'/rest/v1/rpc/'+fn,{method:'POST',signal:ctl.signal,cache:'no-store',referrerPolicy:'no-referrer',credentials:'omit',
      headers:{'Content-Type':'application/json',apikey:CONFIG.key},body:JSON.stringify(body)});
    if(!r.ok)throw Error('http '+r.status);
    return await r.json();
  }finally{clearTimeout(t)}
}
async function sync(){
  if(!KEY)return;
  if(busy){again=true;return}
  const mine=era;
  busy=true;clearTimeout(timer);
  try{
    do{
      again=false;
      const batch=queue.slice(0,30);
      const r=batch.length?await call('stampcard_act',{p_key:KEY,p_ops:batch.map(({n,...o})=>o)}):await call('stampcard_pull',{p_key:KEY,p_rev:base.rev});
      if(mine!==era)return; // 等回覆的時候已經換到別家了
      if(!r?.ok){const c=codeOf(KEY);forget(KEY);out();gate={at:'code',msg:c?'gone':'old'};return draw()} // 沒有這一家了
      if(!known){known=true;remember(KEY,CODE)} // 伺服器認得才記下來
      if(batch.length){
        const done=new Set(r.results.map(x=>x.id));
        queue=queue.filter(o=>!done.has(o.id));
        tell(r.results.filter(x=>x.why).map(x=>({why:x.why,...batch.find(o=>o.id===x.id)})));
      }
      if(r.state){
        base={rev:r.rev,kids:by(r.state.kids),rewards:by(r.state.rewards)};put_(NS+'base',base);
        lastTouch=Math.max(lastTouch,ready&&!batch.length?Date.now():0);
      }
      // 確認結果存好之後才把動作從手機刪掉
      for(const x of r.results||[])del_(NS+'op.'+x.id);
      fails=0;net='';
      if(r.state||batch.length){rebuild();go();refresh()}else go();
    }while(again||queue.length);
  }catch{if(mine!==era)return;fails++;net='bad'}
  busy=false;
  warn();if(!ready&&net)draw();plan();
}
// 打開著的時候每 4 秒問一次；五分鐘沒動靜改成 15 秒；切走就停
function plan(){
  clearTimeout(timer);if(document.hidden||!KEY)return;
  timer=setTimeout(()=>{if(loadOps())refresh();sync()},fails?Math.min(3000*2**(fails-1),30000):Date.now()-lastTouch<300000?4000:15000);
}
const wakeUp=()=>{if(document.hidden||!KEY)return;lastTouch=Date.now();fails=0;if(loadOps())refresh();sync()};
document.addEventListener('visibilitychange',wakeUp);addEventListener('pageshow',e=>e.persisted&&wakeUp());addEventListener('online',wakeUp);
// 沒算進去的動作一定說出來，看過按掉才消失
function tell(list){
  if(!list.length)return;
  const name=o=>base.kids[o.kid]?.name||S.kids[o.kid]?.name||'小朋友',lost={};
  for(const o of list)if(o.t==='stamp'){const key=o.kid+'/'+o.why;(lost[key]??={o,n:0}).n++}
  for(const{o,n}of Object.values(lost)){
    const why={full:'卡片已經在另一支手機蓋滿',card:'卡片已經在另一支手機換過',gone:'已經在另一支手機刪掉'}[o.why]||'動作對不起來';
    ui.notes.push(`${name(o)}：${why}，這支手機蓋的 ${n} 個章沒有算進去。`);
  }
  for(const o of list){
    if(o.t==='stamp'||o.t==='peel')continue;
    if(o.why==='card'&&o.t==='redeem')continue; // 兩支手機都按了已兌換，結果一樣
    ui.notes.push({card_open:`${name(o)}：另一支手機先開好卡了，這支手機開的卡沒有用到。`,card_edit:`${name(o)}：卡片剛被另一支手機動過，這次沒有改到。`,
      redeem:`${name(o)}：另一支手機扣了章，卡片還沒集滿，兌換沒有算。`,unredeem:`${name(o)}：新卡已經開了，兌換不能復原。`}[o.t]||'有一個修改沒有存進去，請再改一次。');
  }
  ui.notes=[...new Set(ui.notes)].slice(-6);keep();
}
function go(){if(!ready){ready=true;draw()}}

/* ───────── 聲音：全部現場合成 ───────── */
let ac=null,stale=false;
document.addEventListener('visibilitychange',()=>{if(document.hidden)stale=true});
function wake(){ // 在按下去的當下呼叫；切出去再回來就重開一個，iPhone 才不會沒聲音
  if(!ui.sound)return null;
  try{
    if(stale&&ac){ac.close().catch(()=>{});ac=null}
    stale=false;
    ac??=new (window.AudioContext||window.webkitAudioContext)();
    if(ac.state!=='running')ac.resume().catch(()=>{});
    return ac;
  }catch{return null}
}
function tone(t,f,len,vol,type='sine',to){
  const o=ac.createOscillator(),g=ac.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+len);
  o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len+.02);
}
const bell=(t,f,v=.22)=>{tone(t,f,.7,v);tone(t,f*2.76,.25,v*.25);tone(t,f*2,.4,v*.3)};
function thud(t){
  tone(t,170,.2,.9,'sine',48);tone(t,90,.12,.4,'triangle',50);
  const n=ac.createBufferSource(),b=ac.createBuffer(1,ac.sampleRate*.06,ac.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**2;
  const l=ac.createBiquadFilter(),g=ac.createGain();l.type='lowpass';l.frequency.value=1500;g.gain.value=.5;
  n.buffer=b;n.connect(l).connect(g).connect(ac.destination);n.start(t);
}
const SCALE=[0,2,4,7,9];
const note=i=>392*2**((SCALE[i%5]+12*Math.floor(i/5))/12);
const play={
  stamp(n,size,delay){if(!wake())return;const t=ac.currentTime+delay;thud(t);bell(t+.13,note(Math.round((n-1)/(size-1)*12)))},
  peel(){if(!wake())return;const t=ac.currentTime+.01;tone(t,520,.22,.25,'triangle',180);tone(t+.16,200,.1,.3,'sine',120)},
  tick(){if(!wake())return;tone(ac.currentTime+.01,880,.07,.12,'triangle')},
  party(delay){if(!wake())return;const t=ac.currentTime+delay;
    [0,2,4,5].forEach((k,i)=>bell(t+i*.14,note(k+2),.24));
    [5,7,9].forEach(k=>bell(t+.66,note(k),.2));[10,11,12,14].forEach((k,i)=>bell(t+1.0+i*.09,note(k),.09));},
};

/* ───────── 卡片：彎彎的路，盡頭是獎品 ───────── */
function layout(size){
  const cols=size<=10?3:size<=20?4:5,cw=360/cols,r=[34,31,27][cols-3],R=[50,43,37][cols-3],rh=[84,79,67][cols-3];
  const pts=[];const n=size-1;
  for(let i=0;i<n;i++){const row=Math.floor(i/cols),c=i%cols;pts.push({x:cw*((row%2?cols-1-c:c)+.5),y:r+8+row*rh,r})}
  const row=Math.floor(n/cols),c=n%cols,alone=c===0,top=r+8+row*rh;
  const y=top+(R-r)*(alone?1:.45),x=alone?180:cw*((row%2?cols-1-c:c)+.5);
  pts.push({x,y,r:R});
  let d='M'+pts.slice(0,-1).map(p=>p.x+' '+p.y).join('L');
  if(alone){const l=pts[n-1];d+=`L${l.x} ${y}`}
  return{pts,d:d+`L${x} ${y}`,H:y+R+8};
}
const prize=(w)=>w.t==='s'?'s-'+w.id:'g-'+w.icon;
const prizeName=w=>w.t==='s'?(ST[w.id]?.name||'新')+'章':w.name;
const tilt=i=>((i*47)%31)-15;
const put=(ref,x,y,s,rot=0,extra='')=>`<g transform="translate(${x} ${y}) rotate(${rot})"${extra}><use href="#${ref}" x="${-s/2}" y="${-s/2}" width="${s}" height="${s}"/></g>`;
const spark='<path d="M0-9Q1-1 9 0 1 1 0 9-1 1-9 0-1-1 0-9Z" fill="#ffc21a"/>';
function board(k,hide=-1){
  const c=k.card,L=layout(c.size),n=c.stamps.length,last=c.size-1;
  let h=`<path d="${L.d}" fill="none" stroke="var(--soft)" stroke-width="${L.pts[0].r*1.25}" stroke-linejoin="round" stroke-linecap="round"/>`;
  L.pts.forEach((p,i)=>{
    const done=i<n&&i!==hide;
    if(i===last){
      const m=p.r*.72;
      h+=`<g${!done&&c.size-n<=3&&n<c.size?' class="near"':''}><circle cx="${p.x}" cy="${p.y}" r="${p.r}" fill="#fff" stroke="var(--deep)" stroke-width="4"/><circle cx="${p.x}" cy="${p.y}" r="${p.r-6}" fill="var(--soft)"/>${put(prize(c.reward),p.x,p.y,p.r*1.36)}${c.reward.t==='s'?[[-m,-m*.6],[m,-m*.7],[m*.8,m*.8]].map(([a,b])=>`<g transform="translate(${p.x+a} ${p.y+b})">${spark}</g>`).join(''):''}</g>`;
      if(done)h+=put('s-'+c.stamps[i].p,p.x+p.r*.5,p.y+p.r*.42,p.r*1.15,tilt(i),` data-i="${i}"`);
      return;
    }
    h+=`<circle cx="${p.x}" cy="${p.y}" r="${p.r-2}" fill="#fff"/>`;
    if(done)h+=put('s-'+c.stamps[i].p,p.x,p.y,p.r*2.02,tilt(i),` data-i="${i}"`);
    else h+=`<circle${i===n?' class="next"':''} cx="${p.x}" cy="${p.y}" r="${p.r-3}" fill="none" stroke="var(--deep)" stroke-width="${i===n?4:2}" ${i===n?'':'stroke-dasharray="5 6" opacity=".45"'}/><text class="num" x="${p.x}" y="${p.y+1}">${i+1}</text>`;
  });
  return `<svg viewBox="0 0 360 ${L.H}" role="img" aria-label="${n} 個章，共 ${c.size} 格">${h}</svg>`;
}
function toolSVG(id){
  return `<svg viewBox="0 0 128 160" width="128" height="160" aria-hidden="true"><path d="M50 52h28l7 50H43Z" fill="#c98a4b"/><path d="M68 52h10l7 50H72Z" fill="#a56a30"/><circle cx="64" cy="32" r="27" fill="#d99a5a"/><path d="M64 59a27 27 0 0 0 19-46c2 20-6 36-19 46Z" fill="#b57738"/><circle cx="54" cy="22" r="6" fill="#f0c795"/><rect x="14" y="98" width="100" height="36" rx="9" fill="#d99a5a"/><path d="M14 118h100v7a9 9 0 0 1-9 9H23a9 9 0 0 1-9-9Z" fill="#b57738"/><use href="#s-${id}" x="50" y="102" width="28" height="28"/><rect x="18" y="134" width="92" height="14" rx="4" fill="${ST[id].c}"/></svg>`;
}

/* ───────── 畫面 ───────── */
function paint(k){
  const f=FR[k?k.fruit:'banana']||FRUITS[0],b=document.body.style;
  b.setProperty('--bg',f.bg);b.setProperty('--deep',f.deep);b.setProperty('--soft',f.soft);
  $('deco').innerHTML=[[-40,8,-18],[74,-4,20],[62,34,-12],[-14,48,14],[78,72,10],[8,84,-22]].map(([x,y,r],i)=>
    `<svg viewBox="0 0 100 100" style="left:${x}%;top:${y}%;transform:rotate(${r}deg)"><use href="#f-${k?f.id:FRUITS[i].id}"/></svg>`).join('');
}
const heroSVG=`<svg class="hero" viewBox="0 0 290 208" aria-hidden="true"><g transform="rotate(-5 145 120)"><rect x="22" y="66" width="246" height="116" rx="20" fill="#fff"/><rect x="22" y="66" width="246" height="116" rx="20" fill="none" stroke="var(--deep)" stroke-width="4"/>${put('s-star',64,104,52,-8)}${put('s-paw',118,104,50,10)}<circle cx="172" cy="104" r="23" fill="none" stroke="var(--deep)" stroke-width="3" stroke-dasharray="6 6"/>${put('g-ice',228,124,66,5)}${put('s-heart',64,152,42,9)}<circle cx="118" cy="152" r="17" fill="none" stroke="var(--deep)" stroke-width="3" stroke-dasharray="6 6" opacity=".6"/><circle cx="172" cy="152" r="17" fill="none" stroke="var(--deep)" stroke-width="3" stroke-dasharray="6 6" opacity=".6"/></g></svg>`;
let shown='',dirty=false,down=false,seenSig='';
// 畫面跟資料一樣就不重畫；手指還按著也先不重畫，免得按鈕被換掉、那一下白按
const sig=()=>JSON.stringify(S,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a<b?-1:1)):v);
addEventListener('pointerdown',()=>{down=true},true);
for(const n of ['pointerup','pointercancel'])addEventListener(n,()=>setTimeout(()=>{down=false;if(dirty)refresh()},60),true);
function refresh(){ // 別支手機的變動：動畫播完再畫，正在打字就不動抽屜
  if(!KEY){dirty=false;return}
  if(acting||down){dirty=true;return}
  dirty=false;
  if(sig()===seenSig)return warn();
  if(!$('party').hidden&&!full(S.kids[partyKid]||{})){unparty();toast('已經在另一支手機兌換了')}
  draw();
  if(ui.sheet&&!$('sheet').contains(document.activeElement?.matches('input')?document.activeElement:null)){
    if(ui.sheet!=='set'&&ui.sheet!=='reward'&&ui.draft?.kid&&S.kids[ui.draft.kid]?.gone){closeSheet();toast('這個小朋友已經刪掉了')}
    else drawSheet();
  }
}
function free(){acting=false;if(dirty)refresh()}
const door=(h,p,b='')=>{closeSheet();unparty();paint();$('app').innerHTML=`<div class="empty">${heroSVG}<h1>${h}</h1><p>${p}</p>${b}</div>`};
const btn=(act,text,cls='',id='',sub='')=>`<button class="big ${cls}" data-do="${act}" data-id="${id}" ${making?'disabled':''}>${sub?`<span>${text}<small>${esc(sub)}</small></span>`:text}</button>`;
const gateErr=()=>gate.err?`<p class="err" role="alert">${gate.err}</p>`:'';
const storeNote='小朋友的名字和章會存在做這個網站的人管理的資料庫，建議用小名。';
// 還沒決定要開哪一家之前的畫面。這時 KEY 是空的，什麼都不會讀、不會改。
const codeBox=c=>`<button type="button" class="code" data-do="copy" data-id="${c}" aria-label="家庭碼 ${c.split('').join(' ')}，按一下複製"><span>${showCode(c)}</span>${ico('copy')}</button>`;
const GATES={
  start:()=>standalone()?['集章卡','第一次從主畫面打開，要輸入一次家庭碼，之後就會記得。',
    btn('gate','輸入家庭碼，和家人共用','','code')+btn('create',making?'建立中…':'第一次用，建立集章卡','alt')+gateErr()+`<p class="note">${storeNote}</p>`]
   :['集章卡','小朋友做到了就蓋一個章，集滿換獎品。家人可以一起蓋。',
    btn('create',making?'建立中…':'第一次用，建立集章卡')+btn('gate','輸入家庭碼，和家人共用','alt','code')+gateErr()+`<p class="note">${storeNote}</p>`],
  ask:()=>{const[a,...rest]=fams();return['要打開哪一家？','換一家或建立新的集章卡，都不會刪掉原本的。',
    btn('enter','沿用原本的','',a.k,who(a.k))+rest.map(f=>btn('enter','打開另一家','alt',f.k,who(f.k))).join('')+btn('gate','輸入家庭碼，和家人共用','alt','code')+btn('gate','建立新的集章卡','alt','leave')]},
  leave:()=>{const c=fams()[0].c;return['建立新的集章卡',`新的是空白的，會有另一組家庭碼。原本的不會刪掉${c?'，先把它的家庭碼留好：':'。'}`,
    (c?codeBox(c)+btn('copy','複製原本的家庭碼和網址','alt',c):'')+btn('create',making?'建立中…':'建立新的集章卡')+gateErr()+`<button class="link" data-do="gate" data-id="ask" ${making?'disabled':''}>不建了，回上一頁</button><p class="note">${storeNote}</p>`]},
  code:()=>['輸入家庭碼',{old:'集章卡改用家庭碼了，舊的連結不能再用。原本的卡和章都不受影響。',gone:'這支手機記的家庭碼已經不能用了，請跟家人要新的。'}[gate.msg]||'輸入後就和家人共用同一張卡。輸入一次就好，這支手機會記得。',
    `<form id="join"><label for="fcode">家庭碼在家人手機的「設定」最上面</label><input id="fcode" value="${esc(gate.typed||'')}" placeholder="家庭碼，或貼上整段訊息" maxlength="1000" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="go">${gateErr()}<button class="big" ${making?'disabled':''}>${making?'確認中…':'打開'}</button></form><button class="link" data-do="gate" data-id="${fams().length?'ask':'start'}">回上一頁</button>`],
};
function draw(hide){
  if(gate){const[h,p,b]=GATES[gate.at]();return door(h,p,`<div class="gate">${b}</div>`)}
  const kids=alive('kids'),k=kid(),app=$('app');
  seenSig=sig();paint(k);
  if(!ready&&!kids.length){if(net)door('連不上網路','會自動再試，也可以先看看手機的網路。');return}
  if(!k){
    app.innerHTML=`<div id="warn" hidden></div><div class="empty">${heroSVG}<h1>集章卡</h1><p>先加一個小朋友，再開第一張卡。</p><button class="big" style="flex:none" data-do="kid">新增小朋友</button></div>`;
    warn();return;
  }
  ui.kid=k.id;
  const c=k.card,isFull=full(k),n=c?.stamps.length;
  let pat=ui.pat[k.id];if(!ST[pat]||!isOpen(k,pat))pat=ui.pat[k.id]='star';
  const sx=$('tray')?.scrollLeft||0,tx=$('tabs')?.scrollLeft||0;
  app.innerHTML=`<div id="top"><div id="tabs">${kids.map(x=>`<button class="tab" data-do="pick" data-id="${x.id}" aria-pressed="${x===k}" aria-label="${esc(x.name)}">${pic('f-'+x.fruit)}<span>${esc(x.name)}</span></button>`).join('')}</div><button id="set" data-do="set">${ico('gear').replace('<svg','<svg width="24" height="24"')}設定</button></div>
  <div id="warn" hidden></div>
  <div id="paper">${c?`<div id="goal"><p>${esc(prizeName(c.reward))}</p><b>${isFull?'集滿了！':`還差 ${c.size-n} 個`}</b><button id="edit" data-do="card">改卡片</button></div><div id="board">${board(k,hide)}</div>`
   :`<div class="empty">${heroSVG}<p>選好格數和獎品，就可以開始集章。</p><button class="big" style="flex:none" data-do="card" ${ready?'':'disabled'}>開新卡</button></div>`}</div>
  ${c?`<div id="tray">${[...STAMPS].sort((a,b)=>isOpen(k,b.id)-isOpen(k,a.id)||0).map(s=>isOpen(k,s.id)
     ?`<button class="ink" data-do="pat" data-id="${s.id}" aria-pressed="${s.id===pat}" aria-label="${s.name}">${pic('s-'+s.id)}</button>`
     :`<button class="ink lock" data-do="locked" data-id="${s.id}" aria-label="${s.name}，還沒解鎖">${pic('s-'+s.id)}${ico('lock')}</button>`).join('')}</div>
  <div id="acts"><button class="off" data-do="peel" ${n&&ready?'':'disabled'}>${ico('peel')}扣章</button>${isFull?`<button class="big" data-do="party">${pic(prize(c.reward))}領獎品</button>`:`<button class="big" id="hit" data-do="stamp" ${ready?'':'disabled'}>${pic('s-'+pat)}蓋章</button>`}</div>`:''}`;
  if($('tray'))$('tray').scrollLeft=sx;$('tabs').scrollLeft=tx;
  if(k.id+pat!==shown){shown=k.id+pat;for(const q of ['#tray','#tabs']){const box=app.querySelector(q),on=box?.querySelector('[aria-pressed=true]');if(on){const a=box.getBoundingClientRect(),z=on.getBoundingClientRect();if(z.right>a.right-20)box.scrollLeft+=z.right-a.right+40;else if(z.left<a.left)box.scrollLeft-=a.left-z.left+14}}}
  warn();
}
function warn(){
  const w=$('warn');if(!w)return;
  const n=queue.length,late=n&&(net||Date.now()-queue[0].n>=2900);
  const leak=known&&saved()!==KEY&&!fams().some(f=>f.k===KEY)?'<p>這支手機記不住家庭碼，下次打開要再輸入一次。</p>':'';
  const msg=late?`還有 ${n} 個動作沒送出去，${localOK?'先記在這支手機，連上網會自動送。':'會自動再送，先別關掉這一頁。'}`:net?'現在連不上，看到的可能不是最新的。':'';
  w.innerHTML=ui.notes.map(t=>`<p>${esc(t)}</p>`).join('')+(ui.notes.length?'<button class="link" data-do="seen">知道了</button>':'')+(msg?`<p>${msg}</p>`:'')+leak;
  w.hidden=!w.innerHTML;
}
let toastT;
function toast(msg,undo,word='復原'){
  const t=$('toast');t.innerHTML=`<span style="padding-right:12px">${esc(msg)}</span>${undo?`<button>${word}</button>`:''}`;t.hidden=false;
  if(undo)t.querySelector('button').onclick=()=>{t.hidden=true;undo()};
  clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,undo?7000:3200);
}

/* ───────── 蓋章、扣章 ───────── */
let acting=false;
async function stamp(){
  const k=kid();if(acting||!ready||!k.card||full(k))return;
  acting=true;$('toast').hidden=true;
  const id=ui.pat[k.id],sid=uid(),calm=still.matches,drop=calm?0:.24;
  if(op('stamp',{kid:k.id,card:k.card.id,s:sid,p:id})){free();return draw()}
  const nk=clone(S.kids[k.id]),i=nk.card.stamps.length-1;
  play.stamp(i+1,nk.card.size,drop);
  if(!calm){
    const svg=$('board').firstElementChild,L=layout(nk.card.size),p=L.pts[i],m=svg.getScreenCTM(),lastOne=i===nk.card.size-1;
    const px=lastOne?p.x+p.r*.5:p.x,py=lastOne?p.y+p.r*.42:p.y,x=m.a*px+m.e,y=m.d*py+m.f;
    const t=document.createElement('div');t.id='tool';t.innerHTML=toolSVG(id);document.body.append(t);
    const at=(dy,s,r=0,sy=s)=>`translate(${x-64}px,${y-146+dy}px) rotate(${r}deg) scale(${s},${sy})`;
    t.style.transformOrigin='64px 146px';
    t.animate([{transform:at(-190,1.35,-10),opacity:0},{transform:at(-150,1.3,-8),opacity:1,offset:.35},{transform:at(0,1,0),opacity:1}],{duration:240,easing:'cubic-bezier(.6,0,1,.7)',fill:'forwards'});
    await wait(240);
    draw();
    t.animate([{transform:at(0,1)},{transform:at(0,1.1,0,.86)},{transform:at(0,1)}],{duration:150,fill:'forwards'});
    $('paper').animate([{transform:'none'},{transform:'translateY(7px) rotate(.5deg)'},{transform:'translateY(-3px) rotate(-.3deg)'},{transform:'none'}],{duration:260});
    for(let a=0;a<9;a++){
      const d=document.createElement('i'),an=a*.7+.3,len=46+(a*17)%32;d.className='dot';d.style.cssText=`left:${x-5}px;top:${y-5}px;background:${ST[id].c}`;document.body.append(d);
      d.animate([{transform:'scale(1)'},{transform:`translate(${Math.cos(an)*len}px,${Math.sin(an)*len}px) scale(0)`}],{duration:480,easing:'cubic-bezier(.1,.7,.4,1)'}).onfinish=()=>d.remove();
    }
    await wait(150);
    const at2=S.kids[k.id]?.card?.stamps.findIndex(x=>x.s===sid),g=$('board')?.querySelector(`[data-i="${at2}"] use`);
    if(g){g.style.transformBox='fill-box';g.style.transformOrigin='center';g.animate([{transform:'scale(1)'},{transform:'scale(1.22)'},{transform:'scale(.96)'},{transform:'scale(1)'}],{duration:380})}
    t.animate([{transform:at(0,1),opacity:1},{transform:at(-170,1.25,9),opacity:0}],{duration:260,easing:'ease-in',fill:'forwards'}).onfinish=()=>t.remove();
    await wait(270);
  }else draw();
  free();
  if(full(nk)&&kid()?.id===nk.id&&full(kid())){acting=true;play.party(.25);await wait(250);acting=false;if(full(kid()||{}))party(true);if(dirty)refresh()}
}
async function peel(){
  const k=kid();if(acting||!k.card?.stamps.length)return;
  acting=true;play.peel();
  const i=k.card.stamps.length-1,g=$('board').querySelector(`[data-i="${i}"] use`),gone=k.card.stamps[i],to={kid:k.id,card:k.card.id};
  op('peel',{...to,s:gone.s});
  if(g&&!still.matches){g.style.transformBox='fill-box';g.style.transformOrigin='center';
    g.animate([{transform:'none',opacity:1},{transform:'scale(1.15) rotate(12deg)',opacity:1,offset:.35},{transform:'translateY(60%) scale(.3) rotate(60deg)',opacity:0}],{duration:360,easing:'ease-in',fill:'forwards'});await wait(350)}
  acting=dirty=false;draw();
  toast('拿掉 1 個章',()=>{if(op('stamp',{...to,s:uid(),p:gone.p}))toast('卡片已經變了，不能復原');draw()});
}

/* ───────── 集滿 ───────── */
let partyKid=null;
function party(quiet){
  const k=kid();if(!full(k))return;
  const c=k.card,used=[...new Set(c.stamps.map(x=>x.p))];partyKid=k.id;
  if(!quiet)play.party(.05);
  $('party').innerHTML=`<div id="rays"></div>${Array.from({length:22},(_,i)=>`<div class="drop" style="left:${(i*37)%96}%;animation-duration:${3.4+(i*13%20)/10}s;animation-delay:${-(i*29%40)/10+.2}s">${pic('s-'+used[i%used.length])}</div>`).join('')}
  <div id="prize">${pic(prize(c.reward))}</div><h2>${esc(prizeName(c.reward))}</h2><button class="big" data-do="redeem">已兌換</button><button class="link" data-do="unparty">回去看卡片</button>`;
  $('party').hidden=false;$('app').inert=true;lineUp();
}
function unparty(){$('party').hidden=true;$('party').innerHTML='';$('app').inert=false;lineUp()}
function redeem(){
  const k=kid();if(!full(k))return unparty();
  const w=k.card.reward,to={kid:k.id,card:k.card.id};
  if(w.t==='s'&&!k.open.includes(w.id))ui.pat[k.id]=w.id;
  play.tick();op('redeem',to);unparty();draw();openSheet('card');
  toast(w.t==='s'?`${prizeName(w)}可以蓋了`:'已兌換',()=>{closeSheet();if(op('unredeem',to))toast('新卡已經開了，不能復原');else ui.kid=to.kid;keep();draw()});
}

/* ───────── 抽屜：小朋友、卡片、設定 ───────── */
function openSheet(name,id){
  const k=kid();
  if(name==='kid'){
    const e=id&&S.kids[id],used=alive('kids').map(x=>x.fruit);
    ui.draft=e?{id,fruit:e.fruit,name:e.name}:{fruit:(FRUITS.find(f=>!used.includes(f.id))||FRUITS[0]).id,name:''};
  }
  if(name==='card'){
    const c=k.card,list=alive('rewards'),picks={r:null,s:null}; // 獎品和新的章圖案各記各的，看得到的那一頁才算數
    if(c?.reward.t==='s')picks.s={t:'s',id:c.reward.id};
    else if(c)picks.r={t:'r',id:list.find(r=>r.name===c.reward.name&&r.icon===c.reward.icon)?.id||'now'};
    if(!list.length)picks.r||={t:'new'};
    ui.draft={kid:k.id,card:c?.id||null,size:c?.size||10,tab:c?.reward.t==='s'?'s':'r',picks,icon:'ice',name:GI.ice.name};
  }
  if(name==='reward'){const r=S.rewards[id];ui.draft=r?{id,icon:r.icon,name:r.name}:{id:null,icon:null,name:''}}
  if(name==='del')ui.draft={col:id.col,id:id.id,from:ui.sheet,was:ui.draft};
  if(name==='text')ui.draft={text:id,from:ui.sheet};
  if(LIST.includes(name))ui.draft=null;
  show(name);
}
/* 設定和從它打開的每一頁（flow）是同一個抽屜：上緣和 ✕ 不動，只有內容左右滑。
   其他畫面（開新卡、剛建好的家庭碼）各自從下面升起來。 */
const LIST=['set','rewards','more'];                                  // 沒有東西要存的畫面
const UP={rewards:'set',more:'set',reward:'rewards',kid:'set'};       // 往回一層是哪裡
const DEEP={set:1,rewards:2,more:2,kid:2,reward:3};
let tops={},deep=0;                                                   // 每一頁捲到哪裡、現在第幾層
function depth(){ // 0 = 沒有打開東西；手機的「返回」一次退一層
  const n=ui.sheet,d=ui.draft;
  if(!n)return $('party').hidden?0:1;
  return n==='del'?DEEP[d.from]+1:n==='text'?d.from?2:1:ui.flow?DEEP[n]:1;
}
function show(name,flow=false,quick=false){
  const was=ui.sheet,had=was&&ui.flow,old=deep;
  if(was)tops[was]=$('body')?.scrollTop||0;
  ui.flow=flow||name==='set'||!!had&&name!=='card'&&name!=='tip';
  ui.sheet=name;deep=depth();
  const back=had&&ui.flow&&deep<old;
  drawSheet({way:quick||!(had&&ui.flow)?0:back?-1:1,top:back?tops[name]||0:0});
  lineUp();
}
// 改了還沒存就離開：照樣離開，但說一聲，按一下就回到剛才那頁，改的都在
function leave(go){
  const gone=ui.sheet==='del'?{name:ui.draft.from,draft:ui.draft.was}:{name:ui.sheet,draft:ui.draft},flow=ui.flow;
  go();
  if(gone.draft?.touched&&ui.sheet!==gone.name)toast('剛才改的沒有存',()=>{ui.draft=gone.draft;show(gone.name,flow)},'回去改');
}
function goBack(quick){
  const n=ui.sheet,d=ui.draft;
  if(n==='del'){ui.draft=d.was;return show(d.from,false,quick)} // 不刪：改到一半的字還在
  if(n==='text'&&d.from){ui.draft=null;return show(d.from,false,quick)}
  if(!ui.flow||n==='set')return leave(()=>closeSheet(!quick));
  leave(()=>{ui.draft=null;show(UP[n],false,quick)});
}
const shut=y=>leave(()=>closeSheet(true,y));
const hush=n=>{n.querySelectorAll('[id],[data-do]').forEach(e=>{e.removeAttribute('id');delete e.dataset.do});n.inert=true}; // 正要滑走的舊畫面：不能按、也不佔名字
function glide(el,frames,ms,done){ // 動畫；不想看動畫的人直接到終點
  let once=()=>{once=()=>{};done?.()};
  if(still.matches)return once();
  const a=el.animate(frames,{duration:ms,easing:'cubic-bezier(.25,.8,.3,1)'});a.onfinish=()=>once();setTimeout(()=>once(),ms+120);
  return a;
}
let bye=null;
function closeSheet(slow,y=0){
  const el=$('sheet'),form=el.querySelector('form');
  ui.sheet=ui.draft=null;ui.flow=false;tops={};deep=0;$('app').inert=!$('party').hidden;document.documentElement.classList.remove('lock');lineUp();
  if(el.hidden||bye){if(!slow)bye?.();return}
  if(document.activeElement&&el.contains(document.activeElement))document.activeElement.blur();
  const clear=()=>{bye=null;el.hidden=true;el.innerHTML='';el.className='';el.style.cssText=''};
  if(!slow||!form)return clear();
  hush(form);el.classList.add('bye');
  const a=glide(el,[{backgroundColor:getComputedStyle(el).backgroundColor},{backgroundColor:'transparent'}],220);
  bye=()=>{a?.cancel?.();clear()};
  form.style.transform='translateY(100%)';
  glide(form,[{transform:`translateY(${y}px)`},{transform:'translateY(100%)'}],220,()=>bye?.());
}
const press=on=>`aria-pressed="${!!on}"`;
const gifts=d=>`<div class="tiles">${GIFTS.map(g=>`<button type="button" class="tile" data-do="gift" data-id="${g.id}" ${press(g.id===d.icon)}>${pic('g-'+g.id)}${g.name}</button>`).join('')}</div><label for="rname">獎品名字</label><input id="rname" data-f="name" maxlength="14" value="${esc(d.name)}" autocomplete="off" enterkeyhint="done">`;
const line=(act,id,icon,text,sub='')=>`<button type="button" class="row" data-do="${act}" data-id="${id}">${icon}<span>${esc(text)}</span>${sub?`<small>${sub}</small>`:''}${act!=='kid'&&act!=='reward'?ico('more').replace('<svg','<svg class="go"'):id?'<u>修改</u>':''}</button>`;
const addRow=(act,text)=>line(act,'',ico('plus').replace('<svg','<svg class="add"'),text);
const delRow=(name,what,id)=>`<button type="button" class="row del" data-do="del-${what}" data-id="${id}"><span>刪除${esc(name)}</span>${ico('more').replace('<svg','<svg class="go"')}</button>`;
const SHEETS={
  kid(d){
    const used=alive('kids').filter(x=>x.id!==d.id).map(x=>x.fruit),left=FRUITS.some(f=>!used.includes(f.id));
    return[d.id?'修改小朋友':'新增小朋友',`<h3>選一個水果當代表</h3><div class="tiles">${FRUITS.map(f=>`<button type="button" class="tile" style="background:${f.bg}" data-do="fruit" data-id="${f.id}" ${press(f.id===d.fruit)} ${left&&used.includes(f.id)?'disabled':''}>${pic('f-'+f.id)}${f.name}</button>`).join('')}</div>
    <label for="kname">小名或代號，不填就叫水果的名字</label><input id="kname" data-f="name" maxlength="10" value="${esc(d.name)}" placeholder="${FR[d.fruit].name}" autocomplete="off" enterkeyhint="done">${d.id?delRow(S.kids[d.id].name,'kid',d.id):''}`,d.id?'存好':'新增',pic('f-'+d.fruit)];
  },
  card(d){
    const k=S.kids[d.kid],c=k.card,n=c?.stamps.length||0,locked=STAMPS.filter(s=>!isOpen(k,s.id)),tab=locked.length?d.tab:'r',p=d.picks[tab]||{};
    const list=alive('rewards').map(r=>({...r}));if(d.picks.r?.id==='now'||(c?.reward.t==='r'&&!list.some(r=>r.name===c.reward.name&&r.icon===c.reward.icon)))list.unshift({id:'now',...c.reward});
    const seg=(t,name)=>`<button type="button" data-do="tab" data-id="${t}" ${press(t===tab)}>${name}</button>`;
    return[c?'改這張卡':'開新卡',`<h3>幾格${n?`<small>已經蓋 ${n} 個，格數不能比這個少</small>`:''}</h3><div class="sizes">${SIZES.map(s=>`<button type="button" class="tile" data-do="size" data-id="${s}" ${press(s===d.size)} ${s<n?'disabled':''}>${s} 格</button>`).join('')}</div>
    <h3>集滿換什麼</h3>${locked.length?`<div class="seg">${seg('r','獎品')}${seg('s','新的章圖案')}</div>`:''}
    ${tab==='s'?`<div class="tiles">${locked.map(s=>`<button type="button" class="tile" data-do="want" data-t="s" data-id="${s.id}" ${press(p.id===s.id)}>${pic('s-'+s.id)}${s.name}</button>`).join('')}</div><p class="note">集滿後，只有${esc(k.name)}會多這個圖案。</p>`
     :!list.length?gifts(d)
     :`<div class="tiles">${list.map(r=>`<button type="button" class="tile" data-do="want" data-t="r" data-id="${r.id}" ${press(p.t==='r'&&p.id===r.id)}>${pic('g-'+r.icon)}${esc(r.name)}</button>`).join('')}<button type="button" class="tile" data-do="want" data-t="new" ${press(p.t==='new')}>${ico('plus')}新獎品</button></div>
    ${p.t==='new'?`<h3>新獎品的圖<small>會留在清單，大家都能選</small></h3>${gifts(d)}`:''}`}`,p.t?c?'存好':'開卡':tab==='s'?'先選圖案':'先選獎品',pic('f-'+k.fruit),!p.t];
  },
  reward(d){return[d.id?'修改獎品':'新增獎品',`<h3>選一個圖</h3>${gifts(d)}<p class="note">${d.id?'已經開好的卡不會跟著變。':'加到清單後，開新卡時就能選。'}</p>${d.id?delRow(S.rewards[d.id].name,'reward',d.id):''}`,d.id?'存好':d.icon?'新增':'先選圖',d.icon?pic('g-'+d.icon):'',!d.icon]},
  set(){
    const c=codeOf(KEY),n=alive('rewards').length;
    return['設定',`<h3>家庭碼</h3>${c?`<div class="code"><span>${showCode(c)}</span></div><button type="button" class="big" style="width:100%" data-do="copy" data-id="${c}">複製家庭碼和網址</button>
    <p class="note">有這組碼就能蓋章，只給家人。</p>`:'<p>你家還沒有家庭碼，請跟做這個網站的人說一聲。</p>'}
    <h3>小朋友</h3>${alive('kids').map(k=>line('kid',k.id,pic('f-'+k.fruit),k.name)).join('')}${addRow('kid','新增小朋友')}
    <div class="gap"></div>${line('rewards','','','獎品清單',n?n+' 個':'還沒有')}
    <button type="button" class="row" role="switch" aria-checked="${ui.sound}" data-do="sound"><span>聲音</span><i class="sw"></i></button>
    ${line('more','','','更多','主畫面、分享、換一家')}`,'','']; // 改了就生效，不用儲存：按 ✕ 或點外面關掉
  },
  rewards(){const rs=alive('rewards');return['獎品清單',`<p class="lead">${rs.length?'這些是開新卡時可以選的獎品。':'這裡放開新卡時可以選的獎品。'}</p>${rs.map(r=>line('reward',r.id,pic('g-'+r.icon),r.name)).join('')}${addRow('reward','新增獎品')}`,'','']},
  more(){return['更多',`<h3>加入主畫面</h3><p class="note">加了就能像 App 一樣打開。在瀏覽器按分享，選「加入主畫面」。第一次從主畫面打開，可能要再輸入一次家庭碼。</p>
    <h3>分享給別的家庭</h3><button type="button" class="big alt" style="width:100%" data-do="tell">分享這個網站</button><p class="note">對方會有自己的家庭碼，看不到你家的章。</p>
    ${fams().length?'<h3>換一家</h3><p class="note">這支手機要看另一家的卡，才會用到。</p><button type="button" class="link" style="padding:0" data-do="switch">換一家，或建立新的集章卡</button>':''}
    <h3>沒有聲音的時候</h3><p class="note">聲音開著卻沒聲音，看看手機是不是靜音。</p>
    <h3>資料放在哪裡</h3><p class="note">${storeNote}</p>`,'','']},
  del(d){const x=S[d.col][d.id];return[`刪除${x.name}？`,`<p>${d.col==='kids'?`${esc(x.name)}的卡片和章會一起刪掉。`:'開新卡時就選不到了。已經開好的卡不會變。'}</p><button type="button" class="big alt keep" data-do="back">不要刪</button>`,'刪除',pic(d.col==='kids'?'f-'+x.fruit:'g-'+x.icon)]},
  text(d){return['自己複製一下',`<p>這個瀏覽器不讓網頁直接複製。長按下面的字，選「全選」再按「拷貝」。</p><textarea id="plain" rows="8" readonly>${esc(d.text)}</textarea>`,'好了','']},
  tip(){
    const c=codeOf(KEY);
    return['你家的家庭碼',`${codeBox(c)}<button type="button" class="big" style="width:100%" data-do="copy" data-id="${c}">複製家庭碼和網址</button>
    <p style="margin-top:14px">先傳給自己留著。換手機、清掉瀏覽器資料時要靠它回來，弄丟了沒有人找得回來。</p>
    <p class="note">會連做法一起複製，貼給家人，照著做就是同一張卡。有碼就能蓋章，所以只給家人。</p>
    <p class="note">之後按右上角的「設定」，也看得到這組碼。</p>`,'留好了，開始用',''];
  },
};
$('sheet').addEventListener('click',e=>{if(e.target===$('sheet')&&ui.flow)shut()}); // 開新卡選到一半，點外面不關
// 同一頁有變動：只改不一樣的地方，按鈕、捲到的位置、打到一半的字都留著
function morph(a,b){
  if(a.nodeName!==b.nodeName)return a.replaceWith(b);
  if(a.nodeType!==1){if(a.nodeValue!==b.nodeValue)a.nodeValue=b.nodeValue;return}
  for(const{name}of[...a.attributes])if(!b.hasAttribute(name))a.removeAttribute(name);
  for(const{name,value}of b.attributes)if(a.getAttribute(name)!==value)a.setAttribute(name,value);
  if(a.nodeName==='INPUT'){const v=b.getAttribute('value')||'';if(a.value!==v)a.value=v}
  const x=[...a.childNodes],y=[...b.childNodes];
  y.forEach((n,i)=>x[i]?morph(x[i],n):a.append(n));x.slice(y.length).forEach(n=>n.remove());
}
function drawSheet(go){ // go = 換到這一頁：way 1 往裡、-1 往回、0 不滑；沒給 = 同一頁更新
  const el=$('sheet'),[title,body,ok,icon,off]=SHEETS[ui.sheet](ui.draft||{});
  if(go)bye?.();
  const fresh=el.hidden||go&&el.classList.contains('flow')!==ui.flow,box=document.createElement('template');
  box.innerHTML=`<div class="pg at-${ui.sheet}"><div id="body" class="bd">${body}</div>${ok?`<footer><button class="big" id="ok" ${off?'disabled':''}>${ok}</button></footer>`:''}</div>`;
  if(fresh)el.innerHTML=`<form><header><button type="button" class="round up" data-do="back" aria-label="回上一頁">${ico('back')}</button><span class="ic"></span><h2></h2><button type="button" class="round" data-do="close" aria-label="關閉">${ico('x')}</button></header><div id="pages"></div></form>`;
  el.className=ui.flow?'flow':'';el.setAttribute('aria-label',title);
  const head=el.querySelector('header'),ic=head.querySelector('.ic'),h=head.querySelector('h2'),pages=$('pages'),next=box.content.firstChild,cur=[...pages.children].at(-1);
  head.querySelector('.up').hidden=!ui.flow||ui.sheet==='set';
  if(ic.dataset.is!==icon){ic.innerHTML=icon;ic.dataset.is=icon}
  if(h.textContent!==title){h.textContent=title;if(go?.way)glide(h,[{opacity:0},{opacity:1}],200)}
  el.hidden=false;$('app').inert=true;document.documentElement.classList.add('lock');
  if(!go&&cur)return morph(cur,next);
  if(cur?.contains(document.activeElement))document.activeElement.blur(); // 收鍵盤
  [...pages.children].slice(0,-1).forEach(n=>n.remove());
  if(cur)hush(cur);pages.append(next);
  next.firstChild.scrollTop=go?.top||0;fit();
  if(!cur)return;
  if(!go?.way)return cur.remove();
  const inn=go.way>0;(inn?next:cur).classList.add('over');
  glide(cur,[{transform:'none'},{transform:`translateX(${inn?-28:100}%)`}],260,()=>{cur.remove();next.classList.remove('over')});
  cur.style.transform=`translateX(${inn?-28:100}%)`;
  glide(next,[{transform:`translateX(${inn?100:-28}%)`},{transform:'none'}],260);
}
// 按住上面那條往下拉就關掉；清單自己的捲動不受影響
{
  let y0=null,y=0,t0=0;const form=()=>$('sheet').querySelector('form');
  const end=e=>{
    if(y0==null)return;const f=form(),fast=y/Math.max(1,e.timeStamp-t0)>.5&&y>24;y0=null;if(!f||!ui.flow)return;
    if(e.type==='pointerup'&&(y>110||fast))return shut(y);
    f.style.transform='';if(y)glide(f,[{transform:`translateY(${y}px)`},{transform:'none'}],200);
  };
  $('sheet').addEventListener('pointerdown',e=>{const h=e.target.closest('header');if(!h||!ui.flow||bye||e.target.closest('button'))return;y0=e.clientY;y=0;t0=e.timeStamp;try{h.setPointerCapture(e.pointerId)}catch{}});
  $('sheet').addEventListener('pointermove',e=>{if(y0==null)return;y=Math.max(0,e.clientY-y0);const f=form();if(f&&ui.flow)f.style.transform=y?`translateY(${y}px)`:''});
  for(const n of ['pointerup','pointercancel'])$('sheet').addEventListener(n,end);
}
// 鍵盤打開時，抽屜只用鍵盤上面那一塊：標題、✕ 和正在打的那格都看得到
const vv=window.visualViewport;
function fit(){
  const el=$('sheet'),up=!!vv&&!el.hidden&&!bye&&vv.scale<1.05&&document.documentElement.clientHeight-vv.height>160;
  if(!up){if(el.style.height)el.style.cssText='';return}
  el.style.cssText=`top:${vv.offsetTop}px;height:${vv.height}px;bottom:auto`;
  const i=document.activeElement,b=$('body');
  if(b?.contains(i)&&i.matches('input')){const a=i.getBoundingClientRect(),z=b.getBoundingClientRect();if(a.bottom>z.bottom-10)b.scrollTop+=a.bottom-z.bottom+10;else if(a.top<z.top+6)b.scrollTop-=z.top-a.top+6}
}
vv?.addEventListener('resize',fit);vv?.addEventListener('scroll',fit);

/* ───────── 手機的「返回」：從左邊滑、或 Android 的返回鍵 ─────────
   一次退一層，退到沒有東西開著才離開網站。歷史紀錄裡只記第幾層，網址不變，也不放家庭碼。 */
let going=0,due=false;
const at=()=>history.state?.sc|0;
function lineUp(){if(due)return;due=true;Promise.resolve().then(()=>{due=false;settle()})} // 一口氣換好幾個畫面時，只看最後停在哪一層
function settle(){
  if(going)return;
  const want=depth();let h=at();
  try{
    while(h<want)history.pushState({sc:++h},'');
    if(h>want){going=setTimeout(()=>{going=0},1500);history.go(want-h)}
  }catch{} // 瀏覽器不給改紀錄：照樣能用，只是返回會離開
}
addEventListener('popstate',e=>{
  if(going){clearTimeout(going);going=0;return settle()} // 是我們自己退的
  for(let n=depth()-at();n>0&&depth()>at();n--)ui.sheet?goBack(e.hasUAVisualTransition||n>1):unparty();
  settle();
});
function submit(){
  const d=ui.draft,name=(d?.name||'').trim();
  if(ui.sheet==='kid'){
    const label=name||FR[d.fruit].name;
    if(d.id){op('kid_edit',{kid:d.id,fruit:d.fruit,name:label});draw();return openSheet('set')}
    const id=uid();op('kid_add',{kid:id,born:Date.now(),fruit:d.fruit,name:label});ui.kid=id;keep();closeSheet();draw();return openSheet('card');
  }
  if(ui.sheet==='reward'&&!d.id){ // 只加到清單，不開卡
    if(!d.icon)return;
    const nm=name||GI[d.icon].name,had=alive('rewards').some(x=>x.name===nm&&x.icon===d.icon);
    if(!had)op('reward_add',{reward:uid(),born:Date.now(),icon:d.icon,name:nm});
    openSheet('rewards');return had?toast(`清單裡已經有${nm}了`):undefined;
  }
  if(ui.sheet==='reward'){op('reward_edit',{reward:d.id,icon:d.icon,name:name||GI[d.icon].name});return openSheet('rewards')}
  if(ui.sheet==='del'){wipe(d);return}
  if(ui.sheet==='card'){
    const k=S.kids[d.kid],p=d.picks[STAMPS.some(s=>!isOpen(k,s.id))?d.tab:'r'];if(!p)return;
    if(k.gone||(k.card?.id||null)!==d.card){closeSheet();draw();return toast(k.card&&!d.card?'另一支手機先開好卡了':'卡片剛被另一支手機動過，請再看一次')}
    let w;
    if(p.t==='s')w={t:'s',id:p.id};
    else if(p.id==='now')w=k.card.reward;
    else{
      let r=p.t==='r'?S.rewards[p.id]:null;
      if(!r){const nm=name||GI[d.icon].name;r=alive('rewards').find(x=>x.name===nm&&x.icon===d.icon);
        if(!r){r={id:uid(),born:Date.now(),icon:d.icon,name:nm};op('reward_add',{reward:r.id,born:r.born,icon:r.icon,name:nm})}}
      w={t:'r',icon:r.icon,name:r.name};
    }
    const was=full(k);
    if(op(d.card?'card_edit':'card_open',{kid:d.kid,card:d.card||uid(),size:d.size,reward:w}))return drawSheet();
    ui.kid=d.kid;closeSheet();draw();
    if(!was&&full(kid()))party();
    return;
  }
  if(ui.sheet==='tip'){ui.tip=false;keep()}
  if(ui.sheet==='text'&&d.from)return goBack();
  closeSheet(true);
}
function wipe({col,id}){ // 刪除只做記號，可以復原
  const set=gone=>op(col==='kids'?'kid_gone':'reward_gone',{[col==='kids'?'kid':'reward']:id,gone});
  set(true);draw();
  if(col==='kids'&&!alive('kids').length)closeSheet();else openSheet(col==='kids'?'set':'rewards');
  toast(`刪掉${S[col][id].name}了`,()=>{set(false);draw();if(LIST.includes(ui.sheet))drawSheet()});
}
async function copy(text,msg){
  let ok=false;
  try{await navigator.clipboard.writeText(text);ok=true}catch{
    const t=document.createElement('textarea');t.value=text;t.readOnly=true;t.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';document.body.append(t);
    try{t.select();t.setSelectionRange(0,text.length);ok=document.execCommand('copy')}catch{}
    t.remove();
  }
  if(ok)return toast(msg);
  openSheet('text',text); // 瀏覽器不給複製：把字攤開讓人自己選
}
async function send(url,msg){
  if(navigator.share)try{return await navigator.share({title:'集章卡',url})}catch(e){if(e.name==='AbortError')return}
  return copy(url,msg);
}
const DO={
  kid:id=>openSheet('kid',id),card:()=>ready&&openSheet('card'),set:()=>openSheet('set'),reward:id=>openSheet('reward',id),rewards:()=>openSheet('rewards'),more:()=>openSheet('more'),back:()=>goBack(),close:()=>shut(),
  pick(id){if(acting)return;ui.kid=id;keep();play.tick();$('toast').hidden=true;draw()},
  pat(id){if(acting)return;ui.pat[ui.kid]=id;keep();play.tick();draw()},
  locked:id=>toast(`開卡時選「${ST[id].name}」當獎品，集滿就能用`),
  stamp,peel,party:()=>party(),unparty,redeem,
  seen(){ui.notes=[];keep();warn()},
  tell:()=>send(SITE,'網址複製好了，貼給別的家庭'),
  copy:c=>copy(invite(c),'已複製，貼給家人就好'),
  gate(at){gate={at};draw()},
  create,enter:id=>enter(id),
  switch(){if(!acting){out();gate={at:'ask'};draw()}}, // 去選別家
  fruit(id){ui.draft.fruit=id;ui.draft.touched=true;drawSheet()},
  size(id){ui.draft.size=+id;ui.draft.touched=true;drawSheet()},
  gift(id){const d=ui.draft;if(!d.name.trim()||GIFTS.some(g=>g.name===d.name.trim()))d.name=GI[id].name;d.icon=id;d.touched=true;drawSheet()},
  tab(id){ui.draft.tab=id;drawSheet()},
  want(id,el){const t=el.dataset.t;ui.draft.picks[t==='s'?'s':'r']={t,...(id?{id}:{})};ui.draft.touched=true;drawSheet()},
  sound(){ui.sound=!ui.sound;keep();play.tick();drawSheet()},
  'del-kid':id=>openSheet('del',{col:'kids',id}),
  'del-reward':id=>openSheet('del',{col:'rewards',id}),
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(b&&!b.disabled)DO[b.dataset.do]?.(b.dataset.id,b)});
document.addEventListener('input',e=>{if(e.target.dataset.f&&ui.draft){ui.draft[e.target.dataset.f]=e.target.value;ui.draft.touched=true}});
document.addEventListener('submit',e=>{
  e.preventDefault();e.target.id==='join'?join($('fcode').value):submit();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('party').hidden)unparty();else if(ui.sheet)shut()}});
document.addEventListener('touchstart',()=>{},{passive:true}); // iPhone 要有這個，按下去才會變色

/* ───────── 建立新的一家、輸入家庭碼 ─────────
   新的家庭碼先在手機產生、記住，再請伺服器開。沒收到回覆就用同一組再按一次，伺服器認得，不會多開一家。 */
let pending=null;
async function create(){
  if(making||!gate)return;
  if(gate.at==='start'&&fams().length){gate={at:'ask'};draw();return toast('這支手機剛剛已經建好一家了')} // 另一個分頁先建好了
  const g=gate;making=true;g.err='';draw();
  let r=null,k;
  try{
    pending=readCode(raw(P+'newcode')||'')||pending||newCode();put_(P+'newcode',pending);
    k=await keyOf(pending);r=await call('stampcard_new',{p_key:k});
  }catch{}
  making=false;
  if(r?.ok){
    const c=pending;pending=null;del_(P+'newcode');remember(k,c);enter(k,c);
    ready=true;ui.tip=true;keep();draw();return openSheet('tip');
  }
  g.err=r?{day:'今天新開的家庭已經滿了，請明天再試一次。',total:'能開的家庭已經滿了，請跟分享這個網站給你的人說一聲。'}[r.why]||'沒有建立成功，請再試一次。'
    :'連不上網路，還沒建立好。再按一次就可以，不會多開一家。';
  draw();
}
async function join(text){
  if(making||!gate)return;
  const g=gate,c=readCode(text);g.typed=text.trim().slice(0,1000);g.err='';
  if(!c)g.err=/f=[a-z0-9]{32}/.test(text)?'這是舊的連結，已經不能用了，請輸入家庭碼。':'家庭碼是 12 個英文字母和數字，橫線可以不打。裡面沒有 0、1、I、L、O。';
  else{
    making=true;draw();
    let r=null,k;
    try{k=await keyOf(c);r=await call('stampcard_pull',{p_key:k,p_rev:0})}catch{}
    making=false;
    if(r?.ok){remember(k,c);return enter(k,c)}
    g.err=r?'找不到這組家庭碼，請對照家人手機「設定」最上面的碼。說話遊戲的家庭碼不能用在這裡。':'連不上網路，請連線後再按一次。';
  }
  draw();
}

/* ───────── 開機 ───────── */
function out(){ // 離開現在這一家。還沒送出的動作留在手機，下次開那家再送；晚回來的回覆不理
  era++;busy=again=false;clearTimeout(timer);clearTimeout(lateT);
  if(ui.sheet)closeSheet();$('toast').hidden=true;KEY=NS=CODE=null;ready=known=false;
}
function enter(k,c=null){
  out();gate=null;fails=0;net='';
  KEY=k;NS=P+KEY.slice(0,6)+'.';CODE=c||codeOf(k);
  if(fams().some(f=>f.k===k))remember(k,c); // 平常開的就是最近用的那家
  try{sessionStorage.setItem(P+'tab',k)}catch{} // 兩個分頁開不同家時，重新整理還是同一家
  base={rev:0,kids:{},rewards:{}};queue=[];
  ui={kid:null,pat:{},sound:ui.sound,notes:[],sheet:null,draft:null};
  const b=get_(NS+'base'),u=get_(NS+'ui');
  if(b?.kids)base=b;
  if(u)Object.assign(ui,u);
  loadOps();rebuild();
  if(b?.kids)ready=true;               // 開過的手機沒網路也能看、能蓋
  if(!ready)$('app').innerHTML='<div class="empty"><h1>集章卡</h1><p>正在打開…</p></div>';
  draw();sync();
  if(ui.tip&&ready&&codeOf(k))openSheet('tip'); // 剛建好、還沒按「留好了」就關掉的，再提醒一次
}
function boot(){
  // 舊的家庭連結（網址 # 後面有密鑰）：先從網址拿掉，免得被複製出去
  const old=location.hash.match(/f=([^&]*)/)?.[1];
  if(old!=null)history.replaceState(null,'',location.pathname+location.search);
  const mine=fams(),has=k=>mine.some(f=>f.k===k);
  if(mine.length){ // 這支手機記得，就直接進去
    const tab=good((()=>{try{return sessionStorage.getItem(P+'tab')}catch{}})());
    return enter(has(old)?old:has(tab)?tab:mine[0].k);
  }
  if(good(old))return enter(old);      // 還沒換成家庭碼的家照樣能開，換過的會請他輸入家庭碼
  gate=old!=null?{at:'code',msg:'old'}:{at:'start'};
  draw();
}
addEventListener('hashchange',()=>location.reload());
boot();
})();
