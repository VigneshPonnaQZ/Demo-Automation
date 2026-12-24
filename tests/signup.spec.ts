import { SignupPage } from '../src/pages/signup.page';
import { test } from '../test-setup/fixtures';

/**
 * Signup flow coverage for the recorded Teachable registration form.
 */
test.describe('Teachable signup', () => {
    /**
     * Navigates to signup, enters name and configured email, then selects the marketing checkbox.
     * The email must be supplied through SIGNUP_EMAIL and is never included in logs.
     */
    test('enters signup details and selects marketing emails', async ({ page, logger, allureReporter }) => {
        const signupPage = new SignupPage(page);
        const email = process.env.SIGNUP_EMAIL;
        if (!email) {
            throw new Error('Required environment variable SIGNUP_EMAIL is not set.');
        }

        logger.info('Step 1: Navigate to signup');
        allureReporter.addStep('Step 1: Navigate to signup');
        await signupPage.navigateToSignup();

        logger.info('Step 2: Enter signup name');
        allureReporter.addStep('Step 2: Enter signup name');
        await signupPage.enterName('Qwerty');

        logger.info('Step 3: Enter signup email (value redacted)');
        allureReporter.addStep('Step 3: Enter signup email (value redacted)');
        await signupPage.enterEmail(email);

        logger.info('Step 4: Click marketing emails checkbox');
        allureReporter.addStep('Step 4: Click marketing emails checkbox');
        await signupPage.clickAllowMarketingEmails();
    });
});
