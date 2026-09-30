/**
 * Direct Telegram API Test - Debug why messages aren't being sent
 */

export const directTelegramTest = async () => {
  const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN || '';
  const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID || '';

  console.log('🔧 Direct Telegram API Test Started');
  console.log('Bot Token:', BOT_TOKEN ? '✅ Set' : '❌ Not Set');
  console.log('Chat ID:', CHAT_ID ? `✅ Set (${CHAT_ID})` : '❌ Not Set');

  if (!BOT_TOKEN || !CHAT_ID) {
    console.error('❌ Missing credentials');
    return;
  }

  const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

  console.log('🌐 API URL:', url);
  console.log('Sending test message...');

  try {
    const payload = {
      chat_id: CHAT_ID,
      text: '✅ Direct Test Message from Hyperliquid - ' + new Date().toLocaleTimeString(),
      parse_mode: 'HTML',
    };

    console.log('📦 Payload:', payload);

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    console.log('📊 Response Status:', response.status);
    console.log('📊 Response OK:', response.ok);

    const data = await response.json();
    console.log('📊 Response Data:', data);

    if (data.ok) {
      console.log('✅ SUCCESS! Message sent. Message ID:', data.result.message_id);
    } else {
      console.error('❌ FAILED! Error:', data.description);
    }
  } catch (error) {
    console.error('❌ Fetch Error:', error);
  }
};

// Make available in browser console
if (typeof window !== 'undefined') {
  (window as any).directTest = directTelegramTest;
  console.log('💡 Run directTest() in console to debug Telegram');
}
