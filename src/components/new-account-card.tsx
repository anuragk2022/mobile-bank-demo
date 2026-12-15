import { Text, View } from 'react-native'
import { Icon } from './ui'
import { C, R, font } from './theme'
import { PressableScale } from './motion'

/** Dashed "add" tile that closes the accounts row and starts opening a new account. */
export function NewAccountCard({ onPress }: { onPress?: () => void }) {
  return (
    <PressableScale scaleTo={0.97} onPress={onPress} accessibilityRole="button" accessibilityLabel="Open a new account"
      style={{
        width: 200, borderRadius: R.lg, borderWidth: 1.5, borderStyle: 'dashed', borderColor: C.lineStrong,
        backgroundColor: C.surfaceAlt, padding: 16, justifyContent: 'center', alignItems: 'center', gap: 10,
      }}>
      <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="plus" size={18} color={C.ink} stroke={2} />
      </View>
      <View style={{ alignItems: 'center', gap: 2 }}>
        <Text style={[font.body, { fontWeight: '600' }]}>New account</Text>
        <Text style={[font.small, { fontSize: 12 }]}>Checking or savings</Text>
      </View>
    </PressableScale>
  )
}
