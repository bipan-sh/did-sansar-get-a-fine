import { FineRecord, AppState } from '../types';

const STORAGE_KEY = 'sansar-parking-fines';

export const getStoredData = (): AppState => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error reading from localStorage:', error);
  }
  
  return {
    records: [],
    totalFines: 0,
    totalAmount: 0
  };
};

export const saveData = (data: AppState): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const addFineRecord = (record: FineRecord): AppState => {
  const currentData = getStoredData();
  const existingIndex = currentData.records.findIndex(r => r.date === record.date);
  
  let newRecords: FineRecord[];
  if (existingIndex >= 0) {
    // Update existing record
    newRecords = [...currentData.records];
    newRecords[existingIndex] = record;
  } else {
    // Add new record
    newRecords = [...currentData.records, record];
  }
  
  const totalFines = newRecords.filter(r => r.gotFine).length;
  const totalAmount = newRecords
    .filter(r => r.gotFine && r.amount)
    .reduce((sum, r) => sum + (r.amount || 0), 0);
  
  const newData: AppState = {
    records: newRecords,
    totalFines,
    totalAmount
  };
  
  saveData(newData);
  return newData;
};

export const getRecordForDate = (date: string): FineRecord | null => {
  const data = getStoredData();
  return data.records.find(r => r.date === date) || null;
};

export const calculateProbability = (): number => {
  const data = getStoredData();
  if (data.records.length === 0) {
    return Math.random() * 0.3 + 0.1; // Random probability between 10-40%
  }
  
  const recentRecords = data.records
    .filter(r => {
      const recordDate = new Date(r.date);
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      return recordDate >= thirtyDaysAgo;
    });
  
  if (recentRecords.length === 0) {
    return Math.random() * 0.3 + 0.1;
  }
  
  const finesInLast30Days = recentRecords.filter(r => r.gotFine).length;
  return finesInLast30Days / recentRecords.length;
};
