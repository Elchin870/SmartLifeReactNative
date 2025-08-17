import React, { useState } from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { TextInput, Button, Card } from 'react-native-paper';
import { insertNote } from '../database/db';
import { useNavigation } from '@react-navigation/native';

export default function AddNoteScreen() {
  const navigation = useNavigation();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleAdd = async () => {
    if (!title || !content) return;
    await insertNote(title, content);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <TextInput label="Title" value={title} onChangeText={setTitle} style={styles.input} />
          <TextInput
            label="Content"
            value={content}
            onChangeText={setContent}
            style={styles.input}
            multiline
            numberOfLines={5}
          />
          <Button mode="contained" onPress={handleAdd}>
            Save Note
          </Button>
        </Card.Content>
      </Card>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#f5f6fa'
  },
  card: {
    padding: 10,
    borderRadius: 12
  },
  input: {
    marginBottom: 10
  }
});
