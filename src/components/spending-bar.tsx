import { StyleSheet, Text, View } from 'react-native'
import * as D from '@/lib/data'
import { C, R } from './theme'

/** This month's spending as one stacked bar with the top four categories. */
export function SpendingBar({ categories = D.categories }: { categories?: typeof D.categories }) {
  const spent = categories.reduce((t, c) => t + c.value, 0)
  const whole = (n: number) => D.fmt(n, { maximumFractionDigits: 0 })
  return (
    <View style={st.panel}>
      <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
        <Text style={st.title}>Spent this month</Text>
        <Text style={st.total}>{whole(spent)}</Text>
      </View>
      <View style={{ flexDirection: 'row', height: 8, gap: 2 }}>
        {categories.map((c) => <View key={c.name} style={{ flex: c.value, backgroundColor: c.color, borderRadius: 4 }} />)}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', rowGap: 10 }}>
        {categories.slice(0, 4).map((c) => (
          <View key={c.name} style={st.legend}>
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: c.color }} />
            <Text style={{ flex: 1, fontSize: 12.5, color: C.muted }} numberOfLines={1}>{c.name}</Text>
            <Text style={st.value}>{whole(c.value)}</Text>
          </View>
        ))}
      </View>
    </View>
  )
}

const st = StyleSheet.create({
  panel: { backgroundColor: C.surface, borderRadius: R.lg - 2, borderWidth: 1, borderColor: C.line, padding: 16, gap: 14 },
  title: { flex: 1, fontSize: 16, fontWeight: '600', letterSpacing: -0.4, color: C.ink },
  total: { fontSize: 17, fontWeight: '600', letterSpacing: -0.3, color: C.ink, fontVariant: ['tabular-nums'] },
  legend: { width: '50%', flexDirection: 'row', alignItems: 'center', gap: 8, paddingRight: 8 },
  value: { fontSize: 12.5, fontWeight: '600', color: C.ink, fontVariant: ['tabular-nums'] },
})
