import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { DefaultStatusEnum } from '../../../../common/enums/status.enum.js';

export class CreateRoleDto {
    @IsString()
    @ApiProperty({ type: String })
    name: string;

    @IsString()
    @ApiProperty({ type: String })
    status: DefaultStatusEnum;

    @IsString()
    @IsOptional()
    @ApiProperty({ type: String })
    description: string;
}
