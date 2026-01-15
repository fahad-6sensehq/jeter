export class UserAgentHelper {
    static parseUserAgent(userAgent: string | undefined): {
        browser: string | null;
        os: string | null;
    } {
        if (!userAgent) {
            return { browser: null, os: null };
        }

        let browser: string | null = null;
        let os: string | null = null;

        // Parse Browser
        if (userAgent.includes('Chrome') && !userAgent.includes('Edg') && !userAgent.includes('OPR')) {
            browser = 'Chrome';
        } else if (userAgent.includes('Firefox')) {
            browser = 'Firefox';
        } else if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) {
            browser = 'Safari';
        } else if (userAgent.includes('Edg')) {
            browser = 'Edge';
        } else if (userAgent.includes('OPR')) {
            browser = 'Opera';
        } else if (userAgent.includes('MSIE') || userAgent.includes('Trident')) {
            browser = 'Internet Explorer';
        }

        // Parse OS
        if (userAgent.includes('Windows NT 10.0')) {
            os = 'Windows 10';
        } else if (userAgent.includes('Windows NT 6.3')) {
            os = 'Windows 8.1';
        } else if (userAgent.includes('Windows NT 6.2')) {
            os = 'Windows 8';
        } else if (userAgent.includes('Windows NT 6.1')) {
            os = 'Windows 7';
        } else if (userAgent.includes('Mac OS X')) {
            os = 'macOS';
        } else if (userAgent.includes('Linux')) {
            os = 'Linux';
        } else if (userAgent.includes('Android')) {
            os = 'Android';
        } else if (userAgent.includes('iOS') || userAgent.includes('iPhone') || userAgent.includes('iPad')) {
            os = 'iOS';
        }

        return { browser, os };
    }
}
