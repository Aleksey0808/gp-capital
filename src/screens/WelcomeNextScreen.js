import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions
} from 'react-native';
const { width, height } = Dimensions.get('window');
import LinearGradient from 'react-native-linear-gradient';

const WelcomeNextScreen = ({ navigation }) => {
      
    const handleNext = () => {
        navigation.navigate('Home');
    };
  
    return (
      <LinearGradient
        colors={['#abc3ed', '#0057f2', '#abc3ed']}
        style={styles.container}
      >
        <View style={styles.contentContainer}>
          <View style={styles.wrapperText}>
                <Text style={styles.title}>
                  Take full charge of your finances — simply and with confidence!
                </Text>
                <Text style={styles.welcomeText}>
                  Track, analyze, and manage every transaction effortlessly. Your money, your rules — total control at your fingertips.
                </Text>
          </View>
         
        </View>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextText}>START NOW</Text>
          </TouchableOpacity>
        </LinearGradient>
    );
    
  };
  
  export default WelcomeNextScreen;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    contentContainer: {
      flex: 1,
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    wrapperText: {
      marginBottom: 180,
      marginHorizontal: 20,
    },
    title: {
      marginTop: 10,
      fontSize: 32, 
      color: '#022668',
      textAlign: 'center',
      fontWeight: 900,
    },
    welcomeText: {
      marginTop: 60,
      fontSize: 26, 
      color: '#000',
      textAlign: 'center',
      fontWeight: 700,
    },
    nextButton: {
      backgroundColor: '#fff',
      width: 240,
      height: 60,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: width * 0.075,
      borderColor: '#076d00',
      borderWidth: 1,
      marginTop: 'auto',
      marginBottom: 60,

    },
    nextText: {
      fontSize: 22, 
      color: '#2e75f4',
      textAlign: 'center',
      fontWeight: 900,
    }
  });