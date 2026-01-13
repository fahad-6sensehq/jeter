import * as dotenv from 'dotenv';
dotenv.config();

export interface IConfig {
    port: number;
    serverType: string;
    jwtSecret: string;
}

const getAppConfig = (): IConfig => {
    const port = 9090;
    const serverType = process.env.SERVER_TYPE || 'beta';
    const jwtSecret = process.env.JWT_SECRET || 'secret';

    return {
        port,
        serverType,
        jwtSecret,
    };
};

export const appConfig = getAppConfig();
