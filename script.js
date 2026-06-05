
// Particles
(function(){
  const colors=['rgba(0,212,255,.5)','rgba(0,255,204,.4)','rgba(255,61,130,.3)'];
  for(let i=0;i<18;i++){
    const p=document.createElement('div');p.className='particle';
    const sz=2+Math.random()*3;
    p.style.cssText=`width:${sz}px;height:${sz}px;left:${Math.random()*100}%;background:${colors[Math.floor(Math.random()*colors.length)]};animation-duration:${8+Math.random()*15}s;animation-delay:-${Math.random()*20}s;`;
    document.body.appendChild(p);
  }
})();

// Orb
const orbEl=document.getElementById('orbCore');
const orbLblEl=document.getElementById('orbLabel');
function setOrb(state){
  orbEl.className='orb-core';orbLblEl.className='orb-label';
  if(state==='listening'){orbEl.classList.add('listening');orbLblEl.classList.add('listening');orbLblEl.textContent='LISTENING';}
  else if(state==='thinking'){orbEl.classList.add('thinking');orbLblEl.classList.add('thinking');orbLblEl.textContent='THINKING';}
  else if(state==='speaking'){orbLblEl.classList.add('speaking');orbLblEl.textContent='SPEAKING';}
  else{orbLblEl.textContent='IDLE';}
}

// Toast
function showToast(msg){const t=document.getElementById('voiceToast');document.getElementById('voiceToastText').textContent=msg;t.classList.add('show');}
function hideToast(){document.getElementById('voiceToast').classList.remove('show');}

// TTS
function speak(text){
  if(!('speechSynthesis' in window))return;
  window.speechSynthesis.cancel();
  const clean=text.replace(/<[^>]*>/g,'').replace(/\*\*/g,'').replace(/\*/g,'');
  const u=new SpeechSynthesisUtterance(clean);
  u.lang='en-IN';u.rate=1.0;u.pitch=1.05;u.volume=1;
  u.onstart=()=>setOrb('speaking');
  u.onend=()=>setOrb('idle');
  const vv=window.speechSynthesis.getVoices();
  const pref=vv.find(v=>v.lang.includes('en')&&v.name.includes('Google'))||vv.find(v=>v.lang.includes('en'));
  if(pref)u.voice=pref;
  window.speechSynthesis.speak(u);
}

// Commands
const COMMANDS=[
  {match:['open youtube','youtube'],           fn:()=>openUrl('https://youtube.com','Opening YouTube! 🎬')},
  {match:['open google','go to google'],       fn:()=>openUrl('https://google.com','Opening Google! 🔍')},
  {match:['open github'],                      fn:()=>openUrl('https://github.com','Opening GitHub! 🐙')},
  {match:['open linkedin'],                    fn:()=>openUrl('https://linkedin.com','Opening LinkedIn! 💼')},
  {match:['open whatsapp','whatsapp web'],      fn:()=>openUrl('https://web.whatsapp.com','Opening WhatsApp Web! 💬')},
  {match:['open instagram'],                   fn:()=>openUrl('https://instagram.com','Opening Instagram! 📸')},
  {match:['open twitter','open x ','open x.com'],fn:()=>openUrl('https://x.com','Opening X (Twitter)! 🐦')},
  {match:['open spotify','play music'],        fn:()=>openUrl('https://open.spotify.com','Opening Spotify! 🎵')},
  {match:['open gmail'],                       fn:()=>openUrl('https://mail.google.com','Opening Gmail! 📧')},
  {match:['open maps','google maps'],          fn:()=>openUrl('https://maps.google.com','Opening Google Maps! 🗺️')},
  {match:['open netflix'],                     fn:()=>openUrl('https://netflix.com','Opening Netflix! 🎬')},
  {match:['open stackoverflow'],               fn:()=>openUrl('https://stackoverflow.com','Opening Stack Overflow! 💻')},
  {match:['open chatgpt','open chat gpt'],     fn:()=>openUrl('https://chatgpt.com','Opening ChatGPT! 🤖')},
  {match:['open amazon'],                      fn:()=>openUrl('https://amazon.in','Opening Amazon! 🛍️')},
  {match:['open flipkart'],                    fn:()=>openUrl('https://flipkart.com','Opening Flipkart! 🛒')},
  {match:['open reddit'],                      fn:()=>openUrl('https://reddit.com','Opening Reddit! 🔴')},
  {match:['open twitter','open x'],            fn:()=>openUrl('https://x.com','Opening X! 🐦')},
];

function openUrl(url,msg){
  addMsg('ai',msg);speak(msg.replace(/<b>|<\/b>/g,''));
  setTimeout(()=>window.open(url,'_blank'),700);
}

// Knowledge
const JOKES=[
  'Why do programmers prefer dark mode? 🌚 Because <b>light attracts bugs!</b>',
  'Why was the JavaScript dev sad? He didn\'t know how to <b>null</b> his feelings 😂',
  'How many programmers to change a bulb? <b>None — that\'s a hardware problem!</b> 💡',
  'A SQL query walks into a bar: <b>"Can I JOIN you?"</b> 🍺',
  'Why do Java devs wear glasses? <b>Because they don\'t C#!</b> 👓',
  'What\'s a developer\'s favorite place? <b>The for-loop!</b> 🔄',
];
const FACTS=[
  '🧠 The first computer bug was a <b>real moth</b> trapped in a Harvard relay in 1947!',
  '⚡ There are more chess moves possible than <b>atoms in the observable universe!</b>',
  '🤖 The word "Robot" comes from Czech <b>"robota"</b> meaning forced labor (1921).',
  '🌍 <b>India</b> has the world\'s 3rd largest and fastest-growing developer community!',
  '💾 The first 1GB hard drive (1980) weighed <b>550 pounds</b> and cost $40,000!',
];
const CODING=[
  '💡 <b>Tip:</b> Write code for humans first.<br/><code>let totalPrice = rate * qty;</code> beats <code>let x = r*q;</code>',
  '🛠️ <b>Git Tip:</b> Commit often with clear messages.<br/><code>git commit -m "fix: login bug"</code>',
  '📦 <b>JS Tip:</b> Use <code>const</code> by default, <code>let</code> when reassigning. Never use <code>var</code>.',
  '🧪 <b>Debug:</b> <code>console.log()</code> is fine, but <code>debugger;</code> + DevTools is 10x stronger.',
  '⚡ <b>Principle:</b> Make it work → Make it right → Make it fast. Never premature optimize.',
];
function rand(a){return a[Math.floor(Math.random()*a.length)];}

function getKB(t){
  const s=t.toLowerCase();
  if(/^(hi|hello|hey|hola|sup|yo)\b/.test(s))return rand(['Hey there! 👋 What can I do for you?','Hello! Ready to help. Type or speak! 😊','Hi! I\'m ZEPHYR. What\'s on your mind?']);
  if(/time/.test(s)&&!/overtime|timezone/.test(s)){const n=new Date();return `🕐 It\'s <b>${n.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true})}</b><br/>📅 <b>${n.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</b>`;}
  if(/date|today|what day/.test(s))return `📅 Today is <b>${new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</b>`;
  if(/who (are|made) you|about you|your name|who built|who created/.test(s))return `I\'m <b>ZEPHYR</b> — a voice-powered AI assistant built by <b>Rakshit</b>, a B.Tech final-year student. I can open sites, search Google, answer questions, tell time, and more! ⚡`;
  if(/what can you do|capabilit|features|how do you work/.test(s))return `Here\'s what I can do:<br/><br/>🎙️ <b>Voice commands</b> — open any website<br/>🔍 <b>Search Google</b> — say "search [topic]"<br/>⏰ <b>Time & Date</b><br/>💻 <b>Coding tips</b><br/>😂 <b>Jokes & facts</b><br/>🌐 <b>Open 15+ websites</b> instantly`;
  if(/joke|funny|laugh|humor/.test(s))return rand(JOKES);
  if(/fact|interesting|did you know|cool|something/.test(s))return rand(FACTS);
  if(/coding tip|code tip|programming|javascript tip|python tip/.test(s))return rand(CODING);
  if(/thank|thanks|thx|ty/.test(s))return rand(['You\'re welcome! 😊','Happy to help! ⚡','Anytime!']);
  if(/weather/.test(s))return `I can\'t check live weather, but say <b>"open Google"</b> and search your city! ☁️`;
  if(/what is javascript|what is js/.test(s))return '<b>JavaScript</b> is the world\'s most popular language — makes web pages interactive, runs in browser & server (Node.js). 🌐';
  if(/what is python/.test(s))return '<b>Python</b> — clean, readable, great for AI/ML, data science, automation, backend. Hugely popular in 2025! 🐍';
  if(/what is html/.test(s))return '<b>HTML</b> is the skeleton of every webpage — defines structure: headings, buttons, links, images. 🏗️';
  if(/what is css/.test(s))return '<b>CSS</b> makes web pages beautiful — handles colors, fonts, layouts, and animations. 🎨';
  if(/what is ai|artificial intelligence/.test(s))return '<b>AI</b> simulates human intelligence in machines — learning, reasoning, problem-solving. I\'m a small example! 🧠';
  if(/capital of india/.test(s))return '🇮🇳 Capital of India: <b>New Delhi</b>';
  if(/capital of usa|capital of america/.test(s))return '🇺🇸 Capital of USA: <b>Washington D.C.</b>';
  if(/capital of japan/.test(s))return '🇯🇵 Capital of Japan: <b>Tokyo</b>';
  if(/your ip|my ip|ip address/.test(s)){
    fetch('https://api.ipify.org?format=json').then(r=>r.json()).then(d=>{
      addMsg('ai',`🌐 Your public IP address is: <b>${d.ip}</b>`);speak(`Your IP is ${d.ip}`);
    }).catch(()=>addMsg('ai','Could not fetch IP. Check your connection! 🌐'));
    return '__async__';
  }
  if(/search/.test(s)){
    const q=s.replace(/search (for |on google )?/i,'').trim();
    if(q){openUrl(`https://google.com/search?q=${encodeURIComponent(q)}`,`Searching Google for "<b>${q}</b>" 🔍`);}
    return '__handled__';
  }
  return null;
}

// Main brain
function process(text){
  const t=text.toLowerCase().trim();
  for(const cmd of COMMANDS){
    if(cmd.match.some(k=>t.includes(k))){cmd.fn();return '__handled__';}
  }
  const kb=getKB(t);
  if(kb==='__async__'||kb==='__handled__')return '__handled__';
  if(kb)return kb;
  return rand([
    `Interesting! Try saying <b>"search ${text}"</b> — I'll look it up on Google instantly! 🔍`,
    `I'm not sure, but say <b>"search ${text}"</b> and I'll open Google with that search! 🌐`,
    `Good question! I'll need the web for that. Say <b>"search ${text}"</b> 🔎`,
  ]);
}

// DOM
function addMsg(role,html){
  const wrap=document.getElementById('chatMessages');
  const d=document.createElement('div');d.className=`msg ${role==='ai'?'ai':'user'}`;
  const av=document.createElement('div');av.className=`msg-avatar ${role==='ai'?'ai':'usr'}`;av.textContent=role==='ai'?'Z':'👤';
  const b=document.createElement('div');b.className='bubble';b.innerHTML=html;
  d.appendChild(av);d.appendChild(b);wrap.appendChild(d);wrap.scrollTop=wrap.scrollHeight;
}
function showTyping(){
  const wrap=document.getElementById('chatMessages');
  const d=document.createElement('div');d.id='typeDots';d.className='msg ai';
  d.innerHTML='<div class="msg-avatar ai">Z</div><div class="bubble"><div class="typing-bubble"><span></span><span></span><span></span></div></div>';
  wrap.appendChild(d);wrap.scrollTop=wrap.scrollHeight;
}
function removeTyping(){const d=document.getElementById('typeDots');if(d)d.remove();}
function clearChat(){document.getElementById('chatMessages').innerHTML='';addMsg('ai','Cleared! 🧹 Say anything or hit the mic 🎙️');}
async function askGemini(message) {

  try {

    const response = await fetch(
      "http://localhost:5000/api/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message
        })
      }
    );

    const data = await response.json();

    return data.reply;

  } catch (error) {

    console.error(error);

    return "Sorry, I could not connect to Gemini.";

  }
}
async function handleSend(){

  const inp = document.getElementById("userInput");

  const txt = inp.value.trim();

  if(!txt) return;

  inp.value = "";

  addMsg("user", txt);

  setOrb("thinking");

  showTyping();

  // First check local commands

  const localReply = process(txt);

  if(localReply === "__handled__" || localReply === "__async__"){

      removeTyping();
      setOrb("idle");
      return;

  }

  // Otherwise ask Gemini

  const geminiReply = await askGemini(txt);

  removeTyping();

  addMsg("ai", geminiReply);

  speak(geminiReply);

  setOrb("idle");
}
function sendQuick(t){document.getElementById('userInput').value=t;handleSend();}

// Mic
let recog=null,micOn=false;
function toggleMic(){
  const btn=document.getElementById('micBtn');
  if(!('webkitSpeechRecognition' in window)&&!('SpeechRecognition' in window)){
    addMsg('ai','❌ Voice needs <b>Chrome</b> or <b>Edge</b>. Please open this in Chrome!');return;
  }
  if(micOn){recog?.stop();return;}
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  recog=new SR();recog.lang='en-IN';recog.continuous=false;recog.interimResults=false;
  recog.onstart=()=>{micOn=true;btn.classList.add('active');btn.textContent='🔴';setOrb('listening');showToast('🎙️  Listening... Speak now!');};
  recog.onresult=(e)=>{const said=e.results[0][0].transcript;hideToast();document.getElementById('userInput').value=said;handleSend();};
  recog.onerror=(e)=>{micOn=false;btn.classList.remove('active');btn.textContent='🎙️';setOrb('idle');hideToast();
    if(e.error==='not-allowed')addMsg('ai','🎙️ Mic blocked! Click the 🔒 in Chrome\'s address bar → Allow microphone.');
    else addMsg('ai',`Mic error: <b>${e.error}</b>. Try again!`);};
  recog.onend=()=>{micOn=false;btn.classList.remove('active');btn.textContent='🎙️';setOrb('idle');hideToast();};
  recog.start();
}
window.addEventListener('load',()=>{if('speechSynthesis' in window){speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{};}}); 
