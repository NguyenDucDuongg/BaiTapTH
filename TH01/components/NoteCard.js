
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function NoteCard({ note, onPress }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>
          {note.title}
        </Text>
        <Text style={styles.icon}>📝</Text>
      </View>

      <Text style={styles.content} numberOfLines={2}>
        {note.content}
      </Text>

      <Text style={styles.date}>
        {note.date}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 15,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E9EDF5',
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 9,
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#24324A',
    flex: 1,
  },
  icon: {
    fontSize: 20,
    marginLeft: 8,
  },
  content: {
    fontSize: 14,
    color: '#69778C',
    lineHeight: 21,
  },
  date: {
    fontSize: 12,
    color: '#9AA4B2',
    marginTop: 12,
  },
});
