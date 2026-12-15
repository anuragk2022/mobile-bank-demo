import { useRef, useState } from 'react'
import { ScrollView, View, type ScrollViewInstance, type LayoutChangeEvent, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native'
import * as D from '@/lib/data'
import { AccountCard } from './account-card'
import { NewAccountCard } from './new-account-card'
import { Icon, SectionTitle } from './ui'
import { C } from './theme'
import { PressableScale } from './motion'

// One card (200) plus the gap between cards (12).
const STEP = 212

function ArrowButton({ dir, disabled, onPress }: { dir: 'left' | 'right'; disabled: boolean; onPress: () => void }) {
  return (
    <PressableScale onPress={onPress} disabled={disabled} scaleTo={0.9} accessibilityRole="button"
      accessibilityLabel={dir === 'left' ? 'Previous accounts' : 'Next accounts'} accessibilityState={{ disabled }} hitSlop={6}
      style={{ width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: C.surface, borderWidth: 1, borderColor: C.lineStrong, opacity: disabled ? 0.4 : 1 }}>
      <View style={dir === 'left' && { transform: [{ scaleX: -1 }] }}>
        <Icon name="chevron" size={16} color={C.ink} stroke={2} />
      </View>
    </PressableScale>
  )
}

/** "Accounts" heading above a horizontally scrollable row of account cards, with arrows to page through it. */
export function AccountsCarousel({ hidden = false }: { hidden?: boolean }) {
  const ref = useRef<ScrollViewInstance>(null)
  const [x, setX] = useState(0)
  const [viewW, setViewW] = useState(0)
  const [contentW, setContentW] = useState(0)
  const maxX = Math.max(0, contentW - viewW)

  const scrollBy = (d: number) => ref.current?.scrollTo({ x: Math.min(maxX, Math.max(0, x + d * STEP)), animated: true })
  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => setX(e.nativeEvent.contentOffset.x)

  return (
    <View style={{ gap: 20 }}>
      <SectionTitle title="Accounts" action="See all" right={
        <View style={{ flexDirection: 'row', gap: 8, marginLeft: 12 }}>
          <ArrowButton dir="left" disabled={x <= 1} onPress={() => scrollBy(-1)} />
          <ArrowButton dir="right" disabled={x >= maxX - 1} onPress={() => scrollBy(1)} />
        </View>
      } />
      <ScrollView
        ref={ref}
        horizontal
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        onLayout={(e: LayoutChangeEvent) => setViewW(e.nativeEvent.layout.width)}
        onContentSizeChange={(w) => setContentW(w)}
        contentContainerStyle={{ gap: 12, paddingHorizontal: 20, paddingVertical: 10 }}
        style={{ marginHorizontal: -20, marginVertical: -10 }}
      >
        {D.accounts.map((a, i) => (
          <AccountCard key={a.id} account={a} index={i} hidden={hidden} />
        ))}
        <NewAccountCard />
      </ScrollView>
    </View>
  )
}
