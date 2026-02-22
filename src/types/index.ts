// Darpan AI - Type Definitions

export type UserRole = 'principal' | 'iqac_coordinator' | 'hod' | 'faculty' | 'accountant' | 'cas_admin';

export type CollegeType = 'affiliated' | 'autonomous' | 'constituent';

export type AccreditationCycle = 1 | 2 | 3 | 4;

export type MetricType = 'quantitative' | 'qualitative';

export type NarrativeStatus = 'ai_draft' | 'in_review' | 'approved' | 'locked';

export type DocumentStatus = 'valid' | 'expired' | 'expiring_soon';

export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'overdue';

export type DVVStatus = 'pending' | 'responded' | 'accepted';

export interface User {
  id: string;
  institution_id: string;
  name: string;
  email: string;
  role: UserRole;
  criterion_assigned?: number[];
  avatar?: string;
  created_at: string;
}

export interface Institution {
  id: string;
  name: string;
  aishe_code: string;
  type: CollegeType;
  ugc_2f: boolean;
  ugc_12b: boolean;
  parent_university: string;
  state: string;
  district: string;
  city: string;
  year_established: number;
  current_cycle: AccreditationCycle;
  principal_name: string;
  principal_email: string;
  principal_phone: string;
  iqac_coordinator_name: string;
  iqac_coordinator_email: string;
  logo?: string;
  created_at: string;
}

export interface Criterion {
  id: number;
  name: string;
  weightage: number;
  keyIndicators: KeyIndicator[];
}

export interface KeyIndicator {
  id: string;
  name: string;
  criterionId: number;
  metrics: Metric[];
}

export interface Metric {
  id: string;
  name: string;
  description: string;
  type: MetricType;
  maxScore: number;
  keyIndicatorId: string;
  formula?: string;
  evidenceRequired: string[];
}

export interface MetricData {
  id: string;
  institution_id: string;
  metric_id: string;
  academic_year: string;
  value: Record<string, any>;
  calculated_score: number;
  max_score: number;
  last_updated: string;
  updated_by: string;
}

export interface MetricNarrative {
  id: string;
  institution_id: string;
  metric_id: string;
  ai_draft: string;
  final_text: string;
  word_count: number;
  status: NarrativeStatus;
  ai_model_used: string;
  approved_by?: string;
  approved_at?: string;
  version: number;
}

export interface Document {
  id: string;
  institution_id: string;
  file_name: string;
  file_path: string;
  file_type: string;
  file_size: number;
  metric_tags: string[];
  ai_extracted_data?: Record<string, any>;
  expiry_date?: string;
  status: DocumentStatus;
  uploaded_by: string;
  uploaded_by_name?: string;
  uploaded_at: string;
}

export interface Task {
  id: string;
  institution_id: string;
  title: string;
  description: string;
  assigned_to: string;
  assigned_to_name?: string;
  assigned_by: string;
  criterion_id?: number;
  metric_id?: string;
  due_date: string;
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high';
  created_at: string;
}

export interface DVVDeviation {
  id: string;
  institution_id: string;
  metric_id: string;
  metric_name?: string;
  naac_deviation_text: string;
  naac_verified_value: string;
  institution_original_value: string;
  ai_response_draft: string;
  final_response: string;
  additional_documents?: Document[];
  status: DVVStatus;
  deadline: string;
}

export interface AQARReport {
  id: string;
  institution_id: string;
  academic_year: string;
  data: Record<string, any>;
  pdf_path?: string;
  submitted_to_naac: boolean;
  submitted_at?: string;
}

export interface SSRVersion {
  id: string;
  institution_id: string;
  version_number: number;
  generated_at: string;
  pdf_path?: string;
  cgpa_at_generation: number;
  grade_at_generation: string;
  status: 'draft' | 'final' | 'submitted';
  generated_by: string;
}

export interface CriterionProgress {
  criterionId: number;
  name: string;
  weightage: number;
  currentScore: number;
  maxScore: number;
  percentage: number;
  metricsCompleted: number;
  totalMetrics: number;
}

export interface CGPASimulation {
  projectedCGPA: number;
  projectedGrade: string;
  targetGrade: string;
  pointsToTarget: number;
  criterionBreakdown: CriterionProgress[];
  recommendations: string[];
}

export interface Notification {
  id: string;
  institution_id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  created_at: string;
}

export interface EligibilityCheck {
  aishe_code_confirmed: boolean;
  ugc_2f_recognized: boolean;
  ugc_12b_recognized: boolean;
  two_batches_graduated: boolean;
  aicte_approval_valid?: boolean;
  aqar_uploaded: boolean;
  total_prerequisites: number;
  met_prerequisites: number;
  gaps: string[];
}

export interface HelpContent {
  title: string;
  description: string;
  steps?: string[];
  tips?: string[];
  faqs?: { question: string; answer: string }[];
  relatedLinks?: { title: string; url: string }[];
}
