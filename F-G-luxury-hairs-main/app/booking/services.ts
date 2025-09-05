export interface Services {
  id: string;
  name: string;
  image: string;
  duration: string;
  price: number;
  description: string;
  note: string;
  addOns: AddOn[];
}

export interface AddOn {
  id: string;
  name: string;
  price: number;
  duration: number;
  description: string;
  consultation: {
    required: boolean;
    note: string;
  };
  requirements: {
    hairType: string[];
    condition: string[];
    advance?: string;
    deposit?: string;
  };
}