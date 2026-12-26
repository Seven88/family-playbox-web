(()=>{var ct=[["animals","动物王国",`
大象 🐘 dà xiàng
小猫 🐱 xiǎo māo
小狗 🐶 xiǎo gǒu
兔子 🐰 tù zi
猴子 🐒 hóu zi
老虎 🐯 lǎo hǔ
狮子 🦁 shī zi
熊猫 🐼 xióng māo
长颈鹿 🦒 cháng jǐng lù
企鹅 🐧 qǐ é
袋鼠 🦘 dài shǔ
青蛙 🐸 qīng wā
小鸭子 🦆 xiǎo yā zi
公鸡 🐓 gōng jī
蝴蝶 🦋 hú dié
小鱼 🐟 xiǎo yú
螃蟹 🦀 páng xiè
乌龟 🐢 wū guī
小猪 🐷 xiǎo zhū
小蛇 🐍 xiǎo shé
马 🐎 mǎ
老鼠 🐭 lǎo shǔ
鳄鱼 🐊 è yú
蜜蜂 🐝 mì fēng
`],["food","美味食物",`
苹果 🍎 píng guǒ
香蕉 🍌 xiāng jiāo
西瓜 🍉 xī guā
葡萄 🍇 pú tao
草莓 🍓 cǎo méi
橙子 🍊 chéng zi
菠萝 🍍 bō luó
玉米 🌽 yù mǐ
胡萝卜 🥕 hú luó bo
汉堡包 🍔 hàn bǎo bāo
面条 🍜 miàn tiáo
饺子 🥟 jiǎo zi
鸡腿 🍗 jī tuǐ
米饭 🍚 mǐ fàn
蛋糕 🎂 dàn gāo
棒棒糖 🍭 bàng bàng táng
冰淇淋 🍦 bīng qí lín
牛奶 🥛 niú nǎi
爆米花 🍿 bào mǐ huā
披萨 🍕 pī sà
巧克力 🍫 qiǎo kè lì
柠檬 🍋 níng méng
辣椒 🌶️ là jiāo
鸡蛋 🥚 jī dàn
`],["actions","动起来",`
刷牙 🪥 shuā yá
洗澡 🛁 xǐ zǎo
睡觉 😴 shuì jiào
打喷嚏 🤧 dǎ pēn tì
拍手 👏 pāi shǒu
挥手 👋 huī shǒu
游泳 🏊 yóu yǒng
跑步 🏃 pǎo bù
跳舞 💃 tiào wǔ
唱歌 🎤 chàng gē
踢足球 ⚽ tī zú qiú
打篮球 🏀 dǎ lán qiú
骑车 🚴 qí chē
滑雪 ⛷️ huá xuě
举重 🏋️ jǔ zhòng
打乒乓球 🏓 dǎ pīng pāng qiú
打羽毛球 🏸 dǎ yǔ máo qiú
打电话 🤙 dǎ diàn huà
拍照 📸 pāi zhào
看书 📖 kàn shū
写字 ✍️ xiě zì
哭 😭 kū
大笑 😂 dà xiào
打哈欠 🥱 dǎ hā qian
`],["things","日常用品",`
椅子 🪑 yǐ zi
眼镜 👓 yǎn jìng
帽子 🧢 mào zi
雨伞 ☂️ yǔ sǎn
书包 🎒 shū bāo
鞋子 👟 xié zi
袜子 🧦 wà zi
手套 🧤 shǒu tào
围巾 🧣 wéi jīn
手表 ⌚ shǒu biǎo
闹钟 ⏰ nào zhōng
手机 📱 shǒu jī
耳机 🎧 ěr jī
电视机 📺 diàn shì jī
照相机 📷 zhào xiàng jī
剪刀 ✂️ jiǎn dāo
扫把 🧹 sào bǎ
钥匙 🔑 yào shi
手电筒 🔦 shǒu diàn tǒng
筷子 🥢 kuài zi
勺子 🥄 sháo zi
气球 🎈 qì qiú
风筝 🪁 fēng zheng
望远镜 🔭 wàng yuǎn jìng
`],["transport","交通工具",`
小汽车 🚗 xiǎo qì chē
公交车 🚌 gōng jiāo chē
火车 🚂 huǒ chē
高铁 🚄 gāo tiě
地铁 🚇 dì tiě
自行车 🚲 zì xíng chē
摩托车 🏍️ mó tuō chē
滑板车 🛴 huá bǎn chē
警车 🚓 jǐng chē
救护车 🚑 jiù hù chē
消防车 🚒 xiāo fáng chē
卡车 🚚 kǎ chē
拖拉机 🚜 tuō lā jī
赛车 🏎️ sài chē
飞机 ✈️ fēi jī
直升机 🚁 zhí shēng jī
火箭 🚀 huǒ jiàn
帆船 ⛵ fān chuán
小船 🚣 xiǎo chuán
轮船 🚢 lún chuán
`]],p=ct.map(([t,e,a])=>({id:t,name:e,cards:a.trim().split(`
`).map(r=>{let[i,d,...s]=r.split(" ");return{word:i,picture:d,pinyin:s,category:t}})}));p.unshift({id:"all",name:"大杂烩",cards:p.flatMap(t=>t.cards)});var W={all:'<img src="./logo.svg" alt="">',animals:`<path d="M46 15Q55 2 65 16Q81 13 79 30Q94 38 84 51Q91 67 74 70Q71 86 56 80Q45 92 34 80Q17 85 17 70Q0 64 10 51Q1 38 16 30Q15 14 31 16Q39 6 46 15Z" fill="#ff9552"/>
    <circle cx="26" cy="36" r="10" fill="#ffd467"/><circle cx="69" cy="36" r="10" fill="#ffd467"/>
    <path d="M19 53Q19 25 48 25Q75 25 76 53Q76 75 48 75Q19 75 19 53Z" fill="#ffda68"/>
    <g fill="#ff9b75" stroke="none"><ellipse cx="28" cy="56" rx="6" ry="4"/><ellipse cx="67" cy="56" rx="6" ry="4"/></g>
    <ellipse cx="48" cy="60" rx="14" ry="11" fill="#fff4cf" stroke="none"/>
    <path d="M35 46v4m25-4v4m-16 5h7l-3 3Z" stroke-width="5"/>
    <path d="M48 59q-3 7-8 3m8-3q3 7 8 3" stroke-width="3"/>`,food:`<g transform="rotate(9 48 44)">
    <path d="M32 26V14q0-9 12-9h9q12 0 12 9v12" fill="#63cb90"/>
    <path d="M13 29Q14 22 23 22H73Q82 22 83 29L78 73Q78 81 68 81H28Q19 81 18 73Z" fill="#ff8866"/>
    <path d="M22 31H74L69 72H27Z" fill="#ffdd64" stroke-width="3"/>
    <path d="M29 31l-6-13q-2-5 4-6l7-2 9 21M40 31l-2-17q0-5 5-5h8l3 22M56 31l3-18q1-4 6-3l8 3-6 18" fill="#ffdc54"/>
    <path d="M12 29Q47 51 84 29L78 74Q77 82 69 82H27Q19 82 18 74Z" fill="#ff6458"/>
    <path d="M31 51v14" stroke="#ffb998" stroke-width="6"/>
    <path d="M43 55v3m19-3v3m-15 6q5 6 10 0" stroke-width="4"/>
    </g>`,actions:`<g transform="rotate(-18 48 44)">
    <path d="M41 43 19 69Q15 75 20 80Q25 85 32 79L57 51" fill="#6b9bfa"/>
    <path d="M43 46Q28 30 45 16Q59 4 78 17Q95 31 80 50Q66 65 48 52Z" fill="#ff7968"/>
    <path d="M38 39 56 56 47 63 30 47Z" fill="#ffda65"/>
    <path d="M53 23Q60 17 69 21" stroke="#ffbfa6" stroke-width="5"/>
    <circle cx="23" cy="25" r="11" fill="#fffdf4"/>
    <path d="M10 47l8-4M9 59l11-6" stroke="#408af3"/>
    </g>`,things:`<g transform="rotate(-7 48 44)">
    <rect x="37" y="7" width="22" height="18" rx="8" fill="#ffb053"/>
    <rect x="10" y="46" width="76" height="33" rx="8" fill="#5b98ff"/>
    <path d="M17 42Q18 17 45 17H51Q78 17 79 42V73Q79 83 67 83H29Q17 83 17 73Z" fill="#6daaff"/>
    <path d="M26 41Q27 26 45 26h7q18 0 18 15" stroke="#c4e3ff" stroke-width="4"/>
    <rect x="27" y="47" width="42" height="28" rx="9" fill="#ffcb54"/>
    <path d="M28 57h40M58 58v6" stroke-width="3"/>
    <rect x="40" y="32" width="16" height="9" rx="3" fill="#fff9e4" stroke-width="3"/>
    </g>`,transport:`<g transform="rotate(6 48 44)">
    <path d="M7 53Q7 44 16 41L24 26Q27 18 38 18H54Q63 18 69 28L77 41Q89 43 89 55V63Q89 69 81 69H14Q7 69 7 62Z" fill="#6bd5b8"/>
    <path d="M25 42 32 29Q34 26 40 26H53Q60 26 62 31L68 42Z" fill="#dcf5ff" stroke-width="3.5"/>
    <path d="M46 26v16" stroke-width="3.5"/>
    <circle cx="26" cy="68" r="11" fill="#525974"/><circle cx="69" cy="68" r="11" fill="#525974"/>
    <path d="M26 68h.1M69 68h.1" stroke="#fff" stroke-width="7"/>
    <path d="M88 51H81Q76 51 76 55Q76 60 81 60H88" fill="#ffdf75" stroke-width="3.5"/>
    <path d="M8 52h5M37 51h5" stroke-width="3.5"/>
    </g>`};function Q(t){return t==="all"?W.all:`<svg aria-hidden="true" viewBox="0 0 96 88" fill="none" stroke="#26253f" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">${W[t]}</svg>`}var dt={expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',shrink:'<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 5.2 2.1Q12 12.3 12 13.5M12 17h.01"/>',volume:'<path d="M3 9h4l5-4v14l-5-4H3ZM16 9q3 3 0 6M19 5q6 7 0 14"/>',muted:'<path d="M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6"/>',cards:'<path d="M5 17 3 6q-.3-2 2-2.5L14 2"/><rect x="8" y="6" width="13" height="16" rx="2" transform="rotate(8 14 14)"/><path d="m13 13 2-2 2 2-2 3Z" fill="currentColor"/>',time:'<circle cx="12" cy="13.5" r="8.5"/><path d="M12 9v5l3 1M10 2h4M18 7l2-2"/>',play:'<path d="M6 4.8Q6 2.7 8 3.8L20 11Q21.5 12 20 13L8 20.2Q6 21.3 6 19.2Z" fill="currentColor"/>',check:'<path d="m4 12 5 5L20 6" stroke-width="3.4"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',back:'<path d="M20 12H4m6-7-7 7 7 7"/>',undo:'<path d="M10 5 4 10l6 5M5 10h9q7 0 7 9"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="4.8"/>',skip:'<path d="m4 6 6 6-6 6m9-12 6 6-6 6" stroke-width="3"/>',again:'<path d="M4 10a8 8 0 1 1 1 7M3 4l1 6 6-1"/>'},o=t=>`<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">${dt[t]}</svg>`;function D(t,e=[],a=Math.random){let r=t.filter(c=>!e.includes(c)),i=t.filter(c=>e.includes(c));function d(c){for(let h=c.length-1;h>0;h--){let q=Math.floor(a()*(h+1));[c[h],c[q]]=[c[q],c[h]]}return c}let s=[...d(r),...d(i)];if(s.length>1&&s[0]===e.at(-1)){let c=1+Math.floor(a()*(s.length-1));[s[0],s[c]]=[s[c],s[0]]}return s}var L=class{constructor(e,a){this.deck=e,this.seconds=a,this.remaining=a*1e3,this.history=[],this.state="ready"}get card(){return this.deck[this.history.length]}get score(){return this.history.filter(e=>e.right).length}resume(e){this.state!=="ready"&&this.state!=="paused"||(this.state="playing",this.deadline=e+this.remaining)}tick(e){this.state!=="playing"||!this.seconds||(this.remaining=Math.max(0,this.deadline-e),this.remaining===0&&this.finish("timeout"))}pause(e){this.tick(e),this.state==="playing"&&(this.state="paused")}answer(e,a){this.tick(a),this.state==="playing"&&(this.history.push({card:this.card,right:e}),this.card||this.finish("empty"))}undo(e){this.tick(e),this.state==="playing"&&this.history.pop()}revise(e){this.state!=="finished"||!this.history[e]||(this.history[e].right=!this.history[e].right)}finish(e="manual"){this.state="finished",this.reason=e}};var{release:ut="dev",version:T}=document.documentElement.dataset,ht="serviceWorker"in navigator&&window.isSecureContext,f=ht?navigator.serviceWorker:null,k=!1,H;function J(){return!f||!T?"":`<div class="updates">
    <span role="status" id="version">版本 ${T}</span>
    <button type="button" data-do="update">检查更新</button>
  </div>`}function w(){!k||document.hidden||document.querySelector("dialog[open]")||!document.querySelector("#app.home")||(k=!1,window.location.reload())}function j(t,e=!1){let a=document.querySelector("#version");a&&(a.textContent=t,document.querySelector('[data-do="update"]').disabled=e)}function E(){f.controller?.postMessage("get-release")}async function pt(){let t=await f.getRegistration();if(!t)throw new Error("尚未注册");t.installing||await t.update();let e=t.installing||t.waiting;e&&await new Promise((a,r)=>{let i=()=>{e.state==="activated"&&a(),e.state==="redundant"&&r(new Error("下载未完成"))};e.addEventListener("statechange",i),i()})}async function C(t=!1){if(!(k||document.hidden)){t&&j("正在检查…",!0);try{H??=pt().finally(()=>{H=null}),await H,t&&!k&&j(`已是最新版本 ${T}`),E()}catch{t&&!k&&j("暂时无法更新，请稍后再试")}}}function P(){if(!f)return;f.addEventListener("message",e=>{e.source!==f.controller||!e.data?.release||e.data.release===ut||(k=!0,j("新版已就绪，返回首页后更新",!0),w())}),f.addEventListener("controllerchange",E),f.register("./sw.js",{updateViaCache:"none"}).then(e=>{E(),e.active&&!e.installing&&C()}).catch(()=>{});let t=()=>{document.hidden||(w(),E(),C())};document.addEventListener("visibilitychange",t),window.addEventListener("online",t),window.addEventListener("pageshow",e=>{e.persisted&&t()}),document.querySelector('[data-do="update"]')?.addEventListener("click",()=>C(!0)),document.querySelectorAll("dialog").forEach(e=>e.addEventListener("close",w))}var Z=document.querySelector("#app"),Y=document.querySelector("#help"),_="family-playbox.charades.v1",tt=[0,60,90,120],l=p[0],u=0,m=!0,n,g,et,y,$=0,A=new Map;try{let t=JSON.parse(localStorage.getItem(_));l=p.find(e=>e.id===t?.topic)||l,tt.includes(t?.seconds)&&(u=t.seconds),m=t?.sound!==!1}catch{}function G(){try{localStorage.setItem(_,JSON.stringify({topic:l.id,seconds:u,sound:m}))}catch{}}function x(t){if(m)try{g??=new AudioContext,g.state==="suspended"&&g.resume();let[e,a,r]={yes:[560,1080,.14],skip:[430,245,.1],tap:[530,680,.07],tick:[640,640,.075],finish:[800,310,.5]}[t],i=g.createOscillator(),d=g.createGain();i.connect(d).connect(g.destination);let s=g.currentTime;i.frequency.setValueAtTime(e,s),i.frequency.exponentialRampToValueAtTime(a,s+r),d.gain.setValueAtTime(0,s),d.gain.linearRampToValueAtTime(.1,s+.009),d.gain.exponentialRampToValueAtTime(1e-4,s+r),i.start(s),i.stop(s+r)}catch{}}async function ft(){if(!(!navigator.wakeLock||y))try{let t=await navigator.wakeLock.request("screen");if(n?.state!=="playing"||y)return await t.release();y=t,t.addEventListener("release",()=>{y===t&&(y=null)})}catch{}}function B(){clearInterval(et),y?.release().catch(()=>{}),y=null}function M(t,e){Z.className=t,Z.innerHTML=e,window.scrollTo(0,0)}var R=t=>t?t+" 秒":"不限时",N=()=>`<button class="round-button" data-do="sound" aria-label="${m?"关闭音效":"打开音效"}">${o(m?"volume":"muted")}</button>`,V=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),U=()=>document.fullscreenEnabled||document.webkitFullscreenEnabled;function z(){let t=V();if(!t&&(matchMedia("(display-mode: fullscreen)").matches||!U()&&(navigator.standalone||matchMedia("(display-mode: standalone)").matches)))return"";let e=t?"退出全屏":"全屏";return`<button class="round-button" data-do="fullscreen" title="${e}" aria-label="${e}">${o(t?"shrink":"expand")}</button>`}function K(){n?.state==="playing"&&O(),document.querySelector("#fullscreen-help").showModal()}async function mt(){let t=document.documentElement;try{V()?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):U()?t.requestFullscreen?await t.requestFullscreen({navigationUI:"hide"}):await t.webkitRequestFullscreen():K()}catch{V()||K()}}function nt(){Z.querySelector('[data-do="fullscreen"]')?.replaceWith(document.createRange().createContextualFragment(z()))}document.addEventListener("fullscreenchange",nt);document.addEventListener("webkitfullscreenchange",nt);var at=()=>`<div class="tools">${N()}${z()}</div>`,it=()=>`<header><button data-do="home" class="plain">${o("back")}返回</button>${at()}</header>`,st=()=>`<span class="details">${l.name} · ${R(u)}</span>`;function ot(){B(),n=null,M("home",`
    <header>
      <div class="brand"><img src="./logo.svg" alt="">家庭游乐盒</div>
      <div class="tools">${N()}${z()}<button class="plain help-button" data-do="help" aria-label="玩法">${o("help")}玩法</button></div>
    </header>
    <div class="hero">
      <img src="${document.querySelector("#banner-image")?.href||"./bunny.svg"}" alt="">
      <h1 aria-label="你比划我猜"><span data-title="你比划">你比划</span><span data-title="我猜!">我猜!</span></h1>
    </div>
    <section aria-labelledby="category">
      <div class="section-title">
        <h2 id="category">${o("cards")}选择题库</h2>
        <span id="count">共 ${l.cards.length} 题</span>
      </div>
      <div class="topics" role="group" aria-labelledby="category">
        ${p.map(t=>`<button class="topic" data-do="topic" data-id="${t.id}" aria-pressed="${l===t}">
          <span class="badge">${o("check")}</span>
          <span class="art">${Q(t.id)}</span>${t.name}</button>`).join("")}
      </div>
    </section>
    <section aria-labelledby="duration">
      <div class="section-title"><h2 id="duration">${o("time")}每轮时长</h2></div>
      <div class="durations" role="group" aria-labelledby="duration">
        ${tt.map(t=>`<button data-do="time" data-id="${t}" aria-pressed="${t===u}">${R(t)}</button>`).join("")}
      </div>
    </section>
    <button class="primary start" data-do="ready">${o("play")}开始游戏</button>
  `),w()}Y.innerHTML=`
  <div class="section-title"><h2 id="help-title">怎么玩？</h2><button class="round-button" data-do="close" aria-label="关闭">${o("close")}</button></div>
  <ol>
    <li><b>一个人看题</b>拿手机的人负责比划，其他人来猜。屏幕朝自己，藏好答案。</li>
    <li><b>用动作演出来</b>可以模仿声音，别说出题目里的字。要用双手？点题卡藏起答案，再把手机放桌上。</li>
    <li><b>猜对就得一分</b>点「猜对了」或「跳过」。点错可撤回，结束后也能在回顾里改分。</li>
    <li><b>换个人接着玩</b>时间到了或题卡用完会自动结算。也可以点暂停，提前结束。</li>
  </ol>
  ${J()}
  <button class="primary" data-do="close">知道啦</button>
`;function gt(){let t=A.get(l.id)||[];$=0,n=new L(D(l.cards,t),u),M("interlude",`
    ${it()}
    <div class="center">
      <div class="big-art">${Q(l.id)}</div>
      ${st()}
      <h1>轮到谁比划？</h1>
      <p>把手机交给比划的人<br>屏幕朝自己，别让猜的人看到哦</p>
    </div>
    <button class="primary" data-do="resume">${o("play")}准备好了，看题</button>
  `)}function yt(){let t=A.get(l.id)||[];t.length===l.cards.length&&(t.length=0),t.includes(n.card)||t.push(n.card),A.set(l.id,t)}var v=!1,b=!1;function F(t=""){!v&&!b&&(yt(),b=!0);let{word:e,picture:a,pinyin:r,category:i}=n.card,d=document.querySelector(".card"),s=`
    <span class="tag">${p.find(h=>h.id===i).name}</span>
    <span class="picture" aria-hidden="true">${a}</span>
    <span class="word" style="--size:${Math.min(22,78/e.length)}cqw">
      ${[...e].map((h,q)=>`<span><small>${r[q]}</small>${h}</span>`).join("")}
    </span>
    <span class="hint">轻点题卡藏起答案</span>
  `,c=`
    <span class="tag">第 ${n.history.length+1} 题</span>
    <span class="mystery">?</span>
    <span>${b?"答案藏好啦":"准备下一题"}</span>
    <span class="hint">${b?"轻点再看一次":"拿起手机，轻点看题"}</span>
  `;d.classList.toggle("covered",v),d.setAttribute("aria-label",v?"轻点看题":e+"，轻点藏起答案"),d.innerHTML=(v?c:s)+(t?`<span class="flash ${t}" aria-hidden="true">${t==="yes"?"猜对 +1":t==="undo"?"已撤回":"跳过"}</span>`:"");for(let h of document.querySelectorAll(".answers button"))h.disabled=!b;document.querySelector("#score").textContent=n.score,document.querySelector("#undo").disabled=!n.history.length}var I=t=>Math.floor(t/60)+":"+String(t%60).padStart(2,"0");function X(){if(n.tick(performance.now()),n.state==="finished")return S();let t=document.querySelector("#clock"),e=Math.ceil(n.remaining/1e3);e<=5&&t.textContent!==I(e)&&x("tick"),t.textContent=I(e),t.parentElement.classList.toggle("urgent",e<=10),document.querySelector(".progress i").style.transform=`scaleX(${n.remaining/(u*1e3)})`}function bt(){n.state==="ready"&&(v=!1,b=!1),n.resume(performance.now()),M("playing",`
    <header>
      <div class="points">${o("check")}<strong id="score"></strong></div>
      <div class="clock">${o("time")}<span id="clock">${u?"":"不限时"}</span></div>
      <div class="tools">${U()?z():""}<button class="plain pause" data-do="pause">${o("pause")}暂停</button></div>
    </header>
    ${u?'<div class="progress"><i></i></div>':""}
    <button class="card" data-do="flip" aria-live="polite" aria-atomic="true"></button>
    <button data-do="undo" class="plain" id="undo">${o("undo")}撤回上一题</button>
    <div class="answers">
      <button class="primary secondary" data-do="skip">${o("skip")}跳过</button>
      <button class="primary" data-do="yes">${o("check")}猜对了</button>
    </div>
  `),F(),u&&(X(),et=setInterval(X,100)),ft()}function O(){if(n.pause(performance.now()),n.state==="finished")return S();B(),M("interlude",`
    <header><div class="brand"><img src="./logo.svg" alt="">家庭游乐盒</div>${at()}</header>
    <div class="center">
      <div class="big-art">${Q(l.id)}</div>
      ${st()}
      <h1>已暂停</h1>
      <p>猜对了 ${n.score} 题${u?" · 剩余 "+I(Math.ceil(n.remaining/1e3)):""}</p>
    </div>
    <button class="primary" data-do="resume">${o("play")}继续游戏</button>
    <button class="plain footer-action" data-do="${n.history.length?"end":"home"}">${n.history.length?"结束本轮":"返回选题"}</button>
  `)}function rt({card:t,right:e},a){let r=e?"猜对":"跳过";return`<button class="verdict${e?" correct":""}" data-do="revise" data-id="${a}"
    aria-label="${t.word}，${r}，点按改为${e?"跳过":"猜对"}">
    ${o(e?"check":"skip")}${r}</button>`}function S(){B(),n.reason!=="manual"&&x("finish");let t={timeout:"时间到啦！",empty:"题卡全部玩完啦！",manual:"本轮结束"}[n.reason];M("results",`
    ${it()}
    <div class="summary">
      <div class="trophy" aria-hidden="true">🏆</div>
      <p>${t}</p>
      <h1 aria-live="polite">猜对了 <strong id="final-score">${n.score}</strong> 题</h1>
      <span class="details">${l.name} · ${R(u)} · 跳过 <span id="skips">${n.history.length-n.score}</span> 题</span>
    </div>
    <section>
      <div class="section-title"><h2>本轮回顾</h2>${n.history.length?"<span>点右侧结果可改分</span>":""}</div>
      <ul>${n.history.map((e,a)=>`<li><span aria-hidden="true">${e.card.picture}</span>${e.card.word}
          ${rt(e,a)}</li>`).join("")||'<li class="empty">这一轮还没答题，再试试吧！</li>'}</ul>
    </section>
    <div class="replay">
      <button class="primary" data-do="ready">${o("again")}再来一轮</button>
      <button class="plain footer-action" data-do="home">重新选题</button>
    </div>
  `)}document.addEventListener("click",t=>{let e=t.target.closest("button[data-do]");if(!e||e.disabled)return;let{do:a,id:r}=e.dataset;if(a==="sound"){m=!m,e.outerHTML=N(),G(),m&&x("tap");return}if(a==="topic"||a==="time"){a==="topic"?(l=p.find(i=>i.id===r),document.querySelector("#count").textContent="共 "+l.cards.length+" 题"):u=Number(r);for(let i of e.parentElement.children)i.setAttribute("aria-pressed",i===e);G();return}if(["yes","skip","undo"].includes(a)&&n?.state==="playing"){let i=performance.now();if(a==="undo")n.undo(i),$=0;else{if(i<$)return;n.answer(a==="yes",i),$=i+320}if(n.state==="finished")return S();b=a==="undo",x(a==="undo"?"tap":a),F(a);return}switch(a){case"revise":{let i=Number(r);n.revise(i),e.outerHTML=rt(n.history[i],i),document.querySelector("#final-score").textContent=n.score,document.querySelector("#skips").textContent=n.history.length-n.score;break}case"home":ot();break;case"help":Y.showModal();break;case"fullscreen":mt();break;case"close":e.closest("dialog").close();break;case"ready":(performance.now()>=$||!n)&&gt();break;case"flip":v=!v,F();break;case"resume":x("tap"),bt();break;case"pause":O();break;case"end":n.finish(),S();break}});function lt(){n?.state==="playing"&&O()}document.addEventListener("visibilitychange",()=>{document.hidden&&lt()});window.addEventListener("pagehide",lt);ot();P();})();
