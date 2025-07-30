import React, { useState, useRef, useEffect } from "react";

interface Message {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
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
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = async (userMessage: string): Promise<string> => {
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 2000));

    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes("위험") || lowerMessage.includes("패턴")) {
      return `분석 결과에 따르면 가장 주요한 그린워싱 위험 패턴은 다음과 같습니다:

🔴 **투자액 대비 과도한 기후 마커 사용**
- ${analysisResults?.key_insights?.[0]?.affected_projects?.toLocaleString() || 0}개 프로젝트에서 발견
- 특히 투자액이 $1M 미만인 기후 마커 2점 프로젝트에서 빈번

⚠️ **주요 위험 요소:**
1. 실제 기후 효과 대비 과대 표시된 마커
2. 투자 규모와 기대 효과 간의 불일치
3. 검증 가능한 측정 지표 부족

💡 **개선 방안:**
- 정밀 실사 프로세스 도입
- 객관적 검증 지표 강화
- 지역별 맞춤형 모니터링 체계 구축`;
    }

    if (lowerMessage.includes("국가") || lowerMessage.includes("지역")) {
      const topCountries = analysisResults?.country_risk_data?.slice(0, 3) || [];
      return `국가별 그린워싱 위험도 분석 결과입니다:

🌍 **TOP 3 고위험 국가:**

${topCountries
  .map(
    (country: any, index: number) => `
${index + 1}. **${country.country}** (위험도: ${country.risk_score})
   - 분석 프로젝트: ${country.projects}개
   - 주요 위험 요인: ${
     country.country === "UAE"
       ? "대규모 인프라 프로젝트의 기후 마커 과대 표시"
       : country.country === "Germany"
         ? "재생에너지 프로젝트의 실제 효과 검증 필요"
         : "금융 프로젝트의 투명성 부족"
   }`
  )
  .join("")}

📊 **지역별 특성:**
- 중동: 석유 의존 경제에서의 그린워싱 위험
- 유럽: 높은 기준 대비 실제 성과 검증 필요
- 아시아: 급속한 경제성장 과정에서의 투명성 이슈`;
    }

    if (lowerMessage.includes("모니터링") || lowerMessage.includes("방안") || lowerMessage.includes("제안")) {
      return `향후 그린워싱 방지를 위한 종합 모니터링 방안을 제안드립니다:

🔍 **실시간 모니터링 체계**
1. **AI 기반 조기 경보 시스템**
   - 위험 패턴 자동 탐지
   - 실시간 위험도 평가
   - 예외 상황 즉시 알림

2. **다단계 검증 프로세스**
   - 1차: AI 모델 자동 스크리닝
   - 2차: 전문가 정밀 검토
   - 3차: 현장 실사 및 수혜자 인터뷰

📈 **성과 측정 지표**
- 그린워싱 탐지율: 현재 ${((analysisResults?.analysis_summary?.high_risk_projects / analysisResults?.analysis_summary?.total_projects_analyzed) * 100).toFixed(1)}%
- 모델 정확도: ${((analysisResults?.analysis_summary?.analysis_confidence || 0) * 100).toFixed(1)}%
- 사후 검증 성공률 추적

🛡️ **예방 중심 접근**
- 프로젝트 설계 단계부터 검증 기준 적용
- 정기적인 모델 재훈련 및 업데이트
- 국제 표준과의 지속적 동기화`;
    }

    if (lowerMessage.includes("데이터") || lowerMessage.includes("통계")) {
      return `현재 분석 데이터의 주요 통계를 말씀드리겠습니다:

📊 **분석 규모**
- 총 분석 프로젝트: ${analysisResults?.analysis_summary?.total_projects_analyzed?.toLocaleString() || 0}개
- 위험도별 분포:
  • 고위험: ${analysisResults?.analysis_summary?.high_risk_projects?.toLocaleString() || 0}개 (${((analysisResults?.analysis_summary?.high_risk_projects / analysisResults?.analysis_summary?.total_projects_analyzed) * 100).toFixed(1)}%)
  • 중위험: ${analysisResults?.analysis_summary?.medium_risk_projects?.toLocaleString() || 0}개
  • 저위험: ${analysisResults?.analysis_summary?.low_risk_projects?.toLocaleString() || 0}개

🎯 **분석 신뢰도**
- 전체 신뢰도: ${((analysisResults?.analysis_summary?.analysis_confidence || 0) * 100).toFixed(1)}%
- 사용된 모델: ${analysisResults?.field_reports?.length || 0}개 전문 분야별 모델

📈 **시계열 트렌드**
- 2024년 그린워싱 비율: 7.9% (전년 대비 0.7%p 감소)
- 가장 큰 개선을 보인 연도: 2024년
- 지속적인 모니터링이 효과를 보이고 있음`;
    }

    if (lowerMessage.includes("특성") || lowerMessage.includes("중요도") || lowerMessage.includes("요인")) {
      const topFeatures = analysisResults?.feature_importance?.slice(0, 3) || [];
      return `분석 모델에서 가장 중요한 특성들을 설명드리겠습니다:

🔍 **상위 3개 핵심 특성:**

${topFeatures
  .map(
    (feature: any, index: number) => `
${index + 1}. **${feature.description}** (중요도: ${(feature.importance * 100).toFixed(1)}%)
   - 그린워싱 탐지에 핵심적인 역할
   - ${
     feature.feature === "USD_Commitment"
       ? "투자 규모와 기대 효과의 비례성 검증"
       : feature.feature === "ClimateMitigation"
         ? "기후완화 마커의 적정성 평가"
         : feature.feature === "ProjectTitle"
           ? "프로젝트명과 실제 내용의 일치성"
           : "기타 위험 요소 분석"
   }`
  )
  .join("")}

💡 **활용 방안:**
- 이 특성들을 중심으로 한 선제적 모니터링
- 신규 프로젝트 평가 시 우선 검토 항목
- 모델 성능 향상을 위한 지속적 개선 포인트`;
    }

    return `질문해주신 내용에 대해 분석 결과를 바탕으로 답변드리겠습니다.

현재 분석 데이터에서 확인할 수 있는 주요 포인트:

• **전체 현황**: ${analysisResults?.analysis_summary?.total_projects_analyzed?.toLocaleString() || 0}개 프로젝트 분석 완료
• **위험도**: ${analysisResults?.analysis_summary?.high_risk_projects || 0}개 고위험 프로젝트 탐지
• **신뢰도**: ${((analysisResults?.analysis_summary?.analysis_confidence || 0) * 100).toFixed(1)}% 분석 신뢰도

더 구체적인 질문을 해주시면 해당 영역에 대해 상세히 설명드릴 수 있습니다.

**추천 질문 유형:**
- "위험 패턴에 대해 설명해주세요"
- "국가별 현황은 어떤가요?"
- "모니터링 방안을 제안해주세요"
- "데이터 통계를 알려주세요"`;
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString() + "_user",
      type: "user",
      content: inputMessage.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await generateResponse(userMessage.content);
      const assistantMessage: Message = {
        id: Date.now().toString() + "_assistant",
        type: "assistant",
        content: response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: Date.now().toString() + "_error",
        type: "assistant",
        content: "죄송합니다. 일시적인 오류가 발생했습니다. 다시 시도해주세요.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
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
        <h3 className="text-lg font-semibold text-white flex items-center">
          🤖 AI 분석 보고서 채팅
        </h3>
        <p className="text-blue-100 text-sm mt-1">
          분석 결과에 대해 궁금한 점을 질문해보세요
        </p>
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
                  : "bg-white text-gray-800 shadow-sm border"
              }`}
            >
              <div className="whitespace-pre-line text-sm leading-relaxed">
                {message.content}
              </div>
              <div
                className={`text-xs mt-2 ${
                  message.type === "user" ? "text-blue-100" : "text-gray-500"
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
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-800 shadow-sm border px-4 py-3 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                <span className="text-sm text-gray-600">AI가 분석 중입니다...</span>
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
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="분석 결과에 대해 질문해보세요... (Shift+Enter로 줄바꿈)"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows={2}
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isLoading}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              !inputMessage.trim() || isLoading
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
            "데이터 통계 요약"
          ].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setInputMessage(suggestion)}
              disabled={isLoading}
              className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors disabled:opacity-50"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsChatInterface;