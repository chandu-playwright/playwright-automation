import{test,expect} from "@playwright/test"


test("identify_element  in a page", async({page})=>{


    await page.goto("https://www.google.com/")


    // approach 1
    await page.fill("#APjFqb","virat kohli")

    await page.waitForTimeout(2000);

  // approach 2 

  await page.locator("#APjFqb").fill("chandu reddy")

  await page.waitForTimeout(3000)

  // approach 3

  let searchBox = page.locator("#APjFqb")

  await searchBox.fill("kl rahul")

  await page.waitForTimeout(3000)


})


test("old version locator ",async({page})=>{


    await page.goto("https://www.google.com/")

    let seachBox = await page.$('//*[@id="APjFqb"]')



    await seachBox?.fill("ALLU ARJUN")

    await page.waitForTimeout(4000)



})
