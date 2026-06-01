import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { forwardRef, PropsWithChildren, useMemo } from 'react';
import { Text, View } from 'react-native';

type AppBottomSheetProps = PropsWithChildren<{
  title?: string;
}>;

export const AppBottomSheet = forwardRef<BottomSheet, AppBottomSheetProps>(({ title, children }, ref) => {
  const snapPoints = useMemo(() => ['35%', '70%'], []);
  return (
    <BottomSheet ref={ref} index={-1} snapPoints={snapPoints} enablePanDownToClose>
      <BottomSheetView>
        <View className="px-5 py-4">
          {title ? <Text className="mb-4 font-heading text-2xl text-ink">{title}</Text> : null}
          {children}
        </View>
      </BottomSheetView>
    </BottomSheet>
  );
});

AppBottomSheet.displayName = 'AppBottomSheet';
