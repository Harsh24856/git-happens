# Gemini AI Integration for Post-Delivery Care

## Overview
This integration provides AI-powered post-delivery suggestions and support for new mothers using Google's Gemini AI model.

## Features
- **General Advice**: Ask any post-delivery related question
- **Breastfeeding Support**: Get help with latching, milk supply, and feeding issues
- **Recovery Tips**: Physical recovery guidance and healing advice
- **Stretch Mark Care**: Prevention and treatment advice
- **Mental Health Support**: Emotional wellbeing and postpartum support

## API Endpoints

### Base URL: `/api/post-delivery`

#### 1. Get Available Topics
```
GET /api/post-delivery/topics
```
Returns list of available advice categories.

#### 2. General Advice
```
POST /api/post-delivery/advice
Content-Type: application/json
Authorization: Bearer <token>

{
  "query": "Your question here",
  "context": {} // optional
}
```

#### 3. Breastfeeding Help
```
POST /api/post-delivery/breastfeeding
Content-Type: application/json
Authorization: Bearer <token>

{
  "issue": "Description of breastfeeding issue",
  "additionalInfo": "Any additional context" // optional
}
```

#### 4. Recovery Tips
```
POST /api/post-delivery/recovery
Content-Type: application/json
Authorization: Bearer <token>

{
  "concern": "Recovery concern description",
  "daysPostDelivery": 5 // optional
}
```

#### 5. Stretch Mark Advice
```
POST /api/post-delivery/stretch-marks
Content-Type: application/json
Authorization: Bearer <token>

{
  "concern": "Stretch mark concern"
}
```

#### 6. Mental Health Support
```
POST /api/post-delivery/mental-health
Content-Type: application/json
Authorization: Bearer <token>

{
  "concern": "Mental health concern"
}
```

## Frontend Usage

### React Component
```jsx
import PostDeliveryAdvice from './components/PostDeliveryAdvice';

function App() {
  return (
    <div>
      <PostDeliveryAdvice />
    </div>
  );
}
```

### API Service
```javascript
import apiService from './utils/api';

// Get general advice
const advice = await apiService.getGeneralAdvice("I'm feeling overwhelmed");

// Get breastfeeding help
const help = await apiService.getBreastfeedingAdvice("Baby won't latch");
```

## Configuration

### Environment Variables
Add to your `.env` file:
```
GEMINI_API_KEY=your_gemini_api_key_here
```

### Security Notes
- All endpoints require authentication
- Input validation limits queries to 500 characters
- Rate limiting should be implemented for production use
- No sensitive data is stored or logged

## Testing

Run the test script to verify integration:
```bash
cd back/express
node test-gemini.js
```

## Usage Examples

### Example Queries:
- "I just gave birth 3 days ago and I'm feeling overwhelmed"
- "My baby is having trouble latching"
- "I have pain in my abdomen after delivery"
- "How can I prevent stretch marks from getting worse?"
- "I'm feeling sad and anxious after giving birth"

### Expected Response Format:
```json
{
  "success": true,
  "advice": "AI-generated advice text...",
  "category": "breastfeeding",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "disclaimer": "Always consult healthcare providers for serious concerns"
}
```

## Important Disclaimers

1. **Not Medical Diagnosis**: This AI provides supportive guidance, not medical diagnosis
2. **Consult Healthcare Providers**: Always consult with healthcare professionals for serious concerns
3. **Emergency Situations**: For urgent medical issues, contact healthcare providers immediately
4. **AI Limitations**: Responses are AI-generated and should supplement, not replace, professional care

## Production Considerations

1. **Rate Limiting**: Implement rate limiting to prevent API abuse
2. **Logging**: Log usage for monitoring and improvement
3. **Error Handling**: Robust error handling for API failures
4. **Caching**: Consider caching common responses
5. **Content Moderation**: Monitor for inappropriate content
6. **Privacy**: Ensure user privacy and data protection

## Support

For technical issues or questions about the integration, please refer to:
- Google Generative AI documentation
- Project repository issues
- Healthcare provider for medical concerns