
import axios from 'axios';

async function getCoordinates(city: string) {
  const response = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
    params: { name: city }
  });
  return response.data.results[0];
}

export default {
  weatherForecast: async (_: any, args: { city: string }) => {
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

    return weatherRes.data.current_weather;
  }
};
