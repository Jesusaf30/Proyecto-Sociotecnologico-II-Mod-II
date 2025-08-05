import express from 'express';
import {
  registerStudent,
  getStudentsByCourse,
  getRegistrationStats,
  deleteStudent
} from '../controllers/registrationController.js';
import { validateStudentRegistration } from '../middleware/validation.js';
import { registrationLimiter } from '../middleware/security.js';

const router = express.Router();

// Rutas para registros de estudiantes
router.post('/courses/:courseId/register', 
  registrationLimiter,
  validateStudentRegistration,
  registerStudent
);

router.get('/courses/:courseId/students', getStudentsByCourse);

router.get('/stats', getRegistrationStats);

router.delete('/courses/:courseId/students/:studentId', deleteStudent);

export default router;