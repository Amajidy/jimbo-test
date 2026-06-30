export interface IAirlineSearch {
    origin:string;
    destination: string;
    date: string;
}


export interface IAirline {
  id: number
  flight_number: string
  airline_id: number
  origin_id: number
  destination_id: number
  departure: string
  arrival: string
  price: string
  seats_available: number
  aircraft_type: string
  created_at: string
  updated_at: string
  origin: Origin
  destination: Destination
  airline: Airline
}

interface Origin {
  id: number
  code: string
  name: string
  country: string
  created_at: string
  updated_at: string
}

interface Destination {
  id: number
  code: string
  name: string
  country: string
  created_at: string
  updated_at: string
}

interface Airline {
  id: number
  code: string
  name: string
  alias: string
  country: string
  active: boolean
  created_at: string
  updated_at: string
}
