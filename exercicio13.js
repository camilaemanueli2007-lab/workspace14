let perimetro // saida - output
let largura // entrada - input
let comprimento // entrada - input 
 
largura = prompt("INFORME A LARGURA")
comprimento = prompt("INFORME O COMPRIMENTO")

largura = parseFloat(largura)
comprimento = parseFloat(comprimento)

perimetro= 2* (largura + comprimento)
alert("o perimetro e:" + perimetro)