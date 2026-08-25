import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Pressable,
  Platform,
  Text,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemeColors, typography, spacing, borderRadius } from '../../styles/theme';

interface TodoInputProps {
  onAddTodo: (text: string) => void;
  colors: ThemeColors;
}

export const TodoInput: React.FC<TodoInputProps> = ({ onAddTodo, colors }) => {
  const [text, setText] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleAdd = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      setShowError(true);
      return;
    }
    setShowError(false);
    onAddTodo(trimmed);
    setText('');
  };

  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.container,
          {
            backgroundColor: colors.surface,
            borderColor: showError
              ? colors.danger
              : isFocused
              ? colors.primary
              : colors.border,
          },
        ]}
      >
        <Ionicons
          name="add-outline"
          size={20}
          color={isFocused ? colors.primary : colors.textMuted}
          style={styles.leadingIcon}
        />
        <TextInput
          value={text}
          onChangeText={(val) => {
            setText(val);
            if (showError && val.trim().length > 0) {
              setShowError(false);
            }
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onSubmitEditing={handleAdd}
          placeholder="Escribe una nueva tarea..."
          placeholderTextColor={colors.textMuted}
          returnKeyType="done"
          style={[styles.input, { color: colors.textPrimary }]}
          accessibilityLabel="Campo de texto para nueva tarea"
          accessibilityHint="Escribe el nombre de la tarea y presiona agregar"
        />
        <Pressable
          onPress={handleAdd}
          disabled={!text.trim()}
          style={({ pressed }) => [
            styles.addButton,
            {
              backgroundColor: text.trim() ? colors.primary : colors.surfaceSubtle,
              opacity: pressed ? 0.8 : 1,
              transform: [{ scale: pressed && text.trim() ? 0.94 : 1 }],
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Agregar tarea"
        >
          <Ionicons
            name="arrow-up"
            size={18}
            color={text.trim() ? colors.primaryContent : colors.textMuted}
          />
        </Pressable>
      </View>
      {showError && (
        <Text style={[styles.errorText, { color: colors.danger }]}>
          Por favor ingresa un texto válido (no vacío).
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.sm,
    paddingVertical: Platform.OS === 'ios' ? spacing.xs + 2 : 2,
    minHeight: 52,
  },
  leadingIcon: {
    marginLeft: spacing.xs,
    marginRight: spacing.xs,
  },
  input: {
    flex: 1,
    fontSize: typography.fontSizes.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.xs,
  },
  errorText: {
    fontSize: typography.fontSizes.xs,
    marginTop: 4,
    marginLeft: spacing.xs,
  },
});
