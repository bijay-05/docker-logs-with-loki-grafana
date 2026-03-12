import { Controller, Get, Post, NotFoundException } from "@nestjs/common";
import { JwtProtected } from "src/commons/auth/decorators/auth.decorator";

@Controller('cat')
export class CatController {

  @Get()
  @JwtProtected()
  getCat() {
    return {
      id: 1,
      name: 'Test cat'
    }
  }

  @Post()
  throwError() {
    throw new NotFoundException("Cat not found")
  }
}