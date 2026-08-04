export type HapticPattern = 'selection' | 'letterOpen' | 'letterSend' | 'reaction' | 'success' | 'warning'

const patterns: Record<HapticPattern, number | number[]> = {
  selection: 8,
  letterOpen: [15, 30, 15],
  letterSend: [20, 50, 20],
  reaction: 12,
  success: [10, 35, 18],
  warning: [18, 35, 18],
}

export function haptic(pattern: HapticPattern = 'selection') {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    try {
      navigator.vibrate(patterns[pattern])
    } catch {
      // Haptics fallback on unsupported browsers
    }
  }
}
