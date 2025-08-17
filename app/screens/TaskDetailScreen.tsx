import React, { useEffect, useState } from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import { Text, Card } from "react-native-paper";
import { getTaskById, Task } from "../database/db";
import { RouteProp, useRoute } from "@react-navigation/native";
import { TasksStackParamList } from "../navigation/TasksTabs";

type TaskDetailRouteProp = RouteProp<TasksStackParamList, "TaskDetail">;

export default function TaskDetailScreen() {
  const route = useRoute<TaskDetailRouteProp>();
  const { taskId } = route.params;
  const [task, setTask] = useState<Task | null>(null);

  useEffect(() => {
    const load = async () => {
      const data = await getTaskById(taskId);
      setTask(data);
    };
    load();
  }, [taskId]);

  if (!task) return null;

  return (
    <SafeAreaView style={styles.container}>
      <Card>
        <Card.Content>
          <Text style={styles.title}>{task.title}</Text>
          <Text>{task.description}</Text>
          <Text style={styles.date}>
            Created: {new Date(task.createdAt).toLocaleString()}
          </Text>
          <Text>Status: {task.completed ? "✅ Completed" : "⏳ Pending"}</Text>
        </Card.Content>
      </Card>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  date: { marginTop: 10, color: "#636e72" },
});
