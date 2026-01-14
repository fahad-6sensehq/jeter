// import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
// import { Redis } from 'ioredis';
// import { Observable, Subject } from 'rxjs';

// @Injectable()
// export class PubSubService implements OnModuleDestroy {
//     private readonly logger = new Logger(PubSubService.name);
//     private readonly namespace = 'beta:';
//     private readonly subClient: Redis;
//     private readonly messageSubjects = new Map<string, Subject<any>>();
//     private readonly activeSubscriptions = new Set<string>();

//     constructor() {
//         this.subClient = new Redis({ host: 'localhost', port: 6379 });
//         this.setupMessageHandler();
//     }

//     private setupMessageHandler(): void {
//         this.logger.log('Setting up message handler');
//         this.subClient.on('message', (channel: string, message: string) => {
//             const channelName = channel.replace(this.namespace, '');
//             const subject = this.messageSubjects.get(channelName);

//             if (subject) {
//                 try {
//                     const parsed = JSON.parse(message);
//                     subject.next(parsed);
//                 } catch {
//                     subject.next(message);
//                 }
//             }
//         });

//         this.logger.log('Setting up pattern message handler');
//         this.subClient.on('pmessage', (pattern: string, channel: string, message: string) => {
//             const channelName = channel.replace(this.namespace, '');
//             const subject = this.messageSubjects.get(channelName);

//             if (subject) {
//                 try {
//                     const parsed = JSON.parse(message);
//                     subject.next(parsed);
//                 } catch {
//                     subject.next(message);
//                 }
//             }
//         });

//         this.logger.log('Setting up error handler');
//         this.subClient.on('error', (error) => {
//             this.logger.error('Redis subscription error:', error);
//         });
//     }

//     subscribe(channel: string): Observable<any> {
//         this.logger.log(`Subscribing to channel: ${channel}`);
//         const channelName = this.namespace + channel;

//         if (!this.messageSubjects.has(channel)) {
//             this.messageSubjects.set(channel, new Subject<any>());
//         }

//         if (!this.activeSubscriptions.has(channel)) {
//             this.subClient.subscribe(channelName).catch((error) => {
//                 this.logger.error(`Failed to subscribe to channel ${channelName}:`, error);
//             });
//             this.activeSubscriptions.add(channel);
//         }

//         return this.messageSubjects.get(channel)!.asObservable();
//     }

//     subscribePattern(pattern: string): Observable<{ channel: string; message: any }> {
//         this.logger.log(`Subscribing to pattern: ${pattern}`);
//         const patternName = this.namespace + pattern;
//         const subjectKey = `pattern:${pattern}`;

//         if (!this.messageSubjects.has(subjectKey)) {
//             this.messageSubjects.set(subjectKey, new Subject<any>());
//         }

//         if (!this.activeSubscriptions.has(subjectKey)) {
//             this.subClient.psubscribe(patternName).catch((error) => {
//                 this.logger.error(`Failed to subscribe to pattern ${patternName}:`, error);
//             });
//             this.activeSubscriptions.add(subjectKey);
//             this.logger.log(`Subscribed to pattern: ${patternName}`);
//         }

//         // Create a wrapper observable that includes channel info
//         const baseSubject = this.messageSubjects.get(subjectKey)!;
//         return new Observable((observer) => {
//             const subscription = baseSubject.subscribe({
//                 next: (message) => {
//                     // Note: For pattern subscriptions, we'd need to track which channel the message came from
//                     // This is a simplified version
//                     observer.next({ channel: pattern, message });
//                 },
//                 error: (error) => observer.error(error),
//                 complete: () => observer.complete(),
//             });

//             return () => subscription.unsubscribe();
//         });
//     }

//     async unsubscribe(channel: string): Promise<void> {
//         const channelName = this.namespace + channel;

//         if (this.activeSubscriptions.has(channel)) {
//             await this.subClient.unsubscribe(channelName);
//             this.activeSubscriptions.delete(channel);
//             const subject = this.messageSubjects.get(channel);
//             if (subject) {
//                 subject.complete();
//                 this.messageSubjects.delete(channel);
//             }
//             this.logger.log(`Unsubscribed from channel: ${channelName}`);
//         }
//     }

//     async unsubscribePattern(pattern: string): Promise<void> {
//         const patternName = this.namespace + pattern;
//         const subjectKey = `pattern:${pattern}`;

//         if (this.activeSubscriptions.has(subjectKey)) {
//             await this.subClient.punsubscribe(patternName);
//             this.activeSubscriptions.delete(subjectKey);
//             const subject = this.messageSubjects.get(subjectKey);
//             if (subject) {
//                 subject.complete();
//                 this.messageSubjects.delete(subjectKey);
//             }
//             this.logger.log(`Unsubscribed from pattern: ${patternName}`);
//         }
//     }

//     async onModuleDestroy(): Promise<void> {
//         // Unsubscribe from all channels
//         const unsubscribePromises: Promise<void>[] = [];
//         for (const channel of this.activeSubscriptions) {
//             if (channel.startsWith('pattern:')) {
//                 const pattern = channel.replace('pattern:', '');
//                 unsubscribePromises.push(this.unsubscribePattern(pattern));
//             } else {
//                 unsubscribePromises.push(this.unsubscribe(channel));
//             }
//         }
//         await Promise.all(unsubscribePromises);

//         // Complete all subjects
//         for (const subject of this.messageSubjects.values()) {
//             subject.complete();
//         }
//         this.messageSubjects.clear();

//         // Disconnect Redis client
//         await this.subClient.quit();
//         this.logger.log('PubSubService cleaned up');
//     }
// }
