// import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';
// import { DealStage } from '../../modules/deal/enums/dealStage.enum';

// const DEAL_STAGES_ORDER: DealStage[] = [
//     DealStage.THESIS_FIT,
//     DealStage.SIGNALS,
//     DealStage.VALIDATION,
//     DealStage.CONVICTION,
//     DealStage.TERM_SHEET,
//     DealStage.DUE_DILIGENCE,
//     DealStage.CLOSED,
// ];

// const TERMINAL_STAGES: DealStage[] = [DealStage.PASSED, DealStage.LOST, DealStage.OUT_OF_SCOPE];

// export function IsNextStage(property: string, validationOptions?: ValidationOptions) {
//     return function (object: any, propertyName: string) {
//         registerDecorator({
//             name: 'isNextStage',
//             target: object.constructor,
//             propertyName,
//             options: validationOptions,
//             constraints: [property],
//             validator: {
//                 validate(value: any, args: ValidationArguments) {
//                     const [relatedPropertyName] = args.constraints;
//                     const fromStage = (args.object as any)[relatedPropertyName] as DealStage;
//                     const toStage = value as DealStage;

//                     if (!fromStage || !toStage) {
//                         return false;
//                     }

//                     if (TERMINAL_STAGES.includes(toStage)) {
//                         return !TERMINAL_STAGES.includes(fromStage);
//                     }

//                     const fromIndex = DEAL_STAGES_ORDER.indexOf(fromStage);
//                     const toIndex = DEAL_STAGES_ORDER.indexOf(toStage);

//                     if (fromIndex === -1 || toIndex === -1) {
//                         return false;
//                     }

//                     if (TERMINAL_STAGES.includes(fromStage)) {
//                         return false;
//                     }

//                     return toIndex === fromIndex + 1;
//                 },
//                 defaultMessage(args: ValidationArguments) {
//                     const [relatedPropertyName] = args.constraints;
//                     return `${args.property} must strictly follow ${relatedPropertyName}:
//                         - Normal stages must progress step by step (next stage only).
//                         - PASSED, LOST, OUT_OF_SCOPE are allowed from any non-terminal stage.
//                         - Once in a terminal stage, no further transitions are allowed.`;
//                 },
//             },
//         });
//     };
// }
