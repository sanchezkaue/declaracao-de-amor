const botao = document.getElementById('botao-amor');
const areaMensagens = document.getElementById('mensagens');

botao.addEventListener('click', ()=>{
    const novaMensagem =document.createElement('p');
    novaMensagem.textContent ='Te amo 💗';
    novaMensagem.classList.add  ('mensagem-amor');
    areaMensagens.appendChild(novaMensagem);
} );