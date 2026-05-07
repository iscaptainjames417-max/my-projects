const textbox= document.getElementById("textbox");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelsius = document.getElementById("toCelsius");
const result = document.getElementById("result");

let temp;

function convert() {
    if(toFahrenheit.checked){
        temp= Number(textbox.value)
        temp = temp * 9/5 + 32; /*formula to convert from celsius to fahrenheit*/
        result.textContent = temp + "℉";
    }

    else if(toCelsius.checked){
        temp = Number(textbox.value);
        temp = (temp-32) * (9/5); /*formula to convert from fahrenheit to Celsius*/
        result.textContent = temp.toFixed(1) + "℃";
    }

    else{
        result.textContent= "Select A Unit To Continue";
    }
}

