import { useState } from 'react'
import { Text, TextInput, View } from 'react-native'
import * as D from '@/lib/data'
import { Chip } from './ui'
import { C, font } from './theme'

export function AmountInput({ value, onChange, recipient = D.contacts[0].name }: { value?: string; onChange?: (v: string) => void; recipient?: string }) {
  const [own, setOwn] = useState('250')
  const amount = value ?? own
  const setAmount = onChange ?? setOwn
  return (
    <View style={{ backgroundColor: C.surfaceAlt, borderRadius: 18, padding: 18, gap: 10 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={font.label}>Amount</Text>
        <Text style={font.small}>to <Text style={{ color: C.ink, fontWeight: '600' }}>{recipient}</Text></Text>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={{ fontSize: 40, fontWeight: '600', color: C.faint }}>$</Text>
        <TextInput value={amount} onChangeText={(v) => setAmount(v.replace(/[^\d.]/g, ''))} keyboardType="decimal-pad"
          style={{ flex: 1, fontSize: 44, fontWeight: '700', color: C.ink, letterSpacing: -1, outlineStyle: 'none' } as never} />
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {['50', '100', '250', '500'].map((v) => <Chip key={v} label={`$${v}`} on={amount === v} onPress={() => setAmount(v)} />)}
      </View>
    </View>
  )
}
