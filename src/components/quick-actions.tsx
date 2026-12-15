import { Text, View } from 'react-native'
import { router } from 'expo-router'
import Animated, { ZoomIn } from 'react-native-reanimated'
import { Icon } from './ui'
import { C } from './theme'
import { PressableScale } from './motion'

const actions: [string, string, string][] = [['receipt', 'Pay bills', '/payments'], ['plus', 'Add money', '/payments'], ['swap', 'Transfer', '/payments'], ['card', 'Cards', '/cards']]

export function QuickActions() {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      {actions.map(([ic, label, href], i) => (
        <PressableScale key={label} scaleTo={0.9} onPress={() => router.push(href as never)} style={{ alignItems: 'center', gap: 6, width: 76 }}>
          <Animated.View entering={ZoomIn.delay(250 + i * 70).springify().damping(14)} style={{ width: 58, height: 58, borderRadius: 29, backgroundColor: C.surface, alignItems: 'center', justifyContent: 'center', shadowColor: '#1C1410', shadowOpacity: 0.06, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } }}>
            <Icon name={ic} size={22} color={C.ink} />
          </Animated.View>
          <Text style={{ fontSize: 12, fontWeight: '500', color: C.ink }}>{label}</Text>
        </PressableScale>
      ))}
    </View>
  )
}
