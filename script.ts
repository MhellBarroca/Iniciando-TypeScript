// const input = document.getElementById("inputTarefa")
// const button = document.getElementById("btnAdicionar")
// const lista = document.getElementById("listaTarefas")
// const inputError = document.getElementById("erroInput")

// const itemLista = document.createElement("li")

// button.addEventListener('click', () => {
//     const tarefa = input.value.trim();

//     if (tarefa.length === 0) {
//         inputError.textContent = 'Campo obrigatório.'
//         return;
//     }

//     if (tarefa.length < 3) {
//         inputError.textContent = 'Mínimo de 3 caracteres.'
//         return;
//     }


//     const item = document.createElement('li')
//     item.textContent = tarefa
//     lista.appendChild(item)

//     input.value = ""
// })
// 1

// Tipos primitivos
let nome: string = "Mhell"
let idade: number = 22
let matriculaAtiva: boolean = true

//Inferências Tipos
let segundoNome = "Barroca Novaes"

//Arrays
let notas: number[] = [8.5,9,10]
let alunos: string[] = ["Mhell","João","Maria"]

//Funções
function ValidarSeEhPar(n1: number, n2: number): boolean {
    return n1 + n2
}