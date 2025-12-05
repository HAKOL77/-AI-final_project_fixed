export interface ModelPerformance {
  name: string;
  r2: number;
  rmse: string;
  mae: string;
  desc: string;
  color: string;
}

export interface FeatureImportance {
  name: string;
  value: number;
  category: 'Infrastructure' | 'Accessibility' | 'Mobility' | 'Efficiency';
  desc: string;
  insightTitle: string;
  insightContent: string;
}

export interface SimulationState {
  infraGrowth: number; // Percentage
  accessibilityScore: number; // Percentage
  mobilityScore: number; // Percentage
}

export interface AnalysisResult {
  models: ModelPerformance[];
  features: FeatureImportance[];
  totalPrediction: number;
  conclusions: {
    title: string;
    content: string;
    type: 'success' | 'warning' | 'info';
  }[];
}

export enum AnalysisStep {
  PREPROCESSING = 'preprocessing',
  MODELS = 'models',
  FEATURES = 'features',
  SIMULATION = 'simulation',
  CONCLUSION = 'conclusion'
}

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  status: 'pending' | 'processing' | 'done';
}

export type AnalysisStatus = 'idle' | 'analyzing' | 'completed';