async function searchWeather(){

const city=document.getElementById("city").value;

const response=await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_OPENWEATHER_KEY&units=metric`
);

const data=await response.json();

document.getElementById("weatherResult").innerHTML=`
<h2>${data.name}</h2>
<p>${data.main.temp} °C</p>
<p>${data.weather[0].description}</p>
`;

generateAIAdvice(data.main.temp);
}

function generateAIAdvice(temp){

let advice="";

if(temp>35){
advice="AI Alert: Heatwave detected. Stay hydrated.";
}
else if(temp<10){
advice="AI Alert: Cold conditions. Wear warm clothes.";
}
else{
advice="AI says: Comfortable weather.";
}

document.getElementById("aiAdvice").innerHTML=
`<h3>${advice}</h3>`;
}