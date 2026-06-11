let ingressos // saida - output
let vendidos // entrada - input 
let unitario // entrada - input 

vendidos = prompt("INFORME A QUANTIDADE DE INGRESSOS VENDIDOS")
unitario = prompt("INFORME O VALOR UNITARIO")

vendidos = parseFloat(vendidos)
unitario = parseFloat(unitario)

ingressos=(vendidos * unitario)
alert("a quantidade de ingressos arrecadado foi:" + ingressos)