import { Text, View } from 'react-native'
import { router } from 'expo-router'
import * as D from '@/lib/data'
import { Card, Donut, Link } from './ui'
import { C } from './theme'

export function SpendingCard({ categories = D.categories }: { categories?: typeof D.categories }) {
  const spent = categories.reduce((t, c) => t + c.value, 0)
  return (
    <Card title="Spending this month" action={<Link onPress={() => router.push('/activity')}>Details</Link>}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 18 }}>
        <Donut data={categories} size={132} stroke={16} label="Spent" value={D.fmt(spent, { maximumFractionDigits: 0 })} />
        <View style={{ flex: 1, gap: 9 }}>
          {categories.slice(0, 5).map((c) => (
            <View key={c.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: c.color }} />
              <Text style={{ flex: 1, fontSize: 13, color: C.ink }}>{c.name}</Text>
              <Text style={{ fontSize: 13, fontWeight: '600', color: C.ink }}>{D.fmt(c.value, { maximumFractionDigits: 0 })}</Text>
            </View>
          ))}
        </View>
      </View>
    </Card>
  )
}
