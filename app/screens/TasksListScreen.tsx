import React, { useEffect, useState } from "react";
import { SafeAreaView, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { Text, Card, Button, Checkbox } from "react-native-paper";
import { getTasks, toggleTaskCompleted, Task } from "../database/db";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { TasksStackParamList } from "../navigation/TasksTabs";

type TasksNavigationProp = NativeStackNavigationProp<TasksStackParamList>;

export default function TasksListScreen() {
    const navigation = useNavigation<TasksNavigationProp>();
    const [tasks, setTasks] = useState<Task[]>([]);

    const loadTasks = async () => {
        const data = await getTasks();
        setTasks(data);
    };

    useEffect(() => {
        loadTasks();
        const unsubscribe = navigation.addListener("focus", () => loadTasks());
        return unsubscribe;
    }, [navigation]);

    const toggleCompleted = async (task: Task) => {
        await toggleTaskCompleted(task.id, task.completed ? 0 : 1);
        loadTasks();
    };

    return (
        <SafeAreaView style={styles.container}>
            <Button mode="contained" onPress={() => navigation.navigate("AddTask")}>
                Add Task
            </Button>

            <FlatList
                data={tasks}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        onPress={() => navigation.navigate("TaskDetail", { taskId: item.id })}
                    >
                        <Card style={[styles.card, !!item.completed && styles.completed]}>
                            <Card.Content style={styles.row}>
                                <Checkbox
                                    status={item.completed ? "checked" : "unchecked"}
                                    onPress={() => toggleCompleted(item)}
                                />
                                <Text style={styles.title}>{item.title}</Text>
                            </Card.Content>
                        </Card>
                    </TouchableOpacity>
                )}
            />

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10, backgroundColor: "#f5f6fa" },
    card: { marginVertical: 5, borderRadius: 10 },
    completed: { backgroundColor: "#dfe6e9" },
    row: { flexDirection: "row", alignItems: "center" },
    title: { fontWeight: "bold", fontSize: 16 },
});
