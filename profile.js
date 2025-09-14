
// Perfil - client logic
const state = {
  name: 'Usuário Exemplo',
  level: 3,
  xp: 450,
  xpToNext: 1000,
  progressPercent: 45,
  matches: 12,
  correct: 98,
  wrong: 12,
  badges: ['Primeiro Jogo','Curioso (5 perguntas)','Herói de Saúde'],
  achievements: [
    {id:'a1',title:'Iniciante',img:'assets/ach1.png',desc:'Completou o primeiro tutorial'},
    {id:'a2',title:'Rápido',img:'assets/ach2.png',desc:'Tempo recorde numa rodada'},
    {id:'a3',title:'Grande Médico',img:'assets/ach3.png',desc:'100% num módulo'}
  ]
};

function renderProfile(){
  document.getElementById('profile-name').textContent = state.name;
  document.getElementById('level').textContent = state.level;
  document.getElementById('xp').textContent = state.xp;
  document.getElementById('progress-fill').style.width = state.progressPercent + '%';
  document.getElementById('matches').textContent = state.matches;
  document.getElementById('correct').textContent = state.correct;
  document.getElementById('wrong').textContent = state.wrong;

  const badgesEl = document.getElementById('badges');
  badgesEl.innerHTML = '';
  state.badges.forEach(b=>{
    const d = document.createElement('div'); d.className='badge'; d.textContent = b;
    badgesEl.appendChild(d);
  });

  const ach = document.getElementById('achievements');
  ach.innerHTML = '';
  state.achievements.forEach(a=>{
    const card = document.createElement('div'); card.className='achievement';
    card.innerHTML = `<img src="${a.img}" alt="${a.title}"/><div><strong>${a.title}</strong><div style="font-size:.9rem;color:#4b5563">${a.desc}</div></div>`;
    ach.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded',()=>{
  renderProfile();

  document.getElementById('continue-btn').addEventListener('click',()=>{
    // simulate continue and track
    alert('Continuando o jogo — carregar último checkpoint (implemente integração real).');
    // exemplo de evento analytics (coloque seu endpoint)
    navigator.sendBeacon && navigator.sendBeacon('/api/track', JSON.stringify({event:'continue_game_click',ts:Date.now()}));
  });

  // avatar upload flow
  document.getElementById('edit-avatar').addEventListener('click',()=>document.getElementById('file-input').click());
  document.getElementById('file-input').addEventListener('change', async (e)=>{
    const file = e.target.files[0];
    if(!file) return;
    if(file.size > 2_000_000){ alert('Arquivo muito grande. Máx 2MB.'); return; }
    // preview
    const url = URL.createObjectURL(file);
    document.getElementById('avatar').src = url;
    // send to server
    try{
      const fd = new FormData(); fd.append('avatar', file);
      const res = await fetch('/api/upload-avatar', { method:'POST', body:fd });
      if(!res.ok) throw new Error('Erro ao enviar');
      const json = await res.json();
      // use returned path if provided
      if(json.url) document.getElementById('avatar').src = json.url;
      alert('Avatar enviado com sucesso.');
    }catch(err){
      console.error(err);
      alert('Falha no envio do avatar (veja console).');
    }
  });

  // share (uses Web Share API when disponível)
  document.getElementById('share-btn').addEventListener('click', async ()=>{
    const shareData = { title: 'Meu Perfil no Med Game', text: `Nível ${state.level} — XP ${state.xp}`, url: location.href };
    if(navigator.share){ try{ await navigator.share(shareData); } catch(e){ console.warn(e); } }
    else { navigator.clipboard.writeText(`${shareData.title} - ${shareData.text} - ${shareData.url}`); alert('Link copiado para a área de transferência.'); }
  });
});
