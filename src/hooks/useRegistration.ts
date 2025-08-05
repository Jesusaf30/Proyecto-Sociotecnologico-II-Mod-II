import { useState } from 'react';

interface RegistrationFormData {
  firstName: string;
  lastName: string;
  cedula: string;
  birthDate: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  education: string;
  occupation: string;
  institution: string;
  motivation: string;
  expectations: string;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export function useRegistration() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitRegistration = async (
    courseId: string,
    formData: RegistrationFormData
  ): Promise<{ success: boolean; message: string }> => {
    setLoading(true);
    setError(null);

    try {
      // Transformar datos del formulario al formato esperado por la API
      const apiData = {
        nombres: formData.firstName,
        apellidos: formData.lastName,
        cedula_de_identidad: formData.cedula,
        fecha_de_nacimiento: formData.birthDate,
        email: formData.email,
        telefono: formData.phone,
        direccion: formData.address,
        ciudad: formData.city,
        estado: formData.state,
        nivel_de_educacion: formData.education,
        ocupacion_actual: formData.occupation,
        institucion_empresa: formData.institution || '',
        interes_curso: formData.motivation,
        que_esperas_aprender: formData.expectations || ''
      };

      const response = await fetch(`${API_BASE_URL}/registrations/courses/${courseId}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(apiData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Error al procesar la inscripción');
      }

      return {
        success: true,
        message: result.message || 'Inscripción enviada correctamente'
      };

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error de conexión. Verifica tu conexión e inténtalo de nuevo.';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage
      };
    } finally {
      setLoading(false);
    }
  };

  return {
    submitRegistration,
    loading,
    error,
    clearError: () => setError(null)
  };
}