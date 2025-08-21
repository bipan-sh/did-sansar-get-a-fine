import React from 'react';

interface TotalFinesProps {
  totalFines: number;
  totalAmount: number;
}

const TotalFines: React.FC<TotalFinesProps> = ({ totalFines, totalAmount }) => {
  return (
    <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-4 sm:p-6 shadow-lg text-white animate-glow">
      <h3 className="text-xl sm:text-2xl font-baloo font-bold text-center mb-4">
        Total Fines Paid So Far 💸
      </h3>
      
      <div className="grid grid-cols-2 gap-3 sm:gap-4 text-center">
        <div className="bg-white bg-opacity-20 rounded-xl p-3 sm:p-4 backdrop-blur-sm transform hover:scale-105 transition-all duration-300">
          <div className="text-2xl sm:text-4xl font-baloo font-bold mb-2 animate-pulse">
            {totalFines}
          </div>
          <div className="text-xs sm:text-sm font-fredoka">
            Total Fines
          </div>
        </div>
        
        <div className="bg-white bg-opacity-20 rounded-xl p-3 sm:p-4 backdrop-blur-sm transform hover:scale-105 transition-all duration-300">
          <div className="text-2xl sm:text-4xl font-baloo font-bold mb-2 animate-pulse" style={{animationDelay: '0.5s'}}>
            ${totalAmount.toLocaleString()}
          </div>
          <div className="text-xs sm:text-sm font-fredoka">
            Total Amount
          </div>
        </div>
      </div>
      
      <div className="mt-4 text-center">
        <div className="text-sm font-fredoka opacity-90">
          {totalFines === 0 ? (
            "Sansar is still clean! 🎉"
          ) : totalFines === 1 ? (
            "First fine! The beginning of a collection 😅"
          ) : totalFines < 5 ? (
            "Building up quite a collection! 📈"
          ) : totalFines < 10 ? (
            "Sansar's parking fine museum is growing! 🏛️"
          ) : (
            "Sansar is a parking fine connoisseur! 👑"
          )}
        </div>
      </div>
    </div>
  );
};

export default TotalFines;
