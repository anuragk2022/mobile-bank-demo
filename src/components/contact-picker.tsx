import { useState } from 'react'
import { ScrollView, Text, View } from 'react-native'
import * as D from '@/lib/data'
import { Avatar, Icon } from './ui'
import { C, font } from './theme'
import { PressableScale } from './motion'

export function ContactPicker({ selected, onSelect }: { selected?: (typeof D.contacts)[number]; onSelect?: (c: (typeof D.contacts)[number]) => void }) {
  const [own, setOwn] = useState(D.contacts[0])
  const to = selected ?? own
  const setTo = onSelect ?? setOwn
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 14 }}>
      <View style={{ alignItems: 'center', gap: 6 }}>
        <View style={{ width: 48, height: 48, borderRadius: 24, borderWidth: 1.5, borderStyle: 'dashed', borderColor: C.faint, alignItems: 'center', justifyContent: 'center' }}><Icon name="plus" size={18} color={C.muted} /></View>
        <Text style={font.small}>New</Text>
      </View>
      {D.contacts.map((p) => {
        const on = p.name === to.name
        return (
          <PressableScale key={p.name} scaleTo={0.9} onPress={() => setTo(p)} style={{ alignItems: 'center', gap: 6 }}>
            <View style={{ padding: 2, borderRadius: 30, borderWidth: 2, borderColor: on ? C.ink : 'transparent' }}>
              <Avatar name={p.name} color={p.color} size={44} />
            </View>
            <Text style={{ fontSize: 12.5, fontWeight: on ? '700' : '500', color: on ? C.ink : C.muted }}>{p.name.split(' ')[0]}</Text>
          </PressableScale>
        )
      })}
    </ScrollView>
  )
}
