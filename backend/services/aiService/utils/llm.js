import { ChatOpenRouter } from "@langchain/openrouter";
import { ChatGoogle } from "@langchain/google";
import { ChatOllama } from "@langchain/ollama";

const llm = new ChatOpenRouter({
    model: "deepseek/deepseek-chat",
    temperature: 0,
});

// abhi samhjo ki main deepseek use kar raha hoon, openrouter ki

export default llm;