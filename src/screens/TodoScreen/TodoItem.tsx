import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemeColors, typography, spacing, borderRadius } from '../../styles/theme';
import { TodoItemData } from './types';

interface TodoItemProps {
  item: TodoItemData;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newTitle: string) => void;
  colors: ThemeColors;
}

export const TodoItem: React.FC<TodoItemProps> = ({
  item,
  onToggle,
  onDelete,
  onEdit,
  colors,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(item.title);
  const lastTapRef = useRef<number>(0);

  // Manejo de confirmación con Alert (Bonus)
  const confirmDelete = () => {
    Alert.alert(
      '¿Eliminar tarea?',
      `¿Estás seguro de que deseas eliminar "${item.title}"? Esta acción no se puede deshacer.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => onDelete(item.id),
        },
      ]
    );
  };

  // Manejo de doble tap para edición inline (Bonus)
  const handlePress = () => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;
    if (now - lastTapRef.current < DOUBLE_TAP_DELAY) {
      // Doble tap detectado -> Iniciar edición
      setIsEditing(true);
    } else {
      // Tap simple -> Alternar completada
      onToggle(item.id);
    }
    lastTapRef.current = now;
  };

  const handleSaveEdit = () => {
    const trimmed = editedText.trim();
    if (trimmed && trimmed !== item.title) {
      onEdit(item.id, trimmed);
    } else {
      setEditedText(item.title);
    }
    setIsEditing(false);
  };

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: item.completed ? colors.border : colors.border,
          opacity: item.completed ? 0.75 : 1,
        },
      ]}
    >
      <Pressable
        onPress={isEditing ? undefined : handlePress}
        onLongPress={isEditing ? undefined : confirmDelete}
        delayLongPress={450}
        android_ripple={{ color: 'rgba(79, 70, 229, 0.1)' }}
        style={({ pressed }) => [
          styles.pressableContainer,
          {
            backgroundColor: pressed && !isEditing ? colors.surfaceSubtle : 'transparent',
          },
        ]}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.completed }}
        accessibilityLabel={`Tarea: ${item.title}. Estado: ${item.completed ? 'Completada' : 'Pendiente'}`}
        accessibilityHint="Tap simple para marcar/desmarcar, doble tap para editar, mantener presionado para eliminar"
      >
        {/* Checkbox Icon */}
        <View
          style={[
            styles.checkbox,
            {
              backgroundColor: item.completed ? colors.success : 'transparent',
              borderColor: item.completed ? colors.success : colors.textMuted,
            },
          ]}
        >
          {item.completed && (
            <Ionicons name="checkmark" size={14} color="#FFFFFF" />
          )}
        </View>

        {/* Title or Inline Edit Input */}
        <View style={styles.textWrapper}>
          {isEditing ? (
            <View style={styles.editRow}>
              <TextInput
                value={editedText}
                onChangeText={setEditedText}
                onSubmitEditing={handleSaveEdit}
                autoFocus
                returnKeyType="done"
                style={[
                  styles.editInput,
                  {
                    color: colors.textPrimary,
                    borderColor: colors.primary,
                    backgroundColor: colors.surfaceSubtle,
                  },
                ]}
              />
              <Pressable
                onPress={handleSaveEdit}
                style={[styles.saveButton, { backgroundColor: colors.primary }]}
                accessibilityLabel="Guardar edición"
              >
                <Ionicons name="checkmark" size={16} color={colors.primaryContent} />
              </Pressable>
            </View>
          ) : (
            <View>
              <Text
                style={[
                  styles.title,
                  {
                    color: item.completed ? colors.textMuted : colors.textPrimary,
                    textDecorationLine: item.completed ? 'line-through' : 'none',
                  },
                ]}
                numberOfLines={2}
              >
                {item.title}
              </Text>
              <Text style={[styles.hintText, { color: colors.textMuted }]}>
                Doble tap para editar • Mantén presionado para borrar
              </Text>
            </View>
          )}
        </View>

        {/* Action icons */}
        {!isEditing && (
          <View style={styles.actionsGroup}>
            <Pressable
              onPress={() => setIsEditing(true)}
              style={({ pressed }) => [
                styles.iconButton,
                { opacity: pressed ? 0.7 : 1 },
              ]}
              accessibilityRole="button"
              accessibilityLabel={`Editar tarea ${item.title}`}
            >
              <Ionicons name="pencil-outline" size={16} color={colors.textMuted} />
            </Pressable>

            <Pressable
              onPress={confirmDelete}
              style={({ pressed }) => [
                styles.iconButton,
                { opacity: pressed ? 0.7 : 1 },
              ]}
              accessibilityRole="button"
              accessibilityLabel={`Eliminar tarea ${item.title}`}
            >
              <Ionicons name="trash-outline" size={16} color={colors.danger} />
            </Pressable>
          </View>
        )}
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.sm,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 4,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  pressableContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    minHeight: 56, // Accessibility touch target standard >= 48px
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: borderRadius.sm,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  textWrapper: {
    flex: 1,
  },
  title: {
    fontSize: typography.fontSizes.sm,
    fontWeight: typography.fontWeights.medium,
    lineHeight: 20,
  },
  hintText: {
    fontSize: 10,
    marginTop: 2,
  },
  editRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  editInput: {
    flex: 1,
    borderWidth: 1,
    borderRadius: borderRadius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    fontSize: typography.fontSizes.sm,
  },
  saveButton: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionsGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: spacing.xs,
  },
  iconButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
