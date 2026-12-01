import { expect, it } from "vitest";
import * as Lark from "@larksuiteoapi/node-sdk";
import { resolveFeishuDomain } from "./domain.js";
it("real SDK constructs international HTTP requests without networking", async()=>{
 const urls:string[]=[];
 const respond=(url:string)=>{urls.push(url);return Promise.resolve({code:0,tenant_access_token:"synthetic-token",app_access_token:"synthetic-token",expire:7200,data:{message_id:"synthetic"}})};
 const transport:any={request:(o:any)=>respond(o.url)};
 for(const method of ["get","post","put","patch","delete","head","options"])transport[method]=(url:string)=>respond(url);
 const client=new Lark.Client({appId:"cli_0000000000000000",appSecret:"synthetic",domain:resolveFeishuDomain("https://open.larksuite.com"),httpInstance:transport,loggerLevel:Lark.LoggerLevel.error});
 await client.im.v1.message.create({params:{receive_id_type:"chat_id"},data:{receive_id:"synthetic",msg_type:"text",content:'{"text":"test"}'}});
 expect(urls.length).toBeGreaterThan(0);
 expect(urls.every(url=>new URL(url).hostname==="open.larksuite.com")).toBe(true);
 expect(urls.some(url=>url.includes("/im/v1/messages"))).toBe(true);
});
it("real SDK uses the international WebSocket discovery endpoint",()=>{
 const ws=new Lark.WSClient({appId:"cli_0000000000000000",appSecret:"synthetic",domain:resolveFeishuDomain("https://open.larksuite.com"),loggerLevel:Lark.LoggerLevel.error});
 expect((ws as any).wsConfig.wsConfigUrl).toBe("https://open.larksuite.com/callback/ws/endpoint");
});


it("real SDK establishes and closes a loopback WebSocket with synthetic discovery", async()=>{
 const { WebSocketServer } = await import("ws");

 const server=new WebSocketServer({host:"127.0.0.1",port:0});
 await new Promise<void>((resolve, reject) => { server.once("listening", resolve); server.once("error", reject); });
 const address=server.address() as {port:number};
 let resolveReady!:()=>void;
 const ready=new Promise<void>(resolve=>{resolveReady=resolve});
 const urls:string[]=[];
 const transport:any={request:async(o:any)=>{urls.push(o.url);return {code:0,msg:"ok",data:{URL:`ws://127.0.0.1:${address.port}/?device_id=test&service_id=1`,ClientConfig:{PingInterval:60,ReconnectCount:0,ReconnectInterval:1,ReconnectNonce:0}}}}};
 const client=new Lark.WSClient({appId:"cli_0000000000000000",appSecret:"synthetic",domain:resolveFeishuDomain("https://open.larksuite.com"),httpInstance:transport,autoReconnect:false,loggerLevel:Lark.LoggerLevel.error,onReady:resolveReady});
 let timer:ReturnType<typeof setTimeout>|undefined;
 try{
  client.start({eventDispatcher:new Lark.EventDispatcher({}).register({"im.message.receive_v1":async()=>{}})});
  await Promise.race([ready,new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error("local handshake timeout")),3000)})]);
  expect(urls).toContain("https://open.larksuite.com/callback/ws/endpoint");
  expect(server.clients.size).toBe(1);
 }finally{if(timer)clearTimeout(timer);client.close();for(const socket of server.clients)socket.terminate();await new Promise<void>(resolve=>server.close(()=>resolve()))}
});
