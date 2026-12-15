import { Children, useState, type ReactNode } from 'react'
import { withSpring } from 'react-native-reanimated'
import { Pressable, ScrollView, StyleSheet, Switch, Text, View, type StyleProp, type ViewStyle, type LayoutChangeEvent } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg'
import { icons } from './icon-paths'
import Animated, { useAnimatedProps, useAnimatedStyle, type SharedValue } from 'react-native-reanimated'
import * as L from 'lucide-react-native'
import { PressableScale, Reveal, tap, useProgress } from './motion'
import { C, R, font, shadow } from './theme'
import { fmt, user, type Transaction } from '@/lib/data'

const AnimatedPath = Animated.createAnimatedComponent(Path)
const AnimatedCircle = Animated.createAnimatedComponent(Circle)

const lucide: Record<string, L.LucideIcon> = {
  home: L.House, list: L.List, card: L.CreditCard, send: L.Send, chart: L.ChartLine, search: L.Search, bell: L.Bell,
  plus: L.Plus, arrowUp: L.ArrowUpRight, arrowDown: L.ArrowDownLeft, swap: L.ArrowLeftRight, receipt: L.Receipt, eye: L.Eye,
  eyeOff: L.EyeOff, lock: L.Lock, globe: L.Globe, plane: L.Plane, phone: L.Smartphone, check: L.Check, cart: L.ShoppingCart,
  cup: L.Coffee, car: L.Car, play: L.Tv, bolt: L.Zap, bag: L.ShoppingBag, bank: L.Landmark, heart: L.Heart, target: L.Target,
  close: L.X, home2: L.Home, gift: L.Gift, shield: L.ShieldCheck, chevron: L.ChevronRight, chevronLeft: L.ChevronLeft,
}

/* ---------------- Icon ---------------- */
export function Icon({ name, size = 18, color = C.ink, stroke = 1.8 }: { name: string; size?: number; color?: string; stroke?: number }) {
  const Lu = lucide[name]
  if (Lu) return <Lu size={size} color={color} strokeWidth={stroke} />
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d={icons[name] ?? icons.list} stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  )
}

/* ---------------- Screen: safe area, soft glow + dots, scroll ---------------- */
export function Screen({ children, title, subtitle, right }: { children: ReactNode; title?: string; subtitle?: string; right?: ReactNode }) {
  const insets = useSafeAreaInsets()
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView contentContainerStyle={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 110 }} showsVerticalScrollIndicator={false}>
        {title && (
          <Reveal i={0} style={s.header}>
            <View style={{ flex: 1 }}>
              {subtitle && <Text style={s.eyebrow}>{subtitle}</Text>}
              <Text style={s.h1}>{title}</Text>
            </View>
            {right ?? <HeaderActions />}
          </Reveal>
        )}
        <View style={{ paddingHorizontal: 20, gap: 20 }}>
          {Children.toArray(children).map((child, i) => <Reveal key={i} i={i + 1}>{child}</Reveal>)}
        </View>
      </ScrollView>
    </View>
  )
}

export function HeaderActions() {
  return (
    <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
      <IconButton name="search" />
      <View>
        <IconButton name="bell" />
        <View style={s.badge} />
      </View>
      <Avatar name={user.name} color={C.ink} size={40} />
    </View>
  )
}

export function IconButton({ name, onPress, active }: { name: string; onPress?: () => void; active?: boolean }) {
  return (
    <PressableScale onPress={onPress} accessibilityRole="button" accessibilityLabel={name} scaleTo={0.9}
      style={[s.iconBtn, active && { backgroundColor: C.brandSoft }]}>
      <Icon name={name} size={18} color={active ? C.brand : C.ink} />
    </PressableScale>
  )
}

/* ---------------- Card & section ---------------- */
export function Card({ children, style, title, action, padded = true }: { children: ReactNode; style?: StyleProp<ViewStyle>; title?: string; action?: ReactNode; padded?: boolean }) {
  return (
    <View style={[s.card, padded && { padding: 16 }, style]}>
      {(title || action) && (
        <View style={[s.cardHead, !padded && { paddingHorizontal: 16, paddingTop: 16 }]}>
          <Text style={font.title}>{title}</Text>
          {action}
        </View>
      )}
      {children}
    </View>
  )
}

export function SectionTitle({ title, action, right }: { title: string; action?: string; right?: ReactNode }) {
  return (
    <View style={[s.cardHead, { marginBottom: -4, marginTop: 4 }]}>
      <Text style={[font.title, { fontSize: 20, flex: 1 }]}>{title}</Text>
      {action && <Text style={s.link}>{action}</Text>}
      {right}
    </View>
  )
}

export const Link = ({ children, onPress }: { children: string; onPress?: () => void }) => <Text onPress={onPress} style={s.link}>{children}</Text>

/* ---------------- Buttons ---------------- */
export function Button({ label, icon, variant = 'primary', onPress, style, disabled, color }: { color?: string; label: string; icon?: string; variant?: 'primary' | 'soft' | 'ghost'; onPress?: () => void; style?: StyleProp<ViewStyle>; disabled?: boolean }) {
  const v = { primary: { bg: C.ink, fg: '#fff', bd: C.ink }, soft: { bg: C.brandSoft, fg: C.ink, bd: C.brandBorder }, ghost: { bg: C.surface, fg: C.ink, bd: C.lineStrong } }[variant]
  return (
    <PressableScale disabled={disabled} onPress={onPress} accessibilityRole="button"
      style={[s.btn, { backgroundColor: v.bg, borderColor: v.bd, opacity: disabled ? 0.5 : 1 }, variant === 'primary' && s.btnGlow, style]}>
      {icon && <Icon name={icon} size={17} color={color ?? v.fg} stroke={2} />}
      <Text numberOfLines={1} style={{ color: color ?? v.fg, fontWeight: '600', fontSize: 15 }}>{label}</Text>
    </PressableScale>
  )
}

export function Chip({ label, on, onPress }: { label: string; on?: boolean; onPress?: () => void }) {
  return (
    <PressableScale onPress={() => { tap('select'); onPress?.() }} haptic={false} scaleTo={0.93} style={[s.chip, on && { backgroundColor: C.ink, borderColor: C.ink }]}>
      <Text style={{ fontSize: 13, fontWeight: '500', color: on ? '#fff' : C.ink }}>{label}</Text>
    </PressableScale>
  )
}

const SEG_W = 44
export function Segmented({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  const idx = Math.max(0, options.indexOf(value))
  const pill = useAnimatedStyle(() => ({ transform: [{ translateX: withSpring(idx * SEG_W, { damping: 18, stiffness: 220 }) }] }), [idx])
  return (
    <View style={s.seg}>
      <Animated.View style={[s.segOn, { position: 'absolute', top: 3, left: 3, width: SEG_W, bottom: 3, borderRadius: 8 }, pill]} />
      {options.map((o) => (
        <Pressable key={o} onPress={() => { tap('select'); onChange(o) }} style={{ width: SEG_W, paddingVertical: 6, alignItems: 'center' }}>
          <Text style={{ fontSize: 12.5, fontWeight: '600', color: value === o ? C.ink : C.muted }}>{o}</Text>
        </Pressable>
      ))}
    </View>
  )
}

export function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return <Switch value={value} onValueChange={onChange} trackColor={{ true: C.green, false: '#E7E5E4' }} thumbColor="#fff" ios_backgroundColor="#E7E5E4" />
}

/* ---------------- Bits ---------------- */
export function Avatar({ name, color = C.ink, size = 40 }: { name: string; color?: string; size?: number }) {
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('')
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color + '12', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color, fontWeight: '700', fontSize: size * 0.36 }}>{initials}</Text>
    </View>
  )
}

export function Delta({ value, light }: { value: number; light?: boolean }) {
  const up = value >= 0
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
      <Icon name={up ? 'arrowUp' : 'arrowDown'} size={12} color={light ? '#fff' : up ? C.green : C.red} stroke={2.2} />
      <Text style={{ fontSize: 12.5, fontWeight: '600', color: light ? '#fff' : up ? C.green : C.red }}>{Math.abs(value)}%</Text>
    </View>
  )
}

export function Progress({ value, color = C.green, height = 6 }: { value: number; color?: string; height?: number }) {
  const v = Math.min(1, Math.max(0, value))
  const p = useProgress(v, 900, 250)
  const bar = useAnimatedStyle(() => ({ width: `${p.value * v * 100}%` }))
  return (
    <View style={{ height, borderRadius: height, backgroundColor: '#F1EEEC', overflow: 'hidden' }}>
      <Animated.View style={[{ height: '100%', borderRadius: height, backgroundColor: color }, bar]} />
    </View>
  )
}

export const merchantStyle: Record<string, [string, string]> = {
  Groceries: ['#2F9E5B', 'cart'], Income: ['#0F766E', 'bank'], Dining: ['#B45309', 'cup'], Transport: ['#1D4ED8', 'car'],
  Subscriptions: ['#BE123C', 'play'], Utilities: ['#A16207', 'bolt'], Shopping: ['#7C3AED', 'bag'], Transfer: ['#0F766E', 'swap'],
  Travel: ['#0369A1', 'plane'], Health: ['#DB2777', 'heart'], Housing: ['#44403C', 'home'], Entertainment: ['#BE123C', 'play'],
}

export function MerchantIcon({ category, size = 40 }: { category: string; size?: number }) {
  const [, i] = merchantStyle[category] ?? ['', 'list']
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: C.brandSoft, alignItems: 'center', justifyContent: 'center' }}>
      <Icon name={i} size={size * 0.44} color={C.ink} />
    </View>
  )
}

export function TxRow({ t, last }: { t: Transaction; last?: boolean }) {
  const pos = t.amount > 0
  return (
    <View style={[s.row, !last && s.rowLine]}>
      <MerchantIcon category={t.category} />
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ fontSize: 14.5, fontWeight: '600', color: C.ink }} numberOfLines={1}>{t.name}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Text style={font.small}>{t.category}</Text>
          {t.status === 'Pending' && <Text style={s.pending}>Pending</Text>}
        </View>
      </View>
      <View style={{ alignItems: 'flex-end', gap: 2 }}>
        <Text style={{ fontSize: 14.5, fontWeight: '600', color: pos ? C.green : C.ink, fontVariant: ['tabular-nums'] }}>{pos ? '+' : '−'}{fmt(Math.abs(t.amount))}</Text>
        <Text style={font.small}>{t.date.replace(', 2026', '')}</Text>
      </View>
    </View>
  )
}

/* ---------------- Charts ---------------- */
type Pt = { label: string; value: number }

function smooth(pts: [number, number][]) {
  return pts.reduce((d, [x, y], i, a) => {
    if (i === 0) return `M${x},${y}`
    const [px, py] = a[i - 1]
    const cx = (px + x) / 2
    return `${d} C${cx},${py} ${cx},${y} ${x},${y}`
  }, '')
}

export function LineChart({ data, height = 180, color = C.green, showLabels = true }: { data: Pt[]; height?: number; color?: string; showLabels?: boolean }) {
  const [w, setW] = useState(0)
  const [hover, setHover] = useState<number | null>(null)
  const onLayout = (e: LayoutChangeEvent) => setW(e.nativeEvent.layout.width)
  const vals = data.map((d) => d.value)
  const min = Math.min(...vals), max = Math.max(...vals)
  const padY = 10, chartH = height - (showLabels ? 22 : 0)
  const x = (i: number) => (i / (data.length - 1)) * w
  const y = (v: number) => padY + (1 - (v - min) / (max - min || 1)) * (chartH - padY * 2)
  const pts = data.map((d, i) => [x(i), y(d.value)] as [number, number])
  const line = smooth(pts)
  const area = `${line} L${w},${chartH} L0,${chartH} Z`
  const pick = (px: number) => setHover(Math.max(0, Math.min(data.length - 1, Math.round((px / w) * (data.length - 1)))))
  const labelEvery = Math.ceil(data.length / 6)
  const draw = useProgress(`${data.length}-${data[0]?.value}-${w > 0}`, 1100, 80)
  const lineLen = w * 2.2
  const lineProps = useAnimatedProps(() => ({ strokeDashoffset: lineLen * (1 - draw.value) }))
  const areaProps = useAnimatedProps(() => ({ opacity: draw.value }))
  return (
    <View onLayout={onLayout} style={{ height }}
      onStartShouldSetResponder={() => true} onMoveShouldSetResponder={() => true}
      onResponderGrant={(e) => pick(e.nativeEvent.locationX)} onResponderMove={(e) => pick(e.nativeEvent.locationX)} onResponderRelease={() => setHover(null)}>
      {w > 0 && (
        <Svg width={w} height={chartH}>
          <Defs>
            <LinearGradient id="area" x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor={color} stopOpacity={0.18} /><Stop offset="1" stopColor={color} stopOpacity={0} /></LinearGradient>
          </Defs>
          {[0.25, 0.5, 0.75].map((f) => <Path key={f} d={`M0,${chartH * f} H${w}`} stroke={C.line} strokeDasharray="3 4" />)}
          <AnimatedPath d={area} fill="url(#area)" animatedProps={areaProps} />
          <AnimatedPath d={line} stroke={color} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeDasharray={`${lineLen} ${lineLen}`} animatedProps={lineProps} />
          {hover != null && (
            <>
              <Path d={`M${pts[hover][0]},0 V${chartH}`} stroke={C.lineStrong} />
              <Circle cx={pts[hover][0]} cy={pts[hover][1]} r={5} fill="#fff" stroke={color} strokeWidth={2.5} />
            </>
          )}
        </Svg>
      )}
      {hover != null && w > 0 && (
        <View style={[s.tip, { left: Math.min(Math.max(pts[hover][0] - 50, 0), w - 100) }]} pointerEvents="none">
          <Text style={font.small}>{data[hover].label}</Text>
          <Text style={{ fontWeight: '700', color: C.ink }}>{fmt(data[hover].value, { maximumFractionDigits: 0 })}</Text>
        </View>
      )}
      {showLabels && (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 }}>
          {data.filter((_, i) => i % labelEvery === 0).map((d) => <Text key={d.label} style={{ fontSize: 11, color: C.faint }}>{d.label}</Text>)}
        </View>
      )}
    </View>
  )
}

export function Sparkline({ values, color = C.green, width = 90, height = 32 }: { values: number[]; color?: string; width?: number; height?: number }) {
  const min = Math.min(...values), max = Math.max(...values)
  const pts = values.map((v, i) => [(i / (values.length - 1)) * width, 3 + (1 - (v - min) / (max - min || 1)) * (height - 6)] as [number, number])
  const p = useProgress(values.length, 1200, 350)
  const len = width * 1.6
  const props = useAnimatedProps(() => ({ strokeDashoffset: len * (1 - p.value) }))
  return <Svg width={width} height={height}><AnimatedPath d={smooth(pts)} stroke={color} strokeWidth={2} fill="none" strokeLinecap="round" strokeDasharray={`${len} ${len}`} animatedProps={props} /></Svg>
}

export function Donut({ data, size = 150, stroke = 18, label, value }: { data: { value: number; color: string }[]; size?: number; stroke?: number; label: string; value: string }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r
  const total = data.reduce((t, d) => t + d.value, 0)
  const lens = data.map((d) => (d.value / total) * c)
  const offsets = lens.map((_, i) => lens.slice(0, i).reduce((a, b) => a + b, 0))
  const sweep = useProgress(total, 1200, 200)
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        {data.map((d, i) => <DonutSeg key={i} p={sweep} size={size} r={r} c={c} stroke={stroke} color={d.color} len={lens[i]} offset={offsets[i]} />)}
      </Svg>
      <Text style={font.small}>{label}</Text>
      <Text style={{ fontSize: 20, fontWeight: '700', color: C.ink, letterSpacing: -0.4 }}>{value}</Text>
    </View>
  )
}

function DonutSeg({ p, size, r, c, stroke, color, len, offset }: { p: SharedValue<number>; size: number; r: number; c: number; stroke: number; color: string; len: number; offset: number }) {
  const props = useAnimatedProps(() => {
    const visible = Math.max(0, Math.min(len - 3, p.value * c - offset))
    return { strokeDasharray: [visible, c], strokeDashoffset: -offset * p.value }
  })
  return <AnimatedCircle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="butt"
    transform={`rotate(-90 ${size / 2} ${size / 2})`} animatedProps={props} />
}

export function Ring({ value, size = 56, color = C.green }: { value: number; size?: number; color?: string }) {
  const r = (size - 8) / 2, c = 2 * Math.PI * r
  const p = useProgress(value, 1100, 300)
  const ringProps = useAnimatedProps(() => ({ strokeDasharray: [c * value * p.value, c] }))
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke="#F1EEEC" strokeWidth={6} fill="none" />
        <AnimatedCircle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={6} fill="none" strokeLinecap="round" transform={`rotate(-90 ${size / 2} ${size / 2})`} animatedProps={ringProps} />
      </Svg>
      <Text style={{ fontSize: 12, fontWeight: '700', color: C.ink }}>{Math.round(value * 100)}%</Text>
    </View>
  )
}

export const s = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginBottom: 20, gap: 12 },
  eyebrow: { fontSize: 13, fontWeight: '500', color: C.muted, marginBottom: 2 },
  h1: { fontSize: 28, fontWeight: '700', letterSpacing: -1, color: C.ink },
  iconBtn: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: C.surface, borderWidth: 1, borderColor: C.line },
  badge: { position: 'absolute', top: 8, right: 9, width: 7, height: 7, borderRadius: 4, backgroundColor: C.brand2, borderWidth: 1.5, borderColor: '#fff' },
  card: { backgroundColor: C.surface, borderRadius: R.lg, borderWidth: 1, borderColor: C.line, ...shadow },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  link: { color: C.muted, fontWeight: '500', fontSize: 13.5 },
  btnGlow: { shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 14, shadowOffset: { width: 0, height: 8 }, elevation: 4 },
  btn: { height: 50, borderRadius: R.pill, borderWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingHorizontal: 12 },
  chip: { paddingHorizontal: 14, height: 34, justifyContent: 'center', borderRadius: R.pill, borderWidth: 1, borderColor: C.lineStrong, backgroundColor: C.surface },
  seg: { flexDirection: 'row', backgroundColor: '#F3F0EE', borderRadius: 10, padding: 3 },
  segItem: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  segOn: { backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 3, shadowOffset: { width: 0, height: 1 }, elevation: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 },
  rowLine: { borderBottomWidth: 1, borderBottomColor: C.line },
  pending: { fontSize: 11, fontWeight: '600', color: C.amber, backgroundColor: C.amberSoft, paddingHorizontal: 6, paddingVertical: 1, borderRadius: 6, overflow: 'hidden' },
  tip: { position: 'absolute', top: -4, width: 100, backgroundColor: '#fff', borderRadius: 10, paddingVertical: 6, paddingHorizontal: 10, borderWidth: 1, borderColor: C.line, ...shadow },
})
