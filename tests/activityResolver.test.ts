import activityResolver from '../src/resolvers/activityResolver';
import axios from 'axios';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('Activity Resolver', () => {
  it('returns ranked activities based on weather for a given city', async () => {
    // Mock geocoding response
    mockedAxios.get.mockImplementationOnce(() =>
      Promise.resolve({
        data: {
          results: [
            {
              latitude: 40.7128,
              longitude: -74.0060
            }
          ]
        }
      })
    );

    // Mock weather API response
    mockedAxios.get.mockImplementationOnce(() =>
      Promise.resolve({
        data: {
          current_weather: {
            temperature: 28,
            weathercode: 1
          }
        }
      })
    );

    const result = await activityResolver.activityRanking({}, { city: 'New York' });

    expect(result).toBeDefined();
    expect(Array.isArray(result)).toBe(true);

    // Should include Surfing and Outdoor Sightseeing based on logic
    const activities = result.map(r => r.activity);
    expect(activities).toContain('Surfing');
    expect(activities).toContain('Outdoor Sightseeing');
  });
});
