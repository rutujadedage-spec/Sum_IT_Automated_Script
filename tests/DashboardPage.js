export class DashboardPage {

    constructor(page) {
        this.page = page;
    }

    async openOrganisationProfile() {

        // Click Organisation Profile from the application UI.
        await this.page.getByText(
            'Organisation Profile',
            { exact: true }
        ).click();

        // Wait for the profile form to appear.
        await this.page.getByLabel(/Legal Name/i).waitFor({
            state: 'visible'
        });
    }
}