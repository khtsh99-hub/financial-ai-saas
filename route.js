import { NextResponse } from 'next/server';
import { getOpenAIClient } from '@/lib/openai';

export const runtime = 'nodejs';

export async function POST(request) {
  try {
    const { message, financials, history } = await request.json();

    if (!message) {
      return NextResponse.json({ error: 'الرسالة فارغة' }, { status: 400 });
    }

    const openai = getOpenAIClient();

    // Build context from financial data
    let financialContext = '';
    if (financials) {
      financialContext = `\n\nبيانات الشركة المالية الحالية:\n` +
        `- صافي الربح: ${financials.netProfit?.toLocaleString() || 'N/A'} ريال (${financials.netMargin?.toFixed(1) || 'N/A'}% هامش)\n` +
        `- السيولة: ${financials.currentRatio?.toFixed(2) || 'N/A'} (نسبة سيولة)\n` +
        `- النقد: ${financials.totalCash?.toLocaleString() || 'N/A'} ريال (${financials.cashRunway?.toFixed(1) || 'N/A'} أشهر بقاء)\n` +
        `- الديون: ${(financials.debtRatio * 100)?.toFixed(1) || 'N/A'}% من الأصول\n` +
        `- النمو: ${financials.revenueGrowth?.toFixed(1) || 'N/A'}% نمو إيرادات\n` +
        `- التقييم العام: ${Math.round(financials.score || 0)}/100\n`;
    }

    const messages = [
      {
        role: 'system',
        content: `أنت مستشار مالي سعودي خبير (CFO Advisor) تتحدث بالعربية الفصحى بلهجة محترفة ومتمكنة.\n` +
          `تقدم إجابات دقيقة ومفيدة بناءً على البيانات المالية المقدمة.\n` +
          `إذا لم تتوفر بيانات مالية، قدم إجابات عامة عن المفاهيم المالية.\n` +
          `كن موجزاً ولكن شاملاً، واستخدم أمثلة عملية عند الإمكان.` +
          financialContext
      }
    ];

    // Add chat history
    if (history && history.length > 0) {
      history.forEach(h => {
        messages.push({ role: h.role === 'user' ? 'user' : 'assistant', content: h.content });
      });
    }

    // Add current message
    messages.push({ role: 'user', content: message });

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages,
      temperature: 0.7,
      max_tokens: 1500
    });

    const reply = completion.choices[0]?.message?.content || 'عذراً، لم أتمكن من معالجة سؤالك.';

    return NextResponse.json({
      success: true,
      reply,
      usage: completion.usage
    });
  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json(
      { error: 'فشل في معالجة المحادثة: ' + error.message },
      { status: 500 }
    );
  }
}
