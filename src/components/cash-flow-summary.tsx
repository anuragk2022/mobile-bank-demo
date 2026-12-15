import { Text, View } from 'react-native'
import * as D from '@/lib/data'
import { Card, Icon } from './ui'
import { C, font } from './theme'

export function CashFlowSummary({ transactions: rows = D.transactions }: { transactions?: D.Transaction[] }) {
  const inflow = rows.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0)
  const outflow = rows.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0)
  return (
    <View style={{ flexDirection: 'row', gap: 12 }}>
      <Card style={{ flex: 1, gap: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}><Icon name="arrowDown" size={14} color={C.green} /><Text style={font.small}>Money in</Text></View>
        <Text style={{ fontSize: 19, fontWeight: '700', color: C.green, letterSpacing: -0.3 }}>+{D.fmt(inflow, { maximumFractionDigits: 0 })}</Text>
      </Card>
      <Card style={{ flex: 1, gap: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}><Icon name="arrowUp" size={14} color={C.brand} /><Text style={font.small}>Money out</Text></View>
        <Text style={{ fontSize: 19, fontWeight: '700', color: C.ink, letterSpacing: -0.3 }}>−{D.fmt(Math.abs(outflow), { maximumFractionDigits: 0 })}</Text>
      </Card>
    </View>
  )
}
