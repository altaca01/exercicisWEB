var pos = 0;
var taulaImatges = [];
function canvi(){
    pos = (pos+1)%taulaImatges.length;
    document.getElementById("caption").innerHTML = taulaImatges[pos].capt;
    document.getElementById("imatge").src = taulaImatges[pos].src;
    
}
window.onload = function(){
    
    let llimgs = document.querySelectorAll("#llistaImatges a");
    llimgs.forEach((img) => {
        let imatgeN = {src: img.href, capt: img.title};
        taulaImatges.push(imatgeN);
        console.log(imatgeN);
    })

    setInterval(canvi, 2000);
}