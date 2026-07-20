export type HapticPattern = 'selection' | 'success' | 'warning'

const patterns: Record<HapticPattern, number | number[]> = {
  selection: 8,
  success: [10, 35, 18],
  warning: [18, 35, 18],
}

export function haptic(pattern: HapticPattern = 'selection') {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    navigator.vibrate(patterns[pattern])
  }
}
