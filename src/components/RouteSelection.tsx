import React from 'react';
import { useNavigate } from 'wouter';
import { useThrottle } from '../utils/performance';
import { notificationManager } from '../components/common/UIComponents';

const RouteSelection: React.FC = () => {
  const navigate = useNavigate();
  
  const handleRouteSelect = useThrottle((routeType: string) => {
    notificationManager.show('info', '路线选择', `正在加载${routeType === 'red' ? '红色革命之旅' : '自然生态路线'}...`);
    navigate(`/route/${routeType}`);
  }, 1000); // 限制导航频率

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-center mb-6">东里村AI导览</h1>
      <div className="space-y-4">
        <button 
          className="w-full p-4 bg-red-600 text-white rounded-lg shadow-md hover:bg-red-700 transition-colors"
          onClick={() => handleRouteSelect('red')}
        >
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold">红色革命之旅</span>
            <span className="text-xl">🚩</span>
          </div>
          <p className="text-sm text-red-100 mt-2">探索东里村的红色革命历史</p>
        </button>
        
        <button 
          className="w-full p-4 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition-colors"
          onClick={() => handleRouteSelect('green')}
        >
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold">自然生态路线</span>
            <span className="text-xl">🌿</span>
          </div>
          <p className="text-sm text-green-100 mt-2">体验东里村的自然风光</p>
        </button>
      </div>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h2 className="text-lg font-semibold text-blue-800 mb-2">智能导览功能</h2>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• AI语音问答交互</li>
          <li>• 拍照识别讲解</li>
          <li>• 个性化路线推荐</li>
          <li>• 离线地图导航</li>
        </ul>
      </div>
      
      <div className="mt-6 space-y-3">
        <button 
          className="w-full p-3 bg-purple-600 text-white rounded-lg shadow-md hover:bg-purple-700 transition-colors"
          onClick={() => navigate('/content-upload')}
        >
          <div className="flex items-center justify-center">
            <span className="text-lg font-semibold">农民内容上传</span>
          </div>
          <p className="text-sm text-purple-100 mt-1">上传景点介绍、图片等内容</p>
        </button>
        
        <button 
          className="w-full p-3 bg-gray-600 text-white rounded-lg shadow-md hover:bg-gray-700 transition-colors"
          onClick={() => navigate('/admin')}
        >
          <div className="flex items-center justify-center">
            <span className="text-lg font-semibold">管理面板</span>
          </div>
          <p className="text-sm text-gray-100 mt-1">内容审核和系统管理</p>
        </button>
      </div>
    </div>
  );
};

export default RouteSelection;