import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

// Configuración de la base de datos
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'Cursos_ICAM',
  port: parseInt(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  acquireTimeout: 60000,
  timeout: 60000,
  reconnect: true
};

// Crear pool de conexiones
const pool = mysql.createPool(dbConfig);

// Función para probar la conexión
export const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Conexión a MySQL establecida correctamente');
    await connection.ping();
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Error de conexión a MySQL:', error.message);
    return false;
  }
};

// Mapeo de cursos a tablas de la base de datos
export const courseTableMap = {
  '1': 'administracion',  // Gestión Municipal Avanzada
  '2': 'finanzas',        // Finanzas Públicas
  '3': 'liderazgo',       // Liderazgo en el Sector Público
  '4': 'python',          // Curso de Python
  '5': 'turismo'          // Orientación al Turismo
};

// Función para obtener el nombre de la tabla según el curso
export const getTableNameByCourseId = (courseId) => {
  return courseTableMap[courseId] || 'administracion';
};

export default pool;