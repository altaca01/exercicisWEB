const municipis = [ 
    { 'nom': 'Alpens', 'link': 'http://www.enciclopedia.cat/EC-GEC-0002933.xml'},
  { 'nom': 'Balenyà', 'link': 'http://www.enciclopedia.cat/EC-GEC-0233440.xml'}, 
  { 'nom': 'Brull', 'link': 'http://www.enciclopedia.cat/EC-GEC-0012539.xml'}, 
  { 'nom': 'Calldetenes', 'link': 'http://www.enciclopedia.cat/EC-GEC-0013606.xml'}, 
  { 'nom': 'Cantonigròs', 'link': 'http://www.enciclopedia.cat/EC-GEC-0014494.xml' },
  { 'nom': 'Centelles', 'link': 'http://www.enciclopedia.cat/EC-GEC-0060272.xml'}, 
  { 'nom': 'Collsuspina', 'link': 'http://www.enciclopedia.cat/EC-GEC-0018744.xml'}, 
  { 'nom': 'Espinelves', 'link': 'http://www.enciclopedia.cat/EC-GEC-0024956.xml'}, 
  { 'nom': 'Folgueroles', 'link': 'http://www.enciclopedia.cat/EC-GEC-0027328.xml'}, 
  { 'nom': 'Gurb', 'link': 'http://www.enciclopedia.cat/EC-GEC-0031828.xml'}, 
  { 'nom': 'Lluçà', 'link': 'http://www.enciclopedia.cat/EC-GEC-0038124.xml'}, 
  { 'nom': "L'Esquirol", 'link': 'http://www.enciclopedia.cat/EC-GEC-0059218.xml'}, 
  { 'nom': 'Malla', 'link': 'http://www.enciclopedia.cat/EC-GEC-0039495.xml'}, 
  { 'nom': 'Manlleu', 'link': 'http://www.enciclopedia.cat/EC-GEC-0039791.xml'}, 
  { 'nom': 'Masies de Roda', 'link': 'http://www.enciclopedia.cat/EC-GEC-0041076.xml'}, 
  { 'nom': 'Masies de Voltregà', 'link': 'http://www.enciclopedia.cat/EC-GEC-0041082.xml'},
  { 'nom': 'Montesquiu', 'link': 'http://www.enciclopedia.cat/EC-GEC-0043807.xml'}, 
  { 'nom': 'Muntanyola', 'link': 'http://www.enciclopedia.cat/EC-GEC-0044922.xml'}, 
  { 'nom': 'Olost', 'link': 'http://www.enciclopedia.cat/EC-GEC-0047267.xml'}, 
  { 'nom': 'Orís', 'link': 'http://www.enciclopedia.cat/EC-GEC-0047650.xml'}, 
  { 'nom': 'Oristà', 'link': 'http://www.enciclopedia.cat/EC-GEC-0047657.xml'}, 
  { 'nom': 'Perafita', 'link': 'http://www.enciclopedia.cat/EC-GEC-0050014.xml'}, 
  { 'nom': 'Prats de Lluçanès', 'link': 'http://www.enciclopedia.cat/EC-GEC-0052610.xml'}, 
  { 'nom': 'Roda de Ter', 'link': 'http://www.enciclopedia.cat/EC-GEC-0056261.xml'}, 
  { 'nom': 'Rupit i Pruit', 'link': 'http://www.enciclopedia.cat/EC-GEC-0057373.xml'}, 
  { 'nom': 'Sant Agustí de Lluçanès', 'link': 'http://www.enciclopedia.cat/EC-GEC-0059071.xml'}, 
  { 'nom': 'Sant Bartomeu del Grau', 'link': 'http://www.enciclopedia.cat/EC-GEC-0059547.xml'}, 
  { 'nom': 'Sant Boi de Lluçanès', 'link': 'http://www.enciclopedia.cat/EC-GEC-0059576.xml'}, 
  { 'nom': 'Sant Hipòlit de Voltregà', 'link': 'http://www.enciclopedia.cat/EC-GEC-0059867.xml'}, 
  { 'nom': 'Sant Julià de Vilatorta', 'link': 'http://www.enciclopedia.cat/EC-GEC-0060144.xml'}, 
  { 'nom': 'Sant Martí d\'Albars', 'link': 'http://www.enciclopedia.cat/EC-GEC-0060253.xml'}, 
  { 'nom': 'Sant Martí de Centelles', 'link': 'http://www.enciclopedia.cat/EC-GEC-0060272.xml'}, 
  { 'nom': 'Sant Pere de Torelló', 'link': 'http://www.enciclopedia.cat/EC-GEC-0236604.xml'}, 
  { 'nom': 'Sant Quirze de Besora', 'link': 'http://www.enciclopedia.cat/EC-GEC-0236676.xml'}, 
  { 'nom': 'Sant Sadurní d\'Osormort', 'link': 'http://www.enciclopedia.cat/EC-GEC-0060694.xml'}, 
  { 'nom': 'Sant Vicenç de Torelló', 'link': 'http://www.enciclopedia.cat/EC-GEC-0060794.xml'}, 
  { 'nom': 'Santa Cecília de Voltregà', 'link': 'http://www.enciclopedia.cat/EC-GEC-0058924.xml'}, 
  { 'nom': 'Santa Eugènia de Berga', 'link': 'http://www.enciclopedia.cat/EC-GEC-0059012.xml'}, 
  { 'nom': 'Santa Eulàlia de Riuprimer', 'link': 'http://www.enciclopedia.cat/EC-GEC-0059034.xml'}, 
  { 'nom': 'Santa Maria de Besora', 'link': 'http://www.enciclopedia.cat/EC-GEC-0059202.xml'}, 
  { 'nom': 'Seva', 'link': 'http://www.enciclopedia.cat/EC-GEC-0062343.xml'}, 
  { 'nom': 'Sobremunt', 'link': 'http://www.enciclopedia.cat/EC-GEC-0238774.xml'}, 
  { 'nom': 'Sora', 'link': 'http://www.enciclopedia.cat/EC-GEC-0063663.xml'}, 
  { 'nom': 'Taradell', 'link': 'http://www.enciclopedia.cat/EC-GEC-0065213.xml'}, 
  { 'nom': 'Tavèrnoles', 'link': 'http://www.enciclopedia.cat/EC-GEC-0067510.xml'}, 
  { 'nom': 'Tavertet', 'link': 'http://www.enciclopedia.cat/EC-GEC-0065308.xml'}, 
  { 'nom': 'Tona', 'link': 'http://www.enciclopedia.cat/EC-GEC-0066410.xml'}, 
  { 'nom': 'Torelló', 'link': 'http://www.enciclopedia.cat/EC-GEC-0066485.xml'}, 
  { 'nom': 'Vic', 'link': 'http://www.enciclopedia.cat/EC-GEC-0070321.xml'}, 
  { 'nom': 'Vidrà', 'link': 'http://www.enciclopedia.cat/EC-GEC-0070477.xml'}, 
  { 'nom': 'Viladrau', 'link': 'http://www.enciclopedia.cat/EC-GEC-0070697.xml'}, 
  { 'nom': 'Vilanova de Sau', 'link': 'http://www.enciclopedia.cat/EC-GEC-0070846.xml'}
];
function nouElement(element) {
// TODO: donat un objecte que conté un nom i un link es crea un paràgraf 
// que conté un enllaç a dins amb el nom del municipi com a text, i el link com a ‘href
    let par = document.createElement("p");
    let enll = document.createElement("a");
    enll.innerHTML = element.nom;
    enll.href = element.link;
    par.appendChild(enll);
    document.getElementsByTagName("article")[0].appendChild(par);
}
window.onload = function(){
    municipis.forEach(
        m => nouElement(m)
    )
}