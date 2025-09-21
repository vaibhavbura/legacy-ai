import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Cpu, Code, Database, Download, Copy } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const Microservices = () => {
  const templates = [
    {
      name: "FastAPI Data Service",
      description: "Modern Python microservice for data processing",
      tech: ["FastAPI", "Pydantic", "SQLAlchemy"],
      language: "Python",
      code: `from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import logging

app = FastAPI(
    title="Legacy Data Modernization Service",
    description="AI-powered legacy data transformation API",
    version="1.0.0"
)

class DataRecord(BaseModel):
    id: Optional[int] = None
    record_type: str
    data: str
    status: str = "ACTIVE"
    modernized: bool = True

@app.post("/api/v1/transform")
async def transform_legacy_data(data: str):
    """Transform legacy data to modern format"""
    # AI processing logic here
    return {"status": "success", "modernized_data": {}}

@app.get("/api/v1/health")
async def health_check():
    return {"status": "healthy", "service": "legacy-modernizer"}`
    },
    {
      name: "Node.js Express Service",  
      description: "Lightweight Node.js service for API integration",
      tech: ["Express", "TypeScript", "Prisma"],
      language: "TypeScript",
      code: `import express from 'express';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

interface LegacyData {
  content: string;
  format: string;
  filename: string;
}

app.post('/api/v1/process', async (req, res) => {
  try {
    const { content, format, filename }: LegacyData = req.body;
    
    // AI processing logic
    const modernizedData = await processWithAI(content, format);
    
    res.json({
      success: true,
      data: modernizedData,
      generated_at: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ error: 'Processing failed' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});`
    },
    {
      name: "Go Microservice",
      description: "High-performance Go service for enterprise workloads", 
      tech: ["Gin", "GORM", "Go"],
      language: "Go",
      code: `package main

import (
    "net/http"
    "github.com/gin-gonic/gin"
    "gorm.io/gorm"
)

type LegacyRecord struct {
    ID          uint   \`json:"id" gorm:"primaryKey"\`
    RecordType  string \`json:"record_type"\`
    Data        string \`json:"data"\`
    Status      string \`json:"status" gorm:"default:ACTIVE"\`
    Modernized  bool   \`json:"modernized" gorm:"default:true"\`
}

func main() {
    r := gin.Default()
    
    r.POST("/api/v1/transform", transformData)
    r.GET("/api/v1/health", healthCheck)
    
    r.Run(":8080")
}

func transformData(c *gin.Context) {
    var input map[string]interface{}
    if err := c.ShouldBindJSON(&input); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }
    
    // AI processing logic here
    result := map[string]interface{}{
        "status": "success",
        "modernized_data": input,
    }
    
    c.JSON(http.StatusOK, result)
}

func healthCheck(c *gin.Context) {
    c.JSON(http.StatusOK, gin.H{"status": "healthy"})
}`
    }
  ];

  const copyCode = (code: string, name: string) => {
    navigator.clipboard.writeText(code);
    toast({
      title: "Code copied!",
      description: `${name} template copied to clipboard`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Microservice Templates</h1>
            <p className="text-xl text-muted-foreground">
              Production-ready microservice templates for modernized data processing
            </p>
          </div>

          <div className="grid gap-8">
            {templates.map((template, index) => (
              <Card key={index} className="glass">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Cpu className="h-6 w-6 text-primary" />
                      <div>
                        <CardTitle className="text-xl">{template.name}</CardTitle>
                        <CardDescription>{template.description}</CardDescription>
                      </div>
                    </div>
                    <Badge className="gradient-primary shadow-glow">
                      {template.language}
                    </Badge>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 pt-2">
                    {template.tech.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold flex items-center space-x-2">
                        <Code className="h-4 w-4" />
                        <span>Service Template</span>
                      </h4>
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => copyCode(template.code, template.name)}
                        >
                          <Copy className="h-4 w-4 mr-2" />
                          Copy Code
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                    
                    <div className="bg-muted/20 rounded-lg p-4 border border-border/20">
                      <pre className="text-sm font-mono overflow-auto max-h-96 whitespace-pre-wrap">
                        {template.code}
                      </pre>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Features Section */}
          <Card className="glass mt-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Database className="h-5 w-5" />
                <span>Template Features</span>
              </CardTitle>
              <CardDescription>
                All templates include enterprise-ready features
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  "Health check endpoints",
                  "Structured logging",
                  "Error handling",
                  "Request validation", 
                  "Database integration",
                  "API documentation",
                  "Environment configuration",
                  "Docker containerization",
                  "Testing framework"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2 p-2 rounded-lg bg-muted/10">
                    <div className="w-2 h-2 rounded-full gradient-primary shadow-glow" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Microservices;