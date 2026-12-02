
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
export default function HomeScreen() {
  const router = useRouter();
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>
          MOD<Text style={styles.greenText}>MY</Text>RIDE
        </Text>
        <Text style={styles.garageLabel}>YOUR GARAGE</Text>
      </View>

      <View style={styles.hero}>
        <Text style={styles.eyebrow}>WELCOME TO YOUR GARAGE</Text>
        <Text style={styles.title}>BUILD YOUR VISION.</Text>
        <Text style={styles.subtitle}>
          Your ride. Your rules. Plan it. Build it. Visualize it.
        </Text>

        <Pressable style={styles.createButton}
          onPress={() => router.push('/vehicle-selection')}>
          <Text style={styles.buttonText}>+ CREATE A BUILD</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>YOUR WORKSPACE</Text>

      <View style={styles.cardRow}>
        <Pressable style={styles.card}>
          <Text style={styles.cardIcon}>🚘</Text>
          <Text style={styles.cardTitle}>MY GARAGE</Text>
          <Text style={styles.cardDescription}>Manage your vehicles</Text>
        </Pressable>

        <Pressable style={styles.card}>
          <Text style={styles.cardIcon}>🔧</Text>
          <Text style={styles.cardTitle}>MY BUILDS</Text>
          <Text style={styles.cardDescription}>Track your projects</Text>
        </Pressable>
      </View>

      <View style={styles.bottomSection}>
        <Text style={styles.bottomTitle}>BUILT DIFFERENT.</Text>
        <Text style={styles.bottomSubtitle}>
          Your next build starts here.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0D0C",
    padding: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 50,
    marginBottom: 70,
  },
  logo: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "900",
    letterSpacing: 1,
  },
  greenText: {
    color: "#39D875",
  },
  garageLabel: {
    color: "#39D875",
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  hero: {
    marginBottom: 65,
  },
  eyebrow: {
    color: "#39D875",
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 3,
    marginBottom: 18,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 38,
    fontWeight: "900",
    marginBottom: 15,
  },
  subtitle: {
    color: "#929A94",
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 30,
  },
  createButton: {
    backgroundColor: "#39D875",
    padding: 18,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#07110A",
    fontSize: 14,
    fontWeight: "900",
    letterSpacing: 1,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 1,
    marginBottom: 20,
  },
  cardRow: {
    flexDirection: "row",
    gap: 14,
  },
  card: {
    flex: 1,
    backgroundColor: "#171C18",
    borderWidth: 1,
    borderColor: "#29332C",
    borderRadius: 12,
    padding: 18,
    minHeight: 155,
  },
  cardIcon: {
    fontSize: 27,
    marginBottom: 18,
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 8,
  },
  cardDescription: {
    color: "#929A94",
    fontSize: 11,
  },
  bottomSection: {
    alignItems: "center",
    marginTop: 65,
    marginBottom: 40,
  },
  bottomTitle: {
    color: "#39D875",
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 3,
  },
  bottomSubtitle: {
    color: "#929A94",
    fontSize: 12,
    marginTop: 10,
  },
});
