window.onload = function(){
    document.querySelectorAll('.fila1').forEach((element, i) => {
      element.innerText=i+1
    });
    document.querySelectorAll('.columna1').forEach((element, i) => {
      element.innerText=i+1
    }); 
	//document.querySelectorAll('.fila') és una NodeList amb les files. 
	//Cada fila té 1th i td's
    document.querySelectorAll('.fila').forEach((element, fila) => {
	  //seleccionem les td's de la fila element --> retorna una NodeList
      let caselles = element.querySelectorAll('td');
      caselles.forEach(
        (casella, columna) => casella.textContent = (fila + 1) * (columna + 1)
		//casella és cada td, columna és la posició que ocupa a la NodeList caselles
      )
	  /*
	  //alternativa:
	  let caselles = element.children; //retorna HTML col. - inclou th
	  for (let columna = 1; columna < caselles.length; columna++){
		  caselles[columna].textContent = (fila + 1)* columna;
	  }
      */
    });
}