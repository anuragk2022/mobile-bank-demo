import { Text, View } from 'react-native'
import * as D from '@/lib/data'
import { Card, LineChart, Progress } from './ui'
import { C, font } from './theme'

export function CardSpending({ card: c = D.cards[0] }: { card?: D.BankCardData }) {
  return (
    <Card title="Spending" action={<Text style={font.small}>{c.name}</Text>}>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 6, marginBottom: 10 }}>
        <Text style={{ fontSize: 24, fontWeight: '700', color: C.ink, letterSpacing: -0.5 }}>{D.fmt(c.used)}</Text>
        <Text style={font.small}>of {D.fmt(c.limit, { maximumFractionDigits: 0 })}</Text>
      </View>
      <Progress value={c.used / c.limit} />
      <View style={{ marginTop: 16 }}>
        <LineChart data={D.incomeVsSpend.map((d) => ({ label: d.label, value: d.spend * (c.limit / 15000) }))} height={150} />
      </View>
    </Card>
  )
}
