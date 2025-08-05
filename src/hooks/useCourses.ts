import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Database } from '../lib/supabase';

type Course = Database['public']['Tables']['courses']['Row'];
type Category = Database['public']['Tables']['categories']['Row'];

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Check if Supabase is properly configured
const isSupabaseConfigured = () => {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  return supabaseUrl && supabaseAnonKey && 
         !supabaseUrl.includes('placeholder') && 
         !supabaseAnonKey.includes('placeholder');
};

// Mock data for when Supabase is not configured
const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Gestión Municipal Avanzada',
    description: 'Curso completo sobre administración y gestión de recursos municipales',
    long_description: 'Este curso proporciona las herramientas necesarias para una gestión municipal eficiente, cubriendo aspectos como planificación urbana, administración de recursos y liderazgo público.',
    instructor: 'Dr. María González',
    duration: '8 semanas',
    schedule: 'Lunes a Viernes 9:00-11:00',
    start_date: '2025-02-15',
    end_date: '2025-04-10',
    max_students: 25,
    current_students: 18,
    price: 0,
    category_id: '1',
    image_url: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800',
    is_active: true,
    created_at: '2025-01-01T00:00:00Z',
    updated_at: '2025-01-01T00:00:00Z'
  },
  {
    id: '2',
    title: 'Finanzas Públicas',
    description: 'Manejo eficiente de presupuestos y recursos financieros municipales',
    long_description: 'Aprende a gestionar presupuestos municipales, controlar gastos y optimizar recursos financieros para el desarrollo local.',
    instructor: 'Lic. Carlos Rodríguez',
    duration: '6 semanas',
    schedule: 'Martes y Jueves 14:00-16:00',
    start_date: '2025-02-20',
    end_date: '2025-04-03',
    max_students: 20,
    current_students: 15,
    price: 0,
    category_id: '2',
    image_url: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800',
    is_active: true,
    created_at: '2025-01-02T00:00:00Z',
    updated_at: '2025-01-02T00:00:00Z'
  },
  {
    id: '3',
    title: 'Liderazgo en el Sector Público',
    description: 'Desarrollo de habilidades de liderazgo para funcionarios municipales',
    long_description: 'Fortalece tus habilidades de liderazgo y comunicación para liderar equipos efectivos en el sector público municipal.',
    instructor: 'Dra. Ana Martínez',
    duration: '4 semanas',
    schedule: 'Sábados 9:00-13:00',
    start_date: '2025-03-01',
    end_date: '2025-03-22',
    max_students: 30,
    current_students: 22,
    price: 0,
    category_id: '3',
    image_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
    is_active: true,
    created_at: '2025-01-03T00:00:00Z',
    updated_at: '2025-01-03T00:00:00Z'
  },
  {
    id: '4',
    title: 'Curso de Python',
    description: 'Aprende programación en Python desde cero hasta nivel intermedio',
    long_description: 'Curso completo de programación en Python que cubre desde conceptos básicos hasta programación orientada a objetos, manejo de datos y desarrollo de aplicaciones prácticas.',
    instructor: 'Lic. José Luis Silvera',
    duration: '10 semanas',
    schedule: 'Lunes y Miércoles 18:00-20:00',
    start_date: '2025-02-10',
    end_date: '2025-04-21',
    max_students: 25,
    current_students: 12,
    price: 0,
    category_id: '4',
    image_url: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
    is_active: true,
    created_at: '2025-01-04T00:00:00Z',
    updated_at: '2025-01-04T00:00:00Z'
  },
  {
    id: '5',
    title: 'Orientación al Turismo',
    description: 'Fundamentos del turismo y desarrollo de competencias en el sector turístico',
    long_description: 'Curso orientado al desarrollo de habilidades en el sector turístico, incluyendo atención al cliente, conocimiento del patrimonio local, y gestión de servicios turísticos.',
    instructor: 'Maestro Técnico Productivo (MTP) Erika Ramírez',
    duration: '6 semanas',
    schedule: 'Martes y Jueves 16:00-18:00',
    start_date: '2025-02-25',
    end_date: '2025-04-08',
    max_students: 20,
    current_students: 8,
    price: 0,
    category_id: '5',
    image_url: 'https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg?auto=compress&cs=tinysrgb&w=800',
    is_active: true,
    created_at: '2025-01-05T00:00:00Z',
    updated_at: '2025-01-05T00:00:00Z'
  }
];

const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Administración',
    description: 'Cursos de administración municipal',
    color: '#3b82f6',
    created_at: '2025-01-01T00:00:00Z',
    updated_at: '2025-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Finanzas',
    description: 'Gestión financiera y presupuestaria',
    color: '#10b981',
    created_at: '2025-01-01T00:00:00Z',
    updated_at: '2025-01-01T00:00:00Z'
  },
  {
    id: '3',
    name: 'Liderazgo',
    description: 'Desarrollo de habilidades directivas',
    color: '#f97316',
    created_at: '2025-01-01T00:00:00Z',
    updated_at: '2025-01-01T00:00:00Z'
  },
  {
    id: '4',
    name: 'Tecnología',
    description: 'Cursos de programación y tecnología',
    color: '#8b5cf6',
    created_at: '2025-01-01T00:00:00Z',
    updated_at: '2025-01-01T00:00:00Z'
  },
  {
    id: '5',
    name: 'Turismo',
    description: 'Formación en el sector turístico',
    color: '#06b6d4',
    created_at: '2025-01-01T00:00:00Z',
    updated_at: '2025-01-01T00:00:00Z'
  }
];

export function useCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [registrationStats, setRegistrationStats] = useState<{ [key: string]: number }>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCourses = async () => {
    try {
      if (!isSupabaseConfigured()) {
        // Use mock data when Supabase is not configured
        setCourses(mockCourses);
        return;
      }

      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCourses(data || []);
    } catch (err) {
      if (!isSupabaseConfigured()) {
        // Fallback to mock data on error when not configured
        setCourses(mockCourses);
      } else {
        setError(err instanceof Error ? err.message : 'Error fetching courses');
      }
    }
  };

  const fetchCategories = async () => {
    try {
      if (!isSupabaseConfigured()) {
        // Use mock data when Supabase is not configured
        setCategories(mockCategories);
        return;
      }

      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name');

      if (error) throw error;
      setCategories(data || []);
    } catch (err) {
      if (!isSupabaseConfigured()) {
        // Fallback to mock data on error when not configured
        setCategories(mockCategories);
      } else {
        setError(err instanceof Error ? err.message : 'Error fetching categories');
      }
    }
  };

  const fetchRegistrationStats = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/registrations/stats`);
      
      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          // Mapear nombres de tablas a IDs de cursos
          const statsById = {
            '1': result.data.byTable.administracion || 0,
            '2': result.data.byTable.finanzas || 0,
            '3': result.data.byTable.liderazgo || 0,
            '4': result.data.byTable.python || 0,
            '5': result.data.byTable.turismo || 0
          };
          setRegistrationStats(statsById);
        } else {
          // Fallback a datos mock si la API falla
          const mockStats = {
            '1': 18, '2': 15, '3': 22, '4': 12, '5': 8
          };
          setRegistrationStats(mockStats);
        }
      } else {
        // Fallback a datos mock si no hay conexión
        const mockStats = {
          '1': 18, '2': 15, '3': 22, '4': 12, '5': 8
        };
        setRegistrationStats(mockStats);
      }
    } catch (err) {
      // Fallback a datos mock en caso de error
      const mockStats = {
        '1': 18, '2': 15, '3': 22, '4': 12, '5': 8
      };
      setRegistrationStats(mockStats);
    }
  };

  const addCourse = async (course: Database['public']['Tables']['courses']['Insert']) => {
    try {
      if (!isSupabaseConfigured()) {
        throw new Error('Supabase no está configurado. Conecta tu base de datos para usar esta funcionalidad.');
      }

      const { data, error } = await supabase
        .from('courses')
        .insert([course])
        .select()
        .single();

      if (error) throw error;
      setCourses(prev => [data, ...prev]);
      return data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error adding course');
    }
  };

  const updateCourse = async (id: string, updates: Database['public']['Tables']['courses']['Update']) => {
    try {
      if (!isSupabaseConfigured()) {
        throw new Error('Supabase no está configurado. Conecta tu base de datos para usar esta funcionalidad.');
      }

      const { data, error } = await supabase
        .from('courses')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      setCourses(prev => prev.map(course => course.id === id ? data : course));
      return data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error updating course');
    }
  };

  const deleteCourse = async (id: string) => {
    try {
      if (!isSupabaseConfigured()) {
        throw new Error('Supabase no está configurado. Conecta tu base de datos para usar esta funcionalidad.');
      }

      const { error } = await supabase
        .from('courses')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setCourses(prev => prev.filter(course => course.id !== id));
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error deleting course');
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchCourses(), fetchCategories(), fetchRegistrationStats()]);
      setLoading(false);
    };

    loadData();
  }, []);

  return {
    courses,
    categories,
    registrationStats,
    loading,
    error,
    addCourse,
    updateCourse,
    deleteCourse,
    refetch: () => Promise.all([fetchCourses(), fetchCategories(), fetchRegistrationStats()]),
  };
}