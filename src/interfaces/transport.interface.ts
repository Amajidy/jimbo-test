import type { IAirline } from "./airline.interface"

export interface IIata{
    iata: string
}

export interface ITransport {
    flights: IAirline[],
    trains: ITrain[]
}

export interface ITrain {
  id: number
  code: string
  name: string
  type: string
  iata_code: string
  origin_id: number
  destination_id: number
  departure_time: string
  arrival_time: string
  base_price: string
  created_at: string
  updated_at: string
  wagons: Wagon[]
}

export interface Wagon {
  id: number
  train_id: number
  wagon_number: number
  wagon_type: string
  capacity: number
  price_multiplier: string
  description: string
  created_at: string
  updated_at: string
}