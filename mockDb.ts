import { Sweet, User, UserRole } from '../types';
import { INITIAL_SWEETS } from '../constants';

const SWEET_KEY = 'hariram_sweets';
const USER_KEY = 'hariram_users';

const wait = (ms: number) => new Promise(res => setTimeout(res, ms));

class MockDB {
  constructor() {
    this.setup();
  }

  private setup() {
    if (!localStorage.getItem(SWEET_KEY)) {
      localStorage.setItem(SWEET_KEY, JSON.stringify(INITIAL_SWEETS));
    }

    if (!localStorage.getItem(USER_KEY)) {
      const adminUser = {
        id: 'admin1',
        username: 'admin',
        email: 'admin@hariramsweets.com',
        role: UserRole.ADMIN,
        password: 'password123',
      };
      localStorage.setItem(USER_KEY, JSON.stringify([adminUser]));
    }
  }

  async register(
    username: string,
    email: string,
    password: string,
    role: UserRole
  ): Promise<User> {
    await wait(400);

    const users = JSON.parse(localStorage.getItem(USER_KEY) || '[]');

    if (users.find((u: any) => u.email === email)) {
      throw new Error('User already exists');
    }

    const newUser = {
      id: Date.now().toString(),
      username,
      email,
      role,
      password,
    };

    users.push(newUser);
    localStorage.setItem(USER_KEY, JSON.stringify(users));

    const { password: _, ...safeUser } = newUser;
    return safeUser;
  }

  async login(email: string, password: string) {
    await wait(400);

    const users = JSON.parse(localStorage.getItem(USER_KEY) || '[]');
    const found = users.find(
      (u: any) => u.email === email && u.password === password
    );

    if (!found) throw new Error('Wrong email or password');

    const { password: _, ...safeUser } = found;
    return {
      user: safeUser,
      token: 'mock-token-' + Math.random().toString(36),
    };
  }


  async getSweets(): Promise<Sweet[]> {
    await wait(300);
    return JSON.parse(localStorage.getItem(SWEET_KEY) || '[]');
  }

  async addSweet(data: Omit<Sweet, 'id'>): Promise<Sweet> {
    await wait(300);
    const sweets = await this.getSweets();
    const newSweet = { ...data, id: Date.now().toString() };
    sweets.push(newSweet);
    localStorage.setItem(SWEET_KEY, JSON.stringify(sweets));
    return newSweet;
  }

  async updateSweet(id: string, data: Partial<Sweet>): Promise<Sweet> {
    await wait(300);
    const sweets = await this.getSweets();
    const index = sweets.findIndex(s => s.id === id);
    if (index === -1) throw new Error('Sweet not found');

    sweets[index] = { ...sweets[index], ...data };
    localStorage.setItem(SWEET_KEY, JSON.stringify(sweets));
    return sweets[index];
  }

  async deleteSweet(id: string) {
    await wait(300);
    const sweets = (await this.getSweets()).filter(s => s.id !== id);
    localStorage.setItem(SWEET_KEY, JSON.stringify(sweets));
  }

  async purchaseSweet(id: string) {
    await wait(300);
    const sweets = await this.getSweets();
    const sweet = sweets.find(s => s.id === id);
    if (!sweet) throw new Error('Sweet not found');
    if (sweet.quantity <= 0) throw new Error('Out of stock');

    sweet.quantity -= 1;
    localStorage.setItem(SWEET_KEY, JSON.stringify(sweets));
    return sweet;
  }

  async restockSweet(id: string, qty: number) {
    await wait(300);
    const sweets = await this.getSweets();
    const sweet = sweets.find(s => s.id === id);
    if (!sweet) throw new Error('Sweet not found');

    sweet.quantity += qty;
    localStorage.setItem(SWEET_KEY, JSON.stringify(sweets));
    return sweet;
  }
}

export const mockDB = new MockDB();
