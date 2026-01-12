var llistaTasques = [];


const seleccionaLlista=function(){
	let ltasques=[];
	//TODO
	/*si tipusTasques és "totes", ltasques = llistaTasques,
	  sinó ltasques ha de tenir les OB o OP segons indica el camp tipusTasques
	*/	
	return ltasques;
}			
			
const actualitzaLlista = function () {
	let ltasques=seleccionaLlista();
    if ( ltasques.length == 0 ) {
        document.getElementById("llistaTasques").value = "";
    } else {	
		let list = "";
		//TODO
		/* si mostraTipus està seleccionat cal mostrar num:(TIPUS) - nom
		   sinó num: nom 
		   Cal construir tota la cadena amb totes les tasques a la variable list
		*/
		document.getElementById("llistaTasques").value = list;
	}
}

const afegirTasca_click = function () { 
    let tasca = prompt("Entra una tasca:", "");
    if ( tasca != null && tasca.trim() != "") {
		//TODO
		/* consultar tipusTasques. Si "totes" demanar amb confirm si és obligatòria.
			Sinó serà del tipus seleccionat.
			Posar-ho a la variable tipus
		*/
		let tt={nom:tasca,tipus:tipus};
		llistaTasques.push(tt);
		actualitzaLlista();
    }
}

const esborrarTasca_click = function () { 
    if ( llistaTasques.length == 0 ) {
        alert("No hi ha cap tasca per esborrar.");
        return;
    }
    let to_delete = prompt("Entra el nombre de la tasca que vols esborrar:", "").trim();
    if (to_delete == null) { return; }
    to_delete = parseInt(to_delete);
    if ( isNaN(to_delete) ) {
        alert("No has entrat un nombre.");
        return;
    }
    if ( to_delete < 1 ) {
        alert("Nombre de tasca massa petit.");
        return;
    }
    if ( to_delete > llistaTasques.length ) {
        alert("Nombre de tasca massa gran.");
        return;
    }
    to_delete--;
	//TODO: eliminar la posició to_delete de llistaTasques
    actualitzaLlista();
}

const modificarTasca_click = function () { 
    if ( llistaTasques.length == 0 ) {
        alert("No hi ha cap tasca per modificar.");
        return;
    }
    let to_modify = prompt("Entra el nombre de la tasca que vols modificar:", "").trim();
    if (to_modify == null) { return; }
    to_modify = parseInt(to_modify);
    if ( isNaN(to_modify) ) {
        alert("No has entrat un nombre.");
        return;
    }
    if ( to_modify < 1 ) {
        alert("Nombre de tasca massa petit.");
        return;
    }
    if ( to_modify > llistaTasques.length ) {
        alert("Nombre de tasca massa gran.");
        return;
    }
    to_modify--;
	//TODO
	/*
	permetre que l'usuari modifiqui el nom i el tipus de la tasca seleccionada
	i modificar-la(posició guardada a to_modify)
	*/
	actualitzaLlista();
}

const pujarTasca_click = function () { 
    if ( llistaTasques.length == 0 ) {
        alert("No hi ha cap tasca.");
        return;
    }
    let tasca = prompt("Entra la tasca que vols pujar:", "");
    if ( tasca != null && tasca.trim() != "") {
		tasca = parseInt(tasca);
		if (tasca>1 && tasca<=llistaTasques.length){
		//TODO
		/* si la tasca està entre 2 i última:
			- versió 1: pujar la tasca a la primera posició (podeu usar splice i unshift)
			- versió 2: pujar la tasca 1 posició - intercanviar les posicions tasca i tasca-1
		*/
		actualitzaLlista();
		}
	}
}

const mostraTipusTasca=function(){
	//TODO
	/*Si tipusTasques és "totes" el display dels botons modificarTasca, 
					esborrarTasca i pujarTasca ha d'estar a "block".
	   En cas contrari han  d'estar a "none"*/
	actualitzaLlista();
}

window.onload = function() {
    document.getElementById("afegirTasca").onclick = afegirTasca_click;
    document.getElementById("esborrarTasca").onclick = esborrarTasca_click;
	document.getElementById("modificarTasca").onclick = modificarTasca_click;
    document.getElementById("pujarTasca").onclick = pujarTasca_click;
	document.getElementById("mostraTipus").onclick = actualitzaLlista;
	document.getElementById("tipusTasques").onclick = mostraTipusTasca;
    actualitzaLlista();
}