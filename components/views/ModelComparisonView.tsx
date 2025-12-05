import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { ModelPerformance } from '../../types';

interface ModelComparisonViewProps {
  data: ModelPerformance[];
}

export const ModelComparisonView: React.FC<ModelComparisonViewProps> = ({ data }) => {
  return (
    <div className="space-y-8 animate-fade-in">
       <div>
        <h2 className="text-3xl font-bold text-white mb-2">모델 성능 평가 비교</h2>
        <p className="text-slate-400">
          업로드된 데이터를 기반으로 4가지 머신러닝 모델을 학습시켰습니다.
          아래 차트는 각 모델의 예측 정확도(R² Score)를 비교합니다.
        </p>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-sm h-[400px]">
        <h3 className="text-lg font-semibold text-white mb-6">모델별 결정계수 (R² Score)</h3>
        <ResponsiveContainer width="100%" height="85%">
          <BarChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis dataKey="name" stroke="#94a3b8" tick={{fontSize: 12}} />
            <YAxis stroke="#94a3b8" domain={[0.6, 1.0]} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f8fafc' }}
              itemStyle={{ color: '#f8fafc' }}
              formatter={(value: number) => [value.toFixed(2), 'R² Score']}
            />
            <Legend />
            <Bar dataKey="r2" name="R² Score (Accuracy)" radius={[4, 4, 0, 0]} barSize={60}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.map((model) => (
          <div key={model.name} className={`p-4 rounded-lg border ${model.name.includes('Best') || model.name.includes('Selected') ? 'bg-slate-800 border-brand-500 ring-1 ring-brand-500' : 'bg-slate-900 border-slate-700'}`}>
            <div className="flex justify-between items-start mb-2">
              <h4 className={`font-bold ${model.name.includes('Best') || model.name.includes('Selected') ? 'text-brand-400' : 'text-slate-300'}`}>{model.name}</h4>
              <span className="text-xs font-mono px-2 py-1 bg-slate-950 rounded text-slate-400">R²: {model.r2}</span>
            </div>
            <p className="text-xs text-slate-400 mb-3 h-10">{model.desc}</p>
            <div className="flex gap-2 text-xs">
              <span className="px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700">RMSE: {model.rmse}</span>
              <span className="px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700">MAE: {model.mae}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};