import { GoogleGenAI } from "@google/genai";
import { ApiError } from "../utils/ApiError.js";

let client= null
// Get Client
const getClient=()=>{
    const apiKey=process.env.GEMINI_API_KEY;
    if(!apiKey){
        throw new ApiError(503,
            " Gemini Api key is not configured.Add api  key in the backend"
        );l
    }
    if(!client) client=new GoogleGenAAI({apiKey});
    return client;
}
const MODEL=()=>process.env.GEMINI_MODEL||"gemini-2.5-flash";

export const isAIConfigured =()=>Boolean(process.env.GEMINI_API_KEY)

//
const generateJSON= async(prompt,schema)=>{
    const ai= getClient();
try {
    const response= await ai.models.generateContent({
        model:MODEL(),
        contents:prompt,
        config:{
responseMimeType:"application/json",
responseSchema:schema,
temperature:0.6,
        }
    })
    return JSON.parse(response.text)
} catch (err) {
    console.err("Gemini text error",err?.message ||err)
    throw new ApiError(502,"Ai request failed, please try again few moments later");
}
}
// genrate text
const generate= async(prompt,temperature=0.7)=>{
    const ai =getClient()
    try {
        const response=await ai.models.generateContent({
            model:MODEL(),
            contents:prompt,
            config:{temperature}
        })
        return response.text.trim();
    } catch (err) {
console.err("Gemini text error",err?.message ||err)
    throw new ApiError(502,"Ai request failed, please try again few moments later");
    }
}
// generate summary
export const generateLeadSummary= async (lead) =>{
const prompt=`"You are an expert B2B sales analyst for Nexora CRM.
 Analyze the following sales lead and provide a concise assessment

 Lead details:
 Name: ${lead.name || "N/A"}
- Email: ${lead.email || "N/A"}
- Company: ${lead.company || "N/A"}
- Current pipeline stage: ${lead.status||"New"}
- Potential deal value:${lead.value||0}
- Source: ${lead.source || "Unknown"}
- Notes: ${lead.notes || "None"}
Return json only`;
const schema={
    type:"object",
    properties:{
        summary:{
            type:"string",
        description:"2-3 sentence executive summary of the lead"
        },
        riskScore:{
type:"integer",
description:" Risk of losing deal .0(safe) to 100(high risk)",
        },
        suggestionPriority:{
            type:"string",
            enum:["LOw","Medium","High"],
        },
        nextBestAction:{
            type:"string",
            description:"one concerned recomended next step"
        },
    },
    required: ["summary","riskScore","suggestionPriority","nextBestAction"]
};
return generateJSON(prompt,schema)

}
// generateEmail
export const generateEmail=async({lead,purpose,tone, sender})=>{
const prompt=`you are senior sales  rep writing on behalf of 
${sender?.name||"owr team"}${sender?.company ?`${sender.company}` :""}

write a professional email sales email.
 Purpose:${purpose||"follow up"},
Desired tone:${tone|| "friendly and professionally"}

Recipient (lead) details:
-Name:${lead?.name||"there"}
- Company:${lead?.company||"N/A"}
-Pipeline :${lead?.status||"New"}
Context:${lead?.notes||"None"}
Return JSON with a compelling subject and complete email body.
Use line brake(\\n) in the body. keep it in 100 words.Sign off as${
    sender?.name||"Nexora CRM"
} .`;
const schema={
    type:"Object",
    properties:{
        subject:{type:"string"},
        body:{type:"string"}
    },
    require:["Object","body"]
}
return generateJSON("prompt","schema")
};
// generate sale isnight
 export const generateSalesInsight=async(pipelineState) =>{
const prompt=` you are revenue-operation advisor.Given this snapshot of a sales pipeline,
identify what is working, what is at risk,and concrete action to 
improve conversion
Pipeline snapshot JSON:
${JSON.stringify(pipelineState,null,2)}
Return JSON only.
`
const schema={
    type:"object",
    properties:{
        headline:{
            type:"string",
            description:"one-sentence summary of pipeline health",
        },
        recommendations:{
            type:"array",
            description:"3-5 prioritized,actionable,recommendations",
            item:{type:"string"},
        },
         insights:{
            type:"array",
            description:"3-5 specific, data driven observations", 
            item:{type:"string"},
        },
        healthScore:{
type:"integer",
description:"Overall pipeline health,0-100",
        },
    },
  required:["headline","insights,healthScore,recommendations"]  
};
return generateJSON(prompt,schema)
 }