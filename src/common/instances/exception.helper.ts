import { BadRequestException, HttpException, HttpStatus, NotFoundException } from '@nestjs/common';

export interface IError {
    status: number;
    errorCode: string;
    message: string;
    data: object;
}

export class ExceptionHelper {
    // Generic not found
    static notFoundException(message = 'Resource not found.'): never {
        throw new NotFoundException(message);
    }

    // Generic bad request
    static badRequestException(message = 'Invalid request.'): never {
        throw new BadRequestException(message);
    }

    // Forbidden access
    static forbiddenException(message = 'You are not allowed to perform this action.'): never {
        throw new HttpException(
            {
                message,
                errorCode: 'forbidden',
                status: HttpStatus.FORBIDDEN,
            },
            HttpStatus.FORBIDDEN,
        );
    }

    // Unauthorized access
    static unauthorizedException(message = 'Unauthorized access.'): never {
        throw new HttpException(
            {
                message,
                errorCode: 'unauthorized',
                status: HttpStatus.UNAUTHORIZED,
            },
            HttpStatus.UNAUTHORIZED,
        );
    }

    // Custom structured error
    static defaultError(
        message: any,
        errorCode = 'error',
        statusCode = HttpStatus.INTERNAL_SERVER_ERROR,
        data: object = {},
    ): never {
        const error: IError = {
            message,
            errorCode,
            status: statusCode,
            data,
        };
        throw new HttpException(error, statusCode);
    }
}
