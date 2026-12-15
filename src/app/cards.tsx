import { useState } from 'react'
import { View, useWindowDimensions } from 'react-native'
import Animated, { Extrapolation, interpolate, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue, withSpring, type SharedValue } from 'react-native-reanimated'
import { scheduleOnRN } from 'react-native-worklets'
import { tap } from '@/components/motion'
import { BankCard } from '@/components/bank-card'
import { CardControls } from '@/components/card-controls'
import { CardSpending } from '@/components/card-spending'
import * as D from '@/lib/data'
import { Button, Screen } from '@/components/ui'
import { C } from '@/components/theme'

function CarouselItem({ index, x, step, children }: { index: number; x: SharedValue<number>; step: number; children: React.ReactNode }) {
  const style = useAnimatedStyle(() => {
    const d = (x.value - index * step) / step
    return {
      opacity: interpolate(Math.abs(d), [0, 1], [1, 0.55], Extrapolation.CLAMP),
      transform: [
        { perspective: 900 },
        { scale: interpolate(Math.abs(d), [0, 1], [1, 0.9], Extrapolation.CLAMP) },
        { rotateY: `${interpolate(d, [-1, 0, 1], [14, 0, -14], Extrapolation.CLAMP)}deg` },
      ],
    }
  })
  return <Animated.View style={style}>{children}</Animated.View>
}

function Dot({ on }: { on: boolean }) {
  const st = useAnimatedStyle(() => ({ width: withSpring(on ? 20 : 6, { damping: 15 }), backgroundColor: on ? C.ink : '#E2DEDB' }), [on])
  return <Animated.View style={[{ height: 6, borderRadius: 3 }, st]} />
}

export default function Cards() {
  const { width } = useWindowDimensions()
  const cardW = Math.min(width, 480) - 40
  const [cards, setCards] = useState(D.cards)
  const [sel, setSel] = useState(0)
  const c = cards[sel]
  const update = (patch: Partial<D.BankCardData>) => setCards(cards.map((x, i) => (i === sel ? { ...x, ...patch } : x)))
  const step = cardW + 12
  const x = useSharedValue(0)
  const last = useSharedValue(0)
  const pick = (i: number) => { tap('select'); setSel(i) }
  const onScroll = useAnimatedScrollHandler((e) => {
    x.value = e.contentOffset.x
    const i = Math.round(e.contentOffset.x / step)
    if (i !== last.value) { last.value = i; scheduleOnRN(pick, i) }
  })
  return (
    <Screen title="Cards" subtitle={`${cards.length} active cards`}>
      <Animated.ScrollView horizontal snapToInterval={step} decelerationRate="fast" showsHorizontalScrollIndicator={false}
        onScroll={onScroll} scrollEventThrottle={16} style={{ marginHorizontal: -20 }} contentContainerStyle={{ gap: 12, paddingHorizontal: 20, paddingVertical: 8 }}>
        {cards.map((card, i) => <CarouselItem key={card.id} index={i} x={x} step={step}><BankCard card={card} width={cardW} /></CarouselItem>)}
      </Animated.ScrollView>
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: -4 }}>
        {cards.map((_, i) => <Dot key={i} on={i === sel} />)}
      </View>

      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Button label={c.frozen ? 'Unfreeze' : 'Freeze'} icon="lock" variant="soft" style={{ flex: 1 }} onPress={() => update({ frozen: !c.frozen })} />
        <Button label="Details" icon="eye" variant="ghost" style={{ flex: 1 }} />
      </View>

      <CardSpending card={c} />

      <CardControls card={c} onChange={update} />
    </Screen>
  )
}
