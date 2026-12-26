# 抖音小站开发 Skill · @硅谷AI玩家

[硅谷AI玩家的 X 主页](https://x.com/happy20250912) · [试玩《开局一条鱼，对面米其林》](https://www.douyin.com/video/7723583474774347046) · [查看 SKILL.md](SKILL.md)

你是一条鱼，对面是举着菜刀的主厨。左右拖动，观察落刀前的提示，撑过 60 秒、躲过 42 刀。最后 10 刀只有 12 秒。

我做这款游戏时，曾经在详情页玩得好好的，换到电脑端推荐流却找不到开始按钮。这个 Skill 把这类问题拆成可以复查的步骤，帮助编程助手从一个小玩法做到双端预览。

这是个人整理的非官方开发工具，未获平台背书。仓库仅含开发指引与本地检查脚本，不含游戏完整源码、美术、平台 SDK 或账号凭证。

## 在项目中使用

在准备开发的项目根目录执行以下命令，目标目录应为空。也可以从 GitHub 的 Code 菜单下载 ZIP，解压后将包含 SKILL.md 和 scripts 的文件夹命名为 douyin-xiaozhan，放到项目的 .agents/skills 下。

```sh
git clone https://github.com/zeki123/douyin-xiaozhan.git .agents/skills/douyin-xiaozhan
```

重新打开 Codex 会话，试试这条指令。其他编程助手也可以直接阅读仓库根目录的 SKILL.md。

> 用 $douyin-xiaozhan 做一个只躲一刀的竖屏小游戏。先让玩家看到危险区，再落刀。能故意挨刀、成功躲避、重新开始就停。分别检查从推荐流和详情页进入的表现，列出已测和待测项。只在本地预览，不上传。

## 开发资源

| 遇到的问题 | 从哪里开始 |
| --- | --- |
| 还没拿到创作权限 | [抖音小站创作手册](https://bytedance.larkoffice.com/wiki/P0Xpw9opjiWSTGkRJAwcQGHhneo) |
| 第一次创建工程 | [官方 CLI 安装指引](https://creator.douyin.com/doubridge/interact_bridge_cli/install.md) |
| 已有 H5，准备迁移 | [Skill 的环境和模板检查](SKILL.md) |
| 电脑端看得见却点不中 | 先查入口绘制条件，再查画布留白、缩放和点击热区 |
| 准备打包 | [本地预检脚本](scripts/check.mjs) · [抖音小站](https://creator.douyin.com/doubridge) |

## 本地预检

安装 Node.js 18 或更高版本。从项目根目录运行，将最后一个参数替换为实际含有 openplay.json 的工程目录。

```sh
node .agents/skills/douyin-xiaozhan/scripts/check.mjs ./my-game
```

脚本只读本地文件，检查配置格式、详情入口路径及可能误打包的文件名。它不上传文件、不检查密钥内容，也不能代替官方 CLI 校验、真机测试或平台审核。权限、打包与投稿要求以平台当前说明为准。

反馈问题时请附设备、进入路径和最小复现步骤，先移除凭证、个人信息与未获授权的素材。
