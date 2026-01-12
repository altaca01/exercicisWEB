 
/* 
// versió amb funcions normals i bucles for 
function posarNum () {
  let elementsNum = document.querySelectorAll('.num')
  for (let i=0; i<elementsNum.length; i++) {
	elementsNum[i].textContent = i + 1  //or innerHTML
  }
}
function posarData() {
  let elementsData = document.querySelectorAll('.data')
  let data = new Date()
  data = data.toLocaleDateString()
  for (let i=0; i<elementsData.length; i++) {
	elementsData[i].textContent = data
  }
}  
*/     
/*
//versió amb bucles for amb getElementsByClassName i getElementsByTagName
function posarDataINum(){
	let llParagrafs = document.getElementsByTagName("p");
	let data = (new Date()).toLocaleDateString();
	for (let i=0; i<llParagrafs.length; i++){
		llParagrafs[i].getElementsByClassName("num")[0].innerHTML=i+1;
		llParagrafs[i].getElementsByClassName("data")[0].innerHTML=data;
	} 
}
*/

// versió amb funcions arrow i mètode foreach 
const posarNum = () =>{
  document.querySelectorAll('.num').forEach(function(element, i) {    
	element.textContent = i + 1 //or element.innerHTML = i+1
  })
}

//HTML Collection no té el mètode forEach. 
// getElementsByClassName retorna HTML Collection. Cal convertir-ho a Array
const posarNum2 = () =>{
  Array.from(document.getElementsByClassName('num')).forEach(function(element, i) {    
	element.textContent = i + 1
  })
}
//NodeList té el mètode forEach. querySelectorAll retorna NodeList.
const posarData = () => {
  let data = new Date()
  data = data.toLocaleDateString()
  document.querySelectorAll('.data').forEach(function(element) {    
	element.textContent = data
  })
} 

window.onload = function(){
    posarNum()
    posarData()
	}
 