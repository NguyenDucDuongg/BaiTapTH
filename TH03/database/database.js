
import * as SQLite from 'expo-sqlite';

let db;

export async function initDatabase() {
  db = await SQLite.openDatabaseAsync('DuongTaskApp.db');

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      createdAt TEXT
    );
  `);

  return db;
}

export async function getTasks() {
  return await db.getAllAsync(
    'SELECT * FROM tasks ORDER BY id DESC'
  );
}

export async function addTask(title, description) {
  const existing = await db.getFirstAsync(
    'SELECT id FROM tasks WHERE LOWER(TRIM(title)) = LOWER(TRIM(?))',
    [title]
  );

  if (existing) {
    throw new Error('Công việc này đã tồn tại!');
  }

  await db.runAsync(
    'INSERT INTO tasks (title, description, createdAt) VALUES (?, ?, ?)',
    [title.trim(), description.trim(), new Date().toISOString()]
  );
}

export async function updateTask(id, title, description) {
  const existing = await db.getFirstAsync(
    `SELECT id FROM tasks
     WHERE LOWER(TRIM(title)) = LOWER(TRIM(?))
     AND id != ?`,
    [title, id]
  );

  if (existing) {
    throw new Error('Tên công việc đã được sử dụng!');
  }

  await db.runAsync(
    'UPDATE tasks SET title = ?, description = ? WHERE id = ?',
    [title.trim(), description.trim(), id]
  );
}

export async function deleteTask(id) {
  await db.runAsync(
    'DELETE FROM tasks WHERE id = ?',
    [id]
  );
}
