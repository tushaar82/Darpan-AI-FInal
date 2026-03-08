// API Index - Unified API exports for Darpan AI
// Combines original demoApi with comprehensive mockApi

import demoApi from './demoApi';
import mockApi from './mockApi';

// Re-export types from mockApi
export type {
  // Core types
  InstitutionType,
  AccreditationFramework,
  GradeTier,
  
  // Binary Accreditation System
  BinaryAttribute,
  BinaryKeyIndicator,
  BinaryMetric,
  
  // Enhanced Institution
  EnhancedInstitution,
  
  // CGPA & Scenario Modeling
  ScenarioModel,
  CriterionChange,
  
  // Student Outcomes
  StudentOutcome,
  PlacementDetails,
  HigherEducationDetails,
  EntrepreneurshipDetails,
  CompetitiveExamDetails,
  VerificationDocument,
  
  // Research Management
  ResearchProject,
  Publication,
  Patent,
  
  // Infrastructure
  InfrastructureAsset,
  MaintenanceRecord,
  
  // Feedback & Surveys
  FeedbackSurvey,
  SurveyQuestion,
  FeedbackResponse,
  
  // Workflow & Automation
  WorkflowTemplate,
  WorkflowStep,
  WorkflowInstance,
  WorkflowStepInstance,
  
  // IQAC
  IQACMeeting,
  ActionItem,
  
  // Audit Trail
  AuditLog,
  
  // Portal Integration
  PortalSyncStatus,
  PortalDiscrepancy,
  
  // Faculty Management
  FacultyProfile,
  Qualification,
  Certification,
  FDPEntry,
  Award,
  TeachingLoad,
  AppraisalRecord
} from './mockApi';

// Unified API object that combines both demoApi and mockApi
// This allows gradual migration from demoApi to mockApi
export const api = {
  // Auth - from demoApi
  login: demoApi.login,
  logout: mockApi.logout,
  register: demoApi.register,
  
  // Institution - prefer mockApi for enhanced features
  getInstitution: mockApi.getInstitution,
  updateInstitution: mockApi.updateInstitution,
  getInstitutionWeightages: mockApi.getInstitutionWeightages,
  switchFramework: mockApi.switchFramework,
  
  // User Management
  getUsers: mockApi.getUsers,
  createUser: mockApi.createUser,
  updateUser: mockApi.updateUser,
  deleteUser: mockApi.deleteUser,
  
  // Dual Framework Support
  getLegacyCriteria: demoApi.getCriteria,
  getBinaryAttributes: mockApi.getBinaryAttributes,
  getAttributeDetails: mockApi.getAttributeDetails,
  
  // Dashboard & Analytics
  getDashboardData: demoApi.getDashboardData,
  getDashboardSummary: mockApi.getDashboardSummary,
  getCriterionAnalytics: mockApi.getCriterionAnalytics,
  
  // CGPA Prediction & Scenario Modeling
  getCurrentCGPAProjection: mockApi.getCurrentCGPAProjection,
  getScenarioModels: mockApi.getScenarioModels,
  createScenario: mockApi.createScenario,
  runMonteCarloSimulation: mockApi.runMonteCarloSimulation,
  
  // Criteria & Metrics
  getCriteria: demoApi.getCriteria,
  getCriterionMetrics: demoApi.getCriterionMetrics,
  getMetricData: demoApi.getMetricData,
  updateMetricData: demoApi.updateMetricData,
  
  // Narratives
  getNarrative: demoApi.getNarrative,
  generateNarrative: demoApi.generateNarrative,
  approveNarrative: demoApi.approveNarrative,
  
  // Documents
  getDocuments: demoApi.getDocuments,
  uploadDocument: demoApi.uploadDocument,
  deleteDocument: demoApi.deleteDocument,
  getEvidenceGaps: demoApi.getEvidenceGaps,
  
  // Tasks
  getTasks: demoApi.getTasks,
  createTask: demoApi.createTask,
  updateTask: demoApi.updateTask,
  
  // Notifications
  getNotifications: demoApi.getNotifications,
  markNotificationRead: demoApi.markNotificationRead,
  
  // Student Outcome Monitoring
  getStudentOutcomes: mockApi.getStudentOutcomes,
  getStudentOutcomeStats: mockApi.getStudentOutcomeStats,
  createStudentOutcome: mockApi.createStudentOutcome,
  verifyOutcome: mockApi.verifyOutcome,
  triggerVerification: mockApi.triggerVerification,
  
  // Research Management
  getResearchProjects: mockApi.getResearchProjects,
  getResearchStats: mockApi.getResearchStats,
  createResearchProject: mockApi.createResearchProject,
  getPublications: mockApi.getPublications,
  getPublicationMetrics: mockApi.getPublicationMetrics,
  addPublication: mockApi.addPublication,
  verifyPublication: mockApi.verifyPublication,
  getPatents: mockApi.getPatents,
  addPatent: mockApi.addPatent,
  
  // Infrastructure Asset Management
  getInfrastructureAssets: mockApi.getInfrastructureAssets,
  getAssetDetails: mockApi.getAssetDetails,
  createAsset: mockApi.createAsset,
  updateAsset: mockApi.updateAsset,
  addMaintenanceRecord: mockApi.addMaintenanceRecord,
  getInfrastructureStats: mockApi.getInfrastructureStats,
  
  // Feedback & Survey Management
  getFeedbackSurveys: mockApi.getFeedbackSurveys,
  getSurveyDetails: mockApi.getSurveyDetails,
  createSurvey: mockApi.createSurvey,
  getSurveyResponses: mockApi.getSurveyResponses,
  getSurveyAnalytics: mockApi.getSurveyAnalytics,
  
  // IQAC Management
  getIQACMeetings: mockApi.getIQACMeetings,
  getIQACMeetingDetails: mockApi.getIQACMeetingDetails,
  createIQACMeeting: mockApi.createIQACMeeting,
  updateActionItem: mockApi.updateActionItem,
  getIQACStats: mockApi.getIQACStats,
  
  // Faculty Management
  getFacultyProfiles: mockApi.getFacultyProfiles,
  getFacultyDetails: mockApi.getFacultyDetails,
  getFacultyStats: mockApi.getFacultyStats,
  updateFacultyProfile: mockApi.updateFacultyProfile,
  addQualification: mockApi.addQualification,
  addFDPParticipation: mockApi.addFDPParticipation,
  
  // Audit Trail
  getAuditLogs: mockApi.getAuditLogs,
  getAuditStats: mockApi.getAuditStats,
  exportAuditLogs: mockApi.exportAuditLogs,
  
  // National Portal Integration
  getPortalSyncStatus: mockApi.getPortalSyncStatus,
  syncWithPortal: mockApi.syncWithPortal,
  getPortalDiscrepancies: mockApi.getPortalDiscrepancies,
  resolveDiscrepancy: mockApi.resolveDiscrepancy,
  
  // Workflow Automation
  getWorkflowTemplates: mockApi.getWorkflowTemplates,
  createWorkflowTemplate: mockApi.createWorkflowTemplate,
  triggerWorkflow: mockApi.triggerWorkflow,
  getActiveWorkflows: mockApi.getActiveWorkflows,
  
  // DVV
  getDVVDeviations: demoApi.getDVVDeviations,
  uploadDVVReport: demoApi.uploadDVVReport,
  respondToDeviation: demoApi.respondToDeviation,
  generateDVVResponse: demoApi.generateDVVResponse,
  
  // AQAR
  getAQARReports: demoApi.getAQARReports,
  generateAQAR: demoApi.generateAQAR,
  
  // SSR
  getSSRVersions: demoApi.getSSRVersions,
  generateSSR: demoApi.generateSSR,
  
  // AI Features
  generateSWOC: demoApi.generateSWOC,
  generateExecutiveSummary: demoApi.generateExecutiveSummary,
  
  // Peer Team Prep
  getMockQuestions: demoApi.getMockQuestions,
  getPhysicalChecklist: demoApi.getPhysicalChecklist,
  
  // Eligibility & Compliance
  checkEligibility: mockApi.checkEligibility,
  getComplianceStatus: mockApi.getComplianceStatus,
  
  // Reports
  generateReport: mockApi.generateReport,
  getAvailableReports: mockApi.getAvailableReports,
  
  // Help Content
  getHelpContent: async (section: string) => {
    // Import from demoApi
    const { helpContent } = await import('./demoApi');
    return helpContent[section];
  }
};

// Export individual APIs for direct access if needed
export { demoApi, mockApi };

// Default export
export default api;
