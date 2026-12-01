(() => {
  'use strict';
  const form=document.getElementById('terminal-form');
  const input=document.getElementById('terminal-input');
  const output=document.getElementById('terminal-output');
  if(!form||!input||!output)return;
  const commands={
    help:()=>['AVAILABLE COMMANDS','about   - open the profile','projects - open selected work','skills   - open skills matrix','education - open education record','games / music / anime / movies / books','map - open Galaxy Map','contact - open public email link','clear - clear this terminal'],
    about:()=>{location.href='index.html#about';return ['Opening profile…'];},
    projects:()=>{location.href='hotel-booking.html';return ['Opening project case study…'];},
    skills:()=>{location.href='skills.html';return ['Opening skills matrix…'];},
    education:()=>{location.href='education.html';return ['Opening education record…'];},
    games:()=>{location.href='games.html';return ['Opening Games…'];},
    music:()=>{location.href='music.html';return ['Opening Music…'];},
    anime:()=>{location.href='anime.html';return ['Opening Anime…'];},
    movies:()=>{location.href='movies.html';return ['Opening Movies & TV…'];},
    books:()=>{location.href='books.html';return ['Opening Books…'];},
    map:()=>{location.href='galaxy-map.html';return ['Opening Galaxy Map…'];},
    contact:()=>{location.href='mailto:aabil200601@gmail.com';return ['Opening email application…'];},
    clear:()=>{output.replaceChildren();return [];}
  };
  function printLine(text){const p=document.createElement('p');p.textContent=text;output.appendChild(p);output.scrollTop=output.scrollHeight;}
  form.addEventListener('submit',event=>{event.preventDefault();const command=input.value.trim().toLowerCase();if(!command)return;printLine('> '+command);input.value='';if(!Object.prototype.hasOwnProperty.call(commands,command)){printLine('Unknown command. Type help for the safe command list.');return;}const result=commands[command]();if(Array.isArray(result))result.forEach(printLine);});
})();
