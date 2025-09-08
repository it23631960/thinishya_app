import React, { useRef } from 'react';
import { Pressable, Text, StyleSheet, ViewStyle, Animated, Easing } from 'react-native';

export type BrandButtonProps = {
  title: string;
  onPress?: () => void;
  style?: ViewStyle;
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  icon?: React.ReactNode;
};

export const BrandButton: React.FC<BrandButtonProps> = ({ 
  title, 
  onPress, 
  style, 
  variant = 'primary', 
  disabled,
  icon 
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 0.96,
        duration: 150,
        useNativeDriver: true,
        easing: Easing.out(Easing.quad),
      }),
      Animated.timing(opacityAnim, {
        toValue: 0.8,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
        easing: Easing.out(Easing.back(1.2)),
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const styles = getStyles(variant, disabled);
  
  return (
    <Animated.View
      style={[
        { transform: [{ scale: scaleAnim }], opacity: opacityAnim },
        style,
      ]}
    >
      <Pressable 
        accessibilityRole="button" 
        onPress={onPress} 
        disabled={disabled} 
        style={[styles.button]}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        {icon && <>{icon}</>}
        <Text style={styles.text}>{title}</Text>
      </Pressable>
    </Animated.View>
  );
};react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

export type BrandButtonProps = {
  title: string;
  onPress?: () => void;
  style?: ViewStyle;
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
};

export const BrandButton: React.FC<BrandButtonProps> = ({ title, onPress, style, variant = 'primary', disabled }) => {
  const styles = getStyles(variant, disabled);
  return (
    <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled} style={[styles.button, style]}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
};

const getStyles = (variant: BrandButtonProps['variant'], disabled?: boolean) =>
  StyleSheet.create({
    button: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderRadius: 12,
      opacity: disabled ? 0.6 : 1,
      backgroundColor:
        variant === 'primary' ? '#0096FF' : variant === 'secondary' ? '#FF7C26' : 'transparent',
      borderWidth: variant === 'ghost' ? 1 : 0,
      borderColor: '#0096FF'
    },
    text: {
      color: variant === 'ghost' ? '#0096FF' : '#fff',
      fontWeight: '600',
      textAlign: 'center'
    }
  });
