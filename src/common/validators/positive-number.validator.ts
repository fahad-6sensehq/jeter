import {
    registerDecorator,
    type ValidationOptions,
    ValidatorConstraint,
    type ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'isPositive', async: false })
export class IsPositiveConstraint implements ValidatorConstraintInterface {
    validate(value: unknown): boolean {
        return typeof value === 'number' && value >= 0.0;
    }

    defaultMessage(): string {
        return 'Value must be greater than or equal to zero';
    }
}

export function IsPositiveInteger(validationOptions?: ValidationOptions) {
    return function (object: object, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [],
            validator: IsPositiveConstraint,
        });
    };
}
