/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#0096FF';
const tintColorDark = '#0096FF';

export const Cicero = {
  primary: '#0096FF',
  secondary: '#FF7C26',
  background: '#F8F9FB',
  textPrimary: '#1C1C1C',
  textSecondary: '#6C757D',
  shadow: 'rgba(0,0,0,0.06)'
};

export const Colors = {
  light: {
    text: Cicero.textPrimary,
    background: Cicero.background,
    tint: tintColorLight,
    icon: Cicero.textSecondary,
    tabIconDefault: Cicero.textSecondary,
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#0E1116',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: '#FF7C26',
  },
};

export default Colors;
