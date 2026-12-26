const {chromium}=require('playwright');const fs=require('fs');const os=require('os');
const base=os.homedir()+'/Library/Caches/ms-playwright/chromium_headless_shell-1254/';
const dir=fs.readdirSync(base).find(d=>d.startsWith('chrome'));
exports.open=async(file,vp={width:1280,height:800},opt={})=>{const b=await chromium.launch({executablePath:base+dir+'/chrome-headless-shell'});const c=await b.newContext({viewport:vp,...opt});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));await p.goto('file://'+file);return{b,p,errs}};
