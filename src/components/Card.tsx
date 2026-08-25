import React from 'react';
import { View, StyleSheet, ViewStyle, Platform } from 'react-native';
import { ThemeColors, borderRadius, spacing } from '../styles/theme';

interface CardProps {
  children: React.ReactNode;
  colors: ThemeColors;
  style?: ViewStyle;
  variant?: 'elevated' | 'outlined' | 'subtle';
  padding?: number;
}

export const Card: React.FC<CardProps> = ({
  children,
  colors,
  style,
  variant = 'elevated',
  padding = spacing.lg,
}) => {
  const getCardStyle = (): ViewStyle => {
    switch (variant) {
      case 'outlined':
        return {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderWidth: 1,
        };
      case 'subtle':
        return {
          backgroundColor: colors.surfaceSubtle,
          borderColor: colors.border,
          borderWidth: 0.5,
        };
      case 'elevated':
      default:
        return {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderWidth: 1,
          ...Platform.select({
            ios: {
              shadowColor: colors.shadow,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.08,
              shadowRadius: 10,
            },
            android: {
              elevation: 3,
            },
          }),
        };
    }
  };

  return (
    <View
      style={[
        styles.card,
        getCardStyle(),
        { padding, borderRadius: borderRadius.lg },
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
  },
});
