import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Database, Sparkles, Shield, Zap, Code, FileText } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const features = [
    {
      icon: Database,
      title: "Legacy Data Transformation",
      description: "Convert AS/400, DB2, and mainframe data to modern JSON schemas instantly."
    },
    {
      icon: Sparkles,
      title: "AI-Powered Analysis",
      description: "Advanced AI understands legacy formats and suggests optimal modern structures."
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Process data securely with enterprise-grade privacy and compliance features."
    },
    {
      icon: Zap,
      title: "Instant Processing",
      description: "Get results in seconds, not days. Streamline your modernization workflow."
    },
    {
      icon: Code,
      title: "Auto-Generated APIs",
      description: "Automatically generate REST API endpoints and microservice boilerplate code."
    },
    {
      icon: FileText,
      title: "Multiple Formats",
      description: "Support for flat files, CSV, DB2 exports, and green-screen text formats."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Legacy Modernization</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-balance mb-6">
              Transform Legacy Systems
              <span className="block bg-gradient-hero bg-clip-text text-transparent">
                Into Modern Architecture
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-muted-foreground text-balance mb-10 max-w-3xl mx-auto">
              Convert AS/400, DB2, and mainframe data into modern JSON, database schemas, and REST APIs using advanced AI. 
              Accelerate your digital transformation with enterprise-grade tools.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/upload">
                <Button size="lg" className="group hover-lift smooth-transition gradient-primary shadow-lg text-white">
                  Start Transformation
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 smooth-transition" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="outline" size="lg" className="hover-lift smooth-transition">
                  View Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Everything You Need for
              <span className="text-primary"> Legacy Modernization</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools and AI-powered insights to transform your legacy systems efficiently and securely.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="glass-card hover-lift smooth-transition border-card-border">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Modernize Your Legacy Systems?
            </h2>
            <p className="text-xl text-white/90 mb-8 text-balance">
              Join thousands of enterprises who have successfully transformed their legacy infrastructure with our AI-powered platform.
            </p>
            <Link to="/upload">
              <Button size="lg" variant="secondary" className="hover-lift smooth-transition shadow-xl">
                Get Started Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
