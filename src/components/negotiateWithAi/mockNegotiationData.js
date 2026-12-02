export const INITIAL_RECENT_CHATS = [
  {
    id: 'chat-1',
    title: 'Bulk Order Discount - 50 Units',
    updatedAt: 'Today',
    messages: [
      {
        id: 'm-1',
        role: 'user',
        content: 'Hi, I want to buy 50 units for my office. Can you give me a better price than the listed rate?',
      },
      {
        id: 'm-2',
        role: 'assistant',
        content:
          'Welcome to Accordo AI Negotiation! For a bulk order of 50 units, I can offer an instant 12% volume discount off the listed price, plus complimentary GST invoicing. Would you like me to lock in this offer or do you have a specific target price per unit in mind?',
      },
    ],
  },
  {
    id: 'chat-2',
    title: 'Price Match Inquiry',
    updatedAt: 'Yesterday',
    messages: [
      {
        id: 'm-3',
        role: 'user',
        content: 'Can you match a lower price I saw on another store for my current cart?',
      },
      {
        id: 'm-4',
        role: 'assistant',
        content:
          'I can certainly help review your cart for a competitive deal! Share the product name and the target price you are aiming for, and I will calculate the best possible Accordo offer for you.',
      },
    ],
  },
  {
    id: 'chat-3',
    title: 'Festive Bundle Deal',
    updatedAt: '3 days ago',
    messages: [
      {
        id: 'm-5',
        role: 'user',
        content: 'What is the best discount available if I combine 3 wellness packs?',
      },
      {
        id: 'm-6',
        role: 'assistant',
        content:
          'When you bundle 3 or more wellness packs together, we can apply a 15% combo savings along with priority shipping. Let me know which packs you would like to include!',
      },
    ],
  },
];

/**
 * Generates a contextual mock AI negotiation reply based on the user's message.
 */
export function generateAiResponse(userMessage, messageCount = 1) {
  const lower = userMessage.toLowerCase();

  if (/\d+%|\bdiscount\b|\boffer\b|\bdeal\b|\bprice\b|\bcheaper\b|\bbudget\b/.test(lower)) {
    return (
      `Thanks for sharing your target! Based on your request ("${userMessage.slice(0, 60)}${
        userMessage.length > 60 ? '...' : ''
      }"), I can propose an exclusive **10% negotiation discount** on your order right now.\n\n` +
      `If you're purchasing multiple units or bundling items, let me know the quantity and I'll check if we can stretch this up to **15% off**.`
    );
  }

  if (/\bbulk\b|\bwholesale\b|\bquantity\b|\bunits\b|\bpcs\b/.test(lower)) {
    return (
      'For bulk quantities, we offer tiered pricing:\n' +
      '• **10–24 units:** 8% off\n' +
      '• **25–49 units:** 12% off\n' +
      '• **50+ units:** 18% off + priority dispatch\n\n' +
      'How many units are you looking to order?'
    );
  }

  if (messageCount <= 1) {
    return (
      'I’m here to help you get the best possible deal on Accordo! Tell me the **product name**, **quantity**, or your **target price**, and we can start negotiating right away.'
    );
  }

  return (
    'Got it! I’ve noted that down for your negotiation. Would you like me to apply the best available tier discount, or do you have a specific counter-offer you’d like me to evaluate?'
  );
}
