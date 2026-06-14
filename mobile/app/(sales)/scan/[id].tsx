import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ActivityIndicator, ScrollView, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Camera, Upload, CheckCircle2, AlertCircle } from 'lucide-react-native';
import { supabase } from '../../../services/supabase';

export default function ShelfScanScreen() {
  const { id: shopId } = useLocalSearchParams();
  const [image, setImage] = useState<any>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const router = useRouter();

  const pickImage = async (useCamera = false) => {
    let result;
    if (useCamera) {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') return Alert.alert('Permission needed');
      result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        quality: 0.7,
      });
    } else {
      result = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: true,
        quality: 0.7,
      });
    }

    if (!result.canceled) {
      const manipulated = await ImageManipulator.manipulateAsync(
        result.assets[0].uri,
        [{ resize: { width: 1000 } }],
        { compress: 0.5, format: ImageManipulator.SaveFormat.JPEG, base64: true }
      );
      setImage(manipulated);
      analyzeImage(manipulated.base64);
    }
  };

  const analyzeImage = async (base64: string) => {
    setAnalyzing(true);
    try {
      // Proxy call to backend
      const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/api/ai/shelf-scan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: base64 }),
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to analyze shelf image');
    }
    setAnalyzing(false);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Shelf Intelligence</Text>
      </View>

      {!image ? (
        <View style={styles.selectionArea}>
          <TouchableOpacity style={styles.optionButton} onPress={() => pickImage(true)}>
            <Camera color="#22C55E" size={48} />
            <Text style={styles.optionText}>Open Camera</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.optionButton} onPress={() => pickImage(false)}>
            <Upload color="#22C55E" size={48} />
            <Text style={styles.optionText}>Upload Photo</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.resultArea}>
          <Image source={{ uri: image.uri }} style={styles.preview} />
          
          {analyzing ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#22C55E" />
              <Text style={styles.loadingText}>Analyzing shelf...</Text>
            </View>
          ) : result && (
            <View style={styles.resultsCard}>
              <Text style={styles.sectionTitle}>Scan Results</Text>
              
              <View style={styles.summaryRow}>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>OOS Items</Text>
                  <Text style={styles.summaryValue}>{result.skus_out_of_stock.length}</Text>
                </View>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>Comp. Share</Text>
                  <Text style={styles.summaryValue}>{result.competitor_share_percent}%</Text>
                </View>
              </View>

              <Text style={styles.listTitle}>Present SKUs</Text>
              {result.skus_present.map((sku: string, i: number) => (
                <View key={i} style={styles.listItem}>
                  <CheckCircle2 color="#22C55E" size={16} />
                  <Text style={styles.listItemText}>{sku}</Text>
                </View>
              ))}

              <Text style={[styles.listTitle, { color: '#ef4444' }]}>Out of Stock</Text>
              {result.skus_out_of_stock.map((sku: string, i: number) => (
                <View key={i} style={styles.listItem}>
                  <AlertCircle color="#ef4444" size={16} />
                  <Text style={styles.listItemText}>{sku}</Text>
                </View>
              ))}
              
              <TouchableOpacity style={styles.saveButton} onPress={() => router.back()}>
                <Text style={styles.saveButtonText}>Save & Finish</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { padding: 20, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  selectionArea: { flex: 1, padding: 20, flexDirection: 'row', justifyContent: 'space-around', marginTop: 100 },
  optionButton: { backgroundColor: '#111', padding: 30, borderRadius: 20, alignItems: 'center', width: '45%' },
  optionText: { color: '#fff', marginTop: 15, fontWeight: '600' },
  resultArea: { padding: 20 },
  preview: { width: '100%', height: 300, borderRadius: 12, marginBottom: 20 },
  loadingContainer: { alignItems: 'center', padding: 40 },
  loadingText: { color: '#22C55E', marginTop: 10, fontWeight: '600' },
  resultsCard: { backgroundColor: '#111', borderRadius: 16, padding: 20 },
  sectionTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  summaryItem: { alignItems: 'center' },
  summaryLabel: { color: '#999', fontSize: 12, marginBottom: 4 },
  summaryValue: { color: '#22C55E', fontSize: 24, fontWeight: 'bold' },
  listTitle: { color: '#fff', fontSize: 16, fontWeight: '600', marginTop: 15, marginBottom: 10 },
  listItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  listItemText: { color: '#ccc', marginLeft: 8, fontSize: 14 },
  saveButton: { backgroundColor: '#22C55E', padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 30 },
  saveButtonText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
});
