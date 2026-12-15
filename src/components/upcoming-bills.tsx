import { Text, View } from 'react-native'
import * as D from '@/lib/data'
import { Card, s } from './ui'
import { C, font } from './theme'

export function UpcomingBills({ bills = D.bills }: { bills?: D.Bill[] }) {
  return (
    <Card title="Upcoming bills" padded={false}>
      <View style={{ paddingHorizontal: 16, paddingBottom: 4 }}>
        {bills.map((b, i) => (
          <View key={b.name} style={[s.row, i < bills.length - 1 && s.rowLine]}>
            <View style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: C.brandSoft, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 9.5, fontWeight: '700', color: C.brand }}>DEC</Text>
              <Text style={{ fontSize: 15, fontWeight: '700', color: C.ink, marginTop: -2 }}>{b.due.split(' ')[1]}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 14.5, fontWeight: '600', color: C.ink }}>{b.name}</Text>
              <Text style={[font.small, b.auto && { color: C.green }]}>{b.auto ? 'Autopay on' : 'Pay manually'}</Text>
            </View>
            <Text style={{ fontWeight: '600', color: C.ink }}>{D.fmt(b.amount)}</Text>
          </View>
        ))}
      </View>
    </Card>
  )
}
