import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import * as ImagePicker from 'expo-image-picker';
import api from '../api/api';

const JENIS_OPTIONS = [
  { label: 'Laki-laki', value: 'laki-laki' },
  { label: 'Perempuan', value: 'perempuan' },
];

export default function FormPeopleScreen({ navigation, route }) {
  const editingPeople = route.params?.people;
  const isEdit = !!editingPeople;

  const [namaUser, setNamaUser] = useState(editingPeople?.namaUser || '');
  const [jenisUser, setJenisUser] = useState(
    editingPeople?.jenisUser || 'laki-laki'
  );
  const [hubunganUser, setHubunganUser] = useState(
    editingPeople?.hubunganUser || ''
  );
  const [fotoUser, setFotoUser] = useState(editingPeople?.fotoUser || null);
  const [saving, setSaving] = useState(false);

  const handleAmbilFoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Izin ditolak', 'Aplikasi butuh izin kamera');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.5,
      base64: false,
    });

    if (!result.canceled) {
      setFotoUser(result.assets[0].uri);
    }
  };

  const handleSubmit = async () => {
    if (!namaUser.trim()) {
      Alert.alert('Validasi', 'Nama tidak boleh kosong');
      return;
    }
    if (!hubunganUser.trim()) {
      Alert.alert('Validasi', 'Hubungan tidak boleh kosong');
      return;
    }

    const payload = { namaUser, jenisUser, hubunganUser, fotoUser };

    try {
      setSaving(true);
      if (isEdit) {
        await api.put(`/peoples/${editingPeople.idUser}`, payload);
      } else {
        await api.post('/peoples', payload);
      }
      navigation.goBack();
    } catch (err) {
      console.log('SAVE ERROR >>>', err.message);
      if (err.response) {
        console.log('RESPONSE DATA >>>', err.response.data);
      }
      Alert.alert('Gagal', 'Gagal menyimpan data');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Nama</Text>
      <TextInput
        style={styles.input}
        value={namaUser}
        onChangeText={setNamaUser}
        placeholder="Masukkan nama"
      />

      <Text style={styles.label}>Jenis Kelamin</Text>
      <Dropdown
        style={styles.dropdown}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        data={JENIS_OPTIONS}
        labelField="label"
        valueField="value"
        placeholder="Pilih jenis kelamin"
        value={jenisUser}
        onChange={(item) => setJenisUser(item.value)}
      />

      <Text style={styles.label}>Hubungan</Text>
      <TextInput
        style={styles.input}
        value={hubunganUser}
        onChangeText={setHubunganUser}
        placeholder="Contoh: Teman, Sahabat, Rekan Kerja"
      />

      <Text style={styles.label}>Foto</Text>
      {fotoUser ? (
        <Image source={{ uri: fotoUser }} style={styles.preview} />
      ) : (
        <View style={[styles.preview, styles.previewPlaceholder]}>
          <Text style={{ color: '#888' }}>Belum ada foto</Text>
        </View>
      )}

      <TouchableOpacity style={styles.btnCamera} onPress={handleAmbilFoto}>
        <Text style={styles.btnText}>Ambil Foto (Kamera)</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.btnSave}
        onPress={handleSubmit}
        disabled={saving}
      >
        <Text style={styles.btnText}>
          {saving ? 'Menyimpan...' : isEdit ? 'Update' : 'Simpan'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 14 },
  label: { fontSize: 14, fontWeight: 'bold', marginTop: 10, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
  },
  dropdown: {
    height: 45,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
  },
  placeholderStyle: { fontSize: 14, color: '#888' },
  selectedTextStyle: { fontSize: 14 },
  preview: {
    width: '100%',
    height: 180,
    borderRadius: 6,
    backgroundColor: '#eee',
    marginTop: 6,
  },
  previewPlaceholder: { justifyContent: 'center', alignItems: 'center' },
  btnCamera: {
    backgroundColor: '#1565c0',
    padding: 12,
    borderRadius: 6,
    marginTop: 10,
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