import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import ReminderListScreen from '../screens/ReminderListScreen';
import ReminderFormScreen from '../screens/ReminderFormScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator({ onLogout }) {
  return (
    <Stack.Navigator initialRouteName="Home">
      
      <Stack.Screen name="Home" options={{ headerShown: false }}>
        {(props) => <HomeScreen {...props} onLogout={onLogout} />}
      </Stack.Screen>
      
      <Stack.Screen
        name="ReminderList"
        component={ReminderListScreen}
        options={{ title: 'Minhas receitas' }}
      />
      
      <Stack.Screen
        name="ReminderForm"
        component={ReminderFormScreen}
        options={{ title: 'Nova receita' }}
      />
      
    </Stack.Navigator>
  );
}