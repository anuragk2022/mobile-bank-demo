import { Text, View } from 'react-native'
import * as D from '@/lib/data'
import { Card, Delta, Sparkline, s } from './ui'
import { C } from './theme'

export function HoldingsList({ holdings = D.holdings }: { holdings?: typeof D.holdings }) {
  return (
    <Card title="Holdings" padded={false}>
      <View style={{ paddingHorizontal: 16, paddingBottom: 4 }}>
        {holdings.map((h, i) => (
          <View key={h.ticker} style={[s.row, i < holdings.length - 1 && s.rowLine]}>
            <View style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: C.brandSoft, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 11, fontWeight: '800', color: C.brand }}>{h.ticker.slice(0, 4)}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 14.5, fontWeight: '600', color: C.ink }} numberOfLines={1}>{h.name}</Text>
              <Delta value={h.change} />
            </View>
            <Sparkline values={D.portfolio.map((p, j) => p.value + Math.sin(j * (i + 1)) * 4000)} color={h.change >= 0 ? C.green : C.red} width={56} height={26} />
            <Text style={{ fontWeight: '600', color: C.ink, minWidth: 82, textAlign: 'right' }}>{D.fmt(h.value, { maximumFractionDigits: 0 })}</Text>
          </View>
        ))}
      </View>
    </Card>
  )
}
