import { ScrollView, View } from 'react-native'
import * as D from '@/lib/data'
import { AccountCard } from './account-card'
import { SectionTitle } from './ui'

/** "Accounts" heading above a horizontally scrollable row of account cards. */
export function AccountsCarousel({ hidden = false }: { hidden?: boolean }) {
  return (
    <View style={{ gap: 20 }}>
      <SectionTitle title="Accounts" action="See all" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 12, paddingHorizontal: 20, paddingVertical: 10 }}
        style={{ marginHorizontal: -20, marginVertical: -10 }}
      >
        {D.accounts.map((a, i) => (
          <AccountCard key={a.id} account={a} index={i} hidden={hidden} />
        ))}
      </ScrollView>
    </View>
  )
}
