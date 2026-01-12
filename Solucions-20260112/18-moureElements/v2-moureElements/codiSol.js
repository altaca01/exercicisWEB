var elementActual;
var elements = [];

window.onload = function (){
    let botons = document.querySelectorAll('.boto');
    botons.forEach(function(b){
        b.addEventListener(
		'click',
		function (){ 
            let left = parseInt(elementActual.style.left);
            left = isNaN(left)? 0 : left; 
            let top = parseInt(elementActual.style.top);
            top = isNaN(top)? 0 : top;
            if (this.value=='l' && left>=10) {  // left
                elementActual.style.left = (left-10)+"px";
            }else if (this.value=='u' && top>=10) {  // up
                elementActual.style.top= (top-10)+"px";
            }else if (this.value=='d' && top<=(elementActual.parentElement.offsetHeight-10-elementActual.height)) {  // down
                elementActual.style.top= (top+10)+"px";
            }else if (this.value=='r' && left<=(elementActual.parentElement.offsetWidth-10-elementActual.width)){// right
                elementActual.style.left= (left+10)+"px";
            } 
        })
    });

    elements = document.querySelectorAll('.objecte');
    elements.forEach(function(e){
        e.style.opacity = 0.6;
        e.style.zIndex = 0;
        e.addEventListener(
		'click',
		function (){
            elementActual.style.zIndex = 0;
            elementActual.style.opacity = 0.6;
            elementActual = this;
            elementActual.style.zIndex = 1;
            elementActual.style.opacity = 1;
        })
    });
    if (elements.length>0){
        elementActual = elements[0];
        elementActual.style.zIndex = 1;
        elementActual.style.opacity = 1;
    }
}