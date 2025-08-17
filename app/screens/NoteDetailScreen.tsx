import React, { useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, ScrollView } from 'react-native';
import { Text, Card } from 'react-native-paper';
import { getNoteById, Note } from '../database/db';
import { useRoute } from '@react-navigation/native';

export default function NoteDetailScreen() {
  const route = useRoute();
  const { noteId } = route.params as { noteId: number };
  const [note, setNote] = useState<Note | null>(null);

  useEffect(() => {
    const loadNote = async () => {
      const data = await getNoteById(noteId);
      setNote(data);
    };
    loadNote();
  }, [noteId]);

  if (!note) return null;

  return (
    <SafeAreaView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.title}>{note.title}</Text>
          <ScrollView>
            <Text>{note.content}</Text>
          </ScrollView>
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
  title: {
    fontWeight: 'bold',
    fontSize: 20,
    marginBottom: 10
  }
});
