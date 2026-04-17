import{test,expect} from "@playwright/test"


test("windows popup",async({page})=>{


    await page.goto("https://demo.automationtesting.in/Windows.html")

    let pages = page.context().pages()


    console.log(pages.length)

    expect(pages.length).toBe(1)




    let [NewTab]=  await Promise.all([

         page.waitForEvent('popup'),


         page.click("#Tabbed Button")


    ])

await page.waitForLoadState()

await NewTab.locator("[aria-label='Search']").click()

await NewTab.locator("#docsearch-input").fill("Selenium IDE")
await NewTab.waitForTimeout(2000)


await NewTab.close()









})