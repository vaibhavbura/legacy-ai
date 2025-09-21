import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/Navigation";
import { Upload, FileText, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { processLegacyData } from "@/lib/gemini";

interface UploadedFile {
  file: File;
  content: string;
  status: 'uploading' | 'processing' | 'completed' | 'error';
  progress: number;
  result?: any;
  error?: string;
}

const UploadPage = () => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const { toast } = useToast();

  const onDrop = async (acceptedFiles: File[]) => {
    const newFiles: UploadedFile[] = acceptedFiles.map(file => ({
      file,
      content: '',
      status: 'uploading' as const,
      progress: 0
    }));

    setFiles(prev => [...prev, ...newFiles]);

    // Process each file
    for (let i = 0; i < newFiles.length; i++) {
      const fileIndex = files.length + i;
      const file = newFiles[i];

      try {
        // Read file content
        const content = await readFileContent(file.file);
        
        setFiles(prev => prev.map((f, idx) => 
          idx === fileIndex 
            ? { ...f, content, status: 'processing', progress: 25 }
            : f
        ));

        // Process with Gemini AI
        const result = await processLegacyData(content, file.file.name);
        
        setFiles(prev => prev.map((f, idx) => 
          idx === fileIndex 
            ? { ...f, result, status: 'completed', progress: 100 }
            : f
        ));

        toast({
          title: "File processed successfully",
          description: `${file.file.name} has been transformed to modern format.`,
        });

      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Processing failed';
        
        setFiles(prev => prev.map((f, idx) => 
          idx === fileIndex 
            ? { ...f, status: 'error', error: errorMessage, progress: 0 }
            : f
        ));

        toast({
          title: "Processing failed",
          description: errorMessage,
          variant: "destructive",
        });
      }
    }
  };

  const readFileContent = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target?.result as string);
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    });
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/plain': ['.txt'],
      'text/csv': ['.csv'],
      'application/octet-stream': ['.db2', '.dat']
    },
    maxSize: 10 * 1024 * 1024, // 10MB
  });

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const viewResults = (fileData: UploadedFile) => {
    // Store results in sessionStorage for dashboard
    sessionStorage.setItem('processingResults', JSON.stringify({
      filename: fileData.file.name,
      ...fileData.result
    }));
    // Navigate to dashboard - you can use react-router's navigate hook
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold mb-4">
              Upload Legacy Data Files
            </h1>
            <p className="text-xl text-muted-foreground">
              Drop your AS/400, DB2, or flat files here for AI-powered transformation
            </p>
          </div>

          {/* Upload Zone */}
          <Card className="glass-card hover-lift smooth-transition mb-8">
            <CardContent className="p-8">
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-lg p-12 text-center smooth-transition cursor-pointer
                  ${isDragActive 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border hover:border-primary/50 hover:bg-muted/50'
                  }`}
              >
                <input {...getInputProps()} />
                <div className="flex flex-col items-center space-y-4">
                  <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center">
                    <Upload className="h-8 w-8 text-white" />
                  </div>
                  {isDragActive ? (
                    <div>
                      <h3 className="text-xl font-semibold text-primary">Drop files here</h3>
                      <p className="text-muted-foreground">Release to upload your legacy data files</p>
                    </div>
                  ) : (
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Drop files here or click to browse</h3>
                      <p className="text-muted-foreground mb-4">
                        Supported formats: .txt, .csv, .db2, .dat (max 10MB each)
                      </p>
                      <Button variant="outline" size="lg">
                        Choose Files
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* File List */}
          {files.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold">Processing Files</h2>
              {files.map((fileData, index) => (
                <Card key={index} className="glass-card">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <CardTitle className="text-lg">{fileData.file.name}</CardTitle>
                          <CardDescription>
                            {(fileData.file.size / 1024).toFixed(1)} KB
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {fileData.status === 'processing' && (
                          <Loader2 className="h-5 w-5 animate-spin text-primary" />
                        )}
                        {fileData.status === 'completed' && (
                          <CheckCircle className="h-5 w-5 text-success" />
                        )}
                        {fileData.status === 'error' && (
                          <AlertCircle className="h-5 w-5 text-destructive" />
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(index)}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {fileData.status !== 'error' && (
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="capitalize text-muted-foreground">{fileData.status}</span>
                          <span className="text-muted-foreground">{fileData.progress}%</span>
                        </div>
                        <Progress value={fileData.progress} className="h-2" />
                      </div>
                    )}
                    
                    {fileData.error && (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{fileData.error}</AlertDescription>
                      </Alert>
                    )}
                    
                    {fileData.result && (
                      <div className="bg-muted rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium mb-2">Processing Complete</h4>
                            <p className="text-sm text-muted-foreground">
                              File transformed successfully. Modern JSON and API endpoints generated.
                            </p>
                          </div>
                          <Button onClick={() => viewResults(fileData)} size="sm" className="gradient-primary">
                            View Results
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadPage;