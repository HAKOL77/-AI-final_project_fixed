import React, { useState, useEffect } from 'react';
import { RefreshCw, TrendingUp } from 'lucide-react';
import { SimulationState } from '../../types';

interface SimulationViewProps {
  baseValue: number;
}

export const SimulationView: React.FC<SimulationViewProps> = ({ baseValue }) => {
  const [params, setParams] = useState<SimulationState>({
    infraGrowth: 0,
    accessibilityScore: 0,
    mobilityScore: 0,
  });

  const [prediction, setPrediction] = useState(baseValue);
  const [growthRate, setGrowthRate] = useState(0);

  // Generic Weights for simulation
  const WEIGHTS = {
    var1: 1.0, 
    var2: 1.5,
    var3: 1.2
  };

  useEffect(() => {
    // Simulation formula
    const factor1Impact = (params.infraGrowth * (baseValue * 0.02)) * WEIGHTS.var1; 
    const factor2Impact = (params.accessibilityScore * (baseValue * 0.02)) * WEIGHTS.var2;
    const factor3Impact = (params.mobilityScore * (baseValue * 0.02)) * WEIGHTS.var3;

    const newTotal = baseValue + factor1Impact + factor2Impact + factor3Impact;
    
    setPrediction(Math.floor(newTotal));
    setGrowthRate(baseValue > 0 ? ((newTotal - baseValue) / baseValue) * 100 : 0);
  }, [params, baseValue]);

  const Slider = ({ label, value, setter, color }: any) => (
    <div className="space-y-3">
      <div className="flex justify-between">
        <label className="text-sm font-medium text-slate-300">{label}</label>
        <span className={`text-sm font-bold ${color}`}>+{value}%</span>
      </div>
      <input
        type="range"
        min="0"
        max="50"
        value={value}
        onChange={(e) => setter(parseInt(e.target.value))}
        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-500"
      />
      <div className="flex justify-between text-xs text-slate-500">
        <span>현재 수준</span>
        <span>+50% 증가 시</span>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in">
       <div>
        <h2 className="text-3xl font-bold text-white mb-2">시나리오 시뮬레이션 (Scenario Simulator)</h2>
        <p className="text-slate-400">
          주요 변수의 변화에 따른 결과 예측 시뮬레이션입니다. 슬라이더를 조정하여 미래 변화를 예측해보세요.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Controls */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 space-y-8">
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <span className="p-1 bg-brand-500 rounded"></span> 변수 조정 (Parameter Tuning)
          </h3>
          
          <Slider 
            label="X1: 인프라 총량 (양적 확대)" 
            value={params.infraGrowth} 
            setter={(v: number) => setParams({...params, infraGrowth: v})}
            color="text-blue-400"
          />
          
          <Slider 
            label="X3: 생활 접근성 (마트/관공서 비율 확대)" 
            value={params.accessibilityScore} 
            setter={(v: number) => setParams({...params, accessibilityScore: v})}
            color="text-teal-400"
          />
          
          <Slider 
            label="X4: 이동 편의성 (고속도로 거점 확대)" 
            value={params.mobilityScore} 
            setter={(v: number) => setParams({...params, mobilityScore: v})}
            color="text-purple-400"
          />

          <button 
            onClick={() => setParams({infraGrowth: 0, accessibilityScore: 0, mobilityScore: 0})}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-white transition-colors"
          >
            <RefreshCw size={14} /> 초기화
          </button>
        </div>

        {/* Results */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-32 bg-brand-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
          
          <h3 className="text-lg text-slate-400 font-medium mb-2 relative z-10">예상 보급 대수 (Target Value)</h3>
          <div className="text-5xl md:text-6xl font-bold text-white mb-4 relative z-10 tabular-nums">
            {prediction.toLocaleString()}
          </div>

          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg w-fit ${growthRate > 0 ? 'bg-green-500/20 text-green-400' : 'bg-slate-800 text-slate-400'}`}>
            <TrendingUp size={20} />
            <span className="font-bold text-lg">+{growthRate.toFixed(1)}%</span>
            <span className="text-sm opacity-80">증가 예상</span>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-800 relative z-10">
            <h4 className="font-bold text-white mb-2">시뮬레이션 인사이트 (Insight)</h4>
            <p className="text-slate-400 text-sm leading-relaxed">
              X3(생활 접근성) 개선 시 X1(단순 총량) 대비 약 1.5배 높은 보급 증대 효과가 예측됩니다. 
              이는 양적 팽창보다 마트/관공서 등 '유효 입지' 선점이 더 효율적임을 시사합니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};