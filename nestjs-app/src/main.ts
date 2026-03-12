import { NestApplication, NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { Logger, ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { APP_MODE } from "./commons/config/configs/app.config";

async function bootstrap() {
  const logger = new Logger("Bootstrap");

  const app = await NestFactory.create<NestApplication>(AppModule, { logger: false });

  const configService = app.get(ConfigService);
  const port = configService.get<number>("app.port") ?? 3000;
  const isProdEnvironment =
    configService.get<string>("app.mode") === APP_MODE.PROD;

  app.enableCors({
    origin: "*",
    methods: ["GET", "PUT", "POST", "PATCH", "DELETE"],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  await app.listen(port).then(() => logger.log(`App Running on PORT ${port}`));
}
bootstrap();
