import { FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Screen } from '@/components/ui/screen';
import { VerseCard } from '@/components/ui/verse-card';
import { useToday } from '@/hooks/use-today';
import { getMessageDays, getMessageOfDay } from '@/services/messages';

const twoDigits = (value: number) => String(value).padStart(2, '0');

function getLabel(date: Date, index: number) {
  if (index === 0) return 'Mensagem de hoje';
  if (index === 1) return 'Ontem';
  return `${twoDigits(date.getDate())}/${twoDigits(date.getMonth() + 1)}`;
}

export default function MessagesScreen() {
  const insets = useSafeAreaInsets();
  const days = getMessageDays(useToday());

  return (
    <Screen title="Mensagens Diárias">
      <FlatList
        data={days}
        initialNumToRender={5}
        keyExtractor={(date) => date.toDateString()}
        renderItem={({ item, index }) => <VerseCard verse={getMessageOfDay(item)} label={getLabel(item, index)} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 12, paddingBottom: insets.bottom + 24 }}
      />
    </Screen>
  );
}
