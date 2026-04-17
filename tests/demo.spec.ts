//practice 12



import { test, expect } from "@playwright/test";

test("practice all the checkboxes", async ({ page }) => {
  await page.goto("https://demo.automationtesting.in/Register.html");

  await expect(page.locator('input[value="Cricket"]')).not.toBeChecked();
});

// date of birth  by using automation playwright


test.only("",async({page})=>{

  await page.goto("https://demo.automationtesting.in/Register.html")


 await  page.selectOption("#yearbox",{value:"1921"}) 

 await page.selectOption('[ng-model="monthbox"]', { value: "January" });

 await page.selectOption('#daybox',{value:"4"})





})