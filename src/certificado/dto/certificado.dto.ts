import {
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CriarCertificadoDTO {
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  @IsString()
  nome: string;

  @IsNotEmpty({ message: 'Senha é obrigatória' })
  @IsString()
  senha: string;

  @IsNotEmpty({ message: 'Arquivo Base64 é obrigatório' })
  @IsString()
  arquivoBase64: string;

  @IsOptional()
  @IsDateString()
  validoAte?: string;
}

export class AtualizarCertificadoDTO extends CriarCertificadoDTO {}
