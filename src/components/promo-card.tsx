import { Text } from 'react-native'
import { Button, Card } from './ui'
import { font } from './theme'

export function PromoCard() {
  return (
    <Card style={{ gap: 6 }}>
      <Text style={font.label}>For you</Text>
      <Text style={font.title}>LSG Business Checking</Text>
      <Text style={font.small}>Keep payroll and invoices separate. No monthly fee for 12 months.</Text>
      <Button label="Learn more" variant="ghost" style={{ alignSelf: 'flex-start', height: 38, marginTop: 6 }} />
    </Card>
  )
}
