import React from "react";
import { Telescope, Mail, Phone, MapPin, Heart, Star } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-purple-500/20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full">
                <Telescope className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">Астропикник</span>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
              Детское астрономическое мероприятие, которое откроет для ваших детей 
              удивительный мир космоса и звезд. Незабываемые впечатления гарантированы!
            </p>
            <div className="flex space-x-4">
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors cursor-pointer">
                <Star className="h-4 w-4 text-white" />
              </div>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                <Telescope className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Навигация</h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-300 hover:text-purple-400 transition-colors">
                  О мероприятии
                </a>
              </li>
              <li>
                <a href="#program" className="text-gray-300 hover:text-purple-400 transition-colors">
                  Программа дня
                </a>
              </li>
              <li>
                <a href="#telescopes" className="text-gray-300 hover:text-purple-400 transition-colors">
                  Наши телескопы
                </a>
              </li>
              <li>
                <a href="#quiz" className="text-gray-300 hover:text-purple-400 transition-colors">
                  Викторины
                </a>
              </li>
              <li>
                <a href="#participation" className="text-gray-300 hover:text-purple-400 transition-colors">
                  Участие
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Контакты</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-purple-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">+7 (999) 123-45-67</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-purple-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">info@astropicnic.ru</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-purple-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">г. Москва, ул. Звездная, 15</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-purple-500/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 Астропикник. Все права защищены.
            </p>
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span>Создано с</span>
              <Heart className="h-4 w-4 text-red-400" />
              <span>для юных астрономов</span>
            </div>
          </div>
        </div>

        {/* Decorative Stars */}
        <div className="absolute right-8 top-8 opacity-20">
          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
        </div>
        <div className="absolute right-20 top-16 opacity-30">
          <div className="w-1 h-1 bg-blue-400 rounded-full animate-pulse delay-500"></div>
        </div>
        <div className="absolute right-12 top-24 opacity-25">
          <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse delay-1000"></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;