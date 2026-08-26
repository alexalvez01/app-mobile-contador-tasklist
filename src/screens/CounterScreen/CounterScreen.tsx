import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemeMode } from '../../styles/theme';
import { useThemeStyles } from './useThemeStyles';

interface CounterScreenProps {
  theme: ThemeMode;
}

export const CounterScreen: React.FC<CounterScreenProps> = ({ theme }) => {
  // Estado local para el contador
  const [count, setCount] = useState<number>(0);

  // Hook personalizado de estilos dinámicos tipados según el tema global
  const { styles, colors } = useThemeStyles(theme);

  const MAX_LIMIT = 10;
  const isMaxReached = count >= MAX_LIMIT;

  // Acciones
  const handleIncrement = () => {
    if (count < MAX_LIMIT) {
      setCount((prev) => prev + 1);
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  const isDark = theme === 'dark';

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Encabezado */}
        <View style={styles.headerSection}>
          <Text style={styles.title}>Contador</Text>
          <Text style={styles.subtitle}>
            Presiona +1 para incrementar o Resetear para volver a cero
          </Text>
        </View>

        {/* Tarjeta Principal del Contador */}
        <View style={styles.card}>
          <Text style={styles.counterLabel}>Valor Actual</Text>

          <View style={styles.counterValueContainer}>
            <Text
              style={[
                styles.counterValue,
                isMaxReached && { color: colors.warning },
              ]}
              accessibilityRole="text"
              accessibilityLabel={`Contador en ${count}`}
            >
              {count}
            </Text>
          </View>

          {/* Aviso visual al alcanzar el límite de 10 */}
          {isMaxReached && (
            <View style={styles.limitBadge}>
              <Ionicons
                name="warning-outline"
                size={16}
                color={colors.warning}
                style={{ marginRight: 6 }}
              />
              <Text style={styles.limitBadgeText}>
                Límite alcanzado ({MAX_LIMIT}). +1 Deshabilitado.
              </Text>
            </View>
          )}

          {/* Botones de Acción */}
          <View style={styles.actionsContainer}>
            <View style={styles.actionRow}>
              {/* Botón +1 con feedback táctil y desactivación en 10 */}
              <View style={{ flex: 1 }}>
                <Pressable
                  onPress={handleIncrement}
                  disabled={isMaxReached}
                  android_ripple={{ color: 'rgba(255, 255, 255, 0.2)' }}
                  style={({ pressed }) => [
                    styles.button,
                    styles.buttonPrimary,
                    isMaxReached && styles.buttonDisabled,
                    pressed && !isMaxReached && styles.buttonPressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityState={{ disabled: isMaxReached }}
                  accessibilityLabel="Incrementar contador en uno"
                  accessibilityHint={isMaxReached ? "Deshabilitado porque alcanzó el límite de 10" : "Suma 1 al contador"}
                >
                  <Ionicons
                    name="add-circle-outline"
                    size={20}
                    color={isMaxReached ? colors.textMuted : colors.primaryContent}
                    style={{ marginRight: 6 }}
                  />
                  <Text
                    style={[
                      styles.buttonTextPrimary,
                      isMaxReached && { color: colors.textMuted },
                    ]}
                  >
                    +1 Incrementar
                  </Text>
                </Pressable>
              </View>

              {/* Botón Reset */}
              <View style={{ flex: 1 }}>
                <Pressable
                  onPress={handleReset}
                  disabled={count === 0}
                  android_ripple={{ color: 'rgba(79, 70, 229, 0.15)' }}
                  style={({ pressed }) => [
                    styles.button,
                    styles.buttonOutline,
                    count === 0 && styles.buttonOutlineDisabled,
                    pressed && count > 0 && styles.buttonPressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityState={{ disabled: count === 0 }}
                  accessibilityLabel="Resetear contador a cero"
                >
                  <Ionicons
                    name="refresh-outline"
                    size={18}
                    color={count === 0 ? colors.border : colors.primary}
                    style={{ marginRight: 6 }}
                  />
                  <Text
                    style={[
                      styles.buttonTextOutline,
                      count === 0 && { color: colors.border },
                    ]}
                  >
                    Resetear
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
