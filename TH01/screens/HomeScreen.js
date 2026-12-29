
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';

import Header from '../components/Header';
import NoteCard from '../components/NoteCard';

export default function HomeScreen({
  navigation,
  notes,
  onDeleteNote,
}) {
  const confirmDelete = (id) => {
    // Xóa trực tiếp, không dùng Alert
    onDeleteNote(id);
  };

  return (
    <View style={styles.container}>
      <Header
        title="My Notes 📝"
        subtitle="Lưu giữ những ý tưởng của bạn"
      />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          Danh sách ghi chú
        </Text>

        <Text style={styles.count}>
          {notes.length} ghi chú
        </Text>
      </View>

      <FlatList
        data={notes}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.noteContainer}>
            <NoteCard
              note={item}
              onPress={() =>
                navigation.navigate('Detail', {
                  note: item,
                })
              }
            />

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => confirmDelete(item.id)}
            >
              <Text style={styles.deleteText}>
                🗑 Xóa ghi chú
              </Text>
            </TouchableOpacity>
          </View>
        )}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📂</Text>
            <Text style={styles.emptyTitle}>
              Chưa có ghi chú nào
            </Text>
            <Text style={styles.emptyText}>
              Hãy thêm ghi chú đầu tiên nhé!
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddNote')}
      >
        <Text style={styles.addButtonText}>
          + Thêm ghi chú
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FC',
    padding: 20,
    paddingTop: 55,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#24324A',
  },
  count: {
    color: '#8490A3',
    fontSize: 13,
  },
  noteContainer: {
    marginBottom: 12,
  },
  deleteButton: {
    alignSelf: 'flex-end',
    backgroundColor: '#FDECEC',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginTop: -5,
  },
  deleteText: {
    color: '#E04444',
    fontWeight: 'bold',
  },
  empty: {
    alignItems: 'center',
    marginTop: 90,
  },
  emptyIcon: {
    fontSize: 55,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#24324A',
  },
  emptyText: {
    color: '#8490A3',
    marginTop: 8,
  },
  addButton: {
    backgroundColor: '#5267DF',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 10,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
