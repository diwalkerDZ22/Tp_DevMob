import { useMemo } from 'react';
import { StatusBar } from 'expo-status-bar';
import { FlatList, Text, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import books from './data/books';
import BookCard from './components/BookCard';
import useTheme from './hooks/useTheme';

export default function App() {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme.isDark]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.heading}>Livres disponibles à l'échange</Text>
        <FlatList
          data={books}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <BookCard book={item} />}
          contentContainerStyle={{ padding: theme.spacing.md }}
        />
        <StatusBar style={theme.isDark ? 'light' : 'dark'} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const createStyles = ({ colors, spacing, fontSize }) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    heading: {
      fontSize: fontSize.heading,
      fontWeight: 'bold',
      color: colors.text,
      paddingHorizontal: spacing.md,
      paddingTop: spacing.md,
    },
  });