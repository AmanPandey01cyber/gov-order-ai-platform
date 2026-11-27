export enum DocumentStatus {
  DRAFT = 'DRAFT',
  PENDING_REVIEW = 'PENDING_REVIEW',
  TRANSLATION_PENDING = 'TRANSLATION_PENDING',
  TRANSLATION_IN_PROGRESS = 'TRANSLATION_IN_PROGRESS',
  PENDING_APPROVAL = 'PENDING_APPROVAL',
  APPROVED = 'APPROVED',
  PUBLISHED = 'PUBLISHED',
  REJECTED = 'REJECTED',
  ARCHIVED = 'ARCHIVED'
}

export const DOCUMENT_STATUSES = [
  DocumentStatus.DRAFT,
  DocumentStatus.PENDING_REVIEW,
  DocumentStatus.TRANSLATION_PENDING,
  DocumentStatus.TRANSLATION_IN_PROGRESS,
  DocumentStatus.PENDING_APPROVAL,
  DocumentStatus.APPROVED,
  DocumentStatus.PUBLISHED,
  DocumentStatus.REJECTED,
  DocumentStatus.ARCHIVED
] as const;

export const STATUS_COLORS: Record<DocumentStatus, { badge: string; text: string; bg: string }> = {
  [DocumentStatus.DRAFT]: { badge: 'bg-slate-100 text-slate-800 border-slate-300', text: 'text-slate-700', bg: 'bg-slate-50' },
  [DocumentStatus.PENDING_REVIEW]: { badge: 'bg-amber-100 text-amber-800 border-amber-300', text: 'text-amber-700', bg: 'bg-amber-50' },
  [DocumentStatus.TRANSLATION_PENDING]: { badge: 'bg-blue-100 text-blue-800 border-blue-300', text: 'text-blue-700', bg: 'bg-blue-50' },
  [DocumentStatus.TRANSLATION_IN_PROGRESS]: { badge: 'bg-indigo-100 text-indigo-800 border-indigo-300', text: 'text-indigo-700', bg: 'bg-indigo-50' },
  [DocumentStatus.PENDING_APPROVAL]: { badge: 'bg-purple-100 text-purple-800 border-purple-300', text: 'text-purple-700', bg: 'bg-purple-50' },
  [DocumentStatus.APPROVED]: { badge: 'bg-emerald-100 text-emerald-800 border-emerald-300', text: 'text-emerald-700', bg: 'bg-emerald-50' },
  [DocumentStatus.PUBLISHED]: { badge: 'bg-green-100 text-green-800 border-green-300', text: 'text-green-700', bg: 'bg-green-50' },
  [DocumentStatus.REJECTED]: { badge: 'bg-rose-100 text-rose-800 border-rose-300', text: 'text-rose-700', bg: 'bg-rose-50' },
  [DocumentStatus.ARCHIVED]: { badge: 'bg-gray-100 text-gray-800 border-gray-300', text: 'text-gray-700', bg: 'bg-gray-50' }
};

export const ALLOWED_STATUS_TRANSITIONS: Record<DocumentStatus, DocumentStatus[]> = {
  [DocumentStatus.DRAFT]: [DocumentStatus.PENDING_REVIEW],
  [DocumentStatus.PENDING_REVIEW]: [DocumentStatus.TRANSLATION_PENDING, DocumentStatus.PENDING_APPROVAL, DocumentStatus.REJECTED],
  [DocumentStatus.TRANSLATION_PENDING]: [DocumentStatus.TRANSLATION_IN_PROGRESS, DocumentStatus.REJECTED],
  [DocumentStatus.TRANSLATION_IN_PROGRESS]: [DocumentStatus.PENDING_APPROVAL, DocumentStatus.REJECTED],
  [DocumentStatus.PENDING_APPROVAL]: [DocumentStatus.APPROVED, DocumentStatus.REJECTED],
  [DocumentStatus.APPROVED]: [DocumentStatus.PUBLISHED, DocumentStatus.ARCHIVED],
  [DocumentStatus.PUBLISHED]: [DocumentStatus.ARCHIVED],
  [DocumentStatus.REJECTED]: [DocumentStatus.DRAFT],
  [DocumentStatus.ARCHIVED]: []
};
