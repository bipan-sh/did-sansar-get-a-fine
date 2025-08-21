import React, { useState } from 'react';
import { FineRecord } from '../types';
import { addFineRecord } from '../utils/storage';

interface TodayResultProps {
  onResultSubmit: (data: { totalFines: number; totalAmount: number }) => void;
  todayRecord: FineRecord | null;
}

const TodayResult: React.FC<TodayResultProps> = ({ onResultSubmit, todayRecord }) => {
  const [fineAmount, setFineAmount] = useState<string>('');
  const [isAnimating, setIsAnimating] = useState<string>('');
  const [showAmountInput, setShowAmountInput] = useState<boolean>(false);

  const today = new Date().toISOString().split('T')[0];

  const handleResult = async (gotFine: boolean) => {
    setIsAnimating(gotFine ? 'yes' : 'no');
    
    if (gotFine) {
      setShowAmountInput(true);
    } else {
      // Save NO result immediately
      const record: FineRecord = {
        date: today,
        gotFine: false,
        timestamp: Date.now()
      };
      
      const newData = addFineRecord(record);
      onResultSubmit({ totalFines: newData.totalFines, totalAmount: newData.totalAmount });
      
      setTimeout(() => setIsAnimating(''), 1000);
    }
  };

  const handleAmountSubmit = () => {
    const amount = parseFloat(fineAmount);
    if (isNaN(amount) || amount <= 0) {
      alert('Please enter a valid fine amount! 💸');
      return;
    }

    const record: FineRecord = {
      date: today,
      gotFine: true,
      amount: amount,
      timestamp: Date.now()
    };

    const newData = addFineRecord(record);
    onResultSubmit({ totalFines: newData.totalFines, totalAmount: newData.totalAmount });
    
    setShowAmountInput(false);
    setFineAmount('');
    setTimeout(() => setIsAnimating(''), 1000);
  };

  const getResultMessage = () => {
    if (!todayRecord) return null;
    
    if (todayRecord.gotFine) {
      return (
        <div className="text-center p-4 bg-red-100 rounded-xl border-2 border-red-300">
          <div className="text-2xl mb-2">😱 OH NO!</div>
          <div className="text-lg font-fredoka text-red-700">
            Sansar got fined today! 💸
          </div>
          <div className="text-xl font-baloo font-bold text-red-800">
            Amount: ${todayRecord.amount}
          </div>
        </div>
      );
    } else {
      return (
        <div className="text-center p-4 bg-green-100 rounded-xl border-2 border-green-300">
          <div className="text-2xl mb-2">🎉 YAY!</div>
          <div className="text-lg font-fredoka text-green-700">
            Sansar escaped today! 🏃‍♂️💨
          </div>
        </div>
      );
    }
  };

  return (
    <div className="card-playful rounded-2xl p-4 sm:p-6 md:p-8">
      <h2 className="text-2xl sm:text-3xl font-baloo font-bold text-center mb-4 md:mb-6 text-gray-800">
        Did Sansar Get a Parking Fine Today? 🚗
      </h2>

      {todayRecord ? (
        getResultMessage()
      ) : (
        <>
          {!showAmountInput ? (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="text-lg font-fredoka text-gray-600 mb-4">
                  Click the button to record today's result! 📝
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                <button
                  onClick={() => handleResult(true)}
                  className={`bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-baloo font-bold text-xl sm:text-2xl py-4 sm:py-6 px-6 sm:px-8 rounded-2xl shadow-lg transform transition-all duration-300 animate-pulse ${
                    isAnimating === 'yes' ? 'animate-shake scale-110' : 'hover:scale-105 hover:shadow-2xl'
                  }`}
                >
                  YES 😱
                </button>
                
                <button
                  onClick={() => handleResult(false)}
                  className={`bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-baloo font-bold text-xl sm:text-2xl py-4 sm:py-6 px-6 sm:px-8 rounded-2xl shadow-lg transform transition-all duration-300 animate-pulse ${
                    isAnimating === 'no' ? 'animate-shake scale-110' : 'hover:scale-105 hover:shadow-2xl'
                  }`}
                  style={{animationDelay: '0.5s'}}
                >
                  NO 🎉
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-xl font-fredoka text-red-600 mb-4">
                  😱 Oh no! How much was the fine? 💸
                </div>
              </div>
              
              <div className="flex flex-col items-center space-y-4">
                <div className="relative">
                  <span className="absolute left-3 top-half translate-y-neg-half text-gray-500 text-xl">
                    $
                  </span>
                  <input
                    type="number"
                    value={fineAmount}
                    onChange={(e) => setFineAmount(e.target.value)}
                    placeholder="120"
                    className="w-48 pl-8 pr-4 py-3 text-xl font-baloo text-center border-2 border-red-300 rounded-xl focus:outline-none focus:border-red-500"
                    autoFocus
                  />
                </div>
                
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                  <button
                    onClick={handleAmountSubmit}
                    className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-baloo font-bold text-base sm:text-lg py-3 px-6 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300 animate-bounce"
                  >
                    Save Fine 💸
                  </button>
                  
                  <button
                    onClick={() => setShowAmountInput(false)}
                    className="bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-baloo font-bold text-base sm:text-lg py-3 px-6 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300"
                  >
                    Cancel ❌
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TodayResult;
