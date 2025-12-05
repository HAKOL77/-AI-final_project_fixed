import React, { useState, useEffect } from 'react';
import { UploadCloud, FileSpreadsheet, Trash2, Play, CheckCircle2, Loader2, FileText, Database, AlertCircle } from 'lucide-react';
import { UploadedFile, AnalysisStatus } from '../../types';

interface PreprocessingViewProps {
  files: UploadedFile[];
  setFiles: (files: UploadedFile[]) => void;
  analysisStatus: AnalysisStatus;
  onAnalyze: () => void;
}

export const PreprocessingView: React.FC<PreprocessingViewProps> = ({ files, setFiles, analysisStatus, onAnalyze }) => {
  const [logs, setLogs] = useState<string[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles: UploadedFile[] = Array.from(e.target.files).map((file: File) => ({
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: file.size,
        type: file.name.split('.').pop() || 'csv',
        status: 'pending'
      }));
      setFiles([...files, ...newFiles]);
    }
  };

  const removeFile = (id: string) => {
    setFiles(files.filter(f => f.id !== id));
  };

  // Simulate logging during analysis
  useEffect(() => {
    if (analysisStatus === 'analyzing') {
      setLogs([]);
      const logMessages = [
        "System initialized...",
        "Reading uploaded files...",
        "Merging datasets by key='Region'...",
        "Detecting missing values... 0 found.",
        "Generating derived features: [Infrastructure Density, Accessibility Score]...",
        "Splitting data: Train (80%) / Test (20%)...",
        "Training XGBoost Regressor...",
        "Training Random Forest...",
        "Calculating Feature Importance (SHAP values)...",
        "Analysis Complete."
      ];

      let delay = 0;
      logMessages.forEach((msg, index) => {
        delay += Math.random() * 500 + 300;
        setTimeout(() => {
          setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
        }, delay);
      });
    }
  }, [analysisStatus]);

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">데이터 업로드 및 분석</h2>
        <p className="text-slate-400">
          분석할 데이터 파일(CSV, Excel)을 업로드하세요. 여러 개의 파일을 통합하여 분석할 수 있습니다.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Upload Area */}
        <div className="space-y-6">
          {/* Dropzone */}
          <div className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-colors ${
            analysisStatus === 'analyzing' ? 'border-slate-700 bg-slate-800/30 opacity-50 cursor-not-allowed' : 'border-slate-600 hover:border-brand-500 hover:bg-slate-800/50'
          }`}>
            <input 
              type="file" 
              multiple 
              accept=".csv,.xlsx,.xls,.json"
              onChange={handleFileChange}
              disabled={analysisStatus === 'analyzing'}
              className="hidden" 
              id="file-upload" 
            />
            <label htmlFor="file-upload" className={`cursor-pointer flex flex-col items-center w-full h-full ${analysisStatus === 'analyzing' ? 'pointer-events-none' : ''}`}>
              <div className="p-4 bg-brand-500/10 rounded-full text-brand-500 mb-4">
                <UploadCloud size={32} />
              </div>
              <h3 className="text-lg font-semibold text-white">파일을 드래그하거나 클릭하여 업로드</h3>
              <p className="text-sm text-slate-500 mt-2">CSV, Excel, JSON files supported</p>
            </label>
          </div>

          {/* File List */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
            <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-900/50">
              <h3 className="font-semibold text-slate-200 flex items-center gap-2">
                <Database size={16} /> 업로드된 파일 ({files.length})
              </h3>
              {files.length > 0 && analysisStatus === 'idle' && (
                <button 
                  onClick={() => setFiles([])}
                  className="text-xs text-red-400 hover:text-red-300 hover:underline"
                >
                  전체 삭제
                </button>
              )}
            </div>
            
            <div className="divide-y divide-slate-700 max-h-[300px] overflow-y-auto">
              {files.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-sm">
                  업로드된 파일이 없습니다.
                </div>
              ) : (
                files.map((file) => (
                  <div key={file.id} className="p-4 flex items-center justify-between hover:bg-slate-700/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-emerald-500/10 rounded text-emerald-500">
                        {file.type === 'csv' ? <FileText size={18} /> : <FileSpreadsheet size={18} />}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-200">{file.name}</p>
                        <p className="text-xs text-slate-500">{formatSize(file.size)}</p>
                      </div>
                    </div>
                    {analysisStatus === 'idle' && (
                      <button 
                        onClick={() => removeFile(file.id)}
                        className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                    {analysisStatus === 'completed' && (
                      <div className="text-emerald-500">
                        <CheckCircle2 size={18} />
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
          
          {/* Action Button */}
          <button
            onClick={onAnalyze}
            disabled={files.length === 0 || analysisStatus !== 'idle'}
            className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
              files.length === 0 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : analysisStatus === 'analyzing'
                  ? 'bg-brand-600/50 text-white cursor-wait'
                  : analysisStatus === 'completed'
                    ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                    : 'bg-brand-600 text-white hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-500/20'
            }`}
          >
            {analysisStatus === 'idle' && (
              <>
                <Play size={20} fill="currentColor" />
                데이터 분석 시작
              </>
            )}
            {analysisStatus === 'analyzing' && (
              <>
                <Loader2 size={20} className="animate-spin" />
                분석 진행 중...
              </>
            )}
            {analysisStatus === 'completed' && (
              <>
                <CheckCircle2 size={20} />
                분석 완료 (다시하기)
              </>
            )}
          </button>
          
          {analysisStatus === 'completed' && (
            <div className="flex items-center gap-2 text-sm text-slate-400 bg-slate-800/50 p-3 rounded-lg border border-slate-700">
               <AlertCircle size={16} className="text-brand-500" />
               <span>분석이 완료되었습니다. 좌측 메뉴를 통해 <strong>모델 성능</strong> 및 <strong>결과</strong>를 확인하세요.</span>
            </div>
          )}
        </div>

        {/* Right Column: Terminal / Status */}
        <div className="flex flex-col h-full min-h-[500px]">
           <div className="bg-slate-900 border border-slate-700 rounded-xl p-1 flex-1 flex flex-col font-mono text-sm shadow-inner">
             <div className="flex items-center gap-2 px-4 py-2 border-b border-slate-800 bg-slate-950 rounded-t-lg">
               <div className="flex gap-1.5">
                 <div className="w-3 h-3 rounded-full bg-red-500"></div>
                 <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                 <div className="w-3 h-3 rounded-full bg-green-500"></div>
               </div>
               <span className="ml-2 text-slate-500 text-xs">analysis_kernel.py</span>
             </div>
             
             <div className="flex-1 p-4 overflow-y-auto space-y-2" style={{ fontFamily: 'monospace' }}>
                {logs.length === 0 && analysisStatus === 'idle' && (
                  <div className="text-slate-600 mt-20 text-center">
                    <p>Ready to process data...</p>
                    <p className="text-xs mt-2">Waiting for user input.</p>
                  </div>
                )}
                {logs.map((log, i) => (
                  <div key={i} className="text-emerald-400/90 break-words animate-fade-in">
                    <span className="text-slate-600 mr-2">$</span>
                    {log}
                  </div>
                ))}
                {analysisStatus === 'analyzing' && (
                  <div className="text-brand-500 animate-pulse">
                     <span className="text-slate-600 mr-2">$</span>
                     Processing..._
                  </div>
                )}
             </div>
           </div>
        </div>

      </div>
    </div>
  );
};