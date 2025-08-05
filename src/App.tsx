import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import AdminLogin from './pages/admin/AdminLogin';
import Dashboard from './pages/admin/Dashboard';
import CourseManagement from './pages/admin/CourseManagement';
import AdminLayout from './components/admin/AdminLayout';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            {/* Admin Routes - Completely Separate */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={
              <AdminLayout>
                <Dashboard />
              </AdminLayout>
            } />
            <Route path="/admin/courses" element={
              <AdminLayout>
                <CourseManagement />
              </AdminLayout>
            } />
            <Route path="/admin/students" element={
              <AdminLayout>
                <div className="text-center py-20">
                  <h1 className="text-3xl font-bold text-gray-900 mb-4">Gestión de Estudiantes</h1>
                  <p className="text-gray-600">Módulo en desarrollo</p>
                </div>
              </AdminLayout>
            } />
            <Route path="/admin/reports" element={
              <AdminLayout>
                <div className="text-center py-20">
                  <h1 className="text-3xl font-bold text-gray-900 mb-4">Reportes</h1>
                  <p className="text-gray-600">Módulo en desarrollo</p>
                </div>
              </AdminLayout>
            } />
            <Route path="/admin/settings" element={
              <AdminLayout>
                <div className="text-center py-20">
                  <h1 className="text-3xl font-bold text-gray-900 mb-4">Configuración</h1>
                  <p className="text-gray-600">Módulo en desarrollo</p>
                </div>
              </AdminLayout>
            } />
            
            {/* Public Routes with Header and Footer */}
            <Route path="/*" element={
              <>
                <Header onMenuToggle={toggleMenu} isMenuOpen={isMenuOpen} />
                <main className="min-h-screen">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/courses" element={<Courses />} />
                    <Route path="/courses/:id" element={<CourseDetail />} />
                    <Route path="/about" element={
                      <div className="min-h-screen bg-gray-50 py-16">
                        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                          {/* Header Section */}
                          <div className="text-center mb-16">
                            <div className="p-4 rounded-full w-auto h-auto mx-auto mb-6 flex items-center justify-center">
                              <img 
                                src="public/image.png" 
                                alt="ICAM Logo" 

                              />
                            </div>
                            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                              Acerca de ICAM
                            </h1>
                            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                              Instituto de Capacitación Municipal
                            </p>
                          </div>

                          {/* Main Content */}
                          <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
                            <div className="prose prose-lg max-w-none">
                              <h2 className="text-3xl font-bold text-primary-600 mb-6 text-center">
                                Nuestra Historia
                              </h2>
                              
                              <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl p-8 mb-8">
                                <p className="text-lg text-gray-700 leading-relaxed text-center">
                                  El Instituto de Capacitación Municipal (ICAM) es una <strong className="text-primary-600">mancomunidad de cuatro (4) Alcaldías</strong> 
                                  de la Zona Norte del Estado Anzoátegui (<strong className="text-secondary-600">Bolívar, Sotillo, Guanta y Urbaneja</strong>) 
                                  creada en el <strong className="text-accent-600">1993</strong>, para la capacitación y formación de los servidores públicos 
                                  de dichas alcaldías y de sus comunidades organizadas.
                                </p>
                              </div>

                              {/* Mission and Vision Cards */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                                <div className="bg-primary-50 rounded-xl p-6 border-l-4 border-primary-500">
                                  <h3 className="text-xl font-bold text-primary-700 mb-4 flex items-center">
                                    <div className="bg-primary-500 p-2 rounded-lg mr-3">
                                      <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                      </svg>
                                    </div>
                                    Nuestra Misión
                                  </h3>
                                  <p className="text-gray-700">
Promover el desarrollo educativo, técnico cultural, profesional y social de los servidores públicos de la Alcaldía y comunidades del Municipio Juan Antonio Sotillo, con el propósito de mejorar la eficiencia de la gestión municipal y la consolidación de las comunidades.
                                  </p>
                                </div>

                                <div className="bg-secondary-50 rounded-xl p-6 border-l-4 border-secondary-500">
                                  <h3 className="text-xl font-bold text-secondary-700 mb-4 flex items-center">
                                    <div className="bg-secondary-500 p-2 rounded-lg mr-3">
                                      <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                      </svg>
                                    </div>
                                    Nuestra Visión
                                  </h3>
                                  <p className="text-gray-700">
Construir con el mejoramiento educativo y cultural de los servidores públicos de la  Alcaldía del Municipio Juan Antonio Sotillo; así como intervenir como formadores en el desarrollo económico, social y cultural de los habitantes de este municipio, para así consolidar y afianzar el proyecto del pais, articulado y plasmado en el plan de la patria de la República Bolivariana de Venezuela.

                                  </p>
                                </div>
                              </div>

                              {/* Municipalities Section */}
                              <div className="mt-12">
                                <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                                  Alcaldías que Conforman ICAM
                                </h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                  {['Bolívar', 'Sotillo', 'Guanta', 'Urbaneja'].map((municipality, index) => (
                                    <div key={municipality} className="text-center">
                                      <div className={`w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                                        index === 0 ? 'bg-primary-500' :
                                        index === 1 ? 'bg-secondary-500' :
                                        index === 2 ? 'bg-accent-500' : 'bg-purple-500'
                                      }`}>
                                        {municipality.charAt(0)}
                                      </div>
                                      <h4 className="font-semibold text-gray-900">{municipality}</h4>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Timeline */}
                              <div className="mt-12 bg-gray-50 rounded-xl p-8">
                                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                                  Más de 30 Años de Experiencia
                                </h3>
                                <div className="flex items-center justify-center">
                                  <div className="bg-accent-500 text-white px-6 py-3 rounded-full font-bold text-xl">
                                    1993 - 2025
                                  </div>
                                </div>
                                <p className="text-center text-gray-600 mt-4">
                                  Tres décadas formando profesionales competentes para el desarrollo municipal
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    } />
                  </Routes>
                </main>
                <Footer />
              </>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;