import React from 'react'
import { View, Text, StyleSheet } from 'react-native'

export default function ReminderListScreen() {
  return (
    <View style={styles.container}>
      <Text>Esta é a tela Minhas Receitas (Lista)</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    justifyContent: 'center',
    alignItems: 'center',
  }
})