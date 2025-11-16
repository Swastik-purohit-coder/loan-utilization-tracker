import { useState, useRef, useEffect } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { 
  MessageCircle, 
  X, 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX,
  Bot,
  User,
  Languages,
  Phone
} from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  language?: string;
}

interface AIChatbotProps {
  userType: 'beneficiary' | 'agency' | 'officer';
  currentUser: any;
}

export function AIChatbot({ userType, currentUser }: AIChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: 'Namaste! I am Sahayak, your AI assistant. How can I help you today with your loan verification process?',
      timestamp: new Date(),
      language: 'en'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const languages = [
    { code: 'en', name: 'English', native: 'English' },
    { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
    { code: 'bn', name: 'Bengali', native: 'বাংলা' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు' }
  ];

  const commonQuestions = {
    beneficiary: [
      "How do I submit proof of asset purchase?",
      "Why was my document rejected?",
      "What is the status of my loan?",
      "How to take a clear photo for verification?",
      "When will my submission be reviewed?"
    ],
    agency: [
      "How to enter beneficiary data?",
      "What documents are required for verification?",
      "How to track verification progress?",
      "What are the data validation rules?",
      "How to generate reports?"
    ],
    officer: [
      "How to review submissions efficiently?",
      "What do AI confidence scores mean?",
      "How to handle flagged submissions?",
      "What are common rejection reasons?",
      "How to use the verification dashboard?"
    ]
  };

  const responses = {
    "submit proof": "To submit asset proof: 1) Go to 'Upload Evidence' in the menu, 2) Take a clear photo showing the entire asset, 3) Ensure good lighting and readable serial numbers, 4) Add a brief description, 5) Submit. The system will automatically add geo-tag and timestamp.",
    "document rejected": "Documents may be rejected for: unclear images, missing serial numbers, wrong asset type, poor lighting, or location mismatch. Check the rejection reason in your Submission History and resubmit with corrections.",
    "loan status": "You can check your loan status in the 'Loan Status' section. It shows disbursement details, verification progress, and current stage of the approval process.",
    "clear photo": "For clear photos: 1) Use good lighting (natural light preferred), 2) Clean camera lens, 3) Hold phone steady, 4) Capture entire asset in frame, 5) Ensure serial numbers are visible, 6) Avoid shadows or reflections.",
    "review time": "Submissions typically take 2-3 business days for review. You'll receive notifications when status changes. Check 'Submission History' for real-time updates.",
    "default": "I understand you need help. Could you please rephrase your question? You can also try one of the common questions below, or I can connect you with a human support agent."
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const getResponse = (message: string): string => {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('submit') || lowerMessage.includes('upload') || lowerMessage.includes('proof')) {
      return responses["submit proof"];
    }
    if (lowerMessage.includes('reject') || lowerMessage.includes('denied')) {
      return responses["document rejected"];
    }
    if (lowerMessage.includes('status') || lowerMessage.includes('progress')) {
      return responses["loan status"];
    }
    if (lowerMessage.includes('photo') || lowerMessage.includes('picture') || lowerMessage.includes('clear')) {
      return responses["clear photo"];
    }
    if (lowerMessage.includes('review') || lowerMessage.includes('time') || lowerMessage.includes('when')) {
      return responses["review time"];
    }
    
    return responses["default"];
  };

  const sendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: getResponse(inputMessage),
        timestamp: new Date(),
        language: selectedLanguage
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);

    setInputMessage('');
  };

  const handleQuickQuestion = (question: string) => {
    setInputMessage(question);
    sendMessage();
  };

  const toggleListening = () => {
    setIsListening(!isListening);
    // In a real implementation, this would start/stop speech recognition
  };

  const toggleSpeaking = () => {
    setIsSpeaking(!isSpeaking);
    // In a real implementation, this would start/stop text-to-speech
  };

  const connectToHuman = () => {
    const humanMessage: Message = {
      id: Date.now().toString(),
      type: 'bot',
      content: "I'm connecting you to a human support agent. Please wait while we find someone to help you. Expected wait time: 2-3 minutes.",
      timestamp: new Date()
    };
    setMessages(prev => [...prev, humanMessage]);
  };

  if (!isOpen) {
    return (
      <>
        {/* Welcome Speech Bubble */}
        {showWelcome && (
          <div 
            className="fixed bottom-24 right-8 z-50 animate-in fade-in slide-in-from-bottom-2 duration-500"
            style={{ maxWidth: '200px' }}
          >
            <div className="relative bg-blue-600 text-white px-4 py-3 rounded-2xl shadow-lg">
              <button
                onClick={() => setShowWelcome(false)}
                className="absolute -top-2 -right-2 w-5 h-5 bg-gray-600 hover:bg-gray-700 rounded-full flex items-center justify-center text-white text-xs"
              >
                ×
              </button>
              <p className="text-sm">How may I help you?</p>
              {/* Speech bubble pointer */}
              <div 
                className="absolute -bottom-2 right-8 w-4 h-4 bg-blue-600 transform rotate-45"
                style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
              />
            </div>
          </div>
        )}

        {/* Chatbot Button */}
        <Button
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg z-50"
          onClick={() => {
            setIsOpen(true);
            setShowWelcome(false);
          }}
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-80 h-96 z-50">
      <Card className="h-full flex flex-col shadow-xl">
        <CardHeader className="p-4 bg-blue-600 text-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              <div>
                <CardTitle className="text-sm">Sahayak AI Assistant</CardTitle>
                <p className="text-xs opacity-90">Always here to help</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <select 
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="text-xs bg-blue-700 border-blue-500 rounded px-2 py-1"
              >
                {languages.map(lang => (
                  <option key={lang.code} value={lang.code}>
                    {lang.native}
                  </option>
                ))}
              </select>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="h-6 w-6 p-0 text-white hover:bg-blue-700"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex-1 p-0 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
                    message.type === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {message.type === 'bot' && <Bot className="h-4 w-4 mt-0.5 flex-shrink-0" />}
                    {message.type === 'user' && <User className="h-4 w-4 mt-0.5 flex-shrink-0" />}
                    <p>{message.content}</p>
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          <div className="p-3 border-t bg-gray-50">
            <p className="text-xs text-gray-600 mb-2">Quick questions:</p>
            <div className="space-y-1">
              {commonQuestions[userType].slice(0, 2).map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="text-xs h-7 w-full justify-start"
                  onClick={() => handleQuickQuestion(question)}
                >
                  {question}
                </Button>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <div className="p-3 border-t">
            <div className="flex gap-2 mb-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Type your question..."
                className="text-sm"
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              />
              <Button
                size="sm"
                onClick={sendMessage}
                disabled={!inputMessage.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleListening}
                  className={`h-7 px-2 ${isListening ? 'bg-red-100 text-red-600' : ''}`}
                >
                  {isListening ? <MicOff className="h-3 w-3" /> : <Mic className="h-3 w-3" />}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleSpeaking}
                  className={`h-7 px-2 ${isSpeaking ? 'bg-blue-100 text-blue-600' : ''}`}
                >
                  {isSpeaking ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
                </Button>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={connectToHuman}
                className="h-7 px-2 text-xs"
              >
                <Phone className="h-3 w-3 mr-1" />
                Human Help
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}