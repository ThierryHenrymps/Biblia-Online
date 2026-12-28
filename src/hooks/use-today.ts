import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

/** Data de hoje, atualizada quando o app volta para a tela. */
export function useToday() {
  const [today, setToday] = useState(() => new Date());

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        setToday((old) => {
          const now = new Date();
          return old.toDateString() === now.toDateString() ? old : now;
        });
      }
    });
    return () => subscription.remove();
  }, []);

  return today;
}
