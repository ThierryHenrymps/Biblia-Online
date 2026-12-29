import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

const KEY = 'tamanho-letra';
const SIZES = [18, 21, 24, 28, 33];
const DEFAULT = 1;

/** Tamanho da letra da leitura, guardado no celular. */
export function useFontSize() {
  const [index, setIndex] = useState(DEFAULT);
  /** Falso até ler o tamanho salvo; mudar a letra depois tiraria a leitura do lugar. */
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((saved) => {
        const value = SIZES.indexOf(Number(saved));
        if (value >= 0) setIndex(value);
      })
      .catch((error) => console.warn('Não foi possível ler o tamanho da letra', error))
      .finally(() => setReady(true));
  }, []);

  const change = (step: 1 | -1) => {
    const next = Math.min(SIZES.length - 1, Math.max(0, index + step));
    setIndex(next);
    AsyncStorage.setItem(KEY, String(SIZES[next])).catch((error) =>
      console.warn('Não foi possível salvar o tamanho da letra', error),
    );
  };

  return { fontSize: SIZES[index], ready, change, isMin: index === 0, isMax: index === SIZES.length - 1 };
}
