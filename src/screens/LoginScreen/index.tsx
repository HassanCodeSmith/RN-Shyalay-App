import { Text, View } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';
import InputField from '../../components/InputField';
import { createLoginFields } from './fields';
import { CustomButton } from '../../components/CustomButton';

const LoginScreen = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const fields = createLoginFields({
    fullName,
    setFullName,
    email,
    setEmail,
    password,
    setPassword,
  });
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Welcome to Shyalay</Text>
      <Text style={[styles.heading, { marginBottom: 30 }]}>Log In</Text>
      {fields.map(field => (
        <InputField
          key={field.key}
          label={field.label}
          placeholder={field.placeholder}
          value={field.value}
          onChangeText={field.onChangeText}
          secureTextEntry={field.secureTextEntry}
        />
      ))}
      <View style={styles.buttonContainer}>
        <CustomButton title="Log In" onPress={() => {}} />
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;
