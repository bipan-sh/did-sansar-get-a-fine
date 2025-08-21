import React from 'react';

interface FineProbabilityProps {
  probability: number;
}

const FineProbability: React.FC<FineProbabilityProps> = ({ probability }) => {
  const percentage = Math.round(probability * 100);
  
  const getProbabilityColor = (prob: number) => {
    if (prob < 0.3) return 'text-green-600';
    if (prob < 0.6) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getProbabilityEmoji = (prob: number) => {
    if (prob < 0.3) return '😌';
    if (prob < 0.6) return '😅';
    return '😱';
  };

  const getProbabilityMessage = (prob: number) => {
    if (prob < 0.3) return "Looking good! Sansar might escape today!";
    if (prob < 0.6) return "Hmm... could go either way!";
    return "Uh oh! The parking inspector is probably lurking!";
  };

  return (
    <div className="card-playful rounded-2xl p-4 sm:p-6">
      <h3 className="text-xl sm:text-2xl font-baloo font-bold text-center mb-4 text-gray-800">
        Today's Fine Probability {getProbabilityEmoji(probability)}
      </h3>
      
      <div className="text-center mb-4">
        <div className={`text-4xl sm:text-6xl font-baloo font-bold ${getProbabilityColor(probability)} mb-2 animate-pulse`}>
          {percentage}%
        </div>
        <div className="text-base sm:text-lg text-gray-600 font-fredoka">
          {getProbabilityMessage(probability)}
        </div>
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
        <div 
          className={`h-4 rounded-full transition-all duration-1000 ease-out ${
            probability < 0.3 ? 'bg-green-500' : 
            probability < 0.6 ? 'bg-yellow-500' : 'bg-red-500'
          }`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      
      <div className="text-sm text-gray-500 text-center font-fredoka">
        Based on recent parking history 📊
      </div>
    </div>
  );
};

export default FineProbability;
