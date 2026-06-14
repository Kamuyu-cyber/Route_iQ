import { Tabs } from 'expo-router';
import { Truck, Package, MessageSquare } from 'lucide-react-native';

export default function DriverLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#22C55E', tabBarStyle: { backgroundColor: '#000' }, headerStyle: { backgroundColor: '#000' }, headerTintColor: '#fff' }}>
      <Tabs.Screen
        name="stops"
        options={{ title: 'Today\'s Stops', tabBarIcon: ({ color }) => <Truck size={24} color={color} /> }}
      />
      <Tabs.Screen
        name="stock"
        options={{ title: 'Stock Loaded', tabBarIcon: ({ color }) => <Package size={24} color={color} /> }}
      />
      <Tabs.Screen
        name="status"
        options={{ title: 'Status', tabBarIcon: ({ color }) => <MessageSquare size={24} color={color} /> }}
      />
    </Tabs>
  );
}
