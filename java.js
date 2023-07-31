

document.addEventListener('DOMContentLoaded', function() {
  // Some code here

// Page 4 
function changeGreen()
  {
    document.getElementById('ColorDiv').style.backgroundColor = 'DodgerBlue';    
  }

  function changeWhite()
  {
    document.getElementById('ColorDiv').style.backgroundColor = 'white';    
  }

  function changeOrange()
  {
    document.getElementById('ColorDiv').style.backgroundColor = 'Orange';    
  }

  function changeCrimson()
  {
    document.getElementById('ColorDiv').style.backgroundColor = 'Crimson';    
  }

  function changeColor(color)
  {
    document.getElementById('ColorDiv').style.backgroundColor = color;    
  }

// Conversion logic

  function convert(nmiles) {
    nmiles * 10;
    console.log(nmiles)

  }

  // Conversion, even listener
//  document.querySelector('n_mile_feet').onclick=convert;




   // Listen for submission of form
document.querySelector('form').onsubmit = () => {
         // Find the task the user just submitted
         
         console.log("button pressed");
         const value = document.querySelector('#n_mile_feet').value;

         const value = value*10;
         console.log(value);

         alert(`Hello, ${value}`);

         // Create a list item for the new task and add the task to it
         //const p = document.createElement('p');
         //p.innerHTML = value;

        // Add new element to p:
        //document.querySelector('#"n_miles_result').append(p);


   }




});
