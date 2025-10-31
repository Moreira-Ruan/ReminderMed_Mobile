import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import SplashScreen from '../screens/SplashScreen'
import LoginScreen from '../screens/LoginScreen'

const Stack = createNativeStackNavigator()

export default function AuthNavigator({ onLogin }) {
  return (
    <Stack.Navigator>

      <Stack.Screen
        name="Splash"
        component={SplashScreen}
        option={{ headerShown: false }} 
      />

      <Stack.Screen name="Login" options={{ headerShown: false }}>
        {(props) => <LoginScreen {...props} onLogin={onLogin} />}
      </Stack.Screen>
      
    </Stack.Navigator>
  )
}