import React from 'react'
import { View, Text, StyleSheet, Button } from 'react-native'

export default function LoginScreen({ navigation, onLogin }) {
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>
        Esta é a tela de Login!
      </Text>

      <Button 
        title="Entrar (Simular Login)"
        onPress={onLogin} 
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});