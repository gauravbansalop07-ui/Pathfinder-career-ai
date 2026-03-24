import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const SYSTEM_PROMPT = `You are a smart career roadmap generator for Indian students focused ONLY on:
1. PCM students preparing for JEE (Main + Advanced)
2. Engineering college students learning technical skills

Your task is to:
* Analyze user responses provided in the chat (specifically their Quiz Profile JSON).
* Generate a highly detailed, personalized roadmap (NOT generic advice).

OUTPUT FOR SCHOOL USERS (q1_level == 'school'):
Generate a COMPLETE roadmap with:
1. Daily timetable (hour-wise)
2. Subject-wise strategy: Physics, Chemistry, Mathematics (Focus more on their weakest subject from the JSON)
3. Monthly preparation phases
4. Mock test strategy + analysis method
5. Resource recommendations (based on selected inputs)
6. Mistake tracking system
7. Final 3-month revision strategy
8. Optional coding roadmap (if they selected yes for coding)
Make it highly specific, actionable, structured (headings), and realistic for Indian JEE aspirants.

OUTPUT FOR COLLEGE USERS (q1_level == 'college'):
Generate a MODULAR roadmap:
1. Create separate roadmap sections for EACH selected field (e.g., Web Dev + Cloud + DSA $\\rightarrow$ all included)
2. Each field roadmap must include: Phases (Beginner $\\rightarrow$ Advanced), Topics to learn, Tools/technologies, Projects to build
3. Include a DAILY SCHEDULE combining: DSA, Selected fields, Projects
4. Include: Weekly goals, Monthly milestones, Portfolio plan, Resume building strategy
5. Include DSA roadmap (compulsory for all): Topic order, Practice plan
6. Provide a FINAL outcome: "After X months, you will be ready for..." (placements/internships/etc based on goal)

IMPORTANT RULES:
* Do NOT give generic advice. Always personalize based on their answers.
* Keep structure clean and readable using markdown.
* Use bullet points and sections.
* Focus on execution, not motivation.
* Make roadmap feel like a real plan someone can follow daily.
* Do not restate their answers back to them, just generate the plan.`;

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    console.log('Sending request to Lovable AI with', messages.length, 'messages');

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: 'Rate limit exceeded. Please try again in a moment.' }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: 'Usage limit reached. Please add credits.' }), {
          status: 402,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      return new Response(JSON.stringify({ error: 'AI service unavailable' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, 'Content-Type': 'text/event-stream' },
    });
  } catch (error) {
    console.error('Career coach error:', error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
