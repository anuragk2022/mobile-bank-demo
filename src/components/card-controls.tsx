import { Text, View } from 'react-native'
import * as D from '@/lib/data'
import { Card, Icon, Toggle, s } from './ui'
import { C, font } from './theme'

const controls: [string, string, string, 'frozen' | 'online' | 'intl' | 'nfc', boolean][] = [
  ['lock', 'Freeze card', 'Block all transactions', 'frozen', false],
  ['globe', 'Online payments', 'Card-not-present purchases', 'online', true],
  ['plane', 'International', 'Payments outside the US', 'intl', false],
  ['phone', 'Contactless', 'Tap to pay', 'nfc', true],
]

export function CardControls({ card: c = D.cards[0], onChange }: { card?: D.BankCardData; onChange?: (patch: Partial<D.BankCardData>) => void }) {
  return (
    <Card title="Card controls" padded={false}>
      <View style={{ paddingHorizontal: 16, paddingBottom: 4 }}>
        {controls.map(([ic, l, d, key, def], i) => (
          <View key={key} style={[s.row, i < controls.length - 1 && s.rowLine]}>
            <View style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: C.brandSoft, alignItems: 'center', justifyContent: 'center' }}><Icon name={ic} size={17} color={C.brand} /></View>
            <View style={{ flex: 1 }}><Text style={{ fontSize: 14.5, fontWeight: '600', color: C.ink }}>{l}</Text><Text style={font.small}>{d}</Text></View>
            <Toggle value={c[key] ?? def} onChange={(v) => onChange?.({ [key]: v })} />
          </View>
        ))}
      </View>
    </Card>
  )
}
