
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';

import Header from '../components/Header';
import CustomButton from '../components/CustomButton';

export default function DetailScreen({
  navigation,
  route,
  onDeleteNote,
  onUpdateNote,
}) {
  const { note } = route.params;

  const handleDelete = () => {
    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc chắn muốn xóa ghi chú này?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => {
            onDeleteNote(note.id);
            navigation.popToTop();
          },
        },
      ]
    );
  };

  const handleEdit = () => {
    navigation.navigate('AddNote', {
      note: note,
      isEditing: true,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Header
          title="Chi tiết ghi chú"
          subtitle="Nội dung ghi chú của bạn"
        />

        <View style={styles.card}>
          <Text style={styles.icon}>📝</Text>

          <Text style={styles.title}>
            {note.title}
          </Text>

          <Text style={styles.date}>
            Ngày tạo: {note.date}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.contentTitle}>
            Nội dung
          </Text>

          <Text style={styles.noteContent}>
            {note.content}
          </Text>
        </View>

        <CustomButton
          title="✏️ Sửa ghi chú"
          onPress={handleEdit}
        />

        <CustomButton
          title="🗑 Xóa ghi chú"
          color="#E04444"
          onPress={handleDelete}
        />

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>
            Quay lại danh sách
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FC',
  },
  content: {
    padding: 20,
    paddingTop: 55,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 18,
    elevation: 3,
  },
  icon: {
    fontSize: 35,
    marginBottom: 15,
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#24324A',
  },
  date: {
    fontSize: 13,
    color: '#9AA4B2',
    marginTop: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#E9EDF5',
    marginVertical: 20,
  },
  contentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#5267DF',
    marginBottom: 12,
  },
  noteContent: {
    fontSize: 16,
    lineHeight: 27,
    color: '#526074',
  },
  backButton: {
    padding: 15,
    alignItems: 'center',
  },
  backText: {
    color: '#5267DF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
