import React, { useState, useEffect } from 'react';

interface Poem {
  id: number;
  title: string;
  content: string[];
  style: string;
}

const funnyPoems: Poem[] = [
  {
    id: 1,
    title: "The Parking Inspector Blues",
    content: [
      "🎵 Oh Sansar walks down the street so free,",
      "Looking for a spot where his car can be,",
      "But the inspector's lurking behind that tree,",
      "With a ticket book and a cup of tea! ☕",
      "",
      "🎶 Parking fine, parking fine,",
      "Why must you always be mine?",
      "I was only gone for a minute or two,",
      "But now I owe the city's revenue! 💸"
    ],
    style: "Blues Ballad"
  },
  {
    id: 2,
    title: "The Meter Maid Tango",
    content: [
      "💃 Dance with me, oh meter maid,",
      "Around my car you've always stayed,",
      "With your yellow jacket bright,",
      "You appear both day and night!",
      "",
      "🕺 Tango left, tango right,",
      "Another fine, another fright,",
      "My wallet's getting oh so light,",
      "Thanks to you, my parking plight!"
    ],
    style: "Tango Drama"
  },
  {
    id: 3,
    title: "Ode to Expired Meters",
    content: [
      "🎭 Roses are red, violets are blue,",
      "My parking meter expired at two,",
      "I came back at quarter past,",
      "But the fine was written fast!",
      "",
      "🌹 Oh expired meter, you betray me so,",
      "With your flashing red, a warning show,",
      "But I was buying coffee down the block,",
      "Now I'm paying for that caffeine shock! ☕💔"
    ],
    style: "Classical Ode"
  },
  {
    id: 4,
    title: "The Parallel Park Rap",
    content: [
      "🎤 Yo, Sansar's in the house with a parking quest,",
      "Trying to fit his car, doing his best,",
      "But the space is tight, like a puzzle piece,",
      "And the inspector's watching, waiting to feast!",
      "",
      "🎵 Back it up, turn it round,",
      "Bumper to bumper, wheels on the ground,",
      "Success at last! But wait, what's that sound?",
      "It's a ticket printer, making that dreaded sound! 📱💸"
    ],
    style: "Hip-Hop Flow"
  },
  {
    id: 5,
    title: "The Two-Hour Limit Lament",
    content: [
      "🎼 Time flies when you're having fun,",
      "Two hours passed, the deed is done,",
      "Shopping, laughing, lunch with friends,",
      "But parking time limit never bends!",
      "",
      "⏰ Tick tock, tick tock, the meter's call,",
      "Two hours and one minute, that's all it takes to fall,",
      "Into the trap of parking doom,",
      "Another fine to fill the room! 🎫"
    ],
    style: "Melancholic Melody"
  },
  {
    id: 6,
    title: "The Loading Zone Limerick",
    content: [
      "🎪 There once was a driver named Sansar,",
      "Who parked in loading zones from afar,",
      "He said 'Just five minutes!'",
      "But the inspector's in it,",
      "Now his wallet's lighter by far! 💰",
      "",
      "🎭 Loading zones are not for cars,",
      "They're for trucks and moving stars,",
      "But Sansar thought he'd take a chance,",
      "Now he's doing the fine-paying dance! 💃"
    ],
    style: "Limerick Fun"
  },
  {
    id: 7,
    title: "Fine That (Parking Inspector Anthem)",
    content: [
      "🎤 Sansar pulls up to the curb so clean,",
      "Looking for a spot, you know what I mean,",
      "But the inspector's watching from the scene,",
      "With that yellow jacket, looking so mean!",
      "",
      "🎵 Fine that, all on the windshield,",
      "Fine that, make that wallet yield,",
      "Fine that, parking time's expired,",
      "Fine that, now your day's on fire! 🔥",
      "",
      "💸 Twenty minutes late from the coffee shop,",
      "Meter's flashing red, time to stop,",
      "But the ticket's there, sitting on top,",
      "Another fine to make your savings drop!",
      "",
      "🎶 Fine that, all on the windshield,",
      "Fine that, make that wallet yield,",
      "Fine that, loading zone violation,",
      "Fine that, parking citation! 🎫"
    ],
    style: "Urban Beat"
  }
];

const PoemSlideshow: React.FC = () => {
  const [currentPoemIndex, setCurrentPoemIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-advance poems every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentPoemIndex((prevIndex) => (prevIndex + 1) % funnyPoems.length);
        setIsAnimating(false);
      }, 300);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const goToPoem = (index: number) => {
    if (index !== currentPoemIndex) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentPoemIndex(index);
        setIsAnimating(false);
      }, 300);
    }
  };

  const goToPrevious = () => {
    const newIndex = currentPoemIndex === 0 ? funnyPoems.length - 1 : currentPoemIndex - 1;
    goToPoem(newIndex);
  };

  const goToNext = () => {
    const newIndex = (currentPoemIndex + 1) % funnyPoems.length;
    goToPoem(newIndex);
  };

  const currentPoem = funnyPoems[currentPoemIndex];

  return (
    <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-4 md:p-6 shadow-lg mb-6 animate-float">
      {/* Header */}
      <div className="text-center mb-4">
        <h3 className="text-xl md:text-2xl font-baloo font-bold text-gray-800 mb-2">
          🎭 Sansar's Parking Poetry Corner 🎵
        </h3>
        <p className="text-sm text-gray-600 font-fredoka">
          Musical tales of parking woes and meter foes
        </p>
      </div>

      {/* Poem Display */}
      <div className="relative bg-white rounded-xl p-4 md:p-6 shadow-inner min-h-[200px] md:min-h-[250px]">
        <div className={`transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
          {/* Poem Title */}
          <div className="text-center mb-4">
            <h4 className="text-lg md:text-xl font-baloo font-bold text-purple-800 mb-1">
              {currentPoem.title}
            </h4>
            <div className="text-xs md:text-sm text-gray-500 font-fredoka italic">
              {currentPoem.style}
            </div>
          </div>

          {/* Poem Content */}
          <div className="text-center space-y-2">
            {currentPoem.content.map((line, index) => (
              <div 
                key={index} 
                className={`font-fredoka ${
                  line === '' ? 'h-2' : 
                  line.includes('🎵') || line.includes('🎶') || line.includes('🎤') || line.includes('🎼') || line.includes('🎭') || line.includes('🎪') ? 
                  'text-base md:text-lg text-indigo-700 font-bold' : 
                  'text-sm md:text-base text-gray-700'
                }`}
              >
                {line}
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-purple-500 hover:bg-purple-600 text-white p-2 rounded-full transition-all duration-200 hover:scale-110 shadow-lg"
          aria-label="Previous poem"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <button
          onClick={goToNext}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-purple-500 hover:bg-purple-600 text-white p-2 rounded-full transition-all duration-200 hover:scale-110 shadow-lg"
          aria-label="Next poem"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Poem Navigation Dots */}
      <div className="flex justify-center mt-4 space-x-2 flex-wrap">
        {funnyPoems.map((_, index) => (
          <button
            key={index}
            onClick={() => goToPoem(index)}
            className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-200 m-1 ${
              index === currentPoemIndex
                ? 'bg-purple-600 scale-125'
                : 'bg-purple-300 hover:bg-purple-400'
            }`}
            aria-label={`Go to poem ${index + 1}`}
          />
        ))}
      </div>

      {/* Poem Counter */}
      <div className="text-center mt-2">
        <span className="text-gray-500 text-xs md:text-sm font-fredoka">
          Poem {currentPoemIndex + 1} of {funnyPoems.length}
        </span>
      </div>

      {/* Fun Footer */}
      <div className="text-center mt-4 text-xs text-gray-500 font-fredoka">
        🎼 Original compositions inspired by Sansar's daily parking adventures 🚗
      </div>
    </div>
  );
};

export default PoemSlideshow;
