import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { router } from 'expo-router'
import * as D from '@/lib/data'
import { Icon, LineChart } from './ui'
import { C } from './theme'
import { tap } from './motion'

export type AccountView = {
  id: string
  label: string
  title: string
  balance: number
  change: number
  /** Transactions that belong to this view. */
  match: (t: D.Transaction) => boolean
}

const total = D.accounts.reduce((t, a) => t + a.balance, 0)

const shortName = (name: string) => name.replace('LSG ', '').replace('Everyday ', '').replace('High-Yield ', '').replace(' Card', '')

export const ACCOUNT_VIEWS: AccountView[] = [
  { id: 'all', label: 'All', title: `Total balance · ${D.accounts.length} accounts`, balance: total, change: 4.2, match: () => true },
  ...D.accounts.map((a) => ({
    id: a.id,
    label: shortName(a.name),
    title: `${a.name} · ${a.number.replace('•••• ', '')}`,
    balance: a.balance,
    change: a.change,
    match:
      a.id === 'sav' ? (t: D.Transaction) => t.name === 'Interest payment'
      : a.id === 'inv' ? (t: D.Transaction) => t.name.startsWith('Dividend')
      : (t: D.Transaction) => t.account === a.name,
  })),
]

/** 30-day trend scaled to an account's balance. */
function trendFor(balance: number) {
  const last = D.balanceTrend[D.balanceTrend.length - 1].value
  return D.balanceTrend.map((p) => ({ label: p.label, value: (p.value / last) * Math.abs(balance) }))
}

/** Full-width ink band: account chips switch the balance, 30-day line and the activity below. */
export function AccountSwitcher({ value, onChange, hidden, onToggleHidden }: {
  value: string; onChange: (id: string) => void; hidden: boolean; onToggleHidden: () => void
}) {
  const v = ACCOUNT_VIEWS.find((x) => x.id === value) ?? ACCOUNT_VIEWS[0]
  const [whole, cents] = D.fmt(Math.abs(v.balance)).split('.')
  const up = v.change >= 0
  return (
    <View style={st.band}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 6 }}>
        {ACCOUNT_VIEWS.map((x) => {
          const on = x.id === v.id
          return (
            <Pressable key={x.id} onPress={() => { tap('select'); onChange(x.id) }} accessibilityRole="button" accessibilityState={{ selected: on }}
              style={[st.chip, on && { backgroundColor: '#fff' }]}>
              <Text style={[st.chipText, on && { color: C.ink }]}>{x.label}</Text>
            </Pressable>
          )
        })}
      </ScrollView>

      <View style={{ paddingHorizontal: 20, marginTop: 24, gap: 6 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Text style={st.caption} numberOfLines={1}>{v.title}</Text>
          <Pressable onPress={() => { tap('select'); onToggleHidden() }} hitSlop={10} accessibilityRole="button" accessibilityLabel={hidden ? 'Show balance' : 'Hide balance'}>
            <Icon name={hidden ? 'eyeOff' : 'eye'} size={15} color={C.inkText} />
          </Pressable>
        </View>
        <Text style={st.amount} numberOfLines={1} adjustsFontSizeToFit>
          {hidden ? '$••••••' : (v.balance < 0 ? '−' : '') + whole}
          {!hidden && <Text style={{ color: 'rgba(255,255,255,0.42)' }}>.{cents}</Text>}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Text style={[st.delta, { color: up ? C.greenOnInk : C.redOnInk }]}>{up ? '↗' : '↘'} {Math.abs(v.change)}%</Text>
          <Text style={[st.caption, { color: 'rgba(255,255,255,0.5)', fontSize: 12.5 }]}>last 30 days</Text>
        </View>
      </View>

      <View style={{ paddingHorizontal: 20, marginTop: 12 }}>
        <LineChart key={v.id} data={trendFor(v.balance)} height={92} color={C.greenOnInk} showLabels={false} />
      </View>

      <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 20, marginTop: 12 }}>
        <Pressable onPress={() => router.push('/payments')} accessibilityRole="button" style={[st.btn, { backgroundColor: '#fff' }]}>
          <Icon name="arrowUp" size={17} color={C.ink} stroke={2} />
          <Text style={[st.btnText, { color: C.ink }]}>Send</Text>
        </Pressable>
        <Pressable onPress={() => router.push('/payments')} accessibilityRole="button" style={[st.btn, { backgroundColor: C.inkFill }]}>
          <Icon name="arrowDown" size={17} color="#fff" stroke={2} />
          <Text style={[st.btnText, { color: '#fff' }]}>Request</Text>
        </Pressable>
      </View>
    </View>
  )
}

const st = StyleSheet.create({
  band: { backgroundColor: C.ink, paddingTop: 18, paddingBottom: 44 },
  chip: { height: 32, paddingHorizontal: 14, borderRadius: 999, justifyContent: 'center', backgroundColor: C.inkFill },
  chipText: { fontSize: 13, fontWeight: '600', color: 'rgba(255,255,255,0.7)' },
  caption: { fontSize: 13, color: C.inkText, flexShrink: 1 },
  amount: { fontSize: 44, lineHeight: 48, fontWeight: '600', letterSpacing: -1.8, color: '#fff', fontVariant: ['tabular-nums'] },
  delta: { fontSize: 12.5, fontWeight: '600', fontVariant: ['tabular-nums'] },
  btn: { flex: 1, height: 48, borderRadius: 999, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  btnText: { fontSize: 15, fontWeight: '600' },
})
