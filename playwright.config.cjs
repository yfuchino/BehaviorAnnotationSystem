const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({testDir:'./tests',timeout:30000,projects:['chromium','firefox','webkit'].map(browserName=>({name:browserName,use:{browserName,acceptDownloads:true}})).concat(['chrome','msedge'].map(channel=>({name:channel,use:{browserName:'chromium',channel,acceptDownloads:true}})))});
