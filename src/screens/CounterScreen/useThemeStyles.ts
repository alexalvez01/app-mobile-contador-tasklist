import { useMemo } from 'react';
import { StyleSheet, ViewStyle, TextStyle } from 'react-native';
import {
  ThemeMode,
  ThemeColors,
  getThemeColors,
  typography,
  spacing,
  borderRadius,
} from '../../styles/theme';

export interface CounterStyles {
  container: ViewStyle;
  scrollContent: ViewStyle;
  headerSection: ViewStyle;
  title: TextStyle;
  subtitle: TextStyle;
  card: ViewStyle;
  counterLabel: TextStyle;
  counterValueContainer: ViewStyle;
  counterValue: TextStyle;
  limitBadge: ViewStyle;
  limitBadgeText: TextStyle;
  actionsContainer: ViewStyle;
  actionRow: ViewStyle;
  button: ViewStyle;
  buttonPrimary: ViewStyle;
  buttonOutline: ViewStyle;
  buttonDisabled: ViewStyle;
  buttonOutlineDisabled: ViewStyle;
  buttonPressed: ViewStyle;
  buttonTextPrimary: TextStyle;
  buttonTextOutline: TextStyle;
}

export const useThemeStyles = (theme: ThemeMode): { styles: CounterStyles; colors: ThemeColors } => {
  const colors = useMemo(() => getThemeColors(theme), [theme]);

  const styles = useMemo<CounterStyles>(() => {
    return StyleSheet.create<CounterStyles>({
      container: {
        flex: 1,
        backgroundColor: colors.background,
      },
      scrollContent: {
        flexGrow: 1,
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.lg,
        paddingBottom: spacing.xxl,
        justifyContent: 'center',
      },
      headerSection: {
        alignItems: 'center',
        marginBottom: spacing.xl,
      },
      title: {
        color: colors.textPrimary,
        fontSize: typography.fontSizes.xxl,
        fontWeight: typography.fontWeights.heavy,
        textAlign: 'center',
        letterSpacing: -0.5,
      },
      subtitle: {
        color: colors.textSecondary,
        fontSize: typography.fontSizes.sm,
        textAlign: 'center',
        marginTop: spacing.xs,
      },
      card: {
        backgroundColor: colors.surface,
        borderColor: colors.border,
        borderWidth: 1,
        borderRadius: borderRadius.xl,
        padding: spacing.xl,
        alignItems: 'center',
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: theme === 'dark' ? 0.3 : 0.08,
        shadowRadius: 16,
        elevation: 5,
        marginBottom: spacing.md,
      },
      counterLabel: {
        color: colors.textMuted,
        fontSize: typography.fontSizes.sm,
        fontWeight: typography.fontWeights.semibold,
        letterSpacing: 1,
        textTransform: 'uppercase',
        marginBottom: spacing.xs,
      },
      counterValueContainer: {
        minHeight: 110,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: spacing.xs,
      },
      counterValue: {
        color: colors.primary,
        fontSize: typography.fontSizes.display,
        fontWeight: typography.fontWeights.heavy,
        textAlign: 'center',
        letterSpacing: -1,
      },
      limitBadge: {
        backgroundColor: colors.warningLight,
        borderColor: colors.warning,
        borderWidth: 1,
        borderRadius: borderRadius.md,
        paddingVertical: spacing.xs + 2,
        paddingHorizontal: spacing.md,
        marginTop: spacing.sm,
        flexDirection: 'row',
        alignItems: 'center',
      },
      limitBadgeText: {
        color: colors.warning,
        fontSize: typography.fontSizes.xs,
        fontWeight: typography.fontWeights.bold,
      },
      actionsContainer: {
        width: '100%',
        marginTop: spacing.lg,
      },
      actionRow: {
        flexDirection: 'row',
        gap: spacing.md,
      },
      button: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 48,
        borderRadius: borderRadius.md,
        paddingHorizontal: spacing.md,
      },
      buttonPrimary: {
        backgroundColor: colors.primary,
      },
      buttonOutline: {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: colors.primary,
      },
      buttonDisabled: {
        backgroundColor: colors.surfaceSubtle,
        opacity: 0.6,
      },
      buttonOutlineDisabled: {
        borderColor: colors.border,
        opacity: 0.6,
      },
      buttonPressed: {
        opacity: 0.85,
        transform: [{ scale: 0.97 }],
      },
      buttonTextPrimary: {
        color: colors.primaryContent,
        fontSize: typography.fontSizes.md,
        fontWeight: typography.fontWeights.semibold,
      },
      buttonTextOutline: {
        color: colors.primary,
        fontSize: typography.fontSizes.md,
        fontWeight: typography.fontWeights.semibold,
      },
    });
  }, [colors, theme]);

  return { styles, colors };
};
