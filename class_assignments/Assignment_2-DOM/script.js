var redBox=document.getElementById("redBox");
var greenBox=document.getElementById("greenBox");
var yellowBox=document.getElementById("yellowBox");
var blueBox=document.getElementById("blueBox");
var blurLayer=document.getElementById("blurLayer");

redBox.addEventListener("click",function (){
  if (redBox.style.backgroundColor==="red"){
    redBox.style.backgroundColor="white";
  } 
  else{ 
    redBox.style.backgroundColor ="red";
  }
});


yellowBox.addEventListener("click", function (){
  if (yellowBox.style.backgroundColor ==="yellow"){
    yellowBox.style.backgroundColor ="white"; 
  } 
  else{
    yellowBox.style.backgroundColor ="yellow";
  }
});


greenBox.addEventListener("click",function(){
  if (greenBox.style.backgroundColor ==="green") {
    greenBox.style.backgroundColor ="white"; 
  } 
  else { 
    greenBox.style.backgroundColor ="green"; 
  }
});


blueBox.addEventListener("click",function(){
  if (blueBox.style.backgroundColor==="blue"){ 
    blueBox.style.backgroundColor="white";
  }
  else {
      blueBox.style.backgroundColor="blue"; 
  } 
    
});

var loginButton=document.getElementById("loginButton"); 
var closeButton=document.getElementById("closeButton"); 
var loginBox=document.getElementById("loginBox"); 


loginButton.addEventListener("click",function(){
  loginBox.style.display="block";
  blurLayer.style.display = "block";
});


closeButton.addEventListener("click",function(){
  loginBox.style.display="none";
  blurLayer.style.display = "none";
});
