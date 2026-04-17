import{test,expect} from "@playwright/test"

test("identify links in a web page",async({page})=>{



    await page.goto("https://www.google.com/")

    //approach 1
    let links = await page.locator("a").all()
    console.log("total links",links.length)

    expect(links).toHaveLength(25)
   




  // appraoch 2

  let links1 = page.locator("a")
  console.log("no.of links",await links1.count())
  
  await expect(links1).toHaveCount(25)

  

//approach 3
let links2 = await page.$$("a")

console.log("how many links",links2.length)

expect(links2).toHaveLength(25)




})


//test 2

test("modern method",async({page})=>{



    await page.goto("https://www.google.com/")


  let modern =  await page.locator("a").allTextContents()

  console.log("new modern",modern)




})


test.only("using for of method",async({page})=>{



    //now
    await page.goto("https://www.google.com/")
    

    let list =    await page.locator("a").all()

    for(let result of list){

      let fee =  await result.innerText()

      console.log(fee)
    }




})


test("using another method of first text and last and middle ",async({page})=>{

    await page.goto("https://www.google.com/")


   let firstlink= await page.locator("a").first().textContent()

   console.log(firstlink)
   

   let secondLink = await page.locator("a").last().textContent()

   console.log(secondLink)



})


//only language set up links i need

test.only("only i need language links",async({page})=>{


 await page.goto("https://www.google.com/")


  let searchelements = await  page.locator("#SIvCob a").first().textContent()

  



    console.log("language",searchelements)
    


})

