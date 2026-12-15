import { useMemo, useState } from 'react'
import { ScrollView, Text } from 'react-native'
import * as D from '@/lib/data'
import { Card, Chip, Icon, Screen, TxRow } from '@/components/ui'
import { CashFlowSummary } from '@/components/cash-flow-summary'
import { SearchField } from '@/components/search-field'
import { C, font } from '@/components/theme'
import Animated, { FadeInDown, FadeOut, LinearTransition } from 'react-native-reanimated'

const filters = ['All', 'Income', 'Groceries', 'Dining', 'Shopping', 'Transport', 'Subscriptions']

export default function Activity() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const rows = useMemo(() => D.transactions.filter((t) => (cat === 'All' || t.category === cat) && t.name.toLowerCase().includes(q.toLowerCase())), [q, cat])
  const groups = rows.reduce<Record<string, D.Transaction[]>>((g, t) => { (g[t.date] ||= []).push(t); return g }, {})

  return (
    <Screen title="Activity" subtitle="November 2026">
      <CashFlowSummary transactions={rows} />

      <SearchField value={q} onChange={setQ} />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20 }} contentContainerStyle={{ gap: 8, paddingHorizontal: 20 }}>
        {filters.map((f) => <Chip key={f} label={f} on={cat === f} onPress={() => setCat(f)} />)}
      </ScrollView>

      {Object.entries(groups).map(([date, items], gi) => (
        <Animated.View key={`${cat}-${date}`} entering={FadeInDown.delay(Math.min(gi, 6) * 50).duration(380)} exiting={FadeOut.duration(150)} layout={LinearTransition.springify().damping(18)} style={{ gap: 8 }}>
          <Text style={[font.label, { marginLeft: 4 }]}>{date.replace(', 2026', '')}</Text>
          <Card padded={false} style={{ paddingHorizontal: 16 }}>
            {items.map((t, i) => <TxRow key={t.id} t={t} last={i === items.length - 1} />)}
          </Card>
        </Animated.View>
      ))}
      {!rows.length && (
        <Card style={{ alignItems: 'center', gap: 6, paddingVertical: 32 }}>
          <Icon name="search" size={22} color={C.faint} />
          <Text style={font.title}>No matches</Text>
          <Text style={font.small}>Try another search or category.</Text>
        </Card>
      )}
    </Screen>
  )
}
