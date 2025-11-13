import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginAuthDto, RegisterAuthDto } from './dto/auth.dto';
import { JoiPipe } from 'nestjs-joi';
import { Public } from 'src/shared/utils/constant';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Public()
    @Post('register')
    async register(
        @Body(JoiPipe) body: RegisterAuthDto
    ) {
        return this.authService.register(body);
    }

    @Public()
    @Post('login')
    async login(
        @Body(JoiPipe) body: LoginAuthDto) {
        return this.authService.login(body);
    }
}