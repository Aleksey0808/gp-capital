import React, { useContext, useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

const SettingsScreen = ({ navigation }) => {

  const handlePolicy = () => {
    Linking.openURL('https://safepilot.click/capitaip-policy');
  };

  return (
     
    <LinearGradient 
      colors={['#abc3ed', '#0057f2', '#abc3ed']}
      style={styles.container}>
      <SafeAreaView style={{ flex: 1, padding: 20, }}>
        <TouchableOpacity style={styles.link} onPress={handlePolicy}>
          <Text style={styles.text}>Privacy Policy</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
      
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center'
  },
  text: {
    marginTop: 80,
    fontSize: 28,
    fontWeight: 900,
  }
});

export default SettingsScreen;
