// src/lib/generator.js
// Fully updated version – with real bullet points (•) and minor fixes

const WORDS = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
  'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
  'magna', 'aliqua', 'ut', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud',
  'exercitation', 'ullamco', 'laboris', 'nisi', 'ut', 'aliquip', 'ex', 'ea',
  'commodo', 'consequat', 'duis', 'aute', 'irure', 'dolor', 'in', 'reprehenderit',
  'in', 'voluptate', 'velit', 'esse', 'cillum', 'dolore', 'eu', 'fugiat',
  'nulla', 'pariatur', 'excepteur', 'sint', 'occaecat', 'cupidatat', 'non',
  'proident', 'sunt', 'in', 'culpa', 'qui', 'officia', 'deserunt', 'mollit',
  'anim', 'id', 'est', 'laborum'
];

// 10 beautiful presets
export const PRESETS = [
  { name: 'Short & Concise',      sentenceLength: 5,  sentencesPerPara: 3 },
  { name: 'Standard Short',       sentenceLength: 8,  sentencesPerPara: 4 },
  { name: 'Varied Medium',        sentenceLength: 10, sentencesPerPara: 5 },
  { name: 'Balanced',             sentenceLength: 12, sentencesPerPara: 4 },
  { name: 'Detailed',             sentenceLength: 15, sentencesPerPara: 6 },
  { name: 'Long Sentences',       sentenceLength: 20, sentencesPerPara: 3 },
  { name: 'Brief Paragraphs',     sentenceLength: 6,  sentencesPerPara: 2 },
  { name: 'Extended',             sentenceLength: 18, sentencesPerPara: 5 },
  { name: 'Minimalist',           sentenceLength: 4,  sentencesPerPara: 1 },
  { name: 'Narrative Style',      sentenceLength: 14, sentencesPerPara: 7 }
];

// Generate one sentence with exact word count
function generateSentence(wordCount) {
  if (wordCount < 1) wordCount = 1;
  const sentence = [];
  for (let i = 0; i < wordCount; i++) {
    sentence.push(WORDS[Math.floor(Math.random() * WORDS.length)]);
  }
  // Capitalize first letter
  sentence[0] = sentence[0].charAt(0).toUpperCase() + sentence[0].slice(1);
  return sentence.join(' ') + '.';
}

// Generate one paragraph
function generateParagraph(sentenceCount, wordsPerSentence) {
  if (sentenceCount < 1) sentenceCount = 1;
  const sentences = [];
  for (let i = 0; i < sentenceCount; i++) {
    sentences.push(generateSentence(wordsPerSentence));
  }
  return sentences.join(' ');
}

// Main text generator – respects total word limit precisely
export function generateText(config, totalWords = 0) {
  const { sentenceLength, sentencesPerPara } = config;
  const paragraphs = [];
  let currentWordCount = 0;

  while (totalWords === 0 || currentWordCount < totalWords) {
    const para = generateParagraph(sentencesPerPara, sentenceLength);
    paragraphs.push(para);

    // Count words in this paragraph
    const paraWords = para.split(/\s+/).filter(Boolean).length;
    currentWordCount += paraWords;

    // Trim last paragraph if we exceeded the target
    if (totalWords > 0 && currentWordCount > totalWords) {
      const excess = currentWordCount - totalWords;
      const words = paragraphs[paragraphs.length - 1].split(/\s+/);
      const trimmed = words.slice(0, words.length - excess).join(' ');
      paragraphs[paragraphs.length - 1] = trimmed.endsWith('.') ? trimmed : trimmed + '.';
      currentWordCount = totalWords;
      break;
    }
  }

  const text = paragraphs.join('\n\n');
  return { text, wordCount: currentWordCount };
}

// Apply formatting – now with real bullet points (•)
export function applyFormatting(text, formatType) {
  const paragraphs = text.split('\n\n').filter(p => p.trim());

  if (formatType === 'bullet') {
    return paragraphs.map(para => `• ${para.trim()}`).join('\n');
  }
  
  if (formatType === 'number') {
    return paragraphs.map((para, i) => `${i + 1}. ${para.trim()}`).join('\n');
  }

  // Plain paragraphs – preserve double line breaks
  return paragraphs.join('\n\n');
}

// JSON export helper
export function exportToJson(config, text, wordCount) {
  const payload = {
    generatedAt: new Date().toISOString(),
    config: {
      ...config,
      totalWordsRequested: config.totalWords || 'unlimited',
      format: config.formatType
    },
    statistics: { wordCount },
    text
  };
  return JSON.stringify(payload, null, 2);
}