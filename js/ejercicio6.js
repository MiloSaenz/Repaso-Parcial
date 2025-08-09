function recorrerMarcas(){
  let marcas = ['Toyota','Honda','Mazda','Nissan','Hyundai','Kia','Ford','Chevrolet','BMW','Audi'];
  let res = 'For in:\n';
  for(let i in marcas){ res += `${i}: ${marcas[i]}\n`; }
  res += '\nFor of:\n';
  for(let m of marcas){ res += m + '\n'; }
  res += '\nFor tradicional:\n';
  for(let i=0; i<marcas.length; i++){ res += marcas[i] + '\n'; }
  res += '\nFor descendente:\n';
  for(let i=marcas.length-1; i>=0; i--){ res += marcas[i] + '\n'; }
  document.getElementById('resultado').innerText = res;
}