import {expect, test} from "@playwright/test";
//some changes has been done
test('@Web Search the Products in Amazon', async ({page}) =>
{
  await page.goto("https://www.amazon.in/", { waitUntil: 'domcontentloaded' });
  const unavailableNotice = page.getByText(
    /rush hour and traffic is piling up|click the button below to continue shopping/i
  ).first();
  if (await unavailableNotice.isVisible()) {
    test.skip(true, 'Amazon returned a traffic or interstitial page; the search flow cannot be tested.');
  }

  const searchBox = page.locator("#twotabsearchtextbox");
  await expect(searchBox).toBeVisible({ timeout: 20000 });
  await searchBox.fill("Yoga Mat");
  await searchBox.press("Enter");
  await expect(page).toHaveURL(/\/s(?:\/[^?]+)?\?/, { timeout: 25000 });
  if (await unavailableNotice.isVisible()) {
    test.skip(true, 'Amazon returned a traffic or interstitial page; the search flow cannot be tested.');
  }

  const resultLink = page.locator('[data-component-type="s-search-result"] h2 a').first();
  await expect(resultLink).toBeVisible({ timeout: 25000 });
  await resultLink.click();

});