import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
export default function HomeScreen({ navigation, onLogout }) {

  const irParaMinhasReceitas = () => {
    navigation.navigate('ReminderList'); 
  };

  const irParaNovaReceita = () => {
    navigation.navigate('ReminderForm'); 
  };

  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>
        Esta é a Tela Home (Principal)
      </Text>
      <Button
        title="Ir para Minhas Receitas"
        onPress={irParaMinhasReceitas}
      />

      <View style={{ marginVertical: 10 }} /> 

      <Button
        title="Ir para Nova Receita"
        onPress={irParaNovaReceita}
      />

      <View style={{ position: 'absolute', bottom: 50 }}>
        <Button
          title="Sair (Logout)"
          onPress={onLogout} 
          color="red"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff', 
  },
});