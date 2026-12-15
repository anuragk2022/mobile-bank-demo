import { Text, View } from 'react-native'
import * as D from '@/lib/data'
import { Card, Donut } from './ui'
import { C } from './theme'

const allocColors = ['#14532D', '#2F9E5B', '#5BB883', '#93D0AD', '#D3E9DC']

export function AllocationCard({ holdings = D.holdings }: { holdings?: typeof D.holdings }) {
  const value = holdings.reduce((t, h) => t + h.value, 0)
  const alloc = holdings.map((h, i) => ({ name: h.ticker, value: h.value, color: allocColors[i % allocColors.length] }))
  return (
    <Card title="Allocation">
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 18 }}>
        <Donut data={alloc} size={128} stroke={16} label="Invested" value={D.fmt(value / 1000, { maximumFractionDigits: 1 }) + 'k'} />
        <View style={{ flex: 1, gap: 9 }}>
          {alloc.map((a) => (
            <View key={a.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: a.color }} />
              <Text style={{ flex: 1, fontSize: 13, color: C.ink }}>{a.name}</Text>
              <Text style={{ fontSize: 13, fontWeight: '600', color: C.ink }}>{Math.round((a.value / value) * 100)}%</Text>
            </View>
          ))}
        </View>
      </View>
    </Card>
  )
}
