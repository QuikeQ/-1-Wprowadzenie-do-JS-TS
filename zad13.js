async function getWeather(latitude = 50.29, longitude = 19.10) {
    const endpoint = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    try {
        const response = await fetch(endpoint);
        if (!response.ok) throw new Error(`Błąd HTTP: ${response.status}`);
        const data = await response.json();
        const weather = data.current_weather;
        console.log(`Temperatura: ${weather.temperature}°C`);
        console.log(`Prędkość wiatru: ${weather.windspeed} km/h`);
        console.log(`Kierunek wiatru: ${weather.winddirection}°`); 
    } catch (error) {
        console.log("Nie udało się pobrać danych pogodowych:", error.message);
    }
}


getWeather(50.29, 19.10);
getWeather(52.23, 21.01);

// Zadanie działa poprawnie: pobrano dane pogodowe z API, wyświetlono temperaturę i prędkość wiatru, obsłużono błąd połączenia. 
// Rozszerzenie własne: dodano wyświetlanie kierunku wiatru oraz możliwość podania współrzędnych jako parametrów funkcji. 
// Największa trudność: poprawne użycie async/await z fetch() oraz obsługa błędów w try...catch.