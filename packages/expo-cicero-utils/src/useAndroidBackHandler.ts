import { useEffect } from 'react';
import { BackHandler, Platform } from 'react-native';

/**
 * useAndroidBackHandler
 * Runs the handler when Android hardware back is pressed. Returns a disposer.
 * On iOS/web it does nothing.
 */
export function useAndroidBackHandler(handler: () => boolean | void) {
  useEffect(() => {
    if (Platform.OS !== 'android') return;

    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      const res = handler();
      // Returning true means "we handled it" and prevent default back.
      return res === true;
    });
    return () => sub.remove();
  }, [handler]);
}
