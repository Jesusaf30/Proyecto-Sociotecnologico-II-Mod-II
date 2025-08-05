import mysql from 'mysql2/promise';

// Configuración de la base de datos
const dbConfig = {
  host: import.meta.env.VITE_DB_HOST || 'localhost',
  user: import.meta.env.VITE_DB_USER || 'root',
  password: import.meta.env.VITE_DB_PASSWORD || '',
  database: import.meta.env.VITE_DB_NAME || 'Cursos_ICAM',
  port: parseInt(import.meta.env.VITE_DB_PORT || '3306'),
  ssl: false
};

// Crear pool de conexiones
const pool = mysql.createPool({
  ...dbConfig,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Tipos de datos para las inscripciones
export interface StudentRegistration {
  id?: number;
  nombres: string;
  apellidos: string;
  cedula_de_identidad: string;
  fecha_de_nacimiento: string;
  email: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  estado: string;
  nivel_de_educacion: string;
  ocupacion_actual: string;
  institucion_empresa: string;
  interes_curso: string;
  que_esperas_aprender: string;
}

// Mapeo de cursos a tablas de la base de datos
const courseTableMap: { [key: string]: string } = {
  '1': 'administracion',  // Gestión Municipal Avanzada
  '2': 'finanzas',        // Finanzas Públicas
  '3': 'liderazgo',       // Liderazgo en el Sector Público
  '4': 'python',          // Curso de Python
  '5': 'turismo'          // Orientación al Turismo
};

// Función para obtener el nombre de la tabla según el curso
export const getTableNameByCourseId = (courseId: string): string => {
  return courseTableMap[courseId] || 'administracion';
};

// Función para registrar un estudiante en un curso específico
export const registerStudentToCourse = async (
  courseId: string, 
  studentData: Omit<StudentRegistration, 'id'>
): Promise<{ success: boolean; message: string; id?: number }> => {
  try {
    const tableName = getTableNameByCourseId(courseId);
    
    // Verificar si el estudiante ya está registrado (por cédula o email)
    const [existingRows] = await pool.execute(
      `SELECT id FROM ${tableName} WHERE cedula_de_identidad = ? OR email = ?`,
      [studentData.cedula_de_identidad, studentData.email]
    );

    if (Array.isArray(existingRows) && existingRows.length > 0) {
      return {
        success: false,
        message: 'Ya existe un registro con esta cédula o email en este curso'
      };
    }

    // Insertar nuevo registro
    const [result] = await pool.execute(
      `INSERT INTO ${tableName} (
        nombres, apellidos, cedula_de_identidad, fecha_de_nacimiento,
        email, telefono, direccion, ciudad, estado,
        nivel_de_educacion, ocupacion_actual, institucion_empresa,
        interes_curso, que_esperas_aprender
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        studentData.nombres,
        studentData.apellidos,
        studentData.cedula_de_identidad,
        studentData.fecha_de_nacimiento,
        studentData.email,
        studentData.telefono,
        studentData.direccion,
        studentData.ciudad,
        studentData.estado,
        studentData.nivel_de_educacion,
        studentData.ocupacion_actual,
        studentData.institucion_empresa,
        studentData.interes_curso,
        studentData.que_esperas_aprender
      ]
    );

    const insertResult = result as mysql.ResultSetHeader;

    return {
      success: true,
      message: 'Registro exitoso',
      id: insertResult.insertId
    };

  } catch (error) {
    console.error('Error al registrar estudiante:', error);
    
    if (error instanceof Error) {
      // Manejar errores específicos de MySQL
      if (error.message.includes('Duplicate entry')) {
        return {
          success: false,
          message: 'Ya existe un registro con esta cédula o email'
        };
      }
    }

    return {
      success: false,
      message: 'Error interno del servidor. Inténtalo de nuevo.'
    };
  }
};

// Función para obtener todos los registros de un curso
export const getStudentsByCourse = async (courseId: string): Promise<StudentRegistration[]> => {
  try {
    const tableName = getTableNameByCourseId(courseId);
    
    const [rows] = await pool.execute(
      `SELECT * FROM ${tableName} ORDER BY id DESC`
    );

    return rows as StudentRegistration[];
  } catch (error) {
    console.error('Error al obtener estudiantes:', error);
    return [];
  }
};

// Función para obtener estadísticas de inscripciones
export const getRegistrationStats = async (): Promise<{
  [courseName: string]: number;
}> => {
  try {
    const stats: { [courseName: string]: number } = {};
    
    for (const [courseId, tableName] of Object.entries(courseTableMap)) {
      const [rows] = await pool.execute(`SELECT COUNT(*) as count FROM ${tableName}`);
      const result = rows as Array<{ count: number }>;
      stats[tableName] = result[0]?.count || 0;
    }

    return stats;
  } catch (error) {
    console.error('Error al obtener estadísticas:', error);
    return {};
  }
};

// Función para probar la conexión
export const testConnection = async (): Promise<boolean> => {
  try {
    const connection = await pool.getConnection();
    await connection.ping();
    connection.release();
    return true;
  } catch (error) {
    console.error('Error de conexión a la base de datos:', error);
    return false;
  }
};

// Exportar el pool para uso directo si es necesario
export { pool };