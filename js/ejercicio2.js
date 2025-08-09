function mostrarMes(){
  let mes = parseInt(prompt('Ingrese el mes (1-12):'));
  let anio = parseInt(prompt('Ingrese el año:'));
  let nombresMes = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  if(mes<1 || mes>12){ alert('Mes inválido'); return; }
  let dias = new Date(anio, mes, 0).getDate();
  document.getElementById('resultado').innerText = `${nombresMes[mes-1]} tiene ${dias} días.`;
}