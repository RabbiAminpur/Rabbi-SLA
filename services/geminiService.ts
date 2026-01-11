
import { GoogleGenAI } from "@google/genai";
import { AppState } from "../types";

export const getFinancialAdvice = async (state: AppState) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const income = state.monthlyItems.filter(i => i.type === 'INCOME').reduce((acc, curr) => acc + curr.amount, 0);
  const monthlyExp = state.monthlyItems.filter(i => i.type === 'EXPENSE').reduce((acc, curr) => acc + curr.amount, 0);
  const dailyExp = state.dailyExpenses.reduce((acc, curr) => acc + curr.amount, 0);

  const prompt = `
    Analyze this financial state for a user in Bangladesh and provide a summary and 3-5 concise, practical financial tips in Bengali.
    
    Structure:
    - Monthly Total Income: ৳${income}
    - Monthly One-time/Fixed Expenses: ৳${monthlyExp}
    - Daily Expenses Total: ৳${dailyExp}
    - Current Net Balance: ৳${income - (monthlyExp + dailyExp)}
    
    Recent Daily Expense Details: ${JSON.stringify(state.dailyExpenses.slice(0, 10))}
    Fixed Expenses: ${JSON.stringify(state.monthlyItems.filter(i => i.type === 'EXPENSE'))}
    
    Response format:
    Provide a short summary of their financial health, then a bulleted list of tips in Bengali. Mention if their daily expenses are too high relative to their monthly income.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI Analysis error:", error);
    return "দুঃখিত, বর্তমানে এআই পরামর্শ দিতে পারছে না। অনুগ্রহ করে পরে চেষ্টা করুন।";
  }
};
