import React from 'react';
import { GraduationCap, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-primary-600 p-2 rounded-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">ICAM</h3>
                <p className="text-sm text-gray-400">Instituto de Capacitación Municipal</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Formamos profesionales competentes para el desarrollo municipal y el servicio público, 
              con programas de capacitación de alta calidad y orientados a las necesidades actuales.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/profile.php?id=100080163075868&mibextid=ZbWKwL" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Facebook className="h-10 w-10" />
              </a>
              <a href="https://www.instagram.com/icampuertolacruz?igsh=ZTIweHJpajIya25u" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Instagram className="h-10 w-10" />
              </a>
             
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-300 hover:text-white transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="/courses" className="text-gray-300 hover:text-white transition-colors">
                  Cursos
                </a>
              </li>
              <li>
                <a href="/about" className="text-gray-300 hover:text-white transition-colors">
                  Nosotros
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary-400" />
                <span className="text-gray-300">+58 (281) 265-6478</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary-400" />
                <span className="text-gray-300">icamcapacitación2019@gmail.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-primary-400 mt-1" />
                <span className="text-gray-300">
                   Urbanización Gulf Carretera 23 con Avenida 5, Edificio ICAM,<br />  
Puerto La Cruz, Edo. Anzoátegui -Venezuela
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 ICAM - Instituto de Capacitación Municipal. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}