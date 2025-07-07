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

const WelcomeScreen = ({ navigation }) => {
      
    const handleNext = () => {
        navigation.navigate('WelcomeNext');
    };
  
    return (
     <LinearGradient
      colors={['#abc3ed', '#0057f2', '#abc3ed']}
      style={styles.container}
    >
        <View style={styles.contentContainer}>
          <View style={styles.wrapperText}>
                <Text style={styles.welcomeText}>
                  CapitalP - start your finances from scratch easily today with us!
                </Text>
          </View>
         
        </View>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextText}>Next</Text>
          </TouchableOpacity>
        </LinearGradient>
    );
    
  };
  
  export default WelcomeScreen;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      // justifyContent: 'flex-end',
      alignItems: 'center',
    },
    contentContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    wrapperText: {
      marginTop: 40,
    },
    welcomeText: {
      paddingHorizontal: 20,
      marginTop: 100,
      fontSize: 36, 
      color: '#022668',
      textAlign: 'center',
      fontWeight: 700,
    },
    nextButton: {
      backgroundColor: '#2e75f4',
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
      color: '#fff',
      textAlign: 'center',
      fontWeight: 900,
    }
  });