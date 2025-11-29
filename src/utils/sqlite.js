import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('ecommerce.db');

export default db;
