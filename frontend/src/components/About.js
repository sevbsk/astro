import React from "react";
import { Card } from "./ui/card";
import { Telescope, Users, BookOpen, Star } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            О <span className="text-purple-400">мероприятии</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Астропикник — это уникальная возможность для детей погрузиться в мир астрономии, 
            узнать тайны космоса и увидеть планеты своими глазами через профессиональные телескопы.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <Card className="p-6 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 transform hover:scale-105">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Telescope className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Наблюдения</h3>
              <p className="text-gray-300">Исследуем космос через 5 различных телескопов</p>
            </div>
          </Card>

          <Card className="p-6 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 transform hover:scale-105">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Викторины</h3>
              <p className="text-gray-300">Интерактивные задания и загадки о космосе</p>
            </div>
          </Card>

          <Card className="p-6 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 transform hover:scale-105">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Общение</h3>
              <p className="text-gray-300">Знакомства с единомышленниками и новыми друзьями</p>
            </div>
          </Card>

          <Card className="p-6 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 transform hover:scale-105">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Открытия</h3>
              <p className="text-gray-300">Незабываемые моменты и космические открытия</p>
            </div>
          </Card>
        </div>

        <div className="bg-slate-800/30 rounded-2xl p-8 backdrop-blur-sm border border-purple-500/20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">Что делает нас особенными?</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-300"><strong className="text-white">Профессиональное оборудование:</strong> 5 различных телескопов для наблюдений</p>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-300"><strong className="text-white">Опытные инструкторы:</strong> Астрономы с многолетним опытом работы с детьми</p>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-300"><strong className="text-white">Безопасность:</strong> Мероприятие проходит в безопасной загородной зоне</p>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-300"><strong className="text-white">Комфорт:</strong> Горячее питание и теплые зоны отдыха</p>
                </li>
              </ul>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1502733961013-f009f2f4057d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxhc3Ryb25vbXklMjBzdGFyc3xlbnwwfHx8fDE3NTQ4MDI0NTJ8MA&ixlib=rb-4.1.0&q=85"
                alt="Звездное небо"
                className="rounded-xl shadow-2xl w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;