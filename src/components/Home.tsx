import React from 'react';
import { useNavigate } from 'wouter';

const Home: React.FC = () => {
  const [navigate] = useNavigate();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-center mb-6">东里村AI导览</h1>
      <button className="w-full p-4 bg-red-600 text-white rounded mb-4" 
              onClick={() => navigate('/route/red')}>
        红色革命之旅
      </button>
      <button className="w-full p-4 bg-green-600 text-white rounded" 
              onClick={() => navigate('/route/green')}>
        自然生态路线
      </button>
    </div>
  );
};

export default Home;