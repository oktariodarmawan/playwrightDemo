import {test,expect, Locator} from '@playwright/test';

test("Text in out actions", async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    const nameTextBox : Locator = page.locator("#name");

    await expect(nameTextBox).toBeVisible();
    await expect(nameTextBox).toBeEnabled();

    const maxLengthName = await nameTextBox.getAttribute("maxlength");

    await nameTextBox.fill("Kevin");
    await expect(nameTextBox).toHaveValue("Kevin");

    console.log("Max length for name text box is: " + maxLengthName);

})


test("Checkbox actions", async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    const sundayBox: Locator = page.getByLabel("Sunday");

    await expect(sundayBox).toBeVisible();
    await expect(sundayBox).toBeEnabled();
    await expect(sundayBox).not.toBeChecked();

    const days : string[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const checkBoxes : Locator[] = days.map(day => page.getByLabel(day));

    for(const box of checkBoxes){
        await box.check();
        await expect(box).toBeChecked();
}

console.log("All checkboxes are checked");
})
    
