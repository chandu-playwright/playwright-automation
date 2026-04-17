import{test, expect} from "@playwright/test"


test("dropdown inside elements",async({page})=>{


    await page.goto("https://demo.automationtesting.in/Register.html");

// approach 1
    let link1 =  await page.locator("#Skills>option").all()

    console.log(`display all links = ${link1.length}`)
    
    expect(link1).toHaveLength(78)
  


// approach 2

let link2 = page.locator("#Skills>option")

console.log("all links ", await link2.count())

await expect(link2).toHaveCount(78)





})

test.only("select some options on a page", async ({ page }) => {

    await page.goto("https://demo.automationtesting.in/Register.html");

    await page.selectOption("#Skills", { label: "C++" });

      await page.waitForTimeout(5000)

    await page.selectOption("#Skills", { label: "Client Support" });
      await page.waitForTimeout(5000)

    await page.selectOption("#Skills",{index:75})

    await page.waitForTimeout(5000)

});


test("page has a multiple skills accept or not",async({page})=>{

    await page.goto("https://demo.automationtesting.in/Register.html")


    let status = await page.locator("#Skills").getAttribute("multiple")

    if(status!=null){
        console.log("it  consits multiple elements")
    }
    else{
        console.log("it doesn't consists huge elements")
    }



})


test("default first selected option",async({page})=>{


    await page.goto("https://demo.automationtesting.in/Register.html")


    let defaultfirst = await page.locator("#Skills >option").first().textContent()

    console.log(defaultfirst)


    let defaultlast= await page.locator("#Skills >option").nth(5).textContent()

    console.log(defaultlast)

    let checkedoption = await page.locator("#Skills >option:checked").textContent()

    console.log(checkedoption)




})


//using math functions


test.only('Random option', async ({ page }) => {

    await page.goto('https://demo.automationtesting.in/Register.html');

    const options = await page.locator('#Skills > option').all();

    const total = options.length;
    console.log("Total options:", total);

    const randomIndex = Math.floor(Math.random() * total);

    const randomOption = await options[randomIndex].textContent()

    console.log(`Random Index: ${randomIndex}, Value: ${randomOption}`);

    await page.selectOption('#Skills', { label: randomOption! });

});

test("mutiple elements",async({page})=>{


    await page.goto("https://www.testmuai.com/selenium-playground/select-dropdown-demo/")

    await page.selectOption("#multi-select",[

        {value:"California"},
        {label:"New Jersey"},
        {index:1}
       
   




    ])
    
     await  page.waitForTimeout(2000)



})


test("another one @",async({page})=>{


    await page.goto("https://demo.automationtesting.in/Register.html")
   
    await page.locator("[role='combobox']").click()

    await page.fill("[role='textbox']","India")

    await page.click("#select2-country-results > li")  
    
    await page.waitForTimeout(2000)
 
})


test.only("new version",async({page})=>{

    await page.goto("https://demo.automationtesting.in/Register.html")

   await page.getByLabel('', { exact: true }).click()

   await page.locator('input[type="search"]').click()

   await page.fill('input[type="search"]',"india");
  
   await page.waitForTimeout(2000)


})