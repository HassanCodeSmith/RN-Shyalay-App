import { StyleSheet } from 'react-native';
import Theme from '../../libs/Theme.json';
import Responsive from '../../libs/responsive';

export const styles = StyleSheet.create({
  label: {
    fontFamily: Theme.typography.medium.fontFamily,
    color: Theme.colors.black,
    fontSize: Responsive.AppFonts.t1,
    marginBottom: Responsive.sizeMatter.verticalScale(10),
  },
  inputWrapper: {
    position: 'relative',
  },
  inputField: {
    borderWidth: Theme.borders.width,
    borderColor: Theme.colors.greyLight,
    borderRadius: Theme.borders.fullRadius,
    paddingHorizontal: Responsive.sizeMatter.scale(10),
    paddingVertical: Responsive.sizeMatter.verticalScale(12),
    paddingRight: Responsive.sizeMatter.scale(48),
    fontSize: Responsive.AppFonts.t1,
    marginBottom: Responsive.sizeMatter.verticalScale(10),
  },
  eyeButton: {
    position: 'absolute',
    right: Responsive.sizeMatter.scale(10),
    top: Responsive.sizeMatter.verticalScale(12),
    height: Responsive.sizeMatter.verticalScale(20),
    width: Responsive.sizeMatter.scale(20),
    justifyContent: 'center',
    alignItems: 'center',
  },
});
