# ML Model Integration Guide

This document explains how to integrate machine learning models into the pre-pregnancy risk assessment system.

## Current Status

The pre-pregnancy endpoint (`supabase/functions/pre-pregnancy/index.ts`) currently uses a **simulation function** that always returns a "Bad" risk assessment with mock data. This needs to be replaced with a real ML model.

## Integration Options

### Option A: External API Integration (Recommended)

Deploy your trained model to a cloud ML service and call it via HTTP.

#### Supported Services:
- **Hugging Face Inference API** - Easy deployment for Python models
- **Google Cloud AI Platform** - Scalable with auto-scaling
- **AWS SageMaker** - Enterprise-grade with monitoring
- **Azure Machine Learning** - Integrated with Azure ecosystem

#### Implementation:
```typescript
async function callMLModel(inputData: any) {
  const response = await fetch('YOUR_MODEL_ENDPOINT', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${YOUR_API_KEY}`
    },
    body: JSON.stringify({
      inputs: formatInputForModel(inputData)
    })
  });
  
  const result = await response.json();
  return formatModelOutput(result);
}
```

### Option B: ONNX Runtime in Edge Function

Convert your model to ONNX format and run it directly in the Edge Function.

#### Steps:
1. Convert your model to ONNX:
   ```python
   # For scikit-learn
   from skl2onnx import convert_sklearn
   onnx_model = convert_sklearn(your_model, initial_types)
   
   # For PyTorch
   torch.onnx.export(model, dummy_input, "model.onnx")
   
   # For TensorFlow
   import tf2onnx
   onnx_model = tf2onnx.convert.from_keras(model)
   ```

2. Upload model to Supabase Storage:
   ```typescript
   const { data, error } = await supabase.storage
     .from('models')
     .upload('pre-pregnancy-model.onnx', modelFile)
   ```

3. Load and run in Edge Function:
   ```typescript
   import { InferenceSession, Tensor } from 'https://cdn.jsdelivr.net/npm/onnxruntime-web/dist/ort.min.js'
   
   async function runONNXModel(inputData: any) {
     // Download model from storage
     const { data } = await supabase.storage
       .from('models')
       .download('pre-pregnancy-model.onnx')
     
     // Create inference session
     const session = await InferenceSession.create(await data.arrayBuffer())
     
     // Prepare input tensor
     const inputTensor = new Tensor('float32', formatInput(inputData), [1, inputSize])
     
     // Run inference
     const results = await session.run({ input: inputTensor })
     
     return formatOutput(results)
   }
   ```

### Option C: Python Subprocess (Limited Support)

If Deno supports Python execution, you can call your Python model directly.

```typescript
async function callPythonModel(inputData: any) {
  const process = Deno.run({
    cmd: ["python", "model_inference.py"],
    stdin: "piped",
    stdout: "piped"
  });
  
  await process.stdin.write(new TextEncoder().encode(JSON.stringify(inputData)));
  await process.stdin.close();
  
  const output = await process.output();
  const result = JSON.parse(new TextDecoder().decode(output));
  
  return result;
}
```

## Data Format Specifications

### Input Data Structure
The ML model should expect the following input format:

```typescript
interface PregnancyInput {
  name: string;
  age: number;
  past_pregnancy_count: number;
  blood_group_mother: string;        // "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"
  blood_group_father: string;
  medical_bg_mother: string;         // Comma-separated conditions
  medical_bg_father: string;         // Comma-separated conditions
  years_since_last_pregnancy: number;
  delivery_type: string;             // "Normal", "C-Section", "Other"
  haemoglobin: number;              // g/dL
}
```

### Expected Output Structure
Your ML model should return predictions in this format:

```typescript
interface MLPrediction {
  risk: number[];           // Overall risk score [0-1]
  predictions: number[];    // Binary flags for each condition [0 or 1]
  probabilities: [{         // Probability scores for each condition
    flag_0: number;   // Miscarriage
    flag_1: number;   // Stillbirth
    flag_2: number;   // Obstructed labour
    flag_3: number;   // Placenta previa
    flag_4: number;   // Placental abruption
    flag_5: number;   // IUGR (Intrauterine Growth Restriction)
    flag_6: number;   // Eclampsia
    flag_7: number;   // Postpartum depression
    flag_8: number;   // Infection
    flag_9: number;   // Excessive bleeding
    flag_10: number;  // Multiple pregnancy complication
    flag_11: number;  // Preterm labour
    flag_12: number;  // C-section complication
    flag_13: number;  // Anaemia
    flag_14: number;  // Short inter-pregnancy interval
  }];
}
```

## Implementation Steps

1. **Replace the simulation function** in `supabase/functions/pre-pregnancy/index.ts`:
   ```typescript
   // Replace this function
   async function simulateMLModel(inputData: any) {
     // Your actual ML model integration here
     return await callMLModel(inputData);
   }
   ```

2. **Add environment variables** for your ML service:
   ```bash
   # In supabase/.env
   ML_MODEL_ENDPOINT=https://your-model-endpoint.com
   ML_MODEL_API_KEY=your-api-key
   ```

3. **Test the integration**:
   ```bash
   # Deploy the function
   supabase functions deploy pre-pregnancy
   
   # Test with sample data
   curl -X POST https://your-project.supabase.co/functions/v1/pre-pregnancy \
     -H "Authorization: Bearer YOUR_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"name":"Test","age":25,"past_pregnancy_count":0,...}'
   ```

## Data Preprocessing

Your ML model may need data preprocessing. Consider these transformations:

### Categorical Encoding
```python
# Blood group encoding
blood_group_map = {"A+": 0, "A-": 1, "B+": 2, "B-": 3, "AB+": 4, "AB-": 5, "O+": 6, "O-": 7}

# Medical background encoding
medical_conditions = [
    "Diabetes", "Hypertension", "Thyroid Disorder", "Anaemia", 
    "Heart Disease", "Kidney Disease", "Epilepsy", 
    "Asthma / Respiratory Illness", "Genetic Disorder", 
    "Mental Health Condition", "Other Chronic Illness"
]
```

### Feature Engineering
```python
# Age groups
age_group = "young" if age < 20 else "normal" if age < 35 else "advanced"

# Risk factors
high_risk_conditions = ["Diabetes", "Hypertension", "Heart Disease"]
risk_factor_count = sum(1 for condition in medical_bg if condition in high_risk_conditions)
```

## Monitoring and Logging

Add logging to track model performance:

```typescript
async function logPrediction(inputData: any, prediction: any, userId: string) {
  await supabaseClient
    .from('ml_predictions_log')
    .insert({
      user_id: userId,
      input_data: inputData,
      prediction: prediction,
      model_version: "v1.0",
      timestamp: new Date().toISOString()
    });
}
```

## Security Considerations

1. **API Key Management**: Store ML service API keys in Supabase secrets
2. **Input Validation**: Validate all input data before sending to ML model
3. **Rate Limiting**: Implement rate limiting for ML API calls
4. **Data Privacy**: Ensure no sensitive data is logged or cached

## Performance Optimization

1. **Caching**: Cache predictions for identical inputs
2. **Batch Processing**: If possible, batch multiple predictions
3. **Timeout Handling**: Set appropriate timeouts for ML API calls
4. **Fallback**: Implement fallback logic if ML service is unavailable

## Testing

Create comprehensive tests for your ML integration:

```typescript
// Test cases
const testCases = [
  {
    input: { age: 25, past_pregnancy_count: 0, /* ... */ },
    expected: { risk: [0.2], predictions: [0, 0, 0, /* ... */] }
  },
  // Add more test cases
];

// Integration test
for (const testCase of testCases) {
  const result = await simulateMLModel(testCase.input);
  assert(result.risk.length === 1);
  assert(result.predictions.length === 15);
  assert(result.probabilities.length === 1);
}
```

## Deployment Checklist

- [ ] ML model is trained and validated
- [ ] Model is deployed to chosen platform
- [ ] API endpoints are configured
- [ ] Environment variables are set
- [ ] Input/output formats match specifications
- [ ] Error handling is implemented
- [ ] Logging and monitoring are set up
- [ ] Integration tests pass
- [ ] Performance benchmarks meet requirements
- [ ] Security review completed

## Support

For questions about ML model integration, refer to:
- Supabase Edge Functions documentation
- Your chosen ML platform documentation
- This project's issue tracker