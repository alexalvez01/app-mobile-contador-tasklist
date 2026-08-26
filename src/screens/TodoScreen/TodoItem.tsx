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

  // Manejo de confirmación con Alert al mantener presionado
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

  // Manejo de doble tap exclusivamente para edición inline
  const handleDoubleTap = () => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;
    if (now - lastTapRef.current < DOUBLE_TAP_DELAY) {
      // Doble tap detectado -> Iniciar edición
      setIsEditing(true);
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
          borderColor: colors.border,
          opacity: item.completed ? 0.75 : 1,
        },
      ]}
    >
      <View style={styles.cardContent}>
        {/* 1. Botón Checkbox Exclusivo para Completar */}
        <Pressable
          onPress={() => onToggle(item.id)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={({ pressed }) => [
            styles.checkboxPressable,
            pressed && { opacity: 0.7, transform: [{ scale: 0.95 }] },
          ]}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: item.completed }}
          accessibilityLabel={`Marcar "${item.title}" como ${item.completed ? 'pendiente' : 'completada'}`}
        >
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
        </Pressable>

        {/* 2. Área de Texto: Doble Tap para Editar y Long Press para Borrar */}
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
          <Pressable
            onPress={handleDoubleTap}
            onLongPress={confirmDelete}
            delayLongPress={450}
            style={({ pressed }) => [
              styles.textWrapper,
              pressed && { opacity: 0.8 },
            ]}
            accessibilityLabel={`Tarea: ${item.title}`}
            accessibilityHint="Toca dos veces para editar el texto o mantén presionado para borrar"
          >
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
          </Pressable>
        )}

        {/* 3. Botones de Acción (Lápiz y Basura) */}
        {!isEditing && (
          <View style={styles.actionsGroup}>
            <Pressable
              onPress={() => setIsEditing(true)}
              hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
              style={({ pressed }) => [
                styles.iconButton,
                { opacity: pressed ? 0.6 : 1 },
              ]}
              accessibilityRole="button"
              accessibilityLabel={`Editar tarea ${item.title}`}
            >
              <Ionicons name="pencil-outline" size={16} color={colors.textMuted} />
            </Pressable>

            <Pressable
              onPress={confirmDelete}
              hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
              style={({ pressed }) => [
                styles.iconButton,
                { opacity: pressed ? 0.6 : 1 },
              ]}
              accessibilityRole="button"
              accessibilityLabel={`Eliminar tarea ${item.title}`}
            >
              <Ionicons name="trash-outline" size={16} color={colors.danger} />
            </Pressable>
          </View>
        )}
      </View>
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
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    minHeight: 56,
  },
  checkboxPressable: {
    paddingRight: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: borderRadius.sm,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrapper: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 2,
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
    flex: 1,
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
