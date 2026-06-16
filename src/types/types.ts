
export type Destination = {
  code: string;
  name: string;
};

export type Policy = {
  policyNumber: string;
  policyStart: string;
  policyEnd: string;
  primaryTravellerFirstname: string;
  primaryTravellerLastName: string;
  primaryTravellerPhoneNumber: string;
  status: string;
  destinations: Destination[];
  type: "Single Trip" | "Annual";
  excess: number;
  maxTripDuration: number;
  planName: string;
};
