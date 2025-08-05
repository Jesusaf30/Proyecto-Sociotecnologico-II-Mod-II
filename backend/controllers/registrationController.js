import pool, { getTableNameByCourseId } from '../config/database.js';
import { validationResult } from 'express-validator';

// Registrar estudiante en un curso específico
export const registerStudent = async (req, res) => {
  try {
    // Verificar errores de validación
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Datos inválidos',
        errors: errors.array()
      });
    }

    const { courseId } = req.params;
    const {
      nombres,
      apellidos,
      cedula_de_identidad,
      fecha_de_nacimiento,
      email,
      telefono,
      direccion,
      ciudad,
      estado,
      nivel_de_educacion,
      ocupacion_actual,
      institucion_empresa,
      interes_curso,
      que_esperas_aprender
    } = req.body;

    const tableName = getTableNameByCourseId(courseId);

    // Verificar si el estudiante ya está registrado
    const [existingRows] = await pool.execute(
      `SELECT id FROM ${tableName} WHERE cedula_de_identidad = ? OR email = ?`,
      [cedula_de_identidad, email]
    );

    if (existingRows.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'Ya existe un registro con esta cédula o email en este curso'
      });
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
        nombres,
        apellidos,
        cedula_de_identidad,
        fecha_de_nacimiento,
        email,
        telefono,
        direccion,
        ciudad,
        estado,
        nivel_de_educacion,
        ocupacion_actual,
        institucion_empresa,
        interes_curso,
        que_esperas_aprender
      ]
    );

    res.status(201).json({
      success: true,
      message: 'Registro exitoso. Te contactaremos pronto para confirmar tu inscripción.',
      data: {
        id: result.insertId,
        courseId,
        tableName
      }
    });

  } catch (error) {
    console.error('Error al registrar estudiante:', error);
    
    // Manejar errores específicos de MySQL
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        message: 'Ya existe un registro con esta cédula o email'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error interno del servidor. Inténtalo de nuevo.'
    });
  }
};

// Obtener estudiantes por curso
export const getStudentsByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const tableName = getTableNameByCourseId(courseId);
    
    const [rows] = await pool.execute(
      `SELECT * FROM ${tableName} ORDER BY id DESC`
    );

    res.json({
      success: true,
      data: rows,
      count: rows.length
    });

  } catch (error) {
    console.error('Error al obtener estudiantes:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener los estudiantes'
    });
  }
};

// Obtener estadísticas de inscripciones
export const getRegistrationStats = async (req, res) => {
  try {
    const stats = {};
    const tableNames = ['administracion', 'finanzas', 'liderazgo', 'python', 'turismo'];
    
    for (const tableName of tableNames) {
      const [rows] = await pool.execute(`SELECT COUNT(*) as count FROM ${tableName}`);
      stats[tableName] = rows[0].count;
    }

    // Calcular totales
    const totalRegistrations = Object.values(stats).reduce((sum, count) => sum + count, 0);

    res.json({
      success: true,
      data: {
        byTable: stats,
        total: totalRegistrations
      }
    });

  } catch (error) {
    console.error('Error al obtener estadísticas:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener las estadísticas'
    });
  }
};

// Eliminar registro de estudiante
export const deleteStudent = async (req, res) => {
  try {
    const { courseId, studentId } = req.params;
    const tableName = getTableNameByCourseId(courseId);
    
    const [result] = await pool.execute(
      `DELETE FROM ${tableName} WHERE id = ?`,
      [studentId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Estudiante no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Estudiante eliminado correctamente'
    });

  } catch (error) {
    console.error('Error al eliminar estudiante:', error);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar el estudiante'
    });
  }
};