// Re-export from core-integration if available, otherwise define here
// export type {
//   SegmentValue,
//   default as SegmentsAvailableResponse,
// } from '../../../requests/configuration/get-segments-available/response';

export interface UserSegmentValues {
  tenant?: string;
  role?: string;
  status?: string;
  plan?: string;
  [key: string]: string | undefined;
}

export type SegmentGUIDs = string[];

export interface UseSegmentGUIDsResult {
  segmentGUIDs: SegmentGUIDs | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

// TODO: Define SegmentValue locally or import from core-integration
export interface SegmentValue {
  id: string;
  name: string;
  slug: string;
  [key: string]: any;
}

export interface SegmentsAvailableResponse {
  segments: SegmentValue[];
} 