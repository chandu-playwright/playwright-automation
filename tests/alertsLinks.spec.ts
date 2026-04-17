import{test,expect} from "@playwright/test"


test("alert nrml box elements",async({page})=>{


    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

   await page.locator("[onclick='jsAlert()']").click()

   let alertMessage= page.locator("#result")

   await expect(alertMessage).toHaveText("You successfully clicked an alert")


   expect(await alertMessage.textContent()).toBe("You successfully clicked an alert")


   await page.waitForTimeout(2000)





})

test("simnpel alert2",async({page})=>{

   await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

   page.on("dialog",async(dialog)=>{
    

    console.log("alert message",dialog.message())
    
    console.log("type of message",dialog.type())
     await dialog.accept()

   })

 await page.locator('[onclick="jsAlert()"]').click()
   await page.waitForTimeout(2000)


})


// conformation alert box 

test("conformation alert box appears", async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

    page.on("dialog",async(alert)=>{

        console.log("message",alert.message())
        console.log("type",alert.type())

         await alert.accept()



    })
    
   await  page.locator('[onclick="jsConfirm()"]').click()
  

   expect(await page.locator("#result").textContent()).toBe("You clicked: Ok")






})



test("conformation alert box appears cancel buyyon", async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

    page.on("dialog",async(alert)=>{

        console.log("message",alert.message())
        console.log("type",alert.type())

         await alert.dismiss()  // dismiss ok click



    })
    
   await  page.locator('[onclick="jsConfirm()"]').click()
  

   expect(await page.locator("#result").textContent()).toBe("You clicked: Cancel")

})




test.only("alert prompot messages cancel one",async({page})=>{


    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")


    page.on("dialog",async(alert)=>{

        await alert.dismiss()

        console.log("messge",alert.message())




    })
     
     await page.locator('[onclick="jsPrompt()"]').click()

     expect(await page.locator("#result").textContent()).toEqual("You entered: null")

     await page.waitForTimeout(2000)



})




