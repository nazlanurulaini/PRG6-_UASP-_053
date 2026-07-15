import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import api from '../api/api';

export default function TrackerScreen({ navigation }) {
  const [trackers, setTrackers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchTrackers = async () => {
    try {
      setLoading(true);
      const res = await api.get('/trackers');
      setTrackers(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchTrackers();
    }, [])
  );

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.text}>ID User: {item.idUser}</Text>
      <Text style={styles.text}>Latitude: {item.latLoc}</Text>
      <Text style={styles.text}>Longitude: {item.lngLoc}</Text>
    </View>
  );
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.btnAdd}
        onPress={() => navigation.navigate('FormTracker')}
      >
        <Text style={styles.btnAddText}>+ Tambah Lokasi</Text>
      </TouchableOpacity>

      <FlatList
        data={trackers}
        keyExtractor={(item) => item.idTrs.toString()}
        renderItem={renderItem}
        refreshing={loading}
        onRefresh={fetchTrackers}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 30, color: '#888' }}>
            Belum ada data lokasi
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 12 },
  btnAdd: {
    backgroundColor: '#2e7d32',
    padding: 12,
    borderRadius: 6,
    marginBottom: 12,
  },
  btnAddText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  text: { fontSize: 14, color: '#333' },
});