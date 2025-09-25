const api = {
endpoint:"https://api.openweathermap.org/data/2.5/",
key:"1096ac0cc96ba4a35c10a46178d4d5e8"
}
const input = document.querySelector("#input");
input.addEventListener("keydown", enter);

function enter(e){
    if (e. keyCode === 13){
        getInfo (input.value);
    }
}
async function getInfo(data){
const res = await fetch(`${api.endpoint}weather?q=${data}&units=metric&appID=${api.key}`)
const result = await res.json();
console.log(result.name);

displayResult(result);
}
function displayResult(result) {
    // ставим let так как значения будут меняться
 let city= document.querySelector("#city");
 // из консоля берем данные в консоле
 city.textContent = `${result.name}, ${result.sys.country}`;

//data
//создаем функцию 

getOurDate();


 let temperature= document.querySelector("#temperature");
 // textContent хорош если мы хотим отобразить текст но если есть какие
 // то знаки то он не подходит, тогда используем innerHTML
 // он не показывает теги, для округления результата
 // используем Math.round и result.main.temp берем в скобки
 temperature.innerHTML = `${Math.round(result.main.temp)} <span>˚</span>`;

 let feelsLike=document.querySelector("#feelsLike");
 feelsLike.innerHTML = "Feels like: " + `${Math.round(result.main.feels_like)} <span>˚</span>`;
 
 let conditions = document.querySelector("#conditions");
 conditions.textContent = `${result.weather[0].main}`;

 let variation = document.querySelector ("#variation");
variation. innerHTML= "Min: " + `${Math.round(result.main.temp_min)} <span>˚</span>` + " "+
                      "Max: " + `${Math.round(result.main.temp_max)} <span>˚</span>`;
function getOurDate(){
    // определяем сегодняшнюю дату
   //https://www.w3schools.com/js/js_date_methods.asp чтобы поставить красивую дату 
const myDate = new Date;
// вводим константу  days и заключаем в массив дни недели
const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    // показываем день недели
let day = days[myDate .getDay()];

    // показываем число
let todayDate = myDate.getDate();

    // показать месяц
let todayMonths=months[myDate .getMonth()];

    // показываем год
let year = myDate.getFullYear();


//вводим переменную для отображения даты

let showDate = document.querySelector ("#date");
showDate.textContent = `${day} `+ `${todayDate} `+ `${todayMonths} `+`${year} `
}


}