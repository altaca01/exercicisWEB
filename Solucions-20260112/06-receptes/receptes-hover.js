 
function setControllers () {
	let aElements = document.getElementsByTagName("a");
	//let aElements = document.links;
	//let aElements = document.getElementsByClassName("enllaç");
	//let aElements = document.querySelectorAll("a");
	for (let i=0; i<aElements.length; i++) {
		let elemName = aElements[i].getAttribute("data-recepta");
		let elem = document.getElementById(elemName); 
		
		aElements[i].onmouseover = ()=>elem.className="recepta";	 
		aElements[i].onmouseout = ()=>elem.className="noVisible";
	}
} 
window.onload = function(){
	setControllers(); 
}