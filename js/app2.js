function comprar(){
let tipodeingresso = document.getElementById("tipo-ingresso").value
let quantidade = Number(document.getElementById("qtd").value)

if(quantidade <= 0){
    alert("Digite certo, sem veroing")
}

let elemento = document.getElementById(`qtd-${tipodeingresso}`)
let quantidadeatual = Number(elemento.innerText)

let calculo;
calculo = quantidadeatual - quantidade;

if(calculo <= 0){
    alert("SEM INGRESSOS DISPONIVEIS PARA ESSA QUANTIDADE")
    return
}

elemento.innerText = calculo;
}