import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPages';
import {RegisterDevicePage} from '../pages/RegisterDevicePage'
import users from '../test-data/user.json';

test('TC001 Valid Login - New Device - Empty', async ({page}) => { 
    //Membuat object Page Object untuk Login Page
    const loginPage = new LoginPage(page);

    //Membuat obeject Page Object untuk RegisterDevicePage
    const registerDevicePage = new RegisterDevicePage(page);

    //Membuka halaman login
    await loginPage.navigate();

    //Login menggunakan credential valid dari user.json
    await loginPage.login(
        users.validUser.username,
        users.validUser.password
    );

    //Memastikan halaman Register Device berhasil ditampilkan
    await registerDevicePage.verifyPage();

    //Listener untuk menangkap browser alert/dialog
    page.on('dialog', async dialog => {
        expect(dialog.message()).toBe("Nama perangkat tidak boleh kosong");

        //Klik tombol OK pada alert
        await dialog.accept();
    });

    //Klik tombol "Daftarkan Perangkat" tanpa mengisi nama perangkat
    await registerDevicePage.clickRegisterButton();
});