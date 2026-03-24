import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PageHeader } from '@/components/PageHeader';
import { Send, Mic, Bot, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';

interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
}

const QUICK_PROMPTS = [
  'Create a weekly study schedule for me',
  'What are the best resources for my current level?',
  'How do I stay motivated when it gets hard?',
  'Explain the top careers in my target field',
];

export default function Coach() {
  const { user, profile } = useAuth();
  
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Load specialized context based on quiz data
  const quizContext = useRef<string>('');

  // Auto-scroll
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Init chat session
  useEffect(() => {
    async function initSession() {
      // 1. Load Quiz Context
      let qData = profile?.quiz_data;
      if (!qData) {
        try {
          const stored = localStorage.getItem('quizAnswers');
          if (stored) qData = JSON.parse(stored);
        } catch (e) {}
      }
      
      if (qData) {
        quizContext.current = `[USER CONTEXT] The student's exact quiz profile data (JSON): ${JSON.stringify(qData)}`;
      } else {
        quizContext.current = "System Persona: You are 'The Oracle', an AI career counselor.";
      }

      // 2. Load or Create Supabase Chat Session
      if (user) {
        const { data, error } = await supabase
          .from('chat_sessions')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(1);
          
        if (data && data.length > 0) {
          setSessionId(data[0].id);
          // Load previous messages (filtering out system messages for UI)
          const parsed = (data[0].messages || []) as unknown as Message[];
          setMessages(parsed.filter(m => m.role !== 'system'));
        } else {
          // Create new session
          const { data: newSession, error: insertError } = await supabase
            .from('chat_sessions')
            .insert([{ user_id: user.id, title: 'Career Guidance', messages: [] }])
            .select()
            .single();
            
          if (newSession) setSessionId(newSession.id);
        }
      }
    }
    
    initSession();
  }, [user, profile]);

  const saveMessagesToDb = async (newMessages: Message[]) => {
    if (!user || !sessionId) return;
    await supabase.from('chat_sessions').update({ messages: newMessages as unknown as any }).eq('id', sessionId);
  };

  const sendMessage = async (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content };
    const currentMessages = [...messages, userMessage];
    
    setMessages(currentMessages);
    setInput('');
    setIsLoading(true);

    const assistantId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, { id: assistantId, role: 'assistant', content: '' }]);

    let finalAssistantContent = '';

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      // Construct payload with system message first
      const payloadMessages = [
        { role: 'system', content: quizContext.current },
        ...currentMessages.map(m => ({ role: m.role, content: m.content }))
      ];

      if (supabaseUrl && supabaseKey) {
        try {
          const response = await fetch(`${supabaseUrl}/functions/v1/career-coach`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${supabaseKey}`,
            },
            body: JSON.stringify({ messages: payloadMessages }),
          });

          if (response.ok) {
            const reader = response.body?.getReader();
            const decoder = new TextDecoder();

            while (reader) {
              const { done, value } = await reader.read();
              if (done) break;
              const chunk = decoder.decode(value, { stream: true });
              const lines = chunk.split('\n');
              for (const line of lines) {
                if (line.startsWith('data: ') && line !== 'data: [DONE]') {
                  try {
                    const data = JSON.parse(line.slice(6));
                    const delta = data.choices?.[0]?.delta?.content;
                    if (delta) {
                      finalAssistantContent += delta;
                      setMessages(prev =>
                        prev.map(m =>
                          m.id === assistantId ? { ...m, content: finalAssistantContent } : m
                        )
                      );
                    }
                  } catch (_e) {}
                }
              }
            }
            
            // Save to DB after streaming completes
            await saveMessagesToDb([...currentMessages, { id: assistantId, role: 'assistant', content: finalAssistantContent }]);
            setIsLoading(false);
            return;
          }
        } catch (apiError) {
          console.error("AI Edge Function failed:", apiError);
          setMessages(prev =>
            prev.map(m =>
              m.id === assistantId
                ? { ...m, content: "Error: Could not connect to the AI Oracle Database. Please ensure Supabase is online and the Edge Function is deployed." }
                : m
            )
          );
          setIsLoading(false);
          return;
        }
      } else {
        throw new Error("Missing Supabase URL or Key. Cannot use Demo Mode.");
      }

    } catch (e) {
      console.error(e);
      setMessages(prev =>
        prev.map(m =>
          m.id === assistantId
            ? { ...m, content: "Live AI mode is strictly enforced. Please connect your database." }
            : m
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const toggleVoice = () => {
    setIsListening(prev => {
      if (!prev) setTimeout(() => setIsListening(false), 3000);
      return !prev;
    });
  };

  return (
    <div className="h-[calc(100vh-3.5rem)] md:h-[calc(100vh-4rem)] flex flex-col">
      <div className="p-4 border-b border-border glass-card rounded-none">
        <PageHeader title="The Oracle" subtitle="Your AI Career Counselor" backTo="/" className="mb-0" />
      </div>

      <ScrollArea className="flex-1 p-4 bg-background">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6 neon-glow-purple">
              <Bot className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-xl font-display font-semibold mb-2">Welcome to The Oracle</h2>
            <p className="text-muted-foreground mb-6 max-w-md">
              I'm your personalized AI engineering career counselor. Ask me anything about your current goals, preparing for exams, or building tech skills.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {QUICK_PROMPTS.map(prompt => (
                <Button
                  key={prompt}
                  variant="outline"
                  size="sm"
                  className="border-border/50 hover:bg-primary/10 hover:border-primary/50"
                  onClick={() => sendMessage(prompt)}
                >
                  {prompt}
                </Button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4 max-w-3xl mx-auto pb-4">
            {messages.map(message => (
              <div key={message.id} className={cn('flex gap-3 message-enter', message.role === 'user' ? 'justify-end' : 'justify-start')}>
                {message.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="w-4 h-4 text-primary" />
                  </div>
                )}
                <Card className={cn('max-w-[85%] p-3.5', message.role === 'user' ? 'bg-primary text-primary-foreground' : 'glass-card border-border/30')}>
                  {message.content ? (
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">
                      {message.content}
                    </p>
                  ) : (
                    <div className="flex gap-1 py-1">
                      <div className="typing-dot" /><div className="typing-dot" /><div className="typing-dot" />
                    </div>
                  )}
                </Card>
                {message.role === 'user' && (
                  <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <User className="w-4 h-4 text-secondary" />
                  </div>
                )}
              </div>
            ))}
            {isLoading && messages[messages.length - 1]?.role === 'user' && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center mt-1">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <Card className="glass-card border-border/30 p-3.5"><div className="flex gap-1"><div className="typing-dot" /><div className="typing-dot" /><div className="typing-dot" /></div></Card>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        )}
      </ScrollArea>

      <div className="p-4 border-t border-border bg-background glass-card rounded-none z-10">
        <form
          onSubmit={e => { e.preventDefault(); sendMessage(input); }}
          className="flex gap-2 max-w-3xl mx-auto"
        >
          <Button
            type="button" variant="outline" size="icon"
            className={cn('flex-shrink-0 border-border/50', isListening && 'bg-primary text-primary-foreground animate-pulse')}
            onClick={toggleVoice}
          >
            <Mic className="w-4 h-4" />
          </Button>
          <Input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask your AI mentor..."
            className="bg-input/50 border-border/50 focus:border-primary"
            disabled={isLoading}
          />
          <Button type="submit" className="btn-gradient flex-shrink-0" disabled={isLoading || !input.trim()}>
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
