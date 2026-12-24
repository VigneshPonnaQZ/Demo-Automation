import { Browser, BrowserContext, Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Page object for the Teachable account signup flow.
 */
export class SignupPage extends BasePage {
    /**
     * Create a signup page bound to the active Playwright page.
     * @param page Active browser page.
     * @param context Optional browser context.
     * @param browser Optional browser instance.
     */
    constructor(page: Page, context?: BrowserContext, browser?: Browser) {
        super(page, context, browser);
    }

    /**
     * Navigate to the recorded Teachable signup URL.
     */
    async navigateToSignup(): Promise<void> {
        this.logStep('Navigate to Teachable signup');
        await this.navigateTo('https://sso.teachable.com/secure/9521/identity/sign_up/otp?wizard_id=ZckU99PU7dqVNc80y0zKMlflrqH4GkOi6ys4jmhFFqaOZrTaniznlZq3jmwsRWtRtqrsP5FB2LsYoK4QUDWk3w');
    }

    /**
     * Enter the recorded name in the signup form.
     * @param name Name to enter.
     */
    async enterName(name: string): Promise<void> {
        this.logStep('Enter signup name');
        await this.page.getByTestId('name-input').fill(name);
    }

    /**
     * Enter the signup email address.
     * @param email Email address to enter.
     */
    async enterEmail(email: string): Promise<void> {
        this.logStep('Enter signup email');
        await this.page.getByTestId('email-input').fill(email);
    }

    /**
     * Click the recorded marketing emails checkbox.
     */
    async clickAllowMarketingEmails(): Promise<void> {
        this.logStep('Select allow marketing emails');
        await this.page.getByTestId('allow-marketing-emails').click();
    }
}
