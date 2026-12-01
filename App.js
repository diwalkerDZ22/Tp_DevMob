import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './screens/HomeScreen';
import MyBooksScreen from './screens/MyBooksScreen';
import MessagesScreen from './screens/MessagesScreen';
import ProfileScreen from './screens/ProfileScreen';
import useTheme from './hooks/useTheme';

const Tab = createBottomTabNavigator();

// icône de chaque onglet (pleine si actif, contour sinon)
const ICONS = {
  Accueil: 'home',
  'Mes livres': 'book',
  Messages: 'chatbubbles',
  Profil: 'person',
};

export default function App() {
  const { isDark, colors } = useTheme();

  // on donne notre charte à React Navigation
  const base = isDark ? DarkTheme : DefaultTheme;
  const navTheme = {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.footer,
      text: colors.text,
      border: colors.border,
    },
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={navTheme}>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons
                name={focused ? ICONS[route.name] : `${ICONS[route.name]}-outline`}
                size={size}
                color={color}
              />
            ),
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.textMuted,
            headerStyle: { backgroundColor: colors.header },
            headerTintColor: colors.onHeader,
          })}
        >
          <Tab.Screen name="Accueil" component={HomeScreen} options={{ headerShown: false }} />
          <Tab.Screen name="Mes livres" component={MyBooksScreen} />
          <Tab.Screen name="Messages" component={MessagesScreen} />
          <Tab.Screen name="Profil" component={ProfileScreen} />
        </Tab.Navigator>
      </NavigationContainer>
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}