// src/config/brevo.js
const { TransactionalEmailsApi } = require("@getbrevo/brevo");

// Create transactional email instance
const apiInstance = new TransactionalEmailsApi();

// Set API keyy
apiInstance.setApiKey(0, process.env.BREVO_API_KEY); // 0 corresponds to apiKey

module.exports = apiInstance;
