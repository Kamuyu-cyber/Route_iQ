import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function MapsScreen() {
  // Mock data for agents and drivers
  const agents = [
    { id: '1', name: 'John Doe', lat: -1.286389, lng: 36.817223 },
  ];

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: -1.286389,
          longitude: 36.817223,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        {agents.map(agent => (
          <Marker
            key={agent.id}
            coordinate={{ latitude: agent.lat, longitude: agent.lng }}
            title={agent.name}
            pinColor="green"
          />
        ))}
      </MapView>
      <View style={styles.legend}>
        <Text style={styles.legendText}>🟢 Active Sales Reps</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width: '100%', height: '100%' },
  legend: { position: 'absolute', bottom: 20, left: 20, backgroundColor: 'rgba(0,0,0,0.8)', padding: 10, borderRadius: 8 },
  legendText: { color: '#fff', fontSize: 12 }
});
