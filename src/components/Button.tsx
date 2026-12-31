import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, space, text } from '../theme';

type Props = {
  label: string;
  onPress: () => void;
};

// Figma: "Button / Core", Primary, Big.
export function Button({ label, onPress }: Props) {
  return (
    // The wrapper clips the Android ripple to the round corners.
    <View style={styles.clip}>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        android_ripple={{ color: colors.violetSoft }}
        style={({ pressed }) => [styles.button, pressed && Platform.OS === 'ios' && styles.pressed]}
      >
        <Text style={styles.label}>{label}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  clip: {
    borderRadius: radius.round,
    overflow: 'hidden',
  },
  button: {
    minHeight: 48,
    justifyContent: 'center',
    paddingVertical: space.s12,
    paddingHorizontal: space.s24,
    backgroundColor: colors.violet,
  },
  pressed: {
    opacity: 0.85,
  },
  label: {
    ...text.strong,
    color: colors.canvas,
    textAlign: 'center',
  },
});
