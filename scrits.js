

/*
Lista de tarefas
[x] Saber quando o botão foi clicado
[x]Pegar o texto dentro do input
[]colocar esse texto na tela

*/


function adicionartarefa(){
    let ValorDoinput = document.querySelector("input").value
    let li = document.createElement("li")
    li.innerHTML = ValorDoinput + '<span onclick ="deletartarefa(this)">❌</span>'
    document.querySelector("#list").appendChild(li)
    document.querySelector("input").value = ""
    input.focus();
    
}
document.querySelector("input").addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        adicionartarefa()
    }

})

function deletartarefa(li){
    li.parentElement.remove()

}