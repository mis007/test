import React from 'react';
import { useNavigate } from 'wouter';
import { notificationManager } from '../components/common/UIComponents';

const AdminPanel: React.FC = () => {
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <div className="p-4">
      <div className="flex items-center mb-4">
        <button 
          className="mr-4 text-gray-600"
          onClick={() => navigate(-1)}
        >
          ← 返回
        </button>
        <h1 className="text-xl font-bold">管理面板</h1>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        <div className="p-4 bg-white rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-2">内容管理</h2>
          <p className="text-gray-600 mb-3">管理农民上传的内容</p>
          <div className="space-y-2">
            <button
              onClick={() => handleNavigation('/content-upload')}
              className="w-full py-2 px-3 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-sm"
            >
              内容上传
            </button>
            <button
              onClick={() => handleNavigation('/content-review')}
              className="w-full py-2 px-3 bg-green-500 text-white rounded hover:bg-green-600 transition-colors text-sm"
            >
              内容审核
            </button>
          </div>
        </div>
        
        <div className="p-4 bg-white rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-2">系统管理</h2>
          <p className="text-gray-600 mb-3">系统配置和监控</p>
          <div className="space-y-2">
            <button
              onClick={() => notificationManager.show('info', '功能开发中', '系统配置功能正在开发中')}
              className="w-full py-2 px-3 bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors text-sm"
            >
              系统配置
            </button>
            <button
              onClick={() => notificationManager.show('info', '功能开发中', '系统监控功能正在开发中')}
              className="w-full py-2 px-3 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors text-sm"
            >
              系统监控
            </button>
          </div>
        </div>
        
        <div className="p-4 bg-white rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-2">数据统计</h2>
          <p className="text-gray-600 mb-3">查看系统运行数据</p>
          <div className="space-y-2">
            <button
              onClick={() => notificationManager.show('info', '功能开发中', '数据报表功能正在开发中')}
              className="w-full py-2 px-3 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-sm"
            >
              数据报表
            </button>
            <button
              onClick={() => notificationManager.show('info', '功能开发中', '访客统计功能正在开发中')}
              className="w-full py-2 px-3 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition-colors text-sm"
            >
              访客统计
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;