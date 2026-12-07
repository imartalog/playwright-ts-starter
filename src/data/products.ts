/** Product names and prices shown on the Sauce Demo inventory page. */
export const products = {
  backpack: { name: 'Sauce Labs Backpack', price: 29.99 },
  bikeLight: { name: 'Sauce Labs Bike Light', price: 9.99 },
  boltTShirt: { name: 'Sauce Labs Bolt T-Shirt', price: 15.99 },
  fleeceJacket: { name: 'Sauce Labs Fleece Jacket', price: 49.99 },
  onesie: { name: 'Sauce Labs Onesie', price: 7.99 },
} as const;

export type Product = { name: string; price: number };

export const customer = {
  firstName: 'Irina',
  lastName: 'Tester',
  postalCode: '92590',
};
