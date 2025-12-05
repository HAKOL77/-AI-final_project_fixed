import React from 'react';
import { CheckCircle2, AlertTriangle, Info } from 'lucide-react';

interface ConclusionViewProps {
  conclusions: {
    title: string;
    content: string;
    type: 'success' | 'warning' | 'info';
  }[];
}

export const ConclusionView: React.FC<ConclusionViewProps> = ({ conclusions }) => {
  return (
    <div className="space-y-8 animate-fade-in max-w-4xl">
       <div>
        <h2 className="text-3xl font-bold text-white mb-2">분석 결과 요약 (Report)</h2>
        <p className="text-slate-400">
          데이터 분석을 통해 도출된 핵심 발견점입니다.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {conclusions.map((item, idx) => (
          <div key={idx} className={`bg-slate-800 p-6 rounded-xl border-l-4 ${
            item.type === 'success' ? 'border-brand-500' : 
            item.type === 'warning' ? 'border-yellow-500' : 'border-teal-500'
          }`}>
            <h3 className="flex items-center gap-2 text-xl font-bold text-white mb-4">
              {item.type === 'success' ? <CheckCircle2 className="text-brand-500" /> : 
               item.type === 'warning' ? <AlertTriangle className="text-yellow-500" /> : 
               <Info className="text-teal-500" />}
              {item.title}
            </h3>
            <p className="text-slate-300 leading-relaxed">
              {item.content}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-8 mt-8 text-center">
        <p className="text-slate-500">
          추가적인 상세 분석이 필요하다면 화면 우측 하단의 <strong>AI 분석가</strong>에게 질문해보세요.
        </p>
      </div>
    </div>
  );
};