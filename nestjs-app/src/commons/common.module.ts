import { Module } from "@nestjs/common";
import { AppConfigModule } from "./config/config.module";
import { ErrorModule } from "./error/error.module";
import { DebuggerModule } from "./debugger/debugger.module";
import { AuthModule } from "./auth/auth.module";

@Module({
  imports: [AuthModule, AppConfigModule, ErrorModule, DebuggerModule],
  exports: [],
})
export class CommonModule {}
