import React from "react";
import { Card } from "./ui/card";
import { Clock, CheckCircle } from "lucide-react";
import { mockData } from "../mock/data";

const Program = () => {
  return (
    <section id="program" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Программа <span className="text-purple-400">дня</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Подробное расписание мероприятия с 18:00 до 23:00. 
            Каждый момент наполнен интересными активностями и открытиями!
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-0.5 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 via-blue-500 to-purple-500"></div>

          <div className="space-y-12">
            {mockData.program.map((item, index) => (
              <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full border-4 border-slate-900 z-10"></div>

                {/* Content */}
                <div className={`flex-1 ml-20 md:ml-0 ${index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'}`}>
                  <Card className="p-6 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 transform hover:scale-105">
                    <div className="flex items-center space-x-3 mb-4">
                      <Clock className="h-5 w-5 text-purple-400" />
                      <span className="text-purple-400 font-semibold text-sm">{item.time}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{item.description}</p>
                    
                    {/* Completion indicator */}
                    <div className="flex items-center space-x-2 mt-4 opacity-60">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      <span className="text-xs text-gray-400">Этап программы</span>
                    </div>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional info */}
        <div className="mt-16 text-center">
          <Card className="p-6 bg-gradient-to-r from-purple-900/30 to-blue-900/30 border-purple-500/30 backdrop-blur-sm inline-block">
            <h3 className="text-lg font-semibold text-white mb-2">Общая продолжительность</h3>
            <p className="text-purple-400 text-2xl font-bold">5 часов незабываемых впечатлений</p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Program;