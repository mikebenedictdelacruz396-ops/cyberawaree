const $=s=>document.querySelector(s);
const hasGsap=()=>typeof gsap!=='undefined';

/* ===================== PillNav (vanilla port) ===================== */
const NAV=[
 {l:'Threats',h:'#threats'},{l:'Examples',h:'#examples'},{l:'Phish Lab',h:'#phish'},{l:'Guides',h:'#guides'},
 {l:'Password',h:'#password'},{l:'Quiz',h:'#quiz'},{l:'Glossary',h:'#glossary'},{l:'About',h:'#about'}
];
const NAV_MOB=NAV.concat([{l:'News',h:'#news'},{l:'FAQ',h:'#faq'}]);
const EASE='power3.out';
$('#pnList').innerHTML=NAV.map(n=>`<li><a class="pill" href="${n.h}"><span class="circle" aria-hidden="true"></span><span class="ls"><span class="l1">${n.l}</span><span class="l2" aria-hidden="true">${n.l}</span></span></a></li>`).join('');
$('#pnMobList').innerHTML=NAV_MOB.map(n=>`<li><a href="${n.h}">${n.l}</a></li>`).join('');

function initPillNav(){
  if(!hasGsap())return;
  document.documentElement.classList.add('gs');
  const pills=[...document.querySelectorAll('.pill')],tls=[],tw=[];
  function layout(){
    pills.forEach((pill,i)=>{
      const c=pill.querySelector('.circle'),l1=pill.querySelector('.l1'),l2=pill.querySelector('.l2');
      const {width:w,height:h}=pill.getBoundingClientRect();
      if(!w||!h)return;
      const R=((w*w)/4+h*h)/(2*h),D=Math.ceil(2*R)+2,delta=Math.ceil(R-Math.sqrt(Math.max(0,R*R-(w*w)/4)))+1,originY=D-delta;
      c.style.width=D+'px';c.style.height=D+'px';c.style.bottom=-delta+'px';
      gsap.set(c,{xPercent:-50,scale:0,transformOrigin:`50% ${originY}px`});
      gsap.set(l1,{y:0});gsap.set(l2,{y:Math.ceil(h+20),opacity:0});
      tls[i]&&tls[i].kill();
      const tl=gsap.timeline({paused:true});
      tl.to(c,{scale:1.2,xPercent:-50,duration:.8,ease:EASE,overwrite:'auto'},0)
        .to(l1,{y:-(h+8),duration:.6,ease:EASE,overwrite:'auto'},0)
        .to(l2,{y:0,opacity:1,duration:.6,ease:EASE,overwrite:'auto'},0);
      tls[i]=tl;
    });
  }
  const go=(i,to,d)=>{const tl=tls[i];if(!tl)return;tw[i]&&tw[i].kill();tw[i]=tl.tweenTo(to?tl.duration():0,{duration:d,ease:EASE,overwrite:'auto'})};
  pills.forEach((p,i)=>{p.addEventListener('mouseenter',()=>go(i,true,.4));p.addEventListener('mouseleave',()=>go(i,false,.3));p.addEventListener('focus',()=>go(i,true,.4));p.addEventListener('blur',()=>go(i,false,.3))});
  layout();addEventListener('resize',layout);
  document.fonts&&document.fonts.ready.then(layout).catch(()=>{});
  /* entrance */
  gsap.from('#pnLogo',{scale:0,opacity:0,duration:.8,ease:'back.out(1.7)'});
  gsap.from('#pnList li',{opacity:0,x:-20,duration:.6,stagger:.05,ease:'power2.out',delay:.2});
  /* rotating logo */
  let lt;$('#pnLogo').addEventListener('mouseenter',()=>{lt&&lt.kill();lt=gsap.to('#pnShield',{rotate:360,duration:.8,ease:'elastic.out(1,0.5)',overwrite:'auto',onComplete:()=>gsap.set('#pnShield',{rotate:0})})});
}
/* mobile menu */
const mob=$('#pnMob'),bur=$('#pnBurger');let mOpen=false;
function setMenu(open){
  mOpen=open;bur.setAttribute('aria-expanded',open);
  $('#bgPath').setAttribute('d',open?'M6 6l12 12M18 6L6 18':'M4 7h16M4 12h16M4 17h16');
  if(hasGsap()){
    if(open){gsap.set(mob,{display:'block',opacity:0,y:-20});gsap.to(mob,{opacity:1,y:0,duration:.4,ease:'power3.out'})}
    else gsap.to(mob,{opacity:0,y:-20,duration:.3,ease:'power3.in',onComplete:()=>gsap.set(mob,{display:'none'})});
  }else mob.style.display=open?'block':'none';
}
bur.onclick=()=>setMenu(!mOpen);
mob.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
/* scroll spy */
const secs=[...document.querySelectorAll('main section')];
addEventListener('scroll',()=>{let c='';secs.forEach(s=>{if(s.getBoundingClientRect().top<180)c=s.id});
document.querySelectorAll('.pill,.pn-mob a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+c))},{passive:true});
window.addEventListener('load',initPillNav);
if(document.readyState==='complete')initPillNav();

/* ===================== reveal + counters ===================== */
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('[data-n]').forEach(el=>{const t=+el.dataset.n;let c=0;const id=setInterval(()=>{el.textContent=++c;if(c>=t)clearInterval(id)},90)});

/* ===================== matrix rain ===================== */
const cv=$('#rain'),cx=cv.getContext('2d');let drops;
function rs(){cv.width=innerWidth;cv.height=innerHeight;drops=Array(Math.floor(cv.width/18)).fill(0).map(()=>Math.random()*-50)}
rs();addEventListener('resize',rs);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{cx.fillStyle='rgba(5,7,10,.12)';cx.fillRect(0,0,cv.width,cv.height);cx.font='14px monospace';
drops.forEach((y,i)=>{cx.fillStyle=Math.random()>.97?'#ff2e4d':'#2bff88';cx.fillText(Math.random()>.5?'1':'0',i*18,y*18);drops[i]=y*18>cv.height&&Math.random()>.975?0:y+1})},70);

/* ===================== terminal ===================== */
const L=['<span class="g">$</span> cyberaware --scan my-online-life','Scanning accounts ........ done','Scanning passwords ....... <span class="r">3 reused found</span>','Scanning inbox ........... <span class="a">2 suspicious emails</span>','Scanning wifi ............ <span class="a">public network</span>','','<span class="r">[!] THREATS DETECTED: 4</span>','','<span class="g">$</span> cyberaware --fix','> enable two-factor authentication','> use a unique password everywhere','> verify before you click','> keep everything updated','','<span class="g">[OK] You are now CyberAware.</span>'];
let li=0;const tm=$('#term'),out=[];
(function step(){if(li>=L.length)return;out.push(L[li++]);tm.innerHTML=out.join('\n')+'<span class="g">█</span>';setTimeout(step,li<3?500:420)})();

/* ===================== threats ===================== */
const TH=[
{n:'Phishing',r:90,w:'Fake emails, texts or websites that pretend to be a trusted sender to steal logins, card numbers or personal data.',h:['You receive a message that looks like a bank, school or friend','It creates urgency or fear to make you act fast','You click a link and enter details on a fake page','The attacker uses your details immediately'],s:['Misspelled sender address or domain','Generic greeting like "Dear Customer"','Threats, deadlines or too-good-to-be-true offers','Links that do not match the real website'],d:['Never log in through message links','Check the sender and URL carefully','Enable 2FA on important accounts','Report and delete suspicious messages'],x:'Subject: Security Alert! Your account is locked.\nVerify within 12 hours: http://secure-login-bank.xyz'},
{n:'Malware',r:80,w:'Short for malicious software: programs built to spy on you, steal data, lock files or damage your device. Includes spyware, trojans and ransomware.',h:['Hidden in cracked apps, fake updates or email attachments','You run or install the file','It runs silently in the background','It steals data, locks files or controls your device'],s:['Device suddenly slow or overheating','Pop-ups and unknown programs','Browser homepage changes by itself','Files locked with a ransom message'],d:['Install apps only from official sources','Keep antivirus and system updated','Never open unexpected attachments','Back up important files regularly'],x:'Download: Photo_Editor_PRO_FULL_CRACKED.exe\n"100% free! Turn off your antivirus first."'},
{n:'Viruses',r:65,w:'A type of malware that attaches itself to files or programs and copies itself, spreading from one file or device to another.',h:['An infected file or USB drive is opened','The virus attaches to other files','It spreads through sharing, email or drives','Files get corrupted or the system breaks'],s:['Missing or corrupted files','Programs crash or will not open','Unusual disk activity','Antivirus warnings'],d:['Scan USB drives before opening','Avoid pirated software','Use trusted antivirus software','Keep software patched'],x:'A USB drive labelled "Exam Answers" is found at school.\nAfter plugging it in, folders start disappearing.'},
{n:'Hacking',r:75,w:'Gaining unauthorized access to accounts, devices or networks, most often by guessing weak passwords or using passwords leaked from other sites.',h:['Attacker finds a leaked or weak password','Tries it on many accounts (credential stuffing)','Logs in and changes recovery details','Steals data or impersonates the owner'],s:['Login alerts from unknown places','Password reset emails you did not request','Posts or messages you did not send','Locked out of your account'],d:['Use unique, long passwords','Turn on 2FA','Check data breach alerts for your email','Avoid public Wi-Fi for sensitive tasks'],x:'You receive a login code you never requested.\nMinutes later your email password stops working.'},
{n:'Online Scams',r:85,w:'Tricks that use deception to steal money or information, such as fake prizes, fake sellers, job offers and romance or investment scams.',h:['Scammer builds trust or offers a great deal','Asks for a fee, deposit or personal info','Pressures you to pay quickly, often by e-wallet or gift card','Disappears once paid'],s:['Deal is too good to be true','Pressure to act immediately','Asked to pay outside the platform','Seller refuses video calls or proof'],d:['Verify sellers and read reviews','Use platform-protected payments','Never send money to strangers','Talk to someone you trust first'],x:'"Congrats! You won a phone. Pay a P300 shipping\nfee by e-wallet to claim your prize."'}];
const tt=$('#tt'),tp=$('#tp');
function showT(i){const t=TH[i];tt.querySelectorAll('.tab').forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-selected',i===j)});
tp.innerHTML=`<div class="hud full"><h3>${t.n}</h3><p>${t.w}</p><span class="chip">RISK LEVEL ${t.r}/100</span><div class="risk"><i style="width:${t.r}%"></i></div></div>
<div class="hud"><h3>How it works</h3><ol>${t.h.map(x=>`<li>${x}</li>`).join('')}</ol></div>
<div class="hud"><h3>Warning signs</h3><ul>${t.s.map(x=>`<li>${x}</li>`).join('')}</ul></div>
<div class="hud full"><h3>Real-world example</h3><div class="ex">${t.x}</div></div>
<div class="hud full" style="border-color:rgba(43,255,136,.4)"><h3 class="gn">How to defend</h3><ul>${t.d.map(x=>`<li>${x}</li>`).join('')}</ul></div>`}
TH.forEach((t,i)=>{const b=document.createElement('button');b.className='tab';b.type='button';b.setAttribute('role','tab');b.textContent='> '+t.n;b.onclick=()=>showT(i);tt.appendChild(b)});showT(0);

/* ===================== phish lab ===================== */
const F=['Fake sender domain: "paypa1" uses the number 1 instead of the letter l. Real companies use their exact domain.','Urgency and threats are classic pressure tactics so you act without thinking.','A generic greeting. Real companies usually address you by your name.','Spelling and grammar errors ("verify you account", "immediatly") are common in scam messages.','The button text looks safe, but the hidden link goes to a raw IP address, not the official website.','Double extension ".pdf.exe": it is really a program, not a PDF. Never open it.'];
const found=new Set();
function flagIt(f){const i=+f.dataset.i;if(found.has(i))return;found.add(i);f.classList.add('found');$('#fc').textContent=found.size;
const lg=$('#flog');if(found.size===1)lg.innerHTML='';lg.insertAdjacentHTML('afterbegin',`<div><b>FLAG ${found.size}:</b> ${F[i]}</div>`);
if(found.size===6)lg.insertAdjacentHTML('afterbegin','<div><b>ALL CLEAR!</b> You found every red flag. Real-life action: do not click, report it, and delete it.</div>')}
document.querySelectorAll('.flag').forEach(f=>{f.onclick=()=>flagIt(f);f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flagIt(f)}}});

/* ===================== link checker ===================== */
const SH=['bit.ly','tinyurl.com','t.co','goo.gl','ow.ly','is.gd','cutt.ly','rb.gy'],BT=['xyz','top','click','zip','work','tk','ml','gq','cf','icu','buzz'];
$('#lu').addEventListener('input',e=>{
  const v=e.target.value.trim(),r=$('#lr');if(!v){r.innerHTML='';return}
  let u;try{u=new URL(/^[a-z]+:\/\//i.test(v)?v:'https://'+v)}catch(_){r.innerHTML='<div class="r">Not a valid web address yet.</div>';return}
  const host=u.hostname.toLowerCase(),f=[];
  if(u.protocol==='http:')f.push('Uses http:// (not encrypted). Real login pages use https://');
  if(/^\d{1,3}(\.\d{1,3}){3}$/.test(host))f.push('Uses a raw IP address instead of a real website name');
  if(v.includes('@'))f.push('Contains "@", which can hide the real destination');
  if(SH.includes(host))f.push('Shortened link: the real destination is hidden');
  if(host.split('.').some(p=>/[a-z]/.test(p)&&/\d/.test(p)))f.push('Mixes letters and numbers (e.g. paypa1, g00gle), a common lookalike trick');
  if((host.match(/-/g)||[]).length>=2||/(secure|login|verify|update|account|support)/.test(host)&&host.split('.').length>2)f.push('Suspicious keywords or many hyphens/subdomains in the domain');
  if(BT.includes(host.split('.').pop()))f.push('Domain ending ".'+host.split('.').pop()+'" is often used for throwaway scam sites');
  if(v.length>75)f.push('Very long address, often used to hide the real domain');
  r.innerHTML=(f.length?f.map(x=>`<div class="r">⚠ ${x}</div>`).join(''):'<div class="g">✓ No obvious red flags found. This is not a guarantee, so still be careful.</div>')+`<div>Real domain being visited: <b class="a">${host.replace(/</g,'')}</b></div>`});

/* ===================== security score ===================== */
const H=['I use a different password for each account','I use two-factor authentication on email','I keep my devices and apps updated','I only install apps from official stores','I check links before clicking','I use a password manager','I keep my social media profiles private','I avoid banking on public Wi-Fi','I back up my important files','I never share my passwords or OTP codes'];
$('#chk').innerHTML=H.map(h=>`<label><input type="checkbox"> ${h}</label>`).join('');
function sc(){const n=document.querySelectorAll('#chk input:checked').length,p=n*10;$('#sv').textContent=p+'%';$('#rg').style.strokeDashoffset=565-565*p/100;
const c=p<40?'#ff2e4d':p<80?'#ffb020':'#2bff88';$('#rg').style.stroke=c;$('#sl').textContent=p<40?'EXPOSED':p<80?'IMPROVING':'WELL PROTECTED'}
document.querySelectorAll('#chk input').forEach(i=>i.onchange=sc);

/* ===================== password ===================== */
const R=[['12+ characters',p=>p.length>=12],['Uppercase',p=>/[A-Z]/.test(p)],['Lowercase',p=>/[a-z]/.test(p)],['Number',p=>/\d/.test(p)],['Symbol',p=>/[^A-Za-z0-9]/.test(p)],['Not common',p=>!!p&&!/^(password|123456|qwerty|admin|letmein|iloveyou|12345678)/i.test(p)]];
function fmt(s){if(s<1)return'instantly';if(s>31557600*1e9)return'billions of years';for(const[n,v]of[['years',31557600],['days',86400],['hours',3600],['minutes',60],['seconds',1]])if(s>=v)return Math.round(s/v).toLocaleString()+' '+n;return'instantly'}
function cp(){const p=$('#pw').value;let pool=0;if(/[a-z]/.test(p))pool+=26;if(/[A-Z]/.test(p))pool+=26;if(/\d/.test(p))pool+=10;if(/[^A-Za-z0-9]/.test(p))pool+=32;
let sec=p?Math.pow(pool||1,p.length)/1e10/2:0;if(p&&!R[5][1](p))sec=0;
const bits=p?Math.log2(Math.pow(pool||1,p.length)):0,lv=!p?0:sec<1?1:sec<86400?2:sec<31557600?3:sec<31557600*1e4?4:5;
const col=['#141b23','#ff2e4d','#ff7a2e','#ffb020','#9dff2b','#2bff88'][lv];
document.querySelectorAll('#mt i').forEach((e,i)=>e.style.background=i<lv?col:'#141b23');
$('#ctime').textContent=p?fmt(sec):'-';$('#ctime').style.color=col;
$('#cv').textContent=p?['','Very weak. Change it.','Weak. Make it longer.','Fair. Longer is stronger.','Strong.','Excellent.'][lv]+' (~'+Math.round(bits)+' bits)':'Estimated time for a fast offline attack (10 billion guesses/second).';
$('#rules').innerHTML=R.map(r=>`<div class="${p&&r[1](p)?'ok':''}">${r[0]}</div>`).join('')}
$('#pw').oninput=cp;cp();
const W=['maple','tiger','cloud','river','pencil','rocket','lantern','mango','falcon','harbor','violet','thunder','coral','pixel','garden','comet','island','velvet','anchor','breeze','cactus','dragon','ember','forest'],S='!@#$%&*?';
function gen(){const a=new Uint32Array(6);crypto.getRandomValues(a);$('#gp').value=[0,1,2,3].map(i=>W[a[i]%W.length]).join('-')+(a[4]%90+10)+S[a[5]%S.length]}
$('#gb').onclick=gen;gen();

/* ===================== myths ===================== */
const M=[['Hackers only target big companies.','Everyday users are the easiest targets because most do not use 2FA or strong passwords.'],['Macs and phones cannot get viruses.','Every device can be infected. Updates and careful downloads still matter.'],['A padlock means a site is safe.','It only means the connection is encrypted. Scam sites can use HTTPS too.'],['Incognito mode makes me anonymous.','It only hides history on your device. Websites and networks can still track you.']];
$('#myths').innerHTML=M.map(m=>`<div class="flip" role="button" tabindex="0" aria-label="Myth card, press to reveal the fact"><div><article><small class="hl">MYTH · TAP TO FLIP</small><h3 style="margin-top:8px">${m[0]}</h3></article><article class="bk"><small class="gn">FACT</small><p style="margin-top:8px;color:var(--txt)">${m[1]}</p></article></div></div>`).join('');
document.querySelectorAll('.flip').forEach(f=>{f.onclick=()=>f.classList.toggle('on');f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f.classList.toggle('on')}}});

/* ===================== quiz ===================== */
const Q=[
['You get a message: "Your account will be closed! Click now." What do you do?',['Click quickly','Reply with your password','Go to the official site yourself','Forward to friends'],2,'Urgency is a phishing tactic. Always go to the official site directly.'],
['Which password is strongest?',['password123','Juan2005','Mango-Tiger-Rain-84!','qwerty'],2,'Long passphrases are much harder to crack than short, predictable ones.'],
['What does HTTPS mean?',['Site is 100% safe','Connection is encrypted','Site is government-approved','Site has no ads'],1,'HTTPS protects data in transit, but scam sites can use it too.'],
['What is ransomware?',['A free antivirus','Malware that locks files and demands payment','A password manager','A type of firewall'],1,'Regular backups are the best protection against ransomware.'],
['Best extra protection for your accounts?',['Longer username','Clearing cookies','Two-factor authentication','Dark mode'],2,'2FA blocks most account takeovers even if your password leaks.'],
['A stranger online asks you to pay a "reservation fee" by e-wallet. You should:',['Pay quickly to secure the deal','Refuse and use a protected payment method','Pay half first','Send your ID as proof'],1,'Payments outside protected platforms are hard or impossible to recover.'],
['Is it safe to reuse one password on all accounts?',['Yes, it is easier','Yes, if it is long','No, one leak exposes all accounts','Only for social media'],2,'Attackers try leaked passwords across many sites (credential stuffing).'],
['You find a free USB drive in the parking lot. You should:',['Plug it into your laptop','Plug it into a friend\'s laptop','Not use it and hand it to IT','Format it then use it'],2,'Unknown USB drives can carry malware that runs when connected.']];
let qi=0,qs=0;const qb=$('#qb');
function showQ(){if(qi>=Q.length){const m=qs>=7?'Cyber champion! Excellent awareness.':qs>=5?'Good job! Review the guides to improve.':'Keep learning! Revisit the threats and try again.';
qb.innerHTML=`<div style="text-align:center"><span class="idx">QUIZ COMPLETE</span><div class="n" style="font-size:5rem">${qs}/${Q.length}</div><h3>${m}</h3><br><button class="btn" id="rq" type="button">TRY AGAIN</button></div>`;$('#rq').onclick=()=>{qi=0;qs=0;showQ()};return}
const c=Q[qi];qb.innerHTML=`<div class="qm"><span>QUESTION ${qi+1}/${Q.length}</span><span>SCORE ${qs}</span></div><div class="pb"><i style="width:${qi/Q.length*100}%"></i></div><h3 style="font-size:1.35rem">${c[0]}</h3>${c[1].map((t,i)=>`<button class="opt" type="button" data-i="${i}">${t}</button>`).join('')}<div id="ex" aria-live="polite"></div>`;
qb.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;qb.querySelectorAll('.opt').forEach((x,j)=>{x.disabled=true;if(j===c[2])x.classList.add('right')});if(i===c[2])qs++;else b.classList.add('wrong');
$('#ex').innerHTML=`<div class="why">${c[3]}</div><button class="btn" id="nx" type="button" style="margin-top:16px">${qi===Q.length-1?'SEE SCORE':'NEXT'}</button>`;$('#nx').onclick=()=>{qi++;showQ()}})}
showQ();

/* ===================== glossary ===================== */
const G=[['Phishing','Tricking people into giving private data through fake messages or sites.'],['Malware','Any software designed to damage, spy on or control a device.'],['Virus','Malware that copies itself and spreads to other files or devices.'],['Ransomware','Malware that locks your files and demands payment.'],['Spyware','Software that secretly monitors your activity.'],['Trojan','Malware disguised as a useful or legitimate program.'],['Firewall','A barrier that filters network traffic to block unwanted access.'],['Encryption','Scrambling data so only authorized people can read it.'],['Two-Factor Authentication (2FA)','Logging in with a password plus a second proof, like a code.'],['VPN','A service that creates a private, encrypted connection over the internet.'],['Social Engineering','Manipulating people, not machines, into revealing information.'],['Data Breach','When private data is exposed or stolen from a system.'],['Spoofing','Faking a sender or website identity to look trustworthy.'],['Brute Force','Trying many passwords until one works.'],['Credential Stuffing','Using leaked passwords to try logging in to other sites.'],['Botnet','A network of infected devices controlled by an attacker.'],['Patch','An update that fixes a security weakness.'],['Password Manager','An app that stores and generates strong unique passwords.'],['Identity Theft','Using someone\'s personal info to impersonate them.'],['Zero-Day','A security flaw that attackers exploit before a fix exists.'],['Smishing','Phishing done through SMS text messages.'],['Quishing','Phishing done through malicious QR codes.']];
function dg(){const k=$('#gs').value.trim().toLowerCase();const r=G.filter(g=>(g[0]+g[1]).toLowerCase().includes(k));
$('#gl').innerHTML=r.length?r.map(g=>`<div><b>${g[0]}</b><p>${g[1]}</p></div>`).join(''):'<p style="color:var(--mute)">No matching term found.</p>'}
$('#gs').oninput=dg;dg();

/* ===================== visitor counter + live clock ===================== */
/* 1) Sign up free at goatcounter.com, 2) replace YOUR-CODE below AND in index.html with your GoatCounter code */
const GC_CODE='YOUR-CODE';
if(GC_CODE!=='YOUR-CODE'){
  fetch('https://'+GC_CODE+'.goatcounter.com/counter/TOTAL.json').then(r=>r.ok?r.json():Promise.reject()).then(d=>{$('#vc').textContent=d.count}).catch(()=>{});
}
function tick(){$('#lt').textContent=new Date().toLocaleTimeString()}
tick();setInterval(tick,1000);
