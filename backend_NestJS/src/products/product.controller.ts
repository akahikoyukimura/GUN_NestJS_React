import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Public } from '../common/decorators/public.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  //@Public()
  @UseGuards(JwtAuthGuard) // to tell the controller to use guard to get auth header other error 401
  getProducts() {
    return this.productsService.getProducts();
  }

  //   @Post()
  //   async createUser(@Body() createUserDto: CreateUserDto) {
  //     return this.usersService.createUser(createUserDto);
  //   }
}
