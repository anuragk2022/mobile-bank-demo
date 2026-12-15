import { Text, View } from 'react-native'
import { router } from 'expo-router'
import * as D from '@/lib/data'
import { Card, Delta, Sparkline } from './ui'
import { C, font } from './theme'
import { PressableScale } from './motion'

export function AccountCard({ account: a = D.accounts[0], index: i = 0, hidden = false }: { account?: (typeof D.accounts)[number]; index?: number; hidden?: boolean }) {
  return (
    <PressableScale scaleTo={0.97} onPress={() => router.push('/activity')}>
    <Card style={{ width: 200, gap: 6 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={font.small}>{a.name}</Text><Delta value={a.change} />
      </View>
      <Text style={{ fontSize: 21, fontWeight: '700', color: C.ink, letterSpacing: -0.4 }}>{hidden ? '••••' : D.fmt(a.balance)}</Text>
      <Text style={[font.small, { fontSize: 12 }]}>{a.number}</Text>
      <Sparkline values={D.savingsGrowth.map((p, j) => p.value * (1 + Math.sin(j * 1.3 + i) * 0.03))} color={a.color} width={166} height={30} />
    </Card>
    </PressableScale>
  )
}
