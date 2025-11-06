import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { styles } from './styles';
import Theme from '../../libs/Theme.json';
import { SvgXml } from 'react-native-svg';
import { openEye, closeEye } from '../../assets/svgs';
import Responsive from '../../libs/responsive';

interface InputFieldProps {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
}

const InputField = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
}: InputFieldProps) => {
  const [isHidden, setIsHidden] = useState<boolean>(Boolean(secureTextEntry));

  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrapper}>
        <TextInput
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry ? isHidden : false}
          style={styles.inputField}
          placeholderTextColor={Theme.colors.greyText}
        />
        {secureTextEntry ? (
          <TouchableOpacity
            onPress={() => setIsHidden(prev => !prev)}
            activeOpacity={0.7}
            style={styles.eyeButton}
          >
            <SvgXml
              xml={isHidden ? closeEye : openEye}
              width={Responsive.sizeMatter.scale(20)}
              height={Responsive.sizeMatter.verticalScale(20)}
            />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

export default InputField;
