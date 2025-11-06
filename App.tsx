import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import LoginScreen from './src/screens/LoginScreen';
// import SplashScreen from './src/screens/SplashScreen';

const App = () => {
  return (
    <View style={styles.container}>
      {/* <SplashScreen /> */}
      <LoginScreen />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
