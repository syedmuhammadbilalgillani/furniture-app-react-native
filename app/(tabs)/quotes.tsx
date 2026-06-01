import { Text, View } from 'react-native';
import { useQuotes } from '@/api/queries';
import { Badge, Button, EmptyState, ErrorState, Screen, SectionHeader } from '@/components/ui';
import { formatCurrency } from '@/utils/currency';

export default function QuotesScreen() {
  const quotes = useQuotes();
  const data = quotes.data ?? [];

  return (
    <Screen refreshing={quotes.isRefetching} onRefresh={quotes.refetch}>
      <SectionHeader title="Quotations" />
      {quotes.isError ? <ErrorState onRetry={quotes.refetch} /> : null}
      {!quotes.isLoading && data.length === 0 ? <EmptyState title="No quotes yet" message="Request a custom furniture quotation to get started." /> : null}
      <View className="gap-4">
        {data.map((quote) => (
          <View key={quote.id} className="rounded-3xl bg-white p-5 dark:bg-neutral-900">
            <View className="flex-row items-start justify-between">
              <View className="flex-1 pr-3">
                <Text className="font-heading text-2xl text-ink dark:text-white">{quote.title}</Text>
                <Text className="mt-2 font-sans text-sm text-walnut-500 dark:text-walnut-100">Consultant: {quote.consultant}</Text>
              </View>
              <Badge label={quote.status} tone={quote.status === 'Approved' ? 'success' : quote.status === 'Rejected' ? 'danger' : 'gold'} />
            </View>
            <Text className="mt-5 font-heading text-3xl text-walnut-900 dark:text-white">{formatCurrency(quote.amount)}</Text>
            <Text className="mt-3 font-sans text-sm leading-6 text-walnut-500 dark:text-walnut-100">{quote.message}</Text>
            <View className="mt-5 flex-row gap-3">
              <Button title="Chat" variant="ghost" className="flex-1" fullWidth={false} onPress={() => {}} />
              <Button title="Accept" className="flex-1" fullWidth={false} onPress={() => {}} />
            </View>
          </View>
        ))}
      </View>
    </Screen>
  );
}
