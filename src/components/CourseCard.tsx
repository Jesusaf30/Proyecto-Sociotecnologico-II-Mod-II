import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Users, DollarSign, User } from 'lucide-react';
import { Database } from '../lib/supabase';

type Course = Database['public']['Tables']['courses']['Row'];
type Category = Database['public']['Tables']['categories']['Row'];

interface CourseCardProps {
  course: Course;
  category?: Category;
}

export default function CourseCard({ course, category }: CourseCardProps) {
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
    <Link 
      to={`/courses/${course.id}`}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:-translate-y-1 block"
    >
      <div className="relative">
        <img 
          src={course.image_url || 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800'}
          alt={course.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {category && (
          <div 
            className="absolute top-4 left-4 px-3 py-1 rounded-full text-white text-xs font-medium"
            style={{ backgroundColor: category.color }}
          >
            {category.name}
          </div>
        )}
        {isFull && (
          <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-medium">
            Cupos Agotados
          </div>
        )}
        {!isFull && isAlmostFull && (
          <div className="absolute top-4 right-4 bg-accent-500 text-white px-3 py-1 rounded-full text-xs font-medium">
            Últimos Cupos
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
          {course.title}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-2">
          {course.description}
        </p>

        <div className="space-y-3 mb-4">
          <div className="flex items-center text-sm text-gray-500">
            <User className="h-4 w-4 mr-2 text-primary-500" />
            <span>{course.instructor}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-500">
            <Calendar className="h-4 w-4 mr-2 text-primary-500" />
            <span>{formatDate(course.start_date)} - {formatDate(course.end_date)}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-500">
            <Clock className="h-4 w-4 mr-2 text-primary-500" />
            <span>{course.duration} • {course.schedule}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-500">
            <Users className="h-4 w-4 mr-2 text-primary-500" />
            <span>{availableSpots} cupos disponibles de {course.max_students}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div className="flex items-center">
            {course.price === 0 ? (
              <span className="text-2xl font-bold text-green-600 bg-green-100 px-3 py-1 rounded-full">
                {formatPrice(course.price)}
              </span>
            ) : (
              <>
                <DollarSign className="h-5 w-5 text-secondary-600 mr-1" />
                <span className="text-2xl font-bold text-secondary-600">
                  {formatPrice(course.price)}
                </span>
              </>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="w-full bg-gray-200 rounded-full h-2 min-w-16">
              <div 
                className="bg-secondary-500 h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: `${(course.current_students / course.max_students) * 100}%` 
                }}
              ></div>
            </div>
            <span className="text-xs text-gray-500 whitespace-nowrap">
              {Math.round((course.current_students / course.max_students) * 100)}%
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}