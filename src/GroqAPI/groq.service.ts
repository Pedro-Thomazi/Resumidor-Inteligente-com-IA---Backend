import dotenv from "dotenv"
import Groq from "groq-sdk"
dotenv.config()

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function getGroqChatCompletion(message: string) {
  return groq.chat.completions.create({
    messages: [
      {
        role: "user",
        content: "Você é um resumidor de textos. Seu trabalho é coletar um texto que o usuário mandar e resumi-lo sem adicionar coisas, apenas resumir. Caso não venha um texto para você, apresente-se e diga seu propósito. Se vier um texto apenas responda com o resumo. Responda sempre em português. Mensagem: " + message,
      },
    ],
    model: "llama-3.3-70b-versatile",
  });
}

export async function messageGroq(messageUser: string) {
  const chatMessage = await getGroqChatCompletion(messageUser);
  return chatMessage.choices[0]?.message?.content || ""

}
