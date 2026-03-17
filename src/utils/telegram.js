const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;

const sendTelegramMessage = async (message) => {
    if (!BOT_TOKEN || !CHAT_ID) {
        console.warn('Telegram Bot Token or Chat ID is missing. Message not sent:', message);
        return;
    }

    try {
        const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: message,
                parse_mode: 'Markdown',
            }),
        });

        if (!response.ok) {
            throw new Error(`Telegram API error: ${response.statusText}`);
        }
    } catch (error) {
        console.error('Failed to send Telegram notification:', error);
    }
};

/**
 * Sends a notification when a user calculates their average.
 * @param {object} data - GPA data including average, year, and specialization.
 */
export const sendAverageNotification = async ({ average, year, specialization }) => {
    const message = `
*ENSSEA GPA*

*Year:* ${year}
*Specialization:* ${specialization || 'Not Specified'}

*Average:* \`${average}\`

_Do NOT include any personal user data._
    `.trim();

    await sendTelegramMessage(message);
};

/**
 * Sends a notification when a user adds/edits a custom calculator.
 * @param {object} config - Calculator configuration.
 */
export const sendCalculatorConfigNotification = async ({ year, specialization, subjects }) => {
    const subjectsList = subjects
        .map((s) => `- ${s.name} (coef ${s.coef})`)
        .join('\n');

    const message = `
*New Calculator Configuration*

*Year:* ${year}
*Specialization:* ${specialization || 'Not Specified'}

*Modules:*
${subjectsList}

_Do NOT include any personal user data._
    `.trim();

    await sendTelegramMessage(message);
};
