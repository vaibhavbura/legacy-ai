import { Ollama } from 'ollama';

// Use local Ollama instance
const ollama = new Ollama({
  host: 'http://localhost:11434' // Default Ollama host
});

export interface ProcessingResult {
  modernizedJson: any;
  schema: any;
  apiEndpoints: any[];
  microserviceCode: string;
}

export const processLegacyData = async (
  fileContent: string,
  fileName: string
): Promise<ProcessingResult> => {
  const prompt = `You are an AI assistant that modernizes IBM AS/400 legacy data. 

Given the following legacy data from file "${fileName}":

${fileContent}

Please analyze and convert this data into modern formats. Return your response as a JSON object with these exact properties:

{
  "modernizedJson": [modernized data as clean JSON array/object],
  "schema": {
    "tableName": "suggested_table_name", 
    "fields": [
      {"name": "field_name", "type": "data_type", "description": "field description"}
    ]
  },
  "apiEndpoints": [
    {"method": "GET", "path": "/api/tablename", "description": "Get all records"},
    {"method": "POST", "path": "/api/tablename", "description": "Create new record"},
    {"method": "PUT", "path": "/api/tablename/{id}", "description": "Update record"},
    {"method": "DELETE", "path": "/api/tablename/{id}", "description": "Delete record"}
  ],
  "microserviceCode": "FastAPI Python code for the microservice"
}

Rules:
- Preserve all semantic meaning of field names and data types
- Convert legacy field names to modern camelCase format
- Infer appropriate modern data types (string, number, boolean, date, etc.)
- Generate practical REST API endpoints
- Create a complete FastAPI microservice with CRUD operations
- Make the response valid JSON only, no markdown formatting`;

  try {
    const response = await ollama.generate({
      model: 'llama3:latest',
      prompt: prompt,
      stream: false
    });
    
    const text = response.response;
    
    // Clean the response to ensure it's valid JSON
    const cleanedText = text.replace(/```json\n?|\n?```/g, '').trim();
    
    try {
      const parsed = JSON.parse(cleanedText);
      return parsed;
    } catch (parseError) {
      console.error('Failed to parse Llama3 response as JSON:', parseError);
      console.log('Raw response:', text);
      // Fallback response
      return {
        modernizedJson: { error: 'Failed to parse legacy data', originalContent: fileContent },
        schema: {
          tableName: 'legacy_data',
          fields: [
            { name: 'id', type: 'number', description: 'Unique identifier' },
            { name: 'data', type: 'string', description: 'Original legacy data' }
          ]
        },
        apiEndpoints: [
          { method: 'GET', path: '/api/legacy_data', description: 'Get all records' },
          { method: 'POST', path: '/api/legacy_data', description: 'Create new record' }
        ],
        microserviceCode: `from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get("/api/legacy_data")\ndef get_data():\n    return {"message": "Data processing failed"}`
      };
    }
  } catch (error) {
    console.error('Llama3 API error:', error);
    throw new Error('Failed to process data with Llama3 AI');
  }
};

export const generateMicroservice = async (schema: any): Promise<string> => {
  const prompt = `Generate a complete FastAPI microservice for this database schema:

${JSON.stringify(schema, null, 2)}

Requirements:
- Complete FastAPI application with all imports
- Pydantic models for request/response validation
- CRUD operations (Create, Read, Update, Delete)
- Error handling and status codes
- SQLAlchemy models and database setup
- Proper async/await patterns
- Documentation strings
- Input validation

Return only the Python code, no markdown formatting.`;

  try {
    const response = await ollama.generate({
      model: 'llama3:latest',
      prompt: prompt,
      stream: false
    });
    
    const text = response.response;
    return text.replace(/```python\n?|\n?```/g, '').trim();
  } catch (error) {
    console.error('Microservice generation error:', error);
    throw new Error('Failed to generate microservice code');
  }
};
