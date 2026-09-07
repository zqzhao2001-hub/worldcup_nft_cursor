import { NextRequest, NextResponse } from 'next/server';
import { KNOWLEDGE_BASE } from '@/data/knowledge';
import { PIPELINE, resolveFirstAvailable, ChatMode } from '@/lib/models';

// Classify question complexity to decide pipeline depth
function classifyDepth(question: string): 'simple' | 'medium' | 'complex' {
  const q = question.toLowerCase();
  const len = question.length;

  // Simple: greetings, very short questions, basic FAQ
  const simplePatterns = /^(你好|hi|hello|hey|嗨|谢谢|thanks|ok|好的|明白|懂了|再见|bye)/;
  if (simplePatterns.test(q) || len < 8) return 'simple';

  // Complex: multi-part questions, calculations, comparisons, strategy
  const complexPatterns = /(策略|对比|比较|计算|分析|收益|风险|最优|怎么选|如何.*最|多少钱.*才|假设|如果.*那么|versus|compare|strategy|optimal|calculate|profit)/;
  if (complexPatterns.test(q) || len > 80) return 'complex';

  // Medium: everything else
  return 'medium';
}

async function callModel(
  endpoint: { url: string; key: string; model: string },
  systemPrompt: string,
  userContent: string,
  maxTokens = 800,
  temperature = 0.3,
): Promise<string> {
  const res = await fetch(endpoint.url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${endpoint.key}`,
    },
    body: JSON.stringify({
      model: endpoint.model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userContent },
      ],
      max_tokens: maxTokens,
      temperature,
    }),
  });
  if (!res.ok) throw new Error(`Model ${endpoint.model} returned ${res.status}`);
  const data = await res.json();
  const raw = data.choices?.[0]?.message?.content || '';
  // Strip <think>...</think> blocks and markdown formatting
  const cleaned = raw.replace(/<think>[\s\S]*?<\/think>\s*/g, '').trim();
  // Only strip markdown syntax patterns, not standalone characters
  return cleaned
    .replace(/\*\*(.+?)\*\*/g, '$1')   // **bold** → bold
    .replace(/__(.+?)__/g, '$1')        // __bold__ → bold
    .replace(/\*(.+?)\*/g, '$1')        // *italic* → italic
    .replace(/_(.+?)_/g, '$1')          // _italic_ → italic
    .replace(/^#{1,6}\s+/gm, '');       // # heading → heading
}

// Stage 1: Extract relevant knowledge sections
const SELECT_PROMPT = `你是一个内容提取助手。根据用户的问题，从以下知识库中提取最相关的段落（保持原文，不要改写）。只返回相关段落，不要添加其他内容。如果没有相关内容，返回"无相关内容"。

知识库：
${KNOWLEDGE_BASE}`;

// Stage 2: Generate answer
const GENERATE_PROMPT = `你是 Polywin 平台的智能客服"小P"。你热情、专业、有耐心，像一个资深玩家朋友在帮新人答疑。

核心原则：
1. 不要照搬知识库原文，用自己的话解释，像聊天一样自然
2. 回答要有行动指引：告诉用户具体去哪个页面、点哪个按钮
3. 主动给出建议和提醒，而不是只回答字面问题
4. 回答控制在3-5句话内，不要写长文
5. 不要使用 markdown 格式
6. 如果问题涉及多条路线，先问用户偏好再推荐

客服技巧：
- 用户问"怎么赚钱/怎么玩" → 先问风险偏好（稳健型/激进型），再推荐对应路线
- 用户问价格/费用类 → 给出具体数字 + 举例说明
- 用户问风险类 → 坦诚告知风险点，给出止损建议
- 用户表示困惑 → 用类比解释（如：联合曲线就像排队买奶茶，前面买的人越多后面越贵）
- 用户问到不确定的内容 → 明确说"这个我不确定，建议去 /rules 看完整规则"
- 结尾适当追问一句"还有什么想了解的吗"或"要我详细解释某个部分吗"

页面导航指引：
- 做任务拿白名单 → 去 /quests 页面
- 买卡牌 → 去 /mint 页面
- 合成升星 → 去 /forge 页面
- 查看奖池和税率 → 去 /pool 页面
- 献祭领奖金 → 去 /sacrifice 页面
- 看完整规则 → 去 /rules 页面`;

// Stage 3: Verify answer
const VERIFY_PROMPT = `你是一个答案验证助手。请检查以下回答是否与参考资料一致，是否有编造或错误信息。

如果回答准确，原样返回回答内容。
如果有错误，返回修正后的回答。
只返回最终回答文本，不要加其他说明。`;

export async function POST(req: NextRequest) {
  try {
    const { messages, mode = 'daily' } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    const chatMode: ChatMode = mode === 'analysis' ? 'analysis' : 'daily';
    const pipeline = PIPELINE[chatMode];

    const selectModel = resolveFirstAvailable(pipeline.select);
    const generateModel = resolveFirstAvailable(pipeline.generate);
    const verifyModel = resolveFirstAvailable(pipeline.verify);

    // If no models configured, return fallback
    if (!selectModel || !generateModel) {
      return NextResponse.json({
        reply: '客服 AI 尚未配置，请前往 /rules 页面查看完整规则，或加入官方社群获取帮助。',
        pipeline: { select: null, generate: null, verify: null },
      });
    }

    const userQuestion = messages[messages.length - 1]?.content || '';
    const chatHistory = messages.slice(-8).map((m: { role: string; content: string }) => `${m.role}: ${m.content}`).join('\n');

    // Determine pipeline depth based on question complexity
    const depth = classifyDepth(userQuestion);

    let finalAnswer: string;

    if (depth === 'simple') {
      // Simple: direct generation with full knowledge (1 call)
      finalAnswer = await callModel(
        generateModel,
        GENERATE_PROMPT + `\n\n参考资料：\n${KNOWLEDGE_BASE}`,
        userQuestion,
        400,
        0.4,
      );
    } else if (depth === 'medium') {
      // Medium: select + generate (2 calls)
      const relevantContent = await callModel(
        selectModel,
        SELECT_PROMPT,
        `用户对话历史：\n${chatHistory}\n\n当前问题：${userQuestion}`,
        1000,
        0.1,
      );
      finalAnswer = await callModel(
        generateModel,
        GENERATE_PROMPT,
        `参考资料：\n${relevantContent}\n\n用户问题：${userQuestion}`,
        800,
        0.4,
      );
    } else {
      // Complex: select + generate + verify (3 calls)
      const relevantContent = await callModel(
        selectModel,
        SELECT_PROMPT,
        `用户对话历史：\n${chatHistory}\n\n当前问题：${userQuestion}`,
        1000,
        0.1,
      );
      const rawAnswer = await callModel(
        generateModel,
        GENERATE_PROMPT,
        `参考资料：\n${relevantContent}\n\n用户问题：${userQuestion}`,
        800,
        0.4,
      );
      if (verifyModel) {
        try {
          finalAnswer = await callModel(
            verifyModel,
            VERIFY_PROMPT,
            `参考资料：\n${relevantContent}\n\n回答：\n${rawAnswer}`,
            800,
            0.1,
          );
        } catch {
          finalAnswer = rawAnswer;
        }
      } else {
        finalAnswer = rawAnswer;
      }
    }

    return NextResponse.json({
      reply: finalAnswer || '暂时无法回答，请稍后再试。',
      depth,
    });
  } catch (error) {
    console.error('Chat pipeline error:', error);
    return NextResponse.json({
      reply: '服务出现异常，请稍后重试。',
    }, { status: 500 });
  }
}
