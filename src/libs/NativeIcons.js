import React from 'react'
import { StyleSheet, TouchableOpacity } from 'react-native'
import Theme from './Theme.json'
import Entypo from 'react-native-vector-icons/Entypo'
import AntDesign from 'react-native-vector-icons/AntDesign'
const createIcon =
  (iconComponent, iconName) =>
  ({ onPress, size, disabled, color, onPressIn, onPressOut }) =>
    (
      <TouchableOpacity
        disabled={disabled}
        style={styles(size || 18).wrapper}
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
      >
        {React.createElement(iconComponent, {
          name: iconName,
          color: color || Theme.colors.iconColor,
          size: size || 18,
        })}
      </TouchableOpacity>
    )

const AppIcons = {
  EyeIcon: createIcon(Entypo, 'eye'),
  EyeOffIcon: createIcon(Entypo, 'eye-with-line'),
  checkBox: createIcon(AntDesign, 'check'),
}

export default AppIcons

const styles = (width) =>
  StyleSheet.create({
    wrapper: {
      width: width + 4,
      padding: 2,
      alignItems: 'center',
      justifyContent: 'center',
    },
  })
