import type{ Page } from '@playwright/test';
export class CartPage{
    constructor(private page:Page) {}
    async open(){
        await this.page.goto('/testing/page-objects/shop?a=nkKHLliJt6hU');

    }
    async placeOrder(){
        await this.page.getByTestId('place-order').click();

    } 
    get confirmation(){
        return this.page.getByTestId('order-confirmation');
    }
}

