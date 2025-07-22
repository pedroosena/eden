
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import ThemeProvider from './src/contexts/ThemeContext';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';

import { NavigationContainer } from '@react-navigation/native';
import { useFonts } from 'expo-font';

import Home from './src/pages/home/Home';

import Routes from './src/routes/routes';

export default function App() {
  const [fontsLoaded] = useFonts({
    'Lexend-Black': require('./assets/fonts/Lexend-Black.ttf'),
    'Lexend-Bold': require('./assets/fonts/Lexend-Bold.ttf'),
    'Lexend-ExtraBold': require('./assets/fonts/Lexend-ExtraBold.ttf'),
    'Lexend-ExtraLight': require('./assets/fonts/Lexend-ExtraLight.ttf'),
    'Lexend-Light': require('./assets/fonts/Lexend-Light.ttf'),
    'Lexend-Medium': require('./assets/fonts/Lexend-Medium.ttf'),
    'Lexend-Regular': require('./assets/fonts/Lexend-Regular.ttf'),
    'Lexend-SemiBold': require('./assets/fonts/Lexend-SemiBold.ttf'),
    'Lexend-Thin': require('./assets/fonts/Lexend-Thin.ttf'),
  });

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <BottomSheetModalProvider>
        <NavigationContainer>
          <Routes/>
        </NavigationContainer>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
    
  );
}

