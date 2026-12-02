
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';


const vehicles = [
  {
    year: 1996,
    make: 'BMW',
    model: '328i',
    trim: 'Base',
    engine: '2.8L Inline-6',
  },
];

export default function VehicleSelectionScreen() {
  const [search, setSearch] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const router = useRouter();
  const filteredVehicles = vehicles.filter((vehicle) => {
  const vehicleName = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;

  return vehicleName.toLowerCase().includes(search.toLowerCase());
});

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>STEP 01 — YOUR GARAGE</Text>

        <Text style={styles.title}>SELECT YOUR VEHICLE</Text>

        <Text style={styles.subtitle}>
          First, let's find the vehicle you're building.
        </Text>

        <Text style={styles.sectionTitle}>SEARCH VEHICLES</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Search year, make, or model..."
          placeholderTextColor="#777777"
          value={search}
          onChangeText={setSearch}
        />
{filteredVehicles.map((vehicle) => {
  const vehicleId = `${vehicle.year}-${vehicle.make}-${vehicle.model}`;

  return (
    <Pressable
      key={vehicleId}
      onPress={() => {
        if (selectedVehicle === vehicleId) {
            setSelectedVehicle('');
        } else {
            setSelectedVehicle(vehicleId);
         }
    }}
      style={[
        styles.selectionCard,
        selectedVehicle === vehicleId && styles.selectedCard,
      ]}
    >
      <Text style={styles.cardTitle}>
        {vehicle.year} {vehicle.make}
      </Text>

      <Text style={styles.cardPlaceholder}>
        {vehicle.model} — {vehicle.trim}
      </Text>

      <Text style={styles.cardPlaceholder}>
        {vehicle.engine}
      </Text>
    </Pressable>
  );
})}

        <Text style={styles.sectionTitle}>OR SELECT YOUR VEHICLE</Text>

        <Text style={styles.helperText}>
          Use the guided selection process.
        </Text>

        <View style={styles.selectionCard}>
          <Text style={styles.cardTitle}>YEAR</Text>
          <Text style={styles.cardPlaceholder}>Select a year</Text>
        </View>

        <View style={styles.selectionCard}>
          <Text style={styles.cardTitle}>MAKE</Text>
          <Text style={styles.cardPlaceholder}>Select a make</Text>
        </View>

        <View style={styles.selectionCard}>
          <Text style={styles.cardTitle}>MODEL</Text>
          <Text style={styles.cardPlaceholder}>Select a model</Text>
        </View>

        <View style={styles.selectionCard}>
          <Text style={styles.cardTitle}>TRIM</Text>
          <Text style={styles.cardPlaceholder}>Select a trim</Text>
        </View>

        <View style={styles.selectionCard}>
          <Text style={styles.cardTitle}>ENGINE</Text>
          <Text style={styles.cardPlaceholder}>Select an engine</Text>
        </View>

        <Pressable
            style={styles.continueButton}
           onPress={() => {
  const vehicle = vehicles.find(
    (item) =>
      `${item.year}-${item.make}-${item.model}` === selectedVehicle
  );

  if (vehicle) {
    router.push({
      pathname: '/build-preferences',
      params: {
        year: vehicle.year.toString(),
        make: vehicle.make,
        model: vehicle.model,
        trim: vehicle.trim,
        engine: vehicle.engine,
      },
    });
  }
}}
            >
          <Text style={styles.continueText}>CONTINUE</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0D0C',
  },
  content: {
    padding: 24,
    paddingTop: 55,
    paddingBottom: 50,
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
  sectionTitle: {
    color: '#39D875',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 12,
  },
  searchInput: {
    backgroundColor: '#171B18',
    borderWidth: 1,
    borderColor: '#303630',
    borderRadius: 10,
    color: '#FFFFFF',
    padding: 16,
    fontSize: 14,
    marginBottom: 35,
  },
  helperText: {
    color: '#888888',
    fontSize: 13,
    marginBottom: 15,
  },
  selectionCard: {
    backgroundColor: '#171B18',
    borderWidth: 1,
    borderColor: '#303630',
    borderRadius: 10,
    padding: 17,
    marginBottom: 12,
  },
  cardTitle: {
    color: '#39D875',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 9,
  },
  cardPlaceholder: {
    color: '#888888',
    fontSize: 14,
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
  selectedCard: {
  borderColor: '#39D875',
  borderWidth: 2,
},
});
