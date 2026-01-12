var llistaTasques = [];


const seleccionaLlista=function(){
	let ltasques=[];
	let tipTas=document.getElementById("tipusTasques").value;
	if (tipTas=="totes"){
		ltasques=llistaTasques;
	}else{
		for ( let i in llistaTasques ){
			if (llistaTasques[i].tipus==tipTas){
				ltasques.push(llistaTasques[i]);
			}
		}
	}
	return ltasques;
}			
			
const actualitzaLlista = function () {
	let ltasques=seleccionaLlista();
    if ( ltasques.length == 0 ) {
        document.getElementById("llistaTasques").value = "";
    } else {	
		let list = "";
		if (document.getElementById("mostraTipus").checked){
			for ( let i in ltasques ) {
				list += (parseInt(i)+1) + ":(" +ltasques[i].tipus+") - " + ltasques[i].nom + "\n";
			}
		}else{	
			for ( let i in ltasques ) {
				list += (parseInt(i)+1) + ": " + ltasques[i].nom + "\n";
			}
		}
		document.getElementById("llistaTasques").value = list;
	}
}

const afegirTasca_click = function () {
     
    let tasca = prompt("Entra una tasca:", "");
    if ( tasca != null && tasca.trim() != "") {
		let tipus=document.getElementById("tipusTasques").value;
		if (tipus=="totes"){	
			tipus=(confirm("La tasca és obligatòria?"))?"OB":"OP";
		}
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
    llistaTasques.splice(to_delete, 1);
    actualitzaLlista();
}

const modificarTasca_click = function () {
    //document.getElementById("modificarTasca").blur();
	//this.blur();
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
    let tasca=llistaTasques[to_modify].nom;
	let novatasca = prompt("Tasca a modificar:", tasca);
    if ( novatasca != null && novatasca.trim() != "" ) {
		llistaTasques[to_modify].nom=novatasca;
    }
	let tipus=(confirm("La tasca és obligatòria?"))?"OB":"OP";
	llistaTasques[to_modify].tipus=tipus;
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
			/*
			//v1. pujar a primer lloc. splice retorna array amb els elements eliminats
			let aTascatipus=llistaTasques.splice(parseInt(tasca)-1,1); 
			llistaTasques.unshift(aTascatipus[0]);	
			*/
			//v2. pujar una posició			
			ttAnt = llistaTasques[tasca-2];
			tt = llistaTasques[tasca-1];
			llistaTasques[tasca-1]=ttAnt;
			llistaTasques[tasca-2]=tt;
			
			actualitzaLlista();
		}
    }
}

const mostraTipusTasca=function(){
	if (document.getElementById("tipusTasques").value!="totes"){
		document.getElementById("modificarTasca").style.display="none";
		document.getElementById("esborrarTasca").style.display="none";
		document.getElementById("pujarTasca").style.display="none";
	}else{
		document.getElementById("modificarTasca").style.display="block";	
		document.getElementById("esborrarTasca").style.display="block";
		document.getElementById("pujarTasca").style.display="block";
	}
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