let hora  = null
let minut = null
let segon = null

const actualitzarHora = () => {
  var data = new Date();
  
  var h = data.getHours();
  h =  h < 10 ? "0" + h : h;
  hora.innerText = h;

  var m = data.getMinutes();
  m =  m < 10 ? "0" + m : m;
  minut.innerText = m;

  var s = data.getSeconds();
  s =  s < 10 ? "0" + s : s;
  segon.innerText = s;
  setTimeout(
    actualitzarHora,
    1000
  )
}

window.onload = function () {
  hora = document.getElementById('hora')
  minut = document.getElementById('minut')
  segon = document.getElementById('segon')

  actualitzarHora();
}