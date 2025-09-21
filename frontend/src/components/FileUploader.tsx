import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Upload, 
  File, 
  Database, 
  Terminal, 
  CheckCircle, 
  AlertCircle,
  X
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface UploadedFile {
  name: string;
  size: number;
  type: string;
  content?: string;
  status: 'uploading' | 'success' | 'error';
  progress: number;
}

interface FileUploaderProps {
  onFilesUploaded?: (files: UploadedFile[]) => void;
}

const FileUploader = ({ onFilesUploaded }: FileUploaderProps) => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const newFiles: UploadedFile[] = acceptedFiles.map(file => ({
      name: file.name,
      size: file.size,
      type: file.type || 'text/plain',
      status: 'uploading' as const,
      progress: 0
    }));

    setFiles(prev => [...prev, ...newFiles]);

    // Simulate file upload with progress
    for (let i = 0; i < newFiles.length; i++) {
      const file = acceptedFiles[i];
      const fileIndex = files.length + i;

      try {
        // Read file content
        const content = await file.text();
        
        // Simulate upload progress
        for (let progress = 0; progress <= 100; progress += 20) {
          await new Promise(resolve => setTimeout(resolve, 100));
          setFiles(prev => prev.map((f, idx) => 
            idx === fileIndex ? { ...f, progress } : f
          ));
        }

        setFiles(prev => prev.map((f, idx) => 
          idx === fileIndex ? { 
            ...f, 
            content, 
            status: 'success' as const, 
            progress: 100 
          } : f
        ));

        toast({
          title: "File uploaded successfully",
          description: `${file.name} is ready for processing`,
        });

      } catch (error) {
        setFiles(prev => prev.map((f, idx) => 
          idx === fileIndex ? { ...f, status: 'error' as const } : f
        ));
        
        toast({
          title: "Upload failed",
          description: `Failed to upload ${file.name}`,
          variant: "destructive",
        });
      }
    }

    const updatedFiles = [...files, ...newFiles];
    onFilesUploaded?.(updatedFiles.filter(f => f.status === 'success'));
  }, [files, onFilesUploaded]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/plain': ['.txt', '.dat', '.fixed'],
      'text/csv': ['.csv'],
      'application/octet-stream': ['.db2', '.as400'],
      'text/sql': ['.sql'],
    },
    maxSize: 10 * 1024 * 1024, // 10MB
  });

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const getFileIcon = (type: string) => {
    if (type.includes('csv')) return Database;
    if (type.includes('sql')) return Database;
    if (type.includes('text')) return Terminal;
    return File;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <Card className="glass border-dashed border-2 transform-scale">
        <CardContent className="p-8">
          <div
            {...getRootProps()}
            className={`cursor-pointer text-center transition-colors duration-200 ${
              isDragActive ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center space-y-4">
              <div className={`p-4 rounded-full ${
                isDragActive ? 'gradient-primary shadow-glow' : 'bg-muted/20'
              } transition-all duration-300`}>
                <Upload className={`h-8 w-8 ${
                  isDragActive ? 'text-primary-foreground' : 'text-muted-foreground'
                }`} />
              </div>
              
              <div>
                <p className="text-lg font-medium">
                  {isDragActive ? 'Drop your legacy files here' : 'Upload Legacy Files'}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Drag & drop or click to select AS/400, DB2, CSV, or text files
                </p>
              </div>

              <div className="flex flex-wrap gap-2 justify-center">
                <Badge variant="outline" className="terminal-text">.txt</Badge>
                <Badge variant="outline" className="terminal-text">.csv</Badge>
                <Badge variant="outline" className="terminal-text">.db2</Badge>
                <Badge variant="outline" className="terminal-text">.as400</Badge>
                <Badge variant="outline" className="terminal-text">.sql</Badge>
              </div>

              <p className="text-xs text-muted-foreground">
                Maximum file size: 10MB
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Uploaded Files */}
      {files.length > 0 && (
        <Card className="glass">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <File className="h-5 w-5" />
              <span>Uploaded Files ({files.length})</span>
            </CardTitle>
            <CardDescription>
              Files ready for AI-powered modernization
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {files.map((file, index) => {
                const Icon = getFileIcon(file.type);
                return (
                  <div
                    key={`${file.name}-${index}`}
                    className="flex items-center space-x-3 p-3 rounded-lg bg-muted/20 border border-border/20"
                  >
                    <Icon className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium truncate">{file.name}</p>
                        <div className="flex items-center space-x-2">
                          {file.status === 'success' && (
                            <CheckCircle className="h-4 w-4 text-success" />
                          )}
                          {file.status === 'error' && (
                            <AlertCircle className="h-4 w-4 text-destructive" />
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFile(index)}
                            className="h-8 w-8 p-0"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
                        <span>{formatFileSize(file.size)}</span>
                        <span className="capitalize">{file.status}</span>
                      </div>
                      
                      {file.status === 'uploading' && (
                        <Progress value={file.progress} className="mt-2 h-1" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default FileUploader;