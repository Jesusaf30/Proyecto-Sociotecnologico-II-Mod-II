import React from 'react';
import { BookOpen, Users, TrendingUp, DollarSign, Calendar, Award } from 'lucide-react';
import { useCourses } from '../../hooks/useCourses';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function Dashboard() {
  const { courses, categories, registrationStats, loading } = useCourses();

  if (loading) {
    return <LoadingSpinner size="lg" className="py-20" />;
  }

  const totalStudents = courses.reduce((sum, course) => sum + course.current_students, 0);
  const totalRegistrations = Object.values(registrationStats).reduce((sum, count) => sum + count, 0);
  const totalRevenue = courses.reduce((sum, course) => sum + (course.price * course.current_students), 0);
  const activeCourses = courses.filter(course => course.is_active).length;
  const averageEnrollment = totalStudents / courses.length || 0;

  const stats = [
    {
      name: 'Cursos Activos',
      value: activeCourses,
      icon: BookOpen,
      color: 'bg-primary-500',
      bgColor: 'bg-primary-50',
      textColor: 'text-primary-600'
    },
    {
      name: 'Estudiantes Inscritos',
      value: totalRegistrations || totalStudents,
      icon: Users,
      color: 'bg-secondary-500',
      bgColor: 'bg-secondary-50',
      textColor: 'text-secondary-600'
    },
    {
      name: 'Ingresos Totales',
      value: `$${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: 'bg-accent-500',
      bgColor: 'bg-accent-50',
      textColor: 'text-accent-600'
    },
    {
      name: 'Promedio de Inscripción',
      value: `${Math.round(averageEnrollment)}%`,
      icon: TrendingUp,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    }
  ];

  const recentCourses = courses
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5);

  const upcomingCourses = courses
    .filter(course => new Date(course.start_date) > new Date())
    .sort((a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Panel de Control</h1>
        <p className="text-gray-600 mt-2">
          Resumen general del sistema de gestión de cursos
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center">
              <div className={`${stat.bgColor} p-3 rounded-lg`}>
                <stat.icon className={`h-6 w-6 ${stat.textColor}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Courses */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              <BookOpen className="h-5 w-5 mr-2 text-primary-600" />
              Cursos Recientes
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentCourses.map((course) => (
                <div key={course.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-900">{course.title}</h3>
                    <p className="text-sm text-gray-600">{course.instructor}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">{course.current_students}/{course.max_students} estudiantes</p>
                    <p className="text-sm font-medium text-secondary-600">${course.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Courses */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-accent-600" />
              Próximos Cursos
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {upcomingCourses.length > 0 ? (
                upcomingCourses.map((course) => (
                  <div key={course.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h3 className="font-medium text-gray-900">{course.title}</h3>
                      <p className="text-sm text-gray-600">
                        Inicia: {new Date(course.start_date).toLocaleDateString('es-ES')}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2">
                        <span className={`inline-block w-2 h-2 rounded-full ${
                          course.current_students >= course.max_students ? 'bg-red-500' :
                          course.current_students >= course.max_students * 0.8 ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}></span>
                        <span className="text-sm text-gray-600">
                          {Math.round((course.current_students / course.max_students) * 100)}% ocupado
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-8">No hay cursos próximos programados</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Categories Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 flex items-center">
            <Award className="h-5 w-5 mr-2 text-secondary-600" />
            Categorías de Cursos
          </h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((category) => {
              const categoryCoursesCount = courses.filter(course => course.category_id === category.id).length;
              return (
                <div key={category.id} className="flex items-center p-4 bg-gray-50 rounded-lg">
                  <div 
                    className="w-4 h-4 rounded-full mr-3"
                    style={{ backgroundColor: category.color }}
                  ></div>
                  <div>
                    <h3 className="font-medium text-gray-900">{category.name}</h3>
                    <p className="text-sm text-gray-600">{categoryCoursesCount} cursos</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}