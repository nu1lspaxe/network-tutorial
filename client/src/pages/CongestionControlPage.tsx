import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Algorithm = "slow-start" | "aimd" | "cubic";

export default function CongestionControlPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [algorithm, setAlgorithm] = useState<Algorithm>("slow-start");
  const [windowSize, setWindowSize] = useState(1);
  const [threshold, setThreshold] = useState(16);
  const [time, setTime] = useState(0);
  const [history, setHistory] = useState<number[]>([1]);
  const [lossOccurred, setLossOccurred] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      setTime((t) => {
        const newTime = t + 1;
        
        if (newTime % 15 === 0 && !lossOccurred) {
          setLossOccurred(true);
          return newTime;
        }

        let newWindow = windowSize;

        if (lossOccurred) {
          if (algorithm === "aimd") {
            newWindow = Math.max(1, windowSize - windowSize / 2);
            setThreshold(Math.max(1, windowSize / 2));
          } else if (algorithm === "slow-start") {
            newWindow = 1;
            setThreshold(Math.max(1, windowSize / 2));
          } else if (algorithm === "cubic") {
            newWindow = Math.max(1, windowSize * 0.7);
            setThreshold(Math.max(1, windowSize * 0.7));
          }
          setLossOccurred(false);
        } else {
          if (algorithm === "slow-start") {
            if (windowSize < threshold) {
              newWindow = Math.min(32, windowSize * 2);
            } else {
              newWindow = Math.min(32, windowSize + 1);
            }
          } else if (algorithm === "aimd") {
            newWindow = Math.min(32, windowSize + 1);
          } else if (algorithm === "cubic") {
            const increment = Math.pow((newTime % 15) * 0.1, 3) + 0.5;
            newWindow = Math.min(32, windowSize + increment);
          }
        }

        setWindowSize(newWindow);
        setHistory((h) => [...h.slice(-30), newWindow]);
        
        return newTime;
      });
    }, 500);
  }, [isPlaying, windowSize, algorithm, threshold, lossOccurred]);

  const handleReset = () => {
    setIsPlaying(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setWindowSize(1);
    setThreshold(16);
    setTime(0);
    setHistory([1]);
    setLossOccurred(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4" data-testid="text-page-title">
            Congestion Control
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-page-description">
            Visualize how TCP manages network congestion using different algorithms to maintain optimal throughput.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <Card className="lg:col-span-2" data-testid="card-simulator">
            <CardHeader>
              <CardTitle>Congestion Window Simulator</CardTitle>
              <CardDescription>
                Watch how the congestion window grows and shrinks over time
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Algorithm</label>
                  <Select value={algorithm} onValueChange={(v) => setAlgorithm(v as Algorithm)}>
                    <SelectTrigger data-testid="select-algorithm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="slow-start" data-testid="option-slow-start">Slow Start</SelectItem>
                      <SelectItem value="aimd" data-testid="option-aimd">AIMD (Additive Increase Multiplicative Decrease)</SelectItem>
                      <SelectItem value="cubic" data-testid="option-cubic">TCP Cubic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="h-64 bg-muted/30 rounded-md p-4 relative overflow-hidden">
                  <div className="absolute inset-4">
                    <div className="flex items-end justify-between h-full gap-1">
                      {history.map((value, index) => (
                        <div
                          key={index}
                          className="flex-1 bg-primary rounded-t transition-all duration-300"
                          style={{
                            height: `${(value / 32) * 100}%`,
                            opacity: 0.7 + (index / history.length) * 0.3,
                          }}
                          data-testid={`bar-${index}`}
                        />
                      ))}
                    </div>
                    {threshold < 32 && (
                      <div
                        className="absolute left-0 right-0 border-t-2 border-dashed border-yellow-500"
                        style={{ bottom: `${(threshold / 32) * 100}%` }}
                      >
                        <span className="absolute -top-5 right-2 text-xs font-medium text-yellow-600">
                          Threshold
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary" data-testid="text-window-size">
                      {windowSize.toFixed(1)}
                    </div>
                    <div className="text-sm text-muted-foreground">Window Size</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-muted-foreground" data-testid="text-threshold">
                      {threshold.toFixed(1)}
                    </div>
                    <div className="text-sm text-muted-foreground">Threshold</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-muted-foreground" data-testid="text-time">
                      {time}
                    </div>
                    <div className="text-sm text-muted-foreground">Time (RTT)</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => setIsPlaying(!isPlaying)}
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
            <Card data-testid="card-algorithm-info">
              <CardHeader>
                <CardTitle className="text-lg">
                  {algorithm === "slow-start" && "Slow Start"}
                  {algorithm === "aimd" && "AIMD"}
                  {algorithm === "cubic" && "TCP Cubic"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {algorithm === "slow-start" && (
                  <div data-testid="info-slow-start">
                    <p className="text-muted-foreground">
                      Exponentially increases the congestion window until reaching the threshold, then switches to linear growth.
                    </p>
                    <div className="space-y-2">
                      <h4 className="font-semibold">How it works:</h4>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        <li>Starts with window size = 1</li>
                        <li>Doubles every RTT until threshold</li>
                        <li>Linear increase after threshold</li>
                        <li>On loss: window = 1, threshold = window/2</li>
                      </ul>
                    </div>
                  </div>
                )}
                {algorithm === "aimd" && (
                  <div data-testid="info-aimd">
                    <p className="text-muted-foreground">
                      Additively increases the window size on success and multiplicatively decreases on packet loss.
                    </p>
                    <div className="space-y-2">
                      <h4 className="font-semibold">How it works:</h4>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        <li>Increase: window += 1 per RTT</li>
                        <li>Decrease: window *= 0.5 on loss</li>
                        <li>Fair bandwidth sharing</li>
                        <li>Stable convergence</li>
                      </ul>
                    </div>
                  </div>
                )}
                {algorithm === "cubic" && (
                  <div data-testid="info-cubic">
                    <p className="text-muted-foreground">
                      Modern algorithm using cubic function for faster recovery and better high-bandwidth performance.
                    </p>
                    <div className="space-y-2">
                      <h4 className="font-semibold">How it works:</h4>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        <li>Cubic growth function</li>
                        <li>Fast recovery after loss</li>
                        <li>Better for high-speed networks</li>
                        <li>Default in Linux since 2006</li>
                      </ul>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card data-testid="card-key-concepts">
              <CardHeader>
                <CardTitle className="text-lg">Key Concepts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div data-testid="concept-congestion-window">
                  <h4 className="font-semibold mb-1">Congestion Window</h4>
                  <p className="text-muted-foreground">
                    Number of packets that can be sent without acknowledgment.
                  </p>
                </div>
                <div data-testid="concept-rtt">
                  <h4 className="font-semibold mb-1">RTT (Round Trip Time)</h4>
                  <p className="text-muted-foreground">
                    Time for a packet to travel to destination and back.
                  </p>
                </div>
                <div data-testid="concept-packet-loss">
                  <h4 className="font-semibold mb-1">Packet Loss</h4>
                  <p className="text-muted-foreground">
                    Signal of network congestion, triggers window reduction.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
