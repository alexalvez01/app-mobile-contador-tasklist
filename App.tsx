import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ThemeMode, getThemeColors } from './src/styles/theme';
import { AppHeader } from './src/components/AppHeader';
import { TabNavigation, ActiveTab } from './src/components/TabNavigation';
import { CounterScreen } from './src/screens/CounterScreen/CounterScreen';
import { TodoScreen } from './src/screens/TodoScreen/TodoScreen';

export default function App() {
  // Estado centralizado del tema y pestaña activa
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [activeTab, setActiveTab] = useState<ActiveTab>('counter');

  const colors = getThemeColors(theme);
  const isDark = theme === 'dark';

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={[styles.root, { backgroundColor: colors.background }]}
        edges={['top', 'left', 'right', 'bottom']}
      >
        <StatusBar style={isDark ? 'light' : 'dark'} backgroundColor={colors.surface} />

        {/* Encabezado con Botón de Tema */}
        <AppHeader
          title={activeTab === 'counter' ? 'Contador' : 'Lista de Tareas'}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          colors={colors}
        />

        {/* Pantalla Activa */}
        <View style={styles.screenContainer}>
          {activeTab === 'counter' ? (
            <CounterScreen theme={theme} />
          ) : (
            <TodoScreen theme={theme} />
          )}
        </View>

        {/* Barra de Navegación Inferior */}
        <TabNavigation
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          colors={colors}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  screenContainer: {
    flex: 1,
  },
});
