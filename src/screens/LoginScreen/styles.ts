import { StyleSheet } from 'react-native';
import Responsive from '../../libs/responsive';
import Theme from '../../libs/Theme.json';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: Responsive.sizeMatter.scale(20),
    paddingTop: Responsive.sizeMatter.verticalScale(40),
  },

  title: {
    fontFamily: Theme.typography.medium.fontFamily,
    fontSize: Responsive.AppFonts.h4,
    color: Theme.colors.black,
    marginBottom: Responsive.sizeMatter.verticalScale(16),
  },

  heading: {
    fontFamily: Theme.typography.subheading.fontFamily,
    fontSize: Responsive.AppFonts.h2,
    color: Theme.colors.black,
  },

  buttonContainer: {
    marginTop: Responsive.sizeMatter.verticalScale(20),
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
});
