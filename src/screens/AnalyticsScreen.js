import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  StyleSheet,
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { FinancialHealthContext } from '../context/FinancialHealthProvider';
import LinearGradient from 'react-native-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const AnalyticsScreen = () => {
  const { financialData } = useContext(FinancialHealthContext);
  const [selectedCategory, setSelectedCategory] = useState('income');
  console.log('financialData', financialData)

  const categories = [
    { label: 'Income', value: 'income', icon: 'attach-money' },
    { label: 'Expenses', value: 'expense', icon: 'money-off' },
  ];

  const calculateSummary = () => {
    const totalIncome = financialData
      .filter((record) => typeof record.income === 'number')
      .reduce((sum, record) => sum + record.income, 0);

    const totalExpenses = financialData
      .filter((record) => typeof record.expenses === 'number')
      .reduce((sum, record) => sum + record.expenses, 0);

    return { totalIncome, totalExpenses };
  };

  const { totalIncome, totalExpenses } = calculateSummary();

  const getCategoryData = (category) => {
    return financialData
      .filter((record) => typeof record[category] === 'number')
      .map((record) => ({
        date: new Date(record.date).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        }),
        value: record[category],
      }));
  };

  const selectedData = getCategoryData(selectedCategory);
  const chartData = {
    labels: selectedData.map((item) => item.date),
    datasets: [
      {
        data: selectedData.map((item) => item.value),
        color: (opacity = 1) => `rgba(255, 69, 0, ${opacity})`, // 🔥 Темно-красный график
        strokeWidth: 2,
      },
    ],
  };

  return (
    <LinearGradient 
      colors={['#abc3ed', '#0057f2', '#abc3ed']} 
      style={styles.container}>
      <SafeAreaView style={{flex: 1, padding: 20}}>
      <Text style={styles.header}>Financial Analytics</Text>

      <View style={styles.categoryContainer}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.value}
            style={[
              styles.categoryButton,
              selectedCategory === cat.value && styles.categoryButtonActive,
            ]}
            onPress={() => setSelectedCategory(cat.value)}
          >
            <MaterialIcons
              name={cat.icon}
              size={20}
              color={selectedCategory === cat.value ? '#8B0000' : '#FFF'} 
            />
            <Text
              style={
                selectedCategory === cat.value
                  ? styles.categoryTextActive
                  : styles.categoryText
              }
            >
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {selectedData.length > 0 ? (
        <LineChart
          data={chartData}
          width={Dimensions.get('window').width - 40}
          height={220}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
        />
      ) : (
        <Text style={styles.noDataText}>No data available for {selectedCategory}.</Text>
      )}

      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          💰 Total Income: <Text style={styles.boldText}>${totalIncome || 'N/A'}</Text>
        </Text>
        <Text style={styles.summaryText}>
          💸 Total Expenses: <Text style={styles.boldText}>${totalExpenses || 'N/A'}</Text>
        </Text>
      </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const chartConfig = {
  backgroundGradientFrom: '#3083e8',
  backgroundGradientTo: '#0553b1',
  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`, 
  strokeWidth: 2,
  barPercentage: 0.5,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  categoryContainer: {
    flexDirection: 'row',
    justifyContent: 'center', 
    marginBottom: 20,
    gap: 80,
  },
  categoryButton: {
    flexDirection: 'row',
    width: 120,
    alignItems: 'center',
    justifyContent: 'center', 
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 8,
    paddingHorizontal: 4,
    marginHorizontal: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FFF',
    marginLeft: 10, 
  },
  categoryButtonActive: {
    backgroundColor: '#fff', 
  },
  categoryText: {
    color: '#FFF',
    fontSize: 14,
    marginLeft: 5,
  },
  categoryTextActive: {
    color: '#8B0000', 
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  chart: {
    marginVertical: 20,
    borderRadius: 16,
  },
  noDataText: {
    color: '#FFD700',
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
  },
  summary: {
    marginTop: 30,
    padding: 15,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderWidth: 1,
    borderColor: '#FFD700',
    alignItems: 'center',
  },
  summaryText: {
    fontSize: 18,
    color: '#FFF',
    marginBottom: 5,
  },
  boldText: {
    fontWeight: 'bold',
    color: '#FFD700',
  },
});

export default AnalyticsScreen;
