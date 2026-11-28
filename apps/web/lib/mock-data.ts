import { UserRole } from "@gov-order-ai/shared";

export interface MockDepartment {
  id: string;
  code: string;
  name: string;
  description: string;
  orderCount: number;
  contactEmail: string;
  contactPhone: string;
  websiteUrl: string;
  icon: string;
}

export const MOCK_DEPARTMENTS: MockDepartment[] = [
  {
    id: "dept-1",
    code: "DEP-PERS",
    name: "Department of Personnel & Training",
    description: "Personnel policies, civil service regulations, administrative reforms, and gazetted service conditions.",
    orderCount: 142,
    contactEmail: "dopt@gov.in",
    contactPhone: "+91-11-23092475",
    websiteUrl: "https://dopt.gov.in",
    icon: "Users"
  },
  {
    id: "dept-2",
    code: "DEP-FIN",
    name: "Department of Financial Services",
    description: "Banking regulations, fiscal notifications, insurance frameworks, and pension scheme directives.",
    orderCount: 215,
    contactEmail: "dfs@nic.in",
    contactPhone: "+91-11-23748721",
    websiteUrl: "https://financialservices.gov.in",
    icon: "Landmark"
  },
  {
    id: "dept-3",
    code: "DEP-MEITY",
    name: "Ministry of Electronics and IT",
    description: "Digital India initiatives, cybersecurity directives, e-governance standards, and AI regulatory guidelines.",
    orderCount: 189,
    contactEmail: "meity@gov.in",
    contactPhone: "+91-11-24360199",
    websiteUrl: "https://meity.gov.in",
    icon: "Cpu"
  },
  {
    id: "dept-4",
    code: "DEP-MHA",
    name: "Ministry of Home Affairs",
    description: "Internal security, disaster management guidelines, border notifications, and civic administration.",
    orderCount: 98,
    contactEmail: "mha@nic.in",
    contactPhone: "+91-11-23092011",
    websiteUrl: "https://mha.gov.in",
    icon: "ShieldAlert"
  },
  {
    id: "dept-5",
    code: "DEP-MHRD",
    name: "Ministry of Education",
    description: "National curriculum blueprints, scholarship notifications, university grants, and digital learning mandates.",
    orderCount: 174,
    contactEmail: "education@gov.in",
    contactPhone: "+91-11-23782290",
    websiteUrl: "https://education.gov.in",
    icon: "GraduationCap"
  },
  {
    id: "dept-6",
    code: "DEP-HEALTH",
    name: "Ministry of Health & Family Welfare",
    description: "Public health guidelines, drug pricing directives, national health mission protocols, and pandemic advisories.",
    orderCount: 260,
    contactEmail: "mohfw@gov.in",
    contactPhone: "+91-11-23061863",
    websiteUrl: "https://mohfw.gov.in",
    icon: "Activity"
  }
];

export interface MockDocument {
  id: string;
  documentNumber: string;
  title: string;
  departmentId: string;
  departmentName: string;
  category: string;
  status: string;
  publishDate: string;
  effectiveDate: string;
  description: string;
  fileSize: string;
  languages: string[];
  sha256Hash: string;
  verificationId: string;
  viewCount: number;
  downloadCount: number;
}

export const MOCK_DOCUMENTS: MockDocument[] = [
  {
    id: "doc-101",
    documentNumber: "MEITY/2026/AI-REG/042",
    title: "National Framework for Ethical AI Deployment in Public Governance Systems",
    departmentId: "dept-3",
    departmentName: "Ministry of Electronics and IT",
    category: "Policy Directives",
    status: "PUBLISHED",
    publishDate: "2026-11-15",
    effectiveDate: "2026-12-01",
    description: "Comprehensive guidelines establishing algorithmic transparency, data sovereignty, and bias auditing for AI systems deployed across central ministries.",
    fileSize: "2.4 MB",
    languages: ["en", "hi", "pa", "bn", "ta"],
    sha256Hash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    verificationId: "GOV-ORD-2026-MEITY-8F92A1",
    viewCount: 4210,
    downloadCount: 1845
  },
  {
    id: "doc-102",
    documentNumber: "DOPT/2026/ESTT-A/119",
    title: "Revision of Dearness Allowance and City Compensatory Rates for Central Government Employees",
    departmentId: "dept-1",
    departmentName: "Department of Personnel & Training",
    category: "Executive Orders",
    status: "PUBLISHED",
    publishDate: "2026-11-10",
    effectiveDate: "2026-11-01",
    description: "Statutory order enhancing Dearness Allowance from 50% to 54% with retrospective effect from November 1st, 2026 for all Group A, B, and C civilian staff.",
    fileSize: "1.1 MB",
    languages: ["en", "hi", "pa", "mr", "gu"],
    sha256Hash: "8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4",
    verificationId: "GOV-ORD-2026-PERS-2049BC",
    viewCount: 9840,
    downloadCount: 4920
  },
  {
    id: "doc-103",
    documentNumber: "DFS/2026/FIN-INC/088",
    title: "Mandatory Unified QR and Zero-Fee Digital Lending Guidelines for Rural Cooperatives",
    departmentId: "dept-2",
    departmentName: "Department of Financial Services",
    category: "Official Circulars",
    status: "PUBLISHED",
    publishDate: "2026-11-04",
    effectiveDate: "2027-01-01",
    description: "Regulatory directions requiring all state cooperative banks and regional rural lenders to eliminate transaction surcharges for micro-agricultural credit facilities.",
    fileSize: "3.2 MB",
    languages: ["en", "hi", "te", "ta", "bn"],
    sha256Hash: "d41d8cd98f00b204e9800998ecf8427e00247ec63708a28795982845c4794622",
    verificationId: "GOV-ORD-2026-FIN-99014E",
    viewCount: 3120,
    downloadCount: 1205
  },
  {
    id: "doc-104",
    documentNumber: "EDU/2026/HE-SCH/015",
    title: "National Merit Scholarship Portal Guidelines and Verification Timelines for Academic Year 2026-27",
    departmentId: "dept-5",
    departmentName: "Ministry of Education",
    category: "Public Notifications",
    status: "PUBLISHED",
    publishDate: "2026-10-28",
    effectiveDate: "2026-11-01",
    description: "Application schedule, eligibility cutoffs, and digital document submission standards for post-matric undergraduate scholarships across technical streams.",
    fileSize: "1.8 MB",
    languages: ["en", "hi", "pa", "gu", "mr"],
    sha256Hash: "60383c457bc4e082d13b004e5b222a97ec48b84aca1e638b7376e9ac3d2eedfa",
    verificationId: "GOV-ORD-2026-MHRD-5412CA",
    viewCount: 14500,
    downloadCount: 6890
  },
  {
    id: "doc-105",
    documentNumber: "MHA/2026/DM-ADVISORY/007",
    title: "Standard Operating Procedures for Coastal Cyclone Warning and Integrated Emergency Response",
    departmentId: "dept-4",
    departmentName: "Ministry of Home Affairs",
    category: "Gazette Notifications",
    status: "PUBLISHED",
    publishDate: "2026-10-20",
    effectiveDate: "2026-10-20",
    description: "Joint protocol between NDMA, Coast Guard, and maritime state disaster agencies for zero-casualty evacuation drills.",
    fileSize: "4.5 MB",
    languages: ["en", "hi", "bn", "ta", "te"],
    sha256Hash: "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
    verificationId: "GOV-ORD-2026-MHA-11883F",
    viewCount: 2900,
    downloadCount: 1120
  },
  {
    id: "doc-106",
    documentNumber: "MEITY/2026/DRAFT-091",
    title: "Quantum Encryption Standards for Inter-Ministerial Classified Communications",
    departmentId: "dept-3",
    departmentName: "Ministry of Electronics and IT",
    category: "Policy Directives",
    status: "PENDING_APPROVAL",
    publishDate: "2026-11-20",
    effectiveDate: "2027-02-01",
    description: "Proposed post-quantum cryptographic primitives required for all civil and military digital gateways.",
    fileSize: "1.9 MB",
    languages: ["en", "hi"],
    sha256Hash: "4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a",
    verificationId: "GOV-ORD-2026-MEITY-DRAFT",
    viewCount: 140,
    downloadCount: 22
  }
];

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  departmentName?: string;
  status: "ACTIVE" | "SUSPENDED";
  joinedDate: string;
}

export const MOCK_USERS: MockUser[] = [
  { id: "usr-1", name: "Sanjay Verma (IAS)", email: "superadmin@govorder.gov.in", role: UserRole.SUPER_ADMIN, status: "ACTIVE", joinedDate: "2024-01-10" },
  { id: "usr-2", name: "Dr. Ananya Sharma", email: "deptadmin@govorder.gov.in", role: UserRole.DEPARTMENT_ADMIN, departmentName: "Ministry of Electronics and IT", status: "ACTIVE", joinedDate: "2024-03-15" },
  { id: "usr-3", name: "Rajesh Kumar (Director)", email: "officer@govorder.gov.in", role: UserRole.OFFICER, departmentName: "Ministry of Electronics and IT", status: "ACTIVE", joinedDate: "2024-04-01" },
  { id: "usr-4", name: "Harpreet Singh", email: "translator@govorder.gov.in", role: UserRole.TRANSLATOR, departmentName: "Official Language Cell", status: "ACTIVE", joinedDate: "2024-05-12" },
  { id: "usr-5", name: "Pooja Patel", email: "citizen@govorder.gov.in", role: UserRole.CITIZEN, status: "ACTIVE", joinedDate: "2024-08-20" },
  { id: "usr-6", name: "Col. Vikram Rathore", email: "officer.mha@govorder.gov.in", role: UserRole.OFFICER, departmentName: "Ministry of Home Affairs", status: "ACTIVE", joinedDate: "2024-06-18" },
  { id: "usr-7", name: "Meenakshi Sundaram", email: "translator.tamil@govorder.gov.in", role: UserRole.TRANSLATOR, departmentName: "South Region Language Bureau", status: "ACTIVE", joinedDate: "2024-07-02" }
];

export interface MockTranslationTask {
  id: string;
  documentNumber: string;
  documentTitle: string;
  sourceLanguage: string;
  targetLanguage: string;
  status: "PENDING" | "IN_PROGRESS" | "SUBMITTED" | "APPROVED";
  assignedTo: string;
  dueDate: string;
  confidenceScore: number;
}

export const MOCK_TRANSLATION_TASKS: MockTranslationTask[] = [
  {
    id: "task-01",
    documentNumber: "MEITY/2026/AI-REG/042",
    documentTitle: "National Framework for Ethical AI Deployment",
    sourceLanguage: "en",
    targetLanguage: "pa",
    status: "IN_PROGRESS",
    assignedTo: "Harpreet Singh",
    dueDate: "2026-11-30",
    confidenceScore: 0.94
  },
  {
    id: "task-02",
    documentNumber: "DOPT/2026/ESTT-A/119",
    documentTitle: "Revision of Dearness Allowance Rates",
    sourceLanguage: "en",
    targetLanguage: "hi",
    status: "APPROVED",
    assignedTo: "Rajeev Mishra",
    dueDate: "2026-11-20",
    confidenceScore: 0.98
  },
  {
    id: "task-03",
    documentNumber: "DFS/2026/FIN-INC/088",
    documentTitle: "Mandatory Unified QR for Rural Cooperatives",
    sourceLanguage: "en",
    targetLanguage: "ta",
    status: "SUBMITTED",
    assignedTo: "Meenakshi Sundaram",
    dueDate: "2026-12-05",
    confidenceScore: 0.91
  },
  {
    id: "task-04",
    documentNumber: "EDU/2026/HE-SCH/015",
    documentTitle: "National Merit Scholarship Portal Guidelines",
    sourceLanguage: "en",
    targetLanguage: "gu",
    status: "PENDING",
    assignedTo: "Harpreet Singh",
    dueDate: "2026-12-10",
    confidenceScore: 0.88
  }
];

export interface MockAuditLog {
  id: string;
  user: string;
  role: string;
  action: string;
  entity: string;
  timestamp: string;
  ipAddress: string;
  status: "SUCCESS" | "WARNING" | "BLOCKED";
}

export const MOCK_AUDIT_LOGS: MockAuditLog[] = [
  { id: "log-1", user: "Sanjay Verma (IAS)", role: "SUPER_ADMIN", action: "PUBLISHED_ORDER", entity: "MEITY/2026/AI-REG/042", timestamp: "2026-11-27 18:22:10", ipAddress: "10.14.88.21", status: "SUCCESS" },
  { id: "log-2", user: "Dr. Ananya Sharma", role: "DEPARTMENT_ADMIN", action: "APPROVED_TRANSLATION", entity: "Task #task-02 (hi)", timestamp: "2026-11-27 16:45:00", ipAddress: "10.14.88.45", status: "SUCCESS" },
  { id: "log-3", user: "Harpreet Singh", role: "TRANSLATOR", action: "UPDATED_DRAFT", entity: "Task #task-01 (pa)", timestamp: "2026-11-27 15:10:32", ipAddress: "192.168.1.102", status: "SUCCESS" },
  { id: "log-4", user: "Rajesh Kumar (Director)", role: "OFFICER", action: "UPLOADED_DOCUMENT", entity: "MEITY/2026/DRAFT-091", timestamp: "2026-11-27 11:05:14", ipAddress: "10.14.88.99", status: "SUCCESS" },
  { id: "log-5", user: "System Sentinel", role: "SECURITY_DAEMON", action: "RATE_LIMIT_FLAG", entity: "Endpoint /api/search", timestamp: "2026-11-27 09:30:11", ipAddress: "185.220.101.5", status: "BLOCKED" }
];
