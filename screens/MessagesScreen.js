import { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import useTheme from '../hooks/useTheme';

export default function MessagesScreen() {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme.isDark]);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Messages (à venir)</Text>
    </View>
  );
}

const createStyles = ({ colors, fontSize }) =>
  StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
    text: { color: colors.textMuted, fontSize: fontSize.body },
  });