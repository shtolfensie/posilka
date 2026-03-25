import { Pressable, ScrollView, View, Text, KeyboardAvoidingView, Platform, Alert } from "react-native";
import ExerciseCard from "../../components/ExerciseCard";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useEffect } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useExerciseStore } from "@/lib/store";

export default function Home() {
    const insets = useSafeAreaInsets();
    const router = useRouter();

    const queryParams = useLocalSearchParams();
    const editingMode = queryParams.editing === "true";

    const exercises = useExerciseStore((state) => state.exercises)
    const loadExercises = useExerciseStore((state) => state.loadExercises)
    const saveExercises = useExerciseStore((state) => state.saveExercises)

    useEffect(() => {
        loadExercises().then(() => {});
    }, []);

    return (
        <KeyboardAvoidingView className="flex-1" 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView style={{paddingTop: insets.top, paddingBottom: insets.bottom}} contentContainerStyle={{flexGrow: 1}} className="flex-1 bg-white p-4">
                {editingMode &&
                    <View className="flex flex-row mt-2 mb-4 p-4 gap-5 bg-blue-50 rounded-md">
                        <Text className="text-xl font-semibold">Edit Workout</Text>
                        <View className="flex-grow"></View>

                        <Pressable
                            className="p-2 border border-gray-600 rounded-md"
                            onPress={() => {
                                saveExercises().then((valid) => {
                                    if (valid) {
                                        router.setParams({editing: null});
                                    }
                                    else {
                                        Alert.alert(
                                            "Could not save workout",
                                            "Workout includes exercises without a name."
                                        )
                                    }
                                });
                            }}
                        >
                            <Text>Save</Text>
                        </Pressable>
                        <Pressable
                            className="p-2 border border-gray-600 rounded-md"
                            onPress={() => {
                                loadExercises().then(() => {});
                                router.setParams({editing: null});
                            }}
                        >
                            <Text>Cancel</Text>
                        </Pressable>
                    </View>
                }

                {Object.keys(exercises).length === 0 &&
                    <View className="flex flex-col items-center mt-7 gap-2">
                        <Text className="text-2xl">No Exercises to show</Text>
                        { !editingMode && <Text>Switch to edit mode to add some</Text> }
                    </View>}

                {Object.keys(exercises).map(e => exercises[e]).sort((a,b) => a.order - b.order).map((e, i) => (
                    <View key={i} className="mb-4">
                        <ExerciseCard exercise={e} editing={editingMode} />
                    </View>
                ))}
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
