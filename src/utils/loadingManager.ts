import React, { useState, useEffect, ReactNode } from 'react';

interface LoadingState {
  [key: string]: boolean;
}

class LoadingManager {
  private states: LoadingState = {};
  private listeners: Array<(states: LoadingState) => void> = [];

  subscribe(listener: (states: LoadingState) => void) {
    this.listeners.push(listener);
    listener(this.states);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  startLoading(key: string) {
    this.states = { ...this.states, [key]: true };
    this.notifyListeners();
  }

  stopLoading(key: string) {
    this.states = { ...this.states, [key]: false };
    this.notifyListeners();
  }

  isLoading(key: string): boolean {
    return this.states[key] || false;
  }

  isAnyLoading(): boolean {
    return Object.values(this.states).some(loading => loading);
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener(this.states));
  }
}

export const loadingManager = new LoadingManager();

// 加载状态Hook
export const useLoading = (key: string) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = loadingManager.subscribe((states) => {
      setLoading(states[key] || false);
    });

    return unsubscribe;
  }, [key]);

  return loading;
};

// 全局加载状态Hook
export const useGlobalLoading = () => {
  const [globalLoading, setGlobalLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = loadingManager.subscribe((states) => {
      setGlobalLoading(loadingManager.isAnyLoading());
    });

    return unsubscribe;
  }, []);

  return globalLoading;
};

// 加载状态组件
interface LoadingStateProps {
  children: ReactNode;
  loadingKey: string;
  isLoading?: boolean;
  delay?: number; // 延迟显示加载状态，避免快速操作的闪烁
}

export const LoadingState: React.FC<LoadingStateProps> = ({ 
  children, 
  loadingKey, 
  isLoading, 
  delay = 200 
}) => {
  const [showLoader, setShowLoader] = useState(false);
  const [delayTimer, setDelayTimer] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (delayTimer) {
      clearTimeout(delayTimer);
    }

    if (isLoading) {
      const timer = setTimeout(() => {
        setShowLoader(true);
      }, delay);
      setDelayTimer(timer);
    } else {
      setShowLoader(false);
    }

    return () => {
      if (delayTimer) {
        clearTimeout(delayTimer);
      }
    };
  }, [isLoading, delay]);

  useEffect(() => {
    if (isLoading) {
      loadingManager.startLoading(loadingKey);
    } else {
      loadingManager.stopLoading(loadingKey);
    }

    return () => {
      loadingManager.stopLoading(loadingKey);
    };
  }, [isLoading, loadingKey]);

  // 简化返回值以修复错误
  if (isLoading && showLoader) {
    return React.createElement('div', { className: 'flex justify-center items-center h-full' },
      React.createElement('div', { className: 'animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500' })
    );
  }

  return React.createElement(React.Fragment, null, children);
};

// 全局加载覆盖组件
export const GlobalLoadingOverlay: React.FC = () => {
  const globalLoading = useGlobalLoading();

  if (!globalLoading) {
    return null;
  }

  return React.createElement('div', { className: 'fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50' },
    React.createElement('div', { className: 'animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500' })
  );
};