import React, { useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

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

  const styles = StyleSheet.create({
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
};
