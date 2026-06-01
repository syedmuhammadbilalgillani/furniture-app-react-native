import { Modal, Pressable, Text, View } from 'react-native';
import { Button } from '@/components/ui/Button';

type AppModalProps = {
  visible: boolean;
  title: string;
  message: string;
  confirmText?: string;
  onConfirm?: () => void;
  onClose: () => void;
};

export function AppModal({ visible, title, message, confirmText = 'Confirm', onConfirm, onClose }: AppModalProps) {
  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <Pressable className="flex-1 justify-end bg-black/40 px-5 pb-8" onPress={onClose}>
        <Pressable className="rounded-3xl bg-white p-6 dark:bg-neutral-900">
          <Text className="font-heading text-2xl text-ink dark:text-white">{title}</Text>
          <Text className="mt-3 font-sans text-base leading-6 text-walnut-500 dark:text-walnut-100">{message}</Text>
          <View className="mt-6 flex-row gap-3">
            <Button title="Cancel" variant="ghost" onPress={onClose} className="flex-1" fullWidth={false} />
            <Button title={confirmText} onPress={onConfirm} className="flex-1" fullWidth={false} />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
