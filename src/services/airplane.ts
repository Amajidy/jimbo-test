import api from "./api";
import type { IAirplaneSearch } from "@/interfaces/airline.interface"

export class AirPlaneService {
    static getAirplane(params: IAirplaneSearch) {
        return api.get('api/flights/search', {params})
    }
}