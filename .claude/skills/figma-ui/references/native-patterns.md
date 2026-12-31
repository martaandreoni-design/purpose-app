# Native patterns

How each Figma pattern behaves on iOS and Android. Checked on 2026-12-31 against
the installed Expo Router 58.1 and React Native Screens 4.31. If the SDK changes,
check the types in `node_modules/expo-router/build` again.

Contents: Tabs · Back and headers · Sheets · Dialogs and modals · Lists and
swiping · Inputs and keyboard · Touch and feedback · Screen sizes · Pictures · Large text

## Tabs

Use `NativeTabs`, not a drawn copy of the Figma pill. The system bar gives the
right height, safe area, screen reader support and habits (tap again to go to the
top). On iOS 26 and newer the system bar is itself a floating pill, close to the
Figma one. On Android it is the Material bar, full width, and our lavender marks
the selected tab.

This is a visible difference from Figma. Tell the owner when you first build it.

```tsx
import { NativeTabs } from 'expo-router/native-tabs';

<NativeTabs tintColor={colors.violet} indicatorColor={colors.lavender} backgroundColor={colors.white}>
  <NativeTabs.Trigger name="path">
    <NativeTabs.Trigger.Icon src={pathIcon} renderingMode="template" />
    <NativeTabs.Trigger.Label>Path</NativeTabs.Trigger.Label>
  </NativeTabs.Trigger>
</NativeTabs>
```

- Set the Android colours yourself. Otherwise it takes colours from the wallpaper.
- iOS 26 ignores `backgroundColor`; the system draws the glass.
- The MVP has two tabs, Path and You. Figma also shows Learn; leave it out (D006).

## Back and headers

Use the header of the native `Stack`. Then the iOS edge swipe, the Android back
gesture and screen readers work without extra code.

- **iOS:** arrow plus the previous title, as in Figma. The system fills in the
  title. Do not write it by hand: it is wrong when people come from elsewhere.
- **Android:** arrow only. This is the platform rule, so it differs from Figma.
- The big serif title is normal content below the header. Leave the header title
  empty, but give each screen a `title` so the next screen can show it.

```tsx
<Stack.Screen
  options={{
    title: 'Your values',
    headerTitle: '',
    headerTintColor: colors.violet,
    headerShadowVisible: false,
    headerStyle: { backgroundColor: colors.mintLight },
  }}
/>
```

- Never block back to protect unsaved work. We save after every change.
- "Next" pushes a screen. "Pause" on success goes back to Home; it must not push a
  second Home.
- Going back from success must not reopen a finished flow by surprise.

## Sheets

The "Add event" sheet is a route with `presentation: 'formSheet'`. The system then
gives dragging, dimming, and Android back.

```tsx
<Stack.Screen
  name="add-event"
  options={{
    presentation: 'formSheet',
    sheetAllowedDetents: 'fitToContents',
    sheetGrabberVisible: true,
    sheetCornerRadius: radius.r24,
    headerShown: false,
  }}
/>
```

- The grabber option works on iOS only. On Android, draw Figma's small bar.
- Android allows three heights at most.
- Keep the close button from Figma. Not everybody can swipe.
- Swiping the sheet away must not lose text. Save a draft.
- Test `fitToContents` with the keyboard open, on both phones.

## Dialogs and modals

| Need | Use |
|---|---|
| A yes or no question that cannot be undone, such as delete | `Alert.alert`, with `style: 'destructive'` for the delete action |
| A calm choice in our own style ("Pause your path?") | Dialog / Confirm in a React Native `Modal` |
| Reading, such as "Reflection tip" | Modal from Figma in a React Native `Modal` |

For `Modal`: set `transparent` and `animationType="fade"`, close it in
`onRequestClose` (Android back), and set `accessibilityViewIsModal` on the card.
Limit its height to the window minus the safe areas, and let the text scroll.

If something can be undone, offer undo instead of a question.

## Lists and swiping

- Long lists, such as 50 values, use `FlatList`. Never put one in a `ScrollView`
  that scrolls the same way. In Figma the list scrolls inside a card; prefer to let
  the whole screen scroll, with the Actions bar fixed.
- Use the native scroll indicator, not Figma's drawn bar.
- Swipe cards (life stages, inspiring people) use a horizontal `FlatList` with
  `snapToInterval` and `decelerationRate="fast"`. Show part of the next card, as in
  Figma: card width = window width − 79, up to 360.
- Dots alone do not tell a screen reader where it is. Add a label such as "Infancy,
  1 of 8", and buttons as another way to move.

## Inputs and keyboard

- Every input has a visible label. The placeholder is only an example.
- `KeyboardAvoidingView` with `behavior="padding"` on iOS. Test Android; the app
  draws edge to edge, so the keyboard can cover the field.
- `keyboardShouldPersistTaps="handled"` on the scroll view, or the first tap on
  "Add" only closes the keyboard.
- Input text is at least 16.

## Touch and feedback

- Use `Pressable`. Show the pressed state on iOS, and `android_ripple` on Android.
- Touch areas: 44 × 44 on iOS and 48 × 48 on Android. These library parts are
  smaller, so add `hitSlop`: Text button 28, pills S 28 and M 36, small button 32,
  and the icon button 45 on Android. Leave enough space so areas do not overlap.
- Set `accessibilityRole` and `accessibilityState` (`selected`, `checked`,
  `disabled`). An icon-only button needs an `accessibilityLabel`.
- Respect reduced motion: `useReducedMotion` from Reanimated.

## Screen sizes

The common widths. Figma is drawn at 393.

| Width | Phones | What to watch |
|---|---|---|
| 320 | Very small, or a zoomed display | Must work; may scroll more |
| 360 | Many Android phones | Two buttons side by side, long pills |
| 375 | iPhone SE and mini | Short: 667 high. The Actions bar takes space |
| 390–402 | Most iPhones | The Figma size |
| 412 | Pixel and large Android | |
| 430–440 | Pro Max and Plus | Do not stretch illustrations |
| 600 and up | Tablets, open foldables | Limit the width, centre the content |

- Lay out with flex, `maxWidth` and `aspectRatio`. A width copied from Figma, such
  as 340, is really "the screen minus its edges".
- Size from `useWindowDimensions`, so rotation and split screen work.
- A screen that fits in Figma must fit on the phone. Keep a `ScrollView` with
  `flexGrow: 1` only as a fallback for large text. The Actions bar stays at the bottom, above the
  safe area: `paddingBottom: Math.max(insets.bottom, 16)`.
- Illustrations: up to 346. Give them the free height, so they shrink on short
  phones. `app/index.tsx` shows how.
- From 600 wide, keep content at 560 at most, centred. `[PROPOSED]`: tablets are
  not designed in Figma.
- `app.json` asks for portrait, but Android 16 ignores that on screens of 600 and
  wider. It also allows iPad. So landscape can happen there: scroll, do not clip.

## Pictures

The pictures and icons are SVG, and React Native cannot draw SVG by itself. That needs
a package, such as `expo-image` or `react-native-svg`. None is installed yet, so ask the
owner in the first phase that shows a picture. Hide decorative pictures from screen
readers.

## Large text

- Never switch off font scaling. Use `minHeight`, not `height`, on buttons, pills
  and cards, so they grow.
- When the text is very large, stack the two buttons of the Actions bar. Use
  `fontScale` from `useWindowDimensions`; about 1.5 is a good point.
- Only cut text with `numberOfLines` where the full text can be read elsewhere.
