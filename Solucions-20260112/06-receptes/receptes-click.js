function mostra(id_NomRecepta, ide){
	try{
		document.getElementsByClassName("recepta")[0].className="noVisible";
		document.getElementsByClassName("fenllaç")[0].className="enllaç";
	}catch(err){}
	document.getElementById(id_NomRecepta).className="recepta";
	ide.className="fenllaç";
}
window.onload=function(){
	let enllacos=document.getElementsByClassName("enllaç");
	for (let i=0;i<enllacos.length;i++){
		enllacos[i].onclick=function(){
								mostra(this.getAttribute("data-recepta"),this);
							}
	}
}