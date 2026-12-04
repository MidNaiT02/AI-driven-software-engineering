(() => {
  'use strict';
  const form=document.getElementById('terminal-form');
  const input=document.getElementById('terminal-input');
  const output=document.getElementById('terminal-output');
  if(!form||!input||!output)return;
  const T = (key, fallback) => (window.PortfolioI18N ? window.PortfolioI18N.t(key) : fallback);
  const commands={
    help:()=>T('termHelp','AVAILABLE COMMANDS\nabout   - open the profile\nprojects - open selected work\nskills   - open skills matrix\neducation - open education record\ngames / music / anime / movies / books\nmap - open Galaxy Map\ncontact - open public email link\nclear - clear this terminal').split('\n'),
    about:()=>{location.href='index.html#about';return [T('termOpenProfile','Opening profile…')];},
    projects:()=>{location.href='hotel-booking.html';return [T('termOpenProject','Opening project case study…')];},
    skills:()=>{location.href='skills.html';return [T('termOpenSkills','Opening skills matrix…')];},
    education:()=>{location.href='education.html';return [T('termOpenEducation','Opening education record…')];},
    games:()=>{location.href='games.html';return [T('termOpenGames','Opening Games…')];},
    music:()=>{location.href='music.html';return [T('termOpenMusic','Opening Music…')];},
    anime:()=>{location.href='anime.html';return [T('termOpenAnime','Opening Anime…')];},
    movies:()=>{location.href='movies.html';return [T('termOpenMovies','Opening Movies & TV…')];},
    books:()=>{location.href='books.html';return [T('termOpenBooks','Opening Books…')];},
    map:()=>{location.href='galaxy-map.html';return [T('termOpenMap','Opening Galaxy Map…')];},
    contact:()=>{location.href='mailto:aabil200601@gmail.com';return [T('termOpenEmail','Opening email application…')];},
    clear:()=>{output.replaceChildren();return [];}
  };
  function printLine(text){const p=document.createElement('p');p.textContent=text;output.appendChild(p);output.scrollTop=output.scrollHeight;}
  form.addEventListener('submit',event=>{event.preventDefault();const command=input.value.trim().toLowerCase();if(!command)return;printLine('> '+command);input.value='';if(!Object.prototype.hasOwnProperty.call(commands,command)){printLine(T('termUnknown','Unknown command. Type help for the safe command list.'));return;}const result=commands[command]();if(Array.isArray(result))result.forEach(printLine);});
})();
