# Silivue

[English](README_EN.md) · 简体中文

[官网](https://silivue.upupdays.com/) · [App Store 下载](https://apps.apple.com/us/app/silivue/id6806790470?mt=12&l=zh-Hans)

![Silivue 图标](Design/Silivue-AppIcon-Source.png)

Silivue 是一款原生、轻量、完全免费的 macOS 菜单栏系统监控工具。它可以实时查看 CPU、内存、网络、磁盘、电池和 macOS 系统热状态，并提供历史趋势与详细数据窗口。

## 功能

- CPU 总体、用户和系统占用率
- 内存使用量、缓存、交换空间和内存压力
- 网络上传/下载速度与连接信息
- 磁盘容量、使用率和剩余空间
- 电池电量、充电状态，以及系统公开接口可用时的健康信息
- macOS 系统热状态
- 从详情窗口快速打开 macOS“活动监视器”
- 实时图表与本地历史数据
- 24 小时与 7 天本地健康摘要、同期对比和异常时间线
- 对 CPU、内存、网络和磁盘状态提供可操作的本地解释
- 可配置的 CPU、内存压力、磁盘空间和热状态通知
- 将所选时间范围的历史指标导出为 CSV
- 多种菜单栏显示模式和刷新频率
- 登录时自动启动

所有功能均免费，无订阅、应用内购买或功能门槛。

## 系统要求

- macOS 13.0 或更高版本
- Xcode 15 或兼容 Swift 5.9 的工具链

## 构建与运行

```bash
git clone <repository-url>
cd Silivue
swift build
swift run Silivue
```

也可以在 Xcode 中打开 `Package.swift`，选择 `Silivue` Scheme 后运行。

## 测试

```bash
swift test
```

## 打包

生成调试安装包：

```bash
./Scripts/build-debug-package.sh
```

生成 DMG 和 PKG 分发包：

```bash
./Scripts/build-dmg.sh
```

正式分发前需要在 Xcode 和 Apple Developer 后台配置对应的签名、Bundle ID 与 App Group：

- Bundle ID：`com.upupdays.silivue`

## 隐私

Silivue 的系统监控、健康分析、异常检测和历史记录均在本机完成。通知由 macOS 在本地发送；CSV 仅在用户主动选择的位置生成。当前版本不会上传网络地址、健康摘要或系统监控数据。

## 项目结构

```text
Sources/MonitorEngine   系统数据采集与监控引擎
Sources/DataLayer       设置与历史数据存储
Sources/UIComponents    SwiftUI/AppKit 界面组件
Sources/StatusStats     应用入口（内部源码目录名）
Tests                   单元测试与集成测试
```

## 许可证

当前仓库尚未附加开源许可证。未经许可，不代表授予复制、修改或分发权利。
