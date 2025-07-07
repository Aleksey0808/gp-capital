import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const FinancialHealthContext = createContext();

const FinancialHealthProvider = ({ children }) => {
  const [financialData, setFinancialData] = useState([]);
  const [currentRecord, setCurrentRecord] = useState({
    expense: null,
    income: null,
    debt: null,
    savings: null,
  });
  const [goals, setGoals] = useState([]);
  const [userProfile, setUserProfile] = useState({
    monthlyIncome: null,
    monthlyExpenses: null,
    savingsGoal: null,
    debtReductionGoal: null,
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const storedFinancialData = await AsyncStorage.getItem('financialData');
        const storedGoals = await AsyncStorage.getItem('financialGoals');
        const storedProfile = await AsyncStorage.getItem('userProfile');

        if (storedFinancialData) setFinancialData(JSON.parse(storedFinancialData));
        if (storedGoals) setGoals(JSON.parse(storedGoals));
        if (storedProfile) setUserProfile(JSON.parse(storedProfile));
      } catch (error) {
        console.error('Error loading data from AsyncStorage:', error);
      }
    };

    loadData();
  }, []);

  const saveFinancialRecord = async (record) => {
    try {
      const updatedData = [...financialData, { ...record, date: new Date().toISOString() }];
      setFinancialData(updatedData);
      await AsyncStorage.setItem('financialData', JSON.stringify(updatedData));
      resetCurrentRecord();
    } catch (error) {
      console.error('Error saving financial record to AsyncStorage:', error);
    }
  };

  const deleteFinancialRecord = async (recordDate) => {
    try {
      const updatedData = financialData.filter((record) => record.date !== recordDate);
      setFinancialData(updatedData);
      await AsyncStorage.setItem('financialData', JSON.stringify(updatedData));
    } catch (error) {
      console.error('Error deleting financial record:', error);
    }
  };

  const resetCurrentRecord = () => {
    setCurrentRecord({ expense: null, income: null, debt: null, savings: null });
  };

  const updateUserProfile = async (newProfile) => {
    try {
      const updatedProfile = { ...userProfile, ...newProfile };
      setUserProfile(updatedProfile);
      await AsyncStorage.setItem('userProfile', JSON.stringify(updatedProfile));
    } catch (error) {
      console.error('Error updating user profile:', error);
    }
  };

  const setGoal = async (goal) => {
    try {
      const newGoal = { ...goal, id: Date.now(), progress: 0 };
      const updatedGoals = [...goals, newGoal];
      setGoals(updatedGoals);
      await AsyncStorage.setItem('financialGoals', JSON.stringify(updatedGoals));
    } catch (error) {
      console.error('Error saving goal to AsyncStorage:', error);
    }
  };

  const updateGoalProgress = async (goalId, additionalProgress) => {
    try {
      const updatedGoals = goals.map((goal) =>
        goal.id === goalId
          ? {
              ...goal,
              progress: Math.min(goal.progress + additionalProgress, goal.target), // Добавляем к текущему прогрессу
            }
          : goal
      );
      setGoals(updatedGoals);
      await AsyncStorage.setItem('financialGoals', JSON.stringify(updatedGoals));
    } catch (error) {
      console.error('Error updating goal progress:', error);
    }
  };
  
  const deleteGoal = async (goalId) => {
    try {
      const updatedGoals = goals.filter((goal) => goal.id !== goalId);
      setGoals(updatedGoals);
      await AsyncStorage.setItem('financialGoals', JSON.stringify(updatedGoals));
    } catch (error) {
      console.error('Error deleting goal:', error);
    }
  };

  const calculateEmergencyFund = (months = 3) => {
    const monthlyExpenses = userProfile.monthlyExpenses || 0;
    return (monthlyExpenses * months).toFixed(2);
  };

  return (
    <FinancialHealthContext.Provider
      value={{
        financialData,
        currentRecord,
        saveFinancialRecord,
        deleteFinancialRecord,
        resetCurrentRecord,
        goals,
        setGoal,
        updateGoalProgress,
        deleteGoal,
        userProfile,
        updateUserProfile,
        calculateEmergencyFund,
      }}
    >
      {children}
    </FinancialHealthContext.Provider>
  );
};

export default FinancialHealthProvider;
