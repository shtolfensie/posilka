import { Tabs, useGlobalSearchParams, useLocalSearchParams, usePathname, useRouter } from "expo-router";
import { View, Pressable, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { HapticTab } from "@/components/HapticTab";
import { useRef, useState } from "react";
import Popover from "react-native-popover-view"
import { Placement } from "react-native-popover-view/dist/Types";
import * as Haptics from 'expo-haptics';

import { Lucide } from "@react-native-vector-icons/lucide"
import { useExerciseStore } from "@/lib/store";

export default function TabLayout() {
    const pathname = usePathname();
    const onHome = pathname === "/";

    const router = useRouter();
    const queryParams = useGlobalSearchParams();
    const editingMode = queryParams.editing === "true";

    const homeTabRef = useRef<View>(null);
    const [menuVisible, setMenuVisible] = useState(false);

    const createNewExercise = useExerciseStore((state) => state.createNewExercise);

    console.log("editing mode", editingMode, queryParams)

    return (
        <>

            {(!editingMode && homeTabRef.current) && 
                <Popover
                    isVisible={menuVisible}
                    onRequestClose={() => setMenuVisible(false)}
                    placement={Placement.TOP}
                    popoverShift={{x: 10}}
                    from={homeTabRef as any}
                    backgroundStyle={{backgroundColor: "transparent"}}
                    arrowSize={{width: 0, height: 0}}
                    popoverStyle={{
                        shadowColor: "rgba(0, 0, 0, 0.35)",
                        shadowOffset:{width: 0, height: 4},
                        shadowRadius: 20,
                        shadowOpacity: 0.6,
                        backgroundColor: "#fff",
                        borderRadius: 12,
                        width: 160,

                    }}
                >
                    <View className="w-full">
                        {/* Option 1 */}
                        <Pressable
                            android_ripple={{ color: "#e5e5e5" }}
                            className="px-4 py-3 active:bg-gray-100 flex flex-row justify-between items-center"
                            onPress={() => {
                                setMenuVisible(false);
                                router.push({ pathname: "/", params: { editing: "true" } });
                                // router.setParams({ editing: "true" });
                            }}
                        >
                            <Text className="text-base text-gray-900">Edit Workout</Text>
                            <Lucide name="pencil" size={15}/>
                        </Pressable>

                        {/* <View className="h-px w-full bg-gray-200" /> */}
                        {/**/}
                        {/* <Pressable */}
                        {/*     android_ripple={{ color: "#e5e5e5" }} */}
                        {/*     className="px-4 py-3 active:bg-gray-100" */}
                        {/*     onPress={() => { */}
                        {/*         setMenuVisible(false); */}
                        {/*         console.log("Another action"); */}
                        {/*     }} */}
                        {/* > */}
                        {/*     <Text className="text-base text-gray-900">Another Action</Text> */}
                        {/* </Pressable> */}
                    </View>
                </Popover>
            }

            <Tabs
                screenOptions={{
                    headerShown: false,
                    tabBarStyle: {
                        height: 70,
                        backgroundColor: "#fff",
                        borderTopWidth: 1,
                    },
                    tabBarButton: (props) => (
                            <View ref={props["aria-label"] === "Home" ? homeTabRef : undefined} className="flex-1">
                                <HapticTab data-test="helo" {...props} />
                            </View>
                    ),
                }}
            >
                <Tabs.Screen
                    name="index"
                    options={{
                        tabBarAccessibilityLabel: "Home",
                        tabBarIcon: ({ color, size }) => (
                            <Ionicons name="home" size={size} color={color} />
                        ),
                        tabBarLabel: "Home",
                    }}
                    listeners={{tabLongPress: onHome ? (e) => {
                        if (homeTabRef.current && !menuVisible && !editingMode) {
                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                            setMenuVisible(true);
                        }
                    } : undefined}}
                />

                <Tabs.Screen
                    name="history"
                    options={{
                        tabBarAccessibilityLabel: "History",
                        tabBarIcon: ({ color, size }) => (
                            <Ionicons name="time" size={size} color={color} />
                        ),
                        tabBarLabel: "History",
                    }}
                />
            </Tabs>

            {onHome && (
                <>
                    <View
                        style={{
                            position: "absolute",
                            bottom: 12,
                            alignSelf: "center",
                            width: 100,
                            height: 50,
                            borderBottomLeftRadius: 50,
                            borderBottomRightRadius: 50,
                            backgroundColor: "white",
                        }}
                    />
                    <Pressable
                        onPress={() => {
                            if (editingMode) {
                                createNewExercise();
                            }
                            else {
                                console.log("play button pressed")

                            }
                        }}
                        style={{
                            position: "absolute",
                            bottom: 30,
                            alignSelf: "center",
                            width: 70,
                            height: 70,
                            borderRadius: 35,
                            backgroundColor: "#1e40af",
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        {editingMode
                            ? <Lucide name="plus" size={30} color="#fff" />
                            : <Lucide name="play" size={30} color="#fff" />
                        }
                    </Pressable>
                </>
            )}
        </>
    );
}
