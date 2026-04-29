function comprar() {
let tipodeingresso = document.getElementById("tipo-ingresso").value
let pista = Number(document.getElementById("qtd-pista").innerText)
let pistatxt = document.getElementById("qtd-pista")
let superior = Number(document.getElementById("qtd-superior").innerText)
let superiortxt = document.getElementById("qtd-superior")
let inferior = Number(document.getElementById("qtd-inferior").innerText)
let inferiortxt = document.getElementById("qtd-inferior")

let quantidade = Number(document.getElementById("qtd").value)

if(quantidade <= 0){
    alert("Digite certo, sem futuro!!!!")
    return;
}
let calculo;

    if(tipodeingresso == "pista"){
        calculo = pista - quantidade;
        if(calculo < 0){
            alert('INGRESSOS ESGOTADOS')
            return
        }
        pistatxt.innerText = calculo;

    }

      if(tipodeingresso == "superior"){
        calculo = superior - quantidade;
        if(calculo < 0){
            alert('INGRESSOS ESGOTADOS')
            return
        }
        superiortxt.innerHTML = calculo;

    }

     if(tipodeingresso == "inferior"){
        calculo = inferior - quantidade;
        if(calculo < 0){
            alert('INGRESSOS ESGOTADOS')
            return
        }
        inferiortxt.innerHTML = calculo;

    }







}