import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { useMemo } from 'react';
import useTheme from '../hooks/useTheme';


 

export default function BookCard({ book }) {
    const theme = useTheme();
    const styles = useMemo(() => createStyles(theme), [theme.isDark]);
    
  return (
    <View style={styles.card}>
      <Image source={{ uri: book.image }} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.author}>{book.author}</Text>
        <Text style={styles.description}>{book.description}</Text>
        <Pressable style={styles.button} onPress={() => console.log('Échanger', book.title)}>
          <Text style={styles.buttonText}>Échanger</Text>
        </Pressable>
      </View>
    </View>
  );
}

const createStyles = ({ colors, spacing, radius, fontSize }) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.card,
      borderRadius: radius.md,
      marginBottom: spacing.md,
      overflow: 'hidden',
      elevation: 3,                 // ombre Android
      shadowColor: '#000',          // ombre iOS
      shadowOpacity: 0.1,
      shadowRadius: 4,
      shadowOffset: { width: 0, height: 2 },
    },
    image: { width: '100%', height: 200 },
    body: { padding: spacing.md },
    title: { fontSize: fontSize.title, fontWeight: 'bold', color: colors.text, marginBottom: spacing.sm },
    author: { fontSize: fontSize.body, color: colors.textMuted, fontStyle: 'italic', marginBottom: spacing.sm },
    description: { fontSize: fontSize.small, color: colors.text, marginBottom: spacing.md },
    button: {
      backgroundColor: colors.primary,
      paddingVertical: 12,
      borderRadius: radius.md,
      alignItems: 'center',          // centre le texte comme un bouton Bootstrap
    },
    buttonText: { color: colors.onPrimary, fontWeight: 'bold' },
  });