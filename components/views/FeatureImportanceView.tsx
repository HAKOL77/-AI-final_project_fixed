import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { FeatureImportance } from '../../types';

interface FeatureImportanceViewProps {
  data: FeatureImportance[];
}

export const FeatureImportanceView: React.FC<FeatureImportanceViewProps> = ({ data }) => {
  const sortedData = [...data].sort((a, b) => b.value - a.value);

  return (
    <div className="space-y-8 animate-fade-in">
       <div>
        <h2 className="text-3xl font-bold text-white mb-2">변수 중요도 분석 (Feature Importance)</h2>
        <p className="text-slate-400">
          학습된 모델이 예측 과정에서 어떤 변수를 가장 중요하게 활용했는지 분석한 결과입니다.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Section */}
        <div className="lg:col-span-1 bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-sm h-fit lg:sticky lg:top-6">
           <h3 className="text-lg font-semibold text-white mb-6">영향력 분포 (SHAP Values)</h3>
           <ResponsiveContainer width="100%" height={400}>
            <BarChart
              layout="vertical"
              data={sortedData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
              <XAxis type="number" stroke="#94a3b8" domain={[0, 60]} hide />
              <YAxis 
                dataKey="name" 
                type="category" 
                stroke="#e2e8f0" 
                width={100} 
                tick={{fontSize: 11, fontWeight: 600}} 
                tickFormatter={(val) => val.split(':')[0]}
              />
              <Tooltip 
                 cursor={{fill: '#334155', opacity: 0.4}}
                 contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f8fafc' }}
                 formatter={(value: number) => [`${value}%`, 'Importance']}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={32}>
                {sortedData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={
                      index === 0 ? '#0ea5e9' : 
                      index === 1 ? '#2dd4bf' : 
                      index === 2 ? '#a855f7' : 
                      '#64748b'
                    } 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Detailed Insights Section */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-semibold text-white mb-2 px-2">데이터 기반 인사이트</h3>
          {sortedData.map((feature, idx) => (
            <div 
              key={feature.name} 
              className={`border p-5 rounded-xl flex gap-5 transition-all hover:translate-x-1 ${
                idx < 3 ? 'bg-slate-900 border-slate-800' : 'bg-slate-900/50 border-slate-800/50'
              }`}
            >
              <div className={`flex flex-col items-center justify-center w-16 h-16 rounded-xl shrink-0 font-bold text-xl shadow-lg
                ${idx === 0 ? 'bg-brand-500/20 text-brand-400 ring-1 ring-brand-500/50' : 
                  idx === 1 ? 'bg-teal-500/20 text-teal-400 ring-1 ring-teal-500/50' : 
                  idx === 2 ? 'bg-purple-500/20 text-purple-400 ring-1 ring-purple-500/50' : 
                  'bg-slate-800 text-slate-400 border border-slate-700'}`}>
                {feature.value}<span className="text-xs font-normal opacity-70">%</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-mono px-2 py-0.5 rounded ${
                    idx === 0 ? 'bg-brand-900 text-brand-300' : 
                    idx === 1 ? 'bg-teal-900 text-teal-300' : 
                    idx === 2 ? 'bg-purple-900 text-purple-300' : 
                    'bg-slate-800 text-slate-400'
                  }`}>
                    Rank {idx + 1}
                  </span>
                  <h4 className={`font-bold text-lg ${
                    idx === 0 ? 'text-brand-100' : 'text-slate-200'
                  }`}>
                    {feature.insightTitle}
                  </h4>
                </div>
                
                <p className="text-slate-400 text-sm leading-relaxed mt-2">
                  {feature.insightContent}
                </p>
                <p className="text-xs text-slate-500 mt-2 pt-2 border-t border-slate-800/50">
                  Variable: {feature.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};