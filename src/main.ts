import { NestFactory } from '@nestjs/core';
import { AppModule } from '@modules/app.module';
import { envConfig } from '@infrastructure/environment';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(envConfig.main.port);

  console.log(
    `Server started on port ${envConfig.main.port} (NODE_ENV=${envConfig.main.nodeEnv})`,
  );
}
void bootstrap();
