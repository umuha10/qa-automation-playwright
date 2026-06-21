import { Page, expect } from '@playwright/test';

//Class untuk menambahkan halaman register device
export class RegisterDevicePage{

    /*Constructor dugunakan untuk menerima object page dari Playwright sehingga 
    bisa digunakan di seluruh method dalam class ini*/
    constructor(private page: Page){}

    /*Method untuk memastikan usersudah berada di halaman Register Device dengan
    mengecek tombol "Daftarkan Perangkat" tampil*/
    async verifyPage(){
        await expect(
            this.page.getByRole('button',{
                name: 'Daftarkan Perangkat'
            })
        ).toBeVisible();
    }

    //Method untuk klik tombol "Daftarkan Perangkat"
    async clickRegisterButton(){
        await this.page.getByRole('button', {
            name: 'Daftarkan Perangkat'
        })
        .click();
    }
    
}