export class UserAgentHelper {
    static parseDeviceUserAgent(userAgent: string): {
        deviceBrowser?: string;
        deviceOs?: string;
    } {
        let deviceBrowser: string | undefined = undefined;
        let deviceOs: string | undefined = undefined;

        // Parse Browser
        if (userAgent.includes('Chrome') && !userAgent.includes('Edg') && !userAgent.includes('OPR')) {
            deviceBrowser = 'Chrome';
        } else if (userAgent.includes('Firefox')) {
            deviceBrowser = 'Firefox';
        } else if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) {
            deviceBrowser = 'Safari';
        } else if (userAgent.includes('Edg')) {
            deviceBrowser = 'Edge';
        } else if (userAgent.includes('OPR')) {
            deviceBrowser = 'Opera';
        } else if (userAgent.includes('MSIE') || userAgent.includes('Trident')) {
            deviceBrowser = 'Internet Explorer';
        }

        // Parse OS
        if (userAgent.includes('Windows NT 10.0')) {
            deviceOs = 'Windows 10';
        } else if (userAgent.includes('Windows NT 6.3')) {
            deviceOs = 'Windows 8.1';
        } else if (userAgent.includes('Windows NT 6.2')) {
            deviceOs = 'Windows 8';
        } else if (userAgent.includes('Windows NT 6.1')) {
            deviceOs = 'Windows 7';
        } else if (userAgent.includes('Mac OS X')) {
            deviceOs = 'macOS';
        } else if (userAgent.includes('Linux')) {
            deviceOs = 'Linux';
        } else if (userAgent.includes('Android')) {
            deviceOs = 'Android';
        } else if (userAgent.includes('iOS') || userAgent.includes('iPhone') || userAgent.includes('iPad')) {
            deviceOs = 'iOS';
        }

        return { deviceBrowser, deviceOs };
    }
}
