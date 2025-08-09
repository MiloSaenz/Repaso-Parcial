function evaluarCiudadanos(){
  let contadores = {HUEHUETENANGO:0, QUETZALTENANGO:0, GUATEMALA:0};
  let mayores = {HUEHUETENANGO:0, QUETZALTENANGO:0, GUATEMALA:0};
  let menores = {HUEHUETENANGO:0, QUETZALTENANGO:0, GUATEMALA:0};
  let edades = {HUEHUETENANGO:[], QUETZALTENANGO:[], GUATEMALA:[]};
  while(true){
    let depto = prompt('Ingrese departamento (HUEHUETENANGO, QUETZALTENANGO, GUATEMALA o SALIR):').toUpperCase();
    if(depto === 'SALIR') break;
    if(!contadores.hasOwnProperty(depto)){ alert('Departamento inválido'); continue; }
    let edad = parseInt(prompt('Ingrese la edad:'));
    contadores[depto]++;
    edades[depto].push(edad);
    if(edad >= 18) mayores[depto]++; else menores[depto]++;
  }
  let res = '';
  for(let d in contadores){
    let prom = edades[d].length ? (edades[d].reduce((a,b)=>a+b,0)/edades[d].length).toFixed(2) : 0;
    res += `${d}: ${contadores[d]} ciudadanos, ${mayores[d]} mayores, ${menores[d]} menores, promedio edad ${prom}\n`;
  }
  document.getElementById('resultado').innerText = res;
}