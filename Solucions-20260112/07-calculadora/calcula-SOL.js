
function calcula_click () {
    var subtotal = parseFloat( document.getElementById("subtotal").value );
    var percen  = parseFloat( document.getElementById("percen").value );

    if ( isNaN(subtotal) || subtotal < 0 ) {
        alert("El Subtotal ha de ser un nombre >=0!");
    } else if ( isNaN(percen) || percen < 0 ) {
        alert("L'Iva ha de ser un nombre >=0!");
    } else {
        var totalpercen = subtotal * (percen / 100);
        totalpercen = parseFloat( totalpercen.toFixed(2) );
        var total = subtotal + totalpercen;
        document.getElementById("totalpercen").value = totalpercen;
        document.getElementById("total").value = total.toFixed(2);
    }
}

function mostraData(){
	var data=new Date();
	var x = document.getElementById("Data");
	x.innerHTML=data.toLocaleDateString();
}

function inici(){
	mostraData();
	netejaTot();	
	document.getElementById("subtotal").focus();
}

function netejaRtat(){
	document.getElementById("totalpercen").value = "";
    document.getElementById("total").value = "";
}

function netejaTot(){
	document.getElementById("subtotal").value = "";
	document.getElementById("percen").value = "";
	netejaRtat();
}

window.onload=function(){
	inici();
	document.getElementById("subtotal").onchange=netejaRtat;
	document.getElementById("percen").onchange=netejaRtat;
	document.getElementById("calcula").onclick=calcula_click;
}
