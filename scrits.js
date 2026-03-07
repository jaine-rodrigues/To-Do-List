

/*
Lista de tarefas
[x] Saber quando o botão foi clicado
[x]Pegar o texto dentro do input
[]colocar esse texto na tela

*/


function adicionartarefa(){
    let ValorDoinput = document.querySelector("input").value

    let li = document.createElement("li")
    li.innerHTML = ValorDoinput + "<span>❌</span>"
    document.querySelector("ul").appendChild("li")
}