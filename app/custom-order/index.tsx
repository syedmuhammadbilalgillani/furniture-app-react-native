import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { useSubmitCustomOrder } from '@/api/queries';
import { Button, FilterChip, Input, Screen } from '@/components/ui';
import { colorsList, furnitureTypes, materials } from '@/constants/categories';
import { useCustomOrderStore } from '@/store/customOrder.store';

const steps = ['Type', 'Dimensions', 'Material', 'Color', 'Images', 'Notes', 'Submit'];

export default function CustomOrderScreen() {
  const [step, setStep] = useState(0);
  const draft = useCustomOrderStore((state) => state.draft);
  const updateDraft = useCustomOrderStore((state) => state.updateDraft);
  const resetDraft = useCustomOrderStore((state) => state.resetDraft);
  const submit = useSubmitCustomOrder();

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.8, allowsMultipleSelection: true });
    if (!result.canceled) updateDraft({ referenceImages: [...draft.referenceImages, ...result.assets.map((asset) => asset.uri)] });
  };

  const next = async () => {
    if (step < steps.length - 1) return setStep((value) => value + 1);
    await submit.mutateAsync();
    resetDraft();
    router.replace('/custom-order/success');
  };

  return (
    <Screen>
      <Text className="mt-3 font-heading text-4xl text-ink dark:text-white">Custom Furniture</Text>
      <Text className="mt-2 font-sans text-sm leading-6 text-walnut-500 dark:text-walnut-100">Step {step + 1} of {steps.length}: {steps[step]}</Text>
      <View className="mt-5 h-2 overflow-hidden rounded-full bg-walnut-100"><View className="h-full rounded-full bg-gold" style={{ width: `${((step + 1) / steps.length) * 100}%` }} /></View>

      <View className="mt-8 rounded-3xl bg-white p-5 dark:bg-neutral-900">
        {step === 0 && <View><Text className="mb-4 font-heading text-2xl text-ink dark:text-white">Choose furniture type</Text><View className="flex-row flex-wrap gap-2">{furnitureTypes.map((item) => <FilterChip key={item} label={item} selected={draft.furnitureType === item} onPress={() => updateDraft({ furnitureType: item })} />)}</View></View>}

        {step === 1 && <View><Text className="mb-4 font-heading text-2xl text-ink dark:text-white">Add dimensions</Text><Input label="Length" value={draft.length} onChangeText={(length) => updateDraft({ length })} keyboardType="decimal-pad" /><Input label="Width" value={draft.width} onChangeText={(width) => updateDraft({ width })} keyboardType="decimal-pad" /><Input label="Height" value={draft.height} onChangeText={(height) => updateDraft({ height })} keyboardType="decimal-pad" /></View>}

        {step === 2 && <View><Text className="mb-4 font-heading text-2xl text-ink dark:text-white">Select material</Text><View className="flex-row flex-wrap gap-2">{materials.slice(0, 4).map((item) => <FilterChip key={item} label={item} selected={draft.material === item} onPress={() => updateDraft({ material: item })} />)}</View></View>}

        {step === 3 && <View><Text className="mb-4 font-heading text-2xl text-ink dark:text-white">Select color</Text><View className="flex-row flex-wrap gap-2">{colorsList.map((item) => <FilterChip key={item} label={item} selected={draft.color === item} onPress={() => updateDraft({ color: item })} />)}</View></View>}

        {step === 4 && <View><Text className="mb-4 font-heading text-2xl text-ink dark:text-white">Reference images</Text><Text className="mb-4 font-sans text-sm leading-6 text-walnut-500 dark:text-walnut-100">Upload sketches, Pinterest references or room photos.</Text><Button title="Upload From Gallery" variant="ghost" onPress={pickImage} /><Text className="mt-4 font-bold text-gold">{draft.referenceImages.length} image(s) selected</Text></View>}

        {step === 5 && <View><Text className="mb-4 font-heading text-2xl text-ink dark:text-white">Additional notes</Text><TextInput value={draft.notes} onChangeText={(notes) => updateDraft({ notes })} multiline numberOfLines={8} textAlignVertical="top" placeholder="Describe style, finish, room size, deadline or any special requirement." placeholderTextColor="#9B8A7C" className="min-h-40 rounded-2xl border border-walnut-100 bg-walnut-50 p-4 font-sans text-base text-ink dark:border-neutral-800 dark:bg-neutral-950 dark:text-white" /></View>}

        {step === 6 && <View><Text className="font-heading text-2xl text-ink dark:text-white">Review request</Text><Text className="mt-4 font-sans text-sm leading-7 text-walnut-500 dark:text-walnut-100">Type: {draft.furnitureType ?? '-'}\nDimensions: {draft.length ?? '-'} x {draft.width ?? '-'} x {draft.height ?? '-'}\nMaterial: {draft.material ?? '-'}\nColor: {draft.color ?? '-'}\nImages: {draft.referenceImages.length}\nNotes: {draft.notes ?? '-'}</Text></View>}
      </View>

      <View className="mt-6 flex-row gap-3">
        <Button title="Back" variant="ghost" className="flex-1" fullWidth={false} onPress={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0} />
        <Button title={step === steps.length - 1 ? 'Submit Request' : 'Next'} className="flex-1" fullWidth={false} onPress={next} loading={submit.isPending} />
      </View>
    </Screen>
  );
}
