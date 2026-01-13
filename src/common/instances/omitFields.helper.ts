export const omitFields = <T extends Record<string, any>>(items: T[] | T, fields: string[]): T[] | T => {
    if (Array.isArray(items)) {
        return items.map((item) => omitFields(item, fields)) as T[];
    }

    const clone: Record<string, any> = { ...items };

    for (const field of fields) {
        const keys = field.split('.');

        if (keys.length === 1) {
            delete clone[keys[0] as keyof typeof clone];
        } else {
            let current = clone;
            for (let i = 0; i < keys.length - 1; i++) {
                const key = keys[i];
                if (Array.isArray(current[key as keyof typeof current])) {
                    current[key as keyof typeof current] = current[key as keyof typeof current].map((child: any) =>
                        omitFields(child, [keys.slice(i + 1).join('.')]),
                    );
                    break;
                } else if (
                    current[key as keyof typeof current] &&
                    typeof current[key as keyof typeof current] === 'object'
                ) {
                    current = current[key as keyof typeof current];
                } else {
                    current = {};
                    break;
                }
            }
            if (!Array.isArray(current)) {
                delete current[keys[keys.length - 1] as keyof typeof current];
            }
        }
    }

    return clone as T;
};

/**
 * Picks only the specified fields from an object or array of objects
 * @param items - Object or array of objects to pick fields from
 * @param fields - Array of field names to keep
 * @returns Object or array with only the specified fields
 */
export const pickFields = <T extends Record<string, any>>(items: T[] | T, fields: string[]): T[] | T => {
    if (Array.isArray(items)) {
        return items.map((item) => pickFields(item, fields)) as T[];
    }

    const result: Record<string, any> = {};

    for (const field of fields) {
        if (field in items) {
            result[field] = items[field];
        }
    }

    return result as T;
};