var randomNumber2;
var randomNumber1 
function rollplayer(){
     randomNumber1 = Math.floor(Math.random()* 5)+1 ;
    var diceImage1 = "images/"+  randomNumber1 +".png"
   document.getElementById("player1").src = diceImage1;
   cheakWinner();
}
function rollplayer2(){
    randomNumber2 = Math.floor(Math.random()* 5)+1 ;
    var diceImage2 = "images/"+  randomNumber2 +".png"
   document.getElementById("player2").src = diceImage2;
   cheakWinner();
}
function cheakWinner(){
if (randomNumber2 && randomNumber1 ){
if (randomNumber2 ===  randomNumber1 ){
     document.getElementById("result").innerHTML ="game is draw"
}else if ( randomNumber1 > randomNumber2){
 document.getElementById("result").innerHTML ="player one is win"
}else {
 document.getElementById("result").innerHTML ="player two is win"
}
}
}