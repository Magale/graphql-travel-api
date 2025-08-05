
import { gql } from 'apollo-server';

const typeDefs = gql`
  type City {
    name: String!
    country: String!
  }

  type Weather {
    temperature: Float
    windspeed: Float
    weathercode: Int
  }

  type ActivityRanking {
    activity: String!
    score: Int!
    reason: String!
  }

  type Query {
    citySuggestions(input: String!): [City!]!
    weatherForecast(city: String!): Weather
    activityRanking(city: String!): [ActivityRanking!]!
  }
`;

export default typeDefs;
