
import "dotenv/config";
import Groq from "groq-sdk";
import * as z from "zod";

// 1. Initialize Groq
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

// 2. JSON schema for the interview report


const interviewReportJsonSchema = {
    type: "object",
    additionalProperties: false,

    properties: {
        candidateName: {
            type: "string",
            description: "Candidate's full name extracted from the resume. Return Candidate if unavailable."
        },

        jobTitle: {
            type: "string",
            description: "Target job title extracted from the employer's job description. Return Interview Report if unavailable."
        },

        jobDescription: {
            type: "string"
        },

        resume: {
            type: "string"
        },

        selfDescription: {
            type: "string"
        },

        matchScore: {
            type: "number"
        },

        technicalQuestions: {
            type: "array",
            items: {
                type: "object",
                additionalProperties: false,
                properties: {
                    question: {
                        type: "string"
                    },
                    intension: {
                        type: "string"
                    },
                    answer: {
                        type: "string"
                    }
                },
                required: [
                    "question",
                    "intension",
                    "answer"
                ]
            }
        },

        behavioralQuestion: {
            type: "array",
            items: {
                type: "object",
                additionalProperties: false,
                properties: {
                    question: {
                        type: "string"
                    },
                    intension: {
                        type: "string"
                    },
                    answer: {
                        type: "string"
                    }
                },
                required: [
                    "question",
                    "intension",
                    "answer"
                ]
            }
        },

        skillGaps: {
            type: "array",
            items: {
                type: "object",
                additionalProperties: false,
                properties: {
                    skill: {
                        type: "string"
                    },
                    severity: {
                        type: "string",
                        enum: ["low", "medium", "high"]
                    }
                },
                required: [
                    "skill",
                    "severity"
                ]
            }
        },

        preparationPlan: {
            type: "array",
            items: {
                type: "object",
                additionalProperties: false,
                properties: {
                    day: {
                        type: "integer"
                    },
                    focus: {
                        type: "string"
                    },
                    task: {
                        type: "array",
                        items: {
                            type: "string"
                        }
                    }
                },
                required: [
                    "day",
                    "focus",
                    "task"
                ]
            }
        }
    },

    required: [
        "candidateName",
        "jobTitle",
        "jobDescription",
        "resume",
        "selfDescription",
        "matchScore",
        "technicalQuestions",
        "behavioralQuestion",
        "skillGaps",
        "preparationPlan"
    ]
};



// 3. Convert JSON schema into Zod schema
const interviewReportSchema = z.fromJSONSchema(
    interviewReportJsonSchema
);

// 4. Generate interview report using Groq
async function generateInterviewReport({
    jobDescription,
    resume,
    selfDescription
}) {

    const prompt = `
You are an expert technical interviewer and career advisor.

IMPORTANT: Understand these three inputs correctly.

1. JOB DESCRIPTION:
This is the employer's job requirements, responsibilities and required skills.
${jobDescription}

2. CANDIDATE RESUME:
This is the candidate's education, projects, experience and technical skills.
${resume}

3. CANDIDATE SELF DESCRIPTION:
This is the candidate's personal introduction and career goals.
${selfDescription}

Generate an interview preparation report for this candidate.
Extract candidateName from the candidate's resume.
Extract jobTitle from the employer's job description.

- candidateName: Candidate's full name from resume.
- jobTitle: Target job title from job description.

Do not use the recruiter's name as the candidate's name.
Do not use the candidate's current designation as the target job title.
If the candidate's name is unavailable, return "Candidate".
If the job title is unavailable, return "Interview Report".

Return these exact JSON fields:
- jobDescription: Copy the employer's job description.
- resume: Copy the candidate's resume.
- selfDescription: Copy the candidate's self-description.
- matchScore: Number from 0 to 100.
- technicalQuestions: Array of question, intension and answer objects.
- behavioralQuestion: Array of question, intension and answer objects.
- skillGaps: Array of skill and severity objects.
- preparationPlan: Seven-day preparation plan.

Do not interchange the three input fields.
Do not invent candidate qualifications or experience.
Return valid JSON matching the provided schema.
`;

    try {
       
const response = await groq.chat.completions.create({
    model: "openai/gpt-oss-20b",

    messages: [
        {
            role: "system",
            content: "You are an expert technical interviewer and career advisor."
        },
        {
            role: "user",
            content: prompt
        }
    ],

    max_completion_tokens: 4096,

    response_format: {
        type: "json_schema",
        json_schema: {
            name: "interview_report",
            strict: true,
            schema: interviewReportJsonSchema
        }
    }
});

console.log("Groq response received");

const content = response.choices[0]?.message?.content;

if (!content) {
    throw new Error("Groq returned an empty response");
}

const parsedResponse = JSON.parse(content);

// console.log(
//     "Groq generated JSON:",
//     JSON.stringify(parsedResponse, null, 2)
// );

const validatedReport = interviewReportSchema.parse(
    parsedResponse
);

console.log("Report validation successful");

return validatedReport;


    } catch (error) {
        console.error("Groq interview report generation failed:", error);
        throw error;
    }
}

// 9. Export service function
export default generateInterviewReport;
