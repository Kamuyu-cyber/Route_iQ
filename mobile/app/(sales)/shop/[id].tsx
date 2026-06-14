import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MapPin, Info, ShoppingBag, Camera } from 'lucide-react-native';
import { supabase } from '../../../services/supabase';

export default function ShopDetailScreen() {
  const { id } = useLocalSearchParams();
  const [shop, setShop] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchShop();
  }, []);

  const fetchShop = async () => {
    const { data } = await supabase
      .from('shops')
      .select('*')
      .eq('id', id)
      .single();
    setShop(data);
    setLoading(false);
  };

  if (loading) return <View style={styles.centered}><ActivityIndicator color="#22C55E" /></View>;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.shopName}>{shop.name}</Text>
        <View style={styles.addressRow}>
          <MapPin color="#22C55E" size={16} />
          <Text style={styles.addressText}>{shop.landmark || shop.region}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Info color="#22C55E" size={20} />
          <Text style={styles.sectionTitle}>Shop Profile</Text>
        </View>
        <View style={styles.profileCard}>
          <Text style={styles.profileText}>Category: {shop.category || 'Retail'}</Text>
          <Text style={styles.profileText}>Priority: {shop.priority}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <ShoppingBag color="#22C55E" size={20} />
          <Text style={styles.sectionTitle}>AI Recommendations</Text>
        </View>
        <View style={styles.aiCard}>
          <Text style={styles.aiText}>• Push XYZ Soda (OOS last visit)</Text>
          <Text style={styles.aiText}>• Restock ABC Water (21 days since last order)</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity 
          style={styles.scanButton}
          onPress={() => router.push(`/(sales)/scan/${id}`)}
        >
          <Camera color="#000" size={20} />
          <Text style={styles.scanButtonText}>Perform Shelf Scan</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.checkInButton}>
          <Text style={styles.checkInButtonText}>Check In</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { padding: 25, borderBottomWidth: 1, borderBottomColor: '#333' },
  shopName: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  addressRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  addressText: { color: '#999', marginLeft: 6, fontSize: 14 },
  section: { padding: 20 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginLeft: 10 },
  profileCard: { backgroundColor: '#111', padding: 15, borderRadius: 12 },
  profileText: { color: '#ccc', marginBottom: 8 },
  aiCard: { backgroundColor: '#111', padding: 15, borderRadius: 12, borderLeftWidth: 4, borderLeftColor: '#22C55E' },
  aiText: { color: '#fff', marginBottom: 8, fontSize: 14 },
  actions: { padding: 20, gap: 15 },
  scanButton: { backgroundColor: '#22C55E', padding: 18, borderRadius: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 },
  scanButtonText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
  checkInButton: { backgroundColor: '#111', padding: 18, borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: '#333' },
  checkInButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
