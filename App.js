import * as React from 'react';
// Android client id: 370989049619-vu6fsi3bh1edska497pskrnn4klleoti.apps.googleusercontent.com
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from './screens/SplashScreen';
import SignInScreen from './screens/SignInScreen';
import PlanScreen from './screens/PlanScreen';
import HomeScreen from './screens/HomeScreen';
import ChatScreen from './screens/ChatScreen';
import { useEffect } from 'react';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import SettingsScreen from './screens/SettingScreen';
const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    GoogleSignin.configure({
      webClientId: "370989049619-aso8hu6ou6hprtjb5c1i5f3lj475r7ql.apps.googleusercontent.com",
      profileImageSize: 150,
    })
  })
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="SignIn" component={SignInScreen} />
        <Stack.Screen name="Plan" component={PlanScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Chat" component={ChatScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
