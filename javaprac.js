
// Page 10
function pressButton() {

  var demo = document.getElementById("demo").innerHTML;
  
  if ( demo === "") {
    document.getElementById("demo").innerHTML = "Hello World";
    } else {
      document.getElementById("demo").innerHTML = "";
  }
};

document.addEventListener('DOMContentLoaded', function() {
    
  
  //document.querySelector('button').onclick = pressButton;

  const button = document.querySelector('button');

  button.addEventListener("click", function() {
    pressButton();
    console.log("Function worked!");
  });
  
});
