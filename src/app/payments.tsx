import { useState } from 'react'
import { Text, View } from 'react-native'
import * as D from '@/lib/data'
import { Button, Card, Icon, Screen } from '@/components/ui'
import { AmountInput } from '@/components/amount-input'
import { ContactPicker } from '@/components/contact-picker'
import { UpcomingBills } from '@/components/upcoming-bills'
import { C, font } from '@/components/theme'
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated'
import { PressableScale, tap } from '@/components/motion'

export default function Payments() {
  const [to, setTo] = useState(D.contacts[0])
  const [amount, setAmount] = useState('250')
  const [from, setFrom] = useState(D.accounts[0])
  const [sent, setSent] = useState(false)
  const n = Number(amount) || 0
  const sources = D.accounts.filter((a) => a.balance > 0)

  return (
    <Screen title="Payments" subtitle="Move money">
      <Card style={{ gap: 14 }}>
        {sent ? (
          <Animated.View entering={FadeIn.duration(300)} style={{ alignItems: 'center', gap: 8, paddingVertical: 20 }}>
            <Animated.View entering={ZoomIn.springify().damping(10).stiffness(160)} style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: C.greenSoft, alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={34} color={C.green} stroke={2.6} /></Animated.View>
            <Text style={[font.display, { fontSize: 26 }]}>{D.fmt(n)} sent</Text>
            <Text style={font.small}>to {to.name} · arrives instantly</Text>
            <Button label="Make another payment" variant="soft" style={{ marginTop: 10, alignSelf: 'stretch' }} onPress={() => setSent(false)} />
          </Animated.View>
        ) : (
          <>
            <Text style={font.title}>Send money</Text>
            <ContactPicker selected={to} onSelect={setTo} />

            <AmountInput value={amount} onChange={setAmount} recipient={to.name} />

            <View style={{ gap: 8 }}>
              <Text style={font.label}>From</Text>
              {sources.map((a) => {
                const on = a.id === from.id
                return (
                  <PressableScale key={a.id} scaleTo={0.98} onPress={() => setFrom(a)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: on ? C.ink : C.lineStrong, backgroundColor: C.surface }}>
                    <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: a.color, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#fff', fontWeight: '700' }}>{a.name[0]}</Text></View>
                    <View style={{ flex: 1 }}><Text style={{ fontWeight: '600', color: C.ink }}>{a.name}</Text><Text style={font.small}>{a.number}</Text></View>
                    <Text style={{ fontWeight: '600', color: C.ink }}>{D.fmt(a.balance)}</Text>
                    <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: on ? 6 : 1.5, borderColor: on ? C.ink : C.faint }} />
                  </PressableScale>
                )
              })}
            </View>

            <View style={{ backgroundColor: C.surfaceAlt, borderRadius: 14, padding: 14, gap: 8 }}>
              {([['Transfer fee', 'Free', C.green], ['Arrives', 'Instantly', C.ink], ['Balance after', D.fmt(from.balance - n), C.ink]] as const).map(([l, v, col]) => (
                <View key={l} style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Text style={font.small}>{l}</Text><Text style={{ fontWeight: '600', fontSize: 13, color: col }}>{v}</Text></View>
              ))}
            </View>
            <Button label={`Send ${D.fmt(n)} to ${to.name.split(' ')[0]}`} disabled={!n} onPress={() => { tap('success'); setSent(true) }} />
          </>
        )}
      </Card>

      <UpcomingBills />
    </Screen>
  )
}
