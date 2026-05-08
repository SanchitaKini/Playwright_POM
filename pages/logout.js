exports.Logout =class Logout {
    constructor(page) {
        this.page =page;
        this.menu_option =page.getByRole('button', { name: 'Open Menu' });
        this.logout_button =page.locator('[data-test="logout-sidebar-link"]')

        
    }
   async Logout(){
       await this.menu_option.click();
        await this.logout_button.click()
    }
}
