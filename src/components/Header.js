import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';

const Header = ({ title, icon }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {icon ? 
      <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
      <AntDesign name="close" size={26} color="black" />
     </TouchableOpacity>
     :
     <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
     <Icon name="arrow-back" size={26} color={'#fff'} />
    </TouchableOpacity>
      }
      <Text style={styles.title}>{title}</Text>
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 15,
    backgroundColor: '#0000006F', 
    width: '100%',
    marginBottom: 40,
    borderRadius: 60,
  },
  closeButton: {
    position: 'absolute',
    left: 20,
    padding: 10,
  },
  backButton: {
    position: 'absolute',
    left: 20,
    padding: 10,
  },
  favoriteButton: {
    position: 'absolute',
    right: 20,
    padding: 10,
  },
  title: { 
    marginLeft: 60,
    fontSize: 22, 
    fontWeight: 'bold',
    color: '#fff',
  },
  favoriteIcon: { 
    resizeMode: 'cover', 
},
});

export default Header;
