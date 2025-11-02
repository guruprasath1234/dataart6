// src/pages/home.po.ts
import { Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly inventoryContainer = '#inventory_container';
  readonly cartBadge = '.shopping_cart_badge';
  readonly inventoryItems = '.inventory_item';
  readonly itemName = '.inventory_item_name';
  readonly addToCartButton = (itemIndexOrSelector: number | string) => 
    typeof itemIndexOrSelector === 'number'
      ? `(.inventory_item .pricebar >> button) >> nth=${itemIndexOrSelector}`
      : `${itemIndexOrSelector} button`;

  constructor(page: Page) {
    this.page = page;
  }

  async isVisible(): Promise<boolean> {
    return this.page.isVisible(this.inventoryContainer);
  }

  async addProductByIndex(index: number): Promise<void> {
    await this.page.locator('.inventory_item').nth(index).locator('button').click();
  }

  async removeProductByIndex(index: number): Promise<void> {
    // remove button has same position — clicking again removes
    await this.page.locator('.inventory_item').nth(index).locator('button').click();
  }

  async cartCount(): Promise<number> {
    if (await this.page.isVisible(this.cartBadge)) {
      const text = (await this.page.textContent(this.cartBadge)) ?? '0';
      return parseInt(text, 10);
    }
    return 0;
  }

  async productCount(): Promise<number> {
    return this.page.locator(this.inventoryItems).count();
  }

  async printAllProductNames(): Promise<string[]> {
    const names = [];
    const count = await this.productCount();
    for (let i = 0; i < count; i++) {
      names.push(await this.page.locator(this.itemName).nth(i).textContent() ?? '');
    }
    // print to console as requested by scenarios:
    console.log('Product names:', names);
    return names;
  }

  async printProductsWithPriceFormat(): Promise<void> {
    const count = await this.page.locator(this.inventoryItems).count();
    for (let i = 0; i < count; i++) {
      const name = await this.page.locator(this.itemName).nth(i).textContent();
      const price = await this.page.locator('.inventory_item_price').nth(i).textContent();
      // price already includes $ (e.g. "$29.99"); ensure format "Name costs 29.99$"
      if (name && price) {
        const cleanedPrice = price.replace(/\$/g, '');
        console.log(`${name.trim()} costs ${cleanedPrice}$`);
      }
    }
  }

  // Bonus helper
  getProductSelectorByName(productName: string): string {
    // returns selector of the inventory_item that contains the name
    return `.inventory_item:has(.inventory_item_name:text-is("${productName}"))`;
  }
}
