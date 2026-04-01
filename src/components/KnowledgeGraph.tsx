import React, { useMemo } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  Node, 
  Edge,
  MarkerType
} from 'reactflow';
import 'reactflow/dist/style.css';

const initialNodes: Node[] = [
  { id: '1', position: { x: 400, y: 50 }, data: { label: 'Kinh tế Chính trị Mác-Lênin' }, style: { background: '#1e293b', color: '#fff', borderRadius: '12px', padding: '10px', width: 200, textAlign: 'center', fontWeight: 'bold' } },
  { id: '2', position: { x: 100, y: 150 }, data: { label: 'Hàng hóa' }, style: { background: '#3b82f6', color: '#fff', borderRadius: '8px' } },
  { id: '3', position: { x: 400, y: 150 }, data: { label: 'Giá trị thặng dư' }, style: { background: '#ef4444', color: '#fff', borderRadius: '8px' } },
  { id: '4', position: { x: 700, y: 150 }, data: { label: 'Tích lũy tư bản' }, style: { background: '#10b981', color: '#fff', borderRadius: '8px' } },
  { id: '2a', position: { x: 0, y: 250 }, data: { label: 'Giá trị sử dụng' } },
  { id: '2b', position: { x: 200, y: 250 }, data: { label: 'Giá trị' } },
  { id: '3a', position: { x: 300, y: 250 }, data: { label: 'Tư bản bất biến (c)' } },
  { id: '3b', position: { x: 500, y: 250 }, data: { label: 'Tư bản khả biến (v)' } },
];

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', animated: true, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e1-3', source: '1', target: '3', animated: true, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e1-4', source: '1', target: '4', animated: true, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e2-2a', source: '2', target: '2a' },
  { id: 'e2-2b', source: '2', target: '2b' },
  { id: 'e3-3a', source: '3', target: '3a' },
  { id: 'e3-3b', source: '3', target: '3b' },
];

export function KnowledgeGraph() {
  return (
    <div className="w-full h-full bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden shadow-inner relative">
      <div className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur-md p-3 rounded-lg border border-slate-200 shadow-sm">
        <h3 className="text-sm font-bold text-slate-800">Sơ đồ Tư duy Kiến thức</h3>
        <p className="text-xs text-slate-500">Kéo và zoom để khám phá các mối liên hệ</p>
      </div>
      <ReactFlow
        nodes={initialNodes}
        edges={initialEdges}
        fitView
      >
        <Background color="#cbd5e1" gap={20} />
        <Controls />
      </ReactFlow>
    </div>
  );
}
