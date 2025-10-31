import React, { useState } from 'react'; 
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar'; 
import AuthNavigator from './src/navigation/AuthNavigator';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true); 
  };

  const handleLogout = () => {
    setIsLoggedIn(false); 
  };

  return (
    <NavigationContainer>
      <StatusBar style="auto" /> 
      
      {isLoggedIn ? (
        <AppNavigator onLogout={handleLogout} />
      ) : (
        <AuthNavigator onLogin={handleLogin} />
      )}
      
    </NavigationContainer>
  );
}