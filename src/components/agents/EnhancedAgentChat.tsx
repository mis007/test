import React, { useState, useEffect, useRef } from 'react';

interface Message {
  id: string;
  sender: 'user' | 'agent';
  content: string;
  timestamp: number;
}

const EnhancedAgentChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'agent',
      content: '您好！我是东里村AI导览员小东，很高兴为您服务！我了解东里村的红色历史文化，可以为您提供景点介绍、路线规划、历史讲解和导航服务。请问有什么可以帮助您的吗？',
      timestamp: Date.now()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // 模拟Agent回复
  const simulateAgentResponse = async (userMessage: string) => {
    setIsLoading(true);
    
    // 模拟处理时间
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    let response = '';
    
    // 更智能的关键词匹配回复
    const lowerMsg = userMessage.toLowerCase();
    
    if (lowerMsg.includes('你好') || lowerMsg.includes('您好') || lowerMsg.includes('你好啊')) {
      response = '您好！欢迎来到东里村，我是您的AI导览员小东。我可以为您介绍东里村的红色历史文化，提供景点导航，讲解历史故事。您想了解什么？';
    } else if (lowerMsg.includes('历史') || lowerMsg.includes('文化')) {
      response = '东里村位于福建省永泰县，是一个具有深厚红色文化底蕴的村庄。村内保存着许多革命时期的遗迹，特别是辛亥革命纪念馆，那里讲述了郑玉指先生追随孙中山先生的革命事迹，还有孙中山亲颁的旌义状故事。';
    } else if (lowerMsg.includes('导航') || lowerMsg.includes('怎么走') || lowerMsg.includes('路线')) {
      response = '您可以使用我们的GPS+地标双重导航系统。比如要前往永春辛亥革命纪念馆，主要参考地标是东里郑氏宗祠，从村口沿主路直行约200米就能看到郑氏宗祠标识，到达传统闽南建筑风格的宗祠（门前有石狮）。';
    } else if (lowerMsg.includes('纪念馆') || lowerMsg.includes('辛亥')) {
      response = '永春辛亥革命纪念馆位于东里郑氏宗祠内，为弘扬郑玉指精神而建。郑玉指先生是东里村的骄傲，他捐家财、照顾孙中山家属，孙中山亲颁旌义状！纪念馆内展示了30多位华侨追随孙中山、捐资革命的历史。';
    } else if (lowerMsg.includes('旌义状') || lowerMsg.includes('郑玉指')) {
      response = '旌义状是孙中山先生亲颁给郑玉指先生的表彰状，表彰他捐家财、照顾孙中山家属的义举。这体现了东里村深厚的红色文化底蕴，是村里非常重要的历史文物。';
    } else if (lowerMsg.includes('推荐') || lowerMsg.includes('建议') || lowerMsg.includes('游玩')) {
      response = '我推荐您按红色革命路线游览：首先参观辛亥革命纪念馆，了解郑玉指先生的革命事迹；然后可以去参观与旌义状相关的历史遗迹。这条路线能让您深度了解东里村的革命历史和文化传承。';
    } else if (lowerMsg.includes('特产') || lowerMsg.includes('购买') || lowerMsg.includes('商品')) {
      response = '在辛亥革命纪念馆，您可以购买到"旌义状书签"等纪念品，这些都是具有东里村特色的文创产品，可以作为游览纪念。';
    } else if (lowerMsg.includes('拍照') || lowerMsg.includes('识别')) {
      response = '您可以拍摄景点的照片，我可以帮您识别照片内容并讲解其背后的故事。比如拍摄纪念馆的青石板台阶、老式木桌等，这些都有特殊的历史意义。';
    } else if (lowerMsg.includes('感谢') || lowerMsg.includes('谢谢')) {
      response = '不客气！能为您服务是我的荣幸。如果您还有其他问题，随时可以问我哦！';
    } else if (lowerMsg.includes('再见') || lowerMsg.includes('拜拜') || lowerMsg.includes('结束')) {
      response = '再见！希望您在东里村度过愉快的时光。记得参观辛亥革命纪念馆，那里有很多值得了解的历史故事。如果还有其他问题，随时可以找我！';
    } else if (lowerMsg.includes('你是谁') || lowerMsg.includes('介绍') || lowerMsg.includes('自己')) {
      response = '我是东里村AI导览员小东，专门为您介绍东里村的红色历史文化。我可以回答您的问题、提供景点导航、讲解历史故事，还有拍照识别功能。我的目标是让您的东里村之旅更加丰富有趣！';
    } else if (lowerMsg.includes('帮助') || lowerMsg.includes('菜单') || lowerMsg.includes('功能')) {
      response = '我的主要功能包括：\n1. 景点介绍 - 详细介绍东里村各景点\n2. 路线规划 - 推荐最佳游览路线\n3. 历史讲解 - 讲解红色历史文化\n4. 导航服务 - GPS+地标双重导航\n5. 问答服务 - 回答关于东里村的问题\n6. 拍照识别 - 识别景点并讲解\n\n您可以问我任何关于东里村的问题！';
    } else {
      // 默认回复
      const defaultResponses = [
        '关于这个问题，东里村有着深厚的历史文化，特别是辛亥革命纪念馆内的故事非常值得了解。',
        '这是一个很好的问题！东里村的红色历史文化底蕴深厚，建议您实地参观辛亥革命纪念馆，感受历史的厚重。',
        '感谢您的提问！东里村是红色革命老区，有很多值得探索的历史故事，您想了解哪个方面呢？',
        '东里村有很多值得了解的地方，特别是郑玉指先生与孙中山先生的历史故事，建议您参观纪念馆深入了解。'
      ];
      response = defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }
    
    // 添加Agent回复
    setMessages(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: 'agent',
        content: response,
        timestamp: Date.now()
      }
    ]);
    
    setIsLoading(false);
  };

  const handleSend = () => {
    if (inputValue.trim() === '' || isLoading) return;
    
    // 添加用户消息
    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      content: inputValue,
      timestamp: Date.now()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    
    // 模拟Agent回复
    simulateAgentResponse(inputValue);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // 机器人图标组件
  const RobotIcon = () => (
    <div className="robot-icon w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-md">
      <div className="relative">
        {/* 天线 */}
        <div className="antenna absolute -top-3 left-1/2 transform -translate-x-1/2 w-1 h-5 bg-white rounded-sm"></div>
        {/* 天线顶端 */}
        <div className="antenna-tip absolute -top-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-pink-300 rounded-full"></div>
        
        {/* 头部 */}
        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
          {/* 面部 */}
          <div className="face w-6 h-5 bg-blue-200 rounded-md flex items-center justify-center gap-1">
            <div className="eye w-1.5 h-1.5 bg-white rounded-full"></div>
            <div className="mouth w-3 h-1.5 bg-white rounded-b-full"></div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto bg-gray-50">
      {/* 头部 */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 shadow-lg">
        <div className="flex items-center space-x-3">
          <RobotIcon />
          <div>
            <h1 className="text-xl font-bold">东里村AI导览员 - 小东</h1>
            <p className="text-sm opacity-90">您的专属智能导览助手</p>
          </div>
        </div>
      </div>
      
      {/* 消息区域 */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-blue-50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className="flex items-start space-x-2 max-w-xs md:max-w-md lg:max-w-lg">
              {message.sender === 'agent' && <RobotIcon />}
              <div
                className={`rounded-lg p-3 ${
                  message.sender === 'user'
                    ? 'bg-blue-500 text-white rounded-br-none shadow-md'
                    : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none shadow-md'
                }`}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
                <p className="text-xs mt-1 opacity-70">
                  {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-start space-x-2">
              <RobotIcon />
              <div className="bg-white text-gray-800 border border-gray-200 rounded-lg rounded-bl-none shadow-md p-3">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      {/* 输入区域 */}
      <div className="border-t border-gray-200 p-4 bg-white">
        <div className="flex space-x-2">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="输入您的问题...（如：东里村的历史、怎么去纪念馆、旌义状是什么）"
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows={2}
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={inputValue.trim() === '' || isLoading}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg px-6 py-2 hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md"
          >
            发送
          </button>
        </div>
        
        {/* 快捷按钮 */}
        <div className="flex flex-wrap gap-2 mt-3">
          {[
            '你好', 
            '东里村的历史', 
            '怎么去纪念馆', 
            '纪念馆看点', 
            '旌义状是什么',
            '推荐游玩路线',
            '有什么特产'
          ].map((text) => (
            <button
              key={text}
              onClick={() => setInputValue(text)}
              className="text-xs bg-blue-100 hover:bg-blue-200 text-blue-800 px-3 py-1.5 rounded-full transition-colors"
            >
              {text}
            </button>
          ))}
        </div>
      </div>
      
      {/* 功能说明 */}
      <div className="bg-blue-50 border-t border-blue-200 p-3 text-sm text-blue-800">
        <p className="font-semibold flex items-center">
          <span className="mr-2">💡</span>
          智能导览助手小东
        </p>
        <p>专为您介绍东里村的红色历史文化，提供景点导航、历史讲解和问答服务</p>
      </div>
    </div>
  );
};

export default EnhancedAgentChat;