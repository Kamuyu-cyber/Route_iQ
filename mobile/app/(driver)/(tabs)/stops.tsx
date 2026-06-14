import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { supabase } from '../../../services/supabase';
import { useAuthStore } from '../../../store/authStore';

export default function StopsScreen() {
  const [stops, setStops] = useState<any[]>([]);
  const { user } = useAuthStore();

  useEffect(() => {
    fetchStops();
  }, []);

  const fetchStops = async () => {
    // In production, fetch from delivery_stops table
    setStops([
      { id: '1', shop_name: 'Shop A', status: 'Pending', items: '5x Soda, 2x Water' },
      { id: '2', shop_name: 'Shop B', status: 'En Route', items: '10x Flour' },
    ]);
  };

  const renderStop = ({ item }: any) => (
    <Pressable style={styles.card}>
      <View>
        <Text style={styles.shopName}>{item.shop_name}</Text>
        <Text style={styles.items}>{item.items}</Text>
      </View>
      <View style={[styles.badge, { backgroundColor: item.status === 'Pending' ? '#333' : '#22C55E' }]}>
        <Text style={styles.badgeText}>{item.status}</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <FlashList
        data={stops}
        renderItem={renderStop}
        estimatedItemSize={80}
        contentContainerStyle={{ padding: 15 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  card: { backgroundColor: '#111', padding: 20, borderRadius: 16, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  shopName: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  items: { color: '#999', fontSize: 14, marginTop: 4 },
  badge: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 8 },
  badgeText: { color: '#fff', fontWeight: 'bold', fontSize: 12 }
});
