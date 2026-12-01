import { useMemo } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import useTheme from '../hooks/useTheme';

export default function Header({ query, onChangeQuery }) {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme.isDark]);

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Text style={styles.brand}>📚 BookSwap</Text>
        <Text style={styles.position}>📍 Localisation...</Text>
      </View>

      <TextInput
        style={styles.search}
        value={query}
        onChangeText={onChangeQuery}
        placeholder="Rechercher par titre ou auteur..."
        placeholderTextColor={theme.colors.textMuted}
        autoCorrect={false}
        clearButtonMode="while-editing"
      />
    </View>
  );
}

const createStyles = ({ colors, spacing, radius, fontSize }) =>
  StyleSheet.create({
    container: { backgroundColor: colors.header, padding: spacing.md, gap: spacing.sm },
    topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    brand: { color: colors.onHeader, fontSize: fontSize.brand, fontWeight: 'bold' },
    position: { color: colors.onHeader, fontSize: fontSize.small, opacity: 0.8 },
    search: {
      backgroundColor: colors.card,
      color: colors.text,
      borderRadius: radius.md,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      fontSize: fontSize.body,
    },
  });
