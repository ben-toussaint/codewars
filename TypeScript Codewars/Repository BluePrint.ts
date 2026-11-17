/*Create a clear Repository interface that is implemented by a class. The scope of the interface is limited to the
interface of the Product and the User. The class should have different methods like getAll, addItem, deleteItem, getItemById for the instance*/
//solution
interface User {
  id: number;
  name: string;
  email: string;
}

interface Product {
  id: number;
  title: string;
  price: number;
}

interface IRepository<T> {
  getAll(): T[];
  getById(id: number): T | undefined;
  addItem(item: T): void;
  delete(id: number): void;
}

class MemoryRepository<T extends Product | User> implements IRepository<T> {
  private items: T[] = [];

  getAll(): T[] {
    return this.items;
  }
  getById(id: number): T | undefined {
    return this.items.find((elt) => elt.id === id);
  }
  addItem(item: T): void {
    this.items.push(item);
    console.log(`Item ${item} saved successfully`);
  }
  delete(id: number): void {
    if (this.items.find((elt) => elt.id == id)) {
      this.items.filter((elt) => elt.id !== id);
      console.log("Element deleted successfully");
    } else {
      console.log(`Item Couldn't be found`);
    }
  }
}

const productRepository = new MemoryRepository<Product>();
console.log(productRepository.getAll());
productRepository.addItem({ id: 1, title: "IPhone", price: 800 });
console.log(productRepository.getAll());
productRepository.delete(2);
