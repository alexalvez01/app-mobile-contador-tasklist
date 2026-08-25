import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { ThemeColors, typography, spacing, borderRadius } from '../../styles/theme';
import { TodoFilterType } from './types';

interface TodoFilterProps {
  currentFilter: TodoFilterType;
  onSelectFilter: (filter: TodoFilterType) => void;
  counts: {
    all: number;
    active: number;
    completed: number;
  };
  colors: ThemeColors;
}

export const TodoFilter: React.FC<TodoFilterProps> = ({
  currentFilter,
  onSelectFilter,
  counts,
  colors,
}) => {
  const filterOptions: { id: TodoFilterType; label: string; count: number }[] = [
    { id: 'all', label: 'Todas', count: counts.all },
    { id: 'active', label: 'Activas', count: counts.active },
    { id: 'completed', label: 'Completadas', count: counts.completed },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.surfaceSubtle }]}>
      {filterOptions.map((option) => {
        const isSelected = currentFilter === option.id;
        return (
          <Pressable
            key={option.id}
            onPress={() => onSelectFilter(option.id)}
            style={({ pressed }) => [
              styles.filterButton,
              isSelected && [
                styles.selectedButton,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ],
              { opacity: pressed ? 0.8 : 1 },
            ]}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={`Filtrar por ${option.label}, ${option.count} tareas`}
          >
            <Text
              style={[
                styles.filterText,
                {
                  color: isSelected ? colors.primary : colors.textSecondary,
                  fontWeight: isSelected ? typography.fontWeights.bold : typography.fontWeights.medium,
                },
              ]}
            >
              {option.label}
            </Text>
            <View
              style={[
                styles.countBadge,
                {
                  backgroundColor: isSelected ? colors.primaryLight : colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.countText,
                  {
                    color: isSelected ? colors.primary : colors.textMuted,
                  },
                ]}
              >
                {option.count}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: borderRadius.lg,
    padding: spacing.xs,
    marginBottom: spacing.md,
    gap: spacing.xs,
  },
  filterButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xs + 3,
    paddingHorizontal: spacing.xs,
    borderRadius: borderRadius.md,
    minHeight: 38,
  },
  selectedButton: {
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  filterText: {
    fontSize: typography.fontSizes.xs,
    marginRight: 4,
  },
  countBadge: {
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: borderRadius.full,
  },
  countText: {
    fontSize: 10,
    fontWeight: typography.fontWeights.bold,
  },
});
