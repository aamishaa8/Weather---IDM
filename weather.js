const button1 = document.getElementById("button1");
const button2 = document.getElementById("button2");

// basically find those buttons so i can use them

const time1 = document.getElementById("time1");
const temp1 = document.getElementById("temp1");

const time2 = document.getElementById("time2");
const temp2 = document.getElementById("temp2");

// they are basically variables, empty boxes now where time and temp will be written 

const url1 = "https://api.open-meteo.com/v1/forecast?latitude=40.71&longitude=-74.01&current=temperature_2m&timezone=auto";

const url2 = "https://api.open-meteo.com/v1/forecast?latitude=28.61&longitude=77.21&current=temperature_2m&timezone=auto";

// then i made two variables as two urls beacuse i wanted to keep it simple to learn instead of a dynamic url , and then used fetch to request temp from meteo
// and then assesed the temp from the data from api
// used object - data(pre defined) to get current time and date acc to time zone

function shownewyorkWeather() {
const now = new Date();
    
// Used toLocateTimeString - because it takes current time and date, my computers, so i want to convert it to the time and date needed
    
time1.textContent = "Time: " + now.toLocaleTimeString("en-IE", {
    timeZone: "America/New_York"
});

    // I used fetch to request weather information from API URLs, .then turns it into json which js can read now
    
fetch(url1)
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        const temp = data.current.temperature_2m;
        temp1.textContent = "Temperature: " + temp + "°C";
    })

}

  function showDelhiWeather() {
const now = new Date();

time2.textContent = "Time: " + now.toLocaleTimeString("en-IE", {
    timeZone: "Asia/Kolkata"
});

fetch(url2)
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        const temp = data.current.temperature_2m;
        temp2.textContent = "Temperature: " + temp + "°C";
    })
// i have use 2 .then fuctions, first is the reply that arrives and coverts into an object i can use/ and the second is after the coversion is done we can retrive info 
}
button1.addEventListener("click", shownewyorkWeather);
button2.addEventListener("click", showDelhiWeather);
