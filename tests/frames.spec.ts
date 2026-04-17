import{test,expect} from "@playwright/test"

test("frames concepts right now",async({page})=>{



    await page.goto("https://www.testmuai.com/selenium-playground/iframe-demo/")

   let frames = page.frames()

   console.log("how many it has ",frames.length)


})

// appraoch 2 

test("handle iframe in a list",async({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/")

  let frame =  page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1.html"})

await frame?.fill('[type="text"]',"playwright")

await frame?.waitForTimeout(2000)

})

//appraoch 3

test("same thing but you have used in locator",async({page})=>{


    await page.goto("https://ui.vision/demo/webtest/frames/")

  let frame =  page.frameLocator('frame[src="frame_1.html"]')

  await frame.locator('[type="text"]').fill("chandu reddy")

  await page.waitForTimeout(2000)
})



//another child method

test.only("handle iframe with children ",async({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/")

  let frame3 =  page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3.html"})

  let  frames = frame3?.childFrames()
  console.log(frames?.length)

 await frame3?.getByRole("checkbox",{name:"Web Testing"}).click()





 



 



})





test.only('Handling Child Frames', async ({ page }) => {
  await page.goto('https://ui.vision/demo/webtest/frames/');

  // Switch directly to frame 3
  const frame3 = page.frameLocator('iframe[src*="frame_3"]');

  // Switch to child frame inside frame3
  const childFrame = frame3.frameLocator('iframe');

  // Check checkbox using role (best practice)
  await childFrame.getByRole("checkbox",{name:"Web Testing"}).click();

  await childFrame.locator('[data-value="I am a human"]').check()
});