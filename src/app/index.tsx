import { useState } from 'react'
import { View } from 'react-native'
import * as D from '@/lib/data'
import { Avatar, IconButton, Screen, s } from '@/components/ui'
import { AccountsCarousel } from '@/components/accounts-carousel'
import { BalanceCard } from '@/components/balance-card'
import { NetWorthCard } from '@/components/net-worth-card'
import { PromoCard } from '@/components/promo-card'
import { QuickActions } from '@/components/quick-actions'
import { RecentActivity } from '@/components/recent-activity'
import { SpendingCard } from '@/components/spending-card'

export default function Home() {
  const [hidden, setHidden] = useState(false)

  return (
    <Screen title={D.user.name.split(' ')[0]} subtitle="Good morning," right={
      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
        <IconButton name="search" />
        <View><IconButton name="bell" /><View style={s.badge} /></View>
        <Avatar name={D.user.name} size={40} />
      </View>}>

      {/* Balance */}
      <BalanceCard hidden={hidden} onToggleHidden={() => setHidden(!hidden)} />

      {/* Quick actions */}
      <QuickActions />

      {/* Accounts carousel */}
      <AccountsCarousel hidden={hidden} />

      {/* Net worth */}
      <NetWorthCard />

      {/* Spending */}
      <SpendingCard />

      {/* Recent activity */}
      <RecentActivity />

      {/* Offer */}
      <PromoCard />
    </Screen>
  )
}
