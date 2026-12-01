import { useMemo, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { FlatList, Text, View, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import books from '../data/books';
import BookCard from '../components/BookCard';
import Header from '../components/Header';
import useTheme from '../hooks/useTheme';

export default function HomeScreen() {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme.isDark]);

  const [query, setQuery] = useState('');

  
  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter(
      (book) =>
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <Header query={query} onChangeQuery={setQuery} />
        <View style={styles.content}>
          <Text style={styles.heading}>Livres disponibles à l'échange</Text>
          <FlatList
            data={filteredBooks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <BookCard book={item} />}
            contentContainerStyle={{ padding: theme.spacing.md }}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={<Text style={styles.empty}>Aucun livre trouvé.</Text>}
          />
        </View>
      </SafeAreaView>
   
  );
}

const createStyles = ({ colors, spacing, fontSize }) =>
  StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.header },
    content: { flex: 1, backgroundColor: colors.background },
    heading: {
      fontSize: fontSize.heading,
      fontWeight: 'bold',
      color: colors.text,
      paddingHorizontal: spacing.md,
      paddingTop: spacing.md,
    },
    empty: { textAlign: 'center', color: colors.textMuted, marginTop: spacing.lg },
  });