import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

const buildGoals = [
  'Street Performance',
  'Daily Driver',
  'Drifting',
  'Drag Racing',
  'Track / Racing',
  'Show Car',
  'Off-Road',
];


export default function BuildPreferencesScreen() {
    const [selectedGoal, setSelectedGoal] = useState('');
    const [budget, setBudget] = useState('');
    const router = useRouter();
    const { year, make, model, trim, engine } = useLocalSearchParams();
  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>STEP 02 — YOUR BUILD</Text>

      <Text style={styles.title}>BUILD PREFERENCES</Text>

      <Text style={styles.subtitle}>
        Let's figure out what you want to build.
      </Text>
      <Text style={styles.sectionTitle}>YOUR SELECTED VEHICLE</Text>

        <Text style={styles.goalText}>
        {year} {make} {model}
        </Text>

        <Text style={styles.budgetDescription}>
        {trim} — {engine}
        </Text>
      <Text style={styles.sectionTitle}>CHOOSE YOUR BUILD GOAL</Text>

{buildGoals.map((goal) => (
    
  <Pressable
    key={goal}
    onPress={() => setSelectedGoal(goal)}
    style={[
      styles.goalCard,
      selectedGoal === goal && styles.selectedCard,
    ]}
  >
    <Text style={styles.goalText}>{goal}</Text>
  </Pressable>

  
))}
    <Text style={styles.sectionTitle}>SET YOUR MAXIMUM BUDGET</Text>

    <Text style={styles.budgetDescription}>
    What's the most you're willing to spend on this build?
    </Text>
    <TextInput
    style={styles.budgetInput}
    placeholder="Enter budget (e.g. 5000)"
    placeholderTextColor="#777777"
    keyboardType="numeric"
    value={budget}
    onChangeText={setBudget}
    />
    <Pressable
  style={styles.continueButton}
    onPress={() => {
    const budgetAmount = Number(budget);

    if (selectedGoal !== '' && budgetAmount > 0) {
        router.push({
        pathname: '/build-workspace',
        params: {
            year: String(year),
            make: String(make),
            model: String(model),
            trim: String(trim),
            engine: String(engine),
            goal: selectedGoal,
            budget: budgetAmount.toString(),
        },
        });
    } else {
        alert('Please select a build goal and enter a valid budget.');
    }
    }}
>
  <Text style={styles.continueText}>CONTINUE</Text>
</Pressable>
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
  },
  sectionTitle: {
  color: '#39D875',
  fontSize: 13,
  fontWeight: 'bold',
  letterSpacing: 1,
  marginTop: 35,
  marginBottom: 15,
},
goalCard: {
  backgroundColor: '#171B18',
  borderWidth: 1,
  borderColor: '#303630',
  borderRadius: 10,
  padding: 17,
  marginBottom: 12,
},
selectedCard: {
  borderColor: '#39D875',
  borderWidth: 2,
},
goalText: {
  color: '#FFFFFF',
  fontSize: 15,
},
budgetDescription: {
  color: '#AAAAAA',
  fontSize: 14,
  marginBottom: 15,
},
budgetInput: {
  backgroundColor: '#171B18',
  borderWidth: 1,
  borderColor: '#303630',
  borderRadius: 10,
  color: '#FFFFFF',
  padding: 16,
  fontSize: 15,
  marginBottom: 20,
},
continueButton: {
  backgroundColor: '#39D875',
  padding: 17,
  borderRadius: 10,
  alignItems: 'center',
  marginTop: 20,
},
continueText: {
  color: '#0B0D0C',
  fontWeight: 'bold',
  fontSize: 14,
  letterSpacing: 1,
},
});