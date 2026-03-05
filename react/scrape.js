import puppeteer from 'puppeteer';

(async () => {
    const browser = await puppeteer.launch({ headless: "new" });
    const page = await browser.newPage();

    await page.goto('https://www.instagram.com/aevsaott/');

    // Wait for the profile picture to load
    await new Promise(r => setTimeout(r, 4000));

    // Extract the profile picture image URL
    const pfpUrl = await page.evaluate(() => {
        // Instagram typically uses an img tag with alt text containing "profile picture"
        const imgElement = document.querySelector('img[alt*="profile picture"]');
        return imgElement ? imgElement.src : null;
    });

    console.log("PROFILE_PIC_URL:", pfpUrl);

    await browser.close();
})();
