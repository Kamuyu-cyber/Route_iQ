import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { supabase } from '../../../services/supabase';
import { useAuthStore } from '../../../store/authStore';
import { useRouter } from 'expo-router';

export default function RouteScreen() {
  const [route, setRoute] = useState<any>(null);
  const { user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    fetchRoute();
  }, []);

  const fetchRoute = async () => {
    const { data } = await supabase
      .from('routes')
      .select('*, shops(*)')
      .eq('rep_id', user.id)
      .eq('date', new Date().toISOString().split('T')[0])
      .single();
    
    if (data) setRoute(data);
  };

  const renderShop = ({ item }: { item: any }) => (
    <Pressable 
      style={styles.card} 
      onPress={() => router.push(`/(sales)/shop/${item.id}`)}
    >
      <View>
        <Text style={styles.shopName}>{item.name}</Text>
        <Text style={styles.shopAddress}>{item.landmark || item.region}</Text>
      </View>
      <View style={[styles.badge, { backgroundColor: item.priority === 'High' ? '#ef4444' : '#eab308' }]}>
        <Text style={styles.badgeText}>{item.priority}</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Today's Route</Text>
        <Text style={styles.subtitle}>{new Date().toDateString()}</Text>
      </View>
      
      {route ? (
        <FlashList
          data={route.shop_order_details || []}
          renderItem={renderShop}
          estimatedItemSize={80}
          contentContainerStyle={{ padding: 15 }}
        />
      ) : (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No route assigned for today.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111' },
  header: { padding: 20, backgroundColor: '#000' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 14, color: '#22C55E' },
  card: { 
    backgroundColor: '#1E1E1E', 
    padding: 15, 
    borderRadius: 12, 
    marginBottom: 10, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center' 
  },
  shopName: { color: '#fff', fontSize: 18, fontWeight: '600' },
  shopAddress: { color: '#999', fontSize: 14, marginTop: 4 },
  badge: { paddingVertical: 4, paddingHorizontal: 8, borderRadius: 6 },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: '#666', fontSize: 16 },
});
