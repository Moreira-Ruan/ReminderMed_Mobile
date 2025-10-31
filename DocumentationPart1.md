Com certeza. Aqui está um documento Markdown completo que detalha todo o processo que fizemos, desde a criação do projeto até a lógica de autenticação final.

Você pode copiar este conteúdo, colar em um arquivo chamado `README.md` (ou qualquer outro nome com a extensão `.md`) e abri-lo em um editor de código ou no GitHub.

````markdown
# Documentação: Estruturando a Navegação do App "Remember Med"

Este documento detalha o processo passo a passo para criar a estrutura de navegação de um aplicativo React Native usando Expo e a biblioteca React Navigation. O objetivo é construir um fluxo de autenticação (Splash/Login) que leva a um fluxo principal do aplicativo (Home/Telas internas), controlado por um estado de login.

**Ferramentas Utilizadas:**
* React Native (com Expo)
* `@react-navigation/native`
* `@react-navigation/native-stack`

---

## Parte 1: Configuração do Projeto e Telas

### 1. Criação do Projeto

Primeiro, criamos um novo projeto Expo. Usamos o template `blank` para garantir que teríamos um projeto clássico com `App.js` na raiz, em vez do novo padrão Expo Router.

```bash
npx create-expo-app RememberMed -t blank
````

Em seguida, entramos na pasta do projeto:

```bash
cd RememberMed
```

### 2\. Estrutura de Pastas

Criamos a estrutura de pastas `src/screens` para organizar nossos componentes de tela.

```
RememberMed/
├── src/
│   ├── screens/
├── App.js
└── ... (outros arquivos)
```

### 3\. Criação das Telas (Placeholders)

Criamos 5 arquivos de tela dentro de `src/screens`. Inicialmente, cada um continha apenas um texto simples para identificação.

**`src/screens/SplashScreen.js`**

```javascript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Text>Esta é a Tela Splash (Carregamento)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00B5B5', // Cor do design
  },
});
```

**`src/screens/LoginScreen.js`**

```javascript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      <Text>Esta é a Tela de Login</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
```

*(Arquivos `HomeScreen.js`, `ReminderListScreen.js` e `ReminderFormScreen.js` foram criados de forma similar.)*

-----

## Parte 2: Fluxo de Autenticação (AuthNavigator)

### 1\. Instalação das Dependências

Instalamos as bibliotecas de navegação necessárias. Usar `npx expo install` garante a compatibilidade de versões.

```bash
npx expo install @react-navigation/native react-native-screens react-native-safe-area-context @react-navigation/native-stack
```

### 2\. Criação do Navegador de Autenticação

Criamos uma nova pasta `src/navigation` e, dentro dela, o arquivo `AuthNavigator.js`.

**`src/navigation/AuthNavigator.js`**

```javascript
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';

const Stack = createNativeStackNavigator();

export default function AuthNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Splash"
        component={SplashScreen}
        options={{ headerShown: false }} // Esconde a barra de título
      />
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }} // Esconde a barra de título
      />
    </Stack.Navigator>
  );
}
```

### 3\. Navegação Automática (Splash -\> Login)

Modificamos a `SplashScreen` para, após 2 segundos, navegar automaticamente para a tela de Login. Usamos `navigation.replace` para que o usuário não possa "voltar" para a Splash.

**`src/screens/SplashScreen.js` (Modificado)**

```javascript
import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SplashScreen({ navigation }) {
  
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Login'); // Substitui a tela atual pela 'Login'
    }, 2000); // 2 segundos

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 24, color: 'white' }}>REMEMBER MED</Text> 
    </View>
  );
}

// ... (estilos permanecem os mesmos)
```

-----

## Parte 3: Fluxo Principal do App (AppNavigator)

### 1\. Criação do Navegador Principal

Criamos o segundo navegador, `AppNavigator.js`, para gerenciar as telas pós-login.

**`src/navigation/AppNavigator.js`**

```javascript
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import ReminderListScreen from '../screens/ReminderListScreen';
import ReminderFormScreen from '../screens/ReminderFormScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }} 
      />
      <Stack.Screen
        name="ReminderList"
        component={ReminderListScreen}
        options={{ title: 'Minhas receitas' }} // Título personalizado
      />
      <Stack.Screen
        name="ReminderForm"
        component={ReminderFormScreen}
        options={{ title: 'Nova receita' }} // Título personalizado
      />
    </Stack.Navigator>
  );
}
```

### 2\. Testando a Navegação (Home -\> Outras Telas)

Adicionamos botões à `HomeScreen` para testar a navegação. Usamos `navigation.navigate`, que adiciona a tela à "pilha" e automaticamente exibe o botão de "Voltar".

**`src/screens/HomeScreen.js` (Modificado)**

```javascript
import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
  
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
    </View>
  );
}

// ... (estilos)
```

-----

## Parte 4: Unindo os Fluxos (Estado de Autenticação)

Esta é a etapa final, onde controlamos qual navegador (`AuthNavigator` ou `AppNavigator`) é exibido.

### 1\. O "Interruptor" no `App.js`

Usamos o `useState` no `App.js` para criar uma variável de estado `isLoggedIn`. Com base nela, usamos a **renderização condicional** (operador ternário) para decidir qual navegador mostrar.

**`App.js` (Versão Final)**

```javascript
import React, { useState } from 'react'; 
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar'; 

import AuthNavigator from './src/navigation/AuthNavigator';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  
  // 3. Nosso "interruptor" de estado
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 4. Função para ser chamada pelo Login
  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  // 5. Função para ser chamada pela Home (Logout)
  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <NavigationContainer>
      <StatusBar style="auto" /> 
      
      {/* 6. Renderização Condicional */}
      {isLoggedIn ? (
        // Se 'true', mostra o App principal e passa a função de logout
        <AppNavigator onLogout={handleLogout} />
      ) : (
        // Se 'false', mostra o fluxo de login e passa a função de login
        <AuthNavigator onLogin={handleLogin} />
      )}
      
    </NavigationContainer>
  );
}
```

### 2\. Passando a Função `onLogin` (Prop Drilling)

Para o `LoginScreen` poder chamar `handleLogin` (que está no `App.js`), precisamos "passar" a função (prop) pela hierarquia: `App.js` -\> `AuthNavigator` -\> `LoginScreen`.

**`src/navigation/AuthNavigator.js` (Modificado)**

```javascript
// ... (imports)
const Stack = createNativeStackNavigator();

// 1. Recebe 'onLogin'
export default function AuthNavigator({ onLogin }) {
  return (
    <Stack.Navigator>
      {/* ... (Tela Splash) ... */}
      
      {/* 2. Modificamos a declaração da tela para injetar a prop */}
      <Stack.Screen name="Login" options={{ headerShown: false }}>
        {(props) => <LoginScreen {...props} onLogin={onLogin} />}
      </Stack.Screen>
      
    </Stack.Navigator>
  );
}
```

**`src/screens/LoginScreen.js` (Modificado)**

```javascript
import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

// 1. Recebe 'onLogin'
export default function LoginScreen({ navigation, onLogin }) {
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>
        Esta é a Tela de Login
      </Text>
      
      {/* 2. Botão "Entrar" que chama a função 'onLogin' */}
      <Button 
        title="Entrar (Simular Login)"
        onPress={onLogin} 
      />
    </View>
  );
}
// ... (estilos)
```

### 3\. Passando a Função `onLogout` (Bônus)

Fizemos o mesmo processo para o logout: `App.js` -\> `AppNavigator` -\> `HomeScreen`.

**`src/navigation/AppNavigator.js` (Modificado)**

```javascript
// ... (imports)
const Stack = createNativeStackNavigator();

// 1. Recebe 'onLogout'
export default function AppNavigator({ onLogout }) {
  return (
    <Stack.Navigator initialRouteName="Home">
      
      {/* 2. Modificamos a declaração da tela para injetar a prop */}
      <Stack.Screen name="Home" options={{ headerShown: false }}>
        {(props) => <HomeScreen {...props} onLogout={onLogout} />}
      </Stack.Screen>

      {/* ... (Outras telas) ... */}
    </Stack.Navigator>
  );
}
```

**`src/screens/HomeScreen.js` (Versão Final)**

```javascript
import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

// 1. Recebe 'onLogout'
export default function HomeScreen({ navigation, onLogout }) {
  
  // ... (funções de navegação) ...

  return (
    <View style={styles.container}>
      {/* ... (Botões de navegação) ... */}

      {/* 2. Adiciona o botão "Sair" */}
      <View style={{ position: 'absolute', bottom: 50 }}>
        <Button 
          title="Sair (Logout)" 
          onPress={onLogout} // 3. Chama a função 'onLogout'
          color="red"
        />
      </View>
    </View>
  );
}
// ... (estilos)
```

-----

## Conclusão

Completamos a estrutura de navegação do aplicativo "Remember Med". Agora temos:

1.  Um fluxo de autenticação que flui de `Splash` para `Login`.
2.  Um fluxo principal do app que permite navegar de `Home` para `ReminderList` e `ReminderForm`, com botões de "Voltar" automáticos.
3.  Um gerenciador de estado central (`App.js`) que alterna entre os dois fluxos com base no estado `isLoggedIn`.
4.  Comunicação do "filho" para o "pai" (ex: `LoginScreen` chamando uma função em `App.js`) através de props.

## Apêndice: Resolução de Problemas

Durante o setup, encontramos dois pontos comuns:

1.  **Expo Router vs. Template `blank`:**

      * **Problema:** Ao rodar `npx create-expo-app`, o Expo agora usa por padrão o "Expo Router", que tem uma estrutura de pastas baseada em `app/` e não cria um `App.js`.
      * **Solução:** Usamos `npx create-expo-app RememberMed -t blank` para forçar a criação do projeto no modo "clássico", que era o objetivo do estudo.

2.  **Rodando na Web (Opção `w`):**

      * **Problema:** Ao tentar rodar o app na web (pressionando `w`), o Expo pedia para instalar `react-dom` e `react-native-web`.
      * **Solução:** Isso é esperado. O template `blank` é focado em mobile (iOS/Android) e não inclui os "tradutores" para a web por padrão. Rodamos o comando solicitado pelo Expo para adicionar o suporte web:
        ```bash
        npx expo install react-dom react-native-web
        ```
      * Após a instalação, rodar `npx expo start` e pressionar `w` funciona perfeitamente.

<!-- end list -->

```
```