import { useState } from 'react'
import { Text, View } from 'react-native'
import * as D from '@/lib/data'
import { Card, Delta, LineChart, Segmented } from './ui'
import { C } from './theme'

export function NetWorthCard() {
  const [range, setRange] = useState('1Y')
  const chart = range === '1Y' ? D.savingsGrowth.map((p, i) => ({ label: p.label, value: 120000 + p.value * 0.55 + i * 1400 }))
    : D.balanceTrend.slice(range === '30D' ? 0 : 23).map((p) => ({ label: p.label, value: p.value + 131000 }))
  return (
    <Card title="Net worth" action={<Segmented options={['7D', '30D', '1Y']} value={range} onChange={setRange} />}>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 8, marginBottom: 8 }}>
        <Text style={{ fontSize: 24, fontWeight: '700', color: C.ink, letterSpacing: -0.5 }}>{D.fmt(chart[chart.length - 1].value, { maximumFractionDigits: 0 })}</Text>
        <Delta value={range === '1Y' ? 18.6 : 4.2} />
      </View>
      <LineChart data={chart} height={170} />
    </Card>
  )
}
