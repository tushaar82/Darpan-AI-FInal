// Comprehensive Mock API for NAAC A+++ SaaS Application
// Implements all data flows and user flows per doc.md specifications

import type { 
  User, Institution, Task, Notification, Document,
  Criterion, MetricData, MetricNarrative, DVVDeviation, 
  AQARReport, SSRVersion, CGPASimulation, EligibilityCheck,
  HelpContent, UserRole, CollegeType, AccreditationCycle
} from '@/types';

// ============================================================================
// EXTENDED TYPE DEFINITIONS FOR COMPREHENSIVE MOCK API
// ============================================================================

export type InstitutionType = 'university' | 'autonomous' | 'affiliated_ug' | 'affiliated_pg' | 'technical';
export type AccreditationFramework = 'legacy_seven_criteria' | 'binary_ten_attributes';
export type GradeTier = 'A++' | 'A+' | 'A' | 'B++' | 'B+' | 'B' | 'C' | 'D';

// Binary Accreditation System - 10 Attributes
export interface BinaryAttribute {
  id: number;
  name: string;
  part: 'A' | 'B' | 'C'; // Inputs, Processes, Outcomes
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

// Enhanced Institution Profile with Dual Framework Support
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
  confidenceLevel: number; // 0-100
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
  photos: string[]; // Geotagged photo URLs
  documents: string[]; // Invoice, warranty, etc.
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
  criterionMapping: number[]; // Related NAAC criteria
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
  naacReference?: string; // KI reference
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
  publications: string[]; // Publication IDs
  researchProjects: string[]; // Project IDs
  patents: string[]; // Patent IDs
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
  duration: number; // days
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

// ============================================================================
// MOCK DATA
// ============================================================================

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Demo Users with expanded roles
const demoUsers: User[] = [
  {
    id: 'user-1',
    institution_id: 'inst-1',
    name: 'Dr. Rajesh Kumar',
    email: 'principal@college.edu.in',
    role: 'principal',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=principal',
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: 'user-2',
    institution_id: 'inst-1',
    name: 'Prof. Priya Sharma',
    email: 'iqac@college.edu.in',
    role: 'iqac_coordinator',
    criterion_assigned: [1, 2, 3, 4, 5, 6, 7],
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=iqac',
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: 'user-3',
    institution_id: 'inst-1',
    name: 'Dr. Amit Patel',
    email: 'hod.cse@college.edu.in',
    role: 'hod',
    criterion_assigned: [2, 3],
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hod1',
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: 'user-4',
    institution_id: 'inst-1',
    name: 'Dr. Sunita Verma',
    email: 'hod.me@college.edu.in',
    role: 'hod',
    criterion_assigned: [4, 5],
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hod2',
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: 'user-5',
    institution_id: 'inst-1',
    name: 'Prof. Ramesh Gupta',
    email: 'faculty.cse@college.edu.in',
    role: 'faculty',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=faculty1',
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: 'user-6',
    institution_id: 'inst-1',
    name: 'Ms. Anjali Desai',
    email: 'accountant@college.edu.in',
    role: 'accountant',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=accountant',
    created_at: '2024-01-15T10:00:00Z'
  }
];

// Enhanced Institution Data
const demoEnhancedInstitution: EnhancedInstitution = {
  id: 'inst-1',
  name: 'St. Xavier\'s College of Engineering',
  aishe_code: 'C-67789',
  type: 'affiliated',
  subtype: 'affiliated_pg',
  framework: 'legacy_seven_criteria',
  ugc_2f: true,
  ugc_12b: true,
  parent_university: 'Mumbai University',
  state: 'Maharashtra',
  district: 'Mumbai',
  city: 'Mumbai',
  year_established: 1995,
  current_cycle: 2,
  cycle_stage: 'ssr_preparation',
  naac_grade_current: 'A',
  cgpa_current: 3.25,
  accreditation_valid_until: '2025-11-30',
  principal_name: 'Dr. Rajesh Kumar',
  principal_email: 'principal@college.edu.in',
  principal_phone: '+91-9876543210',
  iqac_coordinator_name: 'Prof. Priya Sharma',
  iqac_coordinator_email: 'iqac@college.edu.in',
  total_students: 2400,
  total_faculty: 145,
  total_programs: 12,
  has_nba_accreditation: true,
  research_intensive: false,
  created_at: '2024-01-15T10:00:00Z'
};

// Institution Type Weightage Matrix
const institutionWeightages: Record<InstitutionType, Record<string, number>> = {
  university: {
    'criterion_1': 150, 'criterion_2': 200, 'criterion_3': 250, 'criterion_4': 100,
    'criterion_5': 100, 'criterion_6': 100, 'criterion_7': 100,
    'attribute_1': 150, 'attribute_5': 200, 'attribute_9': 250, 'attribute_3': 100,
    'attribute_8': 100, 'attribute_7': 100, 'attribute_10': 100
  },
  autonomous: {
    'criterion_1': 150, 'criterion_2': 300, 'criterion_3': 150, 'criterion_4': 100,
    'criterion_5': 100, 'criterion_6': 100, 'criterion_7': 100,
    'attribute_1': 150, 'attribute_5': 300, 'attribute_9': 150, 'attribute_3': 100,
    'attribute_8': 100, 'attribute_7': 100, 'attribute_10': 100
  },
  affiliated_ug: {
    'criterion_1': 100, 'criterion_2': 350, 'criterion_3': 75, 'criterion_4': 100,
    'criterion_5': 140, 'criterion_6': 100, 'criterion_7': 85,
    'attribute_1': 100, 'attribute_5': 350, 'attribute_9': 75, 'attribute_3': 100,
    'attribute_8': 140, 'attribute_7': 100, 'attribute_10': 85
  },
  affiliated_pg: {
    'criterion_1': 100, 'criterion_2': 350, 'criterion_3': 120, 'criterion_4': 100,
    'criterion_5': 100, 'criterion_6': 100, 'criterion_7': 80,
    'attribute_1': 100, 'attribute_5': 350, 'attribute_9': 120, 'attribute_3': 100,
    'attribute_8': 100, 'attribute_7': 100, 'attribute_10': 80
  },
  technical: {
    'criterion_1': 100, 'criterion_2': 350, 'criterion_3': 120, 'criterion_4': 100,
    'criterion_5': 100, 'criterion_6': 100, 'criterion_7': 80,
    'attribute_1': 100, 'attribute_5': 350, 'attribute_9': 120, 'attribute_3': 100,
    'attribute_8': 100, 'attribute_7': 100, 'attribute_10': 80
  }
};

// Binary Accreditation System - 10 Attributes Structure
const demoBinaryAttributes: BinaryAttribute[] = [
  // Part A: Inputs (Attributes 1-4)
  {
    id: 1,
    name: 'Curriculum Design and Academic Flexibility',
    part: 'A',
    weightage: 100,
    keyIndicators: [
      {
        id: '1.1',
        name: 'Curriculum Relevance and OBE Alignment',
        attributeId: 1,
        metrics: [
          { 
            id: '1.1.1', 
            name: 'CO-PO Mapping Documentation', 
            description: 'Percentage of courses with validated CO-PO mapping', 
            type: 'quantitative', 
            maxScore: 20, 
            keyIndicatorId: '1.1',
            evidenceRequired: ['CO-PO mapping documents', 'BoS minutes', 'Validation reports'],
            verificationMethod: 'self_certified'
          },
          { 
            id: '1.1.2', 
            name: 'ABC Implementation Status', 
            description: 'Academic Bank of Credits implementation evidence', 
            type: 'qualitative', 
            maxScore: 15, 
            keyIndicatorId: '1.1',
            evidenceRequired: ['ABC registration proof', 'Credit transfer records'],
            verificationMethod: 'portal_verified'
          }
        ]
      },
      {
        id: '1.2',
        name: 'Curriculum Flexibility and Enrichment',
        attributeId: 1,
        metrics: [
          { 
            id: '1.2.1', 
            name: 'Elective and Minor Course Options', 
            description: 'Percentage of programs offering elective/minor courses', 
            type: 'quantitative', 
            maxScore: 15, 
            keyIndicatorId: '1.2',
            evidenceRequired: ['Course catalog', 'Student enrollment data'],
            verificationMethod: 'self_certified'
          },
          { 
            id: '1.2.2', 
            name: 'Value-Added Course Integration', 
            description: 'Integration of value-added/certificate courses', 
            type: 'qualitative', 
            maxScore: 15, 
            keyIndicatorId: '1.2',
            evidenceRequired: ['Course completion certificates', 'MOOC records'],
            verificationMethod: 'third_party'
          }
        ]
      }
    ]
  },
  {
    id: 2,
    name: 'Faculty Resources and Development',
    part: 'A',
    weightage: 100,
    keyIndicators: [
      {
        id: '2.1',
        name: 'Faculty Competence and Qualification',
        attributeId: 2,
        metrics: [
          { 
            id: '2.1.1', 
            name: 'Ph.D. and NET Qualified Faculty', 
            description: 'Percentage of faculty with Ph.D. or NET qualification', 
            type: 'quantitative', 
            maxScore: 20, 
            keyIndicatorId: '2.1',
            evidenceRequired: ['Ph.D. certificates', 'NET scorecards', 'University verification letters'],
            verificationMethod: 'third_party'
          },
          { 
            id: '2.1.2', 
            name: 'Faculty Diversity Index', 
            description: 'Geographic and demographic diversity of faculty', 
            type: 'quantitative', 
            maxScore: 15, 
            keyIndicatorId: '2.1',
            evidenceRequired: ['Faculty profile documents', 'State diversity proof'],
            verificationMethod: 'self_certified'
          }
        ]
      },
      {
        id: '2.2',
        name: 'Faculty Development and Welfare',
        attributeId: 2,
        metrics: [
          { 
            id: '2.2.1', 
            name: 'FDP and Training Participation', 
            description: 'Average FDP days per faculty per year', 
            type: 'quantitative', 
            maxScore: 15, 
            keyIndicatorId: '2.2',
            evidenceRequired: ['FDP certificates', 'Training records'],
            verificationMethod: 'self_certified'
          },
          { 
            id: '2.2.2', 
            name: 'Industry Experience Faculty', 
            description: 'Percentage of faculty with industry experience', 
            type: 'quantitative', 
            maxScore: 15, 
            keyIndicatorId: '2.2',
            evidenceRequired: ['Industry experience certificates', 'Relieving letters'],
            verificationMethod: 'third_party'
          }
        ]
      }
    ]
  },
  {
    id: 3,
    name: 'Infrastructure and Learning Resources',
    part: 'A',
    weightage: 100,
    keyIndicators: [
      {
        id: '3.1',
        name: 'Physical Infrastructure',
        attributeId: 3,
        metrics: [
          { 
            id: '3.1.1', 
            name: 'Built-up Area Adequacy', 
            description: 'Built-up area per student (sq.m.)', 
            type: 'quantitative', 
            maxScore: 15, 
            keyIndicatorId: '3.1',
            evidenceRequired: ['Geotagged photographs', 'Building plans', 'Approved drawings'],
            verificationMethod: 'third_party'
          },
          { 
            id: '3.1.2', 
            name: 'Accessibility Compliance', 
            description: 'Ramps, lifts, and disabled-friendly facilities', 
            type: 'qualitative', 
            maxScore: 15, 
            keyIndicatorId: '3.1',
            evidenceRequired: ['Geotagged photos of ramps/lifts', 'Accessibility audit report'],
            verificationMethod: 'third_party'
          }
        ]
      },
      {
        id: '3.2',
        name: 'IT Infrastructure and Connectivity',
        attributeId: 3,
        metrics: [
          { 
            id: '3.2.1', 
            name: 'Bandwidth and Connectivity', 
            description: 'Internet bandwidth with ISP bills verification', 
            type: 'quantitative', 
            maxScore: 15, 
            keyIndicatorId: '3.2',
            evidenceRequired: ['ISP bills', 'Bandwidth test reports', 'Network topology'],
            verificationMethod: 'third_party'
          },
          { 
            id: '3.2.2', 
            name: 'LMS Utilization', 
            description: 'LMS usage logs showing genuine engagement', 
            type: 'quantitative', 
            maxScore: 20, 
            keyIndicatorId: '3.2',
            evidenceRequired: ['LMS activity logs', 'Engagement analytics reports'],
            verificationMethod: 'portal_verified'
          }
        ]
      }
    ]
  },
  {
    id: 4,
    name: 'Financial Resources and Management',
    part: 'A',
    weightage: 100,
    keyIndicators: [
      {
        id: '4.1',
        name: 'Financial Sustainability',
        attributeId: 4,
        metrics: [
          { 
            id: '4.1.1', 
            name: 'Corpus Fund and Reserves', 
            description: 'Corpus fund as percentage of annual expenditure', 
            type: 'quantitative', 
            maxScore: 20, 
            keyIndicatorId: '4.1',
            evidenceRequired: ['Audited financial statements', 'Corpus fund statements'],
            verificationMethod: 'third_party'
          },
          { 
            id: '4.1.2', 
            name: 'Research Seed Money Distribution', 
            description: 'Seed money for research per faculty', 
            type: 'quantitative', 
            maxScore: 15, 
            keyIndicatorId: '4.1',
            evidenceRequired: ['Seed money distribution records', 'Utilization certificates'],
            verificationMethod: 'self_certified'
          }
        ]
      }
    ]
  },
  // Part B: Processes (Attributes 5-7)
  {
    id: 5,
    name: 'Learning and Teaching',
    part: 'B',
    weightage: 350,
    keyIndicators: [
      {
        id: '5.1',
        name: 'Pedagogical Innovation',
        attributeId: 5,
        metrics: [
          { 
            id: '5.1.1', 
            name: 'Experiential Learning Implementation', 
            description: 'Percentage of courses with experiential learning components', 
            type: 'quantitative', 
            maxScore: 25, 
            keyIndicatorId: '5.1',
            evidenceRequired: ['Lesson plans', 'Project records', 'Field visit reports'],
            verificationMethod: 'self_certified'
          },
          { 
            id: '5.1.2', 
            name: 'ICT-Enabled Teaching', 
            description: 'Smart classroom utilization and digital content usage', 
            type: 'quantitative', 
            maxScore: 25, 
            keyIndicatorId: '5.1',
            evidenceRequired: ['ICT usage logs', 'Digital content repository'],
            verificationMethod: 'portal_verified'
          }
        ]
      },
      {
        id: '5.2',
        name: 'Assessment Quality',
        attributeId: 5,
        metrics: [
          { 
            id: '5.2.1', 
            name: 'CIE Effectiveness', 
            description: 'Continuous Internal Evaluation quality and outcome analysis', 
            type: 'quantitative', 
            maxScore: 25, 
            keyIndicatorId: '5.2',
            evidenceRequired: ['CIE graphs', 'Assessment analytics', 'Question papers'],
            verificationMethod: 'self_certified'
          },
          { 
            id: '5.2.2', 
            name: 'Outcome Attainment', 
            description: 'CO and PO attainment levels', 
            type: 'quantitative', 
            maxScore: 25, 
            keyIndicatorId: '5.2',
            evidenceRequired: ['Attainment calculation sheets', 'Direct/indirect assessment data'],
            verificationMethod: 'self_certified'
          }
        ]
      }
    ]
  },
  {
    id: 6,
    name: 'Extended Curricular Engagements',
    part: 'B',
    weightage: 100,
    keyIndicators: [
      {
        id: '6.1',
        name: 'Co-curricular Activities',
        attributeId: 6,
        metrics: [
          { 
            id: '6.1.1', 
            name: 'NSS/NCC Participation', 
            description: 'Student participation percentage in NSS/NCC', 
            type: 'quantitative', 
            maxScore: 20, 
            keyIndicatorId: '6.1',
            evidenceRequired: ['NSS/NCC reports', 'Activity registers with dates'],
            verificationMethod: 'third_party'
          },
          { 
            id: '6.1.2', 
            name: 'Club and Society Activities', 
            description: 'Student clubs and their activity outcomes', 
            type: 'qualitative', 
            maxScore: 20, 
            keyIndicatorId: '6.1',
            evidenceRequired: ['Club registers', 'Event reports', 'Participation records'],
            verificationMethod: 'self_certified'
          }
        ]
      }
    ]
  },
  {
    id: 7,
    name: 'Governance and Administration',
    part: 'B',
    weightage: 100,
    keyIndicators: [
      {
        id: '7.1',
        name: 'Governance Structure',
        attributeId: 7,
        metrics: [
          { 
            id: '7.1.1', 
            name: 'Organogram Clarity', 
            description: 'Clear organizational structure and role definition', 
            type: 'qualitative', 
            maxScore: 15, 
            keyIndicatorId: '7.1',
            evidenceRequired: ['Updated organogram', 'Committee compositions'],
            verificationMethod: 'self_certified'
          },
          { 
            id: '7.1.2', 
            name: 'E-Governance Implementation', 
            description: 'Digital governance across finance, admin, and academics', 
            type: 'qualitative', 
            maxScore: 20, 
            keyIndicatorId: '7.1',
            evidenceRequired: ['E-governance screenshots', 'ERP implementation proof'],
            verificationMethod: 'self_certified'
          },
          { 
            id: '7.1.3', 
            name: 'Grievance Redressal Efficiency', 
            description: 'Grievance resolution timeline and SLA compliance', 
            type: 'quantitative', 
            maxScore: 15, 
            keyIndicatorId: '7.1',
            evidenceRequired: ['Grievance logs', 'Resolution time reports'],
            verificationMethod: 'portal_verified'
          }
        ]
      }
    ]
  },
  // Part C: Outcomes (Attributes 8-10)
  {
    id: 8,
    name: 'Student Success',
    part: 'C',
    weightage: 100,
    keyIndicators: [
      {
        id: '8.1',
        name: 'Placement and Career Outcomes',
        attributeId: 8,
        metrics: [
          { 
            id: '8.1.1', 
            name: 'Placement Rate with Verification', 
            description: 'Percentage placed with student-ID-linked offer letters', 
            type: 'quantitative', 
            maxScore: 25, 
            keyIndicatorId: '8.1',
            evidenceRequired: ['Offer letters with student IDs', 'Employer verification portal data'],
            verificationMethod: 'third_party'
          },
          { 
            id: '8.1.2', 
            name: 'Higher Education Progression', 
            description: 'Students progressing to higher education with admission proof', 
            type: 'quantitative', 
            maxScore: 15, 
            keyIndicatorId: '8.1',
            evidenceRequired: ['Admission letters', 'University verification'],
            verificationMethod: 'third_party'
          }
        ]
      },
      {
        id: '8.2',
        name: 'Entrepreneurship and Competitive Exams',
        attributeId: 8,
        metrics: [
          { 
            id: '8.2.1', 
            name: 'Startup Registrations', 
            description: 'Students with MCA-registered startups', 
            type: 'quantitative', 
            maxScore: 10, 
            keyIndicatorId: '8.2',
            evidenceRequired: ['MCA registration documents', 'Company incorporation certificates'],
            verificationMethod: 'third_party'
          },
          { 
            id: '8.2.2', 
            name: 'Competitive Exam Qualifications', 
            description: 'Students qualified in GATE/NET/UPSC etc.', 
            type: 'quantitative', 
            maxScore: 10, 
            keyIndicatorId: '8.2',
            evidenceRequired: ['Scorecards', 'Exam authority verification'],
            verificationMethod: 'third_party'
          }
        ]
      }
    ]
  },
  {
    id: 9,
    name: 'Research and Innovation',
    part: 'C',
    weightage: 120,
    keyIndicators: [
      {
        id: '9.1',
        name: 'Research Quality and Output',
        attributeId: 9,
        metrics: [
          { 
            id: '9.1.1', 
            name: 'Scopus/WoS Publications', 
            description: 'Publications in Scopus/WoS per faculty with verified links', 
            type: 'quantitative', 
            maxScore: 25, 
            keyIndicatorId: '9.1',
            evidenceRequired: ['Scopus/WoS links', 'Bibliometric reports'],
            verificationMethod: 'third_party'
          },
          { 
            id: '9.1.2', 
            name: 'Granted Patents', 
            description: 'Patent grants (not applications) per faculty', 
            type: 'quantitative', 
            maxScore: 15, 
            keyIndicatorId: '9.1',
            evidenceRequired: ['Patent grant certificates', 'Patent office records'],
            verificationMethod: 'third_party'
          },
          { 
            id: '9.1.3', 
            name: 'Consultancy Revenue', 
            description: 'Revenue from consultancy and testing services', 
            type: 'quantitative', 
            maxScore: 15, 
            keyIndicatorId: '9.1',
            evidenceRequired: ['Consultancy agreements', 'Revenue receipts', 'Client verification'],
            verificationMethod: 'third_party'
          }
        ]
      },
      {
        id: '9.2',
        name: 'Innovation and Incubation',
        attributeId: 9,
        metrics: [
          { 
            id: '9.2.1', 
            name: 'Incubation Center Outcomes', 
            description: 'Startups incubated and graduated', 
            type: 'quantitative', 
            maxScore: 15, 
            keyIndicatorId: '9.2',
            evidenceRequired: ['Incubation records', 'Graduation certificates'],
            verificationMethod: 'self_certified'
          },
          { 
            id: '9.2.2', 
            name: 'Innovation Ecosystem Activities', 
            description: 'Hackathons, innovation contests, IPR workshops', 
            type: 'qualitative', 
            maxScore: 15, 
            keyIndicatorId: '9.2',
            evidenceRequired: ['Event reports', 'Participation records', 'Outcome documentation'],
            verificationMethod: 'self_certified'
          }
        ]
      }
    ]
  },
  {
    id: 10,
    name: 'Sustainability Outcomes',
    part: 'C',
    weightage: 80,
    keyIndicators: [
      {
        id: '10.1',
        name: 'Environmental Audits and Compliance',
        attributeId: 10,
        metrics: [
          { 
            id: '10.1.1', 
            name: 'ISO-Certified Green Audit', 
            description: 'Green audit certificate from ISO-certified agency', 
            type: 'qualitative', 
            maxScore: 20, 
            keyIndicatorId: '10.1',
            evidenceRequired: ['ISO-certified green audit certificate', 'Audit agency credentials'],
            verificationMethod: 'third_party'
          },
          { 
            id: '10.1.2', 
            name: 'Energy and Environment Audits', 
            description: 'Energy and environment audit compliance', 
            type: 'qualitative', 
            maxScore: 15, 
            keyIndicatorId: '10.1',
            evidenceRequired: ['Energy audit certificate', 'Environment audit report'],
            verificationMethod: 'third_party'
          },
          { 
            id: '10.1.3', 
            name: 'Sustainability Impact Metrics', 
            description: 'Measurable sustainability outcomes', 
            type: 'quantitative', 
            maxScore: 15, 
            keyIndicatorId: '10.1',
            evidenceRequired: ['Energy savings data', 'Waste reduction records', 'Water conservation metrics'],
            verificationMethod: 'self_certified'
          }
        ]
      }
    ]
  }
];

// Student Outcomes Demo Data
const demoStudentOutcomes: StudentOutcome[] = [
  {
    id: 'outcome-1',
    studentId: 'STU2021001',
    studentName: 'Rahul Sharma',
    program: 'B.Tech Computer Science',
    batch: '2021-2025',
    outcomeType: 'placement',
    status: 'verified',
    details: {
      companyName: 'Tata Consultancy Services',
      jobRole: 'Software Engineer',
      packageLPA: 6.5,
      offerLetterUrl: '/documents/placements/rahul_tcs_offer.pdf',
      joiningDate: '2025-07-01',
      verificationMethod: 'employer_portal'
    } as PlacementDetails,
    documents: [
      { id: 'doc-p1', type: 'offer_letter', url: '/documents/placements/rahul_tcs_offer.pdf', verified: true },
      { id: 'doc-p2', type: 'verification_response', url: '/documents/placements/rahul_tcs_verify.pdf', verified: true }
    ],
    verifiedAt: '2024-12-10T10:00:00Z',
    verifiedBy: 'user-2',
    createdAt: '2024-11-15T10:00:00Z'
  },
  {
    id: 'outcome-2',
    studentId: 'STU2021002',
    studentName: 'Priya Patel',
    program: 'B.Tech Computer Science',
    batch: '2021-2025',
    outcomeType: 'higher_education',
    status: 'verified',
    details: {
      institutionName: 'Georgia Institute of Technology',
      programName: 'MS in Computer Science',
      country: 'USA',
      admissionLetterUrl: '/documents/he/priya_gatech_admit.pdf',
      verificationMethod: 'university_confirmation'
    } as HigherEducationDetails,
    documents: [
      { id: 'doc-h1', type: 'admission_letter', url: '/documents/he/priya_gatech_admit.pdf', verified: true },
      { id: 'doc-h2', type: 'i20_document', url: '/documents/he/priya_i20.pdf', verified: true }
    ],
    verifiedAt: '2024-12-08T10:00:00Z',
    verifiedBy: 'user-2',
    createdAt: '2024-11-20T10:00:00Z'
  },
  {
    id: 'outcome-3',
    studentId: 'STU2020005',
    studentName: 'Aditya Kumar',
    program: 'B.Tech Electronics',
    batch: '2020-2024',
    outcomeType: 'entrepreneurship',
    status: 'verified',
    details: {
      startupName: 'TechNova Solutions Pvt Ltd',
      registrationNumber: 'U72900MH2024PTC123456',
      mcaRegistrationUrl: 'https://www.mca.gov.in/content/mca/global/en/data-and-reports/company-llp-info/company-master-data.html',
      sector: 'EdTech',
      verificationMethod: 'mca_portal'
    } as EntrepreneurshipDetails,
    documents: [
      { id: 'doc-e1', type: 'incorporation_certificate', url: '/docs/entrepreneurship/aditya_incorp.pdf', verified: true },
      { id: 'doc-e2', type: 'mca_screenshot', url: '/docs/entrepreneurship/aditya_mca.png', verified: true }
    ],
    verifiedAt: '2024-11-25T10:00:00Z',
    verifiedBy: 'user-2',
    createdAt: '2024-11-10T10:00:00Z'
  },
  {
    id: 'outcome-4',
    studentId: 'STU2021008',
    studentName: 'Neha Gupta',
    program: 'B.Tech Computer Science',
    batch: '2021-2025',
    outcomeType: 'competitive_exam',
    status: 'verified',
    details: {
      examName: 'GATE 2024',
      examType: 'GATE',
      rollNumber: 'CS2024MH1234',
      qualified: true,
      rank: 245,
      score: 678,
      scorecardUrl: '/documents/competitive/neha_gate2024_scorecard.pdf',
      verificationMethod: 'exam_authority'
    } as CompetitiveExamDetails,
    documents: [
      { id: 'doc-c1', type: 'scorecard', url: '/documents/competitive/neha_gate2024_scorecard.pdf', verified: true },
      { id: 'doc-c2', type: 'gate_scorecard', url: '/documents/competitive/neha_gate_official.pdf', verified: true }
    ],
    verifiedAt: '2024-12-05T10:00:00Z',
    verifiedBy: 'user-2',
    createdAt: '2024-11-22T10:00:00Z'
  },
  {
    id: 'outcome-5',
    studentId: 'STU2021010',
    studentName: 'Vikram Singh',
    program: 'B.Tech Mechanical',
    batch: '2021-2025',
    outcomeType: 'placement',
    status: 'pending_verification',
    details: {
      companyName: 'Mahindra & Mahindra',
      jobRole: 'Graduate Engineer Trainee',
      packageLPA: 5.8,
      offerLetterUrl: '/documents/placements/vikram_mahindra_offer.pdf',
      verificationMethod: 'offer_letter'
    } as PlacementDetails,
    documents: [
      { id: 'doc-p3', type: 'offer_letter', url: '/documents/placements/vikram_mahindra_offer.pdf', verified: false }
    ],
    createdAt: '2024-12-15T10:00:00Z'
  }
];

// Research Projects Demo Data
const demoResearchProjects: ResearchProject[] = [
  {
    id: 'proj-1',
    title: 'AI-Driven Smart Grid Optimization for Renewable Energy Integration',
    principalInvestigator: 'Dr. Amit Patel',
    coInvestigators: ['Prof. Ramesh Gupta', 'Dr. Sunita Verma'],
    fundingAgency: 'DST-SERB',
    grantAmount: 2850000,
    duration: { start: '2023-04-01', end: '2026-03-31' },
    status: 'ongoing',
    outcomes: ['Developed optimization algorithm', 'Published 3 papers'],
    publications: ['pub-1', 'pub-2', 'pub-3'],
    utilizationCertificate: '/documents/uc/proj1_uc.pdf'
  },
  {
    id: 'proj-2',
    title: 'Blockchain-Based Academic Credential Verification System',
    principalInvestigator: 'Dr. Rajesh Kumar',
    coInvestigators: ['Dr. Amit Patel'],
    fundingAgency: 'AICTE-CII',
    grantAmount: 1200000,
    duration: { start: '2022-07-01', end: '2024-06-30' },
    status: 'completed',
    outcomes: ['System deployed', 'Patent filed'],
    publications: ['pub-4', 'pub-5'],
    utilizationCertificate: '/documents/uc/proj2_uc.pdf'
  },
  {
    id: 'proj-3',
    title: 'IoT-Based Industrial Pollution Monitoring',
    principalInvestigator: 'Dr. Sunita Verma',
    coInvestigators: ['Prof. Ramesh Gupta'],
    fundingAgency: 'MPCB',
    grantAmount: 850000,
    duration: { start: '2024-01-01', end: '2025-12-31' },
    status: 'ongoing',
    outcomes: ['Sensors installed', 'Data collection started'],
    publications: []
  }
];

// Publications Demo Data
const demoPublications: Publication[] = [
  {
    id: 'pub-1',
    title: 'Machine Learning Approaches for Smart Grid Load Forecasting',
    authors: ['Dr. Amit Patel', 'Prof. Ramesh Gupta'],
    journalName: 'IEEE Transactions on Smart Grid',
    publicationType: 'journal',
    indexing: ['scopus', 'wos', 'ieee'],
    impactFactor: 9.6,
    citations: 23,
    publicationDate: '2024-03-15',
    doi: '10.1109/TSG.2024.1234567',
    url: 'https://ieeexplore.ieee.org/document/1234567',
    verified: true
  },
  {
    id: 'pub-2',
    title: 'Renewable Energy Integration Challenges in Developing Nations',
    authors: ['Dr. Sunita Verma', 'Dr. Amit Patel'],
    journalName: 'Energy Policy',
    publicationType: 'journal',
    indexing: ['scopus', 'wos', 'elsevier'],
    impactFactor: 8.5,
    citations: 15,
    publicationDate: '2023-11-20',
    doi: '10.1016/j.enpol.2023.113456',
    url: 'https://www.sciencedirect.com/science/article/pii/113456',
    verified: true
  },
  {
    id: 'pub-3',
    title: 'Deep Learning for Power Quality Disturbance Classification',
    authors: ['Prof. Ramesh Gupta', 'Dr. Amit Patel'],
    journalName: 'International Journal of Electrical Power & Energy Systems',
    publicationType: 'journal',
    indexing: ['scopus', 'wos', 'elsevier'],
    impactFactor: 5.2,
    citations: 8,
    publicationDate: '2024-01-10',
    doi: '10.1016/j.ijepes.2024.109876',
    url: 'https://www.sciencedirect.com/science/article/pii/109876',
    verified: true
  },
  {
    id: 'pub-4',
    title: 'Blockchain in Education: A Systematic Review',
    authors: ['Dr. Rajesh Kumar', 'Prof. Priya Sharma'],
    journalName: 'Education and Information Technologies',
    publicationType: 'journal',
    indexing: ['scopus', 'springer'],
    impactFactor: 4.8,
    citations: 45,
    publicationDate: '2023-08-05',
    doi: '10.1007/s10639-023-12345',
    url: 'https://link.springer.com/article/12345',
    verified: true
  },
  {
    id: 'pub-5',
    title: 'Secure Academic Credential Verification Using Blockchain',
    authors: ['Dr. Rajesh Kumar', 'Dr. Amit Patel'],
    journalName: 'IEEE Access',
    publicationType: 'journal',
    indexing: ['scopus', 'wos', 'ieee'],
    impactFactor: 3.4,
    citations: 12,
    publicationDate: '2024-02-28',
    doi: '10.1109/ACCESS.2024.987654',
    url: 'https://ieeexplore.ieee.org/document/987654',
    verified: true
  }
];

// Patents Demo Data
const demoPatents: Patent[] = [
  {
    id: 'pat-1',
    title: 'Smart Energy Management System Using IoT and AI',
    inventors: ['Dr. Amit Patel', 'Prof. Ramesh Gupta'],
    patentNumber: 'IN456789',
    applicationNumber: '2023210123456',
    filingDate: '2023-03-15',
    grantDate: '2024-08-20',
    status: 'granted',
    type: 'invention',
    country: 'India',
    commercialized: false
  },
  {
    id: 'pat-2',
    title: 'Blockchain-Based Certificate Verification Method',
    inventors: ['Dr. Rajesh Kumar'],
    applicationNumber: '202441001234',
    filingDate: '2024-01-10',
    status: 'published',
    type: 'invention',
    country: 'India',
    commercialized: false
  },
  {
    id: 'pat-3',
    title: 'Wearable Device for Industrial Safety Monitoring',
    inventors: ['Dr. Sunita Verma', 'Dr. Amit Patel'],
    patentNumber: 'IN567890',
    applicationNumber: '2022210234567',
    filingDate: '2022-06-20',
    grantDate: '2024-03-15',
    status: 'commercialized',
    type: 'invention',
    country: 'India',
    commercialized: true,
    revenueGenerated: 500000
  }
];

// Infrastructure Assets Demo Data
const demoInfrastructureAssets: InfrastructureAsset[] = [
  {
    id: 'asset-1',
    assetType: 'classroom',
    name: 'Smart Classroom Block A - Room 101',
    location: 'Academic Block A, First Floor',
    specifications: {
      capacity: 60,
      area_sqm: 72,
      projector: '4K Interactive Display - 86 inch',
      audio_system: 'Wireless Mic System',
      furniture: 'Ergonomic seating with writing pad',
      ac: 'Split AC 2 ton x 2'
    },
    purchaseDate: '2023-06-01',
    cost: 1250000,
    condition: 'excellent',
    utilizationHours: 840,
    maintenanceSchedule: [
      { id: 'maint-1', date: '2024-06-01', type: 'preventive', description: 'Projector calibration and AC servicing', cost: 15000, vendor: 'TechServe Solutions' }
    ],
    photos: ['/photos/classroom_a101_1.jpg', '/photos/classroom_a101_2.jpg'],
    documents: ['/docs/invoice_a101.pdf', '/docs/warranty_a101.pdf']
  },
  {
    id: 'asset-2',
    assetType: 'laboratory',
    name: 'Computer Science Lab - Lab 301',
    location: 'Academic Block C, Third Floor',
    specifications: {
      capacity: 40,
      area_sqm: 120,
      computers: 'Dell OptiPlex - i7, 16GB RAM - 40 units',
      server: 'Dell PowerEdge Rack Server',
      software: 'MATLAB, Python, Java, Oracle, etc.',
      networking: 'Gigabit Ethernet, WiFi 6'
    },
    purchaseDate: '2022-08-15',
    cost: 3200000,
    condition: 'good',
    utilizationHours: 1200,
    maintenanceSchedule: [
      { id: 'maint-2', date: '2024-08-15', type: 'preventive', description: 'Annual AMC - Hardware check and software updates', cost: 180000, vendor: 'Dell Technologies' }
    ],
    photos: ['/photos/lab_301_1.jpg', '/photos/lab_301_2.jpg'],
    documents: ['/docs/invoice_lab301.pdf', '/docs/amc_lab301.pdf']
  },
  {
    id: 'asset-3',
    assetType: 'library',
    name: 'Central Library Digital Section',
    location: 'Library Building, Ground Floor',
    specifications: {
      area_sqm: 400,
      seating_capacity: 150,
      digital_resources: 'DELNET, IEEE Xplore, Springer',
      computers: '30 workstations for catalog access',
      automation: 'KOHA ILMS',
      e_resources: '5000+ e-journals, 10000+ e-books'
    },
    purchaseDate: '2021-12-01',
    cost: 2500000,
    condition: 'good',
    utilizationHours: 2100,
    maintenanceSchedule: [
      { id: 'maint-3', date: '2024-12-01', type: 'preventive', description: 'ILMS upgrade and database maintenance', cost: 120000, vendor: 'Library Solutions Pvt Ltd' }
    ],
    photos: ['/photos/library_digital_1.jpg', '/photos/library_digital_2.jpg'],
    documents: ['/docs/invoice_library.pdf', '/docs/subscription_renewal.pdf']
  }
];

// Feedback Surveys Demo Data
const demoFeedbackSurveys: FeedbackSurvey[] = [
  {
    id: 'survey-1',
    title: 'Student Satisfaction Survey 2023-24',
    type: 'student',
    criterionMapping: [2, 5],
    questions: [
      { id: 'q-1', text: 'How satisfied are you with the teaching quality?', type: 'rating', scaleMax: 5, required: true, naacReference: '2.7.1' },
      { id: 'q-2', text: 'Are the course materials adequate and updated?', type: 'rating', scaleMax: 5, required: true, naacReference: '2.3.1' },
      { id: 'q-3', text: 'How effective is the laboratory/practical training?', type: 'rating', scaleMax: 5, required: true, naacReference: '2.3.2' },
      { id: 'q-4', text: 'Suggestions for improvement', type: 'text', required: false }
    ],
    responseCount: 1856,
    targetResponseCount: 2400,
    startDate: '2024-03-01',
    endDate: '2024-03-31',
    status: 'closed',
    anonymous: true
  },
  {
    id: 'survey-2',
    title: 'Faculty Feedback on Infrastructure',
    type: 'faculty',
    criterionMapping: [4],
    questions: [
      { id: 'q-5', text: 'Rate the availability of teaching aids', type: 'rating', scaleMax: 5, required: true, naacReference: '4.3.1' },
      { id: 'q-6', text: 'Is the IT infrastructure adequate for your needs?', type: 'rating', scaleMax: 5, required: true, naacReference: '4.3.2' },
      { id: 'q-7', text: 'Rate the library resources for your subject', type: 'rating', scaleMax: 5, required: true, naacReference: '4.2.1' }
    ],
    responseCount: 112,
    targetResponseCount: 145,
    startDate: '2024-04-01',
    endDate: '2024-04-15',
    status: 'active',
    anonymous: false
  },
  {
    id: 'survey-3',
    title: 'Employer Feedback Survey 2024',
    type: 'employer',
    criterionMapping: [5],
    questions: [
      { id: 'q-8', text: 'How would you rate the technical competence of our graduates?', type: 'rating', scaleMax: 5, required: true, naacReference: '5.2.1' },
      { id: 'q-9', text: 'Rate the communication skills of hired students', type: 'rating', scaleMax: 5, required: true },
      { id: 'q-10', text: 'Would you consider hiring from us again?', type: 'single_choice', options: ['Definitely Yes', 'Probably Yes', 'Not Sure', 'Probably No', 'Definitely No'], required: true }
    ],
    responseCount: 45,
    targetResponseCount: 80,
    startDate: '2024-05-01',
    endDate: '2024-05-31',
    status: 'active',
    anonymous: false
  }
];

// IQAC Meetings Demo Data
const demoIQACMeetings: IQACMeeting[] = [
  {
    id: 'iqac-m1',
    meetingNumber: 24,
    date: '2024-06-15',
    venue: 'Conference Room, Admin Block',
    agenda: [
      'Review of AQAR 2023-24 preparation status',
      'NAAC SSR preparation progress',
      'Faculty development programs planned',
      'Infrastructure augmentation proposals'
    ],
    attendees: ['Dr. Rajesh Kumar', 'Prof. Priya Sharma', 'Dr. Amit Patel', 'Dr. Sunita Verma', 'Ms. Anjali Desai'],
    minutes: 'The committee reviewed the AQAR preparation status and noted 85% completion. SSR preparation is on track with Criterion 2 at 90% completion. Approved 3 FDP proposals for the next semester. Recommended procurement of 2 additional smart classrooms.',
    actionItems: [
      { id: 'ai-1', description: 'Complete remaining AQAR sections by June 30', assignedTo: 'Prof. Priya Sharma', deadline: '2024-06-30', status: 'completed', priority: 'high' },
      { id: 'ai-2', description: 'Submit infrastructure proposal to management', assignedTo: 'Dr. Rajesh Kumar', deadline: '2024-06-25', status: 'completed', priority: 'medium' }
    ],
    documents: ['/minutes/iqac_24_2024.pdf', '/agenda/iqac_24_2024.pdf'],
    nextMeetingDate: '2024-09-15'
  },
  {
    id: 'iqac-m2',
    meetingNumber: 25,
    date: '2024-09-15',
    venue: 'Conference Room, Admin Block',
    agenda: [
      'Review of previous action items',
      'Student feedback analysis',
      'Internal audit findings',
      'Preparation for NAAC DVV window'
    ],
    attendees: ['Dr. Rajesh Kumar', 'Prof. Priya Sharma', 'Dr. Amit Patel', 'Dr. Sunita Verma'],
    minutes: 'Reviewed action items from Meeting 24 - all completed. Student satisfaction survey results discussed - overall rating 4.2/5. Internal audit revealed minor documentation gaps in Criterion 3. DVV preparation checklist reviewed and assigned.',
    actionItems: [
      { id: 'ai-3', description: 'Address documentation gaps in Criterion 3', assignedTo: 'Dr. Amit Patel', deadline: '2024-09-30', status: 'completed', priority: 'high' },
      { id: 'ai-4', description: 'Prepare DVV response templates', assignedTo: 'Prof. Priya Sharma', deadline: '2024-09-25', status: 'completed', priority: 'high' }
    ],
    documents: ['/minutes/iqac_25_2024.pdf', '/agenda/iqac_25_2024.pdf'],
    nextMeetingDate: '2024-12-15'
  },
  {
    id: 'iqac-m3',
    meetingNumber: 26,
    date: '2024-12-15',
    venue: 'Conference Room, Admin Block',
    agenda: [
      'SSR final review before submission',
      'DVV deviation response status',
      'Peer team visit preparation',
      'Annual calendar for 2025'
    ],
    attendees: ['Dr. Rajesh Kumar', 'Prof. Priya Sharma', 'Dr. Amit Patel', 'Dr. Sunita Verma', 'Ms. Anjali Desai'],
    minutes: 'Final SSR review completed - all criteria ready for submission. DVV deviations responded to - awaiting NAAC confirmation. Peer team visit preparation checklist distributed. Approved annual calendar for 2025 with key quality initiatives.',
    actionItems: [
      { id: 'ai-5', description: 'Final SSR PDF generation and submission', assignedTo: 'Prof. Priya Sharma', deadline: '2024-12-20', status: 'in_progress', priority: 'high' },
      { id: 'ai-6', description: 'Prepare physical evidence room for peer visit', assignedTo: 'Dr. Sunita Verma', deadline: '2025-01-15', status: 'pending', priority: 'high' }
    ],
    documents: ['/minutes/iqac_26_2024.pdf'],
    nextMeetingDate: '2025-03-15'
  }
];

// Faculty Profiles Demo Data
const demoFacultyProfiles: FacultyProfile[] = [
  {
    id: 'fac-1',
    userId: 'user-3',
    employeeCode: 'SXCSE001',
    department: 'Computer Science and Engineering',
    designation: 'Associate Professor & HoD',
    joiningDate: '2015-06-01',
    qualifications: [
      { degree: 'Ph.D.', field: 'Computer Science', institution: 'IIT Bombay', year: 2014, mode: 'full_time' },
      { degree: 'M.Tech', field: 'Computer Science', institution: 'NIT Trichy', year: 2009, mode: 'full_time' }
    ],
    specializations: ['Artificial Intelligence', 'Machine Learning', 'Smart Grid Systems'],
    experienceYears: 12,
    industryExperience: true,
    certifications: [
      { name: 'AWS Certified Solutions Architect', issuingBody: 'Amazon Web Services', validFrom: '2023-01-01', validUntil: '2026-01-01' }
    ],
    publications: ['pub-1', 'pub-2', 'pub-3', 'pub-5'],
    researchProjects: ['proj-1', 'proj-2'],
    patents: ['pat-1'],
    fdpParticipation: [
      { programName: 'AI and Deep Learning', organizer: 'NPTEL', duration: 12, date: '2023-07-01', type: 'FDP' },
      { programName: 'Research Methodology', organizer: 'IIT Madras', duration: 5, date: '2024-01-15', type: 'Workshop' }
    ],
    awards: [
      { title: 'Best Teacher Award', organization: 'ISTE', year: 2023, level: 'national' }
    ],
    teachingLoad: {
      currentSemester: 'VII (2024-25)',
      courses: ['Machine Learning', 'Deep Learning', 'Research Methodology'],
      hoursPerWeek: 14,
      studentsHandled: 180
    },
    appraisals: [
      { year: '2023-24', selfScore: 92, committeeScore: 90, finalScore: 91, grade: 'Outstanding' },
      { year: '2022-23', selfScore: 88, committeeScore: 87, finalScore: 87, grade: 'Excellent' }
    ]
  },
  {
    id: 'fac-2',
    userId: 'user-5',
    employeeCode: 'SXCSE015',
    department: 'Computer Science and Engineering',
    designation: 'Assistant Professor',
    joiningDate: '2019-07-01',
    qualifications: [
      { degree: 'M.Tech', field: 'Information Technology', institution: 'Mumbai University', year: 2018, mode: 'full_time' },
      { degree: 'B.E.', field: 'Computer Engineering', institution: 'SPIT Mumbai', year: 2016, mode: 'full_time' }
    ],
    specializations: ['Web Development', 'Database Systems'],
    experienceYears: 6,
    industryExperience: false,
    certifications: [
      { name: 'Oracle Certified Professional', issuingBody: 'Oracle', validFrom: '2022-03-01' }
    ],
    publications: ['pub-3'],
    researchProjects: [],
    patents: [],
    fdpParticipation: [
      { programName: 'Database Technologies', organizer: 'Infosys', duration: 10, date: '2023-08-01', type: 'FDP' }
    ],
    awards: [],
    teachingLoad: {
      currentSemester: 'V (2024-25)',
      courses: ['Database Management Systems', 'Web Programming'],
      hoursPerWeek: 16,
      studentsHandled: 120
    },
    appraisals: [
      { year: '2023-24', selfScore: 85, committeeScore: 84, finalScore: 84, grade: 'Very Good' }
    ]
  },
  {
    id: 'fac-3',
    userId: 'user-4',
    employeeCode: 'SXME002',
    department: 'Mechanical Engineering',
    designation: 'Professor & HoD',
    joiningDate: '2010-08-01',
    qualifications: [
      { degree: 'Ph.D.', field: 'Mechanical Engineering', institution: 'IIT Delhi', year: 2009, mode: 'full_time' }
    ],
    specializations: ['Thermal Engineering', 'Energy Systems', 'IoT in Manufacturing'],
    experienceYears: 18,
    industryExperience: true,
    certifications: [],
    publications: ['pub-2'],
    researchProjects: ['proj-1', 'proj-3'],
    patents: ['pat-3'],
    fdpParticipation: [
      { programName: 'Industry 4.0', organizer: 'AICTE', duration: 14, date: '2024-02-01', type: 'FDP' }
    ],
    awards: [
      { title: 'Distinguished Researcher', organization: 'SERB', year: 2022, level: 'national' }
    ],
    teachingLoad: {
      currentSemester: 'VII (2024-25)',
      courses: ['Heat Transfer', 'Renewable Energy Systems'],
      hoursPerWeek: 12,
      studentsHandled: 90
    },
    appraisals: [
      { year: '2023-24', selfScore: 95, committeeScore: 94, finalScore: 94, grade: 'Outstanding' }
    ]
  }
];

// Audit Trail Demo Data
const demoAuditLogs: AuditLog[] = [
  {
    id: 'audit-1',
    userId: 'user-3',
    userName: 'Dr. Amit Patel',
    userRole: 'hod',
    action: 'CREATE',
    entityType: 'Document',
    entityId: 'doc-research-001',
    changes: { file_name: { old: null, new: 'Research_Publications_2024.pdf' }, metric_tags: { old: null, new: ['3.3.1'] } },
    ipAddress: '192.168.1.45',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    timestamp: '2024-12-15T10:30:00Z'
  },
  {
    id: 'audit-2',
    userId: 'user-3',
    userName: 'Dr. Amit Patel',
    userRole: 'hod',
    action: 'UPDATE',
    entityType: 'MetricData',
    entityId: 'md-2.4.1',
    changes: { value: { old: 85, new: 88 }, calculated_score: { old: 17, new: 17.6 } },
    ipAddress: '192.168.1.45',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    timestamp: '2024-12-15T11:15:00Z'
  },
  {
    id: 'audit-3',
    userId: 'user-2',
    userName: 'Prof. Priya Sharma',
    userRole: 'iqac_coordinator',
    action: 'APPROVE',
    entityType: 'MetricNarrative',
    entityId: 'nar-2.5.1',
    changes: { status: { old: 'ai_draft', new: 'approved' }, approved_by: { old: null, new: 'user-2' } },
    ipAddress: '192.168.1.32',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
    timestamp: '2024-12-15T14:20:00Z'
  },
  {
    id: 'audit-4',
    userId: 'user-2',
    userName: 'Prof. Priya Sharma',
    userRole: 'iqac_coordinator',
    action: 'CREATE',
    entityType: 'Task',
    entityId: 'task-new-001',
    changes: { title: { old: null, new: 'Upload Placement Data' }, assigned_to: { old: null, new: 'user-4' } },
    ipAddress: '192.168.1.32',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
    timestamp: '2024-12-16T09:00:00Z'
  },
  {
    id: 'audit-5',
    userId: 'user-1',
    userName: 'Dr. Rajesh Kumar',
    userRole: 'principal',
    action: 'UPDATE',
    entityType: 'Institution',
    entityId: 'inst-1',
    changes: { principal_phone: { old: '+91-9876543210', new: '+91-9876543211' } },
    ipAddress: '192.168.1.10',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    timestamp: '2024-12-16T11:30:00Z'
  }
];

// Portal Sync Status Demo Data
const demoPortalSyncStatus: PortalSyncStatus[] = [
  {
    portal: 'aishe',
    lastSyncAt: '2024-12-10T08:00:00Z',
    syncStatus: 'synced',
    discrepancies: [],
    autoSyncEnabled: true
  },
  {
    portal: 'nirf',
    lastSyncAt: '2024-12-08T10:00:00Z',
    syncStatus: 'conflict',
    discrepancies: [
      { field: 'total_research_papers', localValue: 45, portalValue: 42, severity: 'warning', resolution: 'Verify and update NIRF data' },
      { field: 'placement_percentage', localValue: 82, portalValue: 80, severity: 'info' }
    ],
    autoSyncEnabled: true
  },
  {
    portal: 'abc',
    lastSyncAt: '2024-12-12T09:00:00Z',
    syncStatus: 'synced',
    discrepancies: [],
    autoSyncEnabled: true
  }
];

// Scenario Models for CGPA Prediction
const demoScenarioModels: ScenarioModel[] = [
  {
    id: 'scenario-1',
    name: 'Current Trajectory',
    description: 'Continue with current improvement rate',
    changes: [],
    projectedCGPA: 3.42,
    projectedGrade: 'A+',
    confidenceLevel: 85,
    implementationCost: 0,
    timeline: 'Current'
  },
  {
    id: 'scenario-2',
    name: 'Aggressive Faculty Hiring',
    description: 'Hire 5 Ph.D. faculty to improve Criterion 2 & 3',
    changes: [
      { criterionId: 2, currentScore: 280, projectedScore: 315, improvement: 35, interventions: ['Hire 5 Ph.D. faculty', 'Reduce student-teacher ratio'] },
      { criterionId: 3, currentScore: 98, projectedScore: 108, improvement: 10, interventions: ['Add research incentives', 'Increase seed funding'] }
    ],
    projectedCGPA: 3.58,
    projectedGrade: 'A++',
    confidenceLevel: 75,
    implementationCost: 7500000,
    timeline: '12 months'
  },
  {
    id: 'scenario-3',
    name: 'Infrastructure Upgrade',
    description: 'Add smart classrooms and upgrade labs',
    changes: [
      { criterionId: 4, currentScore: 75, projectedScore: 92, improvement: 17, interventions: ['Add 5 smart classrooms', 'Upgrade 3 labs', 'Improve IT infrastructure'] }
    ],
    projectedCGPA: 3.48,
    projectedGrade: 'A+',
    confidenceLevel: 80,
    implementationCost: 5000000,
    timeline: '8 months'
  },
  {
    id: 'scenario-4',
    name: 'Comprehensive Excellence Program',
    description: 'Multi-pronged approach across all criteria',
    changes: [
      { criterionId: 1, currentScore: 90, projectedScore: 95, improvement: 5, interventions: ['Expand NEP implementation', 'Add MOOC options'] },
      { criterionId: 2, currentScore: 280, projectedScore: 325, improvement: 45, interventions: ['Hire 8 Ph.D. faculty', 'Implement mentor system', 'Upgrade LMS'] },
      { criterionId: 3, currentScore: 98, projectedScore: 115, improvement: 17, interventions: ['Increase research funding', 'File 3 more patents', 'Target Scopus publications'] },
      { criterionId: 4, currentScore: 75, projectedScore: 90, improvement: 15, interventions: ['Smart classrooms', 'Lab upgrades'] },
      { criterionId: 5, currentScore: 105, projectedScore: 120, improvement: 15, interventions: ['Placement cell strengthening', 'Scholarship expansion'] }
    ],
    projectedCGPA: 3.75,
    projectedGrade: 'A++',
    confidenceLevel: 70,
    implementationCost: 15000000,
    timeline: '18 months'
  }
];

// Workflow Templates
const demoWorkflowTemplates: WorkflowTemplate[] = [
  {
    id: 'wf-1',
    name: 'Semester Data Freeze Workflow',
    trigger: 'schedule',
    triggerConfig: { cron: '0 0 1 6,12 *', description: '1st of June and December' },
    steps: [
      { id: 'ws-1', order: 1, type: 'data_entry', title: 'Update Student Enrollment Data', description: 'Enter final enrollment figures for the semester', dueDays: 7, dependencies: [] },
      { id: 'ws-2', order: 2, type: 'data_entry', title: 'Update Faculty Data', description: 'Update faculty count and qualifications', dueDays: 7, dependencies: [] },
      { id: 'ws-3', order: 3, type: 'approval', title: 'HoD Review', description: 'Department heads review data accuracy', dueDays: 3, dependencies: ['ws-1', 'ws-2'] },
      { id: 'ws-4', order: 4, type: 'approval', title: 'IQAC Final Approval', description: 'IQAC coordinator approves data freeze', dueDays: 2, dependencies: ['ws-3'] }
    ],
    assignedRoles: ['hod', 'iqac_coordinator']
  },
  {
    id: 'wf-2',
    name: 'New Faculty Onboarding',
    trigger: 'event',
    triggerConfig: { event: 'faculty_joined' },
    steps: [
      { id: 'ws-5', order: 1, type: 'task', title: 'Collect Qualification Documents', description: 'Collect and verify all certificates', dueDays: 3, dependencies: [] },
      { id: 'ws-6', order: 2, type: 'document_upload', title: 'Upload to Document Vault', description: 'Upload certificates with appropriate tags', dueDays: 2, dependencies: ['ws-5'] },
      { id: 'ws-7', order: 3, type: 'data_entry', title: 'Update Faculty Profile', description: 'Create/update faculty profile in system', dueDays: 2, dependencies: ['ws-6'] },
      { id: 'ws-8', order: 4, type: 'notification', title: 'Notify IQAC Coordinator', description: 'Alert IQAC for metric updates', dueDays: 0, dependencies: ['ws-7'] }
    ],
    assignedRoles: ['hod', 'iqac_coordinator']
  }
];

// ============================================================================
// MOCK API FUNCTIONS
// ============================================================================

export const mockApi = {
  // ==========================================================================
  // AUTHENTICATION
  // ==========================================================================
  
  login: async (email: string, password?: string): Promise<{ user: User; token: string }> => {
    await delay(800);
    const user = demoUsers.find(u => u.email === email);
    if (!user) throw new Error('Invalid credentials');
    return { user, token: `mock-token-${Date.now()}-${user.id}` };
  },

  logout: async (): Promise<void> => {
    await delay(300);
    return;
  },

  register: async (data: Partial<Institution> & { user: Partial<User> }): Promise<{ institution: EnhancedInstitution; user: User }> => {
    await delay(1200);
    return { institution: demoEnhancedInstitution, user: demoUsers[0] };
  },

  // ==========================================================================
  // INSTITUTION MANAGEMENT
  // ==========================================================================

  getInstitution: async (): Promise<EnhancedInstitution> => {
    await delay(500);
    return demoEnhancedInstitution;
  },

  updateInstitution: async (data: Partial<EnhancedInstitution>): Promise<EnhancedInstitution> => {
    await delay(600);
    return { ...demoEnhancedInstitution, ...data };
  },

  getInstitutionWeightages: async (type: InstitutionType): Promise<Record<string, number>> => {
    await delay(400);
    return institutionWeightages[type];
  },

  switchFramework: async (framework: AccreditationFramework): Promise<EnhancedInstitution> => {
    await delay(800);
    return { ...demoEnhancedInstitution, framework };
  },

  // ==========================================================================
  // USER MANAGEMENT
  // ==========================================================================

  getUsers: async (): Promise<User[]> => {
    await delay(600);
    return demoUsers;
  },

  createUser: async (userData: Partial<User>): Promise<User> => {
    await delay(700);
    return {
      id: `user-${Date.now()}`,
      institution_id: 'inst-1',
      name: userData.name || '',
      email: userData.email || '',
      role: userData.role || 'faculty',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`,
      created_at: new Date().toISOString()
    } as User;
  },

  updateUser: async (userId: string, data: Partial<User>): Promise<User> => {
    await delay(500);
    const user = demoUsers.find(u => u.id === userId);
    return { ...user!, ...data };
  },

  deleteUser: async (userId: string): Promise<void> => {
    await delay(400);
    return;
  },

  // ==========================================================================
  // DUAL FRAMEWORK SUPPORT
  // ==========================================================================

  getLegacyCriteria: async (institutionType: InstitutionType): Promise<Criterion[]> => {
    await delay(600);
    // Return criteria with institution-specific weightages
    return []; // Would return from demoApi.ts
  },

  getBinaryAttributes: async (): Promise<BinaryAttribute[]> => {
    await delay(600);
    return demoBinaryAttributes;
  },

  getAttributeDetails: async (attributeId: number): Promise<BinaryAttribute | null> => {
    await delay(400);
    return demoBinaryAttributes.find(a => a.id === attributeId) || null;
  },

  // ==========================================================================
  // CGPA PREDICTION & SCENARIO MODELING
  // ==========================================================================

  getCurrentCGPAProjection: async (): Promise<CGPASimulation> => {
    await delay(700);
    return {
      projectedCGPA: 3.42,
      projectedGrade: 'A+',
      targetGrade: 'A++',
      pointsToTarget: 0.09,
      criterionBreakdown: [
        { criterionId: 1, name: 'Curricular Aspects', weightage: 100, currentScore: 90, maxScore: 100, percentage: 90, metricsCompleted: 12, totalMetrics: 13 },
        { criterionId: 2, name: 'Teaching-Learning & Evaluation', weightage: 350, currentScore: 280, maxScore: 350, percentage: 80, metricsCompleted: 28, totalMetrics: 35 },
        { criterionId: 3, name: 'Research, Innovations & Extension', weightage: 120, currentScore: 98, maxScore: 120, percentage: 82, metricsCompleted: 14, totalMetrics: 17 },
        { criterionId: 4, name: 'Infrastructure & Learning Resources', weightage: 100, currentScore: 75, maxScore: 100, percentage: 75, metricsCompleted: 10, totalMetrics: 13 },
        { criterionId: 5, name: 'Student Support & Progression', weightage: 100, currentScore: 85, maxScore: 100, percentage: 85, metricsCompleted: 12, totalMetrics: 14 },
        { criterionId: 6, name: 'Governance, Leadership & Management', weightage: 100, currentScore: 88, maxScore: 100, percentage: 88, metricsCompleted: 11, totalMetrics: 13 },
        { criterionId: 7, name: 'Institutional Values & Best Practices', weightage: 80, currentScore: 70, maxScore: 80, percentage: 88, metricsCompleted: 9, totalMetrics: 10 }
      ],
      recommendations: [
        'Focus on Criterion 2 (Teaching-Learning) - highest weightage at 350 points',
        'Hire 5 more Ph.D. faculty to improve 2.4.2 score by 8%',
        'Add 3 smart classrooms to improve Criterion 4 score to 90%',
        'Target 10 more Scopus publications to boost Criterion 3',
        'Improve placement rate from 82% to 88% for Criterion 5 gain'
      ]
    };
  },

  getScenarioModels: async (): Promise<ScenarioModel[]> => {
    await delay(600);
    return demoScenarioModels;
  },

  createScenario: async (scenario: Partial<ScenarioModel>): Promise<ScenarioModel> => {
    await delay(800);
    return {
      id: `scenario-${Date.now()}`,
      name: scenario.name || 'New Scenario',
      description: scenario.description || '',
      changes: scenario.changes || [],
      projectedCGPA: scenario.projectedCGPA || 3.4,
      projectedGrade: scenario.projectedGrade || 'A+',
      confidenceLevel: scenario.confidenceLevel || 70,
      implementationCost: scenario.implementationCost,
      timeline: scenario.timeline
    };
  },

  runMonteCarloSimulation: async (iterations: number = 1000): Promise<{
    meanCGPA: number;
    medianCGPA: number;
    stdDeviation: number;
    confidence95: { lower: number; upper: number };
    probabilityByGrade: Record<GradeTier, number>;
  }> => {
    await delay(1500);
    return {
      meanCGPA: 3.42,
      medianCGPA: 3.41,
      stdDeviation: 0.08,
      confidence95: { lower: 3.26, upper: 3.58 },
      probabilityByGrade: {
        'A++': 35,
        'A+': 45,
        'A': 15,
        'B++': 4,
        'B+': 0.8,
        'B': 0.2,
        'C': 0,
        'D': 0
      }
    };
  },

  // ==========================================================================
  // STUDENT OUTCOME MONITORING
  // ==========================================================================

  getStudentOutcomes: async (filters?: { type?: string; status?: string; batch?: string }): Promise<StudentOutcome[]> => {
    await delay(600);
    let outcomes = [...demoStudentOutcomes];
    if (filters?.type) outcomes = outcomes.filter(o => o.outcomeType === filters.type);
    if (filters?.status) outcomes = outcomes.filter(o => o.status === filters.status);
    if (filters?.batch) outcomes = outcomes.filter(o => o.batch === filters.batch);
    return outcomes;
  },

  getStudentOutcomeStats: async (): Promise<{
    totalStudents: number;
    placed: number;
    higherEducation: number;
    entrepreneurship: number;
    competitiveExams: number;
    placementRate: number;
    avgPackage: number;
    verificationRate: number;
  }> => {
    await delay(500);
    return {
      totalStudents: 585,
      placed: 480,
      higherEducation: 65,
      entrepreneurship: 8,
      competitiveExams: 32,
      placementRate: 82.1,
      avgPackage: 5.8,
      verificationRate: 96.5
    };
  },

  createStudentOutcome: async (outcome: Partial<StudentOutcome>): Promise<StudentOutcome> => {
    await delay(700);
    return {
      id: `outcome-${Date.now()}`,
      studentId: outcome.studentId || '',
      studentName: outcome.studentName || '',
      program: outcome.program || '',
      batch: outcome.batch || '',
      outcomeType: outcome.outcomeType || 'placement',
      status: 'pending_verification',
      details: outcome.details || {},
      documents: [],
      createdAt: new Date().toISOString()
    } as StudentOutcome;
  },

  verifyOutcome: async (outcomeId: string, verified: boolean, notes?: string): Promise<StudentOutcome> => {
    await delay(600);
    const outcome = demoStudentOutcomes.find(o => o.id === outcomeId);
    return {
      ...outcome!,
      status: verified ? 'verified' : 'rejected',
      verifiedAt: new Date().toISOString(),
      verifiedBy: 'user-2'
    };
  },

  triggerVerification: async (outcomeId: string, method: string): Promise<{ success: boolean; message: string }> => {
    await delay(1500);
    return { success: true, message: `Verification request sent via ${method}` };
  },

  // ==========================================================================
  // RESEARCH MANAGEMENT
  // ==========================================================================

  getResearchProjects: async (filters?: { status?: string; pi?: string }): Promise<ResearchProject[]> => {
    await delay(600);
    let projects = [...demoResearchProjects];
    if (filters?.status) projects = projects.filter(p => p.status === filters.status);
    if (filters?.pi) projects = projects.filter(p => p.principalInvestigator === filters.pi);
    return projects;
  },

  getResearchStats: async (): Promise<{
    totalProjects: number;
    ongoingProjects: number;
    completedProjects: number;
    totalGrantAmount: number;
    avgGrantAmount: number;
    publicationsPerYear: number;
    patentsGranted: number;
  }> => {
    await delay(500);
    return {
      totalProjects: 12,
      ongoingProjects: 8,
      completedProjects: 4,
      totalGrantAmount: 8500000,
      avgGrantAmount: 708333,
      publicationsPerYear: 18,
      patentsGranted: 3
    };
  },

  createResearchProject: async (project: Partial<ResearchProject>): Promise<ResearchProject> => {
    await delay(800);
    return {
      id: `proj-${Date.now()}`,
      title: project.title || '',
      principalInvestigator: project.principalInvestigator || '',
      coInvestigators: project.coInvestigators || [],
      fundingAgency: project.fundingAgency || '',
      grantAmount: project.grantAmount || 0,
      duration: project.duration || { start: '', end: '' },
      status: 'submitted',
      outcomes: [],
      publications: []
    } as ResearchProject;
  },

  getPublications: async (filters?: { indexing?: string; year?: number; faculty?: string }): Promise<Publication[]> => {
    await delay(600);
    let pubs = [...demoPublications];
    if (filters?.indexing) pubs = pubs.filter(p => p.indexing.includes(filters.indexing as any));
    if (filters?.year) pubs = pubs.filter(p => new Date(p.publicationDate).getFullYear() === filters.year);
    if (filters?.faculty) pubs = pubs.filter(p => p.authors.includes(filters.faculty!));
    return pubs;
  },

  getPublicationMetrics: async (): Promise<{
    totalPublications: number;
    scopusIndexed: number;
    wosIndexed: number;
    ugcCareListed: number;
    totalCitations: number;
    avgImpactFactor: number;
    hIndex: number;
  }> => {
    await delay(500);
    return {
      totalPublications: 45,
      scopusIndexed: 38,
      wosIndexed: 32,
      ugcCareListed: 42,
      totalCitations: 267,
      avgImpactFactor: 4.2,
      hIndex: 8
    };
  },

  addPublication: async (pub: Partial<Publication>): Promise<Publication> => {
    await delay(700);
    return {
      id: `pub-${Date.now()}`,
      title: pub.title || '',
      authors: pub.authors || [],
      journalName: pub.journalName || '',
      publicationType: pub.publicationType || 'journal',
      indexing: pub.indexing || [],
      citations: 0,
      publicationDate: pub.publicationDate || new Date().toISOString(),
      verified: false
    } as Publication;
  },

  verifyPublication: async (pubId: string): Promise<Publication> => {
    await delay(1000);
    const pub = demoPublications.find(p => p.id === pubId);
    return { ...pub!, verified: true };
  },

  getPatents: async (filters?: { status?: string; type?: string }): Promise<Patent[]> => {
    await delay(500);
    let patents = [...demoPatents];
    if (filters?.status) patents = patents.filter(p => p.status === filters.status);
    if (filters?.type) patents = patents.filter(p => p.type === filters.type);
    return patents;
  },

  addPatent: async (patent: Partial<Patent>): Promise<Patent> => {
    await delay(700);
    return {
      id: `pat-${Date.now()}`,
      title: patent.title || '',
      inventors: patent.inventors || [],
      applicationNumber: patent.applicationNumber || '',
      filingDate: patent.filingDate || new Date().toISOString(),
      status: 'applied',
      type: patent.type || 'invention',
      country: patent.country || 'India',
      commercialized: false
    } as Patent;
  },

  // ==========================================================================
  // INFRASTRUCTURE ASSET MANAGEMENT
  // ==========================================================================

  getInfrastructureAssets: async (filters?: { type?: string; condition?: string }): Promise<InfrastructureAsset[]> => {
    await delay(600);
    let assets = [...demoInfrastructureAssets];
    if (filters?.type) assets = assets.filter(a => a.assetType === filters.type);
    if (filters?.condition) assets = assets.filter(a => a.condition === filters.condition);
    return assets;
  },

  getAssetDetails: async (assetId: string): Promise<InfrastructureAsset | null> => {
    await delay(400);
    return demoInfrastructureAssets.find(a => a.id === assetId) || null;
  },

  createAsset: async (asset: Partial<InfrastructureAsset>): Promise<InfrastructureAsset> => {
    await delay(700);
    return {
      id: `asset-${Date.now()}`,
      assetType: asset.assetType || 'other',
      name: asset.name || '',
      location: asset.location || '',
      specifications: asset.specifications || {},
      purchaseDate: asset.purchaseDate || new Date().toISOString(),
      cost: asset.cost || 0,
      condition: 'excellent',
      maintenanceSchedule: [],
      photos: [],
      documents: []
    } as InfrastructureAsset;
  },

  updateAsset: async (assetId: string, data: Partial<InfrastructureAsset>): Promise<InfrastructureAsset> => {
    await delay(500);
    const asset = demoInfrastructureAssets.find(a => a.id === assetId);
    return { ...asset!, ...data };
  },

  addMaintenanceRecord: async (assetId: string, record: Partial<MaintenanceRecord>): Promise<MaintenanceRecord> => {
    await delay(600);
    return {
      id: `maint-${Date.now()}`,
      date: record.date || new Date().toISOString(),
      type: record.type || 'preventive',
      description: record.description || '',
      cost: record.cost || 0,
      vendor: record.vendor
    } as MaintenanceRecord;
  },

  getInfrastructureStats: async (): Promise<{
    totalAssets: number;
    totalValue: number;
    assetsByType: Record<string, number>;
    maintenanceCostYTD: number;
    assetsNeedingAttention: number;
  }> => {
    await delay(500);
    return {
      totalAssets: 47,
      totalValue: 18500000,
      assetsByType: { classroom: 15, laboratory: 12, library: 3, computing: 8, sports: 4, hostel: 3, other: 2 },
      maintenanceCostYTD: 850000,
      assetsNeedingAttention: 5
    };
  },

  // ==========================================================================
  // FEEDBACK & SURVEY MANAGEMENT
  // ==========================================================================

  getFeedbackSurveys: async (filters?: { type?: string; status?: string }): Promise<FeedbackSurvey[]> => {
    await delay(500);
    let surveys = [...demoFeedbackSurveys];
    if (filters?.type) surveys = surveys.filter(s => s.type === filters.type);
    if (filters?.status) surveys = surveys.filter(s => s.status === filters.status);
    return surveys;
  },

  getSurveyDetails: async (surveyId: string): Promise<FeedbackSurvey | null> => {
    await delay(400);
    return demoFeedbackSurveys.find(s => s.id === surveyId) || null;
  },

  createSurvey: async (survey: Partial<FeedbackSurvey>): Promise<FeedbackSurvey> => {
    await delay(700);
    return {
      id: `survey-${Date.now()}`,
      title: survey.title || '',
      type: survey.type || 'student',
      criterionMapping: survey.criterionMapping || [],
      questions: survey.questions || [],
      responseCount: 0,
      targetResponseCount: survey.targetResponseCount || 100,
      startDate: survey.startDate || new Date().toISOString(),
      endDate: survey.endDate || new Date().toISOString(),
      status: 'draft',
      anonymous: survey.anonymous ?? true
    } as FeedbackSurvey;
  },

  getSurveyResponses: async (surveyId: string): Promise<FeedbackResponse[]> => {
    await delay(600);
    return [];
  },

  getSurveyAnalytics: async (surveyId: string): Promise<{
    totalResponses: number;
    responseRate: number;
    averageRatings: Record<string, number>;
    ratingDistribution: Record<string, number[]>;
    textResponses: Record<string, string[]>;
  }> => {
    await delay(700);
    return {
      totalResponses: 1856,
      responseRate: 77.3,
      averageRatings: {
        'q-1': 4.2,
        'q-2': 4.0,
        'q-3': 4.1
      },
      ratingDistribution: {
        'q-1': [45, 120, 340, 890, 461],
        'q-2': [60, 180, 420, 856, 340],
        'q-3': [50, 140, 380, 920, 366]
      },
      textResponses: {
        'q-4': ['Improve lab facilities', 'More industry exposure needed', 'Great teaching quality']
      }
    };
  },

  // ==========================================================================
  // IQAC MANAGEMENT
  // ==========================================================================

  getIQACMeetings: async (): Promise<IQACMeeting[]> => {
    await delay(500);
    return demoIQACMeetings;
  },

  getIQACMeetingDetails: async (meetingId: string): Promise<IQACMeeting | null> => {
    await delay(400);
    return demoIQACMeetings.find(m => m.id === meetingId) || null;
  },

  createIQACMeeting: async (meeting: Partial<IQACMeeting>): Promise<IQACMeeting> => {
    await delay(700);
    return {
      id: `iqac-m${Date.now()}`,
      meetingNumber: meeting.meetingNumber || 1,
      date: meeting.date || new Date().toISOString(),
      venue: meeting.venue || '',
      agenda: meeting.agenda || [],
      attendees: meeting.attendees || [],
      minutes: meeting.minutes || '',
      actionItems: meeting.actionItems || [],
      documents: []
    } as IQACMeeting;
  },

  updateActionItem: async (meetingId: string, actionItemId: string, updates: Partial<ActionItem>): Promise<ActionItem> => {
    await delay(500);
    return {
      id: actionItemId,
      description: '',
      assignedTo: '',
      deadline: '',
      status: 'pending',
      priority: 'medium',
      ...updates
    };
  },

  getIQACStats: async (): Promise<{
    totalMeetings: number;
    meetingsThisYear: number;
    pendingActionItems: number;
    completedActionItems: number;
    avgActionCompletionDays: number;
  }> => {
    await delay(400);
    return {
      totalMeetings: 26,
      meetingsThisYear: 3,
      pendingActionItems: 2,
      completedActionItems: 48,
      avgActionCompletionDays: 4.5
    };
  },

  // ==========================================================================
  // FACULTY MANAGEMENT
  // ==========================================================================

  getFacultyProfiles: async (filters?: { department?: string; designation?: string }): Promise<FacultyProfile[]> => {
    await delay(600);
    let profiles = [...demoFacultyProfiles];
    if (filters?.department) profiles = profiles.filter(p => p.department === filters.department);
    if (filters?.designation) profiles = profiles.filter(p => p.designation === filters.designation);
    return profiles;
  },

  getFacultyDetails: async (facultyId: string): Promise<FacultyProfile | null> => {
    await delay(400);
    return demoFacultyProfiles.find(f => f.id === facultyId) || null;
  },

  getFacultyStats: async (): Promise<{
    totalFaculty: number;
    phdPercentage: number;
    avgExperience: number;
    withIndustryExp: number;
    publicationsPerFaculty: number;
    fdpParticipationRate: number;
  }> => {
    await delay(500);
    return {
      totalFaculty: 145,
      phdPercentage: 62.1,
      avgExperience: 8.5,
      withIndustryExp: 28,
      publicationsPerFaculty: 2.1,
      fdpParticipationRate: 78.5
    };
  },

  updateFacultyProfile: async (facultyId: string, data: Partial<FacultyProfile>): Promise<FacultyProfile> => {
    await delay(600);
    const profile = demoFacultyProfiles.find(f => f.id === facultyId);
    return { ...profile!, ...data };
  },

  addQualification: async (facultyId: string, qualification: Qualification): Promise<Qualification> => {
    await delay(500);
    return qualification;
  },

  addFDPParticipation: async (facultyId: string, fdp: FDPEntry): Promise<FDPEntry> => {
    await delay(500);
    return fdp;
  },

  // ==========================================================================
  // AUDIT TRAIL
  // ==========================================================================

  getAuditLogs: async (filters?: { 
    userId?: string; 
    entityType?: string; 
    action?: string; 
    startDate?: string; 
    endDate?: string;
    page?: number;
    limit?: number;
  }): Promise<{ logs: AuditLog[]; total: number }> => {
    await delay(600);
    let logs = [...demoAuditLogs];
    if (filters?.userId) logs = logs.filter(l => l.userId === filters.userId);
    if (filters?.entityType) logs = logs.filter(l => l.entityType === filters.entityType);
    if (filters?.action) logs = logs.filter(l => l.action === filters.action);
    if (filters?.startDate) logs = logs.filter(l => l.timestamp >= filters.startDate!);
    if (filters?.endDate) logs = logs.filter(l => l.timestamp <= filters.endDate!);
    
    const page = filters?.page || 1;
    const limit = filters?.limit || 20;
    const start = (page - 1) * limit;
    const paginatedLogs = logs.slice(start, start + limit);
    
    return { logs: paginatedLogs, total: logs.length };
  },

  getAuditStats: async (): Promise<{
    totalActions: number;
    actionsToday: number;
    actionsByType: Record<string, number>;
    mostActiveUsers: { userId: string; userName: string; count: number }[];
  }> => {
    await delay(500);
    return {
      totalActions: 15234,
      actionsToday: 127,
      actionsByType: { CREATE: 4500, UPDATE: 7200, DELETE: 450, APPROVE: 2300, VIEW: 784 },
      mostActiveUsers: [
        { userId: 'user-2', userName: 'Prof. Priya Sharma', count: 4200 },
        { userId: 'user-3', userName: 'Dr. Amit Patel', count: 3800 },
        { userId: 'user-4', userName: 'Dr. Sunita Verma', count: 2900 }
      ]
    };
  },

  exportAuditLogs: async (filters?: { startDate?: string; endDate?: string }): Promise<{ downloadUrl: string }> => {
    await delay(1000);
    return { downloadUrl: '/exports/audit_logs_2024.csv' };
  },

  // ==========================================================================
  // NATIONAL PORTAL INTEGRATION
  // ==========================================================================

  getPortalSyncStatus: async (): Promise<PortalSyncStatus[]> => {
    await delay(500);
    return demoPortalSyncStatus;
  },

  syncWithPortal: async (portal: 'aishe' | 'nirf' | 'apaar' | 'abc'): Promise<PortalSyncStatus> => {
    await delay(2000);
    return {
      portal,
      lastSyncAt: new Date().toISOString(),
      syncStatus: 'synced',
      discrepancies: [],
      autoSyncEnabled: true
    };
  },

  getPortalDiscrepancies: async (portal: string): Promise<PortalDiscrepancy[]> => {
    await delay(400);
    const status = demoPortalSyncStatus.find(s => s.portal === portal);
    return status?.discrepancies || [];
  },

  resolveDiscrepancy: async (portal: string, field: string, resolution: 'use_local' | 'use_portal' | 'manual'): Promise<PortalDiscrepancy> => {
    await delay(600);
    return {
      field,
      localValue: '',
      portalValue: '',
      severity: 'info',
      resolution: `${resolution} resolution applied`
    };
  },

  // ==========================================================================
  // WORKFLOW AUTOMATION
  // ==========================================================================

  getWorkflowTemplates: async (): Promise<WorkflowTemplate[]> => {
    await delay(500);
    return demoWorkflowTemplates;
  },

  createWorkflowTemplate: async (template: Partial<WorkflowTemplate>): Promise<WorkflowTemplate> => {
    await delay(700);
    return {
      id: `wf-${Date.now()}`,
      name: template.name || '',
      trigger: template.trigger || 'manual',
      triggerConfig: template.triggerConfig || {},
      steps: template.steps || [],
      assignedRoles: template.assignedRoles || []
    };
  },

  triggerWorkflow: async (templateId: string, context?: Record<string, any>): Promise<WorkflowInstance> => {
    await delay(800);
    return {
      id: `wfi-${Date.now()}`,
      templateId,
      status: 'in_progress',
      currentStep: 1,
      startedAt: new Date().toISOString(),
      steps: []
    };
  },

  getActiveWorkflows: async (): Promise<WorkflowInstance[]> => {
    await delay(500);
    return [];
  },

  // ==========================================================================
  // DASHBOARD & ANALYTICS
  // ==========================================================================

  getDashboardSummary: async (): Promise<{
    institution: EnhancedInstitution;
    cgpaProjection: CGPASimulation;
    taskStats: { total: number; pending: number; overdue: number };
    documentStats: { total: number; expiringSoon: number; expired: number };
    notificationCount: number;
    iqacMeetingCount: number;
    submissionDeadline: { date: string; daysRemaining: number };
  }> => {
    await delay(800);
    const cgpa = await mockApi.getCurrentCGPAProjection();
    return {
      institution: demoEnhancedInstitution,
      cgpaProjection: cgpa,
      taskStats: { total: 24, pending: 12, overdue: 3 },
      documentStats: { total: 156, expiringSoon: 8, expired: 2 },
      notificationCount: 7,
      iqacMeetingCount: 26,
      submissionDeadline: { date: '2025-11-15', daysRemaining: 312 }
    };
  },

  getCriterionAnalytics: async (criterionId: number): Promise<{
    completionPercentage: number;
    scoreTrend: { year: string; score: number }[];
    topGaps: { metricId: string; metricName: string; gap: number }[];
    evidenceStatus: { complete: number; partial: number; missing: number };
  }> => {
    await delay(600);
    return {
      completionPercentage: 85,
      scoreTrend: [
        { year: '2020-21', score: 75 },
        { year: '2021-22', score: 78 },
        { year: '2022-23', score: 82 },
        { year: '2023-24', score: 85 }
      ],
      topGaps: [
        { metricId: `${criterionId}.1.2`, metricName: 'Metric 1.2', gap: 15 },
        { metricId: `${criterionId}.2.1`, metricName: 'Metric 2.1', gap: 10 },
        { metricId: `${criterionId}.3.1`, metricName: 'Metric 3.1', gap: 8 }
      ],
      evidenceStatus: { complete: 12, partial: 3, missing: 2 }
    };
  },

  // ==========================================================================
  // ELIGIBILITY & COMPLIANCE
  // ==========================================================================

  checkEligibility: async (): Promise<EligibilityCheck> => {
    await delay(800);
    return {
      aishe_code_confirmed: true,
      ugc_2f_recognized: true,
      ugc_12b_recognized: true,
      two_batches_graduated: true,
      aicte_approval_valid: true,
      aqar_uploaded: true,
      total_prerequisites: 6,
      met_prerequisites: 6,
      gaps: []
    };
  },

  getComplianceStatus: async (): Promise<{
    overallCompliance: number;
    byCriterion: Record<number, number>;
    criticalGaps: string[];
    recommendations: string[];
  }> => {
    await delay(700);
    return {
      overallCompliance: 87,
      byCriterion: { 1: 92, 2: 85, 3: 78, 4: 82, 5: 88, 6: 90, 7: 85 },
      criticalGaps: [
        'Criterion 3.3.1: Increase Scopus publications by 5',
        'Criterion 4.3.1: Add 3 more smart classrooms',
        'Criterion 2.4.2: Increase Ph.D. faculty percentage to 65%'
      ],
      recommendations: [
        'Focus research efforts on high-impact journals',
        'Plan infrastructure augmentation in next academic year',
        'Recruit Ph.D. faculty in upcoming recruitment drive'
      ]
    };
  },

  // ==========================================================================
  // REPORTS & EXPORTS
  // ==========================================================================

  generateReport: async (type: string, params?: Record<string, any>): Promise<{ downloadUrl: string; generatedAt: string }> => {
    await delay(2000);
    return {
      downloadUrl: `/reports/${type}_${Date.now()}.pdf`,
      generatedAt: new Date().toISOString()
    };
  },

  getAvailableReports: async (): Promise<{ id: string; name: string; description: string; lastGenerated?: string }[]> => {
    await delay(400);
    return [
      { id: 'ssr', name: 'Self Study Report (SSR)', description: 'Complete SSR for NAAC submission', lastGenerated: '2024-12-10T10:00:00Z' },
      { id: 'aqar', name: 'Annual Quality Assurance Report', description: 'Yearly AQAR report', lastGenerated: '2024-06-15T10:00:00Z' },
      { id: 'iiqa', name: 'Institutional Information for Quality Assessment', description: 'IIQA preliminary submission' },
      { id: 'faculty_summary', name: 'Faculty Summary Report', description: 'Complete faculty statistics' },
      { id: 'research_output', name: 'Research Output Report', description: 'Publications, patents, and projects' },
      { id: 'infrastructure_audit', name: 'Infrastructure Audit Report', description: 'Physical and IT infrastructure status' },
      { id: 'placement_report', name: 'Placement & Outcomes Report', description: 'Student placement and progression data' }
    ];
  }
};

export default mockApi;
