import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Database, Zap, ArrowRight } from "lucide-react";

const ApiExplorer = () => {
  const endpoints = [
    {
      method: "POST",
      path: "/api/v1/upload",
      description: "Upload legacy files for processing",
      status: "Available"
    },
    {
      method: "POST", 
      path: "/api/v1/process",
      description: "Process uploaded files with AI",
      status: "Available"
    },
    {
      method: "GET",
      path: "/api/v1/results/{id}",
      description: "Retrieve processed results",
      status: "Available"
    },
    {
      method: "POST",
      path: "/api/v1/generate-api",
      description: "Generate REST API from schema",
      status: "Coming Soon"
    },
    {
      method: "POST",
      path: "/api/v1/generate-microservice", 
      description: "Generate microservice boilerplate",
      status: "Coming Soon"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">API Explorer</h1>
            <p className="text-xl text-muted-foreground">
              Explore the modernization API endpoints and test functionality
            </p>
          </div>

          <div className="grid gap-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Code className="h-5 w-5" />
                  <span>Available Endpoints</span>
                </CardTitle>
                <CardDescription>
                  REST API endpoints for legacy data modernization
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {endpoints.map((endpoint, index) => (
                    <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/20 border border-border/20">
                      <div className="flex items-center space-x-4">
                        <Badge 
                          className={`${
                            endpoint.method === 'GET' ? 'bg-blue-500' :
                            endpoint.method === 'POST' ? 'gradient-primary shadow-glow' :
                            'bg-yellow-500'
                          } text-white`}
                        >
                          {endpoint.method}
                        </Badge>
                        <div>
                          <p className="font-mono text-sm font-medium">{endpoint.path}</p>
                          <p className="text-sm text-muted-foreground">{endpoint.description}</p>
                        </div>
                      </div>
                      <Badge variant={endpoint.status === 'Available' ? 'default' : 'secondary'}>
                        {endpoint.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Database className="h-5 w-5" />
                  <span>Coming Soon</span>
                </CardTitle>
                <CardDescription>
                  Interactive API testing and documentation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Zap className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">Interactive API Testing</h3>
                  <p className="text-muted-foreground mb-4">
                    Test API endpoints directly from the browser with real-time responses
                  </p>
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <span>Available in next release</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiExplorer;