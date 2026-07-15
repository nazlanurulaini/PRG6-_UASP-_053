import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import * as Location from 'expo-location';
import api from '../api/api';

export default function FormTrackerScreen({ navigation }) {
  const [peoples, setPeoples] = useState([]);
  const [idUser, setIdUser] = useState(null);
  const [latLoc, setLatLoc] = useState(null);
  const [lngLoc, setLngLoc] = useState(null);
  const [gettingLocation, setGettingLocation] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchPeoples = async () => {
      try {
        const res = await api.get('/peoples');
        setPeoples(res.data);
        if (res.data.length > 0) setIdUser(res.data[0].idUser);
      } catch (err) {
        console.log(err);
      }
    };
    fetchPeoples();
  }, []);

  const peopleOptions = peoples.map((p) => ({
    label: p.namaUser,
    value: p.idUser,
  }));

  const handleAmbilLokasi = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Izin ditolak', 'Aplikasi butuh izin lokasi');
      return;
    }

    try {
      setGettingLocation(true);
      const loc = await Location.getCurrentPositionAsync({});
      setLatLoc(loc.coords.latitude.toString());
      setLngLoc(loc.coords.longitude.toString());
    } catch (err) {
      Alert.alert('Gagal', 'Gagal mengambil lokasi');
    } finally {
      setGettingLocation(false);
    }
  };

  const handleSubmit = async () => {
    if (!idUser) {
      Alert.alert('Validasi', 'Pilih teman dulu');
      return;
    }
    if (!latLoc || !lngLoc) {
      Alert.alert('Validasi', 'Ambil lokasi dulu sebelum simpan');
      return;
    }

    try {
      setSaving(true);
      await api.post('/trackers', { idUser, latLoc, lngLoc });
      navigation.goBack();
    } catch (err) {
      Alert.alert('Gagal', 'Gagal menyimpan lokasi');
      console.log(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Pilih Teman</Text>
      <Dropdown
        style={styles.dropdown}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        data={peopleOptions}
        labelField="label"
        valueField="value"
        placeholder="Pilih teman"
        value={idUser}
        onChange={(item) => setIdUser(item.value)}
      />

      <Text style={styles.label}>Lokasi</Text>
      <Text style={styles.text}>Latitude: {latLoc ? latLoc : '-'}</Text>
      <Text style={styles.text}>Longitude: {lngLoc ? lngLoc : '-'}</Text>

      <TouchableOpacity style={styles.btnLocation} onPress={handleAmbilLokasi}>
        <Text style={styles.btnText}>
          {gettingLocation ? 'Mengambil lokasi...' : 'Ambil Lokasi Sekarang'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.btnSave}
        onPress={handleSubmit}
        disabled={saving}
      >
        <Text style={styles.btnText}>{saving ? 'Menyimpan...' : 'Simpan'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 14 },
  label: { fontSize: 14, fontWeight: 'bold', marginTop: 10, marginBottom: 4 },
  dropdown: {
    height: 45,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
  },
  placeholderStyle: { fontSize: 14, color: '#888' },
  selectedTextStyle: { fontSize: 14 },
  text: { fontSize: 14, color: '#333', marginTop: 4 },
  btnLocation: {
    backgroundColor: '#1565c0',
    padding: 12,
    borderRadius: 6,
    marginTop: 14,
  },
  btnSave: {
    backgroundColor: '#2e7d32',
    padding: 12,
    borderRadius: 6,
    marginTop: 14,
    marginBottom: 30,
  },
  btnText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
});