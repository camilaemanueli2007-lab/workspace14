let totalGasto // saida - output
let quantidadeLitros // entrada - input
let preçoLitro // entrada - input 
 
quantidadeLitros = prompt ("INFORME A QUANTIDADE LITROS")
preçoLitro = prompt ("INFORME O PREÇO DO LITRO")

quantidadeLitros = parseFloat(quantidadeLitros)
preçoLitro = parseFloat(preçoLitro)
 
totalGasto=(quantidadeLitros+preçoLitro)
alert("o total gasto foi de:" + totalGasto)
