import { isUUID, registerDecorator, type ValidationArguments, type ValidationOptions } from 'class-validator';

export function IsValidUUID(validationOptions?: ValidationOptions) {
    return function (object: object, propertyName: string | symbol) {
        registerDecorator({
            name: 'IsValidUUID',
            target: object.constructor,
            propertyName: propertyName as string,
            options: validationOptions,
            validator: {
                validate(value: unknown) {
                    if (!value) return false;
                    return isUUID(value); // use validator's built-in UUID check
                },
                defaultMessage(args: ValidationArguments) {
                    return `${args.property} must be a valid UUID.`;
                },
            },
        });
    };
}
