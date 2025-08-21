import React, { useState } from 'react';
import { FineRecord } from '../types';
import { getRecordForDate } from '../utils/storage';

interface HistoryProps {
  records: FineRecord[];
}

const History: React.FC<HistoryProps> = ({ records }) => {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedRecord, setSelectedRecord] = useState<FineRecord | null>(null);

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
    const record = getRecordForDate(date);
    setSelectedRecord(record);
  };

  const getDateDisplay = (date: string) => {
    const dateObj = new Date(date);
    return dateObj.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getRecordDisplay = (record: FineRecord | null, date: string) => {
    if (!record) {
      return (
        <div className="text-center p-4 bg-blue-100 rounded-xl border-2 border-blue-300">
          <div className="text-2xl mb-2">🏃‍♂️💨</div>
          <div className="text-lg font-fredoka text-blue-700">
            Sansar escaped today!
          </div>
          <div className="text-sm text-blue-600">
            No fine recorded for this date
          </div>
        </div>
      );
    }

    if (record.gotFine) {
      return (
        <div className="text-center p-4 bg-red-100 rounded-xl border-2 border-red-300">
          <div className="text-2xl mb-2">😱 OH NO!</div>
          <div className="text-lg font-fredoka text-red-700">
            Sansar got fined this day! 💸
          </div>
          <div className="text-xl font-baloo font-bold text-red-800">
            Amount: ${record.amount}
          </div>
        </div>
      );
    } else {
      return (
        <div className="text-center p-4 bg-green-100 rounded-xl border-2 border-green-300">
          <div className="text-2xl mb-2">🎉 YAY!</div>
          <div className="text-lg font-fredoka text-green-700">
            Sansar escaped this day! 🏃‍♂️💨
          </div>
        </div>
      );
    }
  };

  // Generate last 30 days for the calendar
  const generateRecentDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      dates.push(date.toISOString().split('T')[0]);
    }
    
    return dates;
  };

  const recentDates = generateRecentDates();

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg">
      <h2 className="text-3xl font-baloo font-bold text-center mb-6 text-gray-800">
        Historical Records 📚
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calendar Section */}
        <div>
          <h3 className="text-xl font-baloo font-bold mb-4 text-gray-700">
            Last 30 Days Calendar 📅
          </h3>
          
          <div className="grid grid-cols-7 gap-2 mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-sm font-fredoka font-bold text-gray-600 p-2">
                {day}
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {recentDates.map((date, index) => {
              const record = getRecordForDate(date);
              const dateObj = new Date(date);
              const dayOfWeek = dateObj.getDay();
              
              // Add empty cells to align with day headers
              if (index === 0 && dayOfWeek > 0) {
                const emptyCells = [];
                for (let i = 0; i < dayOfWeek; i++) {
                  emptyCells.push(<div key={`empty-${i}`} className="h-10"></div>);
                }
                return emptyCells;
              }
              
              const isToday = date === new Date().toISOString().split('T')[0];
              const isSelected = date === selectedDate;
              
              let bgColor = 'bg-gray-100 hover:bg-gray-200';
              if (record?.gotFine) {
                bgColor = 'bg-red-200 hover:bg-red-300';
              } else if (record && !record.gotFine) {
                bgColor = 'bg-green-200 hover:bg-green-300';
              }
              
              if (isToday) {
                bgColor = 'bg-blue-200 hover:bg-blue-300 border-2 border-blue-500';
              }
              
              if (isSelected) {
                bgColor = 'bg-yellow-200 hover:bg-yellow-300 border-2 border-yellow-500';
              }
              
              return (
                <button
                  key={date}
                  onClick={() => handleDateSelect(date)}
                  className={`${bgColor} rounded-lg p-2 text-sm font-fredoka transition-all duration-200 transform hover:scale-105`}
                >
                  <div className="font-bold">
                    {dateObj.getDate()}
                  </div>
                  <div className="text-xs">
                    {record?.gotFine ? '💸' : record ? '✅' : '❓'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Date Details */}
        <div>
          <h3 className="text-xl font-baloo font-bold mb-4 text-gray-700">
            Date Details 📋
          </h3>
          
          {selectedDate ? (
            <div className="space-y-4">
              <div className="text-center p-4 bg-gray-100 rounded-xl">
                <div className="text-lg font-baloo font-bold text-gray-800">
                  {getDateDisplay(selectedDate)}
                </div>
              </div>
              
              {getRecordDisplay(selectedRecord, selectedDate)}
            </div>
          ) : (
            <div className="text-center p-8 bg-gray-100 rounded-xl">
              <div className="text-2xl mb-2">📅</div>
              <div className="text-lg font-fredoka text-gray-600">
                Click on a date to see the details!
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recent Records Summary */}
      <div className="mt-6">
        <h3 className="text-xl font-baloo font-bold mb-4 text-gray-700">
          Recent Activity 📊
        </h3>
        
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {records
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, 10)
            .map((record) => (
              <div
                key={record.date}
                className={`p-3 rounded-lg flex justify-between items-center ${
                  record.gotFine ? 'bg-red-50 border border-red-200' : 'bg-green-50 border border-green-200'
                }`}
              >
                <div className="font-fredoka">
                  {getDateDisplay(record.date)}
                </div>
                <div className="flex items-center space-x-2">
                  <span className={record.gotFine ? 'text-red-600' : 'text-green-600'}>
                    {record.gotFine ? '💸' : '✅'}
                  </span>
                  {record.gotFine && record.amount && (
                    <span className="font-baloo font-bold text-red-600">
                      ${record.amount}
                    </span>
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default History;
