import { afterEach, describe, expect, it, vi } from "vitest";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const mocks = vi.hoisted(() => ({ http: vi.fn(), ws: vi.fn(), start: vi.fn(), handlers: {} as any, send: vi.fn(async () => ({code:0})) }));
vi.mock("../../logger.js", () => ({ logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() } }));
vi.mock("@larksuiteoapi/node-sdk", () => ({
 Domain:{Feishu:"https://open.feishu.cn",Lark:"https://open.larksuite.com"}, AppType:{SelfBuild:0}, LoggerLevel:{info:0},
 Client: class { im={v1:{message:{create:mocks.send}}}; constructor(o:any){mocks.http(o)} },
 WSClient: class {constructor(o:any){mocks.ws(o)} start=mocks.start; close(){} },
 EventDispatcher: class {register(h:any){mocks.handlers=h;return this} }
}));
import { FeishuChannel } from "./feishu-channel.js";
import { FeishuAPI } from "./feishu-api.js";
import { resolveFeishuDomain } from "./domain.js";
const channels: FeishuChannel[]=[];
afterEach(async()=>{for(const c of channels.splice(0))await c.stop();vi.clearAllMocks()});
function channel(ids:string[]=[]){const c=new FeishuChannel({appId:"synthetic",appSecret:"synthetic"},mkdtempSync(join(tmpdir(),"inno-lark-test-")),{enabled:true,domain:"https://open.larksuite.com",personalOnly:true,allowedUserIds:ids});channels.push(c);return c}
function event(id:string,chat="p2p"){return {message:{message_id:Math.random().toString(),chat_id:"test-chat",chat_type:chat,message_type:"text",content:JSON.stringify({text:"hello"})},sender:{sender_type:"user",sender_id:{open_id:id}}}}
describe("Lark channel",()=>{
 it("defaults to Feishu and rejects other hosts",()=>{expect(resolveFeishuDomain()).toBe("https://open.feishu.cn");expect(()=>resolveFeishuDomain("https://invalid.example")).toThrow()});
 it("passes international domain to HTTP and WebSocket",()=>{const c=channel(["allowed"]);c.start();expect(mocks.http).toHaveBeenCalledWith(expect.objectContaining({domain:"https://open.larksuite.com"}));expect(mocks.ws).toHaveBeenCalledWith(expect.objectContaining({domain:"https://open.larksuite.com"}));expect(mocks.start).toHaveBeenCalled();expect(mocks.handlers["im.message.receive_v1"]).toBeTypeOf("function")});
 it("accepts allowed DMs and rejects outsiders and groups",async()=>{const c=channel(["allowed"]),handler=vi.fn();c.onMessage(handler);c.start();await mocks.handlers["im.message.receive_v1"](event("allowed"));await mocks.handlers["im.message.receive_v1"](event("outsider"));await mocks.handlers["im.message.receive_v1"](event("allowed","group"));expect(handler).toHaveBeenCalledTimes(1)});
 it("denies messages with an empty Lark allowlist",async()=>{const c=channel(),handler=vi.fn();c.onMessage(handler);c.start();await mocks.handlers["im.message.receive_v1"](event("any"));expect(handler).not.toHaveBeenCalled()});
 it("sends through the SDK message endpoint",async()=>{const api=new FeishuAPI({appId:"synthetic",appSecret:"synthetic",domain:"https://open.larksuite.com"});await api.sendMessage("test-chat","hello");expect(mocks.send).toHaveBeenCalledWith(expect.objectContaining({params:{receive_id_type:"chat_id"},data:expect.objectContaining({receive_id:"test-chat"})}))});
});
