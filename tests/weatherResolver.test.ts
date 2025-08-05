import weatherResolver from '../src/resolvers/weatherResolver';
import axios from 'axios';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('Weather Resolver', () => {
  it('returns current weather forecast for a given city', async () => {
    // Mock geocoding response
    mockedAxios.get.mockImplementationOnce(() =>
      Promise.resolve({
        data: {
          results: [
            {
              latitude: 51.5074,
              longitude: -0.1278
            }
          ]
        }
      })
    );

    // Mock weather forecast response
    mockedAxios.get.mockImplementationOnce(() =>
      Promise.resolve({
        data: {
          current_weather: {
            temperature: 18.5,
            weathercode: 1,
            windspeed: 10.0,
            time: '2025-08-05T10:00'
          }
        }
      })
    );

    const result = await weatherResolver.weatherForecast({}, { city: 'London' });

    expect(result).toBeDefined();
    expect(result).toHaveProperty('temperature', 18.5);
    expect(result).toHaveProperty('weathercode', 1);
    expect(result).toHaveProperty('windspeed', 10.0);
    expect(result).toHaveProperty('time', '2025-08-05T10:00');
  });
});
