import { type Topic, type Lesson, type UserProgress, type InsertTopic, type InsertLesson, type InsertUserProgress } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllTopics(): Promise<Topic[]>;
  getTopic(id: string): Promise<Topic | undefined>;
  createTopic(topic: InsertTopic): Promise<Topic>;

  getAllLessons(): Promise<Lesson[]>;
  getLessonsByTopic(topicId: string): Promise<Lesson[]>;
  getLesson(id: string): Promise<Lesson | undefined>;
  createLesson(lesson: InsertLesson): Promise<Lesson>;

  getAllProgress(): Promise<UserProgress[]>;
  getProgress(lessonId: string): Promise<UserProgress | undefined>;
  createProgress(progress: InsertUserProgress): Promise<UserProgress>;
  updateProgress(lessonId: string, completed: boolean): Promise<UserProgress | undefined>;
}

export class MemStorage implements IStorage {
  private topics: Map<string, Topic>;
  private lessons: Map<string, Lesson>;
  private progress: Map<string, UserProgress>;

  constructor() {
    this.topics = new Map();
    this.lessons = new Map();
    this.progress = new Map();
    this.seedData();
  }

  private seedData() {
    const topicsData: Topic[] = [
      {
        id: "tcp-udp",
        title: "TCP & UDP Protocols",
        description: "Understand the fundamental differences between TCP and UDP, and when to use each protocol for your applications.",
        icon: "Network",
        order: 1,
      },
      {
        id: "congestion-control",
        title: "Congestion Control",
        description: "Master congestion control algorithms like Slow Start, AIMD, and TCP Cubic through interactive visualizations.",
        icon: "Layers",
        order: 2,
      },
      {
        id: "reverse-proxy",
        title: "Reverse Proxy",
        description: "Learn how reverse proxies work, their benefits, and how they route traffic in modern web architectures.",
        icon: "Server",
        order: 3,
      },
      {
        id: "network-flow",
        title: "Network Flow & Traffic",
        description: "Visualize packet flow, data transmission, and understand how networks handle data at scale.",
        icon: "Globe",
        order: 4,
      },
    ];

    const lessonsData: Lesson[] = [
      {
        id: "tcp-udp-1",
        topicId: "tcp-udp",
        title: "Introduction to TCP",
        description: "Learn about the Transmission Control Protocol and its connection-oriented nature.",
        content: "TCP is a connection-oriented protocol that ensures reliable data delivery...",
        estimatedMinutes: 15,
        order: 1,
        difficulty: "Beginner",
      },
      {
        id: "tcp-udp-2",
        topicId: "tcp-udp",
        title: "Understanding UDP",
        description: "Explore the User Datagram Protocol and its connectionless approach.",
        content: "UDP is a connectionless protocol that prioritizes speed over reliability...",
        estimatedMinutes: 12,
        order: 2,
        difficulty: "Beginner",
      },
      {
        id: "tcp-udp-3",
        topicId: "tcp-udp",
        title: "TCP Three-Way Handshake",
        description: "Deep dive into how TCP establishes connections.",
        content: "The three-way handshake is TCP's method for establishing a connection...",
        estimatedMinutes: 10,
        order: 3,
        difficulty: "Intermediate",
      },
      {
        id: "tcp-udp-4",
        topicId: "tcp-udp",
        title: "When to Use TCP vs UDP",
        description: "Learn to choose the right protocol for different applications.",
        content: "Choosing between TCP and UDP depends on your application requirements...",
        estimatedMinutes: 8,
        order: 4,
        difficulty: "Beginner",
      },
      {
        id: "congestion-1",
        topicId: "congestion-control",
        title: "Introduction to Congestion Control",
        description: "Understand why congestion control is essential for network stability.",
        content: "Congestion control prevents network collapse by managing data flow...",
        estimatedMinutes: 12,
        order: 1,
        difficulty: "Intermediate",
      },
      {
        id: "congestion-2",
        topicId: "congestion-control",
        title: "Slow Start Algorithm",
        description: "Learn how TCP gradually increases transmission rate.",
        content: "Slow Start begins with a small congestion window and grows exponentially...",
        estimatedMinutes: 15,
        order: 2,
        difficulty: "Intermediate",
      },
      {
        id: "congestion-3",
        topicId: "congestion-control",
        title: "AIMD Strategy",
        description: "Explore Additive Increase Multiplicative Decrease.",
        content: "AIMD is the core strategy for TCP congestion avoidance...",
        estimatedMinutes: 13,
        order: 3,
        difficulty: "Intermediate",
      },
      {
        id: "congestion-4",
        topicId: "congestion-control",
        title: "TCP Cubic",
        description: "Modern congestion control for high-speed networks.",
        content: "TCP Cubic uses a cubic function for faster recovery...",
        estimatedMinutes: 12,
        order: 4,
        difficulty: "Advanced",
      },
      {
        id: "congestion-5",
        topicId: "congestion-control",
        title: "Congestion Window Dynamics",
        description: "Understand how the congestion window adapts to network conditions.",
        content: "The congestion window size determines throughput and network efficiency...",
        estimatedMinutes: 8,
        order: 5,
        difficulty: "Intermediate",
      },
      {
        id: "proxy-1",
        topicId: "reverse-proxy",
        title: "What is a Reverse Proxy?",
        description: "Introduction to reverse proxy concepts and architecture.",
        content: "A reverse proxy sits between clients and servers, forwarding requests...",
        estimatedMinutes: 10,
        order: 1,
        difficulty: "Beginner",
      },
      {
        id: "proxy-2",
        topicId: "reverse-proxy",
        title: "Load Balancing with Proxies",
        description: "Learn how reverse proxies distribute traffic across servers.",
        content: "Load balancing ensures no single server becomes overwhelmed...",
        estimatedMinutes: 15,
        order: 2,
        difficulty: "Intermediate",
      },
      {
        id: "proxy-3",
        topicId: "reverse-proxy",
        title: "Nginx Configuration",
        description: "Hands-on guide to configuring Nginx as a reverse proxy.",
        content: "Nginx is a popular choice for reverse proxy implementations...",
        estimatedMinutes: 15,
        order: 3,
        difficulty: "Intermediate",
      },
      {
        id: "flow-1",
        topicId: "network-flow",
        title: "Packet Structure",
        description: "Learn about packet headers and payload organization.",
        content: "Network packets contain headers with routing information and data payload...",
        estimatedMinutes: 12,
        order: 1,
        difficulty: "Beginner",
      },
      {
        id: "flow-2",
        topicId: "network-flow",
        title: "Routing Fundamentals",
        description: "Understand how routers forward packets across networks.",
        content: "Routers use routing tables to determine the best path for packets...",
        estimatedMinutes: 14,
        order: 2,
        difficulty: "Beginner",
      },
      {
        id: "flow-3",
        topicId: "network-flow",
        title: "IP Addressing and Subnetting",
        description: "Master IPv4 addressing and subnet calculations.",
        content: "IP addresses uniquely identify devices on networks...",
        estimatedMinutes: 16,
        order: 3,
        difficulty: "Intermediate",
      },
      {
        id: "flow-4",
        topicId: "network-flow",
        title: "Traffic Analysis",
        description: "Learn to analyze network traffic patterns and metrics.",
        content: "Understanding traffic patterns helps optimize network performance...",
        estimatedMinutes: 8,
        order: 4,
        difficulty: "Intermediate",
      },
    ];

    topicsData.forEach((topic) => this.topics.set(topic.id, topic));
    lessonsData.forEach((lesson) => this.lessons.set(lesson.id, lesson));
  }

  async getAllTopics(): Promise<Topic[]> {
    return Array.from(this.topics.values()).sort((a, b) => a.order - b.order);
  }

  async getTopic(id: string): Promise<Topic | undefined> {
    return this.topics.get(id);
  }

  async createTopic(insertTopic: InsertTopic): Promise<Topic> {
    const topic: Topic = { ...insertTopic };
    this.topics.set(topic.id, topic);
    return topic;
  }

  async getAllLessons(): Promise<Lesson[]> {
    return Array.from(this.lessons.values()).sort((a, b) => a.order - b.order);
  }

  async getLessonsByTopic(topicId: string): Promise<Lesson[]> {
    return Array.from(this.lessons.values())
      .filter((lesson) => lesson.topicId === topicId)
      .sort((a, b) => a.order - b.order);
  }

  async getLesson(id: string): Promise<Lesson | undefined> {
    return this.lessons.get(id);
  }

  async createLesson(insertLesson: InsertLesson): Promise<Lesson> {
    const lesson: Lesson = { ...insertLesson };
    this.lessons.set(lesson.id, lesson);
    return lesson;
  }

  async getAllProgress(): Promise<UserProgress[]> {
    return Array.from(this.progress.values());
  }

  async getProgress(lessonId: string): Promise<UserProgress | undefined> {
    return Array.from(this.progress.values()).find((p) => p.lessonId === lessonId);
  }

  async createProgress(insertProgress: InsertUserProgress): Promise<UserProgress> {
    const id = randomUUID();
    const progress: UserProgress = { ...insertProgress, id };
    this.progress.set(id, progress);
    return progress;
  }

  async updateProgress(lessonId: string, completed: boolean): Promise<UserProgress | undefined> {
    const existing = await this.getProgress(lessonId);
    if (existing) {
      existing.completed = completed;
      existing.lastAccessed = new Date().toISOString();
      this.progress.set(existing.id, existing);
      return existing;
    }
    
    const newProgress = await this.createProgress({
      lessonId,
      completed,
      lastAccessed: new Date().toISOString(),
    });
    return newProgress;
  }
}

export const storage = new MemStorage();
