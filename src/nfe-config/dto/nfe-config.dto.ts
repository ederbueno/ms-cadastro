import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsIn,
} from 'class-validator';

export class CriarNFeConfigDTO {
  @IsOptional()
  @IsIn(['HOMOLOGACAO', 'PRODUCAO'])
  ambiente?: 'HOMOLOGACAO' | 'PRODUCAO';

  @IsOptional()
  @IsString()
  serie?: string;

  @IsOptional()
  @IsNumber()
  numeroAtual?: number;

  @IsOptional()
  @IsString()
  naturezaOperacao?: string;

  @IsOptional()
  @IsString()
  cscToken?: string;

  @IsOptional()
  @IsString()
  cscId?: string;

  @IsNotEmpty({ message: 'empresaId é obrigatório' })
  @IsString()
  empresaId: string;

  @IsOptional()
  @IsString()
  certificadoId?: string;
}

export class AtualizarNFeConfigDTO extends CriarNFeConfigDTO {}
