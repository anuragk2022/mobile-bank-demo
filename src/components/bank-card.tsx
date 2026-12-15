import { Text, View } from 'react-native'
import Svg, { Circle, Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import * as D from '@/lib/data'
import { Icon } from './ui'
import { C } from './theme'

const themes: Record<string, [string, string]> = { dark: ['#3A3330', '#1B1817'], indigo: ['#FF9A76', '#C4282E'], sky: ['#EDEAE7', '#C9C4C0'] }

export function BankCard({ card = D.cards[0], width = 335 }: { card?: D.BankCardData; width?: number }) {
  const [a, b] = themes[card.theme]
  const light = card.theme === 'sky'
  const fg = light ? C.ink : '#fff'
  return (
    <View style={{ width, height: width * 0.62, borderRadius: 20, overflow: 'hidden', padding: 20, justifyContent: 'space-between', opacity: card.frozen ? 0.6 : 1 }}>
      <Svg style={{ position: 'absolute', inset: 0 } as never} width={width} height={width * 0.62}>
        <Defs><LinearGradient id={`c${card.id}`} x1="1" y1="0" x2="0" y2="1"><Stop offset="0" stopColor={a} /><Stop offset="1" stopColor={b} /></LinearGradient></Defs>
        <Rect width="100%" height="100%" fill={`url(#c${card.id})`} />
        {[0, 1, 2, 3, 4, 5].map((i) => <Circle key={i} cx={width} cy={0} r={40 + i * 30} fill="none" stroke={light ? '#000' : '#fff'} strokeOpacity={0.06} />)}
      </Svg>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ color: fg, fontWeight: '800', fontSize: 16, letterSpacing: -0.3 }}>LSG</Text>
        <Text style={{ color: fg, opacity: 0.85, fontSize: 13, fontWeight: '600' }}>{card.type}</Text>
      </View>
      <View style={{ width: 38, height: 28, borderRadius: 6, backgroundColor: '#D6C79A' }} />
      <Text style={{ color: fg, fontSize: 18, letterSpacing: 2, fontVariant: ['tabular-nums'] }}>•••• •••• •••• {card.last4}</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ color: fg, opacity: 0.9, fontSize: 13 }}>{D.user.name}</Text>
        <Text style={{ color: fg, opacity: 0.9, fontSize: 13 }}>{card.exp}</Text>
      </View>
      {card.frozen && (
        <View style={{ position: 'absolute', right: 16, bottom: 52, flexDirection: 'row', gap: 4, alignItems: 'center', backgroundColor: 'rgba(255,255,255,.9)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 }}>
          <Icon name="lock" size={12} /><Text style={{ fontSize: 11, fontWeight: '600' }}>Frozen</Text>
        </View>
      )}
    </View>
  )
}
