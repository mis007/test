import React, { useState, useEffect } from 'react';
import { useNavigate } from 'wouter';
import { invoke } from '../services/api';
import { notificationManager } from '../components/common/UIComponents';

interface ContentUpload {
  id: string;
  userId: string;
  contentType: string;
  contentText?: string;
  status: string;
  uploadTime: number;
  qualityScore?: number;
}

const ContentReview: React.FC = () => {
  const navigate = useNavigate();
  const [pendingUploads, setPendingUploads] = useState<ContentUpload[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPendingUploads();
  }, []);

  const fetchPendingUploads = async () => {
    try {
      setLoading(true);
      const result = await invoke('get_pending_uploads');
      setPendingUploads(result);
    } catch (error) {
      notificationManager.show('error', '获取失败', error.toString());
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      // 在实际实现中，这里会调用后端API更新状态
      // await invoke('update_content_status', { id, status: 'approved' });
      notificationManager.show('success', '操作成功', `内容 ${id} 已批准`);
      // 重新获取待审核内容
      fetchPendingUploads();
    } catch (error) {
      notificationManager.show('error', '操作失败', error.toString());
    }
  };

  const handleReject = async (id: string) => {
    try {
      // 在实际实现中，这里会调用后端API更新状态
      // await invoke('update_content_status', { id, status: 'rejected' });
      notificationManager.show('success', '操作成功', `内容 ${id} 已拒绝`);
      // 重新获取待审核内容
      fetchPendingUploads();
    } catch (error) {
      notificationManager.show('error', '操作失败', error.toString());
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="flex items-center mb-4">
        <button 
          className="mr-4 text-gray-600"
          onClick={() => navigate(-1)}
        >
          ← 返回
        </button>
        <h1 className="text-xl font-bold">内容审核</h1>
      </div>
      
      <div className="mb-4 p-4 bg-white rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-2">待审核内容</h2>
        <p className="text-gray-600">共 {pendingUploads.length} 项待审核</p>
      </div>
      
      {pendingUploads.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">暂无待审核内容</p>
        </div>
      ) : (
        <div className="space-y-4">
          {pendingUploads.map((upload) => (
            <div key={upload.id} className="p-4 bg-white rounded-lg shadow">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold">ID: {upload.id}</h3>
                  <p className="text-sm text-gray-600">用户: {upload.userId}</p>
                  <p className="text-sm text-gray-600">类型: {upload.contentType}</p>
                </div>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">
                  待审核
                </span>
              </div>
              
              {upload.contentText && (
                <div className="mb-3">
                  <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded">
                    {upload.contentText.substring(0, 100)}...
                  </p>
                </div>
              )}
              
              {upload.qualityScore && (
                <div className="mb-3">
                  <p className="text-sm">
                    质量评分: <span className="font-semibold">{upload.qualityScore.toFixed(2)}</span>
                  </p>
                </div>
              )}
              
              <div className="flex space-x-2">
                <button
                  onClick={() => handleApprove(upload.id)}
                  className="flex-1 py-2 px-3 bg-green-500 text-white rounded hover:bg-green-600 transition-colors text-sm"
                >
                  批准
                </button>
                <button
                  onClick={() => handleReject(upload.id)}
                  className="flex-1 py-2 px-3 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-sm"
                >
                  拒绝
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ContentReview;