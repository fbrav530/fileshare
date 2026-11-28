import { module } from "@prisma/composer";
import webService from "./src/service.ts";

// 只有 web 服务（xtshtm 启动器），不再配数据库。
export default module("xtshtm-launcher", ({ provision }) => {
  provision(webService, { deps: {} });
});
