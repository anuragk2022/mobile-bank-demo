import { useState } from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import * as D from '@/lib/data'
import { Avatar, IconButton, s } from '@/components/ui'
import { C } from '@/components/theme'
import { Reveal } from '@/components/motion'
import { ACCOUNT_VIEWS, AccountSwitcher } from '@/components/account-switcher'
import { PromoCard } from '@/components/promo-card'
import { QuickActions } from '@/components/quick-actions'
import { RecentActivity } from '@/components/recent-activity'
import { SpendingBar } from '@/components/spending-bar'

export default function Home() {
  const insets = useSafeAreaInsets()
  const [hidden, setHidden] = useState(false)
  const [account, setAccount] = useState('all')
  const view = ACCOUNT_VIEWS.find((v) => v.id === account) ?? ACCOUNT_VIEWS[0]
  const activity = D.transactions.filter(view.match).slice(0, 4)

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 112 }} showsVerticalScrollIndicator={false}>
        <Reveal i={0} style={[st.header, { paddingTop: insets.top + 8 }]}>
          <Avatar name={D.user.name} size={40} />
          <Text style={st.hello}>Hi, {D.user.name.split(' ')[0]}</Text>
          <IconButton name="search" />
          <View><IconButton name="bell" /><View style={s.badge} /></View>
        </Reveal>

        <Reveal i={1}>
          <AccountSwitcher value={account} onChange={setAccount} hidden={hidden} onToggleHidden={() => setHidden(!hidden)} />
        </Reveal>

        <View style={st.sheet}>
          <View style={st.handle} />
          <Reveal i={2} style={{ marginTop: -12 }}><QuickActions /></Reveal>
          <Reveal i={3}><SpendingBar /></Reveal>
          <Reveal i={4}>
            <RecentActivity transactions={activity} title={account === 'all' ? 'Recent activity' : `${view.label} activity`} />
          </Reveal>
          <Reveal i={5}><PromoCard /></Reveal>
        </View>
      </ScrollView>
    </View>
  )
}

const st = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 20, paddingBottom: 16 },
  hello: { flex: 1, marginLeft: 4, fontSize: 20, fontWeight: '700', letterSpacing: -0.6, color: C.ink },
  sheet: { marginTop: -24, backgroundColor: C.bg, borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingTop: 12, paddingHorizontal: 20, gap: 28 },
  handle: { alignSelf: 'center', width: 36, height: 4, borderRadius: 2, backgroundColor: C.lineStrong },
})
