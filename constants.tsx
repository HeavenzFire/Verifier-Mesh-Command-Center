
import { MeshComponent, NodeStatus, VerificationCase } from './types';

export const SYSTEM_COMPONENTS: MeshComponent[] = [
  {
    id: 'alice',
    name: 'Active Layer Integrated Command Entity',
    acronym: 'A.L.I.C.E',
    description: 'High-level mesh orchestrator and decision-making hub.',
    status: NodeStatus.ACTIVE,
    metrics: { latency: 12, throughput: 980, integrity: 99.9 }
  },
  {
    id: 'lumos',
    name: 'Logical Unit for Multi-Objective Safety',
    acronym: 'L.U.M.O.S',
    description: 'Detection and classification layer for multi-vector signals.',
    status: NodeStatus.PROCESSING,
    metrics: { latency: 45, throughput: 2400, integrity: 98.4 }
  },
  {
    id: 'echo',
    name: 'Enhanced Cognitive Hub Operator',
    acronym: 'E.C.H.O',
    description: 'Temporal memory and reasoning engine for historical consistency.',
    status: NodeStatus.IDLE,
    metrics: { latency: 8, throughput: 450, integrity: 100.0 }
  },
  {
    id: 'nexus',
    name: 'Neural Exchange & Xylophonic Underlay Service',
    acronym: 'N.E.X.U.S',
    description: 'Communication fabric and encrypted data routing.',
    status: NodeStatus.ACTIVE,
    metrics: { latency: 2, throughput: 12000, integrity: 99.9 }
  }
];

export const MOCK_CASES: VerificationCase[] = [
  {
    id: 'CASE-001',
    timestamp: '2024-05-20T14:30:00Z',
    source: 'NEXUS-7',
    riskLevel: 'HIGH',
    status: 'VERIFYING',
    manifolds: { ethics: 0.92, causality: 0.88, temporal: 0.95 }
  },
  {
    id: 'CASE-002',
    timestamp: '2024-05-20T14:32:45Z',
    source: 'LUMOS-ALPHA',
    riskLevel: 'CRITICAL',
    status: 'FLAGGED',
    manifolds: { ethics: 0.45, causality: 0.62, temporal: 0.78 }
  },
  {
    id: 'CASE-003',
    timestamp: '2024-05-20T14:35:10Z',
    source: 'ECHO-STREAM',
    riskLevel: 'LOW',
    status: 'RESOLVED',
    manifolds: { ethics: 0.99, causality: 0.99, temporal: 0.99 }
  }
];
