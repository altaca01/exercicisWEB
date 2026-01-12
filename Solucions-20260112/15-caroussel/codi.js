window.onload = function() {
      const NUMIMATGES=document.querySelectorAll('#blocImatges img').length - 1;
      const AMPLADAIMATGE=document.getElementById("marcImatges").offsetWidth;
	//const AMPLADAIMATGE=marcImatges.offsetWidth; //es poden usar els ids com a vars globals
												//Atenció amb noms d'ids no vàlids coma a vars
												//Atenció amb posar var amb mateix nom

      let imgAct=0;

      botoPrev.addEventListener(
        "click", 
        function () {
          if (imgAct < NUMIMATGES) {
              imgAct++;
              let nouMarge = -AMPLADAIMATGE * imgAct;
              blocImatges.style.marginLeft =  nouMarge + "px";
          }
        }
      )
      botoNext.addEventListener(
        "click", 
        function () {
          if (imgAct > 0) {
              imgAct--;
              let nouMarge = -AMPLADAIMATGE * imgAct;
              blocImatges.style.marginLeft =  nouMarge + "px";
          }
        }
      )


  }