import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useRouter } from 'expo-router';

export default function BuildWorkspaceScreen() {
        const {
        year,
        make,
        model,
        trim,
        engine,
        goal,
        budget,
        } = useLocalSearchParams();  

  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>STEP 03 — YOUR BUILD</Text>

      <Text style={styles.title}>BUILD WORKSPACE</Text>

      <Text style={styles.subtitle}>
        Your build starts here.
      </Text>
      <Text style={styles.infoTitle}>YOUR VEHICLE</Text>
        <Text style={styles.info}>
        {year} {make} {model}
        </Text>
        <Text style={styles.info}>
        {trim} — {engine}
        </Text>

      <Text style={styles.infoTitle}>BUILD GOAL</Text>
      <Text style={styles.info}>{goal}</Text>

      <Text style={styles.infoTitle}>YOUR BUDGET</Text>
      <Text style={styles.info}>${budget}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0D0C',
    justifyContent: 'center',
    padding: 24,
  },
  eyebrow: {
    color: '#39D875',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 14,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    color: '#AAAAAA',
    fontSize: 14,
    marginBottom: 35,
  },
  infoTitle: {
    color: '#39D875',
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 8,
  },
  info: {
    color: '#FFFFFF',
    fontSize: 17,
  },
});