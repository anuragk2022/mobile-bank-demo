// Animation building blocks (react-native-reanimated + expo-haptics).
import { useEffect, useState, type ReactNode } from 'react'
import { Platform, Pressable, StyleSheet, type PressableProps, type StyleProp, type ViewStyle } from 'react-native'
import * as Haptics from 'expo-haptics'
import Animated, { Easing, FadeInDown, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated'

export const spring = { damping: 16, stiffness: 180, mass: 0.8 }

export function tap(kind: 'light' | 'select' | 'success' = 'light') {
  if (Platform.OS === 'web') return
  if (kind === 'select') Haptics.selectionAsync()
  else if (kind === 'success') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
  else Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
}

/** Staggered fade + rise on mount. */
export function Reveal({ children, i = 0, style }: { children: ReactNode; i?: number; style?: StyleProp<ViewStyle> }) {
  return (
    <Animated.View entering={FadeInDown.delay(60 + i * 70).duration(520).easing(Easing.out(Easing.cubic))} style={style}>
      {children}
    </Animated.View>
  )
}

/** Pressable that springs down on touch and gives a light haptic. */
export function PressableScale({ children, style, onPress, scaleTo = 0.96, haptic = true, ...rest }: PressableProps & { children: ReactNode; style?: StyleProp<ViewStyle>; scaleTo?: number; haptic?: boolean }) {
  const scale = useSharedValue(1)
  const anim = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }))
  // Layout props must live on the outer Pressable so flex/width/alignSelf still work.
  const flat = StyleSheet.flatten(style) ?? {}
  const outerKeys = ['flex', 'flexGrow', 'flexShrink', 'flexBasis', 'alignSelf', 'width', 'minWidth', 'maxWidth', 'margin', 'marginTop', 'marginBottom', 'marginLeft', 'marginRight', 'marginHorizontal', 'marginVertical'] as const
  const outer: ViewStyle = {}
  const inner: Record<string, unknown> = { ...flat }
  for (const k of outerKeys) if (k in flat) { (outer as Record<string, unknown>)[k] = flat[k]; delete inner[k] }
  return (
    <Pressable {...rest} style={outer}
      onPressIn={() => scale.set(withSpring(scaleTo, spring))}
      onPressOut={() => scale.set(withSpring(1, spring))}
      onPress={(e) => { if (haptic) tap(); onPress?.(e) }}>
      <Animated.View style={[inner as ViewStyle, outer.width != null || outer.flex != null || outer.alignSelf === 'stretch' ? { width: '100%' } : null, anim]}>{children}</Animated.View>
    </Pressable>
  )
}

/** Counts up from 0 to `value` with an ease-out curve. */
export function useCountUp(value: number, duration = 1100, delay = 150) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let raf = 0
    let start = 0
    const t0 = setTimeout(() => {
      const step = (t: number) => {
        if (!start) start = t
        const p = Math.min(1, (t - start) / duration)
        setN(value * (1 - Math.pow(1 - p, 4)))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }, delay)
    return () => { clearTimeout(t0); cancelAnimationFrame(raf) }
  }, [value, duration, delay])
  return n
}

/** 0 → 1 progress value that animates on mount (and when `key` changes). */
export function useProgress(key: unknown = 0, duration = 1000, delay = 120) {
  const p = useSharedValue(0)
  useEffect(() => {
    p.set(0)
    const t = setTimeout(() => p.set(withTiming(1, { duration, easing: Easing.out(Easing.cubic) })), delay)
    return () => clearTimeout(t)
  }, [key, duration, delay, p])
  return p
}
