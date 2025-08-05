import { body } from 'express-validator';

// Validaciones para el registro de estudiantes
export const validateStudentRegistration = [
  body('nombres')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Los nombres deben tener entre 2 y 100 caracteres')
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)
    .withMessage('Los nombres solo pueden contener letras y espacios'),

  body('apellidos')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Los apellidos deben tener entre 2 y 100 caracteres')
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)
    .withMessage('Los apellidos solo pueden contener letras y espacios'),

  body('cedula_de_identidad')
    .trim()
    .isLength({ min: 7, max: 20 })
    .withMessage('La cédula debe tener entre 7 y 20 caracteres')
    .matches(/^[VEJPGvejpg]-?\d{6,8}$/)
    .withMessage('Formato de cédula inválido (Ej: V-12345678)'),

  body('fecha_de_nacimiento')
    .isDate()
    .withMessage('Fecha de nacimiento inválida')
    .custom((value) => {
      const birthDate = new Date(value);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      
      if (age < 16 || age > 100) {
        throw new Error('La edad debe estar entre 16 y 100 años');
      }
      return true;
    }),

  body('email')
    .trim()
    .isEmail()
    .withMessage('Email inválido')
    .isLength({ max: 100 })
    .withMessage('El email no puede exceder 100 caracteres')
    .normalizeEmail(),

  body('telefono')
    .trim()
    .isLength({ min: 10, max: 20 })
    .withMessage('El teléfono debe tener entre 10 y 20 caracteres')
    .matches(/^[\+]?[0-9\s\-\(\)]+$/)
    .withMessage('Formato de teléfono inválido'),

  body('direccion')
    .trim()
    .isLength({ min: 10, max: 255 })
    .withMessage('La dirección debe tener entre 10 y 255 caracteres'),

  body('ciudad')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('La ciudad debe tener entre 2 y 100 caracteres')
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)
    .withMessage('La ciudad solo puede contener letras y espacios'),

  body('estado')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('El estado debe tener entre 2 y 100 caracteres'),

  body('nivel_de_educacion')
    .trim()
    .isIn(['Bachillerato', 'Técnico Superior', 'Universitario', 'Postgrado'])
    .withMessage('Nivel de educación inválido'),

  body('ocupacion_actual')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('La ocupación debe tener entre 2 y 100 caracteres'),

  body('institucion_empresa')
    .optional()
    .trim()
    .isLength({ max: 255 })
    .withMessage('La institución/empresa no puede exceder 255 caracteres'),

  body('interes_curso')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('El interés en el curso debe tener entre 10 y 1000 caracteres'),

  body('que_esperas_aprender')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Las expectativas no pueden exceder 1000 caracteres')
];