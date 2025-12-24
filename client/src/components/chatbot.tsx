import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bot, X, Send, MapPin, Leaf, Users } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  language?: string;
  suggestions?: string[];
  destinations?: string[];
}

interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Chatbot({ isOpen, onClose }: ChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Namaste! I'm your Jharkhand tourism guide. I can help you in English, Hindi, or regional languages. How can I assist you today? नमस्ते! मैं झारखंड पर्यटन गाइड हूं।",
      timestamp: new Date(),
      language: "en",
      suggestions: [
        "Tell me about waterfalls in Jharkhand",
        "Plan a 3-day eco-friendly trip",
        "What are the best tribal villages to visit?",
        "झारखंड में कौन से त्योहार मनाए जाते हैं?"
      ]
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [currentLanguage, setCurrentLanguage] = useState("en");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const languages = [
    { code: "en", name: "English", flag: "🇬🇧" },
    { code: "hi", name: "हिंदी", flag: "🇮🇳" },
    { code: "bn", name: "বাংলা", flag: "🇧🇩" },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const sendMessage = async (messageText: string) => {
    if (!messageText.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      role: "user",
      content: messageText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const chatHistory = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const response = await apiRequest("POST", "/api/chat", {
        message: messageText,
        language: currentLanguage,
        chatHistory: chatHistory.slice(-10) // Last 10 messages for context
      });
      
      const result = await response.json();

      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: result.message,
        timestamp: new Date(),
        language: result.language,
        suggestions: result.suggestions,
        destinations: result.destinations
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage: ChatMessage = {
        role: "assistant",
        content: currentLanguage === "hi" 
          ? "क्षमा करें, कुछ गलत हुआ है। कृपया पुनः प्रयास करें।"
          : "Sorry, something went wrong. Please try again.",
        timestamp: new Date(),
        language: currentLanguage
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    sendMessage(suggestion);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputMessage);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl h-[600px] flex flex-col">
        <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg">Jharkhand Tourism Assistant</CardTitle>
              <p className="text-sm text-muted-foreground">Multilingual AI Guide</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <select
              value={currentLanguage}
              onChange={(e) => setCurrentLanguage(e.target.value)}
              className="text-xs border rounded px-2 py-1 bg-background"
              data-testid="language-selector"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.name}
                </option>
              ))}
            </select>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              data-testid="close-chatbot"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col space-y-4 overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {messages.map((message, index) => (
              <div key={index} className="space-y-2">
                <div
                  className={`flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg px-4 py-2 ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                    data-testid={`chat-message-${index}`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    <p className="text-xs opacity-70 mt-1">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>

                {/* Suggestions */}
                {message.role === "assistant" && message.suggestions && message.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-2 ml-2">
                    {message.suggestions.map((suggestion, suggestionIndex) => (
                      <Button
                        key={suggestionIndex}
                        variant="outline"
                        size="sm"
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="text-xs h-auto py-1 px-2"
                        data-testid={`suggestion-${suggestionIndex}`}
                      >
                        {suggestion}
                      </Button>
                    ))}
                  </div>
                )}

                {/* Destinations */}
                {message.role === "assistant" && message.destinations && message.destinations.length > 0 && (
                  <div className="flex flex-wrap gap-2 ml-2">
                    {message.destinations.map((destination, destIndex) => (
                      <Badge key={destIndex} variant="secondary" className="text-xs">
                        <MapPin className="w-3 h-3 mr-1" />
                        {destination}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-muted rounded-lg px-4 py-2 max-w-[80%]">
                  <div className="flex items-center space-x-2">
                    <div className="animate-pulse flex space-x-1">
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                    </div>
                    <span className="text-sm text-muted-foreground">Thinking...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="flex space-x-2">
            <Input
              ref={inputRef}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={
                currentLanguage === "hi"
                  ? "अपना सवाल यहाँ टाइप करें..."
                  : currentLanguage === "bn"
                  ? "আপনার প্রশ্ন এখানে টাইপ করুন..."
                  : "Type your question here..."
              }
              disabled={isLoading}
              className="flex-1"
              data-testid="chat-input"
            />
            <Button
              type="submit"
              disabled={!inputMessage.trim() || isLoading}
              data-testid="send-message"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSuggestionClick("What are the top 5 destinations in Jharkhand?")}
              data-testid="quick-destinations"
            >
              <MapPin className="w-4 h-4 mr-2" />
              Top Destinations
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSuggestionClick("Plan a 3-day eco-friendly trip")}
              data-testid="quick-eco-trip"
            >
              <Leaf className="w-4 h-4 mr-2" />
              Eco Trip
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSuggestionClick("Tell me about tribal culture")}
              data-testid="quick-culture"
            >
              <Users className="w-4 h-4 mr-2" />
              Culture
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}