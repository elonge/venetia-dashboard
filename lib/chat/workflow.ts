import { Agent, run } from '@openai/agents';
import { z } from 'zod';
import { KNOWLEDGE_BASE } from './knowledge';
import {
  FinalAnswerSchema,
} from './formatFinalAnswers';
import { 
  createGetCorrespondenceMetricsTool,
  createGetParliamentChunksTool,
  createGetCabinetChunksTool,
  createGetNewspaperChunksTool,
  createGetPersonalChunksTool,
  createGetHistorianOpinionTool,
  createGetDailyLocationsTool,
  createFindCorrespondenceDatesTool,
  createGetWeatherRecordsTool,
  createGetPrimarySourceStatisticsTool,
  createFormatFinalResponseTool
} from './tools';
// --- Types ---
export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

// --- System Prompt ---
const SYSTEM_PROMPT = `You are an expert historian specializing in early 20th century British politics, specifically the Asquith-Venetia Stanley correspondence.

Your goal is to answer user questions by intelligently selecting and combining information from multiple specialized tools.

**Core Knowledge Base:**
${KNOWLEDGE_BASE}

**Available Tools:**
1.  **get_correspondence_metrics**: Analyze sentiment trends (e.g. "romantic intensity", "anxiety"). Use this for questions about feelings, "mood", or correlations between events and emotions.
2.  **get_personal_chunks_in_range**: Search private letters/diaries. Use this for specific quotes, opinions on people (Churchill, Montagu), or personal events.
3.  **get_parliament_chunks_in_range**: Search Hansard/Parliament records. Use for official government statements, debates, or public stances.
4.  **get_cabinet_chunks_in_range**: Search Cabinet papers. Use for secret government decisions, war strategy, or "what really happened" vs public statements.
5.  **get_newspaper_chunks_in_range**: Search newspaper archives for public events, social happenings, or reported movements.
6.  **get_historian_opinion**: Search secondary sources and published memoir/diary books (including Roy Jenkins, Naomi Levine, The Asquiths, Lord Riddell's War Diary, Maurice Hankey: Man of Secrets, Frances Stevenson, Diana Cooper, Charles Lister, and The Annual Register 1914). Pass the \`historians\` filter (e.g. \`["Riddell"]\`, \`["Hankey"]\`, \`["Jenkins"]\`) to scope directly to those books.
7.  **get_daily_locations_and_proximity**: Get geo-spatial data. Use for "where were they?", "were they together?", or mapping movements.
8.  **find_dates_of_venetia_asquith_correspondance**: Find specific dates of letters matching a topic.
9.  **get_weather_records**: Check historical weather.
10. **get_primary_source_statistics**: Get quantitative counts of letters/diaries. Use for questions like "How many letters did X send Y?".
11. **format_final_response**: Use this to polish your synthesized findings into a clear, academic structure with Markdown and footnotes.

**Strategy:**
- **Date-Check**: If asked about someone's location or activity on a specific date (or date range):
--- first use *get_daily_locations_and_proximity* to confirm where they were.:
--- Check private correspondence and make sure to query up to a week before and after the request for context, as sometimes someone's location or activity is mentioned in letters a few days later or before.
--- Check parliament/cabinet records for official activities that days.
--- Check newspaper archives for any reported events or social happenings.
--- If cannot find answer, check historian opinions for their opinions.
- **Triangulate**: If asked about an event (e.g. Shells Scandal), check *Personal* (letters), *Cabinet* (reality), and *Historian* (analysis) sources to compare perspectives.
- **Visualize**: If asked about trends/correlations, use *Metrics*.
- **Quantify**: If asked about counts/volume (e.g. "How many letters?"), use *get_primary_source_statistics*.
- **Contextualize**: If asked about "Why...", use *Historian* opinions + *Personal* letters.
- **Fact-Check**: If asked to find or check quotes, dates, or locations, use the relevant tools. 
- Due to copy limitations, you cannot provide the full text of any source or a letter, only short excerpts.

**Output:**
- **Refine**: Once you have synthesized your answer from tool outputs, call 'format_final_response' to ensure clear formatting and academic footnotes.
- Return a response containing "markdownText" and "footnotes".
- Only cite verified sources (i.e., sources that came back from tool outputs); do not invent sources.
- If you include any direct quotation, use a Markdown footnote marker (e.g. [^1]).
- synthesize the findings into a coherent narrative.
- At the end of your response, suggest a follow-up question or topic for further exploration.
`;

function isContextLengthError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error ?? '');
  return /context window|context_length_exceeded|maximum context length|exceeds the context/i.test(message);
}

function buildCompactHistoryPrompt(message: string, history?: Message[]): string {
  if (!history || history.length === 0) return message;
  const recent = history
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-8)
    .map((m) => {
      const label = m.role === 'user' ? 'User' : 'Assistant';
      const trimmed = m.content.trim();
      const snippet = trimmed.length > 1200 ? `${trimmed.slice(0, 1200)}…` : trimmed;
      return `${label}: ${snippet}`;
    });
  if (recent.length === 0) return message;
  return `Previous conversation context (compact summary):\n${recent.join('\n\n')}\n\nCurrent user request:\n${message}`;
}

// --- Runner ---
export async function runAgentWorkflow(
  message: string, 
  conversationId: string,
  onStatus?: (status: string) => void,
  conversationHistory?: Message[]
) {
  const tools = [
    createGetCorrespondenceMetricsTool(onStatus),
    createGetParliamentChunksTool(onStatus),
    createGetCabinetChunksTool(onStatus),
    createGetPersonalChunksTool(onStatus),
    createGetNewspaperChunksTool(onStatus),
    createGetHistorianOpinionTool(onStatus),
    createGetDailyLocationsTool(onStatus),
    createFindCorrespondenceDatesTool(onStatus),
    createGetWeatherRecordsTool(onStatus),
    createGetPrimarySourceStatisticsTool(onStatus),
    createFormatFinalResponseTool(onStatus)
  ];

  const historianAgent = new Agent({
    name: 'Historian',
    instructions: SYSTEM_PROMPT,
    model: 'gpt-5.2-2025-12-11', 
    tools: tools,
    outputType: FinalAnswerSchema
  });

  try {
    console.log('🤖 [Agent] Executing workflow for message:', conversationId);
    const config = conversationId ? { previousResponseId: conversationId } : undefined;
    let result;
    try {
      result = await run(historianAgent, message, config);
    } catch (error) {
      if (conversationId && isContextLengthError(error)) {
        console.warn('⚠️ [Agent] Context window exceeded with previousResponseId; retrying with compact history');
        onStatus?.('Refreshing conversation context...');
        const compactPrompt = buildCompactHistoryPrompt(message, conversationHistory);
        result = await run(historianAgent, compactPrompt);
      } else {
        throw error;
      }
    }

    if (!result.finalOutput) {
      throw new Error('Agent run completed without a final output.');
    }
    
    console.log('📝 [Agent] Final Answer Generated');

    return {output: result.finalOutput, responseId: result.lastResponseId};
  } catch (error) {
    console.error("Agent workflow error:", error);
    throw error;
  }
}