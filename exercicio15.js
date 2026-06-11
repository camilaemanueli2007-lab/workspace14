let produçãoLote // saida - output
let unidadesProduzidas // entrada - input 
let custoFabricação // entrada - input 

unidadesProduzidas = prompt("INFORME AS UNIDADES PRODUZIDAS")
custoFabricação = prompt("INFORME O CUSTO DE FABRICAÇÃO POR UNIDADE")

unidadesProduzidas = parseFloat(unidadesProduzidas)
custoFabricação = parseFloat(custoFabricação)

produçãoLote=(unidadesProduzidas * custoFabricação)
alert("o custo da produção foi:" + produçãoLote)
