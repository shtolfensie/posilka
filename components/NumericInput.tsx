import { useEffect, useState } from "react";
import { View, Text, Pressable, TextInput, BlurEvent } from "react-native";

export default function NumericInput({ label, value, setValue }: { label: string, value: number, setValue: (n: number) => void }) {
    const change = (n: number) => setValue(Math.max(0, value + n));

    const [localValue, setLocalValue] = useState(value.toString());
    useEffect(() => {
        if (localValue !== value.toString()) {
            console.log(localValue, value);
            setLocalValue(value.toString());
        }
    }, [value]);

    const onChange = (newValue: string) => {
        if (newValue.length > 0) {
            console.log("settings upper value")
            setValue(parseInt(newValue));
        }
        else {
            setLocalValue("");
        }

    }

  return (
    <View className="items-center">
      <Text className="mb-1">{label}</Text>
      <View className="flex-row items-center">
        <Pressable
          className="px-3 py-1 rounded-l bg-gray-300 border border-gray-300"
          onPress={() => change(-1)}
        >
          <Text>-</Text>
        </Pressable>

        <View className="px-4 py-1 bg-white border-y border-gray-300">
          <TextInput keyboardType="numeric" value={localValue} onChangeText={onChange} />
        </View>

        <Pressable
          className="px-3 py-1 rounded-r bg-gray-300 border border-gray-300"
          onPress={() => change(1)}
        >
          <Text>+</Text>
        </Pressable>
      </View>
    </View>
  );
}
