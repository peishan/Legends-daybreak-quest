
(function(){
  "use strict";
  var $ = function(id){ return document.getElementById(id); };
  var stage=$("stage"), overlay=$("overlay"), overlayCard=$("overlayCard");
  var fx=$("fxLayer"), dmgLayer=$("dmgLayer"), banner=$("banner");
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var speed = reduced ? 0.25 : 1;

  function sleep(ms){ return new Promise(function(r){ setTimeout(r, ms*speed); }); }
  function rand(a,b){ return Math.floor(a + Math.random()*(b-a+1)); }
  function clamp(v,a,b){ return Math.max(a, Math.min(b,v)); }

  /* ---------- sound (tiny synth, starts on first tap) ---------- */
  var audioCtx=null, soundOn=true;
  function tone(freq,dur,type,vol,when){
    if(!soundOn) return;
    try{
      if(!audioCtx) audioCtx = new (window.AudioContext||window.webkitAudioContext)();
      if(audioCtx.state==="suspended") audioCtx.resume();
      var t=audioCtx.currentTime+(when||0);
      var o=audioCtx.createOscillator(), g=audioCtx.createGain();
      o.type=type||"sine"; o.frequency.setValueAtTime(freq,t);
      g.gain.setValueAtTime(0.0001,t);
      g.gain.exponentialRampToValueAtTime(vol||0.08,t+0.02);
      g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(t); o.stop(t+dur+0.05);
    }catch(e){}
  }
  function sfx(name){
    if(name==="purple"){ tone(880,.35,"sine",.07); tone(1320,.3,"sine",.045,.07); }
    else if(name==="gold"){ tone(1046,.35,"sine",.07); tone(1568,.3,"sine",.045,.07); }
    else if(name==="together"){ tone(880,.5,"sine",.08); tone(1046,.5,"sine",.08,.09); tone(1568,.55,"sine",.06,.18); }
    else if(name==="hit"){ tone(140,.22,"triangle",.12); tone(90,.28,"sine",.1,.02); }
    else if(name==="hurt"){ tone(220,.25,"triangle",.09); tone(174,.3,"triangle",.07,.08); }
    else if(name==="heal"){ tone(784,.3,"sine",.06); tone(988,.3,"sine",.06,.1); tone(1175,.4,"sine",.055,.2); }
    else if(name==="guard"){ tone(523,.3,"sine",.055); }
    else if(name==="win"){ [659,784,988,1319].forEach(function(f,i){ tone(f,.55,"sine",.07,i*.16); }); }
  }
  $("soundBtn").addEventListener("click",function(){
    soundOn=!soundOn;
    this.textContent = soundOn ? "♪" : "✕";
    this.style.opacity = soundOn ? "1" : ".55";
    if(soundOn) sfx("gold");
  });

  /* ---------- particles ---------- */
  (function makeParticles(){
    var box=$("particles"), html="";
    for(var i=0;i<42;i++){
      var s=(2+Math.random()*3.4).toFixed(1);
      html+='<span class="particle" style="left:'+(Math.random()*100).toFixed(1)+'%;top:'+(-6+Math.random()*70).toFixed(1)+
        '%;width:'+s+'px;height:'+s+'px;opacity:'+(.35+Math.random()*.6).toFixed(2)+
        ';animation-duration:'+(5+Math.random()*7).toFixed(1)+'s;animation-delay:'+(-Math.random()*9).toFixed(1)+'s"></span>';
    }
    box.innerHTML=html;
  })();

  /* ---------- game data ---------- */
  var BATTLES=window.AU_BATTLES;
  var Q=new URLSearchParams(location.search), EMBED=Q.get("embed")==="1";


  var state=null;
  function freshState(){
    return {
      battleIdx:0, round:1, phase:"intro", /* intro | chooseSan | chooseJoel | resolving | over */
      san:{hp:80,max:80,guard:false,focus:false},
      joel:{hp:95,max:95,guard:false,focus:false},
      enemyHp:130, enemyMax:130,
      mendLeft:3, lastStandUsed:false, bond:0,
      xp:0, gold:0, level:5, choices:{san:null,joel:null},
      cleared:[false,false]
    };
  }

  var ACTIONS={
    san:[
      {id:"bolt", cls:"bolt-san", t:"Purple Bolt", d:"Sovereign magic · 14–20 damage"},
      {id:"guard", cls:"guard", t:"Hold On", d:"Brace · halve damage, recover 6"},
      {id:"mend", cls:"mend", t:"Mend Joel", d:"Warm light · heal Joel 20"},
      {id:"focus", cls:"focus", t:"Gather Light", d:"Next bolt +10 damage"}
    ],
    joel:[
      {id:"bolt", cls:"bolt-joel", t:"Gold Slash", d:"Blade & gold light · 12–18 damage"},
      {id:"guard", cls:"guard", t:"Hold On", d:"Brace · halve damage, recover 6"},
      {id:"mend", cls:"mend", t:"Mend San", d:"Warm light · heal San 20"},
      {id:"focus", cls:"focus", t:"Gather Light", d:"Next bolt +10 damage"}
    ]
  };
  var ACTION_LABEL={bolt:"Bolt",guard:"Hold On",mend:"Mend",focus:"Gather Light"};

  /* ---------- rendering ---------- */
  function barState(barEl,fillEl,hp,max){
    var pct=clamp(hp/max*100,0,100);
    fillEl.style.width=pct+"%";
    barEl.className="bar"+(pct<=28?" low":pct<=55?" mid":"");
  }
  function render(){
    var b=BATTLES[state.battleIdx];
    $("uiLevel").textContent=state.level;
    $("uiXp").textContent=state.xp;
    $("uiGold").textContent=state.gold;
    $("chapterKicker").textContent=b.kicker;
    $("chapterTitle").textContent=b.title;
    $("enemyName").textContent=b.enemyName;
    $("enemyLv").textContent=b.enemyLv;
    barState($("enemyBar"),$("enemyBarFill"),state.enemyHp,state.enemyMax);
    $("enemyHpNum").textContent=Math.max(0,state.enemyHp)+" / "+state.enemyMax;
    barState($("sanBar"),$("sanBarFill"),state.san.hp,state.san.max);
    barState($("joelBar"),$("joelBarFill"),state.joel.hp,state.joel.max);
    $("sanHpNum").textContent=Math.max(0,state.san.hp)+" / "+state.san.max+" HP";
    $("joelHpNum").textContent=Math.max(0,state.joel.hp)+" / "+state.joel.max+" HP";
    $("sanTag").textContent=tagFor(state.san);
    $("joelTag").textContent=tagFor(state.joel);
    $("sanActor").classList.toggle("guarding",state.san.guard);
    $("joelActor").classList.toggle("guarding",state.joel.guard);
    $("sanActor").classList.toggle("focused",state.san.focus);
    $("joelActor").classList.toggle("focused",state.joel.focus);
    $("sanActor").classList.toggle("down",state.san.hp<=0);
    $("joelActor").classList.toggle("down",state.joel.hp<=0);
    $("sanCard").classList.toggle("active",state.phase==="chooseSan");
    $("joelCard").classList.toggle("active",state.phase==="chooseJoel");
    $("roundLabel").textContent=state.phase==="intro"?"":"Round "+state.round;
    var hearts="";
    for(var i=0;i<5;i++) hearts+='<span class="'+(i<state.bond?"on":"")+'">♥</span>';
    $("bondHearts").innerHTML=hearts;
    $("bondNote").textContent=state.bond>=5?"Their magic sings together":state.bond>0?"Growing, strike by strike":"Strike together to grow it";
    /* wisp count follows HP */
    if(b.enemyKind==="wisps"){
      var frac=state.enemyHp/state.enemyMax;
      var wisps=document.querySelectorAll("#wispSvg .wisp");
      wisps[0].classList.toggle("gone",frac<=0);
      wisps[1].classList.toggle("gone",frac<=0.34);
      wisps[2].classList.toggle("gone",frac<=0.67);
    }
    /* choice chips */
    chip($("chipSan"),"San",state.choices.san,"san");
    chip($("chipJoel"),"Joel",state.choices.joel,"joel");
  }
  function tagFor(p){
    var t=[];
    if(p.guard)t.push("Guarding");
    if(p.focus)t.push("Gathered light ✦");
    return t.join(" · ");
  }
  function chip(el,name,choice,cls){
    el.className="choice-chip"+(choice?" set "+cls:"");
    el.textContent=name+" · "+(choice?ACTION_LABEL[choice]:"—");
  }

  var logLines=[];
  function log(html){
    logLines.push(html);
    if(logLines.length>3)logLines.shift();
    $("log").innerHTML=logLines.map(function(l,i){
      return '<p class="'+(i<logLines.length-1?"old":"")+'">'+l+"</p>";
    }).join("");
  }

  function showOverlay(html){
    overlayCard.innerHTML=html;
    overlay.classList.add("show");
  }
  function hideOverlay(){ overlay.classList.remove("show"); }

  function showBanner(text){
    banner.textContent=text;
    banner.classList.remove("show");
    void banner.offsetWidth;
    banner.classList.add("show");
  }

  /* ---------- fx helpers ---------- */
  function centerOf(el){
    var s=stage.getBoundingClientRect(), r=el.getBoundingClientRect();
    return {x:r.left-s.left+r.width/2, y:r.top-s.top+r.height/2};
  }
  function enemyCenter(){
    var c=centerOf($("enemyActor"));
    c.y-=stage.clientHeight*0.06;
    return c;
  }
  function actorCenter(who){
    var c=centerOf($(who+"Actor"));
    c.y-=stage.clientHeight*0.08;
    return c;
  }
  function flyBolt(from,to,cls,curve,dur){
    return new Promise(function(resolve){
      var el=document.createElement("div");
      el.className="bolt "+cls;
      el.style.left=from.x+"px"; el.style.top=from.y+"px";
      fx.appendChild(el);
      var dx=to.x-from.x, dy=to.y-from.y;
      var len=Math.sqrt(dx*dx+dy*dy)||1;
      var px=-dy/len, py=dx/len, c=curve||0;
      var frames=[];
      for(var i=0;i<=4;i++){
        var t=i/4, off=Math.sin(t*Math.PI)*c;
        frames.push({
          transform:"translate("+(dx*t+px*off)+"px,"+(dy*t+py*off)+"px) scale("+(0.7+Math.sin(t*Math.PI)*0.7)+")",
          opacity:t===0?0.4:1, offset:t
        });
      }
      var anim=el.animate(frames,{duration:(dur||560)*speed,easing:"cubic-bezier(.3,.6,.4,1)",fill:"forwards"});
      /* sparkle trail */
      var trail=setInterval(function(){
        var r=el.getBoundingClientRect(), s=stage.getBoundingClientRect();
        spawnSpark(r.left-s.left+r.width/2, r.top-s.top+r.height/2, cls);
      },55*speed+20);
      anim.onfinish=function(){ clearInterval(trail); el.remove(); resolve(); };
      setTimeout(function(){ clearInterval(trail); if(el.parentNode)el.remove(); resolve(); },(dur||560)*speed+400);
    });
  }
  function spawnSpark(x,y,cls){
    var el=document.createElement("div");
    el.className="spark";
    el.style.left=x+"px"; el.style.top=y+"px";
    el.style.background=cls==="gold"||cls==="heal"?"#f3cd7e":cls==="frost"?"#a8d4f5":cls==="wispfire"?"#8fe3c8":cls==="stone"?"#cdbb92":cls==="water"?"#8fd0e8":cls==="shadow"?"#8a78b8":"#c9aee8";
    el.style.boxShadow="0 0 8px 2px "+el.style.background;
    fx.appendChild(el);
    var dx=rand(-26,26), dy=rand(-6,34);
    var anim=el.animate([
      {transform:"translate(0,0) scale(1)",opacity:.95},
      {transform:"translate("+dx+"px,"+dy+"px) scale(.2)",opacity:0}
    ],{duration:520*speed,easing:"ease-out",fill:"forwards"});
    anim.onfinish=function(){ el.remove(); };
  }
  function burst(at,cls,n){
    for(var i=0;i<(n||14);i++) spawnSpark(at.x+rand(-16,16),at.y+rand(-16,16),cls);
  }
  function dmgNum(at,text,cls){
    var el=document.createElement("div");
    el.className="dmg "+(cls||"");
    el.textContent=text;
    el.style.left=at.x+"px"; el.style.top=at.y+"px";
    dmgLayer.appendChild(el);
    setTimeout(function(){ el.remove(); },1250*speed+200);
  }
  function shake(el){
    el.classList.remove("hurt","flash");
    void el.offsetWidth;
    el.classList.add("hurt","flash");
    setTimeout(function(){ el.classList.remove("flash"); },260*speed+60);
    setTimeout(function(){ el.classList.remove("hurt"); },520*speed+80);
  }

  /* ---------- flow ---------- */
  function startBattle(idx,keepParty){
    state.battleIdx=idx;
    var b=BATTLES[idx];
    state.round=1; state.phase="intro";
    state.enemyMax=b.enemyMax; state.enemyHp=b.enemyMax;
    state.mendLeft=3; state.lastStandUsed=false;
    state.choices={san:null,joel:null};
    if(!keepParty){
      state.san.hp=state.san.max; state.joel.hp=state.joel.max;
    }
    state.san.guard=state.joel.guard=false;
    state.san.focus=state.joel.focus=false;
    stage.dataset.scene=b.scene;
    stage.classList.remove("campfire");
    var enemy=$("enemyActor");
    enemy.className="actor";
    $("drakeSvg").style.display=b.enemyKind==="drake"?"block":"none";
    $("wispSvg").style.display=b.enemyKind==="wisps"?"block":"none";
    var eimg=$("enemyImg");
    if(b.enemyImg){ eimg.src=b.enemyImg; eimg.alt=b.enemyName; eimg.style.display="block"; } else { eimg.style.display="none"; }
    $("enemyPlate").style.visibility="visible";
    logLines=[];
    log(b.startLog);
    render();
    renderActions();
    showOverlay(
      '<div class="kicker">'+b.introKicker+'</div>'+
      '<h2>'+b.introTitle+'</h2>'+
      '<p>'+b.intro+'</p>'+
      '<p style="font-size:.9rem">If <strong>both strike</strong> in the same round — <strong>Together!</strong> — purple magic and gold light intertwine.</p>'+
      '<button class="btn-primary" id="beginBtn">'+b.introBtn+'</button>'+
      (b.skip&&!EMBED?'<button class="btn-ghost" id="skipBtn">Skip to the cavern</button>':"")
    );
    $("prompt").textContent=b.prompt;
    $("hint").innerHTML="Choose an action for San, then for Joel. If both strike in the same round, purple and gold intertwine — <span class='together'>Together!</span>";
    $("beginBtn").addEventListener("click",function(){
      hideOverlay(); sfx("gold");
      state.phase="chooseSan"; render(); renderActions();
    });
    var skip=$("skipBtn");
    if(skip)skip.addEventListener("click",function(){ startBattle(1,false); });
  }

  function renderActions(){
    var box=$("actions");
    box.innerHTML="";
    $("backBtn").style.display=state.phase==="chooseJoel"?"inline-block":"none";
    if(state.phase!=="chooseSan"&&state.phase!=="chooseJoel"){
      if(state.phase==="resolving"){
        $("prompt").textContent="Magic in the air…";
      }
      return;
    }
    var who=state.phase==="chooseSan"?"san":"joel";
    var name=who==="san"?"San":"Joel";
    $("prompt").innerHTML="<span class='p-name'>"+name+"</span> — what will you do?";
    if(who==="san"){
      $("hint").innerHTML="Then Joel chooses. If both strike this round — <span class='together'>Together!</span> bonus damage and Bond grows.";
    }else if(state.choices.san==="bolt"){
      $("hint").innerHTML="San is striking. If Joel strikes too — <span class='together'>Together!</span> Purple and gold, intertwined.";
    }else{
      $("hint").textContent="San has chosen. Joel's turn — protect her, mend her, or strike.";
    }
    ACTIONS[who].forEach(function(a){
      var btn=document.createElement("button");
      btn.className="action-btn "+a.cls;
      var desc=a.d, disabled=false;
      if(a.id==="mend"){
        desc+=" · "+state.mendLeft+" left";
        var partner=who==="san"?state.joel:state.san;
        if(state.mendLeft<=0){disabled=true;desc="No mending light left this battle";}
        else if(partner.hp>=partner.max){disabled=true;desc="Your partner is unhurt";}
      }
      if(a.id==="focus"&&state[who].focus){disabled=true;desc="Light already gathered ✦";}
      if(a.id==="bolt"&&state[who].focus)desc+=" · +10 gathered light";
      btn.disabled=disabled;
      btn.innerHTML='<span class="ic"><i></i></span><span><span class="t">'+a.t+'</span><div class="d">'+desc+"</div></span>";
      btn.addEventListener("click",function(){ choose(who,a.id); });
      box.appendChild(btn);
    });
  }

  function choose(who,action){
    sfx(who==="san"?"purple":"gold");
    state.choices[who]=action;
    if(who==="san"){
      state.phase="chooseJoel"; render(); renderActions();
    }else{
      state.phase="resolving"; render(); renderActions();
      resolveRound();
    }
  }
  $("backBtn").addEventListener("click",function(){
    if(state.phase!=="chooseJoel")return;
    state.choices.san=null; state.phase="chooseSan";
    render(); renderActions();
  });

  function boltDamage(who){
    var base=who==="san"?rand(14,20):rand(12,18);
    if(state[who].focus){ base+=10; state[who].focus=false; }
    var crit=Math.random()<0.12;
    if(crit)base=Math.round(base*1.5);
    return {dmg:base,crit:crit};
  }

  async function castBolt(who){
    var actor=$(who+"Actor"), ring=$(who+"Ring");
    actor.classList.add("casting","attacking");
    sfx(who==="san"?"purple":"gold");
    await sleep(340);
    var from=centerOf(ring), to=enemyCenter();
    await flyBolt(from,to,who==="san"?"purple":"gold",who==="san"?-34:34,520);
    actor.classList.remove("casting","attacking");
    var hit=boltDamage(who);
    state.enemyHp-=hit.dmg;
    shake($("enemyActor")); sfx("hit");
    burst(to,who==="san"?"purple":"gold",12);
    dmgNum(to,"−"+hit.dmg+(hit.crit?"!":""),hit.crit?"big":"");
    log("<span class='who-"+who+"'>"+(who==="san"?"San":"Joel")+"</span> "+(who==="san"?"casts purple magic from her hand":"slashes, gold light trailing the blade")+" — <strong>"+hit.dmg+"</strong> damage"+(hit.crit?", a critical spark!":"."));
    render();
    await sleep(620);
  }

  async function togetherCast(){
    var sanA=$("sanActor"), joelA=$("joelActor");
    showBanner("Together!");
    sanA.classList.add("casting","attacking"); joelA.classList.add("casting","attacking");
    sfx("together");
    await sleep(420);
    var to=enemyCenter();
    var p1=flyBolt(centerOf($("sanRing")),to,"purple",-64,680);
    var p2=flyBolt(centerOf($("joelRing")),to,"gold",64,680);
    await Promise.all([p1,p2]);
    sanA.classList.remove("casting","attacking"); joelA.classList.remove("casting","attacking");
    var a=boltDamage("san"), b=boltDamage("joel");
    var bonus=rand(10,16)+(state.bond>=4?6:0);
    var total=a.dmg+b.dmg+bonus;
    state.enemyHp-=total;
    state.bond=clamp(state.bond+1,0,5);
    shake($("enemyActor")); sfx("hit");
    burst(to,"purple",16); burst(to,"gold",16);
    dmgNum(to,"−"+total,"big");
    log("<span class='who-san'>San</span> and <span class='who-joel'>Joel</span> cast <strong>together</strong> — purple and gold intertwine for <strong>"+total+"</strong> damage!");
    render();
    await sleep(820);
  }

  async function doGuard(who){
    state[who].guard=true;
    var healed=clamp(state[who].hp+6,0,state[who].max)-state[who].hp;
    state[who].hp+=healed;
    sfx("guard");
    if(healed>0)dmgNum(actorCenter(who),"+"+healed,"heal");
    log("<span class='who-"+who+"'>"+(who==="san"?"San":"Joel")+"</span> holds on and braces"+(healed>0?", recovering "+healed+" HP.":"."));
    render();
    await sleep(560);
  }

  async function doMend(who){
    var partner=who==="san"?"joel":"san";
    state.mendLeft--;
    var actor=$(who+"Actor");
    actor.classList.add("casting"); sfx("heal");
    await sleep(320);
    await flyBolt(centerOf($(who+"Ring")),actorCenter(partner),"heal",-26,520);
    actor.classList.remove("casting");
    var healed=clamp(state[partner].hp+20,0,state[partner].max)-state[partner].hp;
    state[partner].hp+=healed;
    burst(actorCenter(partner),"heal",12);
    dmgNum(actorCenter(partner),"+"+healed,"heal");
    log("<span class='who-"+who+"'>"+(who==="san"?"San":"Joel")+"</span> mends "+(partner==="san"?"San":"Joel")+" for <strong>"+healed+"</strong> HP.");
    render();
    await sleep(620);
  }

  async function doFocus(who){
    state[who].focus=true;
    var actor=$(who+"Actor");
    actor.classList.add("casting"); sfx(who==="san"?"purple":"gold");
    burst(centerOf($(who+"Ring")),who==="san"?"purple":"gold",10);
    await sleep(520);
    actor.classList.remove("casting");
    log("<span class='who-"+who+"'>"+(who==="san"?"San":"Joel")+"</span> gathers light — the next strike hits harder.");
    render();
    await sleep(380);
  }

  async function doAction(who,action){
    if(action==="bolt")await castBolt(who);
    else if(action==="guard")await doGuard(who);
    else if(action==="mend")await doMend(who);
    else if(action==="focus")await doFocus(who);
  }

  function hurtParty(who,raw,label){
    var p=state[who];
    var dmg=raw;
    if(p.guard)dmg=Math.max(1,Math.ceil(raw/2));
    p.hp-=dmg;
    shake($(who+"Actor")); sfx("hurt");
    dmgNum(actorCenter(who),"−"+dmg,"hurt");
    var note=p.guard?" (braced — halved)":"";
    log(label+" hits <span class='who-"+who+"'>"+(who==="san"?"San":"Joel")+"</span> for <strong>"+dmg+"</strong>"+note+".");
    render();
    return dmg;
  }

  async function enemyTurn(){
    var b=BATTLES[state.battleIdx];
    var enemy=$("enemyActor");
    await sleep(420);
    var roll=Math.random();
    if(b.ai){
      var A=b.ai, f0=enemyCenter();
      if(A.special&&roll<A.special.chance){
        log(A.special.log);
        enemy.style.transform="translateX(14px)";
        await sleep(380);
        var a1=actorCenter("san"), a2=actorCenter("joel"), fr0=enemyCenter();
        fr0.x-=stage.clientWidth*0.12;
        await Promise.all([flyBolt(fr0,a1,A.special.bolt,-40,560),flyBolt(fr0,a2,A.special.bolt,30,620)]);
        enemy.style.transform="";
        hurtParty("san",rand(A.special.dmg[0],A.special.dmg[1]),A.special.name);
        await sleep(360);
        hurtParty("joel",rand(A.special.dmg[0],A.special.dmg[1]),A.special.name);
      }else{
        var tg=Math.random()<0.5?"san":"joel", heavy=A.heavy&&Math.random()<A.heavy.chance, m=heavy?A.heavy:A.basic;
        log(m.log);
        enemy.style.transform="translateX(-34px) rotate(-2deg)";
        await sleep(400);
        hurtParty(tg,rand(m.dmg[0],m.dmg[1]),m.name);
        enemy.style.transform="";
      }
    }else if(b.enemyKind==="drake"){
      if(roll<0.3){
        log("The drake rears back — <strong>frost breath</strong> rolls over the pass!");
        enemy.style.transform="translateX(14px)";
        await sleep(380);
        var to1=actorCenter("san"), to2=actorCenter("joel"), from=enemyCenter();
        from.x-=stage.clientWidth*0.16;
        await Promise.all([flyBolt(from,to1,"frost",-40,560),flyBolt(from,to2,"frost",30,620)]);
        enemy.style.transform="";
        hurtParty("san",rand(5,9),"Frost breath");
        await sleep(360);
        hurtParty("joel",rand(5,9),"Frost breath");
      }else{
        var target=Math.random()<0.5?"san":"joel";
        var tail=roll>0.78;
        log(tail?"The drake's tail sweeps through the snow!":"The drake lunges, claws raking!");
        enemy.style.transform="translateX(-34px) rotate(-2deg)";
        await sleep(400);
        hurtParty(target,tail?rand(11,16):rand(9,14),tail?"Tail sweep":"Drake claws");
        enemy.style.transform="";
      }
    }else{
      if(roll<0.32){
        log("The wisps swirl together — <strong>chill flame</strong> washes over them both!");
        var f1=actorCenter("san"), f2=actorCenter("joel"), fr=enemyCenter();
        await Promise.all([flyBolt(fr,f1,"wispfire",-44,560),flyBolt(fr,f2,"wispfire",36,620)]);
        hurtParty("san",rand(4,8),"Chill flame");
        await sleep(360);
        hurtParty("joel",rand(4,8),"Chill flame");
      }else{
        var t2=Math.random()<0.5?"san":"joel";
        log("A wisp darts in, flame trailing!");
        enemy.style.transform="translateX(-30px)";
        await sleep(360);
        var from2=enemyCenter();
        await flyBolt(from2,actorCenter(t2),"wispfire",-30,460);
        enemy.style.transform="";
        hurtParty(t2,rand(8,13),"Wisp flame");
      }
    }
    await sleep(700);
  }

  async function checkLastStand(){
    var down=["san","joel"].filter(function(w){return state[w].hp<=0;});
    if(!down.length)return true;
    if(!state.lastStandUsed){
      state.lastStandUsed=true;
      showBanner("Hold on!");
      sfx("together");
      down.forEach(function(w){
        state[w].hp=12;
        burst(actorCenter(w),w==="san"?"purple":"gold",14);
        dmgNum(actorCenter(w),"+12","heal");
      });
      log("<strong>“I've got you!”</strong> — they pull each other back from the edge. Still standing, barely.");
      render();
      await sleep(1150);
      return true;
    }
    return false;
  }

  async function resolveRound(){
    var sanChoice=state.choices.san, joelChoice=state.choices.joel;
    await sleep(300);
    if(sanChoice==="bolt"&&joelChoice==="bolt"){
      await togetherCast();
    }else{
      await doAction("san",sanChoice);
      if(state.enemyHp>0)await doAction("joel",joelChoice);
    }
    state.choices={san:null,joel:null};
    render();

    if(state.enemyHp<=0){ await victory(); return; }

    await enemyTurn();
    state.san.guard=false; state.joel.guard=false;
    render();

    var alive=await checkLastStand();
    if(!alive){ defeat(); return; }

    state.round++;
    state.phase="chooseSan";
    render(); renderActions();
  }

  function finishEmbedded(b){
    try{ window.parent.postMessage({source:"aurelune-battle",id:b.id,chapter:b.chapter||null,result:"win"},"*"); }catch(err){}
  }
  async function victory(){
    state.phase="over"; render(); renderActions();
    var b=BATTLES[state.battleIdx], w=b.win;
    var enemy=$("enemyActor");
    log(w.log);
    if(w.banner) showBanner(w.banner);
    if(w.burst){ burst(enemyCenter(),"wispfire",22); burst(enemyCenter(),"purple",14); }
    enemy.classList.add(w.fx);
    sfx("win");
    await sleep(w.wait);
    state.cleared[state.battleIdx]=true;
    state.xp+=b.xp; state.gold+=b.gold;
    var leveled=false;
    if(state.xp>=100&&state.level===5){ state.level=6; leveled=true; }
    $("enemyPlate").style.visibility="hidden";
    render();

    var rewards=EMBED?"":'<div class="rewards">'+
      '<span class="reward"><small>Experience</small>+'+b.xp+' XP</span>'+
      '<span class="reward"><small>Gold</small>+'+b.gold+'</span>'+
      (b.extra?'<span class="reward"><small>Found</small>'+b.extra+'</span>':"")+
      (leveled?'<span class="reward"><small>Level up!</small>San &amp; Joel · Lv 6</span>':"")+
      "</div>";

    if(w.campfire){
      stage.classList.add("campfire");
      $("prompt").textContent=w.campPrompt;
      $("hint").textContent=w.campHint;
      log(w.campLog);
      await sleep(1600);
    }
    var buttons;
    if(EMBED) buttons='<button class="btn-primary" id="contBtn">Continue</button>';
    else if(w.next) buttons='<button class="btn-primary" id="nextBtn">'+w.nextBtn+'</button>';
    else buttons='<button class="btn-primary" id="homeBtn">Back to Aurelune Journey</button><button class="btn-ghost" id="againBtn">Play again</button><button class="btn-ghost" id="replayCaveBtn">Replay cavern</button>';
    showOverlay(
      '<div class="kicker">'+w.kicker+'</div>'+
      '<h2>'+w.title+'</h2>'+
      '<p class="quote">'+w.quote+'</p>'+
      "<p>"+w.text+"</p>"+
      rewards+buttons
    );
    if(EMBED){ $("contBtn").addEventListener("click",function(){ finishEmbedded(b); }); return; }
    if(w.next){
      $("nextBtn").addEventListener("click",function(){
        if(w.breather){   /* a breather before the next fight */
          state.san.hp=Math.max(state.san.hp,Math.round(state.san.max*w.breather));
          state.joel.hp=Math.max(state.joel.hp,Math.round(state.joel.max*w.breather));
        }
        startBattle(battleIndex(w.next),true);
      });
    }else{
      $("homeBtn").addEventListener("click",function(){ location.href="../"; });
      $("againBtn").addEventListener("click",function(){ resetAll(0); });
      $("replayCaveBtn").addEventListener("click",function(){
        state.san.hp=state.san.max; state.joel.hp=state.joel.max;
        startBattle(state.battleIdx,true);
      });
    }
  }

  function defeat(){
    state.phase="over"; render(); renderActions();
    showOverlay(
      '<div class="kicker">The snow settles…</div>'+
      '<h2>“Don\'t let go!”</h2>'+
      "<p>That was too close. But this is their story, and they get to try the moment again — side by side. Tip: strike with <strong>both of them</strong> for Together!, and Hold On before the big hits.</p>"+
      '<button class="btn-primary" id="retryBtn">Try this battle again</button>'
    );
    $("retryBtn").addEventListener("click",function(){
      startBattle(state.battleIdx,false);
    });
  }

  function resetAll(idx){
    var keepXp=0;
    state=freshState();
    startBattle(idx||0,false);
  }
  $("restartBtn").addEventListener("click",function(){ resetAll(0); });

  function battleIndex(id){ for(var n=0;n<BATTLES.length;n++) if(BATTLES[n].id===id) return n; return 0; }
  state=freshState();
  if(EMBED){ document.documentElement.classList.add("embed"); startBattle(battleIndex(Q.get("battle")),false); }
  else startBattle(0,false);
})();
