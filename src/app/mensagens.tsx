import { FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Screen } from '@/components/ui/screen';
import { VerseCard } from '@/components/ui/verse-card';
import { useToday } from '@/hooks/use-today';
import { getMessageOfDay, getMessages } from '@/services/messages';

export default function MessagesScreen() {
  const insets = useSafeAreaInsets();
  const todayVerse = getMessageOfDay(useToday());
  const messages = [todayVerse, ...getMessages().filter((verse) => verse.id !== todayVerse.id)];

  return (
    <Screen title="Mensagens Diárias">
      <FlatList
        data={messages}
        keyExtractor={(verse) => verse.id}
        renderItem={({ item }) => (
          <VerseCard verse={item} label={item.id === todayVerse.id ? 'Mensagem de hoje' : undefined} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 12, paddingBottom: insets.bottom + 24 }}
      />
    </Screen>
  );
}
