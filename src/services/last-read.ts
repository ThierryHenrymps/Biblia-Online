import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'ultima-leitura';

/** Id do versículo que estava no alto da tela, ex.: "joao-3-16". */
export async function loadLastRead(): Promise<string | null> {
  try {
    return await AsyncStorage.getItem(KEY);
  } catch (error) {
    console.warn('Não foi possível ler onde a leitura parou', error);
    return null;
  }
}

export async function saveLastRead(verseId: string) {
  try {
    await AsyncStorage.setItem(KEY, verseId);
  } catch (error) {
    console.warn('Não foi possível salvar onde a leitura parou', error);
  }
}
