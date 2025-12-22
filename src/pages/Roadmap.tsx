import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Text, Sphere } from '@react-three/drei';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Info } from 'lucide-react';

function CareerNode({ position, color, label, size = 1 }: { position: [number, number, number]; color: string; label: string; size?: number }) {
  return (
    <group position={position}>
      <Sphere args={[size * 0.3, 32, 32]}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
      </Sphere>
      <Text position={[0, size * 0.5, 0]} fontSize={0.3} color="white" anchorX="center" anchorY="bottom">
        {label}
      </Text>
    </group>
  );
}

function GalaxyScene() {
  const nodes = [
    { position: [0, 0, 0] as [number, number, number], color: '#8b5cf6', label: 'Class 10', size: 1.2 },
    { position: [-2, 1.5, 1] as [number, number, number], color: '#10b981', label: 'PCM', size: 1 },
    { position: [2, 1.5, 1] as [number, number, number], color: '#10b981', label: 'PCB', size: 1 },
    { position: [-3.5, 3, 0] as [number, number, number], color: '#f59e0b', label: 'JEE', size: 0.9 },
    { position: [3.5, 3, 0] as [number, number, number], color: '#f59e0b', label: 'NEET', size: 0.9 },
    { position: [-4.5, 5, -1] as [number, number, number], color: '#ec4899', label: 'IIT', size: 1.1 },
    { position: [4.5, 5, -1] as [number, number, number], color: '#ec4899', label: 'AIIMS', size: 1.1 },
  ];

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
      <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
      
      {nodes.map((node, i) => (
        <CareerNode key={i} {...node} />
      ))}
      
      <OrbitControls enableZoom enablePan={false} autoRotate autoRotateSpeed={0.5} maxDistance={15} minDistance={5} />
    </>
  );
}

export default function Roadmap() {
  return (
    <div className="h-[calc(100vh-3.5rem)] md:h-screen flex flex-col">
      <div className="absolute top-4 left-4 z-10 md:left-auto md:right-4">
        <Card className="glass-card border-border/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <h3 className="font-display font-semibold">Career Galaxy</h3>
            </div>
            <p className="text-xs text-muted-foreground mb-3">
              Drag to explore • Scroll to zoom • Click nodes for details
            </p>
            <Button size="sm" variant="outline" className="w-full border-border/50">
              <Info className="w-3 h-3 mr-2" /> Select Your Stream
            </Button>
          </CardContent>
        </Card>
      </div>
      
      <div className="flex-1 w-full">
        <Suspense fallback={<div className="h-full flex items-center justify-center"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>}>
          <Canvas camera={{ position: [0, 2, 10], fov: 60 }}>
            <GalaxyScene />
          </Canvas>
        </Suspense>
      </div>
    </div>
  );
}
