import React from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Calendar, MapPin, Users, Star } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative pt-24 pb-16 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-500"></div>
        <div className="absolute bottom-40 left-1/4 w-3 h-3 bg-purple-400 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 right-1/3 w-2 h-2 bg-green-400 rounded-full animate-pulse delay-700"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Event Badge */}
          <div className="inline-flex items-center justify-center w-32 h-32 mb-8 mx-auto">
            <img 
              src="https://images.unsplash.com/photo-1667960684406-6dc54fc9836d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHRlbGVzY29wZXxlbnwwfHx8fDE3NTQ4MDI0NDZ8MA&ixlib=rb-4.1.0&q=85"
              alt="Астропикник"
              className="w-full h-full object-cover rounded-full border-4 border-purple-500/50 shadow-2xl"
            />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Астропикник
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Незабываемое путешествие в мир звезд для детей! Викторины по астрономии, 
            наблюдения через телескопы и открытия космических тайн за городом.
          </p>

          {/* Event Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12 max-w-4xl mx-auto">
            <Card className="p-4 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm">
              <Calendar className="h-8 w-8 text-purple-400 mx-auto mb-2" />
              <p className="text-sm text-gray-300">Дата</p>
              <p className="text-white font-semibold">15 августа</p>
            </Card>
            <Card className="p-4 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm">
              <MapPin className="h-8 w-8 text-blue-400 mx-auto mb-2" />
              <p className="text-sm text-gray-300">Место</p>
              <p className="text-white font-semibold">За городом</p>
            </Card>
            <Card className="p-4 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm">
              <Users className="h-8 w-8 text-green-400 mx-auto mb-2" />
              <p className="text-sm text-gray-300">Возраст</p>
              <p className="text-white font-semibold">8-16 лет</p>
            </Card>
            <Card className="p-4 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm">
              <Star className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
              <p className="text-sm text-gray-300">Телескопы</p>
              <p className="text-white font-semibold">5 штук</p>
            </Card>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Записаться на мероприятие
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-purple-500 text-purple-400 hover:bg-purple-500/10 font-semibold px-8 py-3 rounded-full transition-all duration-300"
            >
              Узнать подробности
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;