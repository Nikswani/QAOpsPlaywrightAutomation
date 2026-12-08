import {expect, test} from "@playwright/test";
//some changes done
test('@Web Search the Products in Amazon', async ({page}) =>
{
  await page.goto("https://www.amazon.in/", { waitUntil: 'domcontentloaded' });
  const searchBox = page.getByRole("searchbox", { name: /search amazon/i });
  await expect(searchBox).toBeVisible({ timeout: 20000 });
  await searchBox.fill("Yoga Mat");
  await searchBox.press("Enter");
  await expect(page).toHaveURL(/\/s\?/, { timeout: 25000 });
  const resultLink = page.locator(
    '[data-component-type="s-search-result"] a:has(.a-size-base-plus.a-spacing-none.a-color-base.a-text-normal)'
  ).first();
  await expect(resultLink).toBeVisible({ timeout: 25000 });
  await resultLink.click();

});