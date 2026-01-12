
var canviarColorUn = (element) => {
  var nouColor = prompt("Nou color ?", "#ff0000");
  if (RegExp('#[a-fA-F0-9]{6}').test(nouColor)) {
	  element.style.backgroundColor = nouColor;
  } else {
	  alert("El color introduït no té un format correcte");
  }
}
var canviarColorTots = () => {
  var elementsP = document.querySelectorAll('p');
  var nouColor = prompt("Nou color ?", "#ff0000");
  if (RegExp('#[a-fA-F0-9]{6}').test(nouColor)) {
	  elementsP.forEach(function(element) {
		  element.style.backgroundColor = nouColor;
	  });
  } else {
	  alert("El color introduït no té un format correcte");
  }
}



window.onload = function(){
	var elements = document.querySelectorAll('body>section>p');
	elements.forEach(function(e){
		e.addEventListener(
		'click',
	//	() => canviarColorUn(e)
		function(){canviarColorUn(this)}   
		)
	});

	document
	  .getElementById('boto')
	  .addEventListener(
		'click',
		canviarColorTots
	  ); 
}
	  