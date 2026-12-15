import { Text, View } from 'react-native'
import { router } from 'expo-router'
import * as D from '@/lib/data'
import { Link, TxRow } from './ui'
import { C } from './theme'

export function RecentActivity({ transactions = D.transactions.slice(0, 5), title = 'Recent activity' }: { transactions?: D.Transaction[]; title?: string }) {
  return (
    <View style={{ gap: 8 }}>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 12 }}>
        <Text style={{ flex: 1, fontSize: 18, fontWeight: '600', letterSpacing: -0.4, color: C.ink }}>{title}</Text>
        <Link onPress={() => router.push('/activity')}>View all</Link>
      </View>
      <View style={{ backgroundColor: C.surface, borderRadius: 20, borderWidth: 1, borderColor: C.line, paddingHorizontal: 16 }}>
        {transactions.map((t, i) => <TxRow key={t.id} t={t} last={i === transactions.length - 1} />)}
      </View>
    </View>
  )
}
