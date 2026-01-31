import { doAPICall } from '@/src/apiHandler';
import { Audio } from 'expo-av';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { getSettings } from '../src/settings';

const DEFAULT_SOUND = 'https://actions.google.com/sounds/v1/alarms/beep_short.ogg';

const COLORS = [
  '#007AFF', // Blue
  '#FF3B30', // Red
  '#34C759', // Green
  '#FF9500', // Orange
  '#AF52DE', // Purple
  '#00C7FD', // Cyan
  '#FF2D55', // Pink
  '#A2845E', // Brown
];

function getRandomColor(): string {
  return COLORS[Math.floor(Math.random() * COLORS.length)];
}

export default function Index() {
  const [isClicked, setIsClicked] = useState(false);
  const [buttonColor, setButtonColor] = useState(getRandomColor());
  const soundRef = useRef<Audio.Sound | null>(null);
  const pulseScale = useSharedValue(1);
  const { width, height } = useWindowDimensions();
  const buttonSize = Math.min(width, height) * 0.7; // 70% of the smaller screen dimension
  const router = useRouter();

  useEffect(() => {
    const s = getSettings();
    if (!s.name || !s.code) {
      // Defer navigation to avoid navigating before root layout mounts
      const t = setTimeout(() => router.replace('/config'), 0);
      return () => clearTimeout(t);
    }
  }, [router]);

  useEffect(() => {
    // Initialize button with random color
    setButtonColor(getRandomColor());
    // Start pulse animation on mount
    pulseScale.value = withRepeat(
      withTiming(1.15, {
        duration: 800,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );

    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync().catch(() => {});
        soundRef.current = null;
      }
    };
  }, [pulseScale]);

  const animatedButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  async function handlePress() {
    setIsClicked(true);
    const s = getSettings();

    doAPICall('getState');
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handlePress}
        style={styles.buttonContainer}
        accessibilityRole="button"
      >
        <Animated.View
          style={[
            styles.button,
            animatedButtonStyle,
            { backgroundColor: isClicked ? '#A9A9A9' : buttonColor },
            { width: buttonSize, height: buttonSize, borderRadius: buttonSize / 2 },
          ]}
        >
          <Text
            style={[
              styles.buttonText,
              { fontSize: Math.max(16, Math.round(buttonSize * 0.14)) },
            ]}
          >
            BUZZ
          </Text>
        </Animated.View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  buttonContainer: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    aspectRatio: 1,
  },
  button: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: '#007AFF',
    borderRadius: 10000,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
