let valorTotal // saida - output
let produtoAdquirido // entrada - input
let preçodeUnidade // entrada - input

produtoAdquirido = prompt("INFORME A QUANTIDADE DE PRODUTO ADQUIRIDO")

preçodeUnidade = prompt("INFORME O PREÇO DE CADA UNIDADE")

produtoAdquirido = parseFloat(produtoAdquirido)
preçodeUnidade = parseFloat(preçodeUnidade)

valorTotal = produtoAdquirido / preçodeUnidade

alert("o valor total e:" + valorTotal)
