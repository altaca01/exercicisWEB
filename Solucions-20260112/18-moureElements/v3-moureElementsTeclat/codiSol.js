let elementActual;
let elements = [];

onload = function (){

    document.addEventListener(
      "keydown",
      (evt) => {
        //evt.preventDefault();
        var left = parseInt(elementActual.style.left);
        left = isNaN(left)? 0 : left;
        var top = parseInt(elementActual.style.top);
        top = isNaN(top)? 0 : top;
        console.log(evt.key);
        switch ( evt.key) {
          case "ArrowLeft":    // Fletxa Esquerra
              if (evt.ctrlKey || evt.metaKey){
                  elementActual.style.left = "0px";
              }else{
                if (left>=10) {  
                  elementActual.style.left = (left-10)+"px";
                }
              }
              break;
          case "ArrowUp":    // Fletxa Amunt
              if (evt.ctrlKey || evt.metaKey){
                  elementActual.style.top = "0px";
              }else{
                if (top>=10) {  
                  elementActual.style.top = (top-10)+"px";
                }
              }
              break;
          case "ArrowRight":   // Fletxa Dreta
              if (evt.ctrlKey || evt.metaKey){
                  elementActual.style.left = (elementActual.parentElement.offsetWidth-12-elementActual.width) + "px";
              }else{
                if (left<=(elementActual.parentElement.offsetWidth-12-elementActual.width)) {  
                  elementActual.style.left = (left+10)+"px";
                }
              }
              break;
          case "ArrowDown":    // Fletxa Avall
              if (evt.ctrlKey || evt.metaKey){
                  elementActual.style.top = (elementActual.parentElement.offsetHeight-12-elementActual.offsetHeight) + "px";
              }else{
                if (top<=(elementActual.parentElement.offsetHeight-12-elementActual.offsetHeight)) {  
                  elementActual.style.top = (top+10)+"px";
                }
              }
              break;
        }        
      }
    );
  
    elements = document.querySelectorAll('.objecte')

    elements.forEach(function(e){
        e.style.opacity = 0.6;
        e.style.zIndex = 0;
        e.onclick = function (){
            elementActual.style.zIndex = 0;
            elementActual.style.opacity = 0.6;
            elementActual = this;
            elementActual.style.zIndex = 1;
            elementActual.style.opacity = 1;
        }
    });

    if (elements.length>0){
        elementActual = elements[0];
        elementActual.style.zIndex = 1;
        elementActual.style.opacity = 1;
    }
}