 window.onload = function(){

    let mouseApretat = false
    let bola = document.querySelector('.imatgeBola')

    document.addEventListener(
      'mousedown',
      function(e){
		if (e.target.className=="imatgeBola")
			mouseApretat = true
      }
    )
    document.addEventListener(
      'mouseup',
      function(){
        mouseApretat = false
      }
    )
    document.addEventListener(
      'mousemove',
      function(e){
        if (mouseApretat) {
          document.querySelector('#bola').style.left = e.clientX + 'px'
          document.querySelector('#bola').style.top = e.clientY + 'px'        
        }
      }
    )     
}	