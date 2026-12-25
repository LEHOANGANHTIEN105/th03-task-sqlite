import * as SQLite from 'expo-sqlite';

let db;

// Mở cơ sở dữ liệu và tạo bảng tasks
export async function initDatabase() {
  try {
    if (!db) {
      db = await SQLite.openDatabaseAsync('tasks.db');
    }

    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL
      );
    `);

    console.log('SQLite database initialized successfully');
    return db;
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
}

// Lấy kết nối database
function getDatabase() {
  if (!db) {
    throw new Error('Database chưa được khởi tạo');
  }
  return db;
}

// Lấy danh sách công việc
export async function getTasks() {
  const database = getDatabase();

  return await database.getAllAsync(
    'SELECT * FROM tasks ORDER BY id DESC'
  );
}

// Thêm công việc
export async function insertTask(title) {
  const database = getDatabase();

  const cleanTitle = title.trim();

  if (!cleanTitle) {
    throw new Error('Tên công việc không được để trống');
  }

  return await database.runAsync(
    'INSERT INTO tasks (title, completed, created_at) VALUES (?, 0, ?)',
    cleanTitle,
    new Date().toISOString()
  );
}

// Sửa tên công việc
export async function updateTask(id, title) {
  const database = getDatabase();

  const cleanTitle = title.trim();

  if (!cleanTitle) {
    throw new Error('Tên công việc không được để trống');
  }

  return await database.runAsync(
    'UPDATE tasks SET title = ? WHERE id = ?',
    cleanTitle,
    id
  );
}

// Đánh dấu hoàn thành/chưa hoàn thành
export async function toggleTask(id, completed) {
  const database = getDatabase();

  return await database.runAsync(
    'UPDATE tasks SET completed = ? WHERE id = ?',
    completed ? 1 : 0,
    id
  );
}

// Xóa công việc
export async function deleteTask(id) {
  const database = getDatabase();

  return await database.runAsync(
    'DELETE FROM tasks WHERE id = ?',
    id
  );
}