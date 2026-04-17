import { test, expect } from "@playwright/test";

test("verify checkbox in a website", async ({ page }) => {

    await page.goto("https://echoecho.com/htmlforms09.htm");

    const checkboxs = page.locator("input[type='checkbox']");
    const count = await checkboxs.count();

    // Step 1: check all
    for (let i = 0; i < count; i++) {
        await checkboxs.nth(i).check();
    }

    // Step 2: count how many are checked
    let checkedCount = 0;

    for (let i = 0; i < count; i++) {
        if (await checkboxs.nth(i).isChecked()) {
            checkedCount++;
        }
    }

    console.log("Total checkboxes:", count);
    console.log("Checked checkboxes:", checkedCount);

});


// approach 2


test.only("verify checkboxes in paricular webpage", async ({ page }) => {


    await page.goto("https://echoecho.com/htmlforms09.htm")


    let boxes = page.locator(".table5:nth-child(1)")


    let checkboxes = await boxes.locator("input").all()


    console.log("lengthof array", checkboxes.length)



    expect(checkboxes).toHaveLength(3)
    //appraoch 2.1
    let status = await boxes.locator("input").first().isChecked()

    expect(status).toBeFalsy()


    //approach 3

    await expect(boxes.locator("input").first()).not.toBeChecked()


    await expect(boxes.locator("input").nth(1)).toBeChecked()

    await expect(boxes.locator("input").last()).not.toBeChecked()



    //approach4
    console.log("=============all checkboxes info==================")

    for (let checkboxe of checkboxes) {

        let result = await checkboxe.getAttribute("value")




        if (await checkboxe.isChecked()) {

            console.log(result)

            await checkboxe.uncheck()



        }
        else {
            await checkboxe.check()
        }



    }

    await page.waitForTimeout(2000)









})