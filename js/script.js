// Captura a UL onde ficara a lista de tarefas
const tarefas = document.getElementById("listaTarefas");

// Faz uma requisição GET da api crudcrud
fetch("https://crudcrud.com/api/9d8cd800f31942dc97c53c06bcb0941d/tarefas")
    // Pega a resposta e transforma em json
    .then(response => response.json())
    // Pega esse json que contera uma lista de objetos e nomeia a lista como LISTA DE TAREFAS
    .then((listaDeTarefas) => {
        // Itera cada objeto da lista atribuindo cada objeto como uma variavel tarefa
        listaDeTarefas.forEach(tarefa => {
            // Cria uma LI para cada tarefa dentro da lista de tarefas
            const item = document.createElement("li");
            // altera o html dessa LI para que contenha a descrição da tarefa + o botao
            item.innerHTML = `${tarefa.descricao} <button class="btn-excluir" type="button" onclick="removerTarefa('${tarefa._id}', event)">×</button>`
            // Indica que essa nova LI chamada de item vai ser inserida dentro do UL como um filho
            tarefas.appendChild(item)
        })
    })


// Adiciona um listener de evento no botao que adiciona uma nova tarefa
document.getElementById("add").addEventListener("click", () => {

    // indica que a descricao da nova tarefa é o valor inserido neste input
    const novaDescricao = document.getElementById("nova-tarefa").value;

    // abre uma nova requisição a API
    fetch("https://crudcrud.com/api/9d8cd800f31942dc97c53c06bcb0941d/tarefas", {
        // Indicamos o Método POST para indicar que vamos adicionar um novo item ao banco
        method: "POST",
        // Passamos para o header da requisição qual o tipo de conteudo que estaremos dando POST
        headers: {
            "Content-Type": "application/json"
        },
        // Aqui no body inserimos o que de fato queremos postar, porem passamos o método JSON.stringify() para transformar o conteudo em strings.
        body: JSON.stringify({descricao: novaDescricao})
    })  
        // Transformamos a respostas que recebemos em json (padrao)
        .then(response => response.json())
        // como passamos uma nova tarefa como POST é isso que receberemos de volta, a tarefa em vez da lista como no primeiro caso.
        .then((tarefa) => {
            const item = document.createElement("li");
            item.innerHTML = `${tarefa.descricao} <button class="btn-excluir" type="button" onclick="removerTarefa('${tarefa._id}', event)">×</button>`;
            tarefas.appendChild(item);
            document.getElementById("nova-tarefa").value = ""
        })

})

// Criamos a função que colocamos dentro do onclick dos botoes nas li, recebendo tanto o id (que sera o tarefa._id) quanto o evento em si, para conseguirmos descobrir qual especifico foi clicado.
function removerTarefa(id, event) {

    // Acionamos uma nova requisição para API, mas dessa vez com o método de DELETE, e como na documentação o método DELETE só exige que passemos o id do item depois da barra é isso que fazemos na URL
    fetch(`https://crudcrud.com/api/9d8cd800f31942dc97c53c06bcb0941d/tarefas/${id}`, {
        method: "DELETE",
    })

    // Pegamos o botao que foi o target do evento
    const botaoClicado = event.target;
    // Atribuimos a li mais proxima do botao
    const tarefaCorrespondente = botaoClicado.closest("li");
    // Excluimos a li correspondente ao botao de x da li
    tarefaCorrespondente.remove()
}
