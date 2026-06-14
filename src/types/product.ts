/**
 * Shape of a single product returned by the Fake Store API.
 * https://fakestoreapi.com/products
 */
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}
