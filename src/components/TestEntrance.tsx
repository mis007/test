import React from 'react';
import { useNavigate } from 'wouter';
import { invoke } from '../services/api';
import { notificationManager } from './common/UIComponents';

const TestEntrance: React.FC = () => {
  const navigate = useNavigate();

  const runContentUploadTest = async () => {
    try {
      const result = await invoke('test_content_upload');
      notificationManager.show('success', '内容上传测试成功', result);
    } catch (error) {
      notificationManager.show('error', '内容上传测试失败', error.toString());
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">系统测试入口</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">功能测试</h2>
          <p className="text-gray-600 mb-4">运行系统核心功能测试，验证各模块是否正常工作。</p>
          <button
            onClick={() => navigate('/test-report')}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            进入测试报告
          </button>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">性能测试</h2>
          <p className="text-gray-600 mb-4">运行性能基准测试，评估系统响应速度和资源使用情况。</p>
          <button
            disabled
            className="px-4 py-2 bg-gray-300 text-gray-500 rounded cursor-not-allowed"
          >
            即将推出
          </button>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">内容上传测试</h2>
          <p className="text-gray-600 mb-4">测试农民内容上传功能，验证质量评估流程。</p>
          <button
            onClick={runContentUploadTest}
            className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
          >
            运行测试
          </button>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">用户验收测试</h2>
          <p className="text-gray-600 mb-4">模拟真实用户场景，验证系统是否满足用户需求。</p>
          <button
            disabled
            className="px-4 py-2 bg-gray-300 text-gray-500 rounded cursor-not-allowed"
          >
            即将推出
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestEntrance;