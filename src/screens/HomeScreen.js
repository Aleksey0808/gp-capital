import React, { useContext, useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Image,
} from 'react-native';
import { FinancialHealthContext } from '../context/FinancialHealthProvider';
import { AntDesign, FontAwesome5 } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = ({ navigation }) => {
  const { financialData, goals } = useContext(FinancialHealthContext);

  const totalSavings = financialData
    .filter((record) => record.savings !== undefined)
    .reduce((sum, record) => sum + record.savings, 0);

  const totalDebt = financialData
    .filter((record) => record.debt !== undefined)
    .reduce((sum, record) => sum + record.debt, 0);

  const goalProgress = goals.length > 0
    ? (
        goals.reduce((sum, goal) => sum + (goal.progress / goal.target) * 100, 0) /
        goals.length
      ).toFixed(0)
    : 0;

  const goalCount = goals.length;

  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const API_KEY = '3817643cb9854fafba601e69ebbf9e3b';

  const fetchNews = async () => {
    try {
      const response = await fetch(
        `https://newsapi.org/v2/top-headlines?category=business&country=us&apiKey=${API_KEY}`
      );
      const data = await response.json();
      setNewsData(data.articles || []);
    } catch (error) {
      console.error('Ошибка при загрузке новостей:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.newsItem}
      onPress={() => navigation.navigate('NewsDetail', { news: item })}
    >
      {item.urlToImage && (
        <Image source={{ uri: item.urlToImage }} style={styles.newsImage} />
      )}
      <View style={styles.textContainer}>
        <Text style={styles.newsTitle}>{item.title}</Text>
        <Text numberOfLines={3} style={styles.newsDescription}>
          {item.description}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
     
    <LinearGradient 
      colors={['#abc3ed', '#0057f2', '#abc3ed']}
      style={styles.container}>
      <SafeAreaView style={{ flex: 1, padding: 20, }}>
        <View style={styles.cardContainer}>
          <View style={styles.card}>
            <FontAwesome5 name="piggy-bank" size={24} color="#1252c2" />
            <Text style={styles.cardTitle}>Financial Reserve</Text>
            <Text style={styles.cardValue}>${totalSavings.toFixed(2)}</Text>
          </View>
          <View style={styles.card}>
            <FontAwesome5 name="hand-holding-usd" size={24} color="#1252c2" />
            <Text style={styles.cardTitle}>Total Debt</Text>
            <Text style={styles.cardValue}>${totalDebt.toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.cardContainer}>
          <View style={styles.card}>
            <AntDesign name="barschart" size={24} color="#1252c2" />
            <Text style={styles.cardTitle}>Goal Progress</Text>
            <Text style={styles.cardValue}>{goalProgress}%</Text>
          </View>
          <View style={styles.card}>
            <FontAwesome5 name="list-alt" size={24} color="#1252c2" />
            <Text style={styles.cardTitle}>Total Goals</Text>
            <Text style={styles.cardValue}>{goalCount}</Text>
          </View>
        </View>

        {/* Новости */}
        <Text style={styles.newsHeader}>Latest Financial News</Text>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#1252c2" />
          </View>
        ) : newsData.length > 0 ? (
          <View style={styles.listContainer}>
          <FlatList
            data={newsData}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          />
          </View>
        ) : (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No news available at the moment.</Text>
          </View>
        )}
      </SafeAreaView>
    </LinearGradient>
      
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // padding: 20,
  },
  cardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  card: {
    flex: 0.48,
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 60,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#1252c2',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 16,
    color: '#022668',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 5,
  },
  cardValue: {
    fontSize: 18,
    color: '#000',
    marginTop: 10,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  newsHeader: {
    fontSize: 22,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: 'bold',
  },
  newsItem: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 60,
    paddingHorizontal: 10,
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#1252c2',
  },
  newsImage: {
    width: 60,
    height: 60,
    borderRadius: 40,
  },
  textContainer: {
    flex: 1,
    padding: 10,
  },
  newsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  newsDescription: {
    fontSize: 12,
    color: '#666',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    paddingTop: 10,
    paddingBottom: 200,
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noDataText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
  },
});

export default HomeScreen;
