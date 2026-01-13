import { randomBytes } from 'crypto';

export class Utils {
    static returnListResponse(response: any): { data?: any; count?: number } {
        return {
            data: response?.length ? response[0]?.data : [],
            count: response?.length ? response[0]?.count : 0,
        };
    }

    static getShortUniqueId(length = 6): string {
        // Calculate the number of bytes needed for the desired length in base64url
        const bytes = Math.ceil((length * 3) / 4);
        const buffer = randomBytes(bytes);

        // Convert to base64url to make it URL-safe and remove any padding
        const id = buffer.toString('base64url').replace(/[^a-zA-Z0-9_-]/g, '');
        return id.slice(0, length);
    }

    static namePreProcess(name: string): string {
        if (!name) throw new Error('Filename is required');

        const extIndex = name.lastIndexOf('.');
        const hasExtension = extIndex !== -1;

        const baseName = hasExtension ? name.substring(0, extIndex) : name;
        const extension = hasExtension ? name.substring(extIndex + 1) : '';

        const idSuffix = this.getShortUniqueId(6);

        // If already has _htv-, strip it and re-append
        const cleanBase = baseName.includes('_htv-') ? baseName.split('_htv-')[0] : baseName;

        const newName = `${cleanBase}_htv-${idSuffix}${extension ? `.${extension}` : ''}`;
        return newName;
    }
}
