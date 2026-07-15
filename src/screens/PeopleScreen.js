import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import api from '../api/api';

export default function PeopleScreen({ navigation }) {
  const [peoples, setPeoples] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchPeoples = async () => {
    try {
      setLoading(true);
      const res = await api.get('/peoples');
      setPeoples(res.data);
    } catch (err) {
      Alert.alert('Gagal', 'Gagal mengambil data teman');
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchPeoples();
    }, [])
  );

  const handleDelete = (id) => {
    Alert.alert('Konfirmasi', 'Yakin mau hapus data ini?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          try {
            await api.delete(`/peoples/${id}`);
            fetchPeoples();
          } catch (err) {
            console.log('DELETE ERROR >>>', err.message);
            if (err.response) {
              console.log('RESPONSE STATUS >>>', err.response.status);
              console.log('RESPONSE DATA >>>', err.response.data);
            }
            Alert.alert(
              'Gagal',
              'Gagal menghapus data.'
            );
          }
        },
      },
    ]);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {item.fotoUser ? (
        <Image source={{ uri: item.fotoUser }} style={styles.avatar} />
      ) : (
        <View style={[styles.avatar, styles.avatarPlaceholder]}>
          <Text style={{ color: '#888' }}>?</Text>
        </View>
      )}

      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.name}>{item.namaUser}</Text>
        <Text style={styles.subText}>{item.jenisUser}</Text>
        <Text style={styles.subText}>{item.hubunganUser}</Text>
      </View>

      <View>
        <TouchableOpacity
          style={styles.btnEdit}
          onPress={() => navigation.navigate('FormPeople', { people: item })}
        >
          <Text style={styles.btnText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.btnDelete}
          onPress={() => handleDelete(item.idUser)}
        >
          <Text style={styles.btnText}>Hapus</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.btnAdd}
        onPress={() => navigation.navigate('FormPeople')}
      >
        <Text style={styles.btnAddText}>+ Tambah Teman</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.btnTracker}
        onPress={() => navigation.navigate('Tracker')}
      >
        <Text style={styles.btnAddText}>Lihat Riwayat Lokasi</Text>
      </TouchableOpacity>

      <FlatList
        data={peoples}
        keyExtractor={(item) => item.idUser.toString()}
        renderItem={renderItem}
        refreshing={loading}
        onRefresh={fetchPeoples}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 30, color: '#888' }}>
            Belum ada data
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
    marginBottom: 8,
  },
  btnTracker: {
    backgroundColor: '#1565c0',
    padding: 12,
    borderRadius: 6,
    marginBottom: 12,
  },
  btnAddText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#eee' },
  avatarPlaceholder: { justifyContent: 'center', alignItems: 'center' },
  name: { fontSize: 16, fontWeight: 'bold' },
  subText: { fontSize: 13, color: '#555' },
  btnEdit: {
    backgroundColor: '#f9a825',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
    marginBottom: 5,
  },
  btnDelete: {
    backgroundColor: '#c62828',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  btnText: { color: '#fff', fontSize: 12, textAlign: 'center' },
});