import{test,expect} from "@playwright/test"



test("verify_url and title", async({page})=>{


    await page.goto("https://www.instagram.com/")

   
    await expect(page).toHaveTitle("Instagram")
    await expect(page).toHaveURL("https://www.instagram.com/")
     
    await page.waitForTimeout(5000)

})