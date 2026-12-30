
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity
} from 'react-native';

import CourseCard from '../components/CourseCard';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export default function HomeScreen() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  // Hàm tải dữ liệu từ API
  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Không thể kết nối đến máy chủ!');
      }

      const data = await response.json();

      const courseData = data.slice(0, 20).map(item => ({
        id: item.id,
        title: item.title,
        description: item.body,
      }));

      setCourses(courseData);

    } catch (err) {
      setError(
        'Không thể tải dữ liệu. Vui lòng kiểm tra kết nối mạng!'
      );
      setCourses([]);

    } finally {
      setLoading(false);
    }
  };

  // Tự động tải dữ liệu khi mở ứng dụng
  useEffect(() => {
    fetchCourses();
  }, []);

  // Tìm kiếm khóa học
  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>DuongCourseApp</Text>
        <Text style={styles.headerSubtitle}>
          Khám phá các khóa học dành cho bạn
        </Text>
      </View>

      {/* Tìm kiếm */}
      <TextInput
        style={styles.search}
        placeholder="🔍 Tìm kiếm khóa học..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Tiêu đề danh sách */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Danh sách khóa học
        </Text>

        <Text style={styles.count}>
          {filteredCourses.length} khóa học
        </Text>
      </View>

      {/* Trạng thái tải dữ liệu */}
      {loading ? (

        <View style={styles.center}>
          <ActivityIndicator
            size="large"
            color="#2563EB"
          />

          <Text style={styles.message}>
            Đang tải dữ liệu...
          </Text>
        </View>

      ) : error ? (

        // Trạng thái lỗi
        <View style={styles.center}>
          <Text style={styles.error}>
            ⚠️ {error}
          </Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={fetchCourses}
          >
            <Text style={styles.retryText}>
              ↻ Tải lại dữ liệu
            </Text>
          </TouchableOpacity>
        </View>

      ) : (

        // Trạng thái thành công
        <FlatList
          data={filteredCourses}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <CourseCard course={item} />
          )}
          ListEmptyComponent={
            <Text style={styles.message}>
              Không tìm thấy khóa học.
            </Text>
          }
          contentContainerStyle={{
            paddingBottom: 20
          }}
        />

      )}

    </View>
  );
}

// CSS giao diện
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    padding: 16,
  },

  header: {
    backgroundColor: '#2563EB',
    padding: 22,
    borderRadius: 16,
    marginBottom: 18,
  },

  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  headerSubtitle: {
    fontSize: 13,
    color: '#DBEAFE',
    marginTop: 6,
  },

  search: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  section: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  count: {
    fontSize: 12,
    color: '#64748B',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  message: {
    color: '#64748B',
    marginTop: 12,
    textAlign: 'center',
  },

  error: {
    color: '#DC2626',
    textAlign: 'center',
    fontSize: 14,
    paddingHorizontal: 15,
  },

  retryButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
    marginTop: 16,
  },

  retryText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

});
