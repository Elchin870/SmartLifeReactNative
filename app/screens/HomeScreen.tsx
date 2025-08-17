import React, { useEffect, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { Text, Card, Title, Button } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen({
    setIsLoggedIn,
}: {
    setIsLoggedIn: (val: boolean) => void;
}) {
    const [username, setUsername] = useState('');
    const navigation = useNavigation();

    useEffect(() => {
        const loadUser = async () => {
            const userData = await AsyncStorage.getItem('user');
            if (userData) {
                const parsed = JSON.parse(userData);
                setUsername(parsed.username);
            }
        };
        loadUser();
    }, []);

    const handleLogout = async () => {
        await AsyncStorage.removeItem('user');
        setIsLoggedIn(false);
    };

    const CardItem = ({ title, onPress }: { title: string; onPress: () => void }) => (
        <TouchableOpacity style={styles.cardWrapper} onPress={onPress}>
            <Card style={styles.card}>
                <Card.Content>
                    <Title style={styles.cardTitle}>{title}</Title>
                </Card.Content>
            </Card>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerRow}>
                <Text style={styles.welcome}>Hello {username}</Text>
                <Button mode="outlined" onPress={handleLogout}>
                    Logout
                </Button>
            </View>

            <View style={styles.row}>
                <CardItem title="Tasks" onPress={() => navigation.navigate('Tasks' as never)} />
                <CardItem title="Weather" onPress={() => navigation.navigate('WeatherScreen' as never)} />
            </View>

            <View style={styles.row}>
                <CardItem title="Notes" onPress={() => navigation.navigate('Notes' as never)} />
                <CardItem title="News" onPress={() => navigation.navigate('News' as never)} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f6fa',
        padding: 15,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    welcome: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    cardWrapper: {
        flex: 1,
        marginHorizontal: 5,
    },
    card: {
        height: 120,
        justifyContent: 'center',
        borderRadius: 12,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    cardTitle: {
        fontSize: 18,
        textAlign: 'center',
        marginTop: 20,
    },
});
