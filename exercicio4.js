let media // saida -output
let avali1 // entrada - input
let avali2 // entrada - input
let avali3 // entrada -input 

avali1 = prompt("INFORME A AVALIAÇÃO 1")
avali2 = prompt("INFORME A AVALIAÇÃO 2")
avali3 = prompt("INFORME A AVALIAÇÃO 3")

avali1 = parseFloat(avali1)
avali2 = parseFloat(avali2)
avali3 = parseFloat(avali3)

media=(avali1+avali2+avali3) /3
alert("a media e:" + media)