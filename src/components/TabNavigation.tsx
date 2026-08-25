import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemeColors, typography, spacing, borderRadius } from '../styles/theme';

export type ActiveTab = 'counter' | 'todo';

interface TabNavigationProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  colors: ThemeColors;
}

export const TabNavigation: React.FC<TabNavigationProps> = ({
  activeTab,
  onSelectTab,
  colors,
}) => {
  const tabs: { id: ActiveTab; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
    {
      id: 'counter',
      label: 'Contador',
      icon: 'calculator-outline',
    },
    {
      id: 'todo',
      label: 'Tareas',
      icon: 'checkbox-outline',
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
      <View style={[styles.pillContainer, { backgroundColor: colors.surfaceSubtle }]}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <Pressable
              key={tab.id}
              onPress={() => onSelectTab(tab.id)}
              style={({ pressed }) => [
                styles.tabButton,
                isActive && [
                  styles.activeTabButton,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                  },
                ],
                { opacity: pressed ? 0.8 : 1 },
              ]}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={`Ir a ${tab.label}`}
            >
              <Ionicons
                name={tab.icon}
                size={18}
                color={isActive ? colors.primary : colors.textMuted}
                style={styles.tabIcon}
              />
              <Text
                style={[
                  styles.tabText,
                  {
                    color: isActive ? colors.textPrimary : colors.textSecondary,
                    fontWeight: isActive ? typography.fontWeights.bold : typography.fontWeights.medium,
                  },
                ]}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    borderTopWidth: 1,
  },
  pillContainer: {
    flexDirection: 'row',
    borderRadius: borderRadius.lg,
    padding: spacing.xs,
    gap: spacing.xs,
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.sm,
  },
  activeTabButton: {
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tabIcon: {
    marginRight: spacing.xs + 2,
  },
  tabText: {
    fontSize: typography.fontSizes.sm,
  },
});
