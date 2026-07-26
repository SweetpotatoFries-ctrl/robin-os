 const weatherCodes = {
      0: "Trocken · klar",
      1: "Trocken · überwiegend klar",
      2: "Trocken · teilweise bewölkt",
      3: "Trocken · bedeckt",
      45: "Trocken · neblig",
      48: "Trocken · neblig",
      51: "Leichter Nieselregen",
      53: "Nieselregen",
      55: "Starker Nieselregen",
      56: "Gefrierender Nieselregen",
      57: "Starker gefrierender Nieselregen",
      61: "Leichter Regen",
      63: "Regen",
      65: "Starker Regen",
      66: "Gefrierender Regen",
      67: "Starker gefrierender Regen",
      71: "Leichter Schneefall",
      73: "Schneefall",
      75: "Starker Schneefall",
      77: "Schneegriesel",
      80: "Leichte Regenschauer",
      81: "Regenschauer",
      82: "Starke Regenschauer",
      85: "Leichte Schneeschauer",
      86: "Starke Schneeschauer",
      95: "Gewitter",
      96: "Gewitter mit Hagel",
      99: "Starkes Gewitter mit Hagel"
    };

    function updateClock() {
      const now = new Date();

      document.getElementById("date").textContent =
        new Intl.DateTimeFormat("de-DE", {
          weekday: "long",
          day: "2-digit",
          month: "long",
          year: "numeric",
          timeZone: "Europe/Berlin"
        }).format(now);

      document.getElementById("time").textContent =
        new Intl.DateTimeFormat("de-DE", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Europe/Berlin"
        }).format(now);
    }

    async function loadWeather() {
      const temperatureElement = document.getElementById("temp");
      const conditionElement = document.getElementById("condition");

      const url =
        "https://api.open-meteo.com/v1/forecast" +
        "?latitude=53.5511" +
        "&longitude=9.9937" +
        "&current_weather=true" +
        "&timezone=Europe%2FBerlin";

      try {
        const response = await fetch(url, {
          cache: "no-store"
        });

        if (!response.ok) {
          throw new Error("HTTP-Fehler: " + response.status);
        }

        const data = await response.json();
        const weather = data.current_weather;

        if (!weather) {
          throw new Error("Keine aktuellen Wetterdaten vorhanden");
        }

        temperatureElement.textContent =
          Math.round(weather.temperature) + " °C";

        conditionElement.textContent =
          weatherCodes[weather.weathercode] ?? "Wetterlage unbekannt";

      } catch (error) {
        console.error("Robin-OS-Wetterfehler:", error);

        temperatureElement.textContent = "-- °C";
        conditionElement.textContent =
          "Wetterdaten konnten nicht geladen werden";
      }
    }

    updateClock();
    loadWeather();

    setInterval(updateClock, 1000);
    setInterval(loadWeather, 10 * 60 * 1000);