import { View } from 'react-native'
import { router } from 'expo-router'
import * as D from '@/lib/data'
import { Card, Link, TxRow } from './ui'

export function RecentActivity({ transactions = D.transactions.slice(0, 5) }: { transactions?: D.Transaction[] }) {
  return (
    <Card title="Recent activity" action={<Link onPress={() => router.push('/activity')}>View all</Link>} padded={false}>
      <View style={{ paddingHorizontal: 16, paddingBottom: 4 }}>
        {transactions.map((t, i) => <TxRow key={t.id} t={t} last={i === transactions.length - 1} />)}
      </View>
    </Card>
  )
}
