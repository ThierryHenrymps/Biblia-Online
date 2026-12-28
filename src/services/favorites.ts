import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Verse } from '@/types/bible';

const KEY = 'favoritos';

export async function loadFavorites(): Promise<Verse[]> {
  try {
    const saved = await AsyncStorage.getItem(KEY);
    return saved ? (JSON.parse(saved) as Verse[]) : [];
  } catch (error) {
    console.warn('Não foi possível ler os favoritos', error);
    return [];
  }
}

export async function saveFavorites(favorites: Verse[]) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(favorites));
  } catch (error) {
    console.warn('Não foi possível salvar os favoritos', error);
  }
}
