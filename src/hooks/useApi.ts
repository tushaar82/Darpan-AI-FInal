// React Query Hooks for Darpan AI API
// Comprehensive hooks for all mock API endpoints

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/api';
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
  // Extended types
  EnhancedInstitution,
  InstitutionType,
  AccreditationFramework,
  BinaryAttribute,
  ScenarioModel,
  StudentOutcome,
  ResearchProject,
  Publication,
  Patent,
  InfrastructureAsset,
  FeedbackSurvey,
  IQACMeeting,
  FacultyProfile,
  AuditLog,
  PortalSyncStatus,
  WorkflowTemplate,
  WorkflowInstance
} from '@/types';

// ============================================================================
// AUTHENTICATION HOOKS
// ============================================================================

export const useLogin = () => {
  return useMutation({
    mutationFn: ({ email }: { email: string; password?: string }) => 
      api.login(email),
  });
};

export const useLogout = () => {
  return useMutation({
    mutationFn: () => api.logout(),
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: () => api.register(),
  });
};

// ============================================================================
// INSTITUTION HOOKS
// ============================================================================

export const useInstitution = () => {
  return useQuery({
    queryKey: ['institution'],
    queryFn: () => api.getInstitution(),
  });
};

export const useUpdateInstitution = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<EnhancedInstitution>) => api.updateInstitution(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['institution'] });
    },
  });
};

export const useInstitutionWeightages = (type: InstitutionType) => {
  return useQuery({
    queryKey: ['institution', 'weightages', type],
    queryFn: () => api.getInstitutionWeightages(type),
    enabled: !!type,
  });
};

export const useSwitchFramework = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (framework: AccreditationFramework) => api.switchFramework(framework),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['institution'] });
    },
  });
};

// ============================================================================
// USER MANAGEMENT HOOKS
// ============================================================================

export const useUsers = () => {
  return useQuery({
    queryKey: ['users'],
    queryFn: () => api.getUsers(),
  });
};

export const useCreateUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (userData: Partial<User>) => api.createUser(userData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, data }: { userId: string; data: Partial<User> }) => 
      api.updateUser(userId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (userId: string) => api.deleteUser(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
};

// ============================================================================
// DUAL FRAMEWORK SUPPORT HOOKS
// ============================================================================

export const useLegacyCriteria = (institutionType?: InstitutionType) => {
  return useQuery({
    queryKey: ['criteria', 'legacy', institutionType],
    queryFn: () => api.getLegacyCriteria(),
    enabled: !!institutionType,
  });
};

export const useBinaryAttributes = () => {
  return useQuery({
    queryKey: ['criteria', 'binary'],
    queryFn: () => api.getBinaryAttributes(),
  });
};

export const useAttributeDetails = (attributeId: number) => {
  return useQuery({
    queryKey: ['criteria', 'binary', attributeId],
    queryFn: () => api.getAttributeDetails(attributeId),
    enabled: !!attributeId,
  });
};

// ============================================================================
// DASHBOARD HOOKS
// ============================================================================

export const useDashboardData = () => {
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: () => api.getDashboardData(),
  });
};

export const useDashboardSummary = () => {
  return useQuery({
    queryKey: ['dashboard', 'summary'],
    queryFn: () => api.getDashboardSummary(),
  });
};

export const useCriterionAnalytics = (criterionId: number) => {
  return useQuery({
    queryKey: ['criteria', criterionId, 'analytics'],
    queryFn: () => api.getCriterionAnalytics(criterionId),
    enabled: !!criterionId,
  });
};

// ============================================================================
// CGPA PREDICTION & SCENARIO MODELING HOOKS
// ============================================================================

export const useCGPAProjection = () => {
  return useQuery({
    queryKey: ['cgpa', 'projection'],
    queryFn: () => api.getCurrentCGPAProjection(),
  });
};

export const useScenarioModels = () => {
  return useQuery({
    queryKey: ['cgpa', 'scenarios'],
    queryFn: () => api.getScenarioModels(),
  });
};

export const useCreateScenario = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (scenario: Partial<ScenarioModel>) => api.createScenario(scenario),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cgpa', 'scenarios'] });
    },
  });
};

export const useMonteCarloSimulation = () => {
  return useMutation({
    mutationFn: (iterations?: number) => api.runMonteCarloSimulation(iterations),
  });
};

// ============================================================================
// CRITERIA & METRICS HOOKS
// ============================================================================

export const useCriteria = () => {
  return useQuery({
    queryKey: ['criteria'],
    queryFn: () => api.getCriteria(),
  });
};

export const useCriterionMetrics = (criterionId: number) => {
  return useQuery({
    queryKey: ['criteria', criterionId, 'metrics'],
    queryFn: () => api.getCriterionMetrics(criterionId),
    enabled: !!criterionId,
  });
};

export const useMetricData = (metricId?: string) => {
  return useQuery({
    queryKey: ['metrics', metricId, 'data'],
    queryFn: () => api.getMetricData(),
    enabled: !!metricId,
  });
};

export const useUpdateMetricData = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ metricId, data }: { metricId: string; data: any }) => 
      api.updateMetricData(metricId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['metrics', variables.metricId] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
};

// ============================================================================
// NARRATIVE HOOKS
// ============================================================================

export const useNarrative = (metricId?: string) => {
  return useQuery({
    queryKey: ['narratives', metricId],
    queryFn: () => api.getNarrative(),
    enabled: !!metricId,
  });
};

export const useGenerateNarrative = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (metricId: string) => api.generateNarrative(metricId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['narratives'] });
    },
  });
};

export const useApproveNarrative = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (narrativeId: string) => api.approveNarrative(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['narratives'] });
    },
  });
};

// ============================================================================
// DOCUMENT HOOKS
// ============================================================================

export const useDocuments = () => {
  return useQuery({
    queryKey: ['documents'],
    queryFn: () => api.getDocuments(),
  });
};

export const useUploadDocument = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ file, metricTags }: { file: File; metricTags: string[] }) => 
      api.uploadDocument(file, metricTags),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
    },
  });
};

export const useDeleteDocument = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => api.deleteDocument(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
    },
  });
};

export const useEvidenceGaps = () => {
  return useQuery({
    queryKey: ['documents', 'gaps'],
    queryFn: () => api.getEvidenceGaps(),
  });
};

// ============================================================================
// TASK HOOKS
// ============================================================================

export const useTasks = () => {
  return useQuery({
    queryKey: ['tasks'],
    queryFn: () => api.getTasks(),
  });
};

export const useCreateTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (task: Partial<Task>) => api.createTask(task),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ taskId, updates }: { taskId: string; updates: Partial<Task> }) => 
      api.updateTask(taskId, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
};

// ============================================================================
// NOTIFICATION HOOKS
// ============================================================================

export const useNotifications = () => {
  return useQuery({
    queryKey: ['notifications'],
    queryFn: () => api.getNotifications(),
  });
};

export const useMarkNotificationRead = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => api.markNotificationRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
};

// ============================================================================
// STUDENT OUTCOME HOOKS
// ============================================================================

export const useStudentOutcomes = (filters?: { type?: string; status?: string; batch?: string }) => {
  return useQuery({
    queryKey: ['outcomes', filters],
    queryFn: () => api.getStudentOutcomes(filters),
  });
};

export const useStudentOutcomeStats = () => {
  return useQuery({
    queryKey: ['outcomes', 'stats'],
    queryFn: () => api.getStudentOutcomeStats(),
  });
};

export const useCreateStudentOutcome = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (outcome: Partial<StudentOutcome>) => api.createStudentOutcome(outcome),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['outcomes'] });
    },
  });
};

export const useVerifyOutcome = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ outcomeId, verified, notes }: { outcomeId: string; verified: boolean; notes?: string }) => 
      api.verifyOutcome(outcomeId, verified, notes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['outcomes'] });
    },
  });
};

export const useTriggerVerification = () => {
  return useMutation({
    mutationFn: ({ outcomeId, method }: { outcomeId: string; method: string }) => 
      api.triggerVerification(outcomeId, method),
  });
};

// ============================================================================
// RESEARCH MANAGEMENT HOOKS
// ============================================================================

export const useResearchProjects = (filters?: { status?: string; pi?: string }) => {
  return useQuery({
    queryKey: ['research', 'projects', filters],
    queryFn: () => api.getResearchProjects(filters),
  });
};

export const useResearchStats = () => {
  return useQuery({
    queryKey: ['research', 'stats'],
    queryFn: () => api.getResearchStats(),
  });
};

export const useCreateResearchProject = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (project: Partial<ResearchProject>) => api.createResearchProject(project),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['research', 'projects'] });
    },
  });
};

export const usePublications = (filters?: { indexing?: string; year?: number; faculty?: string }) => {
  return useQuery({
    queryKey: ['research', 'publications', filters],
    queryFn: () => api.getPublications(filters),
  });
};

export const usePublicationMetrics = () => {
  return useQuery({
    queryKey: ['research', 'publications', 'metrics'],
    queryFn: () => api.getPublicationMetrics(),
  });
};

export const useAddPublication = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (pub: Partial<Publication>) => api.addPublication(pub),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['research', 'publications'] });
    },
  });
};

export const useVerifyPublication = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (pubId: string) => api.verifyPublication(pubId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['research', 'publications'] });
    },
  });
};

export const usePatents = (filters?: { status?: string; type?: string }) => {
  return useQuery({
    queryKey: ['research', 'patents', filters],
    queryFn: () => api.getPatents(filters),
  });
};

export const useAddPatent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (patent: Partial<Patent>) => api.addPatent(patent),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['research', 'patents'] });
    },
  });
};

// ============================================================================
// INFRASTRUCTURE HOOKS
// ============================================================================

export const useInfrastructureAssets = (filters?: { type?: string; condition?: string }) => {
  return useQuery({
    queryKey: ['infrastructure', 'assets', filters],
    queryFn: () => api.getInfrastructureAssets(filters),
  });
};

export const useAssetDetails = (assetId?: string) => {
  return useQuery({
    queryKey: ['infrastructure', 'assets', assetId],
    queryFn: () => api.getAssetDetails(assetId!),
    enabled: !!assetId,
  });
};

export const useCreateAsset = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (asset: Partial<InfrastructureAsset>) => api.createAsset(asset),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['infrastructure', 'assets'] });
    },
  });
};

export const useUpdateAsset = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ assetId, data }: { assetId: string; data: Partial<InfrastructureAsset> }) => 
      api.updateAsset(assetId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['infrastructure', 'assets'] });
    },
  });
};

export const useAddMaintenanceRecord = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ assetId, record }: { assetId: string; record: any }) => 
      api.addMaintenanceRecord(assetId, record),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['infrastructure', 'assets', variables.assetId] });
    },
  });
};

export const useInfrastructureStats = () => {
  return useQuery({
    queryKey: ['infrastructure', 'stats'],
    queryFn: () => api.getInfrastructureStats(),
  });
};

// ============================================================================
// FEEDBACK & SURVEY HOOKS
// ============================================================================

export const useFeedbackSurveys = (filters?: { type?: string; status?: string }) => {
  return useQuery({
    queryKey: ['feedback', 'surveys', filters],
    queryFn: () => api.getFeedbackSurveys(filters),
  });
};

export const useSurveyDetails = (surveyId?: string) => {
  return useQuery({
    queryKey: ['feedback', 'surveys', surveyId],
    queryFn: () => api.getSurveyDetails(surveyId!),
    enabled: !!surveyId,
  });
};

export const useCreateSurvey = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (survey: Partial<FeedbackSurvey>) => api.createSurvey(survey),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feedback', 'surveys'] });
    },
  });
};

export const useSurveyResponses = (surveyId?: string) => {
  return useQuery({
    queryKey: ['feedback', 'surveys', surveyId, 'responses'],
    queryFn: () => api.getSurveyResponses(surveyId!),
    enabled: !!surveyId,
  });
};

export const useSurveyAnalytics = (surveyId?: string) => {
  return useQuery({
    queryKey: ['feedback', 'surveys', surveyId, 'analytics'],
    queryFn: () => api.getSurveyAnalytics(surveyId!),
    enabled: !!surveyId,
  });
};

// ============================================================================
// IQAC HOOKS
// ============================================================================

export const useIQACMeetings = () => {
  return useQuery({
    queryKey: ['iqac', 'meetings'],
    queryFn: () => api.getIQACMeetings(),
  });
};

export const useIQACMeetingDetails = (meetingId?: string) => {
  return useQuery({
    queryKey: ['iqac', 'meetings', meetingId],
    queryFn: () => api.getIQACMeetingDetails(meetingId!),
    enabled: !!meetingId,
  });
};

export const useCreateIQACMeeting = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (meeting: Partial<IQACMeeting>) => api.createIQACMeeting(meeting),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['iqac', 'meetings'] });
    },
  });
};

export const useUpdateActionItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ meetingId, actionItemId, updates }: { meetingId: string; actionItemId: string; updates: any }) => 
      api.updateActionItem(meetingId, actionItemId, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['iqac', 'meetings'] });
    },
  });
};

export const useIQACStats = () => {
  return useQuery({
    queryKey: ['iqac', 'stats'],
    queryFn: () => api.getIQACStats(),
  });
};

// ============================================================================
// FACULTY HOOKS
// ============================================================================

export const useFacultyProfiles = (filters?: { department?: string; designation?: string }) => {
  return useQuery({
    queryKey: ['faculty', 'profiles', filters],
    queryFn: () => api.getFacultyProfiles(filters),
  });
};

export const useFacultyDetails = (facultyId?: string) => {
  return useQuery({
    queryKey: ['faculty', 'profiles', facultyId],
    queryFn: () => api.getFacultyDetails(facultyId!),
    enabled: !!facultyId,
  });
};

export const useFacultyStats = () => {
  return useQuery({
    queryKey: ['faculty', 'stats'],
    queryFn: () => api.getFacultyStats(),
  });
};

export const useUpdateFacultyProfile = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ facultyId, data }: { facultyId: string; data: Partial<FacultyProfile> }) => 
      api.updateFacultyProfile(facultyId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['faculty', 'profiles'] });
    },
  });
};

export const useAddQualification = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ facultyId, qualification }: { facultyId: string; qualification: any }) => 
      api.addQualification(facultyId, qualification),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['faculty', 'profiles'] });
    },
  });
};

export const useAddFDPParticipation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ facultyId, fdp }: { facultyId: string; fdp: any }) => 
      api.addFDPParticipation(facultyId, fdp),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['faculty', 'profiles'] });
    },
  });
};

// ============================================================================
// AUDIT TRAIL HOOKS
// ============================================================================

export const useAuditLogs = (filters?: { 
  userId?: string; 
  entityType?: string; 
  action?: string; 
  startDate?: string; 
  endDate?: string;
  page?: number;
  limit?: number;
}) => {
  return useQuery({
    queryKey: ['audit', 'logs', filters],
    queryFn: () => api.getAuditLogs(filters),
  });
};

export const useAuditStats = () => {
  return useQuery({
    queryKey: ['audit', 'stats'],
    queryFn: () => api.getAuditStats(),
  });
};

export const useExportAuditLogs = () => {
  return useMutation({
    mutationFn: (filters?: { startDate?: string; endDate?: string }) => api.exportAuditLogs(filters),
  });
};

// ============================================================================
// PORTAL INTEGRATION HOOKS
// ============================================================================

export const usePortalSyncStatus = () => {
  return useQuery({
    queryKey: ['portal', 'sync'],
    queryFn: () => api.getPortalSyncStatus(),
  });
};

export const useSyncWithPortal = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (portal: 'aishe' | 'nirf' | 'apaar' | 'abc') => api.syncWithPortal(portal),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'sync'] });
    },
  });
};

export const usePortalDiscrepancies = (portal?: string) => {
  return useQuery({
    queryKey: ['portal', 'discrepancies', portal],
    queryFn: () => api.getPortalDiscrepancies(portal!),
    enabled: !!portal,
  });
};

export const useResolveDiscrepancy = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ portal, field, resolution }: { portal: string; field: string; resolution: 'use_local' | 'use_portal' | 'manual' }) => 
      api.resolveDiscrepancy(portal, field, resolution),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'sync'] });
      queryClient.invalidateQueries({ queryKey: ['portal', 'discrepancies'] });
    },
  });
};

// ============================================================================
// WORKFLOW AUTOMATION HOOKS
// ============================================================================

export const useWorkflowTemplates = () => {
  return useQuery({
    queryKey: ['workflows', 'templates'],
    queryFn: () => api.getWorkflowTemplates(),
  });
};

export const useCreateWorkflowTemplate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (template: Partial<WorkflowTemplate>) => api.createWorkflowTemplate(template),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workflows', 'templates'] });
    },
  });
};

export const useTriggerWorkflow = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ templateId, context }: { templateId: string; context?: Record<string, any> }) => 
      api.triggerWorkflow(templateId, context),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workflows', 'active'] });
    },
  });
};

export const useActiveWorkflows = () => {
  return useQuery({
    queryKey: ['workflows', 'active'],
    queryFn: () => api.getActiveWorkflows(),
  });
};

// ============================================================================
// DVV HOOKS
// ============================================================================

export const useDVVDeviations = () => {
  return useQuery({
    queryKey: ['dvv', 'deviations'],
    queryFn: () => api.getDVVDeviations(),
  });
};

export const useUploadDVVReport = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => api.uploadDVVReport(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dvv', 'deviations'] });
    },
  });
};

export const useRespondToDeviation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ deviationId, response }: { deviationId: string; response: string }) => 
      api.respondToDeviation(deviationId, response),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dvv', 'deviations'] });
    },
  });
};

export const useGenerateDVVResponse = () => {
  return useMutation({
    mutationFn: () => api.generateDVVResponse(),
  });
};

// ============================================================================
// AQAR HOOKS
// ============================================================================

export const useAQARReports = () => {
  return useQuery({
    queryKey: ['aqar', 'reports'],
    queryFn: () => api.getAQARReports(),
  });
};

export const useGenerateAQAR = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ institutionId, year }: { institutionId: string; year: string }) => 
      api.generateAQAR(institutionId, year),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['aqar', 'reports'] });
    },
  });
};

// ============================================================================
// SSR HOOKS
// ============================================================================

export const useSSRVersions = () => {
  return useQuery({
    queryKey: ['ssr', 'versions'],
    queryFn: () => api.getSSRVersions(),
  });
};

export const useGenerateSSR = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => api.generateSSR(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ssr', 'versions'] });
    },
  });
};

// ============================================================================
// AI FEATURE HOOKS
// ============================================================================

export const useGenerateSWOC = () => {
  return useMutation({
    mutationFn: () => api.generateSWOC(),
  });
};

export const useGenerateExecutiveSummary = () => {
  return useMutation({
    mutationFn: () => api.generateExecutiveSummary(),
  });
};

// ============================================================================
// PEER TEAM PREP HOOKS
// ============================================================================

export const useMockQuestions = () => {
  return useQuery({
    queryKey: ['peer-prep', 'questions'],
    queryFn: () => api.getMockQuestions(),
  });
};

export const usePhysicalChecklist = () => {
  return useQuery({
    queryKey: ['peer-prep', 'checklist'],
    queryFn: () => api.getPhysicalChecklist(),
  });
};

// ============================================================================
// ELIGIBILITY & COMPLIANCE HOOKS
// ============================================================================

export const useEligibilityCheck = () => {
  return useQuery({
    queryKey: ['eligibility'],
    queryFn: () => api.checkEligibility(),
  });
};

export const useComplianceStatus = () => {
  return useQuery({
    queryKey: ['compliance'],
    queryFn: () => api.getComplianceStatus(),
  });
};

// ============================================================================
// REPORTS HOOKS
// ============================================================================

export const useAvailableReports = () => {
  return useQuery({
    queryKey: ['reports', 'available'],
    queryFn: () => api.getAvailableReports(),
  });
};

export const useGenerateReport = () => {
  return useMutation({
    mutationFn: ({ type, params }: { type: string; params?: Record<string, any> }) => 
      api.generateReport(type, params),
  });
};

// ============================================================================
// HELP CONTENT HOOKS
// ============================================================================

export const useHelpContent = (section: string) => {
  return useQuery({
    queryKey: ['help', section],
    queryFn: () => api.getHelpContent(section),
    enabled: !!section,
  });
};
