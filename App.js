import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import ArticleScreen from './screens/ArticleScreen';
import LoginScreen from './screens/LoginScreen';
import CreateNewsScreen from './screens/CreateNewsScreen';
import { StatusBar } from 'expo-status-bar';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Noticias' }} />
        <Stack.Screen name="Article" component={ArticleScreen} options={{ title: 'Noticia' }} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Ingresar' }} />
        <Stack.Screen name="CreateNews" component={CreateNewsScreen} options={{ title: 'Nueva Noticia' }} />
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
