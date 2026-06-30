export class LocalStorageApi {
    static setLocalStorage(key: string, value: string){
        localStorage.setItem(key, value)
    }

    static getLocalStorage(key: string){
        return localStorage.getItem(key) ? localStorage.getItem(key) : ''
    }

    static removeLocalStorageKey(key:string) {
        localStorage.removeItem(key);
    }
}