import { Exercise, ExerciseMap } from "./store";
import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "exercise_values";

export async function loadExercises(): Promise<ExerciseMap> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) as ExerciseMap : {};
  } catch (e) {
    console.warn(`could not parse JSON exercise_values: ${e}`);
    return {};
  }
}

export async function saveExercises(values: any) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(values));
  } catch (e) {
    console.error(`could not write exercise_values to storage: ${e}`);
  }
}
