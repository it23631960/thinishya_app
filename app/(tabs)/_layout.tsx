import { Tabs } from 'expo-router';
import React, { useEffect } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';

import { HapticTab } from '@/components/HapticTab';
import { Cicero } from '@/constants/Colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Custom tab bar component
function CustomTabBar({ state, descriptors, navigation }: any) {
  const insets = useSafeAreaInsets();
  const windowWidth = Dimensions.get('window').width;

  const containerWidth = Math.min(windowWidth - 24, 420); // max width for nice center look
  const innerPadding = 8;
  // Only include intended tab routes
  const allowedNames = new Set(['index', 'social', 'learn', 'practice', 'profile']);
  const visibleRoutes = state.routes.filter((route: any) => allowedNames.has(route.name));
  const tabCount = visibleRoutes.length;
  const segmentWidth = (containerWidth - innerPadding * 2) / Math.max(1, tabCount);

  const currentKey = state.routes[state.index]?.key;
  const initialVisibleIndex = Math.max(0, visibleRoutes.findIndex((r: any) => r.key === currentKey));
  const offsetX = useSharedValue(initialVisibleIndex * segmentWidth);
  useEffect(() => {
    const key = state.routes[state.index]?.key;
    const idx = Math.max(0, visibleRoutes.findIndex((r: any) => r.key === key));
    offsetX.value = withTiming(idx * segmentWidth, { duration: 240 });
  }, [state.index, segmentWidth, visibleRoutes.length]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offsetX.value }],
  }));

  return (
    <View style={[
      styles.floatingContainer,
      { paddingBottom: insets.bottom ? insets.bottom : 20 }
    ]}>
      <View style={[styles.pillContainer, { width: containerWidth, paddingHorizontal: innerPadding, paddingVertical: innerPadding }]}>
        {/* Sliding segment indicator */}
        <Animated.View
          style={[
            styles.segmentIndicator,
            { width: segmentWidth - 6 }, // slight inset for nice rounding
            indicatorStyle
          ]}
        />

        {visibleRoutes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          const isFocused = state.routes[state.index]?.key === route.key;

          let iconName: keyof typeof MaterialCommunityIcons.glyphMap = 'home';
          if (route.name === 'index') iconName = 'home';
          else if (route.name === 'social') iconName = 'account-group';
          else if (route.name === 'learn') iconName = 'school';
          else if (route.name === 'practice') iconName = 'microphone';
          else if (route.name === 'profile') iconName = 'account';

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
          };

          return (
            <HapticTab
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              onPress={onPress}
              style={[styles.tabButton, { width: segmentWidth }]}
            >
              <TabItem
                label={options.title}
                iconName={iconName}
                isFocused={isFocused}
              />
            </HapticTab>
          );
        })}
      </View>
    </View>
  );
}

// Individual tab item component
function TabItem({ label, iconName, isFocused }: { label: string, iconName: keyof typeof MaterialCommunityIcons.glyphMap, isFocused: boolean }) {
  const animatedIconStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: withTiming(isFocused ? 1 : 0.95, { duration: 180 }) }],
      opacity: withTiming(isFocused ? 1 : 0.75, { duration: 140 })
    };
  });

  const animatedLabelStyle = useAnimatedStyle(() => ({
    opacity: withTiming(isFocused ? 1 : 0.85, { duration: 150 }),
  }));

  return (
    <View style={[styles.tabItemContainer]}>
      <Animated.View style={animatedIconStyle}>
        <MaterialCommunityIcons
          name={iconName}
          size={22}
          color={isFocused ? Cicero.primary : Cicero.textSecondary}
        />
      </Animated.View>
      <Animated.Text
        style={[
          styles.tabLabel,
          animatedLabelStyle,
          { color: isFocused ? Cicero.primary : Cicero.textSecondary }
        ]}
        numberOfLines={1}
      >
        {label}
      </Animated.Text>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
      tabBar={props => <CustomTabBar {...props} />}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
        }}
      />

      {/* Explicitly include Explore but hide it from navigation */}
      <Tabs.Screen
        name="explore"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="social"
        options={{
          title: 'Social',
          href: '/social',
        }}
      />
      <Tabs.Screen
        name="learn"
        options={{
          title: 'Learn',
          href: '/challenge',
        }}
      />
      <Tabs.Screen
        name="practice"
        options={{
          title: 'Practice',
          href: '/room',
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          href: '/profile',
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  floatingContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 999,
  },
  pillContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 28,
    marginBottom: 10,
    alignItems: 'center',
    // shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 10,
    position: 'relative',
    overflow: 'hidden',
  },
  segmentIndicator: {
    position: 'absolute',
    left: 8 + 3, // inner padding + inset
    top: 6,
    bottom: 6,
    borderRadius: 18,
    backgroundColor: 'rgba(89, 86, 233, 0.10)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(89, 86, 233, 0.18)',
    zIndex: 0,
  },
  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    zIndex: 1, // above indicator
  },
  tabItemContainer: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    includeFontPadding: false as any,
    textAlignVertical: 'center' as any,
    lineHeight: 14,
  },
});
