let dias // entrada - input
let valorCobrado // entrada - input
let valorPago1 // saida - output
 
dias = prompt("INFORME A QUANTIDADE DE DIAS")
valorCobrado = prompt("INFORME O VALOR COBRADO POR DIA")

dias = parseFloat(dias)
valorCobrado = parseFloat(valorCobrado)

valorPago1=(dias+valorCobrado)
alert("o valor a se pago e:"+ valorPago1)