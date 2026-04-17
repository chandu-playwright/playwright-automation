import{test,expect} from "@playwright/test"



test("radio buttons visibilty",async({page})=>{


    await page.goto("https://echoecho.com/htmlforms10.htm")


    let radioButton =  page.locator(".table5:nth-child(1)");

    let radioButtons = await radioButton.locator("input").all()

    let status = await radioButton.locator("input").first().isChecked()

    expect(status).toBeFalsy()


    

    //appraoch 2

    await expect(radioButton.locator("[name='group1']").first()).not.toBeChecked();

    await expect(radioButton.locator("input").nth(1)).toBeChecked() 



///
console.log("======display all the radio buttons=========")



for (let radio of radioButtons){

   let re = await radio.getAttribute("value")

    
    if(await radio.isChecked()){

        console.log(re)
    }

    if(re =="Beer"){
     
        await radio.check()



    }  
}


})