const { test, expect } = require('@playwright/test');
test.describe('E-Commerce Checkout Flow (API + UI Hybrid)', ()=>{
    //create dynamic user
    const testUser={
        name:"PalaniQA",
        email:`qa_user_${Date.now()}@test.com`,
        password:"Password@123"

    }
    test.beforeAll(async({request})=>{
        const response=await request.post('/api/createAccount', {
            form:{
                name: testUser.name,
                email:testUser.email,
                password:testUser.password,
                firstname:"Palani",
                lastname:"QA",
                address1:'perungudi',
                country:'india',
                state:'Tamilnadu',
                city:'Chennai',
                zipcode:'600096',
                mobile_number:'9084795957',

            }
        })
        const body=await response.json()
    expect(body.responseCode).toBe(201)

    })

    test('verify_User', async({page})=>{
        await page.goto('/login', { waitUntil: 'domcontentloaded' });

        await page.fill('input[data-qa="login-email"]', testUser.email)
        await page.fill('input[data-qa="login-password"]', testUser.password)
        await page.click('button[data-qa="login-button"]')
        await expect(page.getByText(`Logged in as ${testUser.name}`)).toBeVisible()


    })
    test.afterAll(async({request})=>{
        const response=await request.delete('/api/deleteAccount',{
            form:{
                email:testUser.email,
                password:testUser.password,

            }

        

    })
    const body=await response.json()
    expect(body.responseCode).toBe(200)



    })
    

})