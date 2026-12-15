import { Tabs } from 'expo-router/js-tabs'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { TabBar, TABS } from '@/components/tab-bar'
import { C } from '@/components/theme'

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: C.bg } }}>
        {Object.entries(TABS).map(([name, [title]]) => <Tabs.Screen key={name} name={name} options={{ title }} />)}
      </Tabs>
    </SafeAreaProvider>
  )
}
