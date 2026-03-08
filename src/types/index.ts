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

// ============================================================================
// EXTENDED TYPES FOR COMPREHENSIVE NAAC A+++ SaaS
// ============================================================================

export type InstitutionType = 'university' | 'autonomous' | 'affiliated_ug' | 'affiliated_pg' | 'technical';
export type AccreditationFramework = 'legacy_seven_criteria' | 'binary_ten_attributes';
export type GradeTier = 'A++' | 'A+' | 'A' | 'B++' | 'B+' | 'B' | 'C' | 'D';

// Binary Accreditation System - 10 Attributes
export interface BinaryAttribute {
  id: number;
  name: string;
  part: 'A' | 'B' | 'C';
  weightage: number;
  keyIndicators: BinaryKeyIndicator[];
}

export interface BinaryKeyIndicator {
  id: string;
  name: string;
  attributeId: number;
  metrics: BinaryMetric[];
}

export interface BinaryMetric {
  id: string;
  name: string;
  description: string;
  type: 'quantitative' | 'qualitative';
  maxScore: number;
  keyIndicatorId: string;
  evidenceRequired: string[];
  verificationMethod?: 'third_party' | 'self_certified' | 'portal_verified';
}

// Enhanced Institution Profile
export interface EnhancedInstitution extends Institution {
  framework: AccreditationFramework;
  subtype: InstitutionType;
  naac_grade_current?: GradeTier;
  cgpa_current?: number;
  accreditation_valid_until?: string;
  cycle_stage: 'preparation' | 'iiqa_submitted' | 'ssr_preparation' | 'dvv_response' | 'peer_visit' | 'awaiting_result';
  total_students: number;
  total_faculty: number;
  total_programs: number;
  has_nba_accreditation: boolean;
  research_intensive: boolean;
}

// CGPA Prediction & Scenario Modeling
export interface ScenarioModel {
  id: string;
  name: string;
  description: string;
  changes: CriterionChange[];
  projectedCGPA: number;
  projectedGrade: GradeTier;
  confidenceLevel: number;
  implementationCost?: number;
  timeline?: string;
}

export interface CriterionChange {
  criterionId: number;
  currentScore: number;
  projectedScore: number;
  improvement: number;
  interventions: string[];
}

// Student Outcome Tracking
export interface StudentOutcome {
  id: string;
  studentId: string;
  studentName: string;
  program: string;
  batch: string;
  outcomeType: 'placement' | 'higher_education' | 'entrepreneurship' | 'competitive_exam';
  status: 'verified' | 'pending_verification' | 'rejected';
  details: PlacementDetails | HigherEducationDetails | EntrepreneurshipDetails | CompetitiveExamDetails;
  documents: VerificationDocument[];
  verifiedAt?: string;
  verifiedBy?: string;
  createdAt: string;
}

export interface PlacementDetails {
  companyName: string;
  jobRole: string;
  packageLPA: number;
  offerLetterUrl: string;
  joiningDate?: string;
  verificationMethod: 'employer_portal' | 'offer_letter' | 'direct_contact';
}

export interface HigherEducationDetails {
  institutionName: string;
  programName: string;
  country: string;
  admissionLetterUrl: string;
  verificationMethod: 'university_confirmation' | 'admission_letter';
}

export interface EntrepreneurshipDetails {
  startupName: string;
  registrationNumber: string;
  mcaRegistrationUrl: string;
  sector: string;
  verificationMethod: 'mca_portal' | 'registration_certificate';
}

export interface CompetitiveExamDetails {
  examName: string;
  examType: 'GATE' | 'NET' | 'CAT' | 'GRE' | 'GMAT' | 'UPSC' | 'Other';
  rollNumber: string;
  qualified: boolean;
  rank?: number;
  score?: number;
  scorecardUrl: string;
  verificationMethod: 'exam_authority' | 'scorecard';
}

export interface VerificationDocument {
  id: string;
  type: string;
  url: string;
  verified: boolean;
}

// Research Management
export interface ResearchProject {
  id: string;
  title: string;
  principalInvestigator: string;
  coInvestigators: string[];
  fundingAgency: string;
  grantAmount: number;
  duration: { start: string; end: string };
  status: 'ongoing' | 'completed' | 'submitted';
  outcomes: string[];
  publications: string[];
  utilizationCertificate?: string;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  journalName: string;
  publicationType: 'journal' | 'conference' | 'book' | 'book_chapter';
  indexing: ('scopus' | 'wos' | 'ugc_care' | 'ieee' | 'springer' | 'elsevier')[];
  impactFactor?: number;
  citations: number;
  publicationDate: string;
  doi?: string;
  url?: string;
  verified: boolean;
}

export interface Patent {
  id: string;
  title: string;
  inventors: string[];
  patentNumber?: string;
  applicationNumber: string;
  filingDate: string;
  grantDate?: string;
  status: 'applied' | 'published' | 'granted' | 'commercialized';
  type: 'invention' | 'design' | 'utility';
  country: string;
  commercialized?: boolean;
  revenueGenerated?: number;
}

// Infrastructure Asset Management
export interface InfrastructureAsset {
  id: string;
  assetType: 'classroom' | 'laboratory' | 'library' | 'computing' | 'sports' | 'hostel' | 'other';
  name: string;
  location: string;
  specifications: Record<string, any>;
  purchaseDate: string;
  cost: number;
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  utilizationHours?: number;
  maintenanceSchedule: MaintenanceRecord[];
  photos: string[];
  documents: string[];
}

export interface MaintenanceRecord {
  id: string;
  date: string;
  type: 'preventive' | 'corrective' | 'upgrade';
  description: string;
  cost: number;
  vendor?: string;
}

// Feedback & Survey Management
export interface FeedbackSurvey {
  id: string;
  title: string;
  type: 'student' | 'faculty' | 'alumni' | 'employer' | 'parent';
  criterionMapping: number[];
  questions: SurveyQuestion[];
  responseCount: number;
  targetResponseCount: number;
  startDate: string;
  endDate: string;
  status: 'draft' | 'active' | 'closed';
  anonymous: boolean;
}

export interface SurveyQuestion {
  id: string;
  text: string;
  type: 'rating' | 'single_choice' | 'multiple_choice' | 'text';
  options?: string[];
  scaleMax?: number;
  required: boolean;
  naacReference?: string;
}

export interface FeedbackResponse {
  id: string;
  surveyId: string;
  respondentId?: string;
  responses: Record<string, number | string | string[]>;
  submittedAt: string;
}

// Workflow & Automation
export interface WorkflowTemplate {
  id: string;
  name: string;
  trigger: 'event' | 'schedule' | 'manual';
  triggerConfig: Record<string, any>;
  steps: WorkflowStep[];
  assignedRoles: UserRole[];
}

export interface WorkflowStep {
  id: string;
  order: number;
  type: 'task' | 'approval' | 'notification' | 'document_upload' | 'data_entry';
  title: string;
  description: string;
  assignedTo?: string;
  dueDays: number;
  dependencies: string[];
}

export interface WorkflowInstance {
  id: string;
  templateId: string;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  currentStep: number;
  startedAt: string;
  completedAt?: string;
  steps: WorkflowStepInstance[];
}

export interface WorkflowStepInstance {
  stepId: string;
  status: 'pending' | 'in_progress' | 'completed' | 'skipped';
  assignedTo?: string;
  startedAt?: string;
  completedAt?: string;
  notes?: string;
}

// IQAC Management
export interface IQACMeeting {
  id: string;
  meetingNumber: number;
  date: string;
  venue: string;
  agenda: string[];
  attendees: string[];
  minutes: string;
  actionItems: ActionItem[];
  documents: string[];
  nextMeetingDate?: string;
}

export interface ActionItem {
  id: string;
  description: string;
  assignedTo: string;
  deadline: string;
  status: 'pending' | 'in_progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
}

// Audit Trail
export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: string;
  entityType: string;
  entityId: string;
  changes: Record<string, { old: any; new: any }>;
  ipAddress: string;
  userAgent: string;
  timestamp: string;
}

// National Portal Integration
export interface PortalSyncStatus {
  portal: 'aishe' | 'nirf' | 'apaar' | 'abc';
  lastSyncAt: string;
  syncStatus: 'synced' | 'pending' | 'failed' | 'conflict';
  discrepancies: PortalDiscrepancy[];
  autoSyncEnabled: boolean;
}

export interface PortalDiscrepancy {
  field: string;
  localValue: any;
  portalValue: any;
  severity: 'info' | 'warning' | 'critical';
  resolution?: string;
}

// Faculty Management
export interface FacultyProfile {
  id: string;
  userId: string;
  employeeCode: string;
  department: string;
  designation: string;
  joiningDate: string;
  qualifications: Qualification[];
  specializations: string[];
  experienceYears: number;
  industryExperience: boolean;
  certifications: Certification[];
  publications: string[];
  researchProjects: string[];
  patents: string[];
  fdpParticipation: FDPEntry[];
  awards: Award[];
  teachingLoad: TeachingLoad;
  appraisals: AppraisalRecord[];
}

export interface Qualification {
  degree: string;
  field: string;
  institution: string;
  year: number;
  mode: 'full_time' | 'part_time';
  certificateUrl?: string;
}

export interface Certification {
  name: string;
  issuingBody: string;
  validFrom: string;
  validUntil?: string;
  credentialUrl?: string;
}

export interface FDPEntry {
  programName: string;
  organizer: string;
  duration: number;
  date: string;
  type: 'FDP' | 'MDP' | 'Workshop' | 'Conference';
  certificateUrl?: string;
}

export interface Award {
  title: string;
  organization: string;
  year: number;
  level: 'international' | 'national' | 'state' | 'institutional';
}

export interface TeachingLoad {
  currentSemester: string;
  courses: string[];
  hoursPerWeek: number;
  studentsHandled: number;
}

export interface AppraisalRecord {
  year: string;
  selfScore: number;
  committeeScore: number;
  finalScore: number;
  grade: string;
  remarks?: string;
}
