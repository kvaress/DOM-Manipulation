const input = document.querySelector("#entrada");
const btn = document.querySelector("#botaoAdd");
const btn1 = document.querySelector("#botaoRemove");
const lista= document.querySelector("#ListaTarefas");

btn.addEventListener('click', () => {
    const Texto=input.value;
    if(Texto===""){
        alert("Digite algo! O espaço está em branco!");
        return;
    }
    const Nova=document.createElement('li');
    Nova.textContent=Texto;
    lista.appendChild(Nova);
    input.value="";
    input.focus();
});

btn1.addEventListener('click', ()=>{
    lista.innerHTML="";
});
