import React, { useState, useEffect } from 'react';
import { getStoredData, calculateProbability } from './utils/storage';
import { getRandomTagline } from './utils/funnyTaglines';
import { AppState, FunnyTagline } from './types';
import TodayResult from './components/TodayResult';
import History from './components/History';
import FineProbability from './components/FineProbability';
import TotalFines from './components/TotalFines';
import ImageSlideshow from './components/ImageSlideshow';
import PoemSlideshow from './components/PoemSlideshow';
import './App.css';

function App() {
  const [appState, setAppState] = useState<AppState>({
    records: [],
    totalFines: 0,
    totalAmount: 0
  });
  const [currentTagline, setCurrentTagline] = useState<FunnyTagline>({ text: '', emoji: '' });
  const [probability, setProbability] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'today' | 'history'>('today');

  useEffect(() => {
    // Load data from localStorage
    const data = getStoredData();
    setAppState(data);
    
    // Set random tagline
    setCurrentTagline(getRandomTagline());
    
    // Calculate probability
    setProbability(calculateProbability());
  }, []);

  const handleResultSubmit = (data: { totalFines: number; totalAmount: number }) => {
    setAppState(prev => ({
      ...prev,
      totalFines: data.totalFines,
      totalAmount: data.totalAmount
    }));
    
    // Recalculate probability
    setProbability(calculateProbability());
  };

  const todayRecord = appState.records.find(
    record => record.date === new Date().toISOString().split('T')[0]
  ) || null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600">
      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-20 h-20 bg-white bg-opacity-10 rounded-full animate-float"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-white bg-opacity-10 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-20 w-12 h-12 bg-white bg-opacity-10 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-40 right-10 w-24 h-24 bg-white bg-opacity-10 rounded-full animate-float" style={{animationDelay: '0.5s'}}></div>
      </div>
      
      <div className="container mx-auto px-4 py-6 md:py-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-6 md:mb-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-baloo font-bold text-white mb-4 drop-shadow-lg animate-glow">
            Did Sansar Get a Parking Fine Today? 🚗
          </h1>
          
          <div className="text-lg sm:text-xl md:text-2xl font-fredoka text-white opacity-90 mb-6">
            {currentTagline.emoji} {currentTagline.text}
          </div>
          
          {/* Tab Navigation */}
          <div className="flex justify-center space-x-3 md:space-x-4 mb-6">
            <button
              onClick={() => setActiveTab('today')}
              className={`px-4 py-3 sm:px-6 sm:py-3 rounded-2xl font-baloo font-bold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 animate-bounce ${
                activeTab === 'today'
                  ? 'bg-white text-purple-600 shadow-lg animate-pulse'
                  : 'glass-button text-white'
              }`}
            >
              Today 📅
            </button>
            
            <button
              onClick={() => setActiveTab('history')}
              className={`px-4 py-3 sm:px-6 sm:py-3 rounded-2xl font-baloo font-bold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 animate-bounce ${
                activeTab === 'history'
                  ? 'bg-white text-purple-600 shadow-lg animate-pulse'
                  : 'glass-button text-white'
              }`}
              style={{animationDelay: '0.2s'}}
            >
              History 📚
            </button>
          </div>
        </div>

        {/* Poem Slideshow */}
        <PoemSlideshow />

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {/* Left Column - Today's Result and Probability OR History */}
          <div className="md:col-span-2 space-y-4 md:space-y-6">
            {activeTab === 'today' ? (
              <>
                <div className="animate-float">
                  <TodayResult
                    onResultSubmit={handleResultSubmit}
                    todayRecord={todayRecord}
                  />
                </div>
                
                <div className="animate-float" style={{animationDelay: '0.5s'}}>
                  <FineProbability probability={probability} />
                </div>
              </>
            ) : (
              <div className="animate-float">
                <History records={appState.records} />
              </div>
            )}
          </div>

          {/* Right Column - Always visible sidebar */}
          <div className="space-y-4 md:space-y-6">
            <div className="animate-float" style={{animationDelay: '1s'}}>
              <TotalFines
                totalFines={appState.totalFines}
                totalAmount={appState.totalAmount}
              />
            </div>
            
            {/* Fun Stats */}
            <div className="card-playful rounded-2xl p-4 md:p-6 animate-float" style={{animationDelay: '1.5s'}}>
              <h3 className="text-xl md:text-2xl font-baloo font-bold text-center mb-4 text-gray-800">
                Fun Stats 📊
              </h3>
              
              <div className="space-y-4">
                <div className="text-center p-3 bg-yellow-100 rounded-xl">
                  <div className="text-lg font-baloo font-bold text-yellow-800">
                    {appState.records.length}
                  </div>
                  <div className="text-sm font-fredoka text-yellow-700">
                    Days Tracked
                  </div>
                </div>
                
                <div className="text-center p-3 bg-blue-100 rounded-xl">
                  <div className="text-lg font-baloo font-bold text-blue-800">
                    {appState.records.length > 0 
                      ? Math.round((appState.totalFines / appState.records.length) * 100)
                      : 0}%
                  </div>
                  <div className="text-sm font-fredoka text-blue-700">
                    Fine Rate
                  </div>
                </div>
                
                <div className="text-center p-3 bg-green-100 rounded-xl">
                  <div className="text-lg font-baloo font-bold text-green-800">
                    {appState.records.length - appState.totalFines}
                  </div>
                  <div className="text-sm font-fredoka text-green-700">
                    Days Escaped
                  </div>
                </div>
              </div>
            </div>
            
            {/* Motivational Message */}
            <div className="bg-gradient-to-r from-pink-400 to-red-400 rounded-2xl p-4 md:p-6 shadow-lg text-white text-center animate-float animate-glow" style={{animationDelay: '2s'}}>
              <div className="text-2xl mb-2 animate-bounce">💪</div>
              <div className="text-base md:text-lg font-baloo font-bold mb-2">
                Keep Going, Sansar!
              </div>
              <div className="text-sm font-fredoka opacity-90">
                {appState.totalFines === 0 
                  ? "You're doing great! Keep it up! 🎉"
                  : appState.totalFines < 3
                  ? "A few fines won't stop you! 💪"
                  : "You're building character! 😅"
                }
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-white opacity-75">
          <div className="font-fredoka text-sm">
            Made with ❤️ for Sansar's parking adventures
          </div>
          <div className="text-xs mt-2">
            🚗💸😅
          </div>
        </div>
      </div>

      {/* Image Slideshow Banner */}
      <ImageSlideshow />
    </div>
  );
}

export default App;
