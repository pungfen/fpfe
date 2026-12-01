import { NestFactory } from '@nestjs/core'
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger'
import { type NestExpressApplication } from '@nestjs/platform-express'

import { AppModule } from '@/app.module'

async function run() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule)

  const config = new DocumentBuilder()
    .setTitle('API Server')
    .setDescription('The API description')
    .setVersion('1.0')
    .addTag('user', '用户信息')
    .build()

  const document = () => SwaggerModule.createDocument(app, config)
  SwaggerModule.setup('api', app, document)

  app.enableShutdownHooks()
  app.setGlobalPrefix('api')

  await app.listen(3000)
  console.log(`Application is running on: ${await app.getUrl()}`)
}

run()