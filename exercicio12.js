let velocidadeMedia // saida - input 
let distancia // entrada - input 
let tempoGasto // entrada - input 

distancia = prompt("INFORME A DISTANCIA")
tempoGasto = prompt("INFORME O TEMPO GASTO")

distancia = parseFloat(distancia)
tempoGasto = parseFloat(tempoGasto)

velocidadeMedia=(distancia / tempoGasto)
alert("a velocidade media e:" + velocidadeMedia)