import { Suspense, useState, useRef, useMemo, useEffect } from 'react';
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

// -------------------------------------------------------------------------------------
// DYNAMIC ROADMAP GENERATOR
// -------------------------------------------------------------------------------------
type NodeData = { id: string; position: [number, number, number]; color: string; label: string; size: number; title: string; description: string; resources: string[] };
type ConnData = { from: string; to: string };

const COLORS = { school: '#8b5cf6', exam: '#f59e0b', uni: '#ec4899', career: '#06b6d4', tech: '#10b981' };

function generateRoadmap(quizData: any): { nodes: NodeData[], connections: ConnData[] } {
  const nodes: NodeData[] = [];
  const connections: ConnData[] = [];
  
  if (!quizData || !quizData.q1_level) return generateDefaultRoadmap();

  if (quizData.q1_level === 'school') {
    const cls = quizData.q2_school || '11';
    const target = quizData.q3_school || 'mains';
    const weakest = quizData.q5_school;
    const coding = quizData.q10_school;

    // Base Nodes
    if (cls === '11') {
      nodes.push({ id: 'base', position: [0, -4, 0], color: COLORS.school, label: 'Class 11', size: 1, title: 'Class 11 Foundation', description: 'Build your core concepts early.', resources: ['NCERT Textbooks', 'Physics Wallah (PW) Foundation', 'HC Verma Vol 1'] });
    } else if (cls === '12') {
      nodes.push({ id: 'base', position: [0, -3, 0], color: COLORS.school, label: 'Class 12', size: 1, title: 'Class 12 Boards & Prep', description: 'Handle boards and entrance exams together.', resources: ['NCERT Focus for Boards', 'Previous 10 Year Topicwise pyq', 'Apni Kaksha/PW 12th Revision'] });
    } else {
      nodes.push({ id: 'base', position: [0, -4, 0], color: COLORS.school, label: 'Dropper Year', size: 1.1, title: 'Intense Dropper Prep', description: 'Focused preparation without school distractions.', resources: ['Resonance / Allen Modules', 'Eduniti (Physics Revision)', 'MathonGo Test Series'] });
    }

    // Weakest Subject
    if (weakest) {
       const sub = weakest === 'physics' ? 'Physics' : weakest === 'chemistry' ? 'Chemistry' : 'Mathematics';
       const weakRes = sub === 'Physics' ? ['Physics Galaxy (Ashish Arora)', 'Advanced Problem in Physics (Irodov)'] : sub === 'Chemistry' ? ['MS Chouhan (Organic)', 'N Avasthi (Physical)', 'Pankaj Sir Chemistry'] : ['Cengage Mathematics', 'Neha Agrawal Mathematically Inclined', 'Black Book (Vikas Gupta)'];
       nodes.push({ id: 'weak', position: [-2, -2, 1], color: COLORS.school, label: `${sub} Focus`, size: 1, title: `Target ${sub}`, description: `Specialized daily action plan to conquer your weakest subject.`, resources: weakRes });
       connections.push({ from: 'base', to: 'weak' });
       connections.push({ from: 'weak', to: 'mains_prep' });
    }

    nodes.push({ id: 'mains_prep', position: [0, -1, 0], color: COLORS.exam, label: 'JEE Mains Prep', size: 1, title: 'JEE Mains Preparation', description: 'Speed and accuracy focus for Mains.', resources: ['NTA Abhyas Mock Tests', 'Marks App (Topicwise PYQs)', 'Formula Sheets Revision'] });
    if (!weakest) connections.push({ from: 'base', to: 'mains_prep' });
    
    nodes.push({ id: 'mains_exam', position: [0, 1, 0], color: COLORS.exam, label: 'JEE Mains', size: 1.2, title: 'JEE Mains Exam', description: 'Gateway to NITs, IIITs, and JEE Advanced.', resources: ['Sleep & Diet Routine', 'Exam Day Strategy (Attempt Chem First)', 'JoSAA Rank Predictor'] });
    connections.push({ from: 'mains_prep', to: 'mains_exam' });

    if (target === 'mains_adv') {
        nodes.push({ id: 'adv_prep', position: [0, 3, 0], color: COLORS.exam, label: 'JEE Adv Prep', size: 1, title: 'JEE Advanced Prep', description: 'Deep conceptual problem solving.', resources: ['Advanced Allen Series', 'FIITJEE AITS', 'Pathfinder (Physics) भी भयंकर'] });
        nodes.push({ id: 'iits', position: [0, 5, 0], color: COLORS.uni, label: 'IITs', size: 1.5, title: 'Indian Institutes of Technology', description: 'The pinnacle of technical education.', resources: ['Seat Matrix Analysis', 'Branch Preferences Selection', 'Hostel Prep & Networking'] });
        connections.push({ from: 'mains_exam', to: 'adv_prep' });
        connections.push({ from: 'adv_prep', to: 'iits' });
    } else {
        nodes.push({ id: 'nits', position: [0, 3, 0], color: COLORS.uni, label: 'NITs / IIITs', size: 1.3, title: 'Top Engineering Colleges', description: 'Secure admission to premier institutes.', resources: ['CSAB Special Round Guides', 'College Tier Analysis', 'Placement Stats Review'] });
        connections.push({ from: 'mains_exam', to: 'nits' });
    }

    // Optional coding node
    if (coding === 'yes' || coding === 'started') {
       nodes.push({ id: 'coding', position: [2, -2, -1], color: COLORS.tech, label: 'Coding Basics', size: 0.9, title: 'Keep Coding Alive', description: 'Do light competitive programming or building over weekends to stay sharp.', resources: ['HackerRank Basics', 'FreeCodeCamp YouTube', 'CodeForces Div4'] });
       connections.push({ from: 'base', to: 'coding' });
    }
  } else if (quizData.q1_level === 'college') {
    const year = quizData.q2_college || '1st';
    const goal = quizData.q3_college || 'placements';
    const fields = quizData.q4_college || ['web'];
    const languages = quizData.q6_college || [];

    nodes.push({ id: 'start', position: [0, -4, 0], color: COLORS.school, label: `${year} Year`, size: 1, title: 'Current Academic State', description: `Balancing academics with ${goal} prep.`, resources: ['College Syllabus Planner', 'CGPA Maintenance Tips', 'Daily Time Blocking'] });

    const goalStr = goal === 'placements' ? 'On-Campus Placements' : goal === 'internships' ? 'Secure Internships' : goal === 'startup' ? 'Build Startup' : 'Freelancing';
    const finalResources = goal === 'placements' ? ['Striver SDE Sheet', 'Pramp Mock Interviews', 'Resume ATS Screeners'] : goal === 'internships' ? ['Wellfound (AngelList)', 'Cold Emailing Guide', 'LinkedIn Optimization'] : ['Y Combinator Startup School', 'Upwork Mastery', 'Fiverr Pro Profile'];
    nodes.push({ id: 'goal', position: [0, 5, 0], color: COLORS.career, label: goalStr, size: 1.5, title: `Target: ${goalStr}`, description: 'Your ultimate milestone.', resources: finalResources });

    // Language Nodes
    if (Array.isArray(languages) && languages.length > 0 && !languages.includes('notsure')) {
      const topLang = languages[0].toUpperCase();
      const langResources = topLang === 'C++' ? ['Love Babbar C++', 'Abdul Bari (Udemy)'] : topLang === 'PYTHON' ? ['Corey Schafer YouTube', 'Python Crash Course'] : topLang === 'JAVA' ? ['Kunal Kushwaha Java', 'Head First Java'] : ['Namaste JavaScript', 'MDN Docs'];
      nodes.push({ id: 'lang', position: [-2, -2, 0], color: COLORS.tech, label: `Master ${topLang}`, size: 1, title: `Core Language: ${topLang}`, description: 'Strengthen your syntax, internals, and OOP basics.', resources: langResources });
      connections.push({ from: 'start', to: 'lang' });
      connections.push({ from: 'lang', to: 'dsa' });
    }

    nodes.push({ id: 'dsa', position: [0, -1, 0], color: COLORS.exam, label: 'DSA Core', size: 1.1, title: 'Data Structures & Algorithms', description: 'Crucial for logic building and clearing online assessments.', resources: ['NeetCode 150', 'TakeUForward (Striver)', 'GeeksforGeeks'] });
    if (!connections.find(c => c.to === 'dsa')) connections.push({ from: 'start', to: 'dsa' });

    if (Array.isArray(fields)) {
       fields.forEach((f, idx) => {
         const offsets = [[-3, 2, 0], [3, 2, 0], [0, 2, -2], [-2, 3, 2], [2, 3, -2]];
         const pos = offsets[idx % offsets.length] as [number, number, number];
         
         const fieldNames: Record<string, string> = { web: 'Web Dev', app: 'App Dev', ai: 'Data Science', cyber: 'Cybersecurity', cloud: 'Cloud', devops: 'DevOps', cp: 'Comp. Prog', game: 'Game Dev' };
         const fieldRes: Record<string, string[]> = { web: ['The Odin Project', 'React Docs', 'FrontendMasters'], app: ['Flutter Docs', 'Android Dev by Google', 'Swift UI Tutorials'], ai: ['Andrew Ng ML', 'Fast.ai', 'Kaggle Kernels'], cyber: ['TryHackMe', 'HackTheBox', 'PortSwigger Academy'], cloud: ['AWS Cloud Practitioner', 'A Cloud Guru', 'Azure Fundamentals'], devops: ['TechWorld with Nana', 'KodeKloud', 'Docker Docs'], cp: ['CodeForces', 'AtCoder', 'Competitive Programmer Handbook'], game: ['Brackeys Unity', 'Unreal Engine Docs', 'GameMaker Studio'] };
         
         const fLabel = fieldNames[f] || f;
         const resArray = fieldRes[f] || [`${fLabel} Official Docs`, `Udemy ${fLabel} Bootcamp`, `Awesome ${fLabel} GitHub Repo`];
         
         nodes.push({ id: `field_${f}`, position: pos, color: COLORS.tech, label: fLabel, size: 1.1, title: `${fLabel} Mastery`, description: `Build projects and deeply understand ${fLabel} architecture.`, resources: resArray });
         connections.push({ from: 'dsa', to: `field_${f}` });
         
         nodes.push({ id: `proj_${f}`, position: [Math.sign(pos[0]) * 1.5, pos[1]+1.5, pos[2]*0.8], color: COLORS.uni, label: `${fLabel} Project`, size: 0.9, title: `Capstone Project (${fLabel})`, description: 'Build and deploy a real-world application.', resources: ['GitHub Actions / CI-CD', 'Vercel / Heroku Deployment', 'ProductHunt Launch Strategy'] });
         connections.push({ from: `field_${f}`, to: `proj_${f}` });
         connections.push({ from: `proj_${f}`, to: 'goal' });
       });
    } else {
       connections.push({ from: 'dsa', to: 'goal' });
    }
  }

  return { nodes, connections };
}

function generateDefaultRoadmap() {
  return {
    nodes: [
      { id: 'start', position: [0, -2, 0] as [number, number, number], color: COLORS.school, label: 'Start', size: 1, title: 'Starting Point', description: 'Take the quiz to personalize this roadmap.', resources: [] },
      { id: 'end', position: [0, 2, 0] as [number, number, number], color: COLORS.career, label: 'Career', size: 1.5, title: 'Career', description: 'Your dream job awaits.', resources: [] },
    ],
    connections: [
      { from: 'start', to: 'end' }
    ]
  }
}
// -------------------------------------------------------------------------------------

function GalaxyScene({ onNodeClick, activeNode, nodes, connections }: { onNodeClick: (node: string) => void; activeNode: string | null; nodes: NodeData[], connections: ConnData[] }) {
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

export default function Roadmap() {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  
  // Load personalized roadmap from quiz answers
  const roadmapData = useMemo(() => {
    let quizData = null;
    const stored = localStorage.getItem('quizAnswers');
    if (stored) {
      try { quizData = JSON.parse(stored); } catch (e) {}
    }
    return generateRoadmap(quizData);
  }, []);

  const selectedNode = selectedNodeId ? roadmapData.nodes.find(n => n.id === selectedNodeId) : null;

  return (
    <div className="h-[calc(100vh-3.5rem)] md:h-[calc(100vh-4rem)] flex flex-col relative w-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border/30 glass-card rounded-none z-10 sm:relative absolute top-0 w-full">
        <PageHeader 
          title="Career Galaxy" 
          subtitle="Your Personalized 3D Engineering Roadmap"
          showBack={true}
          backTo="/"
          className="mb-0"
        />
      </div>
      
      {/* Info Panel */}
      <div className="absolute top-36 sm:top-24 right-4 z-10 w-80 hidden lg:block">
        <Card className="glass-card border-border/30">
          <CardContent className="p-4">
            {selectedNode ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <h3 className="font-display font-semibold">{selectedNode.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{selectedNode.description}</p>
                {selectedNode.resources.length > 0 && (
                  <div className="space-y-2 mt-4 pt-4 border-t border-border/30">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-primary">High-Yield Resources</p>
                    <div className="flex flex-col gap-1.5">
                      {selectedNode.resources.map((r) => (
                        <div key={r} className="flex items-center gap-2 text-xs text-foreground bg-primary/10 px-2.5 py-2 rounded border border-primary/20">
                          <ChevronRight className="w-3 h-3 text-secondary flex-shrink-0" /> <span className="font-medium text-primary-foreground">{r}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <h3 className="font-display font-semibold">Career Galaxy</h3>
                </div>
                <p className="text-xs text-muted-foreground mb-3">
                  This roadmap is exclusively generated based on your Quiz profile.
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
      {selectedNode && (
        <div className="lg:hidden absolute bottom-0 left-0 right-0 p-4 glass-card border-t border-border/30 z-20 shadow-[-0_10px_40px_rgba(0,0,0,0.8)] max-h-56 overflow-y-auto">
          <p className="text-sm font-bold text-gradient-purple">{selectedNode.title}</p>
          <p className="text-xs text-muted-foreground mt-1">{selectedNode.description}</p>
          {selectedNode.resources.length > 0 && (
            <div className="mt-4 space-y-1.5 pt-3 border-t border-border/50">
              <p className="text-[10px] font-bold text-primary uppercase tracking-wider">Top Resources</p>
              <div className="flex flex-wrap gap-2">
                {selectedNode.resources.map((r) => (
                   <span key={r} className="px-2 py-1.5 rounded-sm bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/20 text-white font-medium text-[10px] whitespace-nowrap shadow-sm">
                     {r}
                   </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      
      {/* 3D Canvas */}
      <div className="flex-1 w-full bg-background relative -mt-16 sm:mt-0">
        <Suspense fallback={
          <div className="h-full flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-sm text-muted-foreground">Loading Your Personal Galaxy...</p>
            </div>
          </div>
        }>
          <Canvas 
            camera={{ position: [0, 5, 12], fov: 60 }}
            style={{ background: 'linear-gradient(to bottom, #0f172a, #1e1b4b)' }}
            className="w-full h-full"
          >
            <GalaxyScene 
              onNodeClick={setSelectedNodeId} 
              activeNode={selectedNodeId}
              nodes={roadmapData.nodes}
              connections={roadmapData.connections}
            />
          </Canvas>
        </Suspense>
      </div>
    </div>
  );
}
