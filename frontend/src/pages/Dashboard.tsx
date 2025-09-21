import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowRight, 
  RefreshCw, 
  CheckCircle, 
  FileText, 
  Code, 
  Database,
  Zap,
  Copy,
  Download
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface FileData {
  name: string;
  content: string;
  modernized?: {
    json: string;
    schema: string;
    api: string;
  };
  processing: boolean;
}

const Dashboard = () => {
  const [files, setFiles] = useState<FileData[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    // Load files from sessionStorage
    const storedFiles = sessionStorage.getItem('legacyFiles');
    if (storedFiles) {
      const parsedFiles = JSON.parse(storedFiles);
      const fileData: FileData[] = parsedFiles.map((file: any) => ({
        name: file.name,
        content: file.content || '',
        processing: false
      }));
      setFiles(fileData);
    } else {
      // Redirect to upload if no files
      navigate('/upload');
    }
  }, [navigate]);

  const processWithAI = async () => {
    setIsProcessing(true);
    setProcessingProgress(0);

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      
      // Update processing state
      setFiles(prev => prev.map((f, idx) => 
        idx === i ? { ...f, processing: true } : f
      ));

      // Simulate AI processing
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 200));
        setProcessingProgress((i * 100 + progress) / files.length);
      }

      // Generate mock modernized data
      const modernized = {
        json: generateMockJSON(file.content),
        schema: generateMockSchema(file.name),
        api: generateMockAPI(file.name)
      };

      setFiles(prev => prev.map((f, idx) => 
        idx === i ? { 
          ...f, 
          processing: false, 
          modernized 
        } : f
      ));
    }

    setIsProcessing(false);
    setProcessingProgress(100);
    
    toast({
      title: "Processing Complete!",
      description: "Your legacy data has been successfully modernized.",
    });
  };

  const generateMockJSON = (content: string) => {
    // Simple mock conversion
    const lines = content.split('\n').filter(line => line.trim());
    const records = lines.slice(0, 3).map((line, idx) => ({
      id: idx + 1,
      record_type: "CUSTOMER",
      data: line.substring(0, 20).trim(),
      status: "ACTIVE",
      created_date: "2024-01-15",
      modernized: true
    }));

    return JSON.stringify({ 
      metadata: {
        source: "AS400_LEGACY",
        conversion_date: new Date().toISOString(),
        record_count: records.length
      },
      records 
    }, null, 2);
  };

  const generateMockSchema = (filename: string) => {
    return `CREATE TABLE modernized_${filename.replace(/\.[^/.]+$/, "").toLowerCase()} (
    id SERIAL PRIMARY KEY,
    record_type VARCHAR(50) NOT NULL,
    data VARCHAR(255),
    status VARCHAR(20) DEFAULT 'ACTIVE',
    created_date DATE,
    modernized BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for optimization
CREATE INDEX idx_record_type ON modernized_${filename.replace(/\.[^/.]+$/, "").toLowerCase()}(record_type);
CREATE INDEX idx_status ON modernized_${filename.replace(/\.[^/.]+$/, "").toLowerCase()}(status);`;
  };

  const generateMockAPI = (filename: string) => {
    const tableName = filename.replace(/\.[^/.]+$/, "").toLowerCase();
    return `from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(title="${tableName.toUpperCase()} Modernization API")

class ${tableName.charAt(0).toUpperCase() + tableName.slice(1)}Record(BaseModel):
    id: Optional[int] = None
    record_type: str
    data: str
    status: str = "ACTIVE"
    created_date: str
    modernized: bool = True

@app.get("/api/v1/${tableName}", response_model=List[${tableName.charAt(0).toUpperCase() + tableName.slice(1)}Record])
async def get_${tableName}_records():
    """Get all ${tableName} records"""
    # Implementation here
    pass

@app.post("/api/v1/${tableName}", response_model=${tableName.charAt(0).toUpperCase() + tableName.slice(1)}Record)
async def create_${tableName}_record(record: ${tableName.charAt(0).toUpperCase() + tableName.slice(1)}Record):
    """Create a new ${tableName} record"""
    # Implementation here
    pass

@app.get("/api/v1/${tableName}/{record_id}")
async def get_${tableName}_record(record_id: int):
    """Get specific ${tableName} record"""
    # Implementation here
    pass`;
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard",
      description: `${type} has been copied to your clipboard.`,
    });
  };

  if (files.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">No Files to Process</h1>
            <p className="text-muted-foreground mb-6">Please upload some files first.</p>
            <Button onClick={() => navigate('/upload')}>
              Go to Upload
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Transformation Dashboard</h1>
              <p className="text-muted-foreground">
                AI-powered legacy data modernization in progress
              </p>
            </div>
            
            {!isProcessing && files.some(f => !f.modernized) && (
              <Button 
                onClick={processWithAI}
                className="gradient-primary shadow-glow transform-smooth hover:scale-105"
                size="lg"
              >
                <Zap className="mr-2 h-5 w-5" />
                Process with AI
              </Button>
            )}
          </div>

          {/* Processing Status */}
          {isProcessing && (
            <Card className="glass border-primary/20 mb-8">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <RefreshCw className="h-6 w-6 animate-spin text-primary" />
                  <div className="flex-1">
                    <h3 className="font-semibold">AI Processing in Progress</h3>
                    <p className="text-sm text-muted-foreground">
                      Analyzing legacy structures and generating modern equivalents...
                    </p>
                    <Progress value={processingProgress} className="mt-3" />
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{Math.round(processingProgress)}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Files Dashboard */}
          <div className="space-y-8">
            {files.map((file, index) => (
              <Card key={index} className="glass">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-6 w-6 text-primary" />
                      <div>
                        <CardTitle className="text-xl">{file.name}</CardTitle>
                        <CardDescription>
                          Legacy data transformation
                        </CardDescription>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {file.processing && (
                        <>
                          <RefreshCw className="h-4 w-4 animate-spin text-primary" />
                          <Badge variant="secondary">Processing...</Badge>
                        </>
                      )}
                      {file.modernized && (
                        <>
                          <CheckCircle className="h-4 w-4 text-success" />
                          <Badge className="gradient-primary shadow-glow">Modernized</Badge>
                        </>
                      )}
                      {!file.processing && !file.modernized && (
                        <Badge variant="outline">Pending</Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <Tabs defaultValue="comparison" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="comparison">Before & After</TabsTrigger>
                      <TabsTrigger value="json">JSON Output</TabsTrigger>
                      <TabsTrigger value="schema">Database Schema</TabsTrigger>
                      <TabsTrigger value="api">API Endpoints</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="comparison" className="mt-6">
                      <div className="grid lg:grid-cols-2 gap-6">
                        {/* Before */}
                        <div>
                          <div className="flex items-center space-x-2 mb-3">
                            <Database className="h-4 w-4 text-accent" />
                            <h4 className="font-semibold text-accent">Legacy Format</h4>
                          </div>
                          <div className="bg-muted/20 rounded-lg p-4 border border-border/20">
                            <pre className="text-sm terminal-text whitespace-pre-wrap overflow-auto max-h-64">
                              {file.content.substring(0, 500)}...
                            </pre>
                          </div>
                        </div>
                        
                        {/* After */}
                        <div>
                          <div className="flex items-center space-x-2 mb-3">
                            <Code className="h-4 w-4 text-primary" />
                            <h4 className="font-semibold text-primary">Modern JSON</h4>
                          </div>
                          {file.modernized ? (
                            <div className="bg-muted/20 rounded-lg p-4 border border-primary/20">
                              <pre className="text-sm font-mono whitespace-pre-wrap overflow-auto max-h-64">
                                {file.modernized.json.substring(0, 500)}...
                              </pre>
                            </div>
                          ) : (
                            <div className="bg-muted/10 rounded-lg p-4 border border-dashed border-border/20 flex items-center justify-center h-32">
                              <p className="text-muted-foreground">Awaiting AI processing...</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="json" className="mt-6">
                      {file.modernized && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold">Generated JSON Structure</h4>
                            <div className="flex space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => copyToClipboard(file.modernized!.json, 'JSON')}
                              >
                                <Copy className="h-4 w-4 mr-2" />
                                Copy
                              </Button>
                              <Button variant="outline" size="sm">
                                <Download className="h-4 w-4 mr-2" />
                                Download
                              </Button>
                            </div>
                          </div>
                          <div className="bg-muted/20 rounded-lg p-4 border border-border/20">
                            <pre className="text-sm font-mono whitespace-pre-wrap overflow-auto">
                              {file.modernized.json}
                            </pre>
                          </div>
                        </div>
                      )}
                    </TabsContent>
                    
                    <TabsContent value="schema" className="mt-6">
                      {file.modernized && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold">Database Schema (PostgreSQL)</h4>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => copyToClipboard(file.modernized!.schema, 'Schema')}
                            >
                              <Copy className="h-4 w-4 mr-2" />
                              Copy SQL
                            </Button>
                          </div>
                          <div className="bg-muted/20 rounded-lg p-4 border border-border/20">
                            <pre className="text-sm font-mono whitespace-pre-wrap overflow-auto">
                              {file.modernized.schema}
                            </pre>
                          </div>
                        </div>
                      )}
                    </TabsContent>
                    
                    <TabsContent value="api" className="mt-6">
                      {file.modernized && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold">FastAPI Microservice</h4>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => copyToClipboard(file.modernized!.api, 'API Code')}
                            >
                              <Copy className="h-4 w-4 mr-2" />
                              Copy Code
                            </Button>
                          </div>
                          <div className="bg-muted/20 rounded-lg p-4 border border-border/20">
                            <pre className="text-sm font-mono whitespace-pre-wrap overflow-auto">
                              {file.modernized.api}
                            </pre>
                          </div>
                        </div>
                      )}
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;