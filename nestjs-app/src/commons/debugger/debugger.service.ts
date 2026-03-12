import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { APP_MODE } from "../config/configs/app.config";

@Injectable()
export class DebuggerService {
  env: APP_MODE;
  constructor(private readonly configService: ConfigService) {
    this.env = this.configService.get<APP_MODE>(
      "app.mode",
      APP_MODE.DEV, //Default value of none is given
    );
  }

  log(...data: any[]) {
    if (this.env !== APP_MODE.PROD) {
      console.log(...data);
    }
  }

  info(data: any) {
    console.log("🚀 ~ DebuggerService ~ info ~ data:", data);
  }

  warn(data: any) {
    console.log(JSON.stringify(data));
  }

  error(error: any | Error) {
    // this.loggerService.error(error);
  }
}
