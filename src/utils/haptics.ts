import * as Haptics from 'expo-haptics';

export async function lightImpact() {
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  } catch {
    // Haptics are optional on unsupported platforms.
  }
}
