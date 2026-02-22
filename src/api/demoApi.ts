// Demo API - Mock implementation for Darpan AI
// This simulates backend responses for frontend development

import type { 
  User, 
  Institution, 
  Task, 
  Notification, 
  Document,
  Criterion,
  MetricData,
  MetricNarrative,
  DVVDeviation,
  AQARReport,
  SSRVersion,
  CGPASimulation,
  EligibilityCheck,
  HelpContent
} from '@/types';

// Mock delay to simulate network
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Demo Users
const demoUsers: User[] = [
  {
    id: '1',
    institution_id: 'inst-1',
    name: 'Dr. Rajesh Kumar',
    email: 'principal@college.edu.in',
    role: 'principal',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=principal',
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    institution_id: 'inst-1',
    name: 'Prof. Priya Sharma',
    email: 'iqac@college.edu.in',
    role: 'iqac_coordinator',
    criterion_assigned: [1, 2, 3, 4, 5, 6, 7],
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=iqac',
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: '3',
    institution_id: 'inst-1',
    name: 'Dr. Amit Patel',
    email: 'hod.cse@college.edu.in',
    role: 'hod',
    criterion_assigned: [2],
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hod1',
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: '4',
    institution_id: 'inst-1',
    name: 'Ms. Sunita Verma',
    email: 'accountant@college.edu.in',
    role: 'accountant',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=accountant',
    created_at: '2024-01-15T10:00:00Z'
  }
];

// Demo Institution
const demoInstitution: Institution = {
  id: 'inst-1',
  name: 'St. Xavier\'s College of Engineering',
  aishe_code: 'C-67789',
  type: 'affiliated',
  ugc_2f: true,
  ugc_12b: true,
  parent_university: 'Mumbai University',
  state: 'Maharashtra',
  district: 'Mumbai',
  city: 'Mumbai',
  year_established: 1995,
  current_cycle: 2,
  principal_name: 'Dr. Rajesh Kumar',
  principal_email: 'principal@college.edu.in',
  principal_phone: '+91-9876543210',
  iqac_coordinator_name: 'Prof. Priya Sharma',
  iqac_coordinator_email: 'iqac@college.edu.in',
  created_at: '2024-01-15T10:00:00Z'
};

// Demo Criterion Progress
const demoCriterionProgress = [
  { criterionId: 1, name: 'Curricular Aspects', weightage: 100, currentScore: 90, maxScore: 100, percentage: 90, metricsCompleted: 12, totalMetrics: 13 },
  { criterionId: 2, name: 'Teaching-Learning & Evaluation', weightage: 350, currentScore: 280, maxScore: 350, percentage: 80, metricsCompleted: 28, totalMetrics: 35 },
  { criterionId: 3, name: 'Research, Innovations & Extension', weightage: 120, currentScore: 98, maxScore: 120, percentage: 82, metricsCompleted: 14, totalMetrics: 17 },
  { criterionId: 4, name: 'Infrastructure & Learning Resources', weightage: 100, currentScore: 75, maxScore: 100, percentage: 75, metricsCompleted: 10, totalMetrics: 13 },
  { criterionId: 5, name: 'Student Support & Progression', weightage: 130, currentScore: 105, maxScore: 130, percentage: 81, metricsCompleted: 12, totalMetrics: 15 },
  { criterionId: 6, name: 'Governance, Leadership & Management', weightage: 100, currentScore: 85, maxScore: 100, percentage: 85, metricsCompleted: 11, totalMetrics: 13 },
  { criterionId: 7, name: 'Institutional Values & Best Practices', weightage: 100, currentScore: 88, maxScore: 100, percentage: 88, metricsCompleted: 9, totalMetrics: 11 }
];

// Demo CGPA Simulation
const demoCGPASimulation: CGPASimulation = {
  projectedCGPA: 3.67,
  projectedGrade: 'A+',
  targetGrade: 'A++',
  pointsToTarget: 0.09,
  criterionBreakdown: demoCriterionProgress,
  recommendations: [
    'To improve from A+ to A++, focus on:',
    '1. Criterion 4 — Add at least 2 smart classrooms (KI 4.3)',
    '2. Criterion 2 — Improve Ph.D. percentage from 60% to 70%',
    '3. Criterion 3 — Register 2 more patents or publish 5 more Scopus papers'
  ]
};

// Demo Tasks
const demoTasks: Task[] = [
  {
    id: 'task-1',
    institution_id: 'inst-1',
    title: 'Fill Metric 2.4.1 (Faculty Count)',
    description: 'Update faculty count data for academic year 2023-24',
    assigned_to: '3',
    assigned_to_name: 'Dr. Amit Patel',
    assigned_by: '2',
    criterion_id: 2,
    metric_id: '2.4.1',
    due_date: '2024-12-25T23:59:59Z',
    status: 'pending',
    priority: 'high',
    created_at: '2024-12-20T10:00:00Z'
  },
  {
    id: 'task-2',
    institution_id: 'inst-1',
    title: 'Upload Research Publications 2019-24',
    description: 'Compile and upload all research publications for the last 5 years',
    assigned_to: '3',
    assigned_to_name: 'Dr. Amit Patel',
    assigned_by: '2',
    criterion_id: 3,
    metric_id: '3.3.1',
    due_date: '2024-12-28T23:59:59Z',
    status: 'in_progress',
    priority: 'high',
    created_at: '2024-12-18T10:00:00Z'
  },
  {
    id: 'task-3',
    institution_id: 'inst-1',
    title: 'Approve Criterion 5 Narrative (AI Draft Ready)',
    description: 'Review and approve the AI-generated narrative for Criterion 5',
    assigned_to: '2',
    assigned_to_name: 'Prof. Priya Sharma',
    assigned_by: '1',
    criterion_id: 5,
    due_date: '2024-12-30T23:59:59Z',
    status: 'pending',
    priority: 'medium',
    created_at: '2024-12-19T10:00:00Z'
  },
  {
    id: 'task-4',
    institution_id: 'inst-1',
    title: 'Upload Audited Financial Statements',
    description: 'Upload audited financial statements for 2022-23 and 2023-24',
    assigned_to: '4',
    assigned_to_name: 'Ms. Sunita Verma',
    assigned_by: '2',
    criterion_id: 6,
    metric_id: '6.4.1',
    due_date: '2024-12-22T23:59:59Z',
    status: 'overdue',
    priority: 'high',
    created_at: '2024-12-15T10:00:00Z'
  }
];

// Demo Documents
const demoDocuments: Document[] = [
  {
    id: 'doc-1',
    institution_id: 'inst-1',
    file_name: 'Affiliation_Letter_2024.pdf',
    file_path: '/documents/affiliation_2024.pdf',
    file_type: 'application/pdf',
    file_size: 2450000,
    metric_tags: ['profile'],
    expiry_date: '2025-03-31',
    status: 'valid',
    uploaded_by: '2',
    uploaded_by_name: 'Prof. Priya Sharma',
    uploaded_at: '2024-01-20T10:00:00Z'
  },
  {
    id: 'doc-2',
    institution_id: 'inst-1',
    file_name: 'AISHE_Certificate.pdf',
    file_path: '/documents/aishe_cert.pdf',
    file_type: 'application/pdf',
    file_size: 1200000,
    metric_tags: ['iiqa'],
    status: 'valid',
    uploaded_by: '2',
    uploaded_by_name: 'Prof. Priya Sharma',
    uploaded_at: '2024-01-20T10:00:00Z'
  },
  {
    id: 'doc-3',
    institution_id: 'inst-1',
    file_name: 'UGC_2f_Certificate.pdf',
    file_path: '/documents/ugc_2f.pdf',
    file_type: 'application/pdf',
    file_size: 1800000,
    metric_tags: ['iiqa'],
    status: 'valid',
    uploaded_by: '2',
    uploaded_by_name: 'Prof. Priya Sharma',
    uploaded_at: '2024-01-20T10:00:00Z'
  },
  {
    id: 'doc-4',
    institution_id: 'inst-1',
    file_name: 'AICTE_Approval_2023-24.pdf',
    file_path: '/documents/aicte_2023.pdf',
    file_type: 'application/pdf',
    file_size: 3200000,
    metric_tags: ['profile'],
    expiry_date: '2024-06-30',
    status: 'expiring_soon',
    uploaded_by: '2',
    uploaded_by_name: 'Prof. Priya Sharma',
    uploaded_at: '2024-01-20T10:00:00Z'
  },
  {
    id: 'doc-5',
    institution_id: 'inst-1',
    file_name: 'Research_Publications_2023.pdf',
    file_path: '/documents/research_2023.pdf',
    file_type: 'application/pdf',
    file_size: 5600000,
    metric_tags: ['3.3.1'],
    status: 'valid',
    uploaded_by: '3',
    uploaded_by_name: 'Dr. Amit Patel',
    uploaded_at: '2024-02-15T10:00:00Z'
  }
];

// Demo Notifications
const demoNotifications: Notification[] = [
  {
    id: 'notif-1',
    institution_id: 'inst-1',
    user_id: '2',
    title: 'AI has drafted Criterion 3 narrative',
    message: 'The AI has completed drafting the narrative for Criterion 3. Please review and approve.',
    type: 'info',
    read: false,
    created_at: '2024-12-21T10:00:00Z'
  },
  {
    id: 'notif-2',
    institution_id: 'inst-1',
    user_id: '2',
    title: '4 documents expire this year',
    message: 'Please check the document vault. Some documents need re-uploading before expiry.',
    type: 'warning',
    read: false,
    created_at: '2024-12-20T10:00:00Z'
  },
  {
    id: 'notif-3',
    institution_id: 'inst-1',
    user_id: '2',
    title: 'DVV window opens in 30 days',
    message: 'Prepare for the DVV deviation response window. Ensure all data is accurate.',
    type: 'info',
    read: true,
    created_at: '2024-12-19T10:00:00Z'
  }
];

// Demo DVV Deviations
const demoDVVDeviations: DVVDeviation[] = [
  {
    id: 'dvv-1',
    institution_id: 'inst-1',
    metric_id: '2.4.2',
    metric_name: 'Percentage of teachers with Ph.D.',
    naac_deviation_text: 'You claimed 60% Ph.D. — NAAC verified 52%. Deviation: 13.3%',
    naac_verified_value: '52%',
    institution_original_value: '60%',
    ai_response_draft: 'We respectfully submit that the correct count of faculty with Ph.D. is 42, as per the attached certificates. We note that 6 faculty members completed their Ph.D. in late 2023-24 and the submission date may have caused the discrepancy. Attached: Updated Ph.D. certificates with registration numbers...',
    final_response: '',
    status: 'pending',
    deadline: '2024-12-30T23:59:59Z'
  },
  {
    id: 'dvv-2',
    institution_id: 'inst-1',
    metric_id: '3.3.1',
    metric_name: 'Research Papers per Teacher',
    naac_deviation_text: 'Claimed 45 papers, NAAC verified 38 papers in Scopus/WoS',
    naac_verified_value: '38',
    institution_original_value: '45',
    ai_response_draft: 'We acknowledge the discrepancy and have re-verified our records. The attached document contains the corrected list of 38 research papers published in Scopus/WoS indexed journals during the assessment period...',
    final_response: '',
    status: 'responded',
    deadline: '2024-12-28T23:59:59Z'
  }
];

// Demo AQAR Reports
const demoAQARReports: AQARReport[] = [
  {
    id: 'aqar-1',
    institution_id: 'inst-1',
    academic_year: '2023-24',
    data: { completion_percentage: 100 },
    submitted_to_naac: true,
    submitted_at: '2024-06-15T10:00:00Z'
  },
  {
    id: 'aqar-2',
    institution_id: 'inst-1',
    academic_year: '2022-23',
    data: { completion_percentage: 100 },
    submitted_to_naac: true,
    submitted_at: '2023-06-20T10:00:00Z'
  },
  {
    id: 'aqar-3',
    institution_id: 'inst-1',
    academic_year: '2021-22',
    data: { completion_percentage: 100 },
    submitted_to_naac: true,
    submitted_at: '2022-06-18T10:00:00Z'
  }
];

// Demo SSR Versions
const demoSSRVersions: SSRVersion[] = [
  {
    id: 'ssr-1',
    institution_id: 'inst-1',
    version_number: 1,
    generated_at: '2024-12-01T10:00:00Z',
    cgpa_at_generation: 3.45,
    grade_at_generation: 'A',
    status: 'draft',
    generated_by: '2'
  },
  {
    id: 'ssr-2',
    institution_id: 'inst-1',
    version_number: 2,
    generated_at: '2024-12-10T10:00:00Z',
    cgpa_at_generation: 3.62,
    grade_at_generation: 'A+',
    status: 'final',
    generated_by: '2'
  }
];

// Demo Eligibility Check
const demoEligibilityCheck: EligibilityCheck = {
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

// Demo Criteria with Key Indicators and Metrics
export const demoCriteria: Criterion[] = [
  {
    id: 1,
    name: 'Curricular Aspects',
    weightage: 100,
    keyIndicators: [
      {
        id: '1.1',
        name: 'Curriculum Design and Development',
        criterionId: 1,
        metrics: [
          { id: '1.1.1', name: 'Curriculum Planning', description: 'Percentage of new courses introduced in the last 5 years', type: 'quantitative', maxScore: 10, keyIndicatorId: '1.1', evidenceRequired: ['Course approval documents', 'Academic council minutes'] },
          { id: '1.1.2', name: 'NEP 2020 Implementation', description: 'Status of NEP 2020 implementation', type: 'qualitative', maxScore: 20, keyIndicatorId: '1.1', evidenceRequired: ['NEP implementation report'] }
        ]
      },
      {
        id: '1.2',
        name: 'Academic Flexibility',
        criterionId: 1,
        metrics: [
          { id: '1.2.1', name: 'Elective Options', description: 'Percentage of elective courses offered', type: 'quantitative', maxScore: 10, keyIndicatorId: '1.2', evidenceRequired: ['Course catalog', 'Timetables'] }
        ]
      }
    ]
  },
  {
    id: 2,
    name: 'Teaching-Learning and Evaluation',
    weightage: 350,
    keyIndicators: [
      {
        id: '2.1',
        name: 'Student Enrollment and Profile',
        criterionId: 2,
        metrics: [
          { id: '2.1.1', name: 'Enrollment Ratio', description: 'Student enrollment ratio over 5 years', type: 'quantitative', maxScore: 10, keyIndicatorId: '2.1', evidenceRequired: ['Admission records'] }
        ]
      },
      {
        id: '2.4',
        name: 'Teacher Profile and Quality',
        criterionId: 2,
        metrics: [
          { id: '2.4.1', name: 'Faculty against Sanctioned Posts', description: 'Average percentage of full-time teachers against sanctioned posts', type: 'quantitative', maxScore: 20, keyIndicatorId: '2.4', formula: '(filled_posts / sanctioned_posts) * 100', evidenceRequired: ['Sanctioned post notification', 'Appointment orders', 'Salary registers'] },
          { id: '2.4.2', name: 'Teachers with Ph.D.', description: 'Percentage of teachers with Ph.D.', type: 'quantitative', maxScore: 20, keyIndicatorId: '2.4', formula: '(phd_teachers / total_teachers) * 100', evidenceRequired: ['Ph.D. certificates', 'Faculty profile'] }
        ]
      },
      {
        id: '2.5',
        name: 'Evaluation Process and Reforms',
        criterionId: 2,
        metrics: [
          { id: '2.5.1', name: 'Mechanism of Internal Assessment', description: 'Describe the mechanism of internal assessment', type: 'qualitative', maxScore: 20, keyIndicatorId: '2.5', evidenceRequired: ['Examination manual', 'Assessment records'] }
        ]
      }
    ]
  },
  {
    id: 3,
    name: 'Research, Innovations and Extension',
    weightage: 120,
    keyIndicators: [
      {
        id: '3.1',
        name: 'Resource Mobilization for Research',
        criterionId: 3,
        metrics: [
          { id: '3.1.1', name: 'Research Funding', description: 'Grants received for research', type: 'quantitative', maxScore: 10, keyIndicatorId: '3.1', evidenceRequired: ['Funding letters', 'Utilization certificates'] }
        ]
      },
      {
        id: '3.3',
        name: 'Research Publications and Awards',
        criterionId: 3,
        metrics: [
          { id: '3.3.1', name: 'Papers per Teacher', description: 'Number of research papers per teacher in Scopus/WoS', type: 'quantitative', maxScore: 10, keyIndicatorId: '3.3', formula: 'total_papers / total_teachers', evidenceRequired: ['Publication list', 'Scopus/WoS certificates'] }
        ]
      }
    ]
  },
  {
    id: 4,
    name: 'Infrastructure and Learning Resources',
    weightage: 100,
    keyIndicators: [
      {
        id: '4.1',
        name: 'Physical Facilities',
        criterionId: 4,
        metrics: [
          { id: '4.1.1', name: 'Classroom Infrastructure', description: 'Adequacy of classroom infrastructure', type: 'quantitative', maxScore: 10, keyIndicatorId: '4.1', evidenceRequired: ['Infrastructure audit report'] }
        ]
      },
      {
        id: '4.3',
        name: 'IT Infrastructure',
        criterionId: 4,
        metrics: [
          { id: '4.3.1', name: 'Smart Classrooms', description: 'Number of smart classrooms', type: 'quantitative', maxScore: 10, keyIndicatorId: '4.3', evidenceRequired: ['IT infrastructure report'] }
        ]
      }
    ]
  },
  {
    id: 5,
    name: 'Student Support and Progression',
    weightage: 130,
    keyIndicators: [
      {
        id: '5.1',
        name: 'Student Support',
        criterionId: 5,
        metrics: [
          { id: '5.1.1', name: 'Scholarship Beneficiaries', description: 'Students benefiting from scholarships', type: 'quantitative', maxScore: 10, keyIndicatorId: '5.1', formula: '(scholarship_students / total_students) * 100', evidenceRequired: ['Scholarship records'] }
        ]
      },
      {
        id: '5.2',
        name: 'Student Progression',
        criterionId: 5,
        metrics: [
          { id: '5.2.1', name: 'Placement Rate', description: 'Percentage of students placed', type: 'quantitative', maxScore: 15, keyIndicatorId: '5.2', evidenceRequired: ['Placement records'] }
        ]
      }
    ]
  },
  {
    id: 6,
    name: 'Governance, Leadership and Management',
    weightage: 100,
    keyIndicators: [
      {
        id: '6.1',
        name: 'Institutional Vision and Leadership',
        criterionId: 6,
        metrics: [
          { id: '6.1.1', name: 'Vision Mission Implementation', description: 'Implementation of vision and mission', type: 'qualitative', maxScore: 10, keyIndicatorId: '6.1', evidenceRequired: ['Strategic plan'] }
        ]
      },
      {
        id: '6.4',
        name: 'Financial Management',
        criterionId: 6,
        metrics: [
          { id: '6.4.1', name: 'Audit Compliance', description: 'Timely audit of accounts', type: 'quantitative', maxScore: 10, keyIndicatorId: '6.4', evidenceRequired: ['Audit reports'] }
        ]
      }
    ]
  },
  {
    id: 7,
    name: 'Institutional Values and Best Practices',
    weightage: 100,
    keyIndicators: [
      {
        id: '7.1',
        name: 'Institutional Values and Social Responsibilities',
        criterionId: 7,
        metrics: [
          { id: '7.1.1', name: 'Gender Equity', description: 'Gender equity initiatives', type: 'quantitative', maxScore: 10, keyIndicatorId: '7.1', evidenceRequired: ['Gender audit report'] }
        ]
      },
      {
        id: '7.2',
        name: 'Best Practices',
        criterionId: 7,
        metrics: [
          { id: '7.2.1', name: 'Best Practice 1', description: 'Description of best practice', type: 'qualitative', maxScore: 20, keyIndicatorId: '7.2', evidenceRequired: ['Best practice document'] }
        ]
      }
    ]
  }
];

// Help Content
export const helpContent: Record<string, HelpContent> = {
  dashboard: {
    title: 'Dashboard Overview',
    description: 'The dashboard provides a comprehensive view of your NAAC accreditation progress.',
    steps: [
      'View your projected CGPA and grade',
      'Monitor completion percentage for each criterion',
      'Track upcoming deadlines and tasks',
      'Access quick actions for common operations'
    ],
    tips: [
      'Regularly check the CGPA simulator to track progress',
      'Complete high-weightage criteria first',
      'Keep documents ready before the DVV window opens'
    ]
  },
  criteria: {
    title: 'Criteria Data Entry',
    description: 'Enter data for each of the 7 NAAC criteria. Each criterion contains multiple Key Indicators and Metrics.',
    steps: [
      'Select a criterion from the sidebar',
      'Navigate through Key Indicators using tabs',
      'Fill quantitative metrics with accurate data',
      'Review and approve AI-generated qualitative narratives',
      'Upload supporting evidence for each metric'
    ],
    tips: [
      'Use the 5-year data view for consistency',
      'Upload documents immediately after entering data',
      'Save drafts frequently'
    ]
  },
  documents: {
    title: 'Document Vault',
    description: 'Store and manage all supporting documents for your NAAC application.',
    steps: [
      'Upload documents using drag-and-drop or file picker',
      'AI will auto-tag documents to relevant metrics',
      'Review and confirm auto-generated tags',
      'Monitor document expiry dates',
      'Download the evidence gap report'
    ],
    tips: [
      'Keep file sizes under 25MB',
      'Use descriptive file names',
      'Regularly check for expiring documents'
    ]
  },
  score_simulator: {
    title: 'CGPA Score Simulator',
    description: 'Simulate your projected CGPA and explore what-if scenarios.',
    steps: [
      'View current projected CGPA and grade',
      'Analyze criterion-wise breakdown',
      'Use the what-if scenario builder',
      'Follow AI recommendations to improve grade'
    ],
    tips: [
      'Focus on high-weightage criteria first',
      'Small improvements in Criterion 2 can significantly impact CGPA',
      'Regularly update data for accurate projections'
    ]
  },
  ssr: {
    title: 'SSR Generation',
    description: 'Generate your Self Study Report (SSR) for NAAC submission.',
    steps: [
      'Review AI-generated Executive Summary',
      'Verify College Profile data',
      'Review each criterion\'s QnM and QlM content',
      'Generate final SSR PDF',
      'Download data templates ZIP file'
    ],
    tips: [
      'Ensure all narratives are approved before generation',
      'Check PDF formatting before submission',
      'Keep SSR under 200 pages'
    ]
  },
  dvv: {
    title: 'DVV Response',
    description: 'Respond to NAAC Data Validation and Verification (DVV) deviations.',
    steps: [
      'Upload the NAAC deviation report PDF',
      'Review each deviation carefully',
      'Use AI to draft responses',
      'Upload additional evidence if needed',
      'Submit responses before the deadline'
    ],
    tips: [
      'Respond within 7 days of receiving the report',
      'Provide clear explanations with evidence',
      'Keep responses formal and factual'
    ]
  },
  aqar: {
    title: 'AQAR Generator',
    description: 'Generate Annual Quality Assurance Reports (AQAR) for each academic year.',
    steps: [
      'Select the academic year',
      'Review auto-populated data',
      'Fill any remaining fields',
      'Generate and download AQAR PDF',
      'Submit to NAAC portal'
    ],
    tips: [
      'AQARs are required annually for Cycle 2 onwards',
      'Most data is auto-populated from existing records',
      'Submit before the deadline to avoid penalties'
    ]
  },
  tasks: {
    title: 'Task Management',
    description: 'Manage and track tasks assigned to team members.',
    steps: [
      'View tasks assigned to you',
      'Update task status as you progress',
      'Add comments or notes to tasks',
      'Mark tasks as complete when done'
    ],
    tips: [
      'Prioritize high-priority tasks',
      'Update task status regularly',
      'Communicate with your team for blocked tasks'
    ]
  },
  iqac: {
    title: 'IQAC Management',
    description: 'Manage Internal Quality Assurance Cell activities, members, and AQAR submissions.',
    steps: [
      'View IQAC committee composition and member details',
      'Track quality enhancement initiatives progress',
      'Monitor AQAR submission history and scores',
      'Schedule and manage IQAC meetings',
      'Generate quality assurance reports'
    ],
    tips: [
      'Ensure IQAC meets at least 4 times per year',
      'Maintain proper minutes of all meetings',
      'Track action items from each meeting'
    ]
  },
  faculty: {
    title: 'Faculty Profiles',
    description: 'Manage faculty information, qualifications, research output, and contributions.',
    steps: [
      'View complete faculty directory with filters',
      'Track qualifications and specialization areas',
      'Monitor research publications and patents',
      'Analyze department-wise faculty distribution',
      'Export faculty reports for accreditation'
    ],
    tips: [
      'Keep faculty profiles updated regularly',
      'Track Ph.D. completion progress',
      'Monitor research output per faculty'
    ]
  },
  feedback: {
    title: 'Feedback Management',
    description: 'Collect and analyze feedback from students, faculty, alumni, and employers.',
    steps: [
      'Create and manage feedback surveys',
      'Track response rates and participation',
      'Analyze feedback by criterion and department',
      'Generate insights and action items',
      'Download comprehensive feedback reports'
    ],
    tips: [
      'Ensure anonymous feedback collection',
      'Aim for at least 70% response rate',
      'Act on feedback within one semester'
    ]
  },
  research: {
    title: 'Research & Publications',
    description: 'Track faculty research output, funded projects, patents, and scholarly activities.',
    steps: [
      'View all publications with citation metrics',
      'Track funded research projects and grants',
      'Monitor patents and IPR filings',
      'Analyze department-wise research output',
      'Generate research reports for NAAC'
    ],
    tips: [
      'Focus on UGC-approved journals',
      'Track impact factors of publications',
      'Maintain proper documentation of grants'
    ]
  },
  infrastructure: {
    title: 'Infrastructure Audit',
    description: 'Monitor physical infrastructure, facilities, IT assets, and library resources.',
    steps: [
      'Track all physical facilities and their condition',
      'Monitor IT assets and equipment status',
      'Manage library resources and subscriptions',
      'Schedule regular infrastructure inspections',
      'Upload compliance documents'
    ],
    tips: [
      'Conduct inspections at least twice yearly',
      'Maintain asset registers updated',
      'Track IT equipment lifecycle'
    ]
  }
};

// API Functions
export const demoApi = {
  // Auth
  login: async (email: string): Promise<{ user: User; token: string }> => {
    await delay(800);
    const user = demoUsers.find(u => u.email === email);
    if (!user) throw new Error('Invalid credentials');
    return { user, token: 'demo-token-' + Date.now() };
  },

  register: async (): Promise<{ institution: Institution; user: User }> => {
    await delay(1000);
    return { institution: demoInstitution, user: demoUsers[0] };
  },

  // Institution
  getInstitution: async (): Promise<Institution> => {
    await delay(500);
    return demoInstitution;
  },

  updateInstitution: async (): Promise<Institution> => {
    await delay(600);
    return demoInstitution;
  },

  checkEligibility: async (): Promise<EligibilityCheck> => {
    await delay(800);
    return demoEligibilityCheck;
  },

  // Dashboard
  getDashboardData: async () => {
    await delay(700);
    return {
      criterionProgress: demoCriterionProgress,
      cgpaSimulation: demoCGPASimulation,
      ssrCompletionPercentage: 78,
      submissionWindow: { date: '2025-11-15', daysAway: 147 }
    };
  },

  // Criteria
  getCriteria: async (): Promise<Criterion[]> => {
    await delay(600);
    return demoCriteria;
  },

  getCriterionMetrics: async (criterionId: number): Promise<any[]> => {
    await delay(500);
    const criterion = demoCriteria.find(c => c.id === criterionId);
    return criterion?.keyIndicators.flatMap(ki => ki.metrics) || [];
  },

  // Metrics
  getMetricData: async (): Promise<MetricData | null> => {
    await delay(400);
    return {
      id: 'md-metric',
      institution_id: 'inst-1',
      metric_id: '2.4.1',
      academic_year: '2023-24',
      value: { value: 85 },
      calculated_score: 17,
      max_score: 20,
      last_updated: new Date().toISOString(),
      updated_by: '2'
    };
  },

  updateMetricData: async (metricId: string, data: any): Promise<MetricData> => {
    await delay(600);
    return {
      id: `md-${metricId}`,
      institution_id: 'inst-1',
      metric_id: metricId,
      academic_year: data.academic_year,
      value: data.value,
      calculated_score: data.calculated_score,
      max_score: data.max_score,
      last_updated: new Date().toISOString(),
      updated_by: '2'
    };
  },

  // Narratives
  getNarrative: async (): Promise<MetricNarrative | null> => {
    await delay(500);
    return {
      id: 'nar-metric',
      institution_id: 'inst-1',
      metric_id: '2.5.1',
      ai_draft: 'The institution has established a robust and transparent internal assessment mechanism...',
      final_text: '',
      word_count: 1247,
      status: 'ai_draft',
      ai_model_used: 'Gemini 1.5 Flash',
      version: 1
    };
  },

  generateNarrative: async (metricId: string): Promise<MetricNarrative> => {
    await delay(2000);
    return {
      id: `nar-${metricId}`,
      institution_id: 'inst-1',
      metric_id: metricId,
      ai_draft: 'The institution has established a comprehensive internal assessment mechanism...',
      final_text: '',
      word_count: 1350,
      status: 'ai_draft',
      ai_model_used: 'Gemini 1.5 Pro',
      version: 1
    };
  },

  approveNarrative: async (): Promise<MetricNarrative> => {
    await delay(500);
    return {
      id: 'nar-approved',
      institution_id: 'inst-1',
      metric_id: '2.5.1',
      ai_draft: '',
      final_text: 'Approved narrative text...',
      word_count: 1350,
      status: 'approved',
      ai_model_used: 'Gemini 1.5 Pro',
      approved_by: '2',
      approved_at: new Date().toISOString(),
      version: 1
    };
  },

  // Documents
  getDocuments: async (): Promise<Document[]> => {
    await delay(600);
    return demoDocuments;
  },

  uploadDocument: async (file: File, metricTags: string[]): Promise<Document> => {
    await delay(1500);
    return {
      id: `doc-${Date.now()}`,
      institution_id: 'inst-1',
      file_name: file.name,
      file_path: `/documents/${file.name}`,
      file_type: file.type,
      file_size: file.size,
      metric_tags: metricTags,
      status: 'valid',
      uploaded_by: '2',
      uploaded_by_name: 'Prof. Priya Sharma',
      uploaded_at: new Date().toISOString()
    };
  },

  deleteDocument: async (): Promise<void> => {
    await delay(400);
  },

  getEvidenceGaps: async (): Promise<number> => {
    await delay(500);
    return 12;
  },

  // Tasks
  getTasks: async (): Promise<Task[]> => {
    await delay(500);
    return demoTasks;
  },

  createTask: async (task: Partial<Task>): Promise<Task> => {
    await delay(600);
    return {
      id: `task-${Date.now()}`,
      institution_id: 'inst-1',
      title: task.title || '',
      description: task.description || '',
      assigned_to: task.assigned_to || '',
      assigned_by: task.assigned_by || '',
      due_date: task.due_date || '',
      status: 'pending',
      priority: task.priority || 'medium',
      created_at: new Date().toISOString()
    };
  },

  updateTask: async (taskId: string, updates: Partial<Task>): Promise<Task> => {
    await delay(400);
    const task = demoTasks.find(t => t.id === taskId);
    return { ...task!, ...updates };
  },

  // Notifications
  getNotifications: async (): Promise<Notification[]> => {
    await delay(400);
    return demoNotifications;
  },

  markNotificationRead: async (): Promise<void> => {
    await delay(300);
  },

  // DVV
  getDVVDeviations: async (): Promise<DVVDeviation[]> => {
    await delay(600);
    return demoDVVDeviations;
  },

  uploadDVVReport: async (): Promise<DVVDeviation[]> => {
    await delay(2000);
    return demoDVVDeviations;
  },

  respondToDeviation: async (deviationId: string, response: string): Promise<DVVDeviation> => {
    await delay(600);
    const deviation = demoDVVDeviations.find(d => d.id === deviationId);
    return { ...deviation!, final_response: response, status: 'responded' };
  },

  generateDVVResponse: async (): Promise<string> => {
    await delay(1500);
    return 'AI-generated response draft for the deviation...';
  },

  // AQAR
  getAQARReports: async (): Promise<AQARReport[]> => {
    await delay(500);
    return demoAQARReports;
  },

  generateAQAR: async (_institutionId: string, year: string): Promise<AQARReport> => {
    await delay(2000);
    return {
      id: `aqar-${year}`,
      institution_id: 'inst-1',
      academic_year: year,
      data: { completion_percentage: 78 },
      submitted_to_naac: false
    };
  },

  // SSR
  getSSRVersions: async (): Promise<SSRVersion[]> => {
    await delay(500);
    return demoSSRVersions;
  },

  generateSSR: async (): Promise<SSRVersion> => {
    await delay(3000);
    return {
      id: `ssr-${Date.now()}`,
      institution_id: 'inst-1',
      version_number: 3,
      generated_at: new Date().toISOString(),
      cgpa_at_generation: 3.67,
      grade_at_generation: 'A+',
      status: 'draft',
      generated_by: '2'
    };
  },

  // AI Features
  generateSWOC: async (): Promise<{ strengths: string[]; weaknesses: string[]; opportunities: string[]; challenges: string[] }> => {
    await delay(2000);
    return {
      strengths: ['Experienced faculty', 'Good infrastructure', 'Strong industry connections'],
      weaknesses: ['Limited research output', 'Low Ph.D. percentage'],
      opportunities: ['NEP 2020 implementation', 'Industry collaborations'],
      challenges: ['Funding constraints', 'Student retention']
    };
  },

  generateExecutiveSummary: async (): Promise<string> => {
    await delay(2500);
    return 'AI-generated executive summary for the SSR...';
  },

  // Peer Team Prep
  getMockQuestions: async (): Promise<string[]> => {
    await delay(800);
    return [
      'Please elaborate on the initiatives taken by your institution to encourage interdisciplinary learning as per KI 1.3...',
      'How does your institution ensure the quality of teaching-learning processes?',
      'What measures have been taken for the professional development of faculty?'
    ];
  },

  getPhysicalChecklist: async (): Promise<{ item: string; status: 'complete' | 'partial' | 'missing' }[]> => {
    await delay(600);
    return [
      { item: 'Library readiness', status: 'complete' },
      { item: 'Lab equipment inventory', status: 'complete' },
      { item: 'Smart classroom count', status: 'partial' },
      { item: 'Signage & display boards', status: 'missing' },
      { item: 'Student feedback mechanism visible', status: 'complete' }
    ];
  }
};

export default demoApi;
