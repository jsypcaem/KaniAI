'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/components/auth/auth-provider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Send, AlertTriangle, Lightbulb } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  isWarning?: boolean;
}

const MOCK_DIAGNOSES = {
  'fever|cough': { diagnosis: 'Respiratory Infection', severity: 'moderate', warning: true },
  'headache|fever': { diagnosis: 'Viral Infection', severity: 'moderate', warning: false },
  'chest pain': { diagnosis: 'Cardiac Concern - Requires Immediate Evaluation', severity: 'high', warning: true },
  'shortness of breath': { diagnosis: 'Respiratory Distress - Urgent', severity: 'high', warning: true },
  'nausea|vomiting': { diagnosis: 'Gastrointestinal Disorder', severity: 'mild', warning: false },
  'persistent cough': { diagnosis: 'Chronic Respiratory Condition', severity: 'moderate', warning: true },
};

export default function AIDiagnosisPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'ai',
      content: 'Hello! I\'m your AI diagnostic assistant. Please describe the patient\'s symptoms, and I\'ll help analyze potential conditions. Remember, this is for support only—always verify with clinical judgment.',
      isWarning: false,
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  if (!user || user.role !== 'staff' || user.position !== 'doctor') {
    return null;
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getAIDiagnosis = (symptoms: string) => {
    const lowerSymptoms = symptoms.toLowerCase();

    for (const [key, value] of Object.entries(MOCK_DIAGNOSES)) {
      if (key.split('|').some(s => lowerSymptoms.includes(s))) {
        return value;
      }
    }

    return {
      diagnosis: 'Unable to determine - please provide more specific symptoms',
      severity: 'unknown',
      warning: false,
    };
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const diagnosis = getAIDiagnosis(input);

    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'ai',
      content: `Based on the reported symptoms, potential condition: **${diagnosis.diagnosis}**

Severity Level: ${diagnosis.severity.toUpperCase()}

Recommended Actions:
${diagnosis.warning ? '⚠️ This requires urgent evaluation\n' : ''}
• Conduct thorough clinical examination
• Order relevant diagnostic tests
• Consider specialist consultation if needed
• Document all findings in patient record

Note: This is AI-assisted analysis only. Always apply clinical judgment and follow established protocols.`,
      isWarning: diagnosis.warning,
    };

    setMessages((prev) => [...prev, aiMessage]);
    setIsLoading(false);
  };

  return (
    <main className="fixed inset-0 top-0 flex flex-col pt-0 pb-24">
      {/* Header */}
      <div className="px-4 py-4 border-b border-border bg-white/95 backdrop-blur-sm">
        <h1 className="text-xl font-heading font-bold text-gray-900">AI Diagnostic Assistant</h1>
        <p className="text-xs text-gray-600 mt-0.5">Support tool for clinical decision-making</p>
      </div>

      {/* Chat Container - Full Height */}
      <div className="flex-1 overflow-hidden flex flex-col">
        <Card className="border-0 rounded-none shadow-none bg-white/80 backdrop-blur-sm flex-1 flex flex-col">
          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-xl ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(204,75%,45%)] text-white rounded-br-none'
                      : message.isWarning
                      ? 'bg-red-50 border border-red-200 text-gray-900 rounded-bl-none'
                      : 'bg-gray-50 border border-gray-200 text-gray-900 rounded-bl-none'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {message.role === 'ai' && message.isWarning && (
                      <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    )}
                    {message.role === 'ai' && !message.isWarning && (
                      <Lightbulb className="w-5 h-5 text-[hsl(204,75%,38%)] flex-shrink-0 mt-0.5" />
                    )}
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl rounded-bl-none">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" />
                    <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0.4s' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </CardContent>

          {/* Warning Banner */}
          <div className="border-t border-border bg-yellow-50/50 px-4 py-3">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-yellow-800">
                <strong>AI Assistant Notice:</strong> This tool provides diagnostic suggestions only. Always verify findings with clinical examination and established protocols. Not for replacement of professional medical judgment.
              </p>
            </div>
          </div>
        </Card>

        {/* Input Area */}
        <div className="border-t border-border bg-white/95 backdrop-blur-sm p-4">
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe patient symptoms..."
              className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(204,75%,38%)]/30 focus:border-[hsl(204,75%,38%)] outline-none transition-all text-sm"
              disabled={isLoading}
            />
            <Button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="px-4 h-10 bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] hover:from-[hsl(204,75%,33%)] hover:to-[hsl(174,85%,31%)] text-white font-semibold rounded-xl shadow-md transition-all btn-press flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
}
