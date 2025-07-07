import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { FinancialHealthContext } from '../context/FinancialHealthProvider';
import { AntDesign, MaterialIcons } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

const EmergencyFundCalculatorScreen = () => {
  const { saveFinancialRecord } = useContext(FinancialHealthContext);
  const [income, setIncome] = useState('');
  const [expenses, setExpenses] = useState('');
  const [months, setMonths] = useState('');
  const [result, setResult] = useState(null);

  const calculateEmergencyFund = () => {
    if (!income || !expenses || !months || isNaN(income) || isNaN(expenses) || isNaN(months)) {
      Alert.alert('Invalid Input', 'Please enter valid numeric values.');
      return;
    }

    const fund = (parseFloat(expenses) * parseFloat(months)).toFixed(2);
    setResult(fund);

    saveFinancialRecord({
      income: parseFloat(income),
      expenses: parseFloat(expenses),
      months: parseInt(months, 10),
      fund: parseFloat(fund),
    });

    setIncome('');
    setExpenses('');
    setMonths('');
  };

  return (
    <LinearGradient 
      colors={['#abc3ed', '#0057f2', '#abc3ed']}
      style={styles.container}>
      <SafeAreaView style={{flex: 1, padding: 20,}}>
      <Text style={styles.title}>Emergency Fund Calculator</Text>

      <View style={styles.inputContainer}>
        <AntDesign name="wallet" size={24} color="#008000" />
        <TextInput
          style={styles.input}
          placeholder="Enter your monthly income"
          keyboardType="numeric"
          value={income}
          onChangeText={setIncome}
        />
      </View>

      <View style={styles.inputContainer}>
        <MaterialIcons name="money-off" size={24} color="#FF4500" />
        <TextInput
          style={styles.input}
          placeholder="Enter your monthly expenses"
          keyboardType="numeric"
          value={expenses}
          onChangeText={setExpenses}
        />
      </View>

      <View style={styles.inputContainer}>
        <AntDesign name="calendar" size={24} color="#1E90FF" />
        <TextInput
          style={styles.input}
          placeholder="Enter number of months"
          keyboardType="numeric"
          value={months}
          onChangeText={setMonths}
        />
      </View>

      <TouchableOpacity style={styles.calculateButton} onPress={calculateEmergencyFund}>
        <AntDesign name="calculator" size={24} color="black" style={styles.buttonIcon} />
        <Text style={styles.calculateButtonText}>Calculate</Text>
      </TouchableOpacity>

      {result && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>💰 You need to save:</Text>
          <Text style={styles.resultAmount}>${result}</Text>
        </View>
      )}
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF3F0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 60,
    paddingHorizontal: 15,
    marginBottom: 15,
    borderColor: '#abc3ed',
    borderWidth: 1.5,
    paddingVertical: 10,
    shadowColor: '#B22222',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  input: {
    flex: 1,
    fontSize: 16,
    marginLeft: 10,
    color: '#000',
  },
  calculateButton: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 15,
    borderRadius: 60,
    borderColor: '#0057f2',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    shadowColor: '#B22222',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  buttonIcon: {
    marginRight: 10,
  },
  calculateButtonText: {
    color: '#8B0000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultContainer: {
    backgroundColor: '#fff',
    borderRadius: 60,
    padding: 15,
    marginTop: 40,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#0057f2',
    shadowColor: '#0057f2',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  resultText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#B22222',
  },
  resultAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#008000',
    marginTop: 5,
  },
});

export default EmergencyFundCalculatorScreen;
