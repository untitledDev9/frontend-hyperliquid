/**
 * Telegram Service Test Utility
 * Run this in browser console to test Telegram notifications
 */

const TELEGRAM_BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN || '';
const TELEGRAM_CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID || '';
const TELEGRAM_API_URL = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}`;

export const testTelegramConnection = async (): Promise<{
  success: boolean;
  message: string;
  details?: any;
}> => {
  console.log('🔍 Testing Telegram Connection...');

  // Check credentials
  if (!TELEGRAM_BOT_TOKEN) {
    return {
      success: false,
      message: '❌ VITE_TELEGRAM_BOT_TOKEN is not set in .env',
    };
  }

  if (!TELEGRAM_CHAT_ID) {
    return {
      success: false,
      message: '❌ VITE_TELEGRAM_CHAT_ID is not set in .env',
    };
  }

  try {
    // Test bot API connectivity
    console.log('Checking bot credentials...');
    const botResponse = await fetch(`${TELEGRAM_API_URL}/getMe`);
    const botData = await botResponse.json();

    if (!botData.ok) {
      return {
        success: false,
        message: '❌ Invalid bot token',
        details: botData,
      };
    }

    console.log('✅ Bot credentials valid:', botData.result.username);

    // Send test message
    console.log('Sending test message...');
    const messageResponse = await fetch(`${TELEGRAM_API_URL}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: `<b>✅ Telegram Notification Test</b>\n<b>Status:</b> Working!\n<b>Time:</b> ${new Date().toLocaleString()}`,
        parse_mode: 'HTML',
      }),
    });

    const messageData = await messageResponse.json();

    if (!messageData.ok) {
      return {
        success: false,
        message: '❌ Failed to send test message',
        details: messageData,
      };
    }

    return {
      success: true,
      message: `✅ Telegram notifications are working!\nBot: @${botData.result.username}\nMessage ID: ${messageData.result.message_id}`,
      details: {
        bot: botData.result.username,
        message_id: messageData.result.message_id,
      },
    };
  } catch (error) {
    return {
      success: false,
      message: `❌ Connection error: ${error instanceof Error ? error.message : 'Unknown error'}`,
      details: error,
    };
  }
};

// Make it globally available for browser console
if (typeof window !== 'undefined') {
  (window as any).testTelegram = testTelegramConnection;
  console.log('💡 Run testTelegram() in console to test Telegram notifications');
}
