import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Send, Sparkles, Flame, Calendar, Loader2 } from 'lucide-react';
import { useSpiritualGuidance, useProgress, type ConversationMessage } from '../hooks/useQueries';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ChatMessage {
  role: 'user' | 'guru';
  content: string;
  recommendations?: string[];
}

export function AIGuruChat() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const { getGuidance, isLoading } = useSpiritualGuidance();
  const { progress } = useProgress();
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();

    // Build conversation history for context (role-mapped for the hook)
    const history: ConversationMessage[] = messages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    // Optimistically add user message
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setInput('');

    getGuidance(
      { userInput: userMessage, history },
      {
        onSuccess: (data) => {
          setMessages((prev) => [
            ...prev,
            {
              role: 'guru',
              content: data.enrichedMessage,
              recommendations: data.recommendations,
            },
          ]);
        },
        onError: () => {
          setMessages((prev) => [
            ...prev,
            {
              role: 'guru',
              content:
                'I am here with you. Please take a deep breath and try again — the path of wisdom is always open.',
            },
          ]);
        },
      }
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as React.FormEvent);
    }
  };

  return (
    <Card className="border-saffron/30 bg-gradient-to-br from-saffron/5 to-transparent">
      <CardHeader>
        <div className="space-y-3">
          <CardTitle className="text-xl font-display flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-saffron" />
            AI Spiritual Guru
          </CardTitle>

          {progress && (
            <div className="flex gap-3 text-sm">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Flame className="h-4 w-4 text-saffron" />
                <span className="font-medium">{Number(progress.streakDays)} day streak</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Calendar className="h-4 w-4 text-sandalwood" />
                <span className="font-medium">{Number(progress.totalDays)} total days</span>
              </div>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Chat thread */}
        <ScrollArea className="h-[380px] w-full rounded-md border border-border/50 bg-background/50 p-4">
          {messages.length === 0 ? (
            <div className="flex h-full items-center justify-center text-center">
              <div className="space-y-3 max-w-sm">
                <img
                  src="/assets/generated/om-symbol.dim_256x256.png"
                  alt="Om"
                  className="h-16 w-16 mx-auto opacity-30"
                />
                <p className="text-sm font-medium text-foreground/70">
                  Namaste 🙏 I am your AI Spiritual Guru.
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Ask me anything about your journey — urges, meditation, mantras, motivation,
                  brahmacharya, or simply how you are feeling today.
                </p>
                <div className="flex flex-wrap gap-1.5 justify-center pt-1">
                  {[
                    'I\'m feeling an urge',
                    'How do I meditate?',
                    'I need motivation',
                    'Tell me about brahmacharya',
                  ].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => setInput(suggestion)}
                      className="text-xs px-2.5 py-1 rounded-full border border-saffron/40 text-saffron/80 hover:bg-saffron/10 transition-colors cursor-pointer"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.role === 'user' ? (
                    <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-primary/10 border border-primary/20 px-4 py-2.5">
                      <p className="text-sm text-foreground leading-relaxed">{message.content}</p>
                    </div>
                  ) : (
                    <div className="max-w-[88%] space-y-2.5">
                      <div className="rounded-2xl rounded-tl-sm bg-accent/20 border border-accent/30 px-4 py-3">
                        <div className="flex items-start gap-2 mb-1">
                          <Sparkles className="h-3.5 w-3.5 text-saffron mt-1 flex-shrink-0" />
                          <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">
                            {message.content}
                          </p>
                        </div>
                      </div>

                      {message.recommendations && message.recommendations.length > 0 && (
                        <div className="space-y-1.5 pl-2">
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Recommendations
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {message.recommendations.map((rec, i) => (
                              <Badge
                                key={i}
                                variant="outline"
                                className="text-xs border-sandalwood/50 text-foreground bg-sandalwood/10 whitespace-normal text-left h-auto py-1"
                              >
                                {rec}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {/* Typing indicator */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-tl-sm bg-accent/20 border border-accent/30 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-saffron animate-pulse" />
                      <div className="flex gap-1">
                        <span className="h-2 w-2 rounded-full bg-saffron/60 animate-bounce [animation-delay:0ms]" />
                        <span className="h-2 w-2 rounded-full bg-saffron/60 animate-bounce [animation-delay:150ms]" />
                        <span className="h-2 w-2 rounded-full bg-saffron/60 animate-bounce [animation-delay:300ms]" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>
          )}
        </ScrollArea>

        {/* Input area */}
        <form onSubmit={handleSubmit} className="flex gap-2 items-end">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask for guidance... (Enter to send, Shift+Enter for new line)"
            disabled={isLoading}
            className="flex-1 min-h-[44px] max-h-[120px] resize-none"
            rows={1}
          />
          <Button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="gap-2 shrink-0"
            size="default"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            Send
          </Button>
        </form>

        <p className="text-xs text-muted-foreground text-center">
          Wisdom drawn from the Bhagavad Gita, Upanishads, and teachings of the great masters
        </p>
      </CardContent>
    </Card>
  );
}
