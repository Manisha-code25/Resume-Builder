import {test,expect} from '@playwright/test';
import fs from 'node:fs';
const base=process.env.APP_URL||'http://127.0.0.1:5173/Resume-Builder/';
for(const [i,template]of ['Modern','Classic','Editorial','Minimal'].entries())test(`${template}: validated resume flow and PDF`,async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base);await expect(page.getByRole('link',{name:/Use .* template/})).toHaveCount(4);
 await page.getByRole('link',{name:`Use ${template} template`}).click();
 await page.getByLabel('First name',{exact:true}).fill('   ');await page.getByRole('button',{name:/Next step/}).click();await expect(page.getByText('This field is required').first()).toBeVisible();
 for(const[label,value]of [['First name','Alex'],['Last name','Morgan'],['Email','alex@example.com'],['Phone','123456789012345678901']])await page.getByLabel(label,{exact:true}).fill(value);
 await page.getByRole('button',{name:/Next step/}).click();await expect(page.getByText(/Enter a phone number/)).toBeVisible();await page.getByLabel('Phone',{exact:true}).fill('+91 98765 43210');
 await page.getByLabel('Address / location',{exact:true}).fill('Bengaluru');await page.getByLabel('Professional summary',{exact:true}).fill('Developer building accessible applications.');
 await page.getByRole('button',{name:/Next step/}).click();await page.getByLabel('Job title',{exact:true}).fill('Developer');await page.getByLabel('Organization',{exact:true}).fill('Example Studio');
 await page.getByLabel('Start month',{exact:true}).fill('2024-06');await page.getByLabel('End month',{exact:true}).fill('2023-06');await page.getByRole('button',{name:/Next step/}).click();await expect(page.getByText('End month must be on or after start month')).toBeVisible();
 await page.getByLabel('I currently work here').check();await page.getByRole('button',{name:/Next step/}).click();
 await page.getByLabel('Degree / qualification',{exact:true}).fill('Computer Science');await page.getByLabel('School / university',{exact:true}).fill('Example University');await page.getByLabel('Start month',{exact:true}).fill('2019-08');await page.getByLabel('End month',{exact:true}).fill('2023-05');await page.getByRole('button',{name:/Next step/}).click();
 await page.getByLabel('Skills (comma separated)',{exact:true}).fill(' , , ');await page.getByRole('button',{name:/Preview resume/}).click();await expect(page.getByText('Enter at least one skill')).toBeVisible();await page.getByLabel('Skills (comma separated)',{exact:true}).fill('React, JavaScript, CSS');await page.getByRole('button',{name:/Preview resume/}).click();
 await expect(page.locator('.preview .resume')).toHaveClass(new RegExp('t'+i));await expect(page.getByText(/Jun 2024 – Present/)).toBeVisible();await expect(page.getByText(/Aug 2019 – May 2023/)).toBeVisible();
 await page.getByLabel('File name',{exact:true}).fill('');await expect(page.getByRole('button',{name:/Download PDF/})).toBeDisabled();await page.getByLabel('File name',{exact:true}).fill(template+' resume');
 const pending=page.waitForEvent('download');await page.getByRole('button',{name:/Download PDF/}).click();const download=await pending;const path=await download.path();expect(fs.readFileSync(path).subarray(0,5).toString()).toBe('%PDF-');expect(fs.statSync(path).size).toBeGreaterThan(1000);expect(download.suggestedFilename()).toBe(template+' resume.pdf');await expect(page.getByRole('dialog')).toBeVisible();await page.getByRole('button',{name:'Done',exact:true}).click();
 await page.reload();await expect(page.getByRole('heading',{name:'Alex Morgan'})).toBeVisible();await page.getByRole('link',{name:/Back to details/}).click();await expect(page.getByLabel('Skills (comma separated)',{exact:true})).toHaveValue('React, JavaScript, CSS');
 await page.getByRole('link',{name:'About',exact:true}).click();await expect(page.getByText(/Your draft stays in this browser/)).toBeVisible();
 await page.setViewportSize({width:390,height:844});await page.goto(base);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);expect(errors).toEqual([]);
});
test('empty preview and unknown routes recover',async({page})=>{await page.goto(base+'#/preview');await expect(page.getByLabel('First name',{exact:true})).toBeVisible();await page.goto(base+'#/missing');await expect(page.getByRole('link',{name:/Use Modern template/})).toBeVisible();});

test('replacement photo survives steps and preview after cropping',async({page})=>{
 await page.goto(base);await page.getByRole('link',{name:'Use Modern template'}).click();
 async function upload(color){const data=await page.evaluate(color=>{const c=document.createElement('canvas');c.width=800;c.height=600;const x=c.getContext('2d');x.fillStyle=color;x.fillRect(0,0,800,600);return c.toDataURL('image/png').split(',')[1]},color);await page.getByLabel('Choose profile photo').setInputFiles({name:'photo.png',mimeType:'image/png',buffer:Buffer.from(data,'base64')});await expect(page.getByRole('dialog')).toBeVisible();await page.getByRole('button',{name:'Use photo',exact:true}).click();}
 await upload('red');const old=await page.getByAltText('Profile photo',{exact:true}).getAttribute('src');await upload('blue');const latest=await page.getByAltText('Profile photo',{exact:true}).getAttribute('src');expect(latest).not.toBe(old);
 for(const[label,value]of [['First name','Alex'],['Last name','Morgan'],['Email','alex@example.com']])await page.getByLabel(label,{exact:true}).fill(value);
 for(let i=0;i<3;i++)await page.getByRole('button',{name:/Next step/}).click();await page.getByLabel('Skills (comma separated)',{exact:true}).fill('React');await page.getByRole('button',{name:/Preview resume/}).click();await expect(page.getByAltText('Profile',{exact:true})).toHaveAttribute('src',latest);await page.reload();await expect(page.getByAltText('Profile',{exact:true})).toHaveAttribute('src',latest);const download=page.waitForEvent('download');await page.getByRole('button',{name:/Download PDF/}).click();expect((await download).suggestedFilename()).toBe('My resume.pdf');
});
