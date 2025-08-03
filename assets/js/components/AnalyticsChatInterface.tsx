import React, { useState, useRef, useEffect } from "react";
import { Socket } from "phoenix";

interface Message {
  id: string;
  type: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
  isComplete?: boolean;
}

interface AnalyticsChatInterfaceProps {
  analysisResults: any;
}

const AnalyticsChatInterface: React.FC<AnalyticsChatInterfaceProps> = ({
  analysisResults,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      type: "assistant",
      content: `안녕하세요! 분석 결과에 대해 질문해주세요.

현재 분석된 데이터:
• 총 ${analysisResults?.analysis_summary?.total_projects_analyzed?.toLocaleString() || 0}개 프로젝트 분석
• ${analysisResults?.analysis_summary?.high_risk_projects || 0}개 고위험 프로젝트 발견
• 분석 신뢰도 ${((analysisResults?.analysis_summary?.analysis_confidence || 0) * 100).toFixed(1)}%

예시 질문:
- 가장 위험한 패턴은 무엇인가요?
- 국가별 위험도를 자세히 설명해주세요
- 향후 모니터링 방안을 제안해주세요`,
      timestamp: new Date(),
      isComplete: true,
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const [currentStreamingId, setCurrentStreamingId] = useState<string | null>(
    null,
  );
  const [isTyping, setIsTyping] = useState(false);
  const [isUserTyping, setIsUserTyping] = useState(false);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const userTypingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const socketRef = useRef<Socket | null>(null);
  const channelRef = useRef<any>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingText]);

  // WebSocket 연결 설정
  useEffect(() => {
    const socket = new Socket("/socket", {
      params: { token: (window as any).userToken || "anonymous" },
    });

    socket.connect();
    socketRef.current = socket;

    // 채팅 채널 연결
    const channel = socket.channel("chat:analytics", {});
    channelRef.current = channel;

    // 채널 이벤트 리스너 설정
    channel
      .join()
      .receive("ok", () => {
        setIsConnected(true);
      })
      .receive("error", (resp) => {});

    // 사용자 메시지 수신
    channel.on("new_message", (payload) => {
      console.log("=== 새 메시지 수신 ===", payload);
      if (payload.role === "user") {
        console.log("다른 사용자의 메시지:", payload.content);
        // 다른 사용자 메시지 표시
        const newMessage: Message = {
          id: Date.now().toString() + "_other_user",
          type: "user",
          content: payload.content,
          timestamp: new Date(payload.timestamp),
          isComplete: true,
        };
        setMessages((prev) => [...prev, newMessage]);
        return;
      }
    });

    // 스트리밍 청크 수신
    channel.on("stream_chunk", (payload) => {
      console.log("=== 스트리밍 청크 수신 ===", payload.text);
      setStreamingText((prev) => {
        const newText = prev + payload.text;
        console.log("현재 스트리밍 텍스트 길이:", newText.length);
        return newText;
      });
    });

    // 메시지 완료
    channel.on("message_complete", (payload) => {
      console.log("=== 메시지 완료 ===", payload);
      const assistantMessage: Message = {
        id: currentStreamingId || Date.now().toString() + "_assistant",
        type: "assistant",
        content: payload.content,
        timestamp: new Date(),
        isComplete: true,
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setStreamingText("");
      setCurrentStreamingId(null);
      setIsLoading(false);
    });

    // 에러 처리
    channel.on("error", (payload) => {
      console.log("=== 에러 수신 ===", payload);
      const errorMessage: Message = {
        id: Date.now().toString() + "_error",
        type: "system",
        content: `오류: ${payload.message}`,
        timestamp: new Date(),
        isComplete: true,
      };

      setMessages((prev) => [...prev, errorMessage]);
      setStreamingText("");
      setCurrentStreamingId(null);
      setIsLoading(false);
    });

    // 타이핑 인디케이터
    channel.on("user_typing", (payload) => {
      console.log("=== 다른 사용자 타이핑 시작 ===", payload);
      // 자신의 타이핑이 아닌 경우만 표시
      if (payload.user_id !== (window as any).currentUserId) {
        setIsTyping(true);

        // 기존 타이머 제거
        if (typingTimeoutRef.current) {
          clearTimeout(typingTimeoutRef.current);
        }

        // 3초 후 타이핑 상태 해제
        typingTimeoutRef.current = setTimeout(() => {
          setIsTyping(false);
        }, 3000);
      }
    });
    channel.on("user_stopped_typing", (payload) => {
      console.log("타이핑 중지 이벤트 수신", payload);
      // 자신의 타이핑이 아닌 경우만 처리
      if (payload.user_id !== (window as any).currentUserId) {
        setIsTyping(false);

        // 타이머 제거
        if (typingTimeoutRef.current) {
          clearTimeout(typingTimeoutRef.current);
          typingTimeoutRef.current = null;
        }
      }
    });

    // 정리
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      if (userTypingTimeoutRef.current) {
        clearTimeout(userTypingTimeoutRef.current);
      }
      channel.leave();
      socket.disconnect();
    };
  }, [currentStreamingId]);

  // LLM을 통한 분석 기반 메시지 전송
  const sendAnalyticsMessage = (userMessage: string) => {
    if (!channelRef.current || !isConnected) {
      console.error("채널이 연결되지 않았습니다.");
      return;
    }

    // 분석 결과와 사용자 메시지를 별도로 서버에 전송
    const streamingId = Date.now().toString() + "_streaming";
    setCurrentStreamingId(streamingId);
    setStreamingText("");

    channelRef.current.push("send_analytics_message", {
      message: userMessage,
      analysis_context: {
        total_projects:
          analysisResults?.analysis_summary?.total_projects_analyzed || 0,
        high_risk_projects:
          analysisResults?.analysis_summary?.high_risk_projects || 0,
        medium_risk_projects:
          analysisResults?.analysis_summary?.medium_risk_projects || 0,
        analysis_confidence:
          analysisResults?.analysis_summary?.analysis_confidence || 0,
        key_insights:
          analysisResults?.key_insights?.map((insight: any) => insight.title) ||
          [],
        country_risk_data:
          analysisResults?.country_risk_data?.map((country: any) => ({
            country: country.country,
            risk_score: country.risk_score,
          })) || [],
      },
    });
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading || !isConnected) return;

    const userMessage: Message = {
      id: Date.now().toString() + "_user",
      type: "user",
      content: inputMessage.trim(),
      timestamp: new Date(),
      isComplete: true,
    };

    setMessages((prev) => [...prev, userMessage]);
    const messageToSend = inputMessage.trim();
    setInputMessage("");
    setIsLoading(true);

    try {
      // LLM을 통한 스트리밍 응답 요청
      sendAnalyticsMessage(messageToSend);
    } catch (error) {
      console.error("메시지 전송 중 오류:", error);
      const errorMessage: Message = {
        id: Date.now().toString() + "_error",
        type: "system",
        content:
          "죄송합니다. 메시지 전송 중 오류가 발생했습니다. 다시 시도해주세요.",
        timestamp: new Date(),
        isComplete: true,
      };
      setMessages((prev) => [...prev, errorMessage]);
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white flex items-center">
              🤖 AI 분석 보고서 채팅
            </h3>
            <p className="text-blue-100 text-sm mt-1">
              분석 결과에 대해 궁금한 점을 질문해보세요
            </p>
          </div>
          <div className="text-right">
            <div className="text-sm">
              {isConnected ? (
                <span className="text-green-200">🟢 연결됨</span>
              ) : (
                <span className="text-red-200">🔴 연결 중...</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="h-96 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-3xl px-4 py-3 rounded-lg ${
                message.type === "user"
                  ? "bg-blue-600 text-white"
                  : message.type === "system"
                    ? "bg-red-50 text-red-800 border border-red-200"
                    : "bg-white text-gray-800 shadow-sm border"
              }`}
            >
              <div className="whitespace-pre-line text-sm leading-relaxed">
                {message.content}
              </div>
              <div
                className={`text-xs mt-2 ${
                  message.type === "user"
                    ? "text-blue-100"
                    : message.type === "system"
                      ? "text-red-600"
                      : "text-gray-500"
                }`}
              >
                {message.timestamp.toLocaleTimeString("ko-KR", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            </div>
          </div>
        ))}

        {/* 스트리밍 메시지 표시 */}
        {streamingText && (
          <div className="flex justify-start">
            <div className="max-w-3xl px-4 py-3 rounded-lg bg-white text-gray-800 shadow-sm border">
              <div className="whitespace-pre-line text-sm leading-relaxed">
                {streamingText}
              </div>
              <div className="text-xs mt-2 text-gray-500">
                <span className="animate-pulse">AI가 응답 중...</span>
              </div>
            </div>
          </div>
        )}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-800 shadow-sm border px-4 py-3 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                <span className="text-sm text-gray-600">
                  AI가 분석 중입니다...
                </span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="border-t bg-white p-4">
        <div className="flex space-x-3">
          <textarea
            value={inputMessage}
            onChange={(e) => {
              const value = e.target.value;
              console.log("입력 변경:", value, "isUserTyping:", isUserTyping);
              setInputMessage(value);

              // 타이핑 인디케이터 전송
              if (value) {
                // 타이핑 시작
                if (!isUserTyping) {
                  console.log("타이핑 시작 이벤트 전송");
                  setIsUserTyping(true);
                  channelRef.current?.push("typing", {});
                }

                // 기존 타이머 제거
                if (userTypingTimeoutRef.current) {
                  clearTimeout(userTypingTimeoutRef.current);
                }

                // 1초 후 타이핑 중지 이벤트 전송 (디바운스)
                userTypingTimeoutRef.current = setTimeout(() => {
                  console.log("타이핑 중지 이벤트 전송 (타이머)");
                  setIsUserTyping(false);
                  channelRef.current?.push("stop_typing", {});
                }, 1000);
              } else {
                // 완전히 비었을 때
                if (isUserTyping) {
                  console.log("타이핑 중지 이벤트 전송 (비움)");
                  setIsUserTyping(false);
                  channelRef.current?.push("stop_typing", {});
                }

                if (userTypingTimeoutRef.current) {
                  clearTimeout(userTypingTimeoutRef.current);
                  userTypingTimeoutRef.current = null;
                }
              }
            }}
            onKeyPress={handleKeyPress}
            placeholder={
              isConnected
                ? "분석 결과에 대해 질문해보세요... (Shift+Enter로 줄바꿈)"
                : "연결 중..."
            }
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows={2}
            disabled={isLoading || !isConnected}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isLoading || !isConnected}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              !inputMessage.trim() || isLoading || !isConnected
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            전송
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {[
            "가장 위험한 패턴은?",
            "국가별 위험도 분석",
            "모니터링 방안 제안",
            "데이터 통계 요약",
          ].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setInputMessage(suggestion)}
              disabled={isLoading || !isConnected}
              className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors disabled:opacity-50"
            >
              {suggestion}
            </button>
          ))}
        </div>

        {isTyping && (
          <div className="text-sm text-gray-500 mt-2">
            다른 사용자가 입력 중...
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalyticsChatInterface;
