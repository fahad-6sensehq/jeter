import { RolePermissions as Scopes } from './scopes.js';

// Direct import from TypeScript file - no need to read/parse at runtime
export const RolePermissions = (): any[] => {
    return Scopes;
};

// Alternative: If you want to support reading from JSON file at runtime
// import * as fs from 'fs';
// import * as path from 'path';
//
// export const RolePermissions = (): any[] => {
//     const useJson = process.env.USE_JSON_SCOPES === 'true';
//     if (useJson) {
//         return readJsonFile(path.join(process.cwd(), 'src/common/rolePermissions/scopes.json'));
//     }
//     return Scopes;
// };
//
// function readJsonFile(filePath: string): any[] {
//     try {
//         const fileContent = fs.readFileSync(filePath, 'utf-8');
//         const jsonData: any[] = JSON.parse(fileContent);
//         return jsonData;
//     } catch (error) {
//         console.error('Error reading JSON file:', error);
//         return [];
//     }
// }
