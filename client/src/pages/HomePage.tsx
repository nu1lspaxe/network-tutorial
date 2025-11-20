import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { Network, Layers, Server, Globe, ArrowRight, Clock } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Topic } from "@shared/schema";

const topicIcons: Record<string, any> = {
  Network,
  Layers,
  Server,
  Globe,
};

const topicColors: Record<string, string> = {
  "tcp-udp": "bg-blue-500",
  "congestion-control": "bg-purple-500",
  "reverse-proxy": "bg-green-500",
  "network-flow": "bg-orange-500",
};

const topicMeta: Record<string, { lessons: number; estimatedTime: number; difficulty: string }> = {
  "tcp-udp": { lessons: 4, estimatedTime: 45, difficulty: "Beginner" },
  "congestion-control": { lessons: 5, estimatedTime: 60, difficulty: "Intermediate" },
  "reverse-proxy": { lessons: 3, estimatedTime: 40, difficulty: "Intermediate" },
  "network-flow": { lessons: 4, estimatedTime: 50, difficulty: "Beginner" },
};

const difficultyColors: Record<string, string> = {
  Beginner: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  Intermediate: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
  Advanced: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
};

export default function HomePage() {
  const { data: topics, isLoading, error } = useQuery<Topic[]>({
    queryKey: ["/api/topics"],
  });

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Error Loading Topics</CardTitle>
            <CardDescription>
              Failed to load learning topics. Please try refreshing the page.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-hero-title">
            Master Computer Networking Concepts
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8" data-testid="text-hero-subtitle">
            Learn through interactive visualizations, hands-on simulations, and clear explanations designed for college students.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" asChild data-testid="button-get-started">
              <Link href="/tcp-udp">
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild data-testid="button-browse-topics">
              <a href="#topics">Browse Topics</a>
            </Button>
          </div>
        </div>

        <div id="topics" className="mb-12">
          <h2 className="text-3xl font-semibold mb-8" data-testid="text-topics-heading">
            Learning Topics
          </h2>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i}>
                  <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-4">
                    <Skeleton className="w-14 h-14 rounded-md" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-4">
                      <Skeleton className="h-4 w-20" />
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-4 w-20" />
                    </div>
                    <Skeleton className="h-10 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {topics?.map((topic) => {
                const Icon = topicIcons[topic.icon] || Network;
                const meta = topicMeta[topic.id] || { lessons: 0, estimatedTime: 0, difficulty: "Beginner" };
                const color = topicColors[topic.id] || "bg-blue-500";

                return (
                  <Card
                    key={topic.id}
                    className="hover-elevate active-elevate-2 transition-all cursor-pointer"
                    data-testid={`card-topic-${topic.id}`}
                  >
                    <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-4">
                      <div className={`p-3 rounded-md ${color} text-white flex-shrink-0`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-xl mb-2">{topic.title}</CardTitle>
                        <CardDescription className="text-sm">{topic.description}</CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                        <div className="flex items-center gap-1" data-testid={`text-time-${topic.id}`}>
                          <Clock className="w-4 h-4" />
                          <span>{meta.estimatedTime} min</span>
                        </div>
                        <Badge
                          variant="secondary"
                          className={difficultyColors[meta.difficulty]}
                          data-testid={`badge-difficulty-${topic.id}`}
                        >
                          {meta.difficulty}
                        </Badge>
                        <span data-testid={`text-lessons-${topic.id}`}>{meta.lessons} lessons</span>
                      </div>
                      <Button asChild className="w-full" data-testid={`button-start-${topic.id}`}>
                        <Link href={`/${topic.id}`}>
                          Start Learning
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>

        <Card className="bg-primary text-primary-foreground" data-testid="card-cta">
          <CardHeader>
            <CardTitle className="text-2xl">Ready to master networking?</CardTitle>
            <CardDescription className="text-primary-foreground/80">
              Start with TCP and UDP fundamentals and work your way up to advanced concepts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              size="lg"
              variant="secondary"
              asChild
              data-testid="button-cta-start"
            >
              <Link href="/tcp-udp">Begin Your Journey</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
