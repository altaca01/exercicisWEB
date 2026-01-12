window.onload = function(){
    let boles = document.querySelectorAll('.bola')
    let mouseApretat = false
    let bolaActual

    function random(max) {
      return Math.floor(Math.random() * Math.floor(max));
    }
    boles.forEach(
      b => {
        b.style.top = random(window.innerHeight) + 'px'
        b.style.left = random(window.innerWidth)  + 'px'        
      }
    )
    document.addEventListener(
      'mousedown',
      function (e){ 
        if (e.target.className=='imatgeBola'){
          bolaActual = e.target.parentElement;  // or parentNode
          mouseApretat = true
        }
      }
    )
	
	/* alternativa
	document.querySelectorAll(".imatgeBola").forEach(b=>{
        b.onmousedown = function(){
          bolaActual = b.parentElement;
          mouseApretat = true
        }
      }
    )
	*/
    document.addEventListener(
      'mouseup',
      function (e){  
        mouseApretat = false
      }
    )
    document.addEventListener(
      'mousemove',
      function (e){  
        if (mouseApretat){    
          bolaActual.style.top = e.clientY + 'px'
          bolaActual.style.left = e.clientX  + 'px'
        }
      }
    )    
}