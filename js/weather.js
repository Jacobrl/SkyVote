// Cloud forecast for the Tonight view, from the National Weather Service
// (NWS) API: https://www.weather.gov/documentation/services-web-api
//
// Seattle (47.61, -122.33) is NWS forecast grid SEW 125,68, looked up on
// 2026-12-09 at https://api.weather.gov/points/47.61,-122.33
// The skyCover layer gives the percent of the sky covered by cloud, for
// time ranges like "2026-12-09T21:00:00+00:00/PT2H".
//
// The request sends no cookies. If it fails, the page keeps showing the
// astronomy results without clouds.

const FORECAST_URL = "https://api.weather.gov/gridpoints/SEW/125,68";
const FORECAST_PAGE = "https://forecast.weather.gov/MapClick.php?lat=47.61&lon=-122.33";
const TIMEOUT_MS = 8000;

// NWS sky words by eighths of the sky covered by cloud (NWS Forecast
// Terms: https://www.weather.gov/ppg/forecast_terms). The percent limits
// are our own conversion from eighths.
const SKY_WORDS = [
  { upTo: 12.5, word: "clear" },
  { upTo: 37.5, word: "mostly clear" },
  { upTo: 62.5, word: "partly cloudy" },
  { upTo: 87.5, word: "mostly cloudy" },
  { upTo: 100, word: "cloudy" },
];

// More than 5/8 of the sky covered ("mostly cloudy" or "cloudy") means
// clouds will likely block the view.
const TOO_CLOUDY = 62.5;

function skyWord(percent) {
  return SKY_WORDS.find((s) => percent <= s.upTo).word;
}

// Hours in an ISO 8601 duration such as "PT1H", "PT12H" or "P1DT6H".
function durationHours(text) {
  const m = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?)?$/.exec(text);
  if (!m) return null;
  return Number(m[1] || 0) * 24 + Number(m[2] || 0);
}

// Average cloud cover between two times, weighted by how much of that
// time each forecast value covers. Returns null if the forecast does not
// cover the whole time.
function averageCover(values, start, end) {
  let covered = 0;
  let total = 0;
  for (const v of values) {
    if (v.value === null) continue;
    const [from, length] = v.validTime.split("/");
    const hours = durationHours(length);
    if (hours === null) continue;
    const s = new Date(from).getTime();
    const e = s + hours * HOUR;
    const overlap = Math.min(e, end.getTime()) - Math.max(s, start.getTime());
    if (overlap > 0) {
      covered += overlap;
      total += overlap * v.value;
    }
  }
  const needed = end.getTime() - start.getTime();
  if (needed <= 0 || covered < needed * 0.99) return null;
  return total / covered;
}

async function fetchSkyCover() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(FORECAST_URL, {
      credentials: "omit",
      headers: { Accept: "application/geo+json" },
      signal: controller.signal,
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data.properties && data.properties.skyCover ? data.properties.skyCover.values : null;
  } catch (error) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// Adds the cloud forecast to the Tonight view.
async function addWeather(tonight) {
  const forecast = document.getElementById("forecast");
  if (!tonight || !tonight.night) {
    forecast.textContent = "";
    return;
  }

  forecast.textContent = "Checking the cloud forecast...";
  const values = await fetchSkyCover();
  const nightCover = values && averageCover(values, tonight.night.start, tonight.night.end);
  if (nightCover === null || nightCover === undefined) {
    forecast.textContent = "The cloud forecast is not available right now, so this shows the sky without clouds.";
    return;
  }

  forecast.innerHTML = `Cloud forecast for tonight: ${skyWord(nightCover)}, about ${Math.round(nightCover)}% of the sky.
    From the <a href="${FORECAST_PAGE}">National Weather Service</a>.`;

  // For each planet, check the clouds during its best time to look (or
  // the whole time it is up, if there is no best time).
  const hidden = [];
  tonight.planets.filter((p) => p.up).forEach((planet) => {
    const s = planet.stretches[0];
    const from = planet.hours ? planet.hours.start : s.start;
    const to = planet.hours ? planet.hours.end : planet.stretches[planet.stretches.length - 1].end;
    const cover = averageCover(values, from, to);
    if (cover === null || cover <= TOO_CLOUDY) return;
    if (planet.nakedEye) hidden.push(planet.name);
    const label = document.querySelector(`.row[data-name="${planet.name}"] .best-label`);
    if (label) label.textContent += ", likely cloudy";
  });

  updateSummary(tonight, hidden);
}
