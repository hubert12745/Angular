export interface Person {
  firstName?: string;
  familyName?: string;
  age?: number;
  active?: boolean;
  address: {
    city?: string;
    street?: string;
    postCode?: string;
  };
}
