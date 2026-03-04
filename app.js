const apiKey = "98a0c86fe01265579d14a1b24a81135e";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const form = document.querySelector("form");
const input = document.querySelector("input");



form.addEventListener("submit", async (e) =>{
    e.preventDefault();
    const city = input.value;
    const data = await checkWeather(city);
    displayWeather(data); otherCities(data);
    onchange();
});


async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        var data = await response.json();
        console.log(data);
        if (response.status === 404){
            alert("city not found");
            return null;
        }
    return data;
    } catch (e) {
        console.error("Error fetching weather data:", e);
    }
};


  function displayWeather(data) {

    const cityElement = document.querySelector("#cityName");
    const tempElement = document.querySelector("#temperature");
    const descElement = document.querySelector("#weatherDescription");

    cityElement.textContent = data.name;
    tempElement.textContent = Math.round(data.main.temp) + "°C";
    descElement.textContent = data.weather[0].description;
   
    const description = data.weather[0].description;
    const iconClass = getWeatherIcon(description);
    const iconElement = document.createElement("i");
    iconElement.className = `wi ${iconClass}`;
    descElement.appendChild(iconElement);
}

function getWeatherIcon(description) {
  const map = {
    "clear sky": "wi-day-sunny",
    "few clouds": "wi-day-cloudy",
    "scattered clouds": "wi-cloud",
    "broken clouds": "wi-cloudy",
    "overcast clouds": "wi-cloudy",
    "light rain": "wi-rain",
    "moderate rain": "wi-rain",
    "heavy intensity rain": "wi-rain-wind",
    "thunderstorm": "wi-thunderstorm",
    "snow": "wi-snow",
    "mist": "wi-fog",
    "fog": "wi-fog"
  };

  return map[description] || "wi-na";
}

const cities = [
  // 🇨🇦 Canada (UTC-5 / UTC-6 / UTC-7 / UTC-8)
  { name: "Ottawa", country: "CA", timezone: -18000 },
  { name: "Toronto", country: "CA", timezone: -18000 },
  { name: "Montreal", country: "CA", timezone: -18000 },
  { name: "Quebec City", country: "CA", timezone: -18000 },
  { name: "Winnipeg", country: "CA", timezone: -21600 },
  { name: "Calgary", country: "CA", timezone: -25200 },
  { name: "Edmonton", country: "CA", timezone: -25200 },
  { name: "Vancouver", country: "CA", timezone: -28800 },
  { name: "Halifax", country: "CA", timezone: -14400 },

  // 🇺🇸 USA
  { name: "New York", country: "US", timezone: -18000 },
  { name: "Boston", country: "US", timezone: -18000 },
  { name: "Miami", country: "US", timezone: -18000 },
  { name: "Chicago", country: "US", timezone: -21600 },
  { name: "Dallas", country: "US", timezone: -21600 },
  { name: "Denver", country: "US", timezone: -25200 },
  { name: "Phoenix", country: "US", timezone: -25200 },
  { name: "Los Angeles", country: "US", timezone: -28800 },
  { name: "San Francisco", country: "US", timezone: -28800 },
  { name: "Seattle", country: "US", timezone: -28800 },

  // 🇫🇷 France (UTC+1)
  { name: "Paris", country: "FR", timezone: 3600 },
  { name: "Lyon", country: "FR", timezone: 3600 },
  { name: "Marseille", country: "FR", timezone: 3600 },
  { name: "Toulouse", country: "FR", timezone: 3600 },
  { name: "Nice", country: "FR", timezone: 3600 },
  { name: "Nantes", country: "FR", timezone: 3600 },
  { name: "Strasbourg", country: "FR", timezone: 3600 },

  // 🇬🇧 UK (UTC+0)
  { name: "London", country: "GB", timezone: 0 },
  { name: "Manchester", country: "GB", timezone: 0 },
  { name: "Birmingham", country: "GB", timezone: 0 },
  { name: "Liverpool", country: "GB", timezone: 0 },
  { name: "Edinburgh", country: "GB", timezone: 0 },

  // 🇩🇪 Germany (UTC+1)
  { name: "Berlin", country: "DE", timezone: 3600 },
  { name: "Hamburg", country: "DE", timezone: 3600 },
  { name: "Munich", country: "DE", timezone: 3600 },
  { name: "Frankfurt", country: "DE", timezone: 3600 },

  // 🇪🇸 Spain (UTC+1)
  { name: "Madrid", country: "ES", timezone: 3600 },
  { name: "Barcelona", country: "ES", timezone: 3600 },
  { name: "Valencia", country: "ES", timezone: 3600 },
  { name: "Seville", country: "ES", timezone: 3600 },

  // 🇮🇹 Italy (UTC+1)
  { name: "Rome", country: "IT", timezone: 3600 },
  { name: "Milan", country: "IT", timezone: 3600 },
  { name: "Naples", country: "IT", timezone: 3600 },
  { name: "Turin", country: "IT", timezone: 3600 },

  // 🇯🇵 Japan (UTC+9)
  { name: "Tokyo", country: "JP", timezone: 32400 },
  { name: "Osaka", country: "JP", timezone: 32400 },
  { name: "Kyoto", country: "JP", timezone: 32400 },
  { name: "Hiroshima", country: "JP", timezone: 32400 },

  // 🇨🇳 China (UTC+8)
  { name: "Beijing", country: "CN", timezone: 28800 },
  { name: "Shanghai", country: "CN", timezone: 28800 },
  { name: "Shenzhen", country: "CN", timezone: 28800 },
  { name: "Guangzhou", country: "CN", timezone: 28800 },

  // 🇦🇺 Australia
  { name: "Sydney", country: "AU", timezone: 36000 },
  { name: "Melbourne", country: "AU", timezone: 36000 },
  { name: "Brisbane", country: "AU", timezone: 36000 },
  { name: "Perth", country: "AU", timezone: 28800 },

  // 🇧🇷 Brazil
  { name: "Sao Paulo", country: "BR", timezone: -10800 },
  { name: "Rio de Janeiro", country: "BR", timezone: -10800 },
  { name: "Brasilia", country: "BR", timezone: -10800 },

  // 🇮🇳 India (UTC+5:30)
  { name: "New Delhi", country: "IN", timezone: 19800 },
  { name: "Mumbai", country: "IN", timezone: 19800 },
  { name: "Bangalore", country: "IN", timezone: 19800 },
  { name: "Chennai", country: "IN", timezone: 19800 }
];


function otherCities(data) {
const parameter1 = data.timezone;
const parameter2 = data.sys.country;
const filteredCities = cities.filter(city => city.timezone === parameter1 && city.country === parameter2);
const otherCityNames = filteredCities.map(city => city.name);
otherCityNames.forEach(city => {
    const resultat = fetch(apiUrl + city + `&appid=${apiKey}`);
     resultat.then(resultat => resultat.json()) 
        .then(data => displayOtherCity(city, data));
});
    
};

function displayOtherCity(cityName, data) {
  const container = document.querySelector(".container");
  const cityElement = document.createElement("div");
  const dsc = document.createElement("p");
  const tmpElement = document.createElement("p");

  cityElement.textContent = cityName;
  dsc.textContent = data.weather[0].description;
  const iconClass = getWeatherIcon(dsc.textContent);
    const iconElement = document.createElement("i");
    iconElement.className = `wi ${iconClass}`;
    dsc.appendChild(iconElement);
  tmpElement.textContent = Math.round(data.main.temp) + "°C";

  cityElement.appendChild(dsc);
  cityElement.appendChild(tmpElement);

  cityElement.classList.add("other-city");
  container.appendChild(cityElement);
}

function onchange() {
    const otherCityElements = document.querySelectorAll(".other-city");
    otherCityElements.forEach(Element => Element.remove());
}






 