import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Icon } from './ui'
import { C, font } from './theme'

export function PromoCard() {
  return (
    <View style={st.row}>
      <View style={st.icon}><Icon name="bank" size={18} color={C.ink} /></View>
      <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
        <Text style={[font.title, { fontSize: 14.5, color: C.ink }]}>LSG Business Checking</Text>
        <Text style={font.small}>Keep payroll and invoices separate. No monthly fee for 12 months.</Text>
      </View>
      <Pressable accessibilityRole="button" style={st.btn}>
        <Text style={{ fontSize: 13, fontWeight: '600', color: C.ink }}>Learn more</Text>
      </Pressable>
    </View>
  )
}

const st = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 20, backgroundColor: C.surfaceAlt, borderWidth: 1, borderColor: C.line },
  icon: { width: 40, height: 40, borderRadius: 20, backgroundColor: C.surface, alignItems: 'center', justifyContent: 'center' },
  btn: { height: 34, paddingHorizontal: 14, borderRadius: 999, borderWidth: 1, borderColor: C.lineStrong, justifyContent: 'center', backgroundColor: C.surface },
})
