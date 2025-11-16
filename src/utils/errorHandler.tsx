// 全局错误类型定义
export class AppError extends Error {
  constructor(
    public code: string,
    public message: string,
    public details?: any,
    public originalError?: Error
  ) {
    super(message);
    this.name = 'AppError';
  }
}

// 错误类型枚举
export enum ErrorCode {
  // 网络错误
  NETWORK_ERROR = 'NETWORK_ERROR',
  TIMEOUT_ERROR = 'TIMEOUT_ERROR',
  
  // API错误
  API_ERROR = 'API_ERROR',
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  
  // 数据错误
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  NOT_FOUND = 'NOT_FOUND',
  
  // 系统错误
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  DATABASE_ERROR = 'DATABASE_ERROR',
  
  // 用户错误
  USER_INPUT_ERROR = 'USER_INPUT_ERROR',
}

// 错误处理服务
class ErrorHandler {
  // 处理API调用错误
  handleApiError(error: any): AppError {
    console.error('API Error:', error);
    
    // 如果已经是AppError，直接返回
    if (error instanceof AppError) {
      return error;
    }
    
    // 处理网络错误
    if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
      return new AppError(
        ErrorCode.NETWORK_ERROR,
        '网络连接失败，请检查网络设置',
        { originalError: error }
      );
    }
    
    // 处理超时错误
    if (error.code === 'ECONNABORTED' || error.name === 'TimeoutError') {
      return new AppError(
        ErrorCode.TIMEOUT_ERROR,
        '请求超时，请稍后重试',
        { originalError: error }
      );
    }
    
    // 处理HTTP错误
    if (error.response) {
      const { status, data } = error.response;
      
      switch (status) {
        case 400:
          return new AppError(
            ErrorCode.VALIDATION_ERROR,
            data.message || '请求参数错误',
            { originalError: error, response: data }
          );
        case 401:
          return new AppError(
            ErrorCode.UNAUTHORIZED,
            '未授权访问，请重新登录',
            { originalError: error }
          );
        case 403:
          return new AppError(
            ErrorCode.FORBIDDEN,
            '访问被拒绝，权限不足',
            { originalError: error }
          );
        case 404:
          return new AppError(
            ErrorCode.NOT_FOUND,
            '请求的资源未找到',
            { originalError: error }
          );
        case 500:
          return new AppError(
            ErrorCode.INTERNAL_ERROR,
            '服务器内部错误，请稍后重试',
            { originalError: error }
          );
        default:
          return new AppError(
            ErrorCode.API_ERROR,
            `API调用失败 (${status})`,
            { originalError: error, status, response: data }
          );
      }
    }
    
    // 默认错误处理
    return new AppError(
      ErrorCode.INTERNAL_ERROR,
      '未知错误，请稍后重试',
      { originalError: error }
    );
  }
  
  // 处理用户输入错误
  handleUserInputError(field: string, message: string): AppError {
    return new AppError(
      ErrorCode.USER_INPUT_ERROR,
      message,
      { field }
    );
  }
  
  // 处理验证错误
  handleValidationError(errors: Record<string, string>): AppError {
    const errorMessages = Object.values(errors).join('; ');
    return new AppError(
      ErrorCode.VALIDATION_ERROR,
      errorMessages,
      { errors }
    );
  }
  
  // 记录错误日志
  logError(error: AppError | Error, context?: string) {
    const errorInfo = {
      timestamp: new Date().toISOString(),
      message: error.message,
      stack: error.stack,
      context,
      ...(error instanceof AppError ? {
        code: error.code,
        details: error.details
      } : {})
    };
    
    // 在生产环境中，这里可以发送错误日志到服务器
    console.error('Application Error:', errorInfo);
  }
  
  // 显示用户友好的错误消息
  displayUserMessage(error: AppError): string {
    // 根据错误类型返回用户友好的消息
    switch (error.code) {
      case ErrorCode.NETWORK_ERROR:
        return '网络连接失败，请检查网络设置后重试';
      case ErrorCode.TIMEOUT_ERROR:
        return '请求超时，请稍后重试';
      case ErrorCode.UNAUTHORIZED:
        return '登录已过期，请重新登录';
      case ErrorCode.FORBIDDEN:
        return '您没有权限执行此操作';
      case ErrorCode.NOT_FOUND:
        return '请求的资源未找到';
      case ErrorCode.INTERNAL_ERROR:
        return '服务器出现错误，请稍后重试';
      default:
        return error.message || '操作失败，请稍后重试';
    }
  }
}

// 创建全局错误处理实例
export const errorHandler = new ErrorHandler();

// React错误边界组件
import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: AppError; resetError: () => void }>;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: AppError | null;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    // 更新 state 使下一次渲染可以显示降级 UI
    return { hasError: true, error: errorHandler.handleApiError(error) };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // 记录错误日志
    errorHandler.logError(error, 'React Error Boundary');
    console.error('Error Boundary caught an error:', error, errorInfo);
  }

  resetError = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError && this.state.error) {
      // 如果指定了 fallback 组件，使用它来显示错误
      if (this.props.fallback) {
        const FallbackComponent = this.props.fallback;
        return <FallbackComponent error={this.state.error} resetError={this.resetError} />;
      }
      
      // 默认错误显示
      return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
          <div className="text-center p-8 bg-white rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-red-600 mb-4">出错了</h2>
            <p className="text-gray-700 mb-4">{errorHandler.displayUserMessage(this.state.error)}</p>
            <button
              onClick={this.resetError}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              重试
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}