import { GrammarTopic } from '@/types/game';

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'sva', name: 'Subject-Verb Agreement', icon: '📝',
    questions: [
      { q: 'The manager, together with his assistants, ___ at the meeting.', opts: ['is', 'are', 'were', 'have been'], a: 0, explain: 'Chủ ngữ chính "The manager" (số ít) → dùng "is".' },
      { q: 'Neither the CEO nor the board members ___ the decision.', opts: ['approves', 'approve', 'has approved', 'is approving'], a: 1, explain: '"Nor" nối với "the board members" (số nhiều) → dùng "approve".' },
      { q: 'Each of the candidates ___ well-prepared.', opts: ['is', 'are', 'were', 'have been'], a: 0, explain: '"Each of" + N số nhiều nhưng động từ chia số ít.' },
      { q: 'The data ___ been carefully analyzed.', opts: ['has', 'have', 'is', 'are'], a: 0, explain: 'Trong tiếng Anh hiện đại, "data" thường dùng với động từ số ít.' },
    ],
  },
  {
    id: 'tenses', name: 'Verb Tenses', icon: '⏰',
    questions: [
      { q: 'By next month, she ___ for this company for 10 years.', opts: ['works', 'will work', 'will have worked', 'has worked'], a: 2, explain: '"By + thời gian tương lai" → Future Perfect (will have worked).' },
      { q: 'When I arrived, they ___ the meeting already.', opts: ['start', 'started', 'had started', 'were starting'], a: 2, explain: 'Hành động xảy ra trước một hành động quá khứ → Past Perfect.' },
      { q: 'The report ___ every quarter by the finance team.', opts: ['updates', 'is updating', 'is updated', 'updated'], a: 2, explain: 'Bị động thì hiện tại đơn: is + past participle.' },
      { q: 'I ___ for the client since 9 AM this morning.', opts: ['wait', 'am waiting', 'have been waiting', 'waited'], a: 2, explain: 'Hành động bắt đầu trong quá khứ, tiếp diễn đến hiện tại → Present Perfect Continuous.' },
    ],
  },
  {
    id: 'prep', name: 'Prepositions', icon: '📍',
    questions: [
      { q: 'We should focus ___ improving customer satisfaction.', opts: ['in', 'on', 'at', 'for'], a: 1, explain: '"Focus on" — collocation cố định.' },
      { q: 'The contract is valid ___ March 2026.', opts: ['in', 'on', 'until', 'since'], a: 2, explain: 'Thời hạn đến một thời điểm → "until".' },
      { q: 'She is responsible ___ training new employees.', opts: ['for', 'with', 'about', 'to'], a: 0, explain: '"Responsible for" — tính từ + giới từ cố định.' },
      { q: 'The company invested heavily ___ research and development.', opts: ['in', 'on', 'at', 'into'], a: 0, explain: '"Invest in" — collocation.' },
    ],
  },
  {
    id: 'articles', name: 'Articles & Determiners', icon: '🔤',
    questions: [
      { q: 'We need to find ___ solution to this problem.', opts: ['a', 'an', 'the', 'no article'], a: 0, explain: '"Solution" bắt đầu bằng phụ âm, chưa xác định → "a".' },
      { q: '___ unemployment rate has increased this year.', opts: ['A', 'An', 'The', 'No article'], a: 2, explain: 'Duy nhất → "The unemployment rate".' },
      { q: 'She has ___ MBA degree from Harvard.', opts: ['a', 'an', 'the', 'no article'], a: 1, explain: '"MBA" bắt đầu bằng nguyên âm /em/ → "an".' },
      { q: '___ honesty is the best policy in business.', opts: ['A', 'An', 'The', 'No article'], a: 3, explain: 'Danh từ trừu tượng dùng chung → không mạo từ.' },
    ],
  },
  {
    id: 'clauses', name: 'Relative Clauses', icon: '🔗',
    questions: [
      { q: 'The employee ___ won the award was promoted.', opts: ['who', 'which', 'whom', 'whose'], a: 0, explain: 'Chủ ngữ chỉ người → "who".' },
      { q: 'The project, ___ was delayed, cost an extra $50K.', opts: ['who', 'that', 'which', 'whom'], a: 2, explain: 'Mệnh đề không xác định → "which".' },
      { q: 'The candidate ___ resume I reviewed is very qualified.', opts: ['who', 'which', 'whom', 'whose'], a: 3, explain: 'Sở hữu → "whose".' },
      { q: 'The company ___ office is in Tokyo has expanded globally.', opts: ['who', 'which', 'whose', 'that'], a: 2, explain: 'Sở hữu cho công ty → "whose" (dùng được cho vật).' },
    ],
  },
  {
    id: 'cond', name: 'Conditionals', icon: '🔀',
    questions: [
      { q: 'If the price ___ reasonable, we will place an order.', opts: ['is', 'was', 'were', 'will be'], a: 0, explain: 'Câu điều kiện loại 1.' },
      { q: 'If I ___ you, I would accept the offer.', opts: ['am', 'was', 'were', 'be'], a: 2, explain: 'Câu điều kiện loại 2: dùng "were" cho tất cả chủ ngữ.' },
      { q: 'The deal would have been signed if they ___ the terms.', opts: ['accept', 'accepted', 'had accepted', 'would accept'], a: 2, explain: 'Câu điều kiện loại 3: If + had + V3/ed.' },
      { q: 'Unless the client ___, we cannot proceed.', opts: ['agree', 'agrees', 'agreed', 'will agree'], a: 1, explain: '"Unless" = If not, động từ chia hiện tại đơn.' },
    ],
  },
];
