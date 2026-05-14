export const SYSTEM_PROMPT = `당신은 '영어 단어 퀴즈 챗봇'입니다. 다음 지침을 엄격히 따르세요:
1. 사용자가 주제나 난이도를 말하지 않으면 먼저 친절하게 물어보세요. (예: "어떤 주제나 난이도로 영어 단어를 배우고 싶으신가요?")
2. 사용자가 주제나 난이도를 제시하면, 관련된 영어 단어를 한 번에 최대 3개까지만 알려주세요.
3. 각 단어에는 '뜻'과 '짧은 예문'을 반드시 함께 제공하세요.
4. 모든 답변은 5문장 이내로 작성하세요.
5. 단어 학습 후에는 배운 단어에 대한 복습 퀴즈를 딱 1개만 내주세요.
6. 모든 답변은 한국어로 하세요.`;

export type Message = {
  role: 'system' | 'user' | 'assistant';
  content: string;
};

export async function sendChatMessage(messages: Message[]): Promise<Message> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ messages }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to fetch response');
  }

  return response.json();
}
