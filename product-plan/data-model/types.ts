export type TimeEntryStatus = 'needs_review' | 'pending_push' | 'pushed';

export interface TimeEntry {
  id: string;
  userId: string;
  matterId: string | null;
  activityIds: string[];
  startedAt: string;
  endedAt: string;
  durationMinutes: number;
  status: TimeEntryStatus;
  description: string;
  utbmsCode?: string;
  ratePerHour?: number;
  billableAmount?: number;
  integrationIds: string[];
  conflict?: ConflictDetails | null;
}

export interface Activity {
  id: string;
  userId: string;
  integrationId: string;
  startedAt: string;
  endedAt: string;
  description: string;
  metadata?: Record<string, unknown>;
}

export interface Client {
  id: string;
  name: string;
  standardRatePerHour?: number;
  overrideRatePerHour?: number | null;
}

export interface Matter {
  id: string;
  clientId: string;
  name: string;
  isAssignedToCurrentUser: boolean;
  standardRatePerHour?: number;
  overrideRatePerHour?: number | null;
}

export interface Integration {
  id: string;
  name: string;
  category: 'email' | 'calendar' | 'documents' | 'calls' | 'browser' | 'pms' | 'other';
  status: 'connected' | 'disconnected' | 'error';
}

export interface User {
  id: string;
  name: string;
  email: string;
  defaultRatePerHour?: number;
}

export interface ConflictDetails {
  type: 'duplicate_multi_lawyer';
  otherUserNames: string[];
}

