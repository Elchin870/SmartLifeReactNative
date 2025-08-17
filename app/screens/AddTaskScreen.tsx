import React, { useState } from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import { TextInput, Button } from "react-native-paper";
import { insertTask } from "../database/db";
import { useNavigation } from "@react-navigation/native";

export default function AddTaskScreen() {
  const navigation = useNavigation();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const saveTask = async () => {
    if (!title.trim()) return;
    await insertTask(title, description);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <TextInput
        label="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        label="Description"
        value={description}
        onChangeText={setDescription}
        style={styles.input}
        multiline
      />
      <Button mode="contained" onPress={saveTask}>
        Save Task
      </Button>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  input: { marginBottom: 10 },
});
