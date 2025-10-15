
import { AppState, View, Image, StyleSheet, StatusBar, Linking } from "react-native";
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { navigationRef, replace } from './navigationRef';
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import WelcomeNextScreen from "./src/screens/WelcomeNextScreen";
import HomeScreen from "./src/screens/HomeScreen";
import NewsDetailScreen from "./src/screens/NewsDetailScreen";
import AnalyticsScreen from "./src/screens/AnalyticsScreen";
import EmergencyFundCalculatorScreen from "./src/screens/EmergencyFundCalculatorScreen";
import SavingsDebtScreen from "./src/screens/SavingsDebtScreen";
import TasksScreen from "./src/screens/TasksScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import FinancialHealthProvider from "./src/context/FinancialHealthProvider";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Entypo from '@expo/vector-icons/Entypo';
import Fontisto from '@expo/vector-icons/Fontisto';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let icon;
          let iconColor = focused ? '#0057f2' : '#B0B0B0';

          if (route.name === "Home") {
            return <FontAwesome name="home" size={24} color={iconColor} />
          } else if (route.name === "Analytics") {
            return <MaterialCommunityIcons name="google-analytics" size={24} color={iconColor} />;
          } else if (route.name === "Calculator") {
            return <FontAwesome6 name="calculator" size={24} color={iconColor} />;
          } else if (route.name === "SavingsDebt") {
            return <Entypo name="save" size={24} color={iconColor} />;
          } else if (route.name === "Tasks") {
            return <FontAwesome name="tasks" size={24} color={iconColor} />;
          } else if (route.name === "Settings") {
            return <Fontisto name="player-settings" size={24} color={iconColor} />;
          }
          
          return (
            <View style={styles.iconWrapper}>
               <Image source={icon} style={[styles.icon, { tintColor: iconColor }]} />
            </View>
          );
        },
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Analytics" component={AnalyticsScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Calculator" component={EmergencyFundCalculatorScreen} options={{ headerShown: false }} />
      <Tab.Screen name="SavingsDebt" component={SavingsDebtScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Tasks" component={TasksScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
    </Tab.Navigator>
  );
};

export default function App() {

  useEffect(() => {
    const handleDeepLink = (url) => {
      if (!url || globalThis.__deeplinkRedirected) return;

      globalThis.__deeplinkRedirected = true;
      replace('Preview');
    };

    Linking.getInitialURL().then(handleDeepLink);

    const subscription = Linking.addEventListener('url', ({ url }) => {
      handleDeepLink(url);
    });

    return () => subscription.remove();
  }, []);
 
  return (
    <FinancialHealthProvider>
      <NavigationContainer ref={navigationRef}>
        <StatusBar 
          barStyle="light-content" 
          backgroundColor="transparent" 
          translucent 
        />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="WelcomeNext" component={WelcomeNextScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={TabNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="NewsDetail" component={NewsDetailScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    </FinancialHealthProvider>
    
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#000", 
    borderTopLeftRadius: 20, 
    borderTopRightRadius: 20,
    position: "absolute",
    height: 90,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  iconWrapper: {
    borderTopWidth: 1,
    borderTopColor: '#ааа',
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: 25,
    height: 25,
    resizeMode: "contain",
  },
  activeIndicator: {
    width: 92,
    height: 6,
    backgroundColor: "#076d00",
    borderRadius: 3,
    marginTop: 20,
  },
});
