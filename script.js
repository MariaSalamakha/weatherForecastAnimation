const api = {
    endpoint: "https://api.openweathermap.org/data/2.5/",
    key: "c1905ca09a420f54073b7a91f7fb13ec"
}
const input = document.querySelector("#input");
input.addEventListener("keydown", enter);

function enter(e) {
    if (e.key === 'Enter') {
        getInfo(input.value);
    }
}
async function getInfo(data) {
    const res = await fetch(`${api.endpoint}weather?q=${data}&units=metric&appID=${api.key}`);
    const result = await res.json();
    displayResult(result);
}
function displayResult(result) {
    console.log(result);
    let city = document.querySelector("#city");
    city.textContent = `${result.name}, ${result.sys.country}`;

    getOurDate();

    let temp = document.querySelector("#temp");
    temp.innerHTML = `${Math.round(result.main.temp)}<span>°</span>`;
    
    let feelsLike = document.querySelector("#feelslike");
    feelsLike.innerHTML = `${Math.round(result.main.feels_like)}<span>°</span>`;
    
    let conditions = document.querySelector('#conditions');
    conditions.textContent = `${result.weather[0].description}`;

    let variation = document.querySelector("#variation");
    variation.innerHTML = `<span>Min:</span> ${Math.round(result.main.temp_min)}<span>°</span>, <span>Min:</span> ${Math.round(result.main.temp_max)}<span>°</span>`;
}
function getOurDate() {
    const myDate = new Date();

    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    let dayOfWeek = days[myDate.getDay()];

    let dayOfMonth = myDate.getDate();

    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    let month = months[myDate.getMonth()];
    
    let year = myDate.getFullYear();

    let date = document.querySelector("#date");
    date.textContent = `${dayOfWeek} ${dayOfMonth} ${month} ${year}`;
}
gsap.to ("#input", {opacity: 1, x: 10, delay: 0.8, duration: 1, ease: "bounce"});

gsap.to (".oneByOne", {opacity: 1, x: 10, delay: 1.8, duration: 1, ease: "bounce", stagger: 1});

