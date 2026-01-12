/*
function canviarColor(element){
	var vermell = parseInt(Math.random() * 256).toString(16); //16 indica base hexadecimal
	var verd = parseInt(Math.random() * 256).toString(16);
	var blau = parseInt(Math.random() * 256).toString(16);
	var color = '#' + vermell + verd + blau; 
	element.style.backgroundColor = color;
}
*/
function canviarColorV2(element){
	const valors = '0123456789ABCDEF';
	let color = '#';
	for (let i = 0; i < 6; i++) {
		color += valors[Math.floor(Math.random() * 16)];
	}
	element.style.backgroundColor = color;
}
    
window.onload = function () {
	var caselles = document.querySelectorAll('td');
	caselles.forEach(casella => {
		casella.addEventListener(
		  'click', 
		  () => {
			canviarColorV2(casella);
		  }
		);
		casella.addEventListener(
		  'dblclick', 
		  () => {
			casella.style.backgroundColor = '#ffffff';
		  }
		);
	});
}   
 