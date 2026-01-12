window.onload = function (){
  let elementActual = document.querySelector('.objecte');
  document.querySelectorAll(".boto").forEach(
    (boto) => {
      boto.addEventListener(
        'click',
        () => {
          let direccio = boto.value;
          let left = parseInt(elementActual.style.left);
          left = isNaN(left)? 0 : left;
          let top = parseInt(elementActual.style.top);
          top = isNaN(top)? 0 : top;
          if (direccio=='l' && left>=10) {  // left
            elementActual.style.left = (left-10)+"px";
          }else if (direccio=='u' && top>=10) {  // up
            elementActual.style.top= (top-10)+"px";
          }else if (direccio=='d' && top<=(elementActual.parentElement.offsetHeight-10-elementActual.offsetHeight)) {  // down
            elementActual.style.top= (top+10)+"px";
          }else if (direccio=='r' && left<=(elementActual.parentElement.offsetWidth-10-elementActual.offsetWidth)){// right
            elementActual.style.left= (left+10)+"px";
          }           
        }
      )        
    }                
  );
}