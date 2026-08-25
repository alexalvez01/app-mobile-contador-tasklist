import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  LayoutAnimation,
  Platform,
  UIManager,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemeMode, getThemeColors, typography, spacing, borderRadius } from '../../styles/theme';
import { TodoItemData, TodoFilterType } from './types';
import { loadTodosFromStorage, saveTodosToStorage } from './storage';
import { TodoStats } from './TodoStats';
import { TodoFilter } from './TodoFilter';
import { TodoInput } from './TodoInput';
import { TodoItem } from './TodoItem';

// Habilitar LayoutAnimation en Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface TodoScreenProps {
  theme: ThemeMode;
}

export const TodoScreen: React.FC<TodoScreenProps> = ({ theme }) => {
  // Estado local en el componente (Restricción: Sin Redux / MobX)
  const [todos, setTodos] = useState<TodoItemData[]>([]);
  const [filter, setFilter] = useState<TodoFilterType>('all');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const colors = useMemo(() => getThemeColors(theme), [theme]);
  const isDark = theme === 'dark';

  // Animación de Layout al modificar lista (Bonus)
  const triggerLayoutAnimation = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  };

  // Carga inicial desde AsyncStorage
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const storedTodos = await loadTodosFromStorage();
        setTodos(storedTodos);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTodos();
  }, []);

  // Persistencia automática en AsyncStorage ante cualquier cambio en `todos`
  const updateTodosAndPersist = useCallback((updater: (prev: TodoItemData[]) => TodoItemData[]) => {
    triggerLayoutAnimation();
    setTodos((prevTodos) => {
      const updated = updater(prevTodos);
      saveTodosToStorage(updated);
      return updated;
    });
  }, []);

  // 1. Agregar tarea (Validación trim)
  const handleAddTodo = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const newTodo: TodoItemData = {
      id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title: trimmed,
      completed: false,
      createdAt: Date.now(),
    };

    updateTodosAndPersist((prev) => [newTodo, ...prev]);
  };

  // 2. Tap: Toggle completada / no completada
  const handleToggleTodo = (id: string) => {
    updateTodosAndPersist((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  // 3. Long press / Delete: Eliminar tarea
  const handleDeleteTodo = (id: string) => {
    updateTodosAndPersist((prev) => prev.filter((item) => item.id !== id));
  };

  // 4. Edición de título inline (Bonus)
  const handleEditTodo = (id: string, newTitle: string) => {
    const trimmed = newTitle.trim();
    if (!trimmed) return;

    updateTodosAndPersist((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, title: trimmed } : item
      )
    );
  };

  // Cálculos de estadísticas y conteo
  const totalCount = todos.length;
  const completedCount = todos.filter((t) => t.completed).length;
  const activeCount = totalCount - completedCount;

  // Filtrado de tareas sin mutar el estado original
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((t) => !t.completed);
      case 'completed':
        return todos.filter((t) => t.completed);
      case 'all':
      default:
        return todos;
    }
  }, [todos, filter]);

  // keyExtractor estable para alto rendimiento y sin warnings de keys
  const keyExtractor = useCallback((item: TodoItemData) => item.id, []);

  // Renderizado individual de item
  const renderItem = useCallback(
    ({ item }: { item: TodoItemData }) => (
      <TodoItem
        item={item}
        onToggle={handleToggleTodo}
        onDelete={handleDeleteTodo}
        onEdit={handleEditTodo}
        colors={colors}
      />
    ),
    [colors, handleToggleTodo, handleDeleteTodo, handleEditTodo]
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />

      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>Lista de Tareas</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Organiza tus actividades diarias y haz seguimiento de tu progreso
          </Text>
        </View>

        {/* Input de nueva tarea */}
        <TodoInput onAddTodo={handleAddTodo} colors={colors} />

        {/* Estadísticas de Progreso */}
        <TodoStats
          total={totalCount}
          completed={completedCount}
          colors={colors}
        />

        {/* Segmented Filter */}
        <TodoFilter
          currentFilter={filter}
          onSelectFilter={(newFilter) => {
            triggerLayoutAnimation();
            setFilter(newFilter);
          }}
          counts={{
            all: totalCount,
            active: activeCount,
            completed: completedCount,
          }}
          colors={colors}
        />

        {/* Listado con FlatList optimizado */}
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
              Cargando tareas desde almacenamiento...
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredTodos}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
              <View style={[styles.emptyContainer, { borderColor: colors.border }]}>
                <Ionicons
                  name={filter === 'completed' ? 'trophy-outline' : 'sparkles-outline'}
                  size={42}
                  color={colors.textMuted}
                  style={styles.emptyIcon}
                />
                <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
                  {filter === 'all'
                    ? 'No hay tareas guardadas'
                    : filter === 'active'
                    ? '¡No tienes tareas pendientes!'
                    : 'Aún no completaste tareas'}
                </Text>
                <Text style={[styles.emptySubtitle, { color: colors.textMuted }]}>
                  {filter === 'all'
                    ? 'Crea tu primera tarea en el campo superior.'
                    : filter === 'active'
                    ? 'Todas tus tareas están completadas.'
                    : 'Toca una tarea para marcarla como completada.'}
                </Text>
              </View>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  header: {
    marginBottom: spacing.md,
  },
  title: {
    fontSize: typography.fontSizes.xl,
    fontWeight: typography.fontWeights.bold,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: typography.fontSizes.xs,
    marginTop: 2,
  },
  listContent: {
    paddingBottom: spacing.xxl,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
  },
  loadingText: {
    marginTop: spacing.md,
    fontSize: typography.fontSizes.sm,
  },
  emptyContainer: {
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: borderRadius.lg,
    marginTop: spacing.sm,
  },
  emptyIcon: {
    marginBottom: spacing.sm,
  },
  emptyTitle: {
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.semibold,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: typography.fontSizes.xs,
    textAlign: 'center',
    marginTop: 4,
  },
});
