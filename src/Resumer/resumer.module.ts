import { Module } from "@nestjs/common";
import { ResumerController } from "./resumer.controller";

@Module({
  controllers: [ResumerController]
})

export class ResumerModule {}