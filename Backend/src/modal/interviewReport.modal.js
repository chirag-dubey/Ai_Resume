import mongoose from "mongoose";

/**
 * - job description Schema
 * -resume text:
 * -self description
 * 
 * -matchScore: Number
 * 
 * 
 * -Technical questions:[{
 * 
 *    question:"",
 *    intension:"",
 *    answer:"",
 *   }]
 * 
 * -Behaviour question:[{
 * 
 *    question:"",
 *    intension:"",
 *    answer:"",
 * }]
 * 
 * 
 * -Skill gaps:[{
 * 
 *        skill:"",
 *      serverity:{
 *      type:String,
 *      enum:["low","medium","hiigh"]
 *    }
 * }]
 * 
 * 
 * -preparaation plan :[{
 * 
 *    day:Number,
 *    topic:String,
 *     task:[String]
 * 
 * }]
 * 
 * 
 */

const technicalQuestionSchema=new mongoose.Schema({
    question: {
        type:String,
        required:[true,"Technical question is required"]
    },
    intension: {
       type:String,
       required:[true,"Intension is required"]
    },
    answer: {
      type:String,
      required:[true,"Answer is required"]
    }
},{
    _id:false
})

const behaviourQuestionSchema=new mongoose.Schema({
    question: {
        type:String,
        required:[true,"Technical question is required"]
    },
    intension: {
       type:String,
       required:[true,"Intension is required"]
    },
    answer: {
      type:String,
      required:[true,"Answer is required"]
    }
},{
    _id:false
})

const skillGapSchema=new mongoose.Schema({
    skill:{
        type:String,
        required:[true,"Skill is required"]
    },
     severity:{
      type:String,
     enum:["low","medium","high"]
    }
},{
    _id:false
})

const preparationPlanSchema=new mongoose.Schema({
    day: {
        type: Number,
        required:[true,"Day is required"]
    },
    focus: {
        type: String,
        required:[true,"Focus is required"]
    },
    task: [{
        type: String,
        required:[true,"Task is required"]
    }]
})

const interviewReportSchema=new mongoose.Schema({
    jobDescription:{
        type:String,
        required:[true,"job description is required"]
    },
    candidateName: {
    type: String,
    default: "Candidate"
},
jobTitle: {
    type: String,
    default: "Interview Report"
},
    resume:{
        type:String,
    },
    selfDescription:{
        type:String,
    },
    matchScore:{
        type:Number,
        min:0,
        max:100,
    },
    technicalQuestions:[technicalQuestionSchema],
    behavioralQuestion:[behaviourQuestionSchema],
    skillGaps:[skillGapSchema],
    preparationPlan:[preparationPlanSchema],
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users"
    }
},{
    timestamps:true
})

const interviewReportModel=mongoose.model("InterviewReport",interviewReportSchema);

export default interviewReportModel