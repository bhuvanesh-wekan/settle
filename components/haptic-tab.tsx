import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { PlatformPressable } from '@react-navigation/elements';
import * as Haptics from 'expo-haptics';
import posthog from 'posthog-react-native'

export function HapticTab(props: BottomTabBarButtonProps) {
posthog.capture('fn_haptictab')
  return (
    <PlatformPressable
      {...props}
      onPressIn={(ev) => {
posthog.capture('fn_haptic_tab_l9')
        if (process.env.EXPO_OS === 'ios') {
          // Add a soft haptic feedback when pressing down on the tabs.
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        props.onPressIn?.(ev);
      }}
    />
  );
}
