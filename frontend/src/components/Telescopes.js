import React from "react";
import { Card } from "./ui/card";
import { Telescope, Eye, Star } from "lucide-react";
import { mockData } from "../mock/data";

const Telescopes = () => {
  return (
    <section id="telescopes" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Наши <span className="text-purple-400">телескопы</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            5 профессиональных телескопов различных типов позволят увидеть 
            планеты, звезды и галактики во всей красе!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {mockData.telescopes.map((telescope, index) => (
            <Card key={index} className="p-6 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 transform hover:scale-105 group">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Telescope className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{telescope.name}</h3>
                <p className="text-gray-300 text-sm mb-4">{telescope.description}</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2 mb-3">
                  <Eye className="h-4 w-4 text-purple-400" />
                  <span className="text-sm font-semibold text-purple-400">Что увидим:</span>
                </div>
                {telescope.objects.map((object, objIndex) => (
                  <div key={objIndex} className="flex items-center space-x-3">
                    <Star className="h-3 w-3 text-yellow-400 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{object}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-purple-500/20">
                <div className="text-center">
                  <span className="text-xs text-gray-400">Телескоп #{index + 1}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* What we'll observe section */}
        <div className="bg-slate-800/30 rounded-2xl p-8 backdrop-blur-sm border border-purple-500/20">
          <h3 className="text-3xl font-bold text-white text-center mb-8">
            Что мы будем наблюдать?
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🌙</span>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Луна</h4>
              <p className="text-gray-300 text-sm">Кратеры, моря и горные хребты лунной поверхности</p>
            </div>

            <div className="text-center p-4">
              <div className="w-16 h-16 bg-orange-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🪐</span>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Сатурн</h4>
              <p className="text-gray-300 text-sm">Знаменитые кольца планеты и его крупные спутники</p>
            </div>

            <div className="text-center p-4">
              <div className="w-16 h-16 bg-orange-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🪨</span>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Юпитер</h4>
              <p className="text-gray-300 text-sm">Полосы облаков и четыре крупнейших спутника</p>
            </div>

            <div className="text-center p-4">
              <div className="w-16 h-16 bg-red-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🔴</span>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Марс</h4>
              <p className="text-gray-300 text-sm">Красная планета с полярными шапками</p>
            </div>

            <div className="text-center p-4">
              <div className="w-16 h-16 bg-blue-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">⭐</span>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Звезды</h4>
              <p className="text-gray-300 text-sm">Двойные звезды и яркие звездные скопления</p>
            </div>

            <div className="text-center p-4">
              <div className="w-16 h-16 bg-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🌌</span>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Туманности</h4>
              <p className="text-gray-300 text-sm">Красивые цветные туманности и галактики</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Telescopes;