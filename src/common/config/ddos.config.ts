import * as dotenv from 'dotenv';
dotenv.config();

export interface IDdosConfig {
    enabled: boolean;
    autoBlockEnabled: boolean;
    autoBlockThreshold: number;
    blockDuration: number;

    maxRequestSize: number;
    maxUrlLength: number;

    maxConnectionsPerIp: number;
    connectionTimeout: number;

    suspiciousRequestThreshold: number;
    ddosAttackThreshold: number;
}

const getDdosConfig = (): IDdosConfig => {
    return {
        enabled: true,
        autoBlockEnabled: process.env.DDOS_AUTO_BLOCK_ENABLED !== 'false',
        autoBlockThreshold: parseInt(process.env.DDOS_AUTO_BLOCK_THRESHOLD || '5', 10),
        blockDuration: parseInt(process.env.DDOS_BLOCK_DURATION || '3600', 10),

        maxRequestSize: parseInt(process.env.MAX_REQUEST_SIZE || '1048576', 10),
        maxUrlLength: parseInt(process.env.MAX_URL_LENGTH || '128', 10),

        maxConnectionsPerIp: parseInt(process.env.MAX_CONNECTIONS_PER_IP || '10', 10),
        connectionTimeout: parseInt(process.env.CONNECTION_TIMEOUT || '30000', 10),

        suspiciousRequestThreshold: parseInt(process.env.SUSPICIOUS_REQUEST_THRESHOLD || '60', 10),
        ddosAttackThreshold: parseInt(process.env.DDOS_ATTACK_THRESHOLD || '100', 10),
    };
};

export const ddosConfig = getDdosConfig();
