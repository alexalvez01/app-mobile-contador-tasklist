import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemeColors, ThemeMode, typography, spacing, borderRadius } from '../styles/theme';

interface AppHeaderProps {
  title: string;
  subtitle?: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  colors: ThemeColors;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  subtitle,
  theme,
  onToggleTheme,
  colors,
}) => {
  const isDark = theme === 'dark';

  return (
    <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
      <View style={styles.textContainer}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
        {subtitle ? (
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{subtitle}</Text>
        ) : null}
      </View>

      <Pressable
        onPress={onToggleTheme}
        style={({ pressed }) => [
          styles.themeButton,
          {
            backgroundColor: colors.surfaceSubtle,
            borderColor: colors.border,
            transform: [{ scale: pressed ? 0.92 : 1 }],
          },
        ]}
        accessibilityRole="button"
        accessibilityLabel={`Cambiar a tema ${isDark ? 'claro' : 'oscuro'}`}
      >
        <Ionicons
          name={isDark ? 'sunny' : 'moon'}
          size={20}
          color={isDark ? '#FBBF24' : '#4F46E5'}
        />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
  },
  textContainer: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  title: {
    fontSize: typography.fontSizes.xl,
    fontWeight: typography.fontWeights.heavy,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: typography.fontSizes.xs,
    fontWeight: typography.fontWeights.medium,
    marginTop: 2,
  },
  themeButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
});
