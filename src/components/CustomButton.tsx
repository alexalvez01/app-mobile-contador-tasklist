import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Platform,
  View,
} from 'react-native';
import { ThemeColors, typography, borderRadius, spacing } from '../styles/theme';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'warning' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  colors: ThemeColors;
  style?: ViewStyle;
  textStyle?: TextStyle;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

export const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  leftIcon,
  rightIcon,
  colors,
  style,
  textStyle,
  accessibilityLabel,
  accessibilityHint,
}) => {
  const getButtonStyles = (pressed: boolean): ViewStyle => {
    let baseBackground = colors.primary;
    let baseBorder = 'transparent';
    let borderWidth = 0;

    switch (variant) {
      case 'primary':
        baseBackground = disabled ? colors.surfaceSubtle : colors.primary;
        break;
      case 'secondary':
        baseBackground = disabled ? colors.surfaceSubtle : colors.primaryLight;
        break;
      case 'outline':
        baseBackground = 'transparent';
        baseBorder = disabled ? colors.border : colors.primary;
        borderWidth = 1.5;
        break;
      case 'danger':
        baseBackground = disabled ? colors.surfaceSubtle : colors.danger;
        break;
      case 'warning':
        baseBackground = disabled ? colors.surfaceSubtle : colors.warning;
        break;
      case 'ghost':
        baseBackground = 'transparent';
        break;
    }

    const sizeStyles: { [key in ButtonSize]: ViewStyle } = {
      sm: {
        paddingVertical: spacing.xs + 2,
        paddingHorizontal: spacing.md,
        minHeight: 40,
      },
      md: {
        paddingVertical: spacing.sm + 4,
        paddingHorizontal: spacing.lg,
        minHeight: 48, // Accessibility touch target standard >= 48px
      },
      lg: {
        paddingVertical: spacing.md + 2,
        paddingHorizontal: spacing.xl,
        minHeight: 56,
      },
    };

    return {
      backgroundColor: baseBackground,
      borderColor: baseBorder,
      borderWidth: borderWidth,
      borderRadius: borderRadius.md,
      opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
      transform: [{ scale: pressed && !disabled ? 0.97 : 1 }],
      ...sizeStyles[size],
    };
  };

  const getTextColor = (): string => {
    if (disabled) return colors.textMuted;

    switch (variant) {
      case 'primary':
      case 'danger':
      case 'warning':
        return colors.primaryContent;
      case 'secondary':
      case 'outline':
      case 'ghost':
        return colors.primary;
      default:
        return colors.primaryContent;
    }
  };

  const getTextFontSize = (): number => {
    switch (size) {
      case 'sm':
        return typography.fontSizes.sm;
      case 'lg':
        return typography.fontSizes.lg;
      case 'md':
      default:
        return typography.fontSizes.md;
    }
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      android_ripple={{
        color: variant === 'primary' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(79, 70, 229, 0.15)',
        borderless: false,
      }}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      accessibilityLabel={accessibilityLabel || title}
      accessibilityHint={accessibilityHint}
      style={({ pressed }) => [
        styles.container,
        getButtonStyles(pressed),
        style,
      ]}
    >
      <View style={styles.contentRow}>
        {leftIcon && <View style={styles.leftIconContainer}>{leftIcon}</View>}
        <Text
          style={[
            styles.text,
            {
              color: getTextColor(),
              fontSize: getTextFontSize(),
              fontWeight: typography.fontWeights.semibold,
            },
            textStyle,
          ]}
        >
          {title}
        </Text>
        {rightIcon && <View style={styles.rightIconContainer}>{rightIcon}</View>}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    textAlign: 'center',
  },
  leftIconContainer: {
    marginRight: spacing.sm,
  },
  rightIconContainer: {
    marginLeft: spacing.sm,
  },
});
