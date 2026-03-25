import { View, Text, TextInput, Pressable, Alert } from "react-native";
import NumericInput from "./NumericInput";
import { Exercise, useExerciseStore } from "@/lib/store";
import { Lucide } from "@react-native-vector-icons/lucide"
import { cssInterop } from "nativewind"

const StyledLucide = cssInterop(Lucide, {
    className: {
        target: "style",
        nativeStyleToProp: {
            color: true
        }
    }
})

export default function ExerciseCard({ exercise, editing }: { exercise: Exercise, editing?: boolean }) {
    const deleteExercise = useExerciseStore((state) => state.deleteExercise)
    const setExerciseName = useExerciseStore((state) => state.editExerciseName)
    const setExerciseValueStore = useExerciseStore((state) => state.editExerciseValue)
    const saveExercises = useExerciseStore((state) => state.saveExercises)

    const setExerciseValue = (uuid: string, key: string, value: number) => {
        setExerciseValueStore(uuid, key, value);
        saveExercises();
    }

    const onDeletePress = () => {
        Alert.alert(
            "Delete exercise",
            "Are you sure you want to delete this exercise from the workout? Exercise history will keep all logged data about this exercise.",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Delete", style: "destructive", onPress: () => deleteExercise(exercise.identifier)},
            ]
        )
    }

    return (
        <View className="flex flex-col border border-gray-300 rounded-xl p-4 bg-gray-50">
            {editing
                ? 
                <View className="flex flex-row gap-3 items-center mb-3 ">
                    <TextInput
                        className="flex-grow text-xl font-semibold border border-gray-300 rounded-md px-2 pt-1 pb-3"
                        value={exercise.displayName}
                        onChangeText={(text) => setExerciseName(exercise.identifier, text)}
                    />
                    <Pressable
                        onPress={onDeletePress}
                        className="p-2"
                    >
                        <StyledLucide name="trash-2" size={20} className="text-red-500" />
                    </Pressable>
                </View>
                : <Text className="text-xl font-semibold mb-3">{exercise.displayName}</Text>
            }

            <View className="flex flex-row justify-between">
                <NumericInput label="Weight" value={exercise.weight} setValue={(n: number) => setExerciseValue(exercise.identifier, "weight", n)} />
                <NumericInput label="Reps" value={exercise.reps}     setValue={(n: number) => setExerciseValue(exercise.identifier, "reps", n)} />
                <NumericInput label="Sets" value={exercise.sets}     setValue={(n: number) => setExerciseValue(exercise.identifier, "sets", n)} />
            </View>
        </View>
    );
}
