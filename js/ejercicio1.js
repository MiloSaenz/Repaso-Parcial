function calcularGasolina(){
  let litros = parseFloat(prompt('Ingrese la cantidad de litros:'));
  let clave = prompt('Ingrese la clave de gasolina (A, B o C):').toUpperCase();
  let precio = 0;
  if(clave === 'A') precio = 5;
  else if(clave === 'B') precio = 6;
  else if(clave === 'C') precio = 7;
  else { alert('Clave inválida'); return; }
  let total = litros * precio;
  document.getElementById('resultado').innerText = `Total a pagar: Q${total.toFixed(2)}`;
}