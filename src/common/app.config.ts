import * as dotenv from 'dotenv';
dotenv.config();

export interface IConfig {
    port: number;
    server: string;
    jwtSecret: string;
    namespace: string;
}

const getAppConfig = (): IConfig => {
    const port = 9090;
    const server = process.env.SERVER || '';
    const jwtSecret = process.env.JWT_SECRET || 'secret';
    const namespace = server === 'prod' ? 'prod:' : 'beta:';

    return {
        port,
        server,
        jwtSecret,
        namespace,
    };
};

export const appConfig = getAppConfig();
