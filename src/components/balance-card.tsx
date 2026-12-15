import { Pressable, StyleSheet, Text, View } from 'react-native'
import { router } from 'expo-router'
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated'
import Svg, { Circle, Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { useState } from 'react'
import * as D from '@/lib/data'
import { Button, Icon } from './ui'
import { C, R } from './theme'
import { tap, useCountUp } from './motion'

const total = D.accounts.reduce((t, a) => t + a.balance, 0)

export function BalanceCard({ hidden: hiddenProp, onToggleHidden }: { hidden?: boolean; onToggleHidden?: () => void }) {
  const [own, setOwn] = useState(false)
  const hidden = hiddenProp ?? own
  const toggle = onToggleHidden ?? (() => setOwn(!own))
  const shown = useCountUp(total)
  const [whole, cents] = D.fmt(shown).split('.')
  return (
    <View style={{ borderRadius: R.xl, overflow: 'hidden', padding: 22, gap: 22, backgroundColor: C.ink, shadowColor: '#1C1410', shadowOpacity: 0.25, shadowRadius: 24, shadowOffset: { width: 0, height: 14 }, elevation: 8 }}>
      <Svg width="100%" height="100%" style={StyleSheet.absoluteFill}>
        <Defs><LinearGradient id="hero" x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor="#34302E" /><Stop offset="1" stopColor="#121010" /></LinearGradient></Defs>
        <Rect width="100%" height="100%" fill="url(#hero)" />
        {[0, 1, 2, 3].map((i) => <Circle key={i} cx="100%" cy="0" r={50 + i * 36} fill="none" stroke="#fff" strokeOpacity={0.05} />)}
      </Svg>
      <View style={{ gap: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>Total balance</Text>
          <Pressable onPress={() => { tap('select'); toggle() }} hitSlop={8} accessibilityRole="button" accessibilityLabel={hidden ? 'Show balance' : 'Hide balance'}>
            <Icon name={hidden ? 'eyeOff' : 'eye'} size={15} color="rgba(255,255,255,0.6)" />
          </Pressable>
        </View>
        <Animated.View key={hidden ? 'h' : 'v'} entering={FadeIn.duration(250)} exiting={FadeOut.duration(120)}>
          <Text style={{ fontSize: 40, fontWeight: '600', letterSpacing: -1.4, color: '#fff', fontVariant: ['tabular-nums'] }} numberOfLines={1} adjustsFontSizeToFit>
            {hidden ? '••••••••' : whole}{!hidden && <Text style={{ color: 'rgba(255,255,255,0.45)' }}>.{cents}</Text>}
          </Text>
        </Animated.View>
        <Text style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.6)' }}><Text style={{ color: '#6FD39A', fontWeight: '600' }}>↗ 4.2%</Text>  this month · {D.accounts.length} accounts</Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Button label="Send money" icon="arrowUp" variant="ghost" style={{ flex: 1, height: 46, borderColor: '#fff' }} onPress={() => router.push('/payments')} />
        <Button label="Request" icon="arrowDown" variant="ghost" style={{ flex: 1, height: 46, backgroundColor: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.35)' }} color="#fff" onPress={() => router.push('/payments')} />
      </View>
    </View>
  )
}
