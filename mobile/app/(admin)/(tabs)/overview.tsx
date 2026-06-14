import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { supabase } from '../../../services/supabase';
import { ShoppingBag, Users, Truck, AlertCircle } from 'lucide-react-native';

export default function OverviewScreen() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    // Mocking stats for MVP demo
    setStats({
      totalVisits: 24,
      shelfScans: 15,
      activeDrivers: 4,
      revenue: '$1,240',
      routesCompleted: '8/12'
    });
    setLoading(false);
  };

  if (loading) return <View style={styles.centered}><ActivityIndicator color="#22C55E" /></View>;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.statsGrid}>
        <StatCard title="Visits Today" value={stats.totalVisits} icon={<Users color="#22C55E" />} />
        <StatCard title="Shelf Scans" value={stats.shelfScans} icon={<ShoppingBag color="#22C55E" />} />
        <StatCard title="Active Drivers" value={stats.activeDrivers} icon={<Truck color="#22C55E" />} />
        <StatCard title="Revenue" value={stats.revenue} icon={<AlertCircle color="#22C55E" />} />
      </View>

      <Text style={styles.sectionTitle}>Recent Activity</Text>
      {/* Activity list would go here */}
      <View style={styles.emptyActivity}>
        <Text style={styles.emptyText}>All systems operational.</Text>
      </View>
    </ScrollView>
  );
}

function StatCard({ title, value, icon }: any) {
  return (
    <View style={styles.statCard}>
      <View style={styles.statIcon}>{icon}</View>
      <View>
        <Text style={styles.statLabel}>{title}</Text>
        <Text style={styles.statValue}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 15 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between' },
  statCard: { backgroundColor: '#111', width: '48%', padding: 20, borderRadius: 16, flexDirection: 'row', alignItems: 'center', gap: 12 },
  statIcon: { backgroundColor: '#000', padding: 10, borderRadius: 10 },
  statLabel: { color: '#999', fontSize: 12 },
  statValue: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginTop: 2 },
  sectionTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginVertical: 20 },
  emptyActivity: { backgroundColor: '#111', padding: 40, borderRadius: 16, alignItems: 'center' },
  emptyText: { color: '#666' }
});
