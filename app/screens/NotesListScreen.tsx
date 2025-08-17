import React, { useEffect, useState } from 'react';
import { SafeAreaView, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Text, Card, Button } from 'react-native-paper';
import { getNotes, Note } from '../database/db';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { NotesStackParamList } from '../navigation/NotesTabs';

type NotesNavigationProp = NativeStackNavigationProp<NotesStackParamList>;

export default function NotesListScreen() {

    const navigation = useNavigation<NotesNavigationProp>();
    const [notes, setNotes] = useState<Note[]>([]);

    const loadNotes = async () => {
        const data = await getNotes();
        setNotes(data);
    };

    useEffect(() => {
        loadNotes();

        const unsubscribe = navigation.addListener("focus", () => {
            loadNotes();
        });

        return unsubscribe;
    }, [navigation]);

    return (
        <SafeAreaView style={styles.container}>
            <Button style={{ backgroundColor: 'green' }} onPress={() => navigation.navigate('AddNote')}>
                Add Note
            </Button>

            <FlatList
                data={notes}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        onPress={() => navigation.navigate('NoteDetail', { noteId: item.id })}
                    >
                        <Card style={styles.card}>
                            <Card.Content>
                                <Text style={styles.title}>{item.title}</Text>
                                <Text numberOfLines={2}>{item.content}</Text>
                            </Card.Content>
                        </Card>
                    </TouchableOpacity>
                )}
            />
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
        marginVertical: 5,
        borderRadius: 10
    },
    title: {
        fontWeight: 'bold',
        fontSize: 16
    }
});
