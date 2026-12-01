import { useColorScheme } from 'react-native';
import { Colors, Spacing, Radius, FontSize } from '../constants/theme';

export default function useTheme() {
  const scheme = useColorScheme() ?? 'light';   // null possible -> clair par défaut
  return {
    isDark: scheme === 'dark',
    colors: Colors[scheme],
    spacing: Spacing,
    radius: Radius,
    fontSize: FontSize,
  };
}