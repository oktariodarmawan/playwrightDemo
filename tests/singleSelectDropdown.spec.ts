import {test,expect, Locator} from '@playwright/test';


test("Single select dropdown test", async ({page})=>{
 await page.goto("https://testautomationpractice.blogspot.com/");

//  await page.locator("#country").selectOption({index:3})

//2
const dropdownOPtion:Locator =page.locator("#country>option");
await expect (dropdownOPtion).toHaveCount(10);

//3
const optionTexts: string[] = (await dropdownOPtion.allTextContents()).map(text => text.trim());
expect(optionTexts).toContain("India");

//4 
for(const option of optionTexts){
    console.log("Dropdown option: " + option);  

}

//5
const colorOption: Locator = page.locator("#colors>option");
const optionColorTexts: string[] = (await colorOption.allTextContents()).map(text => text.trim());

const mySet = new Set<string>();
const duplicates: string[] = [];
for(const color of optionColorTexts){
    console.log("Color option: " + color);
    if(mySet.has(color)){
        duplicates.push(color);
}
else{
    mySet.add(color);
}
}

})