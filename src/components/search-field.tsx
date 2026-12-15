import { useState } from 'react'
import { TextInput, View } from 'react-native'
import { Icon } from './ui'
import { C } from './theme'

export function SearchField({ value, onChange, placeholder = 'Search merchants' }: { value?: string; onChange?: (v: string) => void; placeholder?: string }) {
  const [own, setOwn] = useState('')
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, height: 46, paddingHorizontal: 14, backgroundColor: C.surface, borderRadius: 14, borderWidth: 1, borderColor: C.lineStrong }}>
      <Icon name="search" size={17} color={C.muted} />
      <TextInput value={value ?? own} onChangeText={onChange ?? setOwn} placeholder={placeholder} placeholderTextColor={C.faint} style={{ flex: 1, fontSize: 15, color: C.ink, outlineStyle: 'none' } as never} />
    </View>
  )
}
