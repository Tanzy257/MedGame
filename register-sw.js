
if('serviceWorker' in navigator){
  window.addEventListener('load', ()=> {
    navigator.serviceWorker.register('/sw.js').then(reg => {
      console.log('ServiceWorker registrado', reg.scope);
    }).catch(err => {
      console.warn('Registro SW falhou', err);
    });
  });
}
