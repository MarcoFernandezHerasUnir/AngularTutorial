export interface Course {
    courseId: string;
    title: string;
    framework: {
        name: string;
        version: string;
        releaseDate: string;
        maintainer: string;
    };
    metadata: {
        language: string;
        level: string;
        estimatedDurationMinutes: number;
        tags: string[];
    };
    sections: CourseSection[];
}

export interface CourseSection {
    id: string;
    order: number;
    slug: string;
    title: string;
    summary: string;
    subsections?: CourseSubsection[];
    objectives?: { title: string; description: string }[];
}

export interface CourseSubsection {
    id: string;
    letter: string;
    question: string;
    paragraphs?: string[];
    highlights?: string[];
    tip?: string;
    items?: { label: string; description: string }[];
    steps?: CourseStep[];
    commands?: {
        action: string;
        command: string;
        alias: string | null;
        description: string;
    }[];
}

export interface CourseStep {
    stepNumber: number;
    title: string;
    description: string;
    tip?: string;
    codeBlock?: {
        language: string;
        filename?: string;
        code: string;
    };
    note?: {
        type: 'info' | 'warning';
        platform?: string;
        text: string;
    };
}
