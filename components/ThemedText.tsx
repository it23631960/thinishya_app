import { StyleSheet, Text, type TextProps } from 'react-native';
import { Cicero } from '@/constants/Colors';

import { useThemeColor } from '@/hooks/useThemeColor';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  return (
    <Text
      style={[
        { color },
        type === 'default' ? [styles.default, styles.fRegular] : undefined,
        type === 'title' ? [styles.title, styles.fBold] : undefined,
        type === 'defaultSemiBold' ? [styles.defaultSemiBold, styles.fBold] : undefined,
        type === 'subtitle' ? [styles.subtitle, styles.fBold] : undefined,
        type === 'link' ? [styles.link, styles.fRegular] : undefined,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  fRegular: { fontFamily: 'Poppins_400Regular' },
  fBold: { fontFamily: 'Poppins_700Bold' },
  default: {
    fontSize: 16,
    lineHeight: 24,
  },
  defaultSemiBold: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '700',
  },
  title: {
    fontSize: 32,
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 20,
  },
  link: {
    lineHeight: 30,
    fontSize: 16,
    color: Cicero.primary,
  },
});
