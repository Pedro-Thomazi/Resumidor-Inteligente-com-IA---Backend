import { Body, Controller, Post, UploadedFile, UseInterceptors } from "@nestjs/common";
import Groq from "groq-sdk";
import dotenv from "dotenv"
import { messageGroq } from "src/GroqAPI/groq.service";
import { FileInterceptor } from "@nestjs/platform-express";
import pdf from "pdf-parse"
// import { getGroqChatCompletion, main } from "src/GroqAPI/groq.service";
dotenv.config()

@Controller("/resumer")
export class ResumerController {


  @Post()
  async resumer(@Body("messageUser") messageUser: string) {
    return { message: await messageGroq(messageUser) }
  }

  @Post("/pdf")
  @UseInterceptors(FileInterceptor("file"))
  async resumePDF(@UploadedFile() file) {
    const res = await pdf(file.buffer)
    const textRes = res.text
    return { message: await messageGroq(textRes) }
  }
}