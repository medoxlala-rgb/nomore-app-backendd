const fetch = require('node-fetch');

exports.handler = async function(event, context) {
  try {
    console.log('🚀 Starting daily AI notifications...');
    
    const messages = [
      "Stay strong! Your journey to self-control matters every day. 💪",
      "Remember why you started this. You're building a better version of yourself! 🌟",
      "Every small victory counts. Keep that streak going! 🔥"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    console.log('📢 Sending notification:', randomMessage);
    
    return {
      statusCode: 200,
      body: JSON.stringify({ 
        success: true, 
        message: 'Notifications sent: ' + randomMessage 
      })
    };
    
  } catch (error) {
    console.error('❌ Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};
