import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { supabase } from '../../../services/supabase';

export default function ShelfFeedScreen() {
  const [scans, setScans] = useState<any[]>([]);

  useEffect(() => {
    fetchScans();
  }, []);

  const fetchScans = async () => {
    const { data } = await supabase
      .from('shelf_scans')
      .select('*, shops(name), users(name)')
      .order('created_at', { ascending: false });
    setScans(data || []);
  };

  const renderScan = ({ item }: any) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.repName}>{item.users?.name}</Text>
        <Text style={styles.shopName}>{item.shops?.name}</Text>
      </View>
      <View style={styles.stats}>
        <Text style={styles.stat}>OOS: {item.result_json.skus_out_of_stock.length}</Text>
        <Text style={styles.stat}>Share: {item.result_json.competitor_share_percent}%</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlashList
        data={scans}
        renderItem={renderScan}
        estimatedItemSize={100}
        contentContainerStyle={{ padding: 15 }}
        ListEmptyComponent={<Text style={styles.empty}>No scans submitted today.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  card: { backgroundColor: '#111', padding: 15, borderRadius: 12, marginBottom: 10 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  repName: { color: '#22C55E', fontWeight: 'bold' },
  shopName: { color: '#fff' },
  stats: { flexDirection: 'row', gap: 15 },
  stat: { color: '#999', fontSize: 12 },
  empty: { color: '#666', textAlign: 'center', marginTop: 50 }
});
