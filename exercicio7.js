let desconto // saida - output 
let preço // entrada - input
let rc // entrada - input 

preço = prompt("INFORME O PREÇO")
rc = prompt("INFORME O RC")
 
preço = parseFloat(preço)
rc = parseFloat(rc)

desconto=(preço+rc) /100
alert("o desconto e de:"+ desconto)