import { HttpStatus } from '@nestjs/common';
import { createCipheriv, createDecipheriv, scrypt } from 'crypto';
import { promisify } from 'util';
import { ExceptionHelper } from './exception.helper.js';

export class EINSecureHelper {
    static async encrypt(text: string): Promise<string> {
        // const secretKey = appConfig.encryptionKey;
        // const salt = appConfig.salt || '';
        const key = (await promisify(scrypt)('secretKey', 'salt', 32)) as Buffer;
        const iv = Buffer.from('secretKey', 'hex');
        const cipher = createCipheriv('aes-256-ctr', key, iv);
        const encryptedText = Buffer.concat([cipher.update(text), cipher.final()]);

        return encryptedText.toString('hex');
    }

    static async decrypt(text: string): Promise<string> {
        // const secretKey = appConfig.encryptionKey;
        // const salt = appConfig.salt || '';
        const iv = Buffer.from('secretKey', 'hex');
        const key = (await promisify(scrypt)('secretKey', 'salt', 32)) as Buffer;
        const buffer = Buffer.from(text, 'hex');
        const decipher = createDecipheriv('aes-256-ctr', key, iv);
        const decryptedText = Buffer.concat([decipher.update(buffer), decipher.final()]);

        return decryptedText?.toString();
    }

    static async hashEin(ein: string): Promise<string> {
        try {
            return await EINSecureHelper.encrypt(ein);
        } catch (error) {
            ExceptionHelper.defaultError(error as string, error as string, HttpStatus.BAD_REQUEST);
        }
    }
}
