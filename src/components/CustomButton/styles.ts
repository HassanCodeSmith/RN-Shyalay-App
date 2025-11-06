import { StyleSheet } from 'react-native';
import Theme from '../../libs/Theme.json';
import Responsive from '../../libs/responsive';

export const styles = StyleSheet.create({
  button: {
    backgroundColor: Theme.colors.black,
    paddingVertical: Responsive.sizeMatter.verticalScale(15),
    paddingHorizontal: Responsive.sizeMatter.scale(20),
    borderRadius: Theme.borders.fullRadius,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },

  buttonText: {
    color: Theme.colors.white,
    fontFamily: Theme.typography.medium.fontFamily,
    fontSize: Responsive.AppFonts.t1,
    textAlign: 'center',
  },
});
