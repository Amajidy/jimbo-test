import type { ILogin } from "@/interfaces/login.interface";

import api from './api'

export class LoginApi {
    static login(form:ILogin) {
        return api.post('api/auth/login', form)
    }
}