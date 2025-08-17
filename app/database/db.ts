import * as SQLite from 'expo-sqlite';

export type User = {
  id: number;
  username: string;
  email: string;
  password: string;
};

export type Note = {
  id: number;
  title: string;
  content: string;
  createdAt: string;
};

export type Task = {
  id: number;
  title: string;
  description: string;
  createdAt: string;
  completed: number;
};

const db = SQLite.openDatabaseSync('myapp.db');

export const initDB = async () => {
  try {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL
      );
    `);
    console.log("Users table created successfully");
  } catch (err) {
    console.log("Error creating table:", err);
  }
};

export const insertUser = async (username: string, email: string, password: string) => {
  try {
    const statement = await db.prepareAsync(
      `INSERT INTO users (username, email, password) VALUES (?, ?, ?);`
    );
    await statement.executeAsync([username, email, password]);
    await statement.finalizeAsync();
    console.log("User inserted successfully");
    return true;
  } catch (err) {
    console.log("Error inserting user:", err);
    return false;
  }
};

export const getUserByEmailAndPassword = async (
  email: string,
  password: string
): Promise<User | null> => {
  try {
    const statement = await db.prepareAsync(
      `SELECT * FROM users WHERE email = ? AND password = ?;`
    );
    const result = await statement.executeAsync([email, password]);
    const rows = await result.getAllAsync();
    await statement.finalizeAsync();

    if (rows.length > 0) {
      return rows[0] as User;
    } else {
      return null;
    }
  } catch (err) {
    console.log("Error getting user:", err);
    return null;
  }
};

export const initNotesTable = async () => {
  try {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS notes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        createdAt TEXT NOT NULL
      );
    `);
    console.log("Notes table created successfully");
  } catch (err) {
    console.log("Error creating notes table:", err);
  }
};

export const insertNote = async (title: string, content: string) => {
  try {
    const statement = await db.prepareAsync(
      `INSERT INTO notes (title, content, createdAt) VALUES (?, ?, ?);`
    );
    await statement.executeAsync([title, content, new Date().toISOString()]);
    await statement.finalizeAsync();
    console.log("Note inserted successfully");
    return true;
  } catch (err) {
    console.log("Error inserting note:", err);
    return false;
  }
};

export const getNotes = async (): Promise<Note[]> => {
  try {
    const statement = await db.prepareAsync(`SELECT * FROM notes ORDER BY createdAt DESC;`);
    const result = await statement.executeAsync();
    const rows = await result.getAllAsync();
    await statement.finalizeAsync();
    return rows as Note[];
  } catch (err) {
    console.log("Error fetching notes:", err);
    return [];
  }
};

export const getNoteById = async (id: number): Promise<Note | null> => {
  try {
    const statement = await db.prepareAsync(`SELECT * FROM notes WHERE id = ?;`);
    const result = await statement.executeAsync([id]);
    const rows = await result.getAllAsync();
    await statement.finalizeAsync();
    return rows.length > 0 ? (rows[0] as Note) : null;
  } catch (err) {
    console.log("Error fetching note:", err);
    return null;
  }
};

export const initTasksTable = async () => {
  try {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        createdAt TEXT NOT NULL,
        completed INTEGER DEFAULT 0
      );
    `);
    console.log("Tasks table created successfully");
  } catch (err) {
    console.log("Error creating tasks table:", err);
  }
};

export const insertTask = async (title: string, description: string) => {
  try {
    const statement = await db.prepareAsync(
      `INSERT INTO tasks (title, description, createdAt, completed) VALUES (?, ?, ?, 0);`
    );
    await statement.executeAsync([title, description, new Date().toISOString()]);
    await statement.finalizeAsync();
    console.log("Task inserted successfully");
    return true;
  } catch (err) {
    console.log("Error inserting task:", err);
    return false;
  }
};

export const getTasks = async (): Promise<Task[]> => {
  try {
    const statement = await db.prepareAsync(`SELECT * FROM tasks ORDER BY createdAt DESC;`);
    const result = await statement.executeAsync();
    const rows = await result.getAllAsync();
    await statement.finalizeAsync();
    return rows as Task[];
  } catch (err) {
    console.log("Error fetching tasks:", err);
    return [];
  }
};

export const getTaskById = async (id: number): Promise<Task | null> => {
  try {
    const statement = await db.prepareAsync(`SELECT * FROM tasks WHERE id = ?;`);
    const result = await statement.executeAsync([id]);
    const rows = await result.getAllAsync();
    await statement.finalizeAsync();
    return rows.length > 0 ? (rows[0] as Task) : null;
  } catch (err) {
    console.log("Error fetching task:", err);
    return null;
  }
};

export const toggleTaskCompleted = async (id: number, completed: number) => {
  try {
    const statement = await db.prepareAsync(`UPDATE tasks SET completed = ? WHERE id = ?;`);
    await statement.executeAsync([completed, id]);
    await statement.finalizeAsync();
    console.log("Task updated successfully");
  } catch (err) {
    console.log("Error updating task:", err);
  }
};


export default db;
