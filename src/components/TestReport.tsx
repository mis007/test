import React, { useState, useEffect } from 'react';
import { testRunner, systemTestCases, TestResult } from '../utils/testRunner';

const TestReport: React.FC = () => {
  const [results, setResults] = useState<TestResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [summary, setSummary] = useState({
    total: 0,
    passed: 0,
    failed: 0,
    skipped: 0,
    duration: 0
  });

  useEffect(() => {
    // 监听测试结果更新
    const unsubscribe = testRunner.addObserver((result) => {
      setResults(prev => [...prev, result]);
      setSummary(testRunner.getSummary());
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const runAllTests = async () => {
    setIsRunning(true);
    setResults([]);
    await testRunner.runAllTests();
    setIsRunning(false);
  };

  const runSingleTest = async (testCaseId: string) => {
    const testCase = systemTestCases.find(tc => tc.id === testCaseId);
    if (testCase) {
      await testRunner.runTest(testCase);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pass': return 'bg-green-100 text-green-800';
      case 'fail': return 'bg-red-100 text-red-800';
      case 'skip': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">系统集成测试报告</h1>
      
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-semibold text-blue-800">总测试数</h3>
          <p className="text-2xl font-bold">{summary.total}</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="font-semibold text-green-800">通过</h3>
          <p className="text-2xl font-bold">{summary.passed}</p>
        </div>
        <div className="bg-red-50 p-4 rounded-lg">
          <h3 className="font-semibold text-red-800">失败</h3>
          <p className="text-2xl font-bold">{summary.failed}</p>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold text-gray-800">耗时</h3>
          <p className="text-2xl font-bold">{(summary.duration / 1000).toFixed(2)}s</p>
        </div>
      </div>
      
      <div className="mb-6">
        <button
          onClick={runAllTests}
          disabled={isRunning}
          className={`px-6 py-3 rounded-lg font-semibold ${
            isRunning 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
        >
          {isRunning ? '测试运行中...' : '运行所有测试'}
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-4 text-left">测试ID</th>
              <th className="py-3 px-4 text-left">名称</th>
              <th className="py-3 px-4 text-left">描述</th>
              <th className="py-3 px-4 text-left">类别</th>
              <th className="py-3 px-4 text-left">优先级</th>
              <th className="py-3 px-4 text-left">状态</th>
              <th className="py-3 px-4 text-left">耗时</th>
              <th className="py-3 px-4 text-left">操作</th>
            </tr>
          </thead>
          <tbody>
            {systemTestCases.map(testCase => {
              const result = results.find(r => r.testCaseId === testCase.id);
              return (
                <tr key={testCase.id} className="border-t border-gray-200">
                  <td className="py-3 px-4">{testCase.id}</td>
                  <td className="py-3 px-4 font-medium">{testCase.name}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{testCase.description}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">
                      {testCase.category}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      testCase.priority === 'high' 
                        ? 'bg-red-100 text-red-800' 
                        : testCase.priority === 'medium' 
                        ? 'bg-yellow-100 text-yellow-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {testCase.priority}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {result ? (
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(result.status)}`}>
                        {result.status}
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs">
                        待执行
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    {result ? `${(result.duration / 1000).toFixed(2)}s` : '-'}
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => runSingleTest(testCase.id)}
                      disabled={isRunning}
                      className="text-blue-500 hover:text-blue-700 text-sm font-medium"
                    >
                      运行
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
      {results.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4">测试详情</h2>
          <div className="space-y-4">
            {results.map((result, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold">
                    {systemTestCases.find(tc => tc.id === result.testCaseId)?.name}
                  </h3>
                  <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(result.status)}`}>
                    {result.status}
                  </span>
                </div>
                <div className="text-sm text-gray-600">
                  <p>耗时: {(result.duration / 1000).toFixed(2)}秒</p>
                  <p>时间: {new Date(result.timestamp).toLocaleString()}</p>
                  {result.error && (
                    <p className="text-red-600 mt-1">错误: {result.error}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TestReport;