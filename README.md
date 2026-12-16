# 大笼宝的日程本 https://yxyyy1111-spec.github.io/lby/

## 发布到 GitHub Pages

1. 解压 ZIP。在 GitHub 新建一个公开仓库，例如 `dalongbao`。使用 GitHub 免费版时请选择 Public。建议单独建仓库，避免覆盖已有网站。
2. 在仓库首页点 **Add file → Upload files**。若仓库是空的，点 **uploading an existing file**。把解压后的 8 个文件一起拖进去，点 **Commit changes**，提交到 `main` 分支。确认首页能直接看见 `index.html`。请勿上传 ZIP 或多套一层文件夹。
3. 进入 **Settings → Pages**。在 **Build and deployment** 下将 **Source** 设为 **Deploy from a branch**，选 `main` 和 `/ (root)`，点 **Save**。
4. 部署完成后，在同一页点 **Visit site**，复制网址。普通项目仓库的地址格式为 `https://你的用户名.github.io/dalongbao/`。请把示例中的用户名和仓库名换成自己的。仓库文件预览页不能运行日程本。

## 在 iPhone 或 iPad 上使用

用 Safari 打开发布后的 HTTPS 网址，即可使用。想从桌面启动时，点 **分享 → 添加到主屏幕**，如看到 **作为网页 App 打开**，请开启，再点 **添加**。如果菜单中没有这一项，可在“编辑操作”中添加。

- 首次从主屏幕启动时，请联网打开并等待页面加载完成。可在飞行模式下重新打开验证离线缓存。系统清除缓存后需再次联网。
- 建议先选定常用入口再记录日程。Safari、主屏幕应用和其他设备上的记录可能相互独立。旧 HTML 的数据不会自动迁移。可在原日程本点 **设置 → 导出备份**，再从新入口进入 **设置 → 导入备份**。导入会替换该入口已有的记录。
- 日程保存在本地，不会自动同步到 GitHub 或其他设备。清除网站数据可能丢失记录，请定期备份。备份 JSON 含个人内容，请勿上传到仓库。公开网站的代码和头像对所有访问者可见。
- 网页提醒依赖页面运行。锁屏、切到后台或关闭网页后，提醒可能延迟或无法触发。

[GitHub Pages 发布源配置](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Apple 主屏幕使用说明](https://support.apple.com/zh-cn/guide/iphone/iphea86e5236/ios)
