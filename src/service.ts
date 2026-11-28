import node from "@prisma/composer/node";
import { compute } from "@prisma/composer-prisma-cloud";

// xtshtm 启动器不需要数据库，只留一个 web 服务。
// 入口是构建后的 dist/server.mjs（见 package.json 的 build 脚本），跑在 Node 24 上。
export default compute({
  name: "web",
  deps: {},
  build: node({ module: import.meta.url, entry: "../dist/server.mjs" }),
});
