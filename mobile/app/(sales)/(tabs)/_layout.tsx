import { Tabs } from 'expo-router';
import { Route, MapPin, History, Inbox } from 'lucide-react-native';

export default function SalesLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#22C55E', tabBarStyle: { backgroundColor: '#000' }, headerStyle: { backgroundColor: '#000' }, headerTintColor: '#fff' }}>
      <Tabs.Screen
        name="route"
        options={{ title: 'Route', tabBarIcon: ({ color }) => <Route size={24} color={color} /> }}
      />
      <Tabs.Screen
        name="shops"
        options={{ title: 'Shops', tabBarIcon: ({ color }) => <MapPin size={24} color={color} /> }}
      />
      <Tabs.Screen
        name="history"
        options={{ title: 'History', tabBarIcon: ({ color }) => <History size={24} color={color} /> }}
      />
      <Tabs.Screen
        name="notifications"
        options={{ title: 'Alerts', tabBarIcon: ({ color }) => <Inbox size={24} color={color} /> }}
      />
    </Tabs>
  );
}
