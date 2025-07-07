import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AntDesign from '@expo/vector-icons/AntDesign';
import Header from '../components/Header'
import { SafeAreaView } from 'react-native-safe-area-context';

const NewsDetailScreen = ({ route }) => {
  const { news } = route.params;

  const handleOpenNews = () => {
    if (news.url) {
      Linking.openURL(news.url);
    }
  };

  return (
    <LinearGradient 
      colors={['#abc3ed', '#0057f2', '#abc3ed']}
      style={styles.gradient}>
     
      <ScrollView >
      <SafeAreaView style={styles.container}>
         <Header title={'News'} />
        {news.urlToImage && (
          <Image source={{ uri: news.urlToImage }} style={styles.newsImage} />
        )}
        <View style={styles.newsContainer}>
          <Text style={styles.newsTitle}>{news.title}</Text>
          <Text style={styles.newsAuthor}>{news.author || 'Unknown Author'}</Text>
          <Text style={styles.newsContent}>{news.content || news.description}</Text>

          {news.url && (
            <TouchableOpacity style={styles.readMoreButton} onPress={handleOpenNews}>
              <AntDesign name="link" size={20} color="#0057f2" />
              <Text style={styles.readMoreText}>Read Full Article</Text>
            </TouchableOpacity>
          )}
        </View>
        </SafeAreaView>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    padding: 20,
    alignItems: 'center',
  },
  newsContainer: {
    borderWidth: 3,
    borderColor: '#0057f2',
    padding: 15,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 69, 0, 0.2)',
    width: '100%',
    alignItems: 'center',
  },
  newsImage: {
    width: '100%',
    height: 200,
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#0057f2',
  },
  newsTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  newsAuthor: {
    fontSize: 14,
    color: '#FFDAB9',
    marginBottom: 15,
    fontStyle: 'italic',
  },
  newsContent: {
    fontSize: 16,
    color: '#FFF',
    textAlign: 'justify',
    marginBottom: 20,
  },
  readMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#0057f2',
  },
  readMoreText: {
    fontSize: 18,
    color: '#0057f2',
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default NewsDetailScreen;
