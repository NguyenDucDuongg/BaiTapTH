
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  ActivityIndicator
} from 'react-native';

import TaskItem from '../components/TaskItem';

import {
  initDatabase,
  getTasks,
  addTask,
  updateTask,
  deleteTask
} from '../database/database';

export default function HomeScreen() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dbReady, setDbReady] = useState(false);

  // Khởi tạo database
  useEffect(() => {
    const setup = async () => {
      try {
        await initDatabase();
        setDbReady(true);
        await loadTasks();
      } catch (error) {
        Alert.alert('Lỗi', 'Không thể khởi tạo SQLite!');
      } finally {
        setLoading(false);
      }
    };

    setup();
  }, []);

  // Tải danh sách công việc
  const loadTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể tải danh sách công việc!');
    }
  };

  // Thêm hoặc sửa công việc
  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập tên công việc!');
      return;
    }

    try {
      if (editingId !== null) {
        await updateTask(editingId, title, description);
        Alert.alert('Thành công', 'Đã cập nhật công việc!');
      } else {
        await addTask(title, description);
        Alert.alert('Thành công', 'Đã thêm công việc!');
      }

      setTitle('');
      setDescription('');
      setEditingId(null);

      await loadTasks();

    } catch (error) {
      Alert.alert('Không thể lưu', error.message);
    }
  };

  // Chọn công việc để sửa
  const handleEdit = (task) => {
    setEditingId(task.id);
    setTitle(task.title);
    setDescription(task.description || '');
  };

  // Xóa công việc
  const handleDelete = (id) => {
    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc chắn muốn xóa công việc này?',
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTask(id);
              await loadTasks();

              if (editingId === id) {
                setEditingId(null);
                setTitle('');
                setDescription('');
              }

              Alert.alert('Thành công', 'Đã xóa công việc!');
            } catch (error) {
              Alert.alert('Lỗi', 'Không thể xóa công việc!');
            }
          },
        },
      ]
    );
  };

  // Hủy chỉnh sửa
  const cancelEdit = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
  };

  // Tìm kiếm
  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading || !dbReady) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>
          Đang khởi tạo dữ liệu...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          DuongTaskApp
        </Text>

        <Text style={styles.headerSubtitle}>
          Quản lý công việc của bạn
        </Text>
      </View>

      {/* Form nhập công việc */}
      <View style={styles.form}>
        <Text style={styles.formTitle}>
          {editingId !== null ? 'Sửa công việc' : 'Thêm công việc mới'}
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập tên công việc..."
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Mô tả công việc..."
          value={description}
          onChangeText={setDescription}
          multiline
        />

        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
        >
          <Text style={styles.saveText}>
            {editingId !== null ? 'Cập nhật công việc' : 'Thêm công việc'}
          </Text>
        </TouchableOpacity>

        {editingId !== null && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={cancelEdit}
          >
            <Text style={styles.cancelText}>Hủy chỉnh sửa</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Tìm kiếm */}
      <TextInput
        style={styles.search}
        placeholder="Tìm kiếm công việc..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Danh sách */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Danh sách công việc
        </Text>

        <Text style={styles.count}>
          {filteredTasks.length} công việc
        </Text>
      </View>

      <FlatList
        data={filteredTasks}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {search
              ? 'Không tìm thấy công việc!'
              : 'Chưa có công việc nào. Hãy thêm công việc mới!'}
          </Text>
        }
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    padding: 16,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    color: '#64748B',
  },
  header: {
    backgroundColor: '#2563EB',
    padding: 22,
    borderRadius: 16,
    marginBottom: 16,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#DBEAFE',
    marginTop: 5,
    fontSize: 13,
  },
  form: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 15,
  },
  formTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 9,
    padding: 12,
    marginBottom: 10,
    fontSize: 14,
  },
  textArea: {
    minHeight: 65,
    textAlignVertical: 'top',
  },
  saveButton: {
    backgroundColor: '#2563EB',
    padding: 13,
    borderRadius: 9,
    alignItems: 'center',
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  cancelButton: {
    marginTop: 9,
    padding: 10,
    alignItems: 'center',
  },
  cancelText: {
    color: '#64748B',
    fontWeight: '600',
  },
  search: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 13,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 15,
  },
  section: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  count: {
    fontSize: 12,
    color: '#64748B',
  },
  list: {
    paddingBottom: 25,
  },
  empty: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 25,
    lineHeight: 22,
  },
});
