import React, { useState, useRef, useEffect } from 'react';
import { sendChatMessage, SYSTEM_PROMPT } from '../api/chat';
import type { Message } from '../api/chat';
import './Chatbot.css';

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'system', content: SYSTEM_PROMPT },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initial greeting if no user interaction yet (besides system prompt)
  useEffect(() => {
    if (messages.length === 1) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: '안녕하세요! 어떤 주제나 난이도로 영어 단어를 배우고 싶으신가요?',
        },
      ]);
    }
  }, [messages.length]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: inputValue.trim() };
    const newMessages = [...messages, userMessage];

    setMessages(newMessages);
    setInputValue('');
    setIsLoading(true);

    try {
      const responseMessage = await sendChatMessage(newMessages);
      setMessages((prev) => [...prev, responseMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: '죄송합니다, 오류가 발생했습니다. 잠시 후 다시 시도해주세요.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">영어 단어 퀴즈 챗봇</div>
      
      <div className="chatbot-messages">
        {messages.filter(m => m.role !== 'system').map((msg, index) => (
          <div key={index} className={`message ${msg.role}`}>
            {msg.content.split('\n').map((line, i) => (
              <React.Fragment key={i}>
                {line}
                <br />
              </React.Fragment>
            ))}
          </div>
        ))}
        {isLoading && (
          <div className="message assistant">
            <div className="loading-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="chatbot-input-area" onSubmit={handleSubmit}>
        <input
          type="text"
          className="chatbot-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="주제나 난이도를 입력해보세요..."
          disabled={isLoading}
        />
        <button type="submit" className="chatbot-button" disabled={isLoading || !inputValue.trim()}>
          전송
        </button>
      </form>
    </div>
  );
}
