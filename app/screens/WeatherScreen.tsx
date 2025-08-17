import React, { useState } from "react";
import { View, Text, SafeAreaView, TextInput, TouchableOpacity, FlatList, StyleSheet, ActivityIndicator, } from "react-native";

export default function WeatherScreen() {
    const [city, setCity] = useState("");
    const [forecast, setForecast] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const searchWeather = async () => {
        if (!city.trim()) return;
        setLoading(true);
        setError("");
        try {
            const geoRes = await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
            );
            const geoData = await geoRes.json();

            if (!geoData.results || geoData.results.length === 0) {
                setError("City not found");
                setForecast([]);
                setLoading(false);
                return;
            }

            const { latitude, longitude } = geoData.results[0];

            const weatherRes = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode&timezone=auto`
            );
            const weatherData = await weatherRes.json();

            const days = weatherData.daily.time.map((date: string, index: number) => ({
                date,
                max: weatherData.daily.temperature_2m_max[index],
                min: weatherData.daily.temperature_2m_min[index],
                rain: weatherData.daily.precipitation_sum[index],
                code: weatherData.daily.weathercode[index],
            }));

            setForecast(days);
        } catch (err) {
            setError("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item }: any) => (
        <View style={styles.card}>
            <Text style={styles.date}>{item.date}</Text>
            <Text style={styles.temp}>
                🌡️ {item.min}°C - {item.max}°C
            </Text>
            <Text style={styles.rain}>🌧️ {item.rain} mm</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>🌤 Weather Forecast</Text>

            <View style={styles.searchBox}>
                <TextInput
                    style={styles.input}
                    placeholder="Enter city name..."
                    value={city}
                    onChangeText={setCity}
                />
                <TouchableOpacity style={styles.button} onPress={searchWeather}>
                    <Text style={styles.buttonText}>Search</Text>
                </TouchableOpacity>
            </View>

            {loading && <ActivityIndicator size="large" color="#007AFF" />}
            {error ? <Text style={styles.error}>{error}</Text> : null}

            <FlatList
                data={forecast}
                keyExtractor={(item) => item.date}
                renderItem={renderItem}
                contentContainerStyle={{ paddingBottom: 50 }}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F9FF",
        padding: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: "700",
        marginBottom: 16,
        textAlign: "center",
        color: "#333",
    },
    searchBox: {
        flexDirection: "row",
        marginBottom: 20,
    },
    input: {
        flex: 1,
        backgroundColor: "#fff",
        borderRadius: 10,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: "#ddd",
    },
    button: {
        marginLeft: 10,
        backgroundColor: "#007AFF",
        paddingHorizontal: 16,
        borderRadius: 10,
        justifyContent: "center",
    },
    buttonText: {
        color: "#fff",
        fontWeight: "600",
    },
    card: {
        backgroundColor: "#fff",
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 5,
        elevation: 3,
    },
    date: {
        fontSize: 16,
        fontWeight: "600",
        marginBottom: 6,
    },
    temp: {
        fontSize: 15,
    },
    rain: {
        fontSize: 14,
        color: "#555",
        marginTop: 4,
    },
    error: {
        color: "red",
        textAlign: "center",
        marginBottom: 10,
    },
});
