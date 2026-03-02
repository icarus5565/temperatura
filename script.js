var temperatura = prompt ("digite a temperatura atual ")

if (temperatura <= 15) {
    alert("frio")
}
else if (temperatura >= 15 && temperatura <= 25) {
    alert("agradável")}
else if (temperatura >= 26 && temperatura <= 35) {
    alert("quente") } 
else if  (temperatura >= 35) {
    alert("muito quente")
}
else {
    alert("temperatura invalida")}
