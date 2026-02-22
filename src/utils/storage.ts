export const saveToStorage = (key: string, value: any) => {
    console.log(key, value);
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error('Error saving to LocalStorage:', error);
    }
};

export const loadFromStorage = <T>(key: string): T | null => {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (error) {
        console.error('Error loading from LocalStorage:', error);
        return null;
    }
};
