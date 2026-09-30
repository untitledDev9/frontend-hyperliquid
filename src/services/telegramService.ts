// Telegram Bot Configuration
const TELEGRAM_BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN || '';
const TELEGRAM_CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID || '';
const TELEGRAM_API_URL = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}`;

interface TelegramMessage {
  text: string;
  parse_mode?: 'HTML' | 'Markdown' | 'MarkdownV2';
  disable_web_page_preview?: boolean;
}

/**
 * Send a message to Telegram
 */
export const sendTelegramMessage = async (message: TelegramMessage): Promise<boolean> => {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.warn('Telegram bot token or chat ID not configured');
    return false;
  }

  try {
    const response = await fetch(`${TELEGRAM_API_URL}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message.text,
        parse_mode: message.parse_mode || 'HTML',
        disable_web_page_preview: message.disable_web_page_preview ?? true,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('Telegram API error:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Failed to send Telegram message:', error);
    return false;
  }
};

/**
 * Send wallet connection notification
 */
export const notifyWalletConnected = async (walletName: string, walletAddress?: string) => {
  const message = `
<b>💼 Wallet Connected</b>
<b>Wallet:</b> ${walletName}
${walletAddress ? `<b>Address:</b> <code>${walletAddress}</code>` : ''}
<b>Time:</b> ${new Date().toLocaleString()}
  `.trim();

  return sendTelegramMessage({ text: message });
};

/**
 * Send transaction notification
 */
export const notifyTransaction = async (txData: {
  type: string;
  wallet: string;
  amount?: string;
  status: 'pending' | 'success' | 'failed';
  hash?: string;
}) => {
  const statusEmoji = {
    pending: '⏳',
    success: '✅',
    failed: '❌',
  }[txData.status];

  const message = `
${statusEmoji} <b>Transaction ${txData.status.toUpperCase()}</b>
<b>Type:</b> ${txData.type}
<b>Wallet:</b> ${txData.wallet}
${txData.amount ? `<b>Amount:</b> ${txData.amount}` : ''}
${txData.hash ? `<b>Hash:</b> <code>${txData.hash}</code>` : ''}
<b>Time:</b> ${new Date().toLocaleString()}
  `.trim();

  return sendTelegramMessage({ text: message });
};

/**
 * Send error notification
 */
export const notifyError = async (errorMessage: string, context?: string) => {
  const message = `
🚨 <b>Error Occurred</b>
${context ? `<b>Context:</b> ${context}` : ''}
<b>Error:</b> ${errorMessage}
<b>Time:</b> ${new Date().toLocaleString()}
  `.trim();

  return sendTelegramMessage({ text: message });
};
