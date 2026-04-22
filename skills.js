// function to covert Celsius
// to Fahrenheit
function celsiusToFahrenheit(celsius) {
    var fahrenheit = (celsius * 9 / 5) + 32;
    return fahrenheit;
}

//Driver code
var celsius = 25;
var fahrenheit = celsiusToFahrenheit(celsius);
console.log(celsius + "°C is equal to " + fahrenheit + "°F");   

