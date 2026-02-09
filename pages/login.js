// create a class, in this class we will create the obj locators and action methods

exports.LoginPage = class LoginPage {
    //creating the constructor to take argument
    constructor(page) {
        this.page = page;

        //make variables

        this.username_textbox = page.getByRole('textbox', { name: 'Username' })
        this.password_textbox = page.getByRole('textbox', { name: 'Password' })
        this.login_button = page.getByRole('button', { name: 'Login' })

    }
    //methods to perform actions on the page, seperate actions
   // enterUsername(){}
    //enterPassword(){}
    //lickOnLogin(){}

    async gotoLoginPage() {
        await this.page.goto('https://the-internet.herokuapp.com/login');
    }

     async login(username, password){
        await this.username_textbox.fill(username)
        await this.password_textbox.fill(password)
        await this.login_button.click()





     }











}