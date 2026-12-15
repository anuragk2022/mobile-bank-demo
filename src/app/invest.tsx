import { useState } from 'react'
import { Text, View } from 'react-native'
import * as D from '@/lib/data'
import { Card, Delta, LineChart, Screen, Segmented } from '@/components/ui'
import { AllocationCard } from '@/components/allocation-card'
import { GoalCard } from '@/components/goal-card'
import { HoldingsList } from '@/components/holdings-list'
import { font } from '@/components/theme'

export default function Invest() {
  const [range, setRange] = useState('1Y')
  const value = D.holdings.reduce((t, h) => t + h.value, 0)
  const data = range === '1Y' ? D.portfolio : D.portfolio.slice(range === '6M' ? 6 : 9)

  return (
    <Screen title="Invest" subtitle="LSG Invest · •••• 1174">
      <View style={{ gap: 4 }}>
        <Text style={font.small}>Portfolio value</Text>
        <Text style={[font.display, { fontSize: 36 }]}>{D.fmt(value)}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}><Delta value={5.6} /><Text style={font.small}>+{D.fmt(12480.33)} all time</Text></View>
      </View>

      <Card title="Performance" action={<Segmented options={['3M', '6M', '1Y']} value={range} onChange={setRange} />}>
        <LineChart data={data} height={190} />
      </Card>

      <AllocationCard />

      <HoldingsList />

      <Text style={[font.title, { fontSize: 18, marginTop: 4 }]}>Savings goals</Text>
      {D.goals.map((g) => <GoalCard key={g.name} goal={g} />)}
    </Screen>
  )
}
