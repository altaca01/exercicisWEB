
var canviarColor = (element) => {
      var nouColor = prompt("Nou color ?", "#ff0000");
      if (RegExp('#[a-fA-F0-9]{6}').test(nouColor)) {
          element.style.backgroundColor = nouColor;
      } else {
          alert("El color introduït no té un format correcte");
      }
    }
	
window.onload = function(){
    var elements = document.querySelectorAll('section>div');
    elements.forEach((e)=>
      e.onclick = () => canviarColor(e)
      )
}
/* //versió addEventListener
window.onload = function(){
    var elements = document.querySelectorAll('section>div');
    elements.forEach((e)=>{
      e.addEventListener(
        'click',
        () => canviarColor(e)
      )
    }); 
}
*/