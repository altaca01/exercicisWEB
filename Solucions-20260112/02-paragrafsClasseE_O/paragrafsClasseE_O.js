
//versió forEach
function posarClasses () {
  document.querySelectorAll('p').forEach(function(element, i) {
	let linia = i + 1;
	if (linia % 2 == 0) {  //en aquest exemple concret els remove no calen
 	  element.classList.remove('imparell');	//si no hi era ho ignora
	  element.classList.add('parell');
	  //element.className='parell'	
	} else {
	  element.classList.remove('parell');
	  element.classList.add('imparell');
	  //element.className='imparell'
	}
  });
}

//versió forEach i condicional ?:
function posarClasses1 () {
 document.querySelectorAll("p").forEach(
        (e,i)=>e.className=(i%2==0?"imparell":"parell")
    )
}

//versió for
function posarClasses2 () {
  let allP = document.querySelectorAll('p');
  for (let i=0;i<allP.length;i++){
	let linia = i + 1;
	allP[i].className=(linia % 2 == 0? 'parell':'imparell')
	/*
	if (linia % 2 == 0) {
	  allP[i].className='parell'
	} else {
	  allP[i].className='imparell'
	}
	*/
  };
}
window.onload = function(){
	posarClasses();   
}