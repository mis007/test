import React, { useState } from 'react';
import { invoke } from '../services/api';

const DatabaseTest: React.FC = () => {
  const [testResult, setTestResult] = useState<string>('');
  const [isTesting, setIsTesting] = useState<boolean>(false);

  const testDatabaseConnection = async () => {
    setIsTesting(true);
    setTestResult('');
    
    try {
      const result = await invoke('test_database_connection');
      setTestResult(result as string);
    } catch (error) {
      setTestResult(`测试失败: ${(error as Error).message}`);
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">数据库连接测试</h2>
      <div className="mb-4">
        <button
          onClick={testDatabaseConnection}
          disabled={isTesting}
          className={`px-4 py-2 rounded ${
            isTesting 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
        >
          {isTesting ? '测试中...' : '测试数据库连接'}
        </button>
      </div>
      {testResult && (
        <div className={`p-4 rounded ${
          testResult.startsWith('数据库连接正常') 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          <p>{testResult}</p>
        </div>
      )}
      <div className="mt-4 text-sm text-gray-600">
        <h3 className="font-semibold mb-2">已配置的数据库:</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>Redis: 用于缓存和会话存储</li>
          <li>Qdrant: 用于向量数据存储(RAG功能)</li>
          <li>PostgreSQL: 用于关系数据存储</li>
        </ul>
      </div>
    </div>
  );
};

export default DatabaseTest;