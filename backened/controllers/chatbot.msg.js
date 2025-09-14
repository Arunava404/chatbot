import Bot from "../models/bot.model.js"
import User from "../models/user.model.js";
export const Message=async(req,res)=>{
try{
    const {text}=req.body;
    if(!text?.trim()){
        return res.status(400).json({error:"Text cannt be empty"});
    }
    const user=await User.create({
        sender:"user",
        text
    })
    //data
    const botResponses={
 
  "hi": "hello!!👋 how can i help you",
  "hello": "hello!! 👋how can i help you",
  "nomoskar": "nomoskar🙏",
  "good morning": "good morning 🌅 ",
  "good evening":"good evening 🌇 ",
  "what is your name?":"My name is ChatMate",
  "good night":"good night😴 have a nice dream❤️",
  "bye": "bye!! have a nice day 😉",
  "do you know me":"no! can you tell me your name?",
  "what is chatgpt":"chatgpt is an artificial intelligence",
  "thank you": "welcome 😊",
  "who is arijita":"Arijita is Arunava's love ❤️",
  "what is java?":"java is an object oriented programming language",
  "what is javascript?": "javascript is a most powerfull programming language",
  "who created you": "I was created by sir Arunava Patra.😎",
  
  "how are you?": "I am functioning well, thank you for asking!",
  "what can you do?": "I can answer your questions, help with tasks, and provide useful information.",
  "are you human?": "No, I am not human. I am an AI-powered chatbot.",
  "where do you live?": "I live in the digital world, inside computers and servers.",
  "do you have friends?": "Yes, other chatbots and AI systems are my digital friends.",
  "can you learn?": "Yes, I can improve and learn from new data and interactions.",
  "who is your owner?": "My owner is the developer who created and manages me.",
  "what language do you speak?": "I can understand and respond in English, and sometimes other languages if programmed.",
  "what is the capital of india?": "The capital of India is New Delhi.",
  "what is the population of india?": "As of 2025, India has a population of over 1.4 billion people.",
  "who is the prime minister of india?": "The current Prime Minister of India is Narendra Modi (since 2014).",
  "what is the national animal of india?": "The national animal of India is the Bengal Tiger.",
  "what is the national bird of india?": "The national bird of India is the Indian Peacock.",
  "which is the national flower of india?": "The national flower of India is the Lotus.",
  "what is the national anthem of india?": "The national anthem of India is 'Jana Gana Mana' written by Rabindranath Tagore.",
  "what is the currency of india?": "The currency of India is the Indian Rupee (INR).",
  "which is the largest state in india by area?": "Rajasthan is the largest state in India by area.",
  "which is the smallest state in india?": "Goa is the smallest state in India by area.",
  "which river is the longest in india?": "The Ganga (Ganges) is the longest river in India.",
  "which city is called the financial capital of india?": "Mumbai is called the financial capital of India.",
  "what are the official languages of india?": "India has 22 scheduled languages. Hindi and English are the official languages of communication.",
  "which festival is known as the festival of lights?": "Diwali is known as the Festival of Lights.",
  "who is known as the father of the nation in india?": "Mahatma Gandhi is known as the Father of the Nation.",
  "when did india gain independence?": "India gained independence on 15th August 1947.",
  "what is the national sport of india?": "Field Hockey is considered the national sport of India, although cricket is the most popular.",
  "which state is known as the land of rising sun?": "Arunachal Pradesh is known as the 'Land of Rising Sun'.",
  "which city is called the silicon valley of india?": "Bengaluru (Bangalore) is called the Silicon Valley of India.",
  "which monument is called the symbol of love?": "The Taj Mahal in Agra is called the symbol of love.",
  "what is a group discussion?": "A group discussion (GD) is a selection technique where a group of candidates discuss a given topic. It helps assess communication, leadership, teamwork, and problem-solving skills.",
  "what is an hr interview?": "An HR interview is conducted to evaluate a candidate’s personality, communication skills, cultural fit, and overall suitability for the organization.",
  "what is a technical interview?": "A technical interview is used to test a candidate’s knowledge in their specific field, such as programming, databases, networking, or problem-solving.",
  "what is a mock interview?": "A mock interview is a practice session that simulates a real interview to help candidates prepare, gain confidence, and improve performance.",
  "what is a stress interview?": "A stress interview is conducted to observe how candidates react under pressure by asking tricky or challenging questions.",
  "what is a panel interview?": "A panel interview is an interview conducted by multiple interviewers at the same time to assess a candidate’s skills and behavior from different perspectives.",
  "what is the star method in interviews?": "The STAR method stands for Situation, Task, Action, Result. It is a structured way of answering behavioral interview questions.",
  "what is a resume screening?": "Resume screening is the process where recruiters filter candidates by reviewing their resumes based on skills, experience, and qualifications.",
  "what is a behavioral interview?": "A behavioral interview is designed to understand how a candidate handled past situations, usually using real-life examples.",
  "what is a telephonic interview?": "A telephonic interview is an initial screening round conducted over the phone to assess communication skills and basic suitability.",
  "what is the largest country in the world?": "Russia is the largest country in the world",

  "which is the largest delta in india?": "The Sundarbans Delta, formed by the Ganga, Brahmaputra, and Meghna rivers, is the largest delta in India."
}
const normalizedText=text.toLowerCase().trim();
const botResponse=botResponses[normalizedText]||"sorry i don't understand that!!!"
const bot=await Bot.create({
    text:botResponse
})

return res.status(200).json({
    userMessage:user.text,
    botMessage:bot.text,
})

}catch(error){
 console.log("Errror in message controller",error)
 return res.status(500).json({error:"internal server error"});
}
}