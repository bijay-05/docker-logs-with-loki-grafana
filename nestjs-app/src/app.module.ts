import { Module } from "@nestjs/common";
import { CommonModule } from "./commons/common.module";
import { CatModule } from "./modules/cat/cat.module";

@Module({
  imports: [CommonModule, CatModule],
})
export class AppModule {}
