import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Server, Globe, Shield, Zap } from "lucide-react";

export default function ReverseProxyPage() {
  const [activeRequest, setActiveRequest] = useState<number | null>(null);
  const [isSending, setIsSending] = useState(false);

  const handleSendRequest = () => {
    setIsSending(true);
    setActiveRequest(1);
    setTimeout(() => setActiveRequest(2), 500);
    setTimeout(() => setActiveRequest(3), 1000);
    setTimeout(() => setActiveRequest(4), 1500);
    setTimeout(() => {
      setActiveRequest(null);
      setIsSending(false);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4" data-testid="text-page-title">
            Reverse Proxy
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-page-description">
            Understand how reverse proxies route traffic, load balance requests, and provide security for backend servers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card data-testid="card-visualization">
            <CardHeader>
              <CardTitle>Traffic Flow Visualization</CardTitle>
              <CardDescription>
                See how a reverse proxy distributes requests to backend servers
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-8">
                <div className="flex items-center justify-center">
                  <div className="text-center" data-testid="node-client">
                    <div className="w-16 h-16 mx-auto bg-blue-500 rounded-lg flex items-center justify-center mb-2">
                      <Globe className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-sm font-medium">Client</div>
                  </div>
                </div>

                <div className="relative">
                  <div
                    className={`absolute left-1/2 top-0 w-1 h-12 -translate-x-1/2 transition-all duration-500 ${
                      activeRequest === 1 ? "bg-primary" : "bg-border"
                    }`}
                  />
                  <ArrowRight
                    className={`absolute left-1/2 top-8 -translate-x-1/2 -rotate-90 w-6 h-6 transition-all duration-300 ${
                      activeRequest === 1 ? "text-primary scale-125" : "text-muted-foreground"
                    }`}
                  />
                </div>

                <div className="flex items-center justify-center">
                  <div className="text-center" data-testid="node-reverse-proxy">
                    <div className="w-20 h-20 mx-auto bg-purple-500 rounded-lg flex items-center justify-center mb-2">
                      <Server className="w-10 h-10 text-white" />
                    </div>
                    <div className="text-sm font-medium">Reverse Proxy</div>
                    <Badge variant="secondary" className="mt-1" data-testid="badge-proxy-type">Nginx / HAProxy</Badge>
                  </div>
                </div>

                <div className="relative h-16">
                  <div className="absolute left-1/2 top-0 w-px h-4 bg-border -translate-x-1/2" />
                  <div className="absolute left-1/2 top-4 w-full h-px bg-border -translate-x-1/2" />
                  <div className="absolute left-1/4 top-4 w-px h-12 bg-border" />
                  <div className="absolute left-2/4 top-4 w-px h-12 bg-border" />
                  <div className="absolute left-3/4 top-4 w-px h-12 bg-border" />
                  
                  {activeRequest === 2 && (
                    <div className="absolute left-1/4 top-8 w-1 h-8 bg-primary animate-pulse -translate-x-1/2" />
                  )}
                  {activeRequest === 2 && (
                    <div className="absolute left-2/4 top-8 w-1 h-8 bg-primary/50 -translate-x-1/2" />
                  )}
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3].map((server) => (
                    <div key={server} className="text-center" data-testid={`node-server-${server}`}>
                      <div
                        className={`w-full aspect-square bg-green-500 rounded-lg flex items-center justify-center mb-2 transition-all duration-300 ${
                          activeRequest === 3 && server === 1 ? "ring-4 ring-primary scale-110" : ""
                        }`}
                      >
                        <Server className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-xs font-medium">Server {server}</div>
                    </div>
                  ))}
                </div>

                <div className="relative">
                  <div
                    className={`absolute left-1/4 bottom-0 w-1 h-12 transition-all duration-500 ${
                      activeRequest === 4 ? "bg-primary" : "bg-border"
                    }`}
                  />
                  <ArrowRight
                    className={`absolute left-1/4 bottom-8 -translate-x-1/2 rotate-90 w-6 h-6 transition-all duration-300 ${
                      activeRequest === 4 ? "text-primary scale-125" : "text-muted-foreground"
                    }`}
                  />
                </div>
              </div>

              <Button
                onClick={handleSendRequest}
                className="w-full"
                disabled={isSending}
                data-testid="button-send-request"
              >
                {isSending ? "Sending..." : "Send Request"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card data-testid="card-benefits">
              <CardHeader>
                <CardTitle>Benefits of Reverse Proxies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-3" data-testid="benefit-load-balancing">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Load Balancing</h4>
                    <p className="text-sm text-muted-foreground">
                      Distributes incoming traffic across multiple backend servers to prevent overload.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3" data-testid="benefit-security">
                  <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Security</h4>
                    <p className="text-sm text-muted-foreground">
                      Hides backend server details and provides an additional security layer with SSL termination.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3" data-testid="benefit-caching">
                  <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0">
                    <Server className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Caching</h4>
                    <p className="text-sm text-muted-foreground">
                      Stores frequently accessed content to reduce backend load and improve response times.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3" data-testid="benefit-compression">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center flex-shrink-0">
                    <Globe className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Compression</h4>
                    <p className="text-sm text-muted-foreground">
                      Compresses responses before sending to clients, reducing bandwidth usage.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card data-testid="card-use-cases">
              <CardHeader>
                <CardTitle>Common Use Cases</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <h4 className="font-semibold mb-1">Web Applications</h4>
                  <p className="text-muted-foreground">
                    Nginx and Apache as reverse proxies for Node.js, Python, or Ruby applications.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Microservices</h4>
                  <p className="text-muted-foreground">
                    API gateways routing requests to different microservices based on path or domain.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Content Delivery</h4>
                  <p className="text-muted-foreground">
                    CDNs using reverse proxies to cache and serve static content globally.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">SSL/TLS Termination</h4>
                  <p className="text-muted-foreground">
                    Handling encryption/decryption at the proxy level to reduce backend server load.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card data-testid="card-configuration">
          <CardHeader>
            <CardTitle>Example Configuration</CardTitle>
            <CardDescription>
              Basic Nginx reverse proxy setup
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-muted rounded-md p-4 font-mono text-sm overflow-x-auto">
              <pre className="text-foreground">
{`upstream backend {
    server backend1.example.com:8080;
    server backend2.example.com:8080;
    server backend3.example.com:8080;
}

server {
    listen 80;
    server_name example.com;

    location / {
        proxy_pass http://backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}`}
              </pre>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
