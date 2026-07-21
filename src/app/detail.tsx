import { StyleSheet, Text, View, ScrollView, Image } from 'react-native'
import React from 'react'
import { Link } from 'expo-router';
const app = () => {
  return(
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={require("./pic/3.jpg")}
        style={styles.image}
        />
      <View style={styles.card}>
        <Text style={styles.title}>Congreat(SCG)</Text>
        <Text style={styles.text}>
            ปูน SCG
        </Text>
        <Text style={styles.text}>
            ราคา 180/1 ถุง
        </Text>
      </View>
      <Text>{""}</Text>
      <Link href="/"> หน้าแรก </Link>
      <Text>{""}</Text>
      <Link href="/about"> เกี่ยวกับ </Link>
    </ScrollView>
  );
}
export default app  
  const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  image: {
    width: 250,
    height: 250,
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 5,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 3,
      height: 3,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#007AFF",
    textAlign: "center",
  },
  text: {
    fontSize: 16,
    lineHeight: 28,
    color: "#333",
    marginBottom: 10,
  },
});