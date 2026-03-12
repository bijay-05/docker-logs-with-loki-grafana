import { Global, Module } from "@nestjs/common";
import { DebuggerService } from "./debugger.service";

@Global()
@Module({
  imports: [],
  providers: [DebuggerService],
  exports: [DebuggerService],
})
export class DebuggerModule {}
