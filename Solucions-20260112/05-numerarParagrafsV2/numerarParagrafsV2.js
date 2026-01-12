
const posarNum = () => {
  let elementsNum = document.querySelectorAll('.num');
  elementsNum.forEach(function(element, i) {
	  element.textContent = i + 1;
  });
}
const posarData = () => {
  let elementsData = document.querySelectorAll('.data');
  let data = new Date();
  data = data.toLocaleDateString();
  elementsData.forEach(function(element) {
	  element.textContent = data;
  });
}

const buidar = () => {
    document.querySelectorAll(".data, .num").forEach((element,pos)=>{
        element.textContent = ""});
}


window.onload = function(){
    document.getElementById('boto1').onclick = posarNum;
    document.getElementById('boto2').onclick = posarData;
    document.getElementById('boto3').onclick = buidar
} 