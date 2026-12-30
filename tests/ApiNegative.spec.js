const { test, expect } = require('@playwright/test');
test.describe('Negative testing (API + UI Hybrid)', ()=>{
    //create dynamic user
    
    test('Create Account Without E-mail', async({request})=>{
        const response=await request.post('/api/createAccount', {
            form:{
                name: "PalaniQA",
                password:"Palani@123",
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
    expect(body.responseCode).toBe(400)
    expect(body.message).toBe('Bad request, email parameter is missing in POST request.')

    })
})