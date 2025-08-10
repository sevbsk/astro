import React, { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { 
  CheckCircle, 
  Package, 
  CreditCard, 
  Phone, 
  Mail, 
  MapPin,
  User,
  Calendar,
  Send
} from "lucide-react";
import { mockData } from "../mock/data";
import { useToast } from "../hooks/use-toast";

const Participation = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    childName: "",
    childAge: "",
    parentName: "",
    phone: "",
    email: "",
    comments: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Простая валидация
    if (!formData.childName || !formData.parentName || !formData.phone) {
      toast({
        title: "Ошибка",
        description: "Пожалуйста, заполните все обязательные поля",
        variant: "destructive",
      });
      return;
    }

    // Mock отправка формы
    toast({
      title: "Заявка отправлена!",
      description: "Мы свяжемся с вами в течение 24 часов для подтверждения участия.",
    });

    // Сброс формы
    setFormData({
      childName: "",
      childAge: "",
      parentName: "",
      phone: "",
      email: "",
      comments: ""
    });
  };

  return (
    <section id="participation" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Условия <span className="text-purple-400">участия</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Всё необходимое для комфортного участия в Астропикнике. 
            Заполните форму ниже, чтобы зарегистрироваться!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Requirements and Included */}
          <div className="space-y-8">
            {/* What to bring */}
            <Card className="p-6 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Package className="h-6 w-6 text-purple-400 mr-3" />
                Что взять с собой
              </h3>
              <ul className="space-y-3">
                {mockData.participation.requirements.map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* What's included */}
            <Card className="p-6 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <CheckCircle className="h-6 w-6 text-green-400 mr-3" />
                Что входит в стоимость
              </h3>
              <ul className="space-y-3">
                {mockData.participation.included.map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Cost and Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="p-6 bg-gradient-to-r from-purple-900/30 to-blue-900/30 border-purple-500/30 backdrop-blur-sm text-center">
                <CreditCard className="h-8 w-8 text-purple-400 mx-auto mb-3" />
                <h4 className="text-lg font-semibold text-white mb-2">Стоимость</h4>
                <p className="text-2xl font-bold text-purple-400">{mockData.participation.cost}</p>
              </Card>

              <Card className="p-6 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm">
                <h4 className="text-lg font-semibold text-white mb-4">Контакты</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-purple-400" />
                    <span className="text-gray-300">{mockData.participation.contact.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-purple-400" />
                    <span className="text-gray-300">{mockData.participation.contact.email}</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <MapPin className="h-4 w-4 text-purple-400 mt-0.5" />
                    <span className="text-gray-300">{mockData.participation.contact.address}</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Registration Form */}
          <div>
            <Card className="p-8 bg-slate-800/50 border-purple-500/30 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-white mb-6 text-center">
                Форма регистрации
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <User className="h-4 w-4 inline mr-2" />
                      Имя ребенка *
                    </label>
                    <Input
                      type="text"
                      name="childName"
                      value={formData.childName}
                      onChange={handleInputChange}
                      placeholder="Введите имя ребенка"
                      className="bg-slate-700/50 border-purple-500/30 text-white placeholder-gray-400"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <Calendar className="h-4 w-4 inline mr-2" />
                      Возраст ребенка *
                    </label>
                    <Input
                      type="number"
                      name="childAge"
                      value={formData.childAge}
                      onChange={handleInputChange}
                      placeholder="8-16 лет"
                      min="8"
                      max="16"
                      className="bg-slate-700/50 border-purple-500/30 text-white placeholder-gray-400"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <User className="h-4 w-4 inline mr-2" />
                    ФИО родителя *
                  </label>
                  <Input
                    type="text"
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleInputChange}
                    placeholder="Введите ваше ФИО"
                    className="bg-slate-700/50 border-purple-500/30 text-white placeholder-gray-400"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <Phone className="h-4 w-4 inline mr-2" />
                      Телефон *
                    </label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+7 (999) 123-45-67"
                      className="bg-slate-700/50 border-purple-500/30 text-white placeholder-gray-400"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <Mail className="h-4 w-4 inline mr-2" />
                      Email
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="email@example.com"
                      className="bg-slate-700/50 border-purple-500/30 text-white placeholder-gray-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Дополнительные комментарии
                  </label>
                  <Textarea
                    name="comments"
                    value={formData.comments}
                    onChange={handleInputChange}
                    placeholder="Особые пожелания, аллергии, опыт наблюдений..."
                    rows={4}
                    className="bg-slate-700/50 border-purple-500/30 text-white placeholder-gray-400"
                  />
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 rounded-full transition-all duration-300 transform hover:scale-105"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Отправить заявку
                </Button>
              </form>

              <p className="text-xs text-gray-400 text-center mt-4">
                * Обязательные поля. Мы свяжемся с вами для подтверждения участия.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Participation;