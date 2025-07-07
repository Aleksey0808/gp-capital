import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Switch,
} from 'react-native';
import { FinancialHealthContext } from '../context/FinancialHealthProvider';
import { AntDesign, MaterialIcons } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

const SavingsDebtScreen = () => {
  const { financialData, saveFinancialRecord } = useContext(FinancialHealthContext);
  const [amount, setAmount] = useState('');
  const [isIncome, setIsIncome] = useState(true);
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    updateFilteredData();
  }, [isIncome, financialData]);

  const handleSave = () => {
    if (!amount || isNaN(amount)) {
      return;
    }

    const record = {
      [isIncome ? 'income' : 'expense']: parseFloat(amount),
      date: new Date().toISOString(),
    };

    saveFinancialRecord(record);
    setAmount('');
  };

  const updateFilteredData = () => {
    setFilteredData(
      financialData.filter((record) =>
        isIncome ? record.income !== undefined : record.expense !== undefined
      )
    );
  };

  const toggleSwitch = () => {
    setIsIncome((prev) => !prev);
  };

  const renderItem = ({ item }) => (
    <View style={styles.recordItem}>
      <Text style={styles.recordText}>
        {isIncome ? '💰 Income' : '💸 Expense'}: <Text style={styles.boldText}>${(item.income || item.expense).toFixed(2)}</Text>
      </Text>
      <Text style={styles.recordDate}>
        📅 Date: {new Date(item.date).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })}
      </Text>
    </View>
  );

  return (
    <LinearGradient colors={['#abc3ed', '#0057f2', '#abc3ed']} style={styles.container}>
      <SafeAreaView style={{ flex: 1, padding: 20, }}>
        <Text style={styles.header}>Income & Expenses</Text>

        <View style={styles.toggleContainer}>
          <Text style={styles.toggleLabel}>Track {isIncome ? 'Income' : 'Expenses'}</Text>
          <Switch
            trackColor={{ false: '#FF4500', true: '#00FA9A' }}
            thumbColor={isIncome ? '#FFD700' : '#8B0000'}
            onValueChange={toggleSwitch}
            value={isIncome}
          />
        </View>

        <View style={styles.inputContainer}>
          <AntDesign name={isIncome ? 'pluscircle' : 'minuscircle'} size={24} color={isIncome ? '#FFD700' : '#FF4500'} />
          <TextInput
            style={styles.input}
            placeholder={`Enter ${isIncome ? 'Income' : 'Expense'} Amount`}
            placeholderTextColor="#FFF"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
          />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <AntDesign name="checkcircle" size={24} color="#8B0000" style={styles.buttonIcon} />
          <Text style={styles.saveButtonText}>Save</Text>
        </TouchableOpacity>

        <Text style={styles.subHeader}>Recorded {isIncome ? 'Incomes' : 'Expenses'}</Text>

        <FlatList
          data={filteredData}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={<Text style={styles.emptyText}>No records yet.</Text>}
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 20,
    textAlign: 'center',
  },
  subHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 20,
    marginBottom: 10,
    textAlign: 'center',
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  toggleLabel: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: 'bold',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    borderColor: '#FFF',
    borderWidth: 1.5,
    paddingVertical: 10,
    shadowColor: '#FFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  input: {
    flex: 1,
    fontSize: 16,
    marginLeft: 10,
    color: '#FFF',
  },
  saveButton: {
    flexDirection: 'row',
    backgroundColor: '#FFD700',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  buttonIcon: {
    marginRight: 10,
  },
  saveButtonText: {
    color: '#8B0000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  listContainer: {
    paddingBottom: 100,
  },
  recordItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderColor: '#FFF',
    borderWidth: 1.5,
  },
  recordText: {
    fontSize: 16,
    color: '#FFF',
  },
  recordDate: {
    fontSize: 14,
    color: '#FFF',
  },
  boldText: {
    fontWeight: 'bold',
    color: '#FFD700',
  },
  emptyText: {
    fontSize: 16,
    color: '#FFF',
    textAlign: 'center',
    marginTop: 20,
  },
});

export default SavingsDebtScreen;