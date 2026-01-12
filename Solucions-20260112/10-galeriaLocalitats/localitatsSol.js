

window.onload = function () {
    let nodeLlista = document.getElementById("llistaImatges")
    let nodeCaption = document.getElementById("caption")
    let nodeImatge = document.getElementById("imatge")
    
    let linksImatges = nodeLlista.getElementsByTagName("a")
    
    for ( let linkActual of linksImatges) {
        // Associem un controlador per l'esdeveniment onclick
        linkActual.onclick = function (evt) {
            evt.preventDefault()          
			nodeImatge.src = this.href   
			nodeCaption.textContent = this.title 
		}
		
		//Precàrrega de la imatge (important si estan en un servidor)
		let imatge = new Image();
		imatge.src = linkActual.href;
		
    }
	
	
}
