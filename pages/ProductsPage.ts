import type{ Page } from '@playwright/test';
export class ProductsPage{
    constructor(private page:Page) {}
    async open(){
        await this.page.goto('/testing/page-objects/shop?a=nkKHLliJt6hU');

    }
    async add(testid:string){
        await this.page.getByTestId('add-notebook').click();
        await this.page.getByTestId('add-mug').click();


    }
    async openCart(){
        await this.page.getByTestId('cart-link').click();
    }
}

