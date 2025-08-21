import { FunnyTagline } from '../types';

export const funnyTaglines: FunnyTagline[] = [
  { text: "Sansar vs. Parking Inspector: The Never-Ending Battle", emoji: "🥊" },
  { text: "Will today be the day? Only time will tell!", emoji: "⏰" },
  { text: "The parking gods are watching... 👀", emoji: "👀" },
  { text: "Another day, another potential fine", emoji: "💸" },
  { text: "Sansar's parking adventures continue", emoji: "🚗" },
  { text: "The saga of the parking spot hunter", emoji: "🔍" },
  { text: "Today's forecast: 50% chance of parking fine", emoji: "🌤️" },
  { text: "Sansar's parking luck tracker", emoji: "🍀" },
  { text: "The daily parking fine lottery", emoji: "🎰" },
  { text: "Sansar's parking fine chronicles", emoji: "📚" },
  { text: "Will he park legally today? Find out!", emoji: "🤔" },
  { text: "The parking inspector's favorite customer", emoji: "👮‍♂️" },
  { text: "Sansar's parking fine collection grows", emoji: "📈" },
  { text: "Another chapter in the parking fine saga", emoji: "📖" },
  { text: "The parking fine prediction machine", emoji: "🔮" }
];

export const getRandomTagline = (): FunnyTagline => {
  const randomIndex = Math.floor(Math.random() * funnyTaglines.length);
  return funnyTaglines[randomIndex];
};
