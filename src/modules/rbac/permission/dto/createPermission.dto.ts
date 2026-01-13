import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { DefaultStatusEnum } from '../../../../common/enums/status.enum.js';

export class CreatePermissionDto {
    @IsString()
    @IsNotEmpty()
    @ApiProperty({ type: String })
    name: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty({ type: String })
    status: DefaultStatusEnum;

    @IsString()
    @IsOptional()
    @ApiProperty({ type: String })
    description: string;
}
