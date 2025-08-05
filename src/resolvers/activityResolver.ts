
import axios from 'axios';

async function getCoordinates(city: string) {
  const response = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
    params: { name: city }
  });
  return response.data.results[0];
}

function rankActivities(temp: number, weatherCode: number) {
  const rankings = [];

  if (temp < 0) {
    rankings.push({ activity: "Skiing", score: 9, reason: "Cold and snowy" });
  } else if (temp > 25) {
    rankings.push({ activity: "Surfing", score: 8, reason: "Hot and likely sunny" });
  }

  if (weatherCode >= 0 && weatherCode <= 3) {
    rankings.push({ activity: "Outdoor Sightseeing", score: 9, reason: "Clear weather" });
  } else {
    rankings.push({ activity: "Indoor sightseeing", score: 7, reason: "Weather less ideal" });
  }

  return rankings;
}

export default {
  activityRanking: async (_: any, args: { city: string }) => {
    const { city } = args;
    const coordinates = await getCoordinates(city);
    const { latitude, longitude } = coordinates;

    const weatherRes = await axios.get('https://api.open-meteo.com/v1/forecast', {
      params: {
        latitude,
        longitude,
        current_weather: true
      }
    });

    const { temperature, weathercode } = weatherRes.data.current_weather;
    return rankActivities(temperature, weathercode);
  }
};
