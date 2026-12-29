
import React, { useState, useEffect } from 'react';
import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import AsyncStorage from '@react-native-async-storage/async-storage';

import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import AddNoteScreen from '../screens/AddNoteScreen';

const Stack = createNativeStackNavigator();

const STORAGE_KEY = '@notes_app_data';

const initialNotes = [
  {
    id: '1',
    title: 'Học React Native',
    content: 'Tìm hiểu component, props, state và navigation trong React Native.',
    date: '29/12/2026',
  },
  {
    id: '2',
    title: 'Kế hoạch hôm nay',
    content: 'Hoàn thành bài tập thực hành và ôn lại kiến thức đã học.',
    date: '29/12/2026',
  },
  {
    id: '3',
    title: 'Ý tưởng mới',
    content: 'Xây dựng ứng dụng ghi chú với giao diện đơn giản và dễ sử dụng.',
    date: '29/12/2026',
  },
];

export default function AppNavigator() {
  const [notes, setNotes] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Đọc dữ liệu khi mở ứng dụng
  useEffect(() => {
    const loadNotes = async () => {
      try {
        const savedNotes = await AsyncStorage.getItem(STORAGE_KEY);

        if (savedNotes !== null) {
          setNotes(JSON.parse(savedNotes));
        } else {
          setNotes(initialNotes);
        }
      } catch (error) {
        console.log('Lỗi tải ghi chú:', error);
        setNotes(initialNotes);
      } finally {
        setLoaded(true);
      }
    };

    loadNotes();
  }, []);

  // Tự động lưu khi danh sách thay đổi
  useEffect(() => {
    if (!loaded) return;

    const saveNotes = async () => {
      try {
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(notes)
        );
      } catch (error) {
        console.log('Lỗi lưu ghi chú:', error);
      }
    };

    saveNotes();
  }, [notes, loaded]);

  const addNote = (newNote) => {
    setNotes(current => [newNote, ...current]);
  };

  const updateNote = (updatedNote) => {
    setNotes(current =>
      current.map(note =>
        note.id === updatedNote.id
          ? updatedNote
          : note
      )
    );
  };

  const deleteNote = (id) => {
    setNotes(current =>
      current.filter(note => note.id !== id)
    );
  };

  if (!loaded) {
    return null;
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Home">
        {props => (
          <HomeScreen
            {...props}
            notes={notes}
            onDeleteNote={deleteNote}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="Detail">
        {props => (
          <DetailScreen
            {...props}
            onDeleteNote={deleteNote}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="AddNote">
        {props => (
          <AddNoteScreen
            {...props}
            onAddNote={addNote}
            onUpdateNote={updateNote}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
