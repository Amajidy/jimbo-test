import api from "./api";

import type { IIata } from "@/interfaces/transport.interface";

export class TransportService {
    static getTransport<T>(params: IIata) {
        return api.get<T>('api/transport/search', {params})
    }
}