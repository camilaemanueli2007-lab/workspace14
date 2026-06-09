let distanciaPercorrida // entrada - input
let combustivelEmLitros // entrada - input
let consumoMedio // saída - output

distanciaPercorrida = prompt(" INFORME A DISTÂNCIA A SER PERCORRIDA EM KM")

alert(distanciaPercorrida)

combustivelEmLitros = prompt("INFORME A QUANTIDADE GASTA DE COMBUSTIVEL EM LITROS")

distanciaPercorrida = parseFloat(distanciaPercorrida)
combustivelEmLitros = parseFloat(combustivelEmLitros)

consumoMedio= distanciaPercorrida / combustivelEmLitros
alert("o consumo medio é:"+ consumoMedio)
