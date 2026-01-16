import { Sun, Cloud, CloudRain, CloudSnow, Wind, CloudSun } from "lucide-react";

export const mountainLocations = [
  { id: "mont-blanc", name: "Mont Blanc, Alps" },
  { id: "matterhorn", name: "Matterhorn, Alps" },
  { id: "denali", name: "Denali, Alaska" },
  { id: "mount-rainier", name: "Mount Rainier, USA" },
];

export const weatherData: { [key: string]: any[] } = {
  "mont-blanc": [
    { day: "Today", temp: { high: 5, low: -2 }, condition: "Sunny", icon: Sun },
    { day: "Mon", temp: { high: 3, low: -4 }, condition: "Partly Cloudy", icon: CloudSun },
    { day: "Tue", temp: { high: 1, low: -5 }, condition: "Light Snow", icon: CloudSnow },
    { day: "Wed", temp: { high: 0, low: -7 }, condition: "Heavy Snow", icon: CloudSnow },
    { day: "Thu", temp: { high: 4, low: -3 }, condition: "Sunny", icon: Sun },
    { day: "Fri", temp: { high: 2, low: -6 }, condition: "Cloudy", icon: Cloud },
    { day: "Sat", temp: { high: -1, low: -8 }, condition: "Windy", icon: Wind },
  ],
  "matterhorn": [
    { day: "Today", temp: { high: 2, low: -5 }, condition: "Partly Cloudy", icon: CloudSun },
    { day: "Mon", temp: { high: 1, low: -6 }, condition: "Light Rain", icon: CloudRain },
    { day: "Tue", temp: { high: 0, low: -7 }, condition: "Snow Showers", icon: CloudSnow },
    { day: "Wed", temp: { high: -2, low: -9 }, condition: "Heavy Snow", icon: CloudSnow },
    { day: "Thu", temp: { high: 3, low: -4 }, condition: "Sunny", icon: Sun },
    { day: "Fri", temp: { high: 1, low: -5 }, condition: "Cloudy", icon: Cloud },
    { day: "Sat", temp: { high: -3, low: -10 }, condition: "Windy and Cold", icon: Wind },
  ],
  "denali": [
    { day: "Today", temp: { high: -15, low: -25 }, condition: "Clear", icon: Sun },
    { day: "Mon", temp: { high: -18, low: -28 }, condition: "Light Snow", icon: CloudSnow },
    { day: "Tue", temp: { high: -20, low: -30 }, condition: "Blizzard", icon: CloudSnow },
    { day: "Wed", temp: { high: -22, low: -32 }, condition: "Windy", icon: Wind },
    { day: "Thu", temp: { high: -17, low: -27 }, condition: "Partly Cloudy", icon: CloudSun },
    { day: "Fri", temp: { high: -19, low: -29 }, condition: "Heavy Snow", icon: CloudSnow },
    { day: "Sat", temp: { high: -21, low: -31 }, condition: "Clear", icon: Sun },
  ],
  "mount-rainier": [
    { day: "Today", temp: { high: 10, low: 2 }, condition: "Sunny", icon: Sun },
    { day: "Mon", temp: { high: 8, low: 1 }, condition: "Cloudy", icon: Cloud },
    { day: "Tue", temp: { high: 6, low: 0 }, condition: "Rain Showers", icon: CloudRain },
    { day: "Wed", temp: { high: 5, low: -1 }, condition: "Light Snow", icon: CloudSnow },
    { day: "Thu", temp: { high: 9, low: 3 }, condition: "Partly Cloudy", icon: CloudSun },
    { day: "Fri", temp: { high: 7, low: 2 }, condition: "Rain", icon: CloudRain },
    { day: "Sat", temp: { high: 11, low: 4 }, condition: "Sunny", icon: Sun },
  ]
};

export const trails = [
    {
      id: "trail1",
      name: "Skyline Trail Loop",
      difficulty: "Hard",
      length: "5.5 miles",
      elevation: "1,700 ft",
      path: [
        { lat: 46.7866, lng: -121.7359 },
        { lat: 46.7880, lng: -121.7340 },
        { lat: 46.7901, lng: -121.7325 },
        { lat: 46.7915, lng: -121.7350 },
        { lat: 46.7900, lng: -121.7380 },
        { lat: 46.7866, lng: -121.7359 },
      ],
      color: "#D97326", // Burnt Orange
    },
    {
      id: "trail2",
      name: "Nisqually Vista Trail",
      difficulty: "Easy",
      length: "1.2 miles",
      elevation: "200 ft",
      path: [
        { lat: 46.7860, lng: -121.7400 },
        { lat: 46.7850, lng: -121.7420 },
        { lat: 46.7835, lng: -121.7410 },
        { lat: 46.7845, lng: -121.7390 },
        { lat: 46.7860, lng: -121.7400 },
      ],
      color: "#2E5984", // Deep Blue
    },
];

export const pointsOfInterest = [
    { lat: 46.7866, lng: -121.7359, name: "Paradise Inn" },
    { lat: 46.7915, lng: -121.7350, name: "Panorama Point View" },
    { lat: 46.7835, lng: -121.7410, name: "Nisqually Glacier Viewpoint" },
];
