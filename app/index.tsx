import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '../src/components/Button';
import { getWelcomeSeen, saveWelcomeSeen } from '../src/data/settings';
import { colors, space, text } from '../src/theme';

// The first Welcome screen from Figma. Phase 4 adds the other three.
// Everything fits on one screen: the picture and the gaps shrink on small phones.
export default function Index() {
  const { width } = useWindowDimensions();
  // Narrow phones get smaller side gaps, so the title stays on two lines.
  const sideSpace = width < 380 ? space.s32 : space.s48;

  // The test line of Phase 3. Phase 4 removes it. Nothing shows until we know the answer.
  const [saved, setSaved] = useState<'yes' | 'no' | 'error'>();

  useEffect(() => {
    getWelcomeSeen().then(
      // A tap may have answered first, so keep what is there.
      (seen) => setSaved((current) => current ?? (seen ? 'yes' : 'no')),
      () => setSaved('error'),
    );
  }, []);

  function save() {
    saveWelcomeSeen().then(
      () => setSaved('yes'),
      () => setSaved('error'),
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      {/* It only scrolls if the text cannot fit, for example with very large text. */}
      <ScrollView contentContainerStyle={styles.content} alwaysBounceVertical={false}>
        <View style={styles.pictureArea}>
          {/* Only decoration, so screen readers skip it. */}
          <Image
            testID="welcome-picture"
            source={require('../assets/illustrations/rainbow.png')}
            resizeMode="contain"
            style={styles.picture}
          />
        </View>
        <View style={[styles.words, { paddingHorizontal: sideSpace }]}>
          <Text accessibilityRole="header" style={styles.title}>
            Design a meaningful life
          </Text>
          <Text style={styles.sentence}>
            Welcome to this deeply transforming journey designed to change your life and career into
            one full of purpose!{'\n'}This app offers you the most effective coaching methods right
            in your pocket.
          </Text>
        </View>
        <View style={styles.aboveButton} />
        <View style={styles.actions}>
          {/* There is no next screen yet. */}
          <Button label="What to expect?" onPress={save} />
          {saved && <Text style={styles.testLine}>Saved on this phone: {saved}</Text>}
        </View>
        <View style={styles.belowButton} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.yellowLight,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  // The free height goes mostly to the picture. 346 is its size in Figma.
  pictureArea: {
    flexGrow: 6,
    flexBasis: 0,
    minHeight: 96,
    maxHeight: 346,
  },
  picture: {
    flex: 1,
    width: '100%',
  },
  words: {
    gap: space.s16,
    paddingTop: space.s16,
  },
  title: {
    ...text.display,
    color: colors.violet,
  },
  sentence: {
    ...text.body,
    color: colors.muted,
  },
  // The gaps around the button: as in Figma when there is room, 16 when there is not.
  aboveButton: {
    flexGrow: 1,
    flexBasis: 0,
    minHeight: space.s16,
    maxHeight: space.s48 + space.s16,
  },
  actions: {
    alignItems: 'center',
    paddingHorizontal: space.s24,
    gap: space.s8,
  },
  testLine: {
    ...text.small,
    color: colors.muted,
  },
  belowButton: {
    flexGrow: 1,
    flexBasis: 0,
    minHeight: space.s16,
    maxHeight: space.s48,
  },
});
