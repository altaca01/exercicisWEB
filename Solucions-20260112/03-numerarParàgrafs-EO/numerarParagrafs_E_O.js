function posarnum () {
  document.querySelectorAll('p').forEach(function(element, i) {
	let linia = i + 1
	if (linia % 2 == 0) {
	  element.querySelector('.numE').textContent = linia
	} else {
	  element.querySelector('.numD').textContent = linia
	}
  });
}


	function posarnum_v1(){
	document.querySelectorAll("p").forEach(function(e,i){
		(i+1)%2==0?e.querySelector(".numE").textContent=i+1:e.querySelector(".numD").textContent=i+1;
	});
} 

function posarnum_v2(){
	document.querySelectorAll("p").forEach((e,i)=>(i+1)%2==0?e.querySelector(".numE").textContent=i+1:e.querySelector(".numD").textContent=i+1
	);
} 
	
window.onload = function(){
    posarnum(); 
}	
    