
// Page 10
function pressButton() {
  document.getElementById("demo").innerHTML = "Hello World";
  }



document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('button').onclick = pressButton;
});
