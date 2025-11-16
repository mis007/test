import React, { useState, useEffect, useRef } from 'react';

interface Message {
  id: string;
  sender: 'user' | 'agent';
  content: string;
  timestamp: number;
}

const AgentChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'agent',
      content: '您好！我是东里村AI导览员小东，很高兴为您服务！请问有什么可以帮助您的吗？',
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
    
    // 简单的关键词匹配回复
    if (userMessage.includes('你好') || userMessage.includes('您好')) {
      response = '您好！欢迎来到东里村，我是您的AI导览员小东。';
    } else if (userMessage.includes('历史')) {
      response = '东里村位于福建省永泰县，是一个具有深厚红色文化底蕴的村庄。村内保存着许多革命时期的遗迹，包括辛亥革命纪念馆等。';
    } else if (userMessage.includes('导航') || userMessage.includes('怎么走')) {
      response = '您可以使用我们的GPS+地标双重导航系统。例如，要前往永春辛亥革命纪念馆，请从村口沿主路直行约200米，可见郑氏宗祠标识，到达传统闽南建筑风格的宗祠（门前有石狮）。';
    } else if (userMessage.includes('纪念馆')) {
      response = '永春辛亥革命纪念馆位于东里郑氏宗祠内，为弘扬郑玉指精神而建。郑玉指先生曾捐家财、照顾孙中山家属，孙中山亲颁旌义状！';
    } else if (userMessage.includes('谢谢')) {
      response = '不客气！如果您有任何其他问题，随时可以问我。';
    } else {
      // 默认回复
      const defaultResponses = [
        '关于这个问题，东里村是一个富有历史文化底蕴的地方，您可以参观我们的景点获取更多信息。',
        '这是一个很好的问题！在东里村，您可以深入了解红色文化和自然生态。',
        '感谢您的提问！如果您想了解更多，我可以为您提供更详细的介绍。',
        '东里村有很多值得探索的地方，您想了解哪个方面的信息呢？'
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

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto bg-gray-50">
      {/* 头部 */}
      <div className="bg-blue-600 text-white p-4 shadow-md">
        <h1 className="text-xl font-bold">东里村AI导览员 - 小东</h1>
        <p className="text-sm opacity-90">您的专属智能导览助手</p>
      </div>
      
      {/* 消息区域 */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs md:max-w-md lg:max-w-lg rounded-lg p-3 ${
                message.sender === 'user'
                  ? 'bg-blue-500 text-white rounded-br-none'
                  : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none shadow-sm'
              }`}
            >
              <p className="whitespace-pre-wrap">{message.content}</p>
              <p className="text-xs mt-1 opacity-70">
                {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-800 border border-gray-200 rounded-lg rounded-bl-none shadow-sm p-3">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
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
            placeholder="输入您的问题..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows={2}
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={inputValue.trim() === '' || isLoading}
            className="bg-blue-500 text-white rounded-lg px-4 py-2 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            发送
          </button>
        </div>
        
        {/* 快捷按钮 */}
        <div className="flex flex-wrap gap-2 mt-3">
          <button
            onClick={() => setInputValue('东里村的历史')}
            className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded"
          >
            历史介绍
          </button>
          <button
            onClick={() => setInputValue('怎么去纪念馆')}
            className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded"
          >
            导航指南
          </button>
          <button
            onClick={() => setInputValue('纪念馆看点')}
            className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded"
          >
            景点介绍
          </button>
          <button
            onClick={() => setInputValue('旌义状是什么')}
            className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded"
          >
            旌义状
          </button>
        </div>
      </div>
      
      {/* 功能说明 */}
      <div className="bg-yellow-50 border-t border-yellow-200 p-3 text-sm text-yellow-800">
        <p className="font-semibold">提示：</p>
        <p>这是演示版本，展示了Agent对话的核心功能。在完整版本中，系统将集成真实的RAG检索、GPS+地标导航等功能。</p>
      </div>
    </div>
  );
};

export default AgentChat;