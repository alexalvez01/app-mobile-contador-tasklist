import AsyncStorage from '@react-native-async-storage/async-storage';
import { TodoItemData } from './types';

const STORAGE_KEY = '@tp1_react_native_todos_v1';

export const saveTodosToStorage = async (todos: TodoItemData[]): Promise<boolean> => {
  try {
    const jsonValue = JSON.stringify(todos);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    return true;
  } catch (error) {
    console.error('Error al guardar tareas en AsyncStorage:', error);
    return false;
  }
};

export const loadTodosFromStorage = async (): Promise<TodoItemData[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    if (jsonValue != null) {
      const parsed = JSON.parse(jsonValue);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
    // Si no hay datos previos, retornamos tareas iniciales de ejemplo
    return [
      {
        id: '1',
        title: 'Revisar pendientes de la semana',
        completed: true,
        createdAt: Date.now() - 3600000,
      },
      {
        id: '2',
        title: 'Comprar frutas y verduras',
        completed: false,
        createdAt: Date.now() - 1800000,
      },
      {
        id: '3',
        title: 'Organizar reunión de equipo',
        completed: false,
        createdAt: Date.now(),
      },
    ];
  } catch (error) {
    console.error('Error al cargar tareas de AsyncStorage:', error);
    return [];
  }
};
