import { StyleSheet, Text, View } from 'react-native'
import { router } from 'expo-router'
import { Icon } from './ui'
import { C } from './theme'
import { PressableScale } from './motion'

const actions: [string, string, string][] = [['receipt', 'Pay bills', '/payments'], ['plus', 'Add money', '/payments'], ['swap', 'Transfer', '/payments'], ['card', 'Cards', '/cards']]

export function QuickActions() {
  return (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {actions.map(([ic, label, href]) => (
        <PressableScale key={label} scaleTo={0.94} onPress={() => router.push(href as never)} accessibilityRole="button" style={st.tile}>
          <View style={st.icon}><Icon name={ic} size={16} color={C.ink} /></View>
          <Text numberOfLines={1} style={st.label}>{label}</Text>
        </PressableScale>
      ))}
    </View>
  )
}

const st = StyleSheet.create({
  tile: { flex: 1, paddingVertical: 14, borderRadius: 18, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line, alignItems: 'center', gap: 8 },
  icon: { width: 36, height: 36, borderRadius: 18, backgroundColor: C.surfaceAlt, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 11.5, fontWeight: '500', color: C.ink },
})
