
export enum NodeStatus {
  ACTIVE = 'ACTIVE',
  PROCESSING = 'PROCESSING',
  IDLE = 'IDLE',
  ERROR = 'ERROR'
}

export interface MeshComponent {
  id: string;
  name: string;
  acronym: string;
  description: string;
  status: NodeStatus;
  metrics: {
    latency: number;
    throughput: number;
    integrity: number;
  };
}

export interface VerificationCase {
  id: string;
  timestamp: string;
  source: string;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'PENDING' | 'VERIFYING' | 'RESOLVED' | 'FLAGGED';
  manifolds: {
    ethics: number;
    causality: number;
    temporal: number;
  };
}
