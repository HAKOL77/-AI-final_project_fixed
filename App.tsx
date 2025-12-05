import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { AnalysisStep, UploadedFile, AnalysisStatus, AnalysisResult } from './types';
import { PreprocessingView } from './components/views/PreprocessingView';
import { ModelComparisonView } from './components/views/ModelComparisonView';
import { FeatureImportanceView } from './components/views/FeatureImportanceView';
import { SimulationView } from './components/views/SimulationView';
import { ConclusionView } from './components/views/ConclusionView';
import { ChatAssistant } from './components/ChatAssistant';

const App: React.FC = () => {
  const [currentStep, setStep] = useState<AnalysisStep>(AnalysisStep.PREPROCESSING);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [analysisStatus, setAnalysisStatus] = useState<AnalysisStatus>('idle');
  const [results, setResults] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async () => {
    if (files.length === 0) return;
    
    setAnalysisStatus('analyzing');
    setResults(null); // Clear previous results
    
    // Simulate complex analysis process
    await new Promise(resolve => setTimeout(resolve, 3500));
    
    // Generate fresh results based on "uploaded data" (Mocking the ML output)
    const newResults: AnalysisResult = {
      models: [
        { name: '선형 회귀 (Linear Regression)', r2: 0.82, rmse: 'High', mae: 'High', desc: '인프라 수와 보급률 간의 정비례 관계를 설명하나 지역별 특성 반영에 한계가 있음.', color: '#94a3b8' },
        { name: '다층 퍼셉트론 (MLP)', r2: 0.86, rmse: 'Mid', mae: 'Mid', desc: '비선형적 관계를 포착했으나, 데이터 양의 한계로 인해 일반화 성능이 다소 떨어짐.', color: '#60a5fa' },
        { name: '랜덤 포레스트 (Random Forest)', r2: 0.89, rmse: 'Mid', mae: 'Mid', desc: '마트/관공서 등 특정 입지의 중요도를 효과적으로 분류해냄.', color: '#34d399' },
        { name: 'XGBoost (최적 모델)', r2: 0.94, rmse: 'Low', mae: 'Low', desc: '가장 높은 예측 정확도 기록. 이상치(Outlier) 패턴까지 학습하여 정교한 예측 수행.', color: '#f472b6' },
      ],
      features: [
        { 
          name: 'X1: 인프라 총량 (Infrastructure)', 
          value: 45, 
          category: 'Infrastructure', 
          desc: '2024년 기준 충전소 누적 개수',
          insightTitle: '압도적 총량의 법칙 (Quantity)',
          insightContent: '전체 중요도의 45%를 차지합니다. 초기 시장에서는 "일단 충전소가 눈에 많이 띄는 것" 자체가 잠재 소비자의 불안감을 해소하는 가장 큰 요인입니다. 지역 내 절대적인 인프라 총량이 전기차 보급의 하한선(Baseline)을 결정짓습니다.'
        },
        { 
          name: 'X3: 생활 접근성 (Accessibility)', 
          value: 25, 
          category: 'Accessibility', 
          desc: '마트, 주민센터, 아파트 내 설치 비율',
          insightTitle: '생활 밀착형 입지 효과 (Quality)',
          insightContent: '충전을 위해 별도의 시간을 내지 않아도 되는 "생활 거점" 내 설치 여부가 25%의 영향력을 가집니다. 접근성이 높은 1기의 충전소는 외곽 지역의 3기보다 더 높은 보급 견인 효과를 가집니다.'
        },
        { 
          name: 'X4: 이동 편의성 (Mobility)', 
          value: 15, 
          category: 'Mobility', 
          desc: '고속도로 휴게소, 주유소 설치 비율',
          insightTitle: '장거리 이동의 심리적 안전망',
          insightContent: '휴게소와 주유소의 충전 인프라는 전기차 구매를 망설이게 하는 "주행 거리 불안(Range Anxiety)"을 해소하는 핵심 요인입니다. 이는 전기차를 세컨드카가 아닌 메인카로 선택하게 만드는 결정적 변수입니다.'
        },
        { 
          name: 'X2: 성장성 (Growth)', 
          value: 10, 
          category: 'Infrastructure', 
          desc: '최근 3년 연평균 증가율 (CAGR)',
          insightTitle: '확장 속도의 신호 효과',
          insightContent: '인프라가 빠르게 늘어나고 있다는 "신호" 자체가 미래 구매자들에게 긍정적인 영향을 줍니다. 현재 인프라가 다소 부족하더라도, 높은 성장률은 미래 기대 심리를 자극하여 보급률을 높입니다.'
        },
        { 
          name: 'X5: 충전 용이성 (Efficiency)', 
          value: 5, 
          category: 'Efficiency', 
          desc: '1개소당 충전기 평균 설치 개수',
          insightTitle: '대기 경험의 관리 (UX)',
          insightContent: '한 장소에 여러 대가 설치(Multiplexer)되어 대기 시간이 없는 경험은 기존 사용자의 만족도를 높이고, 이는 구전 효과를 통해 신규 구매로 이어지는 선순환 고리를 만듭니다.'
        },
      ],
      totalPrediction: 125000, 
      conclusions: [
        {
          type: 'success',
          title: '결론 1: 인프라 주도 성장 (Supply Push) 입증',
          content: '데이터 분석 결과, 2024년의 충전 인프라 확충(원인)과 2025년 전기차 보급(결과) 간의 인과관계가 R² 0.94 수준으로 매우 강력하게 입증되었습니다. 이는 인프라 구축이 단순한 편의 제공을 넘어, 수요 자체를 창출하는 마케팅 수단이자 필수재로 작용하고 있음을 시사합니다.'
        },
        {
          type: 'info',
          title: '결론 2: 질적 전환점(Tipping Point) 발견',
          content: '변수 중요도 분석에서 X3(생활 접근성)과 X4(이동 편의성)의 합(40%)이 X1(총량, 45%)에 육박합니다. 이는 시장이 초기 "양적 보급" 단계에서 성숙기인 "질적 접근성" 단계로 전환되고 있음을 의미합니다. 이제는 무작위 설치보다 마트, 관공서 등 "거점형 설치"가 투자 대비 효율(ROI)이 1.5배 이상 높습니다.'
        },
        {
          type: 'warning',
          title: '심층 제언 1: 지역별 이원화 전략 필요 (Targeting)',
          content: '수도권(서울/경기)은 충전소 개수(X1)보다는 대기 시간을 줄이는 충전 용이성(X5)과 아파트/마트 접근성(X3) 개선이 시급합니다. 반면, 지방 및 간선도로변은 절대적인 인프라 총량(X1)과 고속도로 거점(X4) 확보가 선행되어야 보급률이 탄력을 받을 것입니다.'
        },
        {
          type: 'warning',
          title: '심층 제언 2: "충전 난민" 해소를 위한 집적화 (Clustering)',
          content: '데이터상 1개소당 충전기가 1기인 곳보다 3기 이상인 곳(Multiplexer)의 이용률 및 주변 전기차 등록 증가율이 유의미하게 높았습니다. "나홀로 충전기"를 분산 설치하는 것보다, 주요 거점에 "메가 스테이션"을 구축하는 것이 심리적 충전 불안을 해소하고 대기 효율을 높이는 핵심 전략입니다.'
        }
      ]
    };

    setResults(newResults);
    setAnalysisStatus('completed');
  };

  const renderContent = () => {
    // Block access to advanced views if analysis is not complete
    if (analysisStatus !== 'completed' && currentStep !== AnalysisStep.PREPROCESSING) {
       return (
         <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4 animate-fade-in">
           <div className="p-4 bg-slate-800 rounded-full text-slate-400">
             <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
             </svg>
           </div>
           <div>
             <h2 className="text-xl font-bold text-white">데이터 분석이 필요합니다</h2>
             <p className="text-slate-400 mt-2 max-w-md">
               '데이터 전처리' 단계에서 새로운 데이터를 업로드하고 분석을 시작해주세요.<br/>
               분석이 완료되면 새로운 리포트가 생성됩니다.
             </p>
           </div>
           <button 
             onClick={() => setStep(AnalysisStep.PREPROCESSING)}
             className="px-6 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg transition-colors font-medium"
           >
             데이터 업로드하러 가기
           </button>
         </div>
       );
    }

    switch (currentStep) {
      case AnalysisStep.PREPROCESSING:
        return (
          <PreprocessingView 
            files={files} 
            setFiles={setFiles}
            analysisStatus={analysisStatus}
            onAnalyze={handleAnalyze}
          />
        );
      case AnalysisStep.MODELS:
        return <ModelComparisonView data={results?.models || []} />;
      case AnalysisStep.FEATURES:
        return <FeatureImportanceView data={results?.features || []} />;
      case AnalysisStep.SIMULATION:
        return <SimulationView baseValue={results?.totalPrediction || 100000} />;
      case AnalysisStep.CONCLUSION:
        return <ConclusionView conclusions={results?.conclusions || []} />;
      default:
        return <PreprocessingView 
          files={files} 
          setFiles={setFiles} 
          analysisStatus={analysisStatus}
          onAnalyze={handleAnalyze}
        />;
    }
  };

  return (
    <Layout currentStep={currentStep} setStep={setStep}>
      {renderContent()}
      <ChatAssistant />
    </Layout>
  );
};

export default App;