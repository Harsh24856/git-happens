const { GoogleGenerativeAI } = require('@google/generative-ai');

class GeminiService {
    constructor() {
        this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        this.model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    }

    async getPostDeliveryAdvice(userQuery, context = {}) {
        try {
            const systemPrompt = `You are a specialized maternal health assistant focused on post-delivery care. 
      Provide helpful, accurate, and supportive advice for new mothers. 
      
      Guidelines:
      - Keep responses concise and practical
      - Always recommend consulting healthcare providers for serious concerns
      - Focus on evidence-based advice
      - Be empathetic and supportive
      - Cover topics like: breastfeeding, recovery, stretch marks, mental health, baby care basics
      - If asked about serious medical conditions, always advise consulting a doctor
      
      Context: ${JSON.stringify(context)}
      
      User Query: ${userQuery}
      
      Provide a helpful response:`;

            const result = await this.model.generateContent(systemPrompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            console.error('Gemini API Error:', error);
            throw new Error('Failed to get AI advice. Please try again later.');
        }
    }

    async getBreastfeedingHelp(issue, additionalInfo = '') {
        const query = `I'm having trouble with breastfeeding: ${issue}. ${additionalInfo}`;
        const context = { category: 'breastfeeding', urgency: 'normal' };
        return this.getPostDeliveryAdvice(query, context);
    }

    async getRecoveryTips(concern, daysPostDelivery = null) {
        const query = `I'm concerned about my recovery: ${concern}. ${daysPostDelivery ? `It's been ${daysPostDelivery} days since delivery.` : ''}`;
        const context = { category: 'recovery', daysPostDelivery };
        return this.getPostDeliveryAdvice(query, context);
    }

    async getStretchMarkAdvice(concern) {
        const query = `I need advice about stretch marks: ${concern}`;
        const context = { category: 'skincare', type: 'stretch_marks' };
        return this.getPostDeliveryAdvice(query, context);
    }

    async getMentalHealthSupport(concern) {
        const query = `I'm experiencing: ${concern}`;
        const context = { category: 'mental_health', priority: 'high' };
        return this.getPostDeliveryAdvice(query, context);
    }
}

module.exports = new GeminiService();