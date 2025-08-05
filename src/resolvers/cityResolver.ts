
const cities = [
  { name: "Cape Town", country: "South Africa" },
  { name: "Cairo", country: "Egypt" },
  { name: "Calgary", country: "Canada" },
  { name: "Canberra", country: "Australia" },
  { name: "Casablanca", country: "Morocco" }
];

export default {
  citySuggestions: async (_: any, args: { input: string }) => {
    const input = args.input.toLowerCase();
    return cities.filter(city =>
      city.name.toLowerCase().includes(input)
    );
  }
};
