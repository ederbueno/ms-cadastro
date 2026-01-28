import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MinLength,
} from 'class-validator';

export class CriarClienteDTO {
  @IsNotEmpty({ message: 'Tipo de cliente é obrigatório' })
  @IsString()
  tipo: 'FISICA' | 'JURIDICA';

  @IsNotEmpty({ message: 'Nome/Razão Social é obrigatório' })
  @IsString()
  @MinLength(3, { message: 'Nome deve ter pelo menos 3 caracteres' })
  nome: string;

  @IsOptional()
  @IsString()
  nomeFantasia?: string;

  @IsNotEmpty({ message: 'Documento (CPF/CNPJ) é obrigatório' })
  @IsString()
  @Matches(/^\d{11}$|^\d{14}$/, {
    message: 'Documento deve ser CPF (11 dígitos) ou CNPJ (14 dígitos)',
  })
  documento: string;

  @IsNotEmpty({ message: 'Email é obrigatório' })
  @IsEmail({}, { message: 'Email inválido' })
  email: string;

  @IsOptional()
  @IsString()
  @Matches(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, {
    message: 'Telefone deve estar no formato (XX) XXXXX-XXXX',
  })
  telefone?: string;

  @IsOptional()
  @IsString()
  @Matches(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, {
    message: 'Telefone comercial deve estar no formato (XX) XXXXX-XXXX',
  })
  telefoneComercial?: string;

  @IsOptional()
  @IsString()
  @Matches(/^\d{5}-\d{3}$/, {
    message: 'CEP deve estar no formato XXXXX-XXX',
  })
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
  @Matches(/^[A-Z]{2}$/, {
    message: 'Estado deve ser a sigla (ex: SP, RJ)',
  })
  estado?: string;

  @IsOptional()
  @IsString()
  observacoes?: string;
}

export class AtualizarClienteDTO extends CriarClienteDTO {
  @IsOptional()
  status?: 'ATIVO' | 'INATIVO';
}
