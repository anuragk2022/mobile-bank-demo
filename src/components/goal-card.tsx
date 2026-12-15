import { Text, View } from 'react-native'
import * as D from '@/lib/data'
import { Card, Icon, Ring } from './ui'
import { C, font } from './theme'

export function GoalCard({ goal: g = D.goals[0] }: { goal?: (typeof D.goals)[number] }) {
  return (
    <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
      <View style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: C.brandSoft, alignItems: 'center', justifyContent: 'center' }}><Icon name={g.icon} size={19} color={C.brand} /></View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ fontSize: 14.5, fontWeight: '600', color: C.ink }}>{g.name}</Text>
        <Text style={font.small}>{D.fmt(g.saved, { maximumFractionDigits: 0 })} of {D.fmt(g.target, { maximumFractionDigits: 0 })} · {g.due}</Text>
      </View>
      <Ring value={g.saved / g.target} />
    </Card>
  )
}
