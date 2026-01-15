import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString, ValidateIf } from 'class-validator';
import { GrantType } from '../enum/auth.enum.js';

export class LoginDto {
    @IsString()
    @IsNotEmpty()
    @ApiProperty({ type: String })
    grantType: GrantType;

    @IsString()
    @IsNotEmpty()
    @ValidateIf((o) => o.grantType === GrantType.PASSWORD)
    @ApiProperty({ type: String })
    email: string;

    @IsString()
    @IsNotEmpty()
    @ValidateIf((o) => o.grantType === GrantType.PASSWORD)
    @ApiProperty({ type: String })
    password: string;

    @IsOptional()
    @IsBoolean()
    @ValidateIf((o) => o.grantType === GrantType.PASSWORD)
    @ApiProperty({ type: Boolean })
    remember: boolean;

    @IsString()
    @IsOptional()
    @ValidateIf((o) => o.grantType === GrantType.TOKEN)
    @ApiProperty({ type: String })
    token: string;
}
