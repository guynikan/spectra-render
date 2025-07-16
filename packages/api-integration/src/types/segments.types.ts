/**
 * Generic segment value - can represent any kind of segment (tenant, plan, role, etc.)
 */
export interface SegmentValue {
  id: string;
  name: string;
  slug: string;
  [key: string]: any;
}

/**
 * Response from segments API
 */
export interface SegmentsAvailableResponse {
  segments: SegmentValue[];
}

/**
 * Generic user segment values - flexible for any application
 */
export interface UserSegmentValues {
  [segmentType: string]: string | undefined;
}

/**
 * Array of segment GUIDs
 */
export type SegmentGUIDs = string[];

/**
 * Result from useSegmentGUIDs hook
 */
export interface UseSegmentGUIDsResult {
  segmentGUIDs: SegmentGUIDs | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
} 