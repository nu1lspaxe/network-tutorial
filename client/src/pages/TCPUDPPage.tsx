import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Play, Pause, RotateCcw, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

type PacketStatus = "sending" | "acknowledged" | "lost" | "idle";

export default function TCPUDPPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPacket, setCurrentPacket] = useState(0);
  const [tcpPackets, setTcpPackets] = useState<PacketStatus[]>(
    Array(5).fill("idle")
  );
  const [udpPackets, setUdpPackets] = useState<PacketStatus[]>(
    Array(5).fill("idle")
  );
  const [protocol, setProtocol] = useState<"tcp" | "udp">("tcp");
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const handlePlay = () => {
    if (isPlaying) return;
    setIsPlaying(true);
    simulateTransmission();
  };

  const handlePause = () => {
    setIsPlaying(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setCurrentPacket(0);
    setTcpPackets(Array(5).fill("idle"));
    setUdpPackets(Array(5).fill("idle"));
  };

  const simulateTransmission = () => {
    let packetIndex = 0;
    
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    
    intervalRef.current = setInterval(() => {
      if (packetIndex >= 5) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        setIsPlaying(false);
        return;
      }

      setCurrentPacket(packetIndex);

      if (protocol === "tcp") {
        setTcpPackets((prev) => {
          const next = [...prev];
          next[packetIndex] = "sending";
          return next;
        });

        setTimeout(() => {
          setTcpPackets((prev) => {
            const next = [...prev];
            next[packetIndex] = "acknowledged";
            return next;
          });
        }, 800);
      } else {
        setUdpPackets((prev) => {
          const next = [...prev];
          next[packetIndex] = "sending";
          return next;
        });

        setTimeout(() => {
          setUdpPackets((prev) => {
            const next = [...prev];
            const isLost = Math.random() < 0.2;
            next[packetIndex] = isLost ? "lost" : "acknowledged";
            return next;
          });
        }, 500);
      }

      packetIndex++;
    }, 1500);
  };

  const getPacketIcon = (status: PacketStatus) => {
    switch (status) {
      case "acknowledged":
        return <CheckCircle2 className="w-5 h-5 text-green-600" data-testid="icon-acknowledged" />;
      case "lost":
        return <XCircle className="w-5 h-5 text-red-600" data-testid="icon-lost" />;
      case "sending":
        return <AlertCircle className="w-5 h-5 text-yellow-600 animate-pulse" data-testid="icon-sending" />;
      default:
        return <div className="w-5 h-5 rounded-full bg-muted" data-testid="icon-idle" />;
    }
  };

  const packets = protocol === "tcp" ? tcpPackets : udpPackets;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4" data-testid="text-page-title">
            TCP & UDP Protocols
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-page-description">
            Explore the differences between connection-oriented TCP and connectionless UDP through interactive visualizations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card data-testid="card-visualization">
            <CardHeader>
              <CardTitle>Protocol Visualization</CardTitle>
              <CardDescription>
                Watch how {protocol.toUpperCase()} handles packet transmission
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Tabs value={protocol} onValueChange={(v) => setProtocol(v as "tcp" | "udp")}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="tcp" data-testid="tab-tcp">TCP</TabsTrigger>
                  <TabsTrigger value="udp" data-testid="tab-udp">UDP</TabsTrigger>
                </TabsList>
              </Tabs>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium" data-testid="text-sender">Sender</span>
                  <span className="text-sm font-medium" data-testid="text-receiver">Receiver</span>
                </div>

                <div className="space-y-3">
                  {packets.map((status, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4"
                      data-testid={`packet-${index}`}
                    >
                      <Badge variant="outline" className="w-20" data-testid={`badge-packet-${index}`}>
                        Packet {index + 1}
                      </Badge>
                      <div className="flex-1">
                        <Progress
                          value={status === "sending" ? 50 : status === "idle" ? 0 : 100}
                          className="h-2"
                          data-testid={`progress-packet-${index}`}
                        />
                      </div>
                      <div className="w-8 flex justify-center">
                        {getPacketIcon(status)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 pt-4">
                  <Button
                    onClick={isPlaying ? handlePause : handlePlay}
                    data-testid="button-play-pause"
                  >
                    {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                    {isPlaying ? "Pause" : "Play"}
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
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card data-testid="card-tcp-features">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500" />
                  TCP Features
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Connection-Oriented</h4>
                  <p className="text-sm text-muted-foreground">
                    Establishes a connection before data transfer using a three-way handshake.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Reliable Delivery</h4>
                  <p className="text-sm text-muted-foreground">
                    Guarantees packet delivery with acknowledgments and retransmissions.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Flow Control</h4>
                  <p className="text-sm text-muted-foreground">
                    Manages data transmission rate to prevent overwhelming the receiver.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Use Cases</h4>
                  <p className="text-sm text-muted-foreground">
                    Web browsing, email, file transfers, and any application requiring reliable data delivery.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card data-testid="card-udp-features">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  UDP Features
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Connectionless</h4>
                  <p className="text-sm text-muted-foreground">
                    Sends data without establishing a connection, reducing overhead.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Best-Effort Delivery</h4>
                  <p className="text-sm text-muted-foreground">
                    No guarantees for packet delivery, order, or error correction.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Lower Latency</h4>
                  <p className="text-sm text-muted-foreground">
                    Faster transmission due to minimal protocol overhead.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Use Cases</h4>
                  <p className="text-sm text-muted-foreground">
                    Video streaming, online gaming, VoIP, DNS queries, and real-time applications.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card data-testid="card-comparison">
          <CardHeader>
            <CardTitle>Protocol Comparison</CardTitle>
            <CardDescription>
              Key differences between TCP and UDP at a glance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold">Feature</th>
                    <th className="text-left py-3 px-4 font-semibold">TCP</th>
                    <th className="text-left py-3 px-4 font-semibold">UDP</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b">
                    <td className="py-3 px-4 font-medium">Connection</td>
                    <td className="py-3 px-4 text-muted-foreground">Connection-oriented</td>
                    <td className="py-3 px-4 text-muted-foreground">Connectionless</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-4 font-medium">Reliability</td>
                    <td className="py-3 px-4 text-muted-foreground">Guaranteed delivery</td>
                    <td className="py-3 px-4 text-muted-foreground">Best effort</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-4 font-medium">Speed</td>
                    <td className="py-3 px-4 text-muted-foreground">Slower</td>
                    <td className="py-3 px-4 text-muted-foreground">Faster</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-4 font-medium">Ordering</td>
                    <td className="py-3 px-4 text-muted-foreground">Maintains order</td>
                    <td className="py-3 px-4 text-muted-foreground">No ordering</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium">Overhead</td>
                    <td className="py-3 px-4 text-muted-foreground">Higher (20-60 bytes)</td>
                    <td className="py-3 px-4 text-muted-foreground">Lower (8 bytes)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
