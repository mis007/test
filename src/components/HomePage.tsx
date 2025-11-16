import React, { useState } from 'react';
import { useNavigate } from 'wouter';

const HomePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'features' | 'chat' | 'navigation'>('features');
  const navigate = useNavigate();

  // 功能卡片数据
  const features = [
    {
      title: '智能问答',
      description: '与AI导览员小东对话，了解东里村的历史文化和景点信息',
      icon: '💬',
      path: '/chat'
    },
    {
      title: '景点导航',
      description: 'GPS+地标双重导航，解决山区GPS信号不佳的问题',
      icon: '🧭',
      path: '/map'
    },
    {
      title: '路线规划',
      description: '推荐最佳游览路线，深度体验东里村红色文化',
      icon: '🗺️',
      path: '/'
    },
    {
      title: '历史讲解',
      description: '详细讲解辛亥革命纪念馆等景点的历史背景',
      icon: '🏛️',
      path: '/'
    },
    {
      title: '智能识别',
      description: '拍照识别景点，获取相关信息和故事',
      icon: '📷',
      path: '/'
    },
    {
      title: '文化体验',
      description: '深入了解旌义状等东里村特有文化符号',
      icon: '📜',
      path: '/'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100">
      {/* 顶部导航 */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <div className="relative">
                  <div className="antenna absolute -top-2 left-1/2 transform -translate-x-1/2 w-1 h-4 bg-white rounded-sm"></div>
                  <div className="antenna-tip absolute -top-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-pink-300 rounded-full"></div>
                  <div className="w-7 h-7 bg-white rounded-lg flex items-center justify-center">
                    <div className="face w-5 h-4 bg-blue-200 rounded-md flex items-center justify-center gap-1">
                      <div className="eye w-1 h-1 bg-white rounded-full"></div>
                      <div className="mouth w-2 h-1 bg-white rounded-b-full"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold">东里村AI导览</h1>
                <p className="text-sm opacity-90">智能文旅体验</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-6">
              <button 
                onClick={() => setActiveTab('features')}
                className={`px-3 py-2 rounded-lg transition-colors ${activeTab === 'features' ? 'bg-white text-blue-600' : 'hover:bg-blue-500'}`}
              >
                功能
              </button>
              <button 
                onClick={() => setActiveTab('chat')}
                className={`px-3 py-2 rounded-lg transition-colors ${activeTab === 'chat' ? 'bg-white text-blue-600' : 'hover:bg-blue-500'}`}
              >
                智能问答
              </button>
              <button 
                onClick={() => setActiveTab('navigation')}
                className={`px-3 py-2 rounded-lg transition-colors ${activeTab === 'navigation' ? 'bg-white text-blue-600' : 'hover:bg-blue-500'}`}
              >
                导航
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* 标语区 */}
        <section className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            欢迎来到东里村
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            体验红色文化，感受历史底蕴。AI导览员小东为您提供智能讲解与导航服务
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => navigate('/chat')}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-full shadow-lg hover:from-blue-600 hover:to-indigo-700 transition-all transform hover:scale-105"
            >
              开始智能问答
            </button>
            <button 
              onClick={() => navigate('/map')}
              className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-6 py-3 rounded-full shadow-lg hover:from-green-600 hover:to-teal-700 transition-all transform hover:scale-105"
            >
              查看景点地图
            </button>
          </div>
        </section>

        {/* 功能展示区 */}
        <section className="mb-12">
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">核心功能</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer transform hover:scale-105"
                onClick={() => navigate(feature.path)}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h4>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 系统特色区 */}
        <section className="bg-white rounded-xl shadow-md p-8 mb-12">
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">系统特色</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📍</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">GPS+地标导航</h4>
              <p className="text-gray-600">解决山区GPS信号不佳问题，提供双重定位保障</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤖</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">AI智能导览</h4>
              <p className="text-gray-600">专业AI导览员，提供个性化讲解服务</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📚</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">本地知识库</h4>
              <p className="text-gray-600">基于本地RAG知识库，离线也可使用</p>
            </div>
          </div>
        </section>

        {/* 快速访问区 */}
        <section className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl shadow-lg p-8 text-white">
          <h3 className="text-2xl font-bold text-center mb-6">快速开始</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <button 
              onClick={() => navigate('/chat')}
              className="bg-white text-blue-600 px-6 py-4 rounded-lg shadow-md hover:bg-blue-50 transition-colors"
            >
              <div className="text-2xl mb-2">💬</div>
              <div className="font-semibold">开始对话</div>
            </button>
            <button 
              onClick={() => navigate('/map')}
              className="bg-white text-blue-600 px-6 py-4 rounded-lg shadow-md hover:bg-blue-50 transition-colors"
            >
              <div className="text-2xl mb-2">🗺️</div>
              <div className="font-semibold">查看地图</div>
            </button>
            <button 
              onClick={() => navigate('/enhanced-chat')}
              className="bg-white text-blue-600 px-6 py-4 rounded-lg shadow-md hover:bg-blue-50 transition-colors"
            >
              <div className="text-2xl mb-2">🤖</div>
              <div className="font-semibold">AI导览</div>
            </button>
          </div>
        </section>
      </main>

      {/* 底部 */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-2">东里村AI导览系统 - 让文化传承更智能</p>
          <p className="text-gray-400 text-sm">© 2025 东里村智慧旅游项目</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;