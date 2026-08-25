import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ThemeColors, typography, spacing, borderRadius } from '../../styles/theme';

interface TodoStatsProps {
  total: number;
  completed: number;
  colors: ThemeColors;
}

export const TodoStats: React.FC<TodoStatsProps> = ({ total, completed, colors }) => {
  const active = total - completed;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.headerRow}>
        <View>
          <Text style={[styles.title, { color: colors.textPrimary }]}>Progreso de Tareas</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {completed} de {total} completadas ({percentage}%)
          </Text>
        </View>
        <View style={[styles.percentageBadge, { backgroundColor: colors.primaryLight }]}>
          <Text style={[styles.percentageText, { color: colors.primary }]}>{percentage}%</Text>
        </View>
      </View>

      {/* Barra de Progreso */}
      <View style={[styles.progressBarBackground, { backgroundColor: colors.surfaceSubtle }]}>
        <View
          style={[
            styles.progressBarFill,
            {
              backgroundColor: colors.primary,
              width: `${percentage}%`,
            },
          ]}
        />
      </View>

      {/* Mini Badges de Conteo */}
      <View style={styles.statsRow}>
        <View style={[styles.statBadge, { backgroundColor: colors.surfaceSubtle }]}>
          <Text style={[styles.statValue, { color: colors.textPrimary }]}>{total}</Text>
          <Text style={[styles.statLabel, { color: colors.textMuted }]}>Total</Text>
        </View>

        <View style={[styles.statBadge, { backgroundColor: colors.surfaceSubtle }]}>
          <Text style={[styles.statValue, { color: colors.warning }]}>{active}</Text>
          <Text style={[styles.statLabel, { color: colors.textMuted }]}>Activas</Text>
        </View>

        <View style={[styles.statBadge, { backgroundColor: colors.surfaceSubtle }]}>
          <Text style={[styles.statValue, { color: colors.success }]}>{completed}</Text>
          <Text style={[styles.statLabel, { color: colors.textMuted }]}>Listas</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    marginBottom: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: typography.fontSizes.sm,
    fontWeight: typography.fontWeights.bold,
  },
  subtitle: {
    fontSize: typography.fontSizes.xs,
    marginTop: 2,
  },
  percentageBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs - 2,
    borderRadius: borderRadius.sm,
  },
  percentageText: {
    fontSize: typography.fontSizes.xs,
    fontWeight: typography.fontWeights.bold,
  },
  progressBarBackground: {
    height: 6,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: borderRadius.full,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statBadge: {
    flex: 1,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  statValue: {
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.bold,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: typography.fontWeights.medium,
    marginTop: 1,
  },
});
