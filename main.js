const $=s=>document.querySelector(s)
const games=[
{key:"bullet",name:"One Last Bullet",genre:"Ricochet puzzle",url:"https://mgs0047.itch.io/one-last-bullet",
pitch:"Clear a room with one shot. A marker shows the angle of your last attempt, leaving the next bounce up to you.",
heading:"How much aim assistance is enough?",
notes:["A full trajectory preview would solve the most interesting part of a ricochet puzzle. I wanted players to imagine the bounce, then learn something from a miss.",
"I used floor seams and rail notches to give the room a visible scale. A gold diamond marks the previous angle, and the keyboard lets you adjust it by a quarter of a degree. A near miss gives you a starting point for the next shot.",
"Across 30 rooms in five chapters, moving patrols add timing to the same aiming problem. Try firing twice from the same angle, a moment apart."],
credit:"I designed the levels and mechanics, with AI assistance on programming and art."},
{key:"loot",name:"Loot Loop",genre:"Co-op stealth",url:"https://mgs0047.itch.io/loot-loop",youtube:"https://youtu.be/PN1BWbjz4aQ",
pitch:"Two thieves, one rope and a museum full of sloth guards. Getting caught gives your partner a rescue mission.",
heading:"Making a capture playable",
notes:["In Loot Loop: Midnight Museum, one player can see a safe route and still be unable to take it. The rope limits how far the thieves can separate. Every detour for a gem changes the route available to the other player.",
"Capture changes the team’s objective. The free thief has to find a way back to their partner while the guards are still moving. That gives the pair a reason to keep talking after a mistake.",
"The prototype spans 18 heists in six museums. Try it on one keyboard with WASD and the arrow keys."]},
{key:"rush",name:"Pocket Rush",genre:"Arcade racing",url:"https://mgs0047.itch.io/pocket-rush",youtube:"https://youtu.be/4OUtE2FKJS4",
pitch:"Race across toy tracks where a longer line over a stunt ramp can pay off on the next straight.",
heading:"Putting a price on the racing line",
notes:["A ramp costs time if it pulls you away from the inside of a corner. I wanted that choice to depend on what comes after the corner.",
"A barrel roll earns up to 35 nitro. Take the jump before a long straight and you have somewhere to spend the boost. Before a tight turn, the short route may be worth more.",
"The career has 72 objectives across 24 races on 16 tracks. Steer with WASD, drift with Space and use Shift for nitro."]},
{key:"pixel",name:"Pixel Racer 3D",genre:"Arcade driving",url:"https://mgs0047.itch.io/pixelracer3d",youtube:"https://youtu.be/cJjOtFZ2bTM",
pitch:"Dodge traffic across five districts and 24 missions. Each mode changes the cost of a collision.",
heading:"One collision, three consequences",
notes:["In Sprint, hitting traffic costs speed. In Precision it restarts the run. In Escape it damages your car. I kept the driving controls familiar so players could focus on deciding when to take a gap.",
"Compare a narrow pass in Sprint with the same move in Precision. The reward is still a faster line, but suddenly every clean intersection behind you is at stake.",
"Drive with WASD or the arrow keys. Space applies the handbrake and Shift boosts."],
credit:"My role was design direction and playtesting. Claude generated the code, sound and art."},
{name:"TurnTable",genre:"Physics puzzle",url:"https://gnaneshwar2366.github.io/TurnTable/",
pitch:"Rotate the board to guide balls into their holes across 120 levels and 10 worlds.",
heading:"A hint that leaves room to play",
notes:["I used a breadth-first search to find the shortest sequence of rotations that solves each board. That sequence gives a level its par and supplies the next step when a player asks for help.",
"Undo makes it easy to test an idea. Shape markers give players a second way to match pieces with goals. A shared daily puzzle gives everyone the same board to compare."]},
{name:"HueDrop",genre:"Block puzzle",url:"https://gnaneshwar2366.github.io/HueDrop/",
pitch:"Fit blocks on an 8 × 8 board. Clear a line now or hold out for a single-colour bonus.",
heading:"Testing the hands players get",
notes:["A double score for a single-colour clear gives players a reason to leave gaps. The risk is that a hand of awkward shapes can close off the whole board.",
"I added a fit check to the hand generator and ran thousands of simulated games across 37 shapes. Random, error-prone and greedy bots helped me compare how the scoring rules reward different choices."]},
{name:"Hollowlight",genre:"3D logic puzzle",url:"https://mgs0047.itch.io/hollowlight",youtube:"https://youtu.be/5ZBopd-YQag",
pitch:"Turn glowing bridges in linked groups to connect islands and wake the crystals.",
heading:"Working backwards from a path",
notes:["Bridges with the same glow rotate together. Opening a route ahead can take away the path behind you. Seven story levels introduce that relationship before the endless puzzles begin.",
"For endless play, I start with a connected path and scramble the bridges. A solver checks the shortest solution and filters out boards that fall outside the intended difficulty range."]}]
const hero=games.slice(0,4), film=$('#film'), viewer=$('#viewer'), content=$('#content')
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
function play(g){
 const label=g.url.startsWith('https://mgs0047.itch.io/')?'Play on itch.io':'Play game'
 return '<a class="outline" href="'+g.url+'" target="_blank" rel="noopener" aria-label="'+label+' — '+g.name+'">'+icon('pad')+label+'</a>'
}
function trailerButton(g,i){
 if(!g.youtube && !g.key)return ''
 return '<button data-trailer="'+i+'" aria-label="Watch '+g.name+' trailer">Watch trailer</button>'
}
const links=(g,i)=>'<div class="links">'+play(g)+trailerButton(g,i)+'<button data-notes="'+i+'">Design notes</button></div>'
$('#thumbs').innerHTML=hero.map((g,i)=>'<button data-select="'+i+'" aria-label="Show '+g.name+' cinematic" title="'+g.name+'"><img alt="" src="media/'+g.key+'.jpg"></button>').join('')
$('#grid').innerHTML=hero.map((g,i)=>'<article><button class="art" aria-label="Watch '+g.name+' trailer" data-trailer="'+i+'"><img alt="" loading="lazy" src="media/'+g.key+'.jpg"><div class="round">'+icon('play')+'</div></button><div class="label"><h3><button class="titleBtn" data-notes="'+i+'">'+g.name+'</button></h3><div class="genre">'+g.genre+'</div></div><p>'+g.pitch+'</p>'+links(g,i)+'</article>').join('')
$('#list').innerHTML=games.slice(4).map((g,i)=>'<article class="row"><h3>'+g.name+'</h3><p>'+g.pitch+'</p>'+links(g,i+4)+'</article>').join('')
let active=0, paused=matchMedia('(prefers-reduced-motion: reduce)').matches
function playback(){
 const run=!paused&&!viewer.open&&!document.hidden&&scrollY<$('#home').offsetHeight
 if(!run)film.pause()
 else if(film.paused)film.play().catch(e=>{if(e.name==='NotAllowedError'){paused=true;playback()}})
 $('#toggle').setAttribute('aria-label',paused?'Play cinematic':'Pause cinematic')
 $('#toggle use').setAttribute('href',paused?'#play':'#pause')
}
function select(i){
 active=i
 const g=hero[i]
 document.querySelectorAll('[data-select]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('#current strong').textContent=g.name
 $('#current').setAttribute('aria-label','Watch '+g.name+' trailer')
 film.poster='media/'+g.key+'.jpg'
 film.src='media/'+g.key+'.webm'
 film.playbackRate=i===0?.68:.83
 film.muted=true
 playback()
}
select(0)
$('#thumbs').onkeydown=e=>{
 if(!['ArrowRight','ArrowLeft'].includes(e.key))return
 e.preventDefault()
 select((active+(e.key==='ArrowRight'?1:3))%4)
 $('[data-select="'+active+'"]').focus()
}
$('#toggle').onclick=()=>{paused=!paused;playback()}
document.addEventListener('visibilitychange',playback)
function openView(title,body,reading=false){
 $('#title').textContent=title
 viewer.classList.toggle('reading',reading)
 content.innerHTML=body
 if(!viewer.open)viewer.showModal()
 viewer.scrollTop=0
 playback()
}
function trailer(i){
 const g=games[i], reel=!g
 if(g?.youtube){
  const videoID=g.youtube.split('/').pop()
  const direct='<a href="'+g.youtube+'" target="_blank" rel="noopener">Watch on YouTube</a>'
  if(location.protocol==='file:'){
   const tab=window.open('about:blank','_blank')
   if(tab){tab.opener=null;tab.location.replace(g.youtube);return}
   openView(g.name+' — Trailer','<div class="youtube-actions">'+direct+'</div>')
   return
  }
  const frame=document.createElement('iframe')
  frame.title=g.name+' — Trailer'
  frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
  frame.allowFullscreen=true
  frame.referrerPolicy='strict-origin-when-cross-origin'
  frame.src='https://www.youtube-nocookie.com/embed/'+videoID+'?autoplay=1&playsinline=1&rel=0'
  openView(g.name+' — Trailer','<div class="youtube-actions">'+direct+play(g)+'</div>')
  content.prepend(frame)
  return
 }
 openView(reel?'Game design showreel':g.name+' — Trailer','<video controls autoplay playsinline preload="auto" poster="media/'+(g?.key||'bullet')+'.jpg" src="media/'+(g?.key||'reel')+'.mp4"></video><div class="fallback" hidden></div>')
 const v=$('#content video')
 if(reel)v.ontimeupdate=()=>{
  const t=v.currentTime
  const title='Showreel / '+hero[t<9?0:t<16?1:t<23?3:2].name
  if($('#title').textContent!==title)$('#title').textContent=title
 }
 v.onerror=()=>{const box=$('.fallback');box.hidden=false;box.innerHTML='<p>Your browser could not play this video. <a download href="'+v.src+'">Download the MP4</a></p>';v.remove()}
}
function notes(i){
 const g=games[i]
 openView(g.name+' / '+g.genre,'<div class="notes"><h3>'+g.heading+'</h3>'+g.notes.map(p=>'<p>'+p+'</p>').join('')+(g.credit?'<p class="credit">'+g.credit+'</p>':'')+'<div class="links">'+play(g)+trailerButton(g,i)+'</div></div>',true)
}
$('#current').onclick=()=>trailer(active)
$('#show').onclick=()=>trailer(-1)
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.hasAttribute('data-select'))select(+b.dataset.select)
 if(b.hasAttribute('data-trailer'))trailer(+b.dataset.trailer)
 if(b.hasAttribute('data-notes'))notes(+b.dataset.notes)
})
$('.bar button').onclick=()=>viewer.close()
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
viewer.onclose=()=>{content.querySelector('video')?.pause();content.replaceChildren();playback()}
$('#copyemail').onclick=async()=>{
 const out=$('output'), email=$('.address a')
 try{await navigator.clipboard.writeText(email.textContent);out.textContent='Email copied'}
 catch{getSelection().selectAllChildren(email);out.textContent='Press Ctrl+C to copy'}
 setTimeout(()=>out.textContent='',3200)
}
const sections=[...document.querySelectorAll('main>section,footer')]
let last='',onscreen=true
function position(){
 const inView=scrollY<$('#home').offsetHeight
 if(onscreen!==inView){onscreen=inView;playback()}
 $('header').classList.toggle('solid',scrollY>45)
 const atEnd=innerHeight+scrollY>=document.documentElement.scrollHeight-3
 const key=atEnd?'contact':sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.33).pop()?.id||'home'
 if(key===last)return
 last=key
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
}
addEventListener('scroll',position,{passive:true});addEventListener('resize',position);position()
