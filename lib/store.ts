import { create } from "zustand"
import { combine } from "zustand/middleware"
import * as Crypto from "expo-crypto"
import { loadExercises, saveExercises } from "./storage"

export type ExerciseIdentifier = Exercise["identifier"]
export type ExerciseMap = {[identifier: ExerciseIdentifier]: Exercise}

export type Exercise = {
  identifier: string;
  displayName: string
  weight: number;
  reps: number;
  sets: number;
  order: number;
}

type ExerciseSlice = {
    exercises: ExerciseMap
    createNewExercise: () => void
    editExerciseName: (uuid: string, name: string) => void
    editExerciseValue: (uuid: string, key: string, value: number) => void
    deleteExercise: (uuid: string) => void
    loadExercises: () => Promise<void>
    saveExercises: () => Promise<boolean>
}

type SessionSlice = {
    inProgress: boolean
    completedExercises: ExerciseMap
    startSession: () => void
    stopSession: () => void
}

function getNewExercise(order?: number): Exercise {
    return {
        identifier: Crypto.randomUUID(),
        displayName: "",
        order: order ?? -1,
        reps: 0,
        sets: 0,
        weight: 0,
    }

}

export const useExerciseStore = create<ExerciseSlice>()(
    combine({ exercises: {} } as ExerciseSlice, (set, get) => ({
        createNewExercise: () => set((s) => { 
            const newExercise = getNewExercise(Object.keys(s.exercises).length)
            return { exercises: {...s.exercises, [newExercise.identifier]: newExercise} } 
        }),
        editExerciseName: (uuid: string, name: string) => set((s) => {
            return { exercises: {...s.exercises, [uuid]: { ...s.exercises[uuid], displayName: name }}}
        }),
        editExerciseValue: (uuid: string, key: string, value: number) => set((s) => {
            return { exercises: {...s.exercises, [uuid]: { ...s.exercises[uuid], [key]: value }}}
        }),
        deleteExercise: (uuid: string) => set((s) => {
            const {[uuid]: toDel, ...rest} = s.exercises;
            return { exercises: rest }
        }),
        loadExercises: async () => {
            const data = await loadExercises();
            set({exercises: data});
        },
        saveExercises: async (): Promise<boolean> => {
            const data = get().exercises;
            if (Object.values(data).some(e => e.displayName.length === 0)) {
                return false;
            }
            await saveExercises(data);
            return true;
        },
    })),
)
