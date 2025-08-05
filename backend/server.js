import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { testConnection } from './config/database.js';
import { helmetConfig, generalLimiter } from './middleware/security.js';
import registrationRoutes from './routes/registrations.js';

// Cargar variables de entorno
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware de seguridad
app.use(helmetConfig);
app.use(generalLimiter);

// Configuración de CORS
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Middleware para parsing JSON
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Middleware de logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Rutas de la API
app.use('/api/registrations', registrationRoutes);

// Ruta de salud del servidor
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'ICAM Backend API funcionando correctamente',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Ruta de prueba de conexión a la base de datos
app.get('/api/db-test', async (req, res) => {
  const isConnected = await testConnection();
  res.json({
    success: isConnected,
    message: isConnected ? 'Conexión a la base de datos exitosa' : 'Error de conexión a la base de datos'
  });
});

// Manejo de rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

// Manejo global de errores
app.use((error, req, res, next) => {
  console.error('Error no manejado:', error);
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor'
  });
});

// Iniciar servidor
const startServer = async () => {
  try {
    // Probar conexión a la base de datos
    const dbConnected = await testConnection();
    
    if (!dbConnected) {
      console.warn('⚠️  Advertencia: No se pudo conectar a la base de datos');
      console.warn('⚠️  El servidor iniciará pero las funciones de BD no estarán disponibles');
    }

    app.listen(PORT, () => {
      console.log('🚀 ========================================');
      console.log(`🚀 ICAM Backend API iniciado exitosamente`);
      console.log(`🚀 Puerto: ${PORT}`);
      console.log(`🚀 Entorno: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🚀 URL: http://localhost:${PORT}`);
      console.log('🚀 ========================================');
      console.log('📋 Rutas disponibles:');
      console.log('📋 GET  /api/health - Estado del servidor');
      console.log('📋 GET  /api/db-test - Prueba de conexión BD');
      console.log('📋 POST /api/registrations/courses/:id/register - Registrar estudiante');
      console.log('📋 GET  /api/registrations/courses/:id/students - Obtener estudiantes');
      console.log('📋 GET  /api/registrations/stats - Estadísticas');
      console.log('🚀 ========================================');
    });

  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

// Manejo de cierre graceful
process.on('SIGTERM', () => {
  console.log('🛑 Cerrando servidor...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('🛑 Cerrando servidor...');
  process.exit(0);
});

startServer();