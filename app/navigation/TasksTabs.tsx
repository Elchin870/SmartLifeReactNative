import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TasksListScreen from "../screens/TasksListScreen";
import AddTaskScreen from "../screens/AddTaskScreen";
import TaskDetailScreen from "../screens/TaskDetailScreen";

export type TasksStackParamList = {
  TasksList: undefined;
  AddTask: undefined;
  TaskDetail: { taskId: number };
};

const Stack = createNativeStackNavigator<TasksStackParamList>();

export default function TasksTabs() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="TasksList" component={TasksListScreen} />
      <Stack.Screen name="AddTask" component={AddTaskScreen} />
      <Stack.Screen name="TaskDetail" component={TaskDetailScreen} />
    </Stack.Navigator>
  );
}
