import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'MS Cadastro rodando! Use /clientes para acessar a API.';
  }
}
