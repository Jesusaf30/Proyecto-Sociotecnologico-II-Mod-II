# ICAM Backend API

Backend API para el sistema de gestión de cursos del Instituto de Capacitación Municipal (ICAM).

## 🚀 Características

- **Express.js** - Framework web rápido y minimalista
- **MySQL2** - Conexión a base de datos MySQL
- **Validación** - Validación robusta de datos con express-validator
- **Seguridad** - Helmet, CORS y rate limiting
- **Rate Limiting** - Protección contra spam y ataques
- **Logging** - Sistema de logs para debugging

## 📋 Requisitos

- Node.js 18+ 
- MySQL 8.0+
- Base de datos `Cursos_ICAM` configurada

## 🛠️ Instalación

1. **Instalar dependencias:**
```bash
cd backend
npm install
```

2. **Configurar variables de entorno:**
```bash
cp .env.example .env
```

3. **Editar `.env` con tus credenciales:**
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=Cursos_ICAM
DB_PORT=3306
PORT=3001
FRONTEND_URL=http://localhost:5173
```

4. **Iniciar el servidor:**
```bash
# Desarrollo
npm run dev

# Producción
npm start
```

## 📡 Endpoints de la API

### Salud del Servidor
- `GET /api/health` - Estado del servidor
- `GET /api/db-test` - Prueba de conexión a BD

### Registros de Estudiantes
- `POST /api/registrations/courses/:courseId/register` - Registrar estudiante
- `GET /api/registrations/courses/:courseId/students` - Obtener estudiantes por curso
- `GET /api/registrations/stats` - Estadísticas de inscripciones
- `DELETE /api/registrations/courses/:courseId/students/:studentId` - Eliminar estudiante

## 🔒 Seguridad

- **Rate Limiting**: 5 registros por IP cada 15 minutos
- **Helmet**: Headers de seguridad HTTP
- **CORS**: Configurado para frontend específico
- **Validación**: Validación exhaustiva de todos los campos

## 📊 Mapeo de Cursos

| ID Curso | Tabla BD | Curso |
|----------|----------|-------|
| 1 | administracion | Gestión Municipal Avanzada |
| 2 | finanzas | Finanzas Públicas |
| 3 | liderazgo | Liderazgo en el Sector Público |
| 4 | python | Curso de Python |
| 5 | turismo | Orientación al Turismo |

## 🧪 Pruebas

```bash
# Probar conexión
curl http://localhost:3001/api/health

# Probar base de datos
curl http://localhost:3001/api/db-test

# Obtener estadísticas
curl http://localhost:3001/api/registrations/stats
```

## 📝 Logs

El servidor registra automáticamente:
- Todas las requests HTTP
- Errores de conexión a BD
- Errores de validación
- Estado de inicio del servidor

## 🚨 Solución de Problemas

### Error de conexión a MySQL
1. Verificar que MySQL esté ejecutándose
2. Confirmar credenciales en `.env`
3. Verificar que la BD `Cursos_ICAM` exista
4. Comprobar permisos del usuario MySQL

### Error de CORS
1. Verificar `FRONTEND_URL` en `.env`
2. Confirmar que el frontend esté en el puerto correcto

### Rate Limiting
- Si recibes error 429, espera 15 minutos o reinicia el servidor