import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Play, Pause, RotateCcw, Wifi, Router, Server } from "lucide-react";

type PacketLocation = "source" | "router1" | "router2" | "router3" | "destination";

export default function NetworkFlowPage() {
  const [isAnimating, setIsAnimating] = useState(false);
  const [packetLocation, setPacketLocation] = useState<PacketLocation>("source");
  const [packetsSent, setPacketsSent] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const startAnimation = () => {
    if (intervalRef.current || isAnimating) return;
    setIsAnimating(true);
    animatePacket();
  };

  const handlePause = () => {
    setIsAnimating(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const animatePacket = () => {
    const locations: PacketLocation[] = ["source", "router1", "router2", "router3", "destination"];
    let index = 0;

    intervalRef.current = setInterval(() => {
      if (index >= locations.length) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        setIsAnimating(false);
        setPacketsSent((prev) => prev + 1);
        setPacketLocation("source");
        return;
      }
      setPacketLocation(locations[index]);
      index++;
    }, 800);
  };

  const handleReset = () => {
    setIsAnimating(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setPacketLocation("source");
    setPacketsSent(0);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4" data-testid="text-page-title">
            Network Flow & Traffic
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-page-description">
            Visualize how data packets travel through networks, from source to destination through multiple hops.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <Card className="lg:col-span-2" data-testid="card-visualization">
            <CardHeader>
              <CardTitle>Packet Flow Visualization</CardTitle>
              <CardDescription>
                Watch a packet travel through the network infrastructure
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="relative h-96 bg-muted/30 rounded-lg p-8">
                <div className="absolute top-8 left-8" data-testid="node-source">
                  <div
                    className={`w-20 h-20 rounded-lg flex items-center justify-center transition-all duration-300 ${
                      packetLocation === "source" ? "bg-blue-500 scale-110 ring-4 ring-blue-300" : "bg-blue-500/50"
                    }`}
                  >
                    <Wifi className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-center mt-2 text-sm font-medium">Source</div>
                </div>

                <div className="absolute top-8 left-1/2 -translate-x-1/2" data-testid="node-router1">
                  <div
                    className={`w-16 h-16 rounded-lg flex items-center justify-center transition-all duration-300 ${
                      packetLocation === "router1" ? "bg-purple-500 scale-110 ring-4 ring-purple-300" : "bg-purple-500/50"
                    }`}
                  >
                    <Router className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-center mt-2 text-sm font-medium">Router 1</div>
                </div>

                <div className="absolute top-1/2 right-8 -translate-y-1/2" data-testid="node-router2">
                  <div
                    className={`w-16 h-16 rounded-lg flex items-center justify-center transition-all duration-300 ${
                      packetLocation === "router2" ? "bg-purple-500 scale-110 ring-4 ring-purple-300" : "bg-purple-500/50"
                    }`}
                  >
                    <Router className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-center mt-2 text-sm font-medium">Router 2</div>
                </div>

                <div className="absolute bottom-20 left-1/2 -translate-x-1/2" data-testid="node-router3">
                  <div
                    className={`w-16 h-16 rounded-lg flex items-center justify-center transition-all duration-300 ${
                      packetLocation === "router3" ? "bg-purple-500 scale-110 ring-4 ring-purple-300" : "bg-purple-500/50"
                    }`}
                  >
                    <Router className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-center mt-2 text-sm font-medium">Router 3</div>
                </div>

                <div className="absolute bottom-8 left-8" data-testid="node-destination">
                  <div
                    className={`w-20 h-20 rounded-lg flex items-center justify-center transition-all duration-300 ${
                      packetLocation === "destination" ? "bg-green-500 scale-110 ring-4 ring-green-300" : "bg-green-500/50"
                    }`}
                  >
                    <Server className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-center mt-2 text-sm font-medium">Destination</div>
                </div>

                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <line x1="120" y1="60" x2="50%" y2="60" stroke="currentColor" strokeWidth="2" className="text-border" />
                  <line x1="50%" y1="80" x2="calc(100% - 80px)" y2="50%" stroke="currentColor" strokeWidth="2" className="text-border" />
                  <line x1="calc(100% - 100px)" y1="50%" x2="50%" y2="calc(100% - 120px)" stroke="currentColor" strokeWidth="2" className="text-border" />
                  <line x1="calc(50% - 20px)" y1="calc(100% - 100px)" x2="120" y2="calc(100% - 60px)" stroke="currentColor" strokeWidth="2" className="text-border" />
                </svg>

                {packetLocation !== "source" && packetLocation !== "destination" && (
                  <div
                    className="absolute w-3 h-3 bg-primary rounded-full animate-pulse"
                    style={{
                      top: packetLocation === "router1" ? "60px" : packetLocation === "router2" ? "50%" : "calc(100% - 120px)",
                      left: packetLocation === "router1" ? "50%" : packetLocation === "router2" ? "calc(100% - 80px)" : "50%",
                      transform: "translate(-50%, -50%)",
                    }}
                  />
                )}
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary" data-testid="text-packets-sent">
                    {packetsSent}
                  </div>
                  <div className="text-sm text-muted-foreground">Packets Sent</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-muted-foreground" data-testid="text-current-hop">
                    {packetLocation === "source" ? 0 : packetLocation === "destination" ? 4 : packetLocation === "router1" ? 1 : packetLocation === "router2" ? 2 : 3}
                  </div>
                  <div className="text-sm text-muted-foreground">Current Hop</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-muted-foreground">4</div>
                  <div className="text-sm text-muted-foreground">Total Hops</div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={isAnimating ? handlePause : startAnimation}
                  data-testid="button-play-pause"
                >
                  {isAnimating ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                  {isAnimating ? "Pause" : "Send Packet"}
                </Button>
                <Button
                  onClick={handleReset}
                  variant="outline"
                  data-testid="button-reset"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card data-testid="card-concepts">
              <CardHeader>
                <CardTitle>Network Flow Concepts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div data-testid="concept-packet">
                  <h4 className="font-semibold mb-1">Packet</h4>
                  <p className="text-muted-foreground">
                    Unit of data transmitted over a network, containing header and payload.
                  </p>
                </div>
                <div data-testid="concept-hop">
                  <h4 className="font-semibold mb-1">Hop</h4>
                  <p className="text-muted-foreground">
                    Each intermediate device (router/switch) a packet passes through.
                  </p>
                </div>
                <div data-testid="concept-routing">
                  <h4 className="font-semibold mb-1">Routing</h4>
                  <p className="text-muted-foreground">
                    Process of selecting paths for packets to travel across networks.
                  </p>
                </div>
                <div data-testid="concept-latency">
                  <h4 className="font-semibold mb-1">Latency</h4>
                  <p className="text-muted-foreground">
                    Time delay between sending and receiving data across the network.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Packet Structure</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="border rounded-md overflow-hidden">
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-3 border-b">
                    <div className="text-sm font-semibold">IP Header</div>
                    <div className="text-xs text-muted-foreground mt-1">Source & Destination Address</div>
                  </div>
                  <div className="bg-purple-100 dark:bg-purple-900/30 p-3 border-b">
                    <div className="text-sm font-semibold">TCP/UDP Header</div>
                    <div className="text-xs text-muted-foreground mt-1">Port Numbers, Sequence</div>
                  </div>
                  <div className="bg-green-100 dark:bg-green-900/30 p-3">
                    <div className="text-sm font-semibold">Data Payload</div>
                    <div className="text-xs text-muted-foreground mt-1">Actual Application Data</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Traffic Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Bandwidth</span>
                  <Badge variant="secondary">100 Mbps</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Throughput</span>
                  <Badge variant="secondary">85 Mbps</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Packet Loss</span>
                  <Badge variant="secondary">0.1%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Jitter</span>
                  <Badge variant="secondary">5ms</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Tabs defaultValue="ipv4" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="ipv4" data-testid="tab-ipv4">IPv4 Addressing</TabsTrigger>
            <TabsTrigger value="routing" data-testid="tab-routing">Routing Tables</TabsTrigger>
          </TabsList>
          <TabsContent value="ipv4" className="mt-6" data-testid="content-ipv4">
            <Card>
              <CardHeader>
                <CardTitle>IPv4 Address Structure</CardTitle>
                <CardDescription>
                  Understanding IP addresses and subnetting
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Class A</h4>
                    <div className="bg-muted rounded-md p-3 font-mono text-sm">
                      1.0.0.0 - 126.255.255.255
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      16.7 million hosts per network
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Class B</h4>
                    <div className="bg-muted rounded-md p-3 font-mono text-sm">
                      128.0.0.0 - 191.255.255.255
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      65,536 hosts per network
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Class C</h4>
                    <div className="bg-muted rounded-md p-3 font-mono text-sm">
                      192.0.0.0 - 223.255.255.255
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      254 hosts per network
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Private Ranges</h4>
                    <div className="bg-muted rounded-md p-3 font-mono text-sm space-y-1">
                      <div>10.0.0.0/8</div>
                      <div>172.16.0.0/12</div>
                      <div>192.168.0.0/16</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="routing" className="mt-6" data-testid="content-routing">
            <Card>
              <CardHeader>
                <CardTitle>Example Routing Table</CardTitle>
                <CardDescription>
                  How routers determine the path for packets
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Destination</th>
                        <th className="text-left py-3 px-4 font-semibold">Netmask</th>
                        <th className="text-left py-3 px-4 font-semibold">Gateway</th>
                        <th className="text-left py-3 px-4 font-semibold">Interface</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="py-3 px-4 font-mono">0.0.0.0</td>
                        <td className="py-3 px-4 font-mono">0.0.0.0</td>
                        <td className="py-3 px-4 font-mono">192.168.1.1</td>
                        <td className="py-3 px-4">eth0</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4 font-mono">192.168.1.0</td>
                        <td className="py-3 px-4 font-mono">255.255.255.0</td>
                        <td className="py-3 px-4 font-mono">0.0.0.0</td>
                        <td className="py-3 px-4">eth0</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4 font-mono">10.0.0.0</td>
                        <td className="py-3 px-4 font-mono">255.0.0.0</td>
                        <td className="py-3 px-4 font-mono">192.168.1.254</td>
                        <td className="py-3 px-4">eth1</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
