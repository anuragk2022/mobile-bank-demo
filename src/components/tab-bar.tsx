import { useState } from 'react'
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native'
import { BlurView } from 'expo-blur'
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated'
import type { BottomTabBarProps } from 'expo-router/js-tabs'
import { Icon } from './ui'
import { C } from './theme'
import { tap } from './motion'

export const TABS: Record<string, [string, string]> = {
  index: ['Home', 'home'],
  activity: ['Activity', 'list'],
  cards: ['Cards', 'card'],
  payments: ['Pay', 'send'],
  invest: ['Invest', 'chart'],
}

function TabItem({ focused, label, icon, onPress }: { focused: boolean; label: string; icon: string; onPress: () => void }) {
  const iconStyle = useAnimatedStyle(() => ({ transform: [{ scale: withSpring(focused ? 1.12 : 1, { damping: 12, stiffness: 220 }) }, { translateY: withSpring(focused ? -1 : 0) }] }), [focused])
  return (
    <Pressable onPress={onPress} accessibilityRole="tab" accessibilityState={{ selected: focused }} style={st.item}>
      <Animated.View style={iconStyle}><Icon name={icon} size={21} color={focused ? C.ink : C.faint} stroke={focused ? 2.2 : 1.8} /></Animated.View>
      <Text style={[st.label, { color: focused ? C.ink : C.faint }]}>{label}</Text>
    </Pressable>
  )
}

export function TabBar({ state, navigateToTab, insets }: BottomTabBarProps) {
  const [w, setW] = useState(0)
  const itemW = w / state.routes.length
  const pill = useAnimatedStyle(() => ({ transform: [{ translateX: withSpring(state.index * itemW, { damping: 18, stiffness: 190, mass: 0.7 }) }] }), [state.index, itemW])
  return (
    <View style={[st.wrap, { paddingBottom: Math.max(insets.bottom, 10) }]} pointerEvents="box-none">
      <View style={st.shadow}>
      <View style={st.bar} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
        <BlurView intensity={Platform.OS === 'ios' ? 60 : 0} tint="light" style={StyleSheet.absoluteFill} />
        <View style={[StyleSheet.absoluteFill, { backgroundColor: Platform.OS === 'ios' ? 'rgba(255,255,255,0.72)' : 'rgba(255,255,255,0.96)' }]} />
        {w > 0 && <Animated.View style={[st.pill, { width: itemW - 12 }, pill]} />}
        {state.routes.map((route, i) => {
          const [label, icon] = TABS[route.name] ?? [route.name, 'list']
          return <TabItem key={route.key} focused={state.index === i} label={label} icon={icon}
            onPress={() => { if (state.index !== i) { tap('select'); navigateToTab(route.key) } }} />
        })}
      </View>
      </View>
    </View>
  )
}

const st = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 14 },
  shadow: { borderRadius: 24, shadowColor: '#1C1410', shadowOpacity: 0.12, shadowRadius: 24, shadowOffset: { width: 0, height: 10 }, elevation: 10 },
  bar: { flexDirection: 'row', height: 64, borderRadius: 24, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(28,25,23,0.06)' },
  pill: { position: 'absolute', left: 6, top: 7, bottom: 7, borderRadius: 18, backgroundColor: C.brandSoft },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3 },
  label: { fontSize: 10.5, fontWeight: '600' },
})
