import React, { useState } from 'react';
import { useNavigate } from 'wouter';
import { invoke } from '../services/api';
import { notificationManager } from '../components/common/UIComponents';

const ContentUpload: React.FC = () => {
  const navigate = useNavigate();
  const [userId, setUserId] = useState('');
  const [contentType, setContentType] = useState('text');
  const [contentText, setContentText] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = async () => {
    if (!userId) {
      notificationManager.show('error', '上传失败', '请填写用户ID');
      return;
    }

    if (contentType === 'text' && !contentText) {
      notificationManager.show('error', '上传失败', '请填写文本内容');
      return;
    }

    setIsUploading(true);
    
    try {
      const result = await invoke('upload_content', {
        uploadRequest: {
          userId,
          contentType,
          contentText: contentType === 'text' ? contentText : null,
          filePath: null, // 在实际实现中，这里会是文件路径
          metadata: null
        }
      });
      
      notificationManager.show('success', '上传成功', `内容已上传，ID: ${result}`);
      // 清空表单
      setUserId('');
      setContentText('');
    } catch (error) {
      notificationManager.show('error', '上传失败', error.toString());
    } finally {
      setIsUploading(false);
    }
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
        <h1 className="text-xl font-bold">内容上传</h1>
      </div>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">用户ID</label>
        <input
          type="text"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md"
          placeholder="请输入用户ID"
        />
      </div>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">内容类型</label>
        <select
          value={contentType}
          onChange={(e) => setContentType(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md"
        >
          <option value="text">文本</option>
          <option value="image">图片</option>
          <option value="audio">音频</option>
        </select>
      </div>
      
      {contentType === 'text' && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">文本内容</label>
          <textarea
            value={contentText}
            onChange={(e) => setContentText(e.target.value)}
            rows={6}
            className="w-full p-2 border border-gray-300 rounded-md"
            placeholder="请输入文本内容"
          />
        </div>
      )}
      
      {contentType === 'image' && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">图片上传</label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <p className="text-gray-500">点击选择图片文件</p>
            <p className="text-sm text-gray-400 mt-1">支持JPG/JPEG/PNG格式，大小不超过2MB</p>
          </div>
        </div>
      )}
      
      {contentType === 'audio' && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">音频上传</label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <p className="text-gray-500">点击选择音频文件</p>
            <p className="text-sm text-gray-400 mt-1">支持MP3格式，时长不超过5分钟</p>
          </div>
        </div>
      )}
      
      <button
        onClick={handleUpload}
        disabled={isUploading}
        className={`w-full py-2 px-4 rounded-md text-white ${
          isUploading ? 'bg-gray-400' : 'bg-blue-500 hover:bg-blue-600'
        }`}
      >
        {isUploading ? '上传中...' : '上传内容'}
      </button>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h2 className="text-lg font-semibold text-blue-800 mb-2">上传说明</h2>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• 文本内容建议包含景点介绍、历史背景等信息</li>
          <li>• 图片需清晰，能展示景点特色</li>
          <li>• 音频内容需语音清晰，无杂音</li>
          <li>• 上传后内容将经过质量评估</li>
        </ul>
      </div>
    </div>
  );
};

export default ContentUpload;