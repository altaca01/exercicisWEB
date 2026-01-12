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
		  switch (direccio){
			  case 'l': if (left>=10) 
							elementActual.style.left = (left-10)+"px";
						break;
			  case 'r': if (left<=(elementActual.parentElement.offsetWidth-10-elementActual.offsetWidth))
							elementActual.style.left= (left+10)+"px";
						//offsetWidth inclou padding..., width no (dona el valor enter de style.width)
						break;
			  case 'u': if (top>=10)
							elementActual.style.top= (top-10)+"px";
						break;
			  case 'd': if (top<=(elementActual.parentElement.offsetHeight-10-elementActual.offsetHeight)) 
							elementActual.style.top= (top+10)+"px";
						break;
          }           
        }
      )        
    }                
  );
}