import React, { useState, useEffect, useRef } from "react";
import { Socket } from "phoenix";

const ChatComponent = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [isUserTyping, setIsUserTyping] = useState(false);
  const typingTimeoutRef = useRef(null);
  const [isAiResponding, setIsAiResponding] = useState(false);
  const [streamingText, setStreamingText] = useState("");

  const socketRef = useRef(null);
  const channelRef = useRef(null);
  const messagesEndRef = useRef(null);

  // 메시지 스크롤 자동 이동
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    // Phoenix Socket 연결
    const socket = new Socket("/socket", {
      params: { token: window.userToken },
    });

    socket.connect();
    socketRef.current = socket;

    // 채팅 채널 연결
    const channel = socket.channel("chat:general", {});
    channelRef.current = channel;

    // 채널 이벤트 리스너 설정
    channel
      .join()
      .receive("ok", () => {
        console.log("채팅 채널 연결 성공");
        setIsConnected(true);
      })
      .receive("error", (resp) => {
        console.log("채팅 채널 연결 실패", resp);
      });

    // 새 메시지 수신
    channel.on("new_message", (payload) => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          role: payload.role,
          content: payload.content,
          timestamp: payload.timestamp,
          isComplete: true,
        },
      ]);
    });

    // 스트리밍 청크 수신
    channel.on("stream_chunk", (payload) => {
      console.log("=== 스트리밍 청크 수신 ===", payload.text);
      setStreamingText((prev) => {
        const newText = prev + payload.text;
        console.log("현재 스트리밍 텍스트 길이:", newText.length);
        return newText;
      });
      setIsAiResponding(true);
    });

    // 메시지 완료
    channel.on("message_complete", (payload) => {
      console.log("=== 메시지 완료 ===", payload);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          role: payload.role,
          content: payload.content,
          timestamp: payload.timestamp,
          isComplete: true,
        },
      ]);
      setStreamingText("");
      setIsAiResponding(false);
    });

    // 대화 응답
    channel.on("conversation_response", (payload) => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          role: payload.role,
          content: payload.content,
          timestamp: payload.timestamp,
          isComplete: true,
        },
      ]);
      setIsAiResponding(false);
    });

    // 에러 처리
    channel.on("error", (payload) => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          role: "system",
          content: `오류: ${payload.message}`,
          timestamp: payload.timestamp,
          isComplete: true,
          isError: true,
        },
      ]);
      setIsAiResponding(false);
      setStreamingText("");
    });

    // 타이핑 인디케이터
    channel.on("user_typing", (payload) => {
      console.log("타이핑 시작 이벤트 수신", payload);
      // 자신의 타이핑이 아닌 경우만 표시
      if (payload.user_id !== window.currentUserId) {
        setIsTyping(true);
      }
    });
    channel.on("user_stopped_typing", (payload) => {
      console.log("타이핑 중지 이벤트 수신", payload);
      // 자신의 타이핑이 아닌 경우만 처리
      if (payload.user_id !== window.currentUserId) {
        setIsTyping(false);
      }
    });

    // 정리
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      channel.leave();
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingText]);

  // 메시지 전송
  const sendMessage = () => {
    if (!inputMessage.trim() || !isConnected) return;

    channelRef.current?.push("send_message", {
      message: inputMessage,
    });

    setInputMessage("");
    setIsAiResponding(true);
  };

  // Enter 키 처리
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // 타이핑 처리
  const handleInputChange = (e) => {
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
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      // 1초 후 타이핑 중지 이벤트 전송 (디바운스)
      typingTimeoutRef.current = setTimeout(() => {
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

      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
        typingTimeoutRef.current = null;
      }
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto bg-white">
      {/* 헤더 */}
      <div className="bg-blue-600 text-white p-4">
        <h1 className="text-xl font-bold">AI 채팅</h1>
        <div className="text-sm">
          {isConnected ? (
            <span className="text-green-200">🟢 연결됨</span>
          ) : (
            <span className="text-red-200">🔴 연결 안됨</span>
          )}
        </div>
      </div>

      {/* 메시지 영역 */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.role === "user"
                  ? "bg-blue-500 text-white"
                  : message.isError
                    ? "bg-red-100 text-red-800 border border-red-200"
                    : "bg-gray-100 text-gray-800"
              }`}
            >
              <div className="whitespace-pre-wrap">{message.content}</div>
              <div className="text-xs opacity-70 mt-1">
                {new Date(message.timestamp).toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}

        {/* 스트리밍 메시지 */}
        {streamingText && (
          <div className="flex justify-start">
            <div className="max-w-xs lg:max-w-md px-4 py-2 rounded-lg bg-gray-100 text-gray-800">
              <div className="whitespace-pre-wrap">{streamingText}</div>
              <div className="text-xs opacity-70 mt-1">
                <span className="animate-pulse">AI가 응답 중...</span>
              </div>
            </div>
          </div>
        )}

        {/* AI 응답 대기 인디케이터 */}
        {isAiResponding && !streamingText && (
          <div className="flex justify-start">
            <div className="max-w-xs lg:max-w-md px-4 py-2 rounded-lg bg-gray-100 text-gray-800">
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                </div>
                <span className="text-sm">AI가 생각 중...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 입력 영역 */}
      <div className="border-t p-4">
        <div className="flex space-x-2">
          <textarea
            value={inputMessage}
            onChange={(e) => {
              console.log("textarea onChange 호출됨");
              handleInputChange(e);
            }}
            onKeyPress={handleKeyPress}
            placeholder="메시지를 입력하세요... (Shift+Enter로 줄바꿈)"
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows={1}
            disabled={!isConnected}
          />
          <button
            onClick={sendMessage}
            disabled={!inputMessage.trim() || !isConnected || isAiResponding}
            className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            전송
          </button>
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

export default ChatComponent;
