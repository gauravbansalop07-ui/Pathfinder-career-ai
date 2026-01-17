import { Suspense, useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Text, Sphere, Line } from '@react-three/drei';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/PageHeader';
import { Sparkles, Info, ChevronRight } from 'lucide-react';
import * as THREE from 'three';

interface CareerNodeProps {
  position: [number, number, number];
  color: string;
  label: string;
  size?: number;
  onClick?: () => void;
  isActive?: boolean;
}

function CareerNode({ position, color, label, size = 1, onClick, isActive }: CareerNodeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.scale.setScalar(hovered || isActive ? size * 1.2 : size);
      // Gentle floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.05;
    }
  });

  return (
    <group position={position}>
      <Sphere 
        ref={meshRef}
        args={[0.3, 32, 32]}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial 
          color={color} 
          emissive={color} 
          emissiveIntensity={hovered || isActive ? 0.8 : 0.5} 
        />
      </Sphere>
      {/* Glow effect */}
      <Sphere args={[0.35, 16, 16]}>
        <meshBasicMaterial color={color} transparent opacity={0.15} />
      </Sphere>
      <Text 
        position={[0, 0.6, 0]} 
        fontSize={0.2} 
        color="white" 
        anchorX="center" 
        anchorY="bottom"
        outlineWidth={0.02}
        outlineColor="#000000"
      >
        {label}
      </Text>
    </group>
  );
}

function ConnectionLine({ start, end, color }: { start: [number, number, number]; end: [number, number, number]; color: string }) {
  const points = [new THREE.Vector3(...start), new THREE.Vector3(...end)];
  return (
    <Line 
      points={points} 
      color={color} 
      lineWidth={2} 
      opacity={0.4}
      transparent
    />
  );
}

function GalaxyScene({ onNodeClick, activeNode }: { onNodeClick: (node: string) => void; activeNode: string | null }) {
  const nodes = [
    { id: 'class10', position: [0, -2, 0] as [number, number, number], color: '#8b5cf6', label: 'Class 10', size: 1.2 },
    { id: 'pcm', position: [-2, 0, 1] as [number, number, number], color: '#10b981', label: 'PCM Stream', size: 1 },
    { id: 'pcb', position: [2, 0, 1] as [number, number, number], color: '#10b981', label: 'PCB Stream', size: 1 },
    { id: 'commerce', position: [0, 0, -2] as [number, number, number], color: '#f59e0b', label: 'Commerce', size: 1 },
    { id: 'jee', position: [-3.5, 2, 0] as [number, number, number], color: '#f59e0b', label: 'JEE', size: 0.9 },
    { id: 'neet', position: [3.5, 2, 0] as [number, number, number], color: '#f59e0b', label: 'NEET', size: 0.9 },
    { id: 'ca', position: [0, 2, -3] as [number, number, number], color: '#f59e0b', label: 'CA/CMA', size: 0.9 },
    { id: 'iit', position: [-4.5, 4, -1] as [number, number, number], color: '#ec4899', label: 'IIT', size: 1.1 },
    { id: 'nit', position: [-2, 4, 1] as [number, number, number], color: '#ec4899', label: 'NIT', size: 1 },
    { id: 'aiims', position: [4.5, 4, -1] as [number, number, number], color: '#ec4899', label: 'AIIMS', size: 1.1 },
    { id: 'engineer', position: [-3, 6, 0] as [number, number, number], color: '#06b6d4', label: 'Engineer', size: 1 },
    { id: 'doctor', position: [3, 6, 0] as [number, number, number], color: '#06b6d4', label: 'Doctor', size: 1 },
  ];

  const connections = [
    { from: 'class10', to: 'pcm' },
    { from: 'class10', to: 'pcb' },
    { from: 'class10', to: 'commerce' },
    { from: 'pcm', to: 'jee' },
    { from: 'pcb', to: 'neet' },
    { from: 'commerce', to: 'ca' },
    { from: 'jee', to: 'iit' },
    { from: 'jee', to: 'nit' },
    { from: 'neet', to: 'aiims' },
    { from: 'iit', to: 'engineer' },
    { from: 'nit', to: 'engineer' },
    { from: 'aiims', to: 'doctor' },
  ];

  const getNodePosition = (id: string) => nodes.find(n => n.id === id)?.position || [0, 0, 0] as [number, number, number];

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1.5} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
      <pointLight position={[0, 5, 5]} intensity={0.8} color="#10b981" />
      
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      {/* Connection lines */}
      {connections.map((conn, i) => (
        <ConnectionLine 
          key={i} 
          start={getNodePosition(conn.from)} 
          end={getNodePosition(conn.to)} 
          color="#ffffff"
        />
      ))}
      
      {/* Career nodes */}
      {nodes.map((node) => (
        <CareerNode 
          key={node.id} 
          {...node} 
          onClick={() => onNodeClick(node.id)}
          isActive={activeNode === node.id}
        />
      ))}
      
      <OrbitControls 
        enableZoom 
        enablePan 
        autoRotate 
        autoRotateSpeed={0.3} 
        maxDistance={20} 
        minDistance={5}
        maxPolarAngle={Math.PI * 0.8}
        minPolarAngle={Math.PI * 0.2}
      />
    </>
  );
}

const NODE_INFO: Record<string, { title: string; description: string; resources: string[] }> = {
  class10: {
    title: 'Class 10 Foundation',
    description: 'Build strong fundamentals in Science and Mathematics. Score well in boards to unlock all stream options.',
    resources: ['NCERT Textbooks', 'Previous Year Papers', 'Online Test Series'],
  },
  pcm: {
    title: 'PCM Stream',
    description: 'Physics, Chemistry, Mathematics - Gateway to Engineering, Architecture, and Technical careers.',
    resources: ['HC Verma Physics', 'RD Sharma Maths', 'JEE Preparation Books'],
  },
  pcb: {
    title: 'PCB Stream',
    description: 'Physics, Chemistry, Biology - Path to Medical, Pharmacy, and Life Sciences careers.',
    resources: ['NCERT Biology', 'MTG Publications', 'NEET Prep Materials'],
  },
  commerce: {
    title: 'Commerce Stream',
    description: 'Accounts, Economics, Business Studies - Gateway to CA, MBA, Banking, and Business careers.',
    resources: ['TS Grewal Accountancy', 'Macroeconomics', 'CA Foundation'],
  },
  jee: {
    title: 'JEE Main & Advanced',
    description: 'Joint Entrance Examination for IITs, NITs, and top engineering colleges in India.',
    resources: ['Coaching Notes', 'Test Series', 'Previous Year Papers'],
  },
  neet: {
    title: 'NEET UG',
    description: 'National Eligibility cum Entrance Test for MBBS, BDS, and medical courses.',
    resources: ['NCERT (Cover to Cover)', 'MTG Fingertips', 'Allen/Aakash Notes'],
  },
  iit: {
    title: 'IIT (Indian Institute of Technology)',
    description: 'Premier engineering institutes. JEE Advanced is the gateway.',
    resources: ['Campus Tours', 'Alumni Network', 'Placement Stats'],
  },
  aiims: {
    title: 'AIIMS & Top Medical Colleges',
    description: 'All India Institute of Medical Sciences and other top MBBS colleges.',
    resources: ['NEET Counselling Guide', 'AIIMS Previous Papers'],
  },
  engineer: {
    title: 'Engineering Career',
    description: 'Software, Mechanical, Civil, Electrical - Multiple specialization paths.',
    resources: ['Internship Platforms', 'Skill Courses', 'Job Portals'],
  },
  doctor: {
    title: 'Medical Career',
    description: 'MBBS, MD/MS specialization, Super-specialization paths.',
    resources: ['PG Entrance Prep', 'Clinical Rotations', 'Research Opportunities'],
  },
};

export default function Roadmap() {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const nodeInfo = selectedNode ? NODE_INFO[selectedNode] : null;

  return (
    <div className="h-[calc(100vh-3.5rem)] md:h-screen flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border/30 glass-card rounded-none">
        <PageHeader 
          title="Career Galaxy" 
          subtitle="Explore your career path in 3D"
          showBack={true}
          backTo="/"
          className="mb-0"
        />
      </div>
      
      {/* Info Panel */}
      <div className="absolute top-24 right-4 z-10 w-80 hidden lg:block">
        <Card className="glass-card border-border/30">
          <CardContent className="p-4">
            {nodeInfo ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <h3 className="font-display font-semibold">{nodeInfo.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{nodeInfo.description}</p>
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-primary">Resources:</p>
                  {nodeInfo.resources.map((r) => (
                    <div key={r} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <ChevronRight className="w-3 h-3" /> {r}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <h3 className="font-display font-semibold">Career Galaxy</h3>
                </div>
                <p className="text-xs text-muted-foreground mb-3">
                  Drag to rotate • Scroll to zoom • Click nodes for details
                </p>
                <Button size="sm" variant="outline" className="w-full border-border/50">
                  <Info className="w-3 h-3 mr-2" /> Select a milestone
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Mobile info bar */}
      {nodeInfo && (
        <div className="lg:hidden p-3 glass-card border-b border-border/30">
          <p className="text-sm font-medium">{nodeInfo.title}</p>
          <p className="text-xs text-muted-foreground truncate">{nodeInfo.description}</p>
        </div>
      )}
      
      {/* 3D Canvas */}
      <div className="flex-1 w-full bg-background">
        <Suspense fallback={
          <div className="h-full flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-sm text-muted-foreground">Loading Career Galaxy...</p>
            </div>
          </div>
        }>
          <Canvas 
            camera={{ position: [0, 5, 12], fov: 60 }}
            style={{ background: 'linear-gradient(to bottom, #0f172a, #1e1b4b)' }}
          >
            <GalaxyScene 
              onNodeClick={setSelectedNode} 
              activeNode={selectedNode}
            />
          </Canvas>
        </Suspense>
      </div>
    </div>
  );
}
