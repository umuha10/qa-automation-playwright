import {Page} from '@playwright/test';
import process from 'node:process';

//Class yang mempresentasikan halaman Login
export class LoginPage {
    //Menyimpan 
    constructor(private page: Page){}
    
    async navigate(){
        await this.page.goto(`${process.env.BASE_URL}/login`);
    }

    async login(username:string, password:string){
        await this.page.getByPlaceholder('Username').fill(username);
        await this.page.getByPlaceholder('Password').fill(password);
        await this.page.getByRole('button',{name: 'Login'}).click();
    }
}