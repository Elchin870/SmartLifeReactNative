import React from "react";
import { View, Text, Image, ScrollView, StyleSheet, SafeAreaView } from "react-native";

export default function NewsDetailScreen({ route }: any) {
  const { article } = route.params;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView>
        {article.urlToImage && <Image source={{ uri: article.urlToImage }} style={styles.image} />}
        <View style={styles.content}>
          <Text style={styles.title}>{article.title}</Text>
          <Text style={styles.source}>{article.source?.name}</Text>
          <Text style={styles.desc}>
            {article.content || article.description}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: 220
  },
  content: {
    padding: 15
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10
  },
  source: {
    fontSize: 14,
    color: "gray",
    marginBottom: 10
  },
  desc: {
    fontSize: 16,
    lineHeight: 22
  }
});
