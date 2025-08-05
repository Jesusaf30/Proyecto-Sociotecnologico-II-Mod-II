import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  Users, 
  User, 
  MapPin, 
  CheckCircle, 
  ArrowLeft,
  Phone,
  Mail,
  FileText
} from 'lucide-react';
import { useCourses } from '../hooks/useCourses';
import LoadingSpinner from '../components/LoadingSpinner';
import RegistrationForm from '../components/RegistrationForm';

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const { courses, categories, loading } = useCourses();
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);

  if (loading) {
    return <LoadingSpinner size="lg" className="min-h-screen" />;
  }

  const course = courses.find(c => c.id === id);
  const category = course ? categories.find(cat => cat.id === course.category_id) : null;

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Curso no encontrado</h1>
          <Link 
            to="/courses"
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            ← Volver al catálogo
          </Link>
        </div>
      </div>
    );
  }

  const availableSpots = course.max_students - course.current_students;
  const isAlmostFull = availableSpots <= 5;
  const isFull = availableSpots <= 0;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatPrice = (price: number) => {
    if (price === 0) {
      return 'GRATUITO';
    }
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link 
            to="/courses"
            className="flex items-center text-primary-600 hover:text-primary-700 font-medium mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver al catálogo
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Course Header */}
            <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  {category && (
                    <span 
                      className="inline-block px-3 py-1 rounded-full text-white text-sm font-medium mb-4"
                      style={{ backgroundColor: category.color }}
                    >
                      {category.name}
                    </span>
                  )}
                  <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                    {course.title}
                  </h1>
                  <p className="text-xl text-gray-600 mb-6">
                    {course.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="flex items-center text-gray-700">
                  <User className="h-5 w-5 mr-3 text-primary-500" />
                  <div>
                    <p className="font-medium">Instructor</p>
                    <p className="text-gray-600">{course.instructor}</p>
                  </div>
                </div>
                
                <div className="flex items-center text-gray-700">
                  <Clock className="h-5 w-5 mr-3 text-primary-500" />
                  <div>
                    <p className="font-medium">Duración</p>
                    <p className="text-gray-600">{course.duration}</p>
                  </div>
                </div>
                
                <div className="flex items-center text-gray-700">
                  <Calendar className="h-5 w-5 mr-3 text-primary-500" />
                  <div>
                    <p className="font-medium">Fechas</p>
                    <p className="text-gray-600">
                      {formatDate(course.start_date)} - {formatDate(course.end_date)}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center text-gray-700">
                  <MapPin className="h-5 w-5 mr-3 text-primary-500" />
                  <div>
                    <p className="font-medium">Horario</p>
                    <p className="text-gray-600">{course.schedule}</p>
                  </div>
                </div>
              </div>

              <img 
                src={course.image_url || 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800'}
                alt={course.title}
                className="w-full h-64 object-cover rounded-lg mb-8"
              />
            </div>

            {/* Course Description */}
            <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Descripción del Curso</h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed">
                  {course.long_description || course.description}
                </p>
              </div>
            </div>

            {/* Course Benefits */}
            <div className="bg-white rounded-xl shadow-sm p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">¿Qué obtendrás?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  'Certificado oficial de ICAM',
                  'Conocimientos especializados',
                  'Networking profesional',
                  'Materiales de estudio',
                  'Seguimiento personalizado',
                  'Acceso a recursos digitales'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Registration Card */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6 sticky top-8">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {formatPrice(course.price)}
                </div>
                {course.price === 0 && (
                  <p className="text-green-600 font-medium">¡Curso completamente gratuito!</p>
                )}
              </div>

              {/* Availability */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Cupos disponibles</span>
                  <span className="text-sm font-medium text-gray-900">
                    {availableSpots} de {course.max_students}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isFull ? 'bg-red-500' : 
                      isAlmostFull ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ 
                      width: `${(course.current_students / course.max_students) * 100}%` 
                    }}
                  ></div>
                </div>
                {isFull && (
                  <p className="text-red-600 text-sm mt-2 font-medium">
                    Cupos agotados
                  </p>
                )}
                {!isFull && isAlmostFull && (
                  <p className="text-yellow-600 text-sm mt-2 font-medium">
                    ¡Últimos cupos disponibles!
                  </p>
                )}
              </div>

              {/* Registration Button */}
              <button
                onClick={() => setShowRegistrationForm(true)}
                disabled={isFull}
                className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors ${
                  isFull 
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                {isFull ? 'Cupos Agotados' : 'Inscribirse Ahora'}
              </button>

              <div className="mt-4 text-center">
                <p className="text-xs text-gray-500">
                  Al inscribirte aceptas nuestros términos y condiciones
                </p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                ¿Necesitas más información?
              </h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Phone className="h-4 w-4 text-primary-500 mr-3" />
                  <span className="text-sm text-gray-700">+58 (281) 265-6478</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-4 w-4 text-primary-500 mr-3" />
                  <span className="text-sm text-gray-700">icamcapacitación2019@gmail.com</span>
                </div>
                <div className="flex items-start">
                  <MapPin className="h-4 w-4 text-primary-500 mr-3 mt-1" />
                  <span className="text-sm text-gray-700">
                    Urbanización Gulf Carretera 23 con Avenida 5, Edificio ICAM,
                    Puerto La Cruz, Edo. Anzoátegui
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Registration Form Modal */}
      {showRegistrationForm && (
        <RegistrationForm
          course={course}
          onClose={() => setShowRegistrationForm(false)}
        />
      )}
    </div>
  );
}