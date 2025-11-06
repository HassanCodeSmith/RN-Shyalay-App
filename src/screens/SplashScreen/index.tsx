import { Text, View } from 'react-native';
import { styles } from './styles';
import React from 'react';
import { SvgXml } from 'react-native-svg';
import { logo } from '../../assets/svgs';
import { SafeAreaView } from 'react-native-safe-area-context';

const SplashScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text></Text>
      <SvgXml xml={logo} />
      <Text style={styles.text}>Stay Productive Every Day</Text>
    </SafeAreaView>
  );
};

export default SplashScreen;
