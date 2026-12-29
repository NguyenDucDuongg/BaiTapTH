
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

import Header from '../components/Header';
import CustomButton from '../components/CustomButton';

export default function AddNoteScreen({
  navigation,
  route,
  onAddNote,
  onUpdateNote,
}) {
  const editingNote = route.params?.note;
  const isEditing = route.params?.isEditing || false;

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (isEditing && editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
    }
  }, [editingNote, isEditing]);

  const handleSave = () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert(
        'Thông báo',
        'Vui lòng nhập đầy đủ tiêu đề và nội dung!'
      );
      return;
    }

    if (isEditing) {
      const updatedNote = {
        ...editingNote,
        title: title.trim(),
        content: content.trim(),
      };

      onUpdateNote(updatedNote);
      navigation.popToTop();

      Alert.alert('Thành công', 'Đã cập nhật ghi chú!');
    } else {
      const newNote = {
        id: Date.now().toString(),
        title: title.trim(),
        content: content.trim(),
        date: new Date().toLocaleDateString('vi-VN'),
      };

      onAddNote(newNote);
      navigation.goBack();

      Alert.alert('Thành công', 'Đã thêm ghi chú mới!');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Header
          title={isEditing ? 'Sửa ghi chú ✏️' : 'Tạo ghi chú ✍️'}
          subtitle={
            isEditing
              ? 'Cập nhật nội dung ghi chú'
              : 'Ghi lại những điều quan trọng'
          }
        />

        <Text style={styles.label}>
          Tiêu đề ghi chú
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập tiêu đề..."
          placeholderTextColor="#A0A9B8"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>
          Nội dung ghi chú
        </Text>

        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Nhập nội dung ghi chú..."
          placeholderTextColor="#A0A9B8"
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />

        <CustomButton
          title={isEditing ? 'Lưu thay đổi' : 'Lưu ghi chú'}
          onPress={handleSave}
        />

        <CustomButton
          title="Hủy"
          color="#8994A6"
          onPress={() => navigation.goBack()}
        />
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
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#24324A',
    marginBottom: 9,
    marginTop: 18,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E6F0',
    borderRadius: 12,
    padding: 15,
    fontSize: 15,
    color: '#24324A',
  },
  textArea: {
    height: 180,
  },
});
