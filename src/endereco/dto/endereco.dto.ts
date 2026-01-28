import { IsOptional, IsString, Matches } from 'class-validator';

export class CriarEnderecoDTO {
  @IsOptional()
  @IsString()
  @Matches(/^\d{5}-\d{3}$/, { message: 'CEP deve estar no formato XXXXX-XXX' })
  cep?: string;

  @IsOptional()
  @IsString()
  logradouro?: string;

  @IsOptional()
  @IsString()
  numero?: string;

  @IsOptional()
  @IsString()
  complemento?: string;

  @IsOptional()
  @IsString()
  bairro?: string;

  @IsOptional()
  @IsString()
  cidade?: string;

  @IsOptional()
  @IsString()
  @Matches(/^[A-Z]{2}$/, { message: 'Estado deve ser a sigla (ex: SP)' })
  estado?: string;
}

export class AtualizarEnderecoDTO extends CriarEnderecoDTO {}
