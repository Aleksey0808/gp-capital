
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
  ActivityIndicator
} from 'react-native';
// import * as Updates from "expo-updates";
import * as Progress from 'react-native-progress';
import LinearGradient from 'react-native-linear-gradient';

const PreviewScreen = ({ navigation }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 1) {
          clearInterval(interval); 
          return 1;
        }
        return prev + 0.1; 
      });
    }, 550);

    return () => clearInterval(interval); 
  }, []);
  
  // async function updatetext() {
  //   const res = await Updates.checkForUpdateAsync();
  //   if (res.isAvailable) {
  //     await Updates.fetchUpdateAsync();
  //     await Updates.reloadAsync();
  //   }
  // }

  // useEffect(() => {
  //   updatetext();
  // }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Welcome');
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <LinearGradient
          colors={['#0057f2', '#2e75f4', '#6e9bec', '#abc3ed']}
          style={styles.container}
        >
          <Text style={styles.title}>GP Capital</Text>
          <View style={styles.progressContainer}>
            <Progress.Bar
              progress={progress} 
              width={250} 
              height={8}
              color="#2e75f4" 
              unfilledColor="#fff" 
              borderWidth={3} 
              borderColor='#abc3ed'
              borderRadius={20} 
              animated={true} 
            />
          </View>
           <Image source={require('../../assets/images/1.png')} style={[styles.image1, {top: 100, right: 40}]} />
           <Image source={require('../../assets/images/2.png')} style={[styles.image1, {top: 150, left: 30}]} />
           <Image source={require('../../assets/images/3.png')} style={[styles.image1, {top: 190, right: 160}]} />
           <Image source={require('../../assets/images/4.png')} style={[styles.image1, {bottom: 150, left: 40}]} />
           <Image source={require('../../assets/images/5.png')} style={[styles.image1, {bottom: 170, right: 30}]} />
           <Image source={require('../../assets/images/6.png')} style={[styles.image1, {top: 300, right: 40}]} />
          </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  title: {
    fontSize: 46,
    fontWeight: 700,
    marginTop: 400,
    color: '#022668',
  },
  progressContainer: {
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 80, 
    marginRight: 20,
  },
  image1: {
    position: 'absolute',
    height: 100,
    width: 100,
    borderRadius: 100,
  },
});

export default PreviewScreen;
