function procesarNotas(){
  let rango1=0, rango2=0, rango3=0, suma1=0, suma2=0, suma3=0;
  for(let i=0; i<15; i++){
    let curso = prompt('Ingrese nombre del curso:');
    let nota = parseFloat(prompt('Ingrese nota (0-100):'));
    if(nota<=40){ rango1++; suma1+=nota; }
    else if(nota<=70){ rango2++; suma2+=nota; }
    else { rango3++; suma3+=nota; }
  }
  let totalNotas = rango1 + rango2 + rango3;
  let sumaTotal = suma1 + suma2 + suma3;
  let promRango3 = rango3 ? (suma3/rango3).toFixed(2) : 0;
  let promTotal = totalNotas ? (sumaTotal/totalNotas).toFixed(2) : 0;
  document.getElementById('resultado').innerText = 
    `0-40: ${rango1} notas, suma=${suma1}\n` +
    `41-70: ${rango2} notas, suma=${suma2}\n` +
    `71-100: ${rango3} notas, suma=${suma3}\n` +
    `Total: ${totalNotas}, Suma total=${sumaTotal}\n` +
    `Promedio 71-100: ${promRango3}\n` +
    `Promedio total: ${promTotal}`;
}