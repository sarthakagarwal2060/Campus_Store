import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore CampusStore</Text>
        <Text style={styles.text}>
          Browse essentials for class, study sessions, snacks, and your room.
        </Text>
        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>Quick tip</Text>
          <Text style={styles.tipText}>
            Open any category from Home to view its two-column catalog.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: '800', color: '#18181B' },
  text: { marginTop: 10, fontSize: 16, lineHeight: 24, color: '#52525B' },
  tipCard: {
    marginTop: 24,
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  tipTitle: { fontSize: 16, fontWeight: '800', color: '#9A3412' },
  tipText: { marginTop: 6, color: '#7C2D12', lineHeight: 20 },
});
