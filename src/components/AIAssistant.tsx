import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface AIAssistantProps {
  lang?: "ar" | "en";
}

const AIAssistant = ({ lang = "ar" }: AIAssistantProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Array<{ type: 'user' | 'ai', content: string }>>([]);

  const content = {
    ar: {
      title: "مساعد الشاهين الذكي",
      placeholder: "اسأل عن أنواع الشاشات، المقاسات، الأسعار...",
      send: "إرسال",
      defaultMessage: "مرحباً! أنا مساعدك الذكي. يمكنني مساعدتك في:\n• أنواع الشاشات المتاحة\n• المقاسات والمواصفات\n• متطلبات الكهرباء\n• أوقات التسليم\n• الأسعار التقريبية\n\nما الذي تريد معرفته؟"
    },
    en: {
      title: "AL Shaheen AI Assistant",
      placeholder: "Ask about screen types, sizes, pricing...",
      send: "Send",
      defaultMessage: "Hello! I'm your AI assistant. I can help you with:\n• Available screen types\n• Sizes and specifications\n• Power requirements\n• Delivery times\n• Approximate pricing\n\nWhat would you like to know?"
    }
  };

  const t = content[lang];

  const handleSendMessage = () => {
    if (!message.trim()) return;

    setMessages(prev => [
      ...prev,
      { type: 'user', content: message },
      { type: 'ai', content: "شكراً لسؤالك! سأقوم بالرد عليك قريباً. في الوقت الحالي، يرجى التواصل معنا مباشرة عبر واتساب للحصول على إجابة فورية." }
    ]);
    setMessage("");
  };

  return (
    <>
      {/* AI Assistant Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-20 ${lang === "ar" ? "left-4" : "right-4"} z-50 w-14 h-14 rounded-full bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-lg ${isOpen ? "hidden" : "flex"} items-center justify-center`}
      >
        <MessageCircle className="w-6 h-6" />
      </Button>

      {/* AI Assistant Chat Window */}
      {isOpen && (
        <Card className={`fixed bottom-4 ${lang === "ar" ? "left-4" : "right-4"} z-50 w-80 h-96 flex flex-col shadow-xl`}>
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h3 className="font-semibold text-sm">{t.title}</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages.length === 0 && (
              <div className="text-sm text-muted-foreground whitespace-pre-line">
                {t.defaultMessage}
              </div>
            )}
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`text-sm p-2 rounded-lg ${
                  msg.type === 'user'
                    ? 'bg-primary text-primary-foreground ml-4'
                    : 'bg-muted text-muted-foreground mr-4'
                }`}
              >
                {msg.content}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex space-x-2 rtl:space-x-reverse">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.placeholder}
                className="flex-1"
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <Button
                onClick={handleSendMessage}
                size="sm"
                className="px-3"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
};

export default AIAssistant;