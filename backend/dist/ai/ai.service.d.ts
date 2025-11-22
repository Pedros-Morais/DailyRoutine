interface ExtractedTask {
    title: string;
    description?: string;
    type: 'task' | 'commitment' | 'habit';
    date: Date;
    startTime?: Date;
    endTime?: Date;
    priority: 'low' | 'medium' | 'high';
}
export declare class AiService {
    private readonly logger;
    private openai;
    constructor();
    extractTasksFromNote(content: string, noteDate: Date): Promise<ExtractedTask[]>;
    private extractWithOpenAI;
    private extractWithMock;
}
export {};
