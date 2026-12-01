## SideMenuPro

侧边菜单，贴在父容器左侧，可向左将菜单收起进入精简模式（一级纯图标）

### 属性

- data 数组，菜单结构数据，如：

```json
[
	{
		"name": "面条",
		"icon": "icon-r-tree2",
		"level": 1,
		"path": "/noodles",
		"children": [
			{
				"name": "牛肉面",
				"level": 2,
				"path": "/noodles/beef"
			},
			{
				"name": "小面",
				"level": 2,
				"path": "/noodles/vegetarian"
			}
		]
	},
	{
		"name": "稀饭",
		"icon": "icon-r-css3",
		"level": 1,
		"path": "/conjee"
	},
	{
		"name": "馒头",
		"icon": "icon-r-selectScrollMore",
		"level": 1,
		"path": "/steamedBun"
	},
	{
		"name": "川菜",
		"icon": "icon-r-formModal",
		"level": 1,
		"path": "/sichuanCuisine",
		"children": [
			{
				"name": "小炒",
				"level": 2,
				"path": "/sichuanCuisine/friedDish",
				"children": [
					{
						"name": "仔姜肉丝",
						"level": 3,
						"path": "/sichuanCuisine/friedDish/wangGingerPork"
					},
					{
						"name": "红烧肉",
						"level": 3,
						"path": "/sichuanCuisine/friedDish/bouilli"
					}
				]
			},
			{
				"name": "盖饭",
				"level": 2,
				"path": "/sichuanCuisine/combo",
				"children": [
					{
						"name": "青椒肉丝",
						"level": 3,
						"path": "/sichuanCuisine/combo/shreddedPorkWithGreenPepper"
					},
					{
						"name": "回锅肉",
						"level": 3,
						"path": "/sichuanCuisine/combo/twiceCookedPork",
						"children": [
							{
								"name": "加豆干",
								"level": 4,
								"path": "/sichuanCuisine/combo/twiceCookedPork/sideMenuPro"
							},
							{
								"name": "加洋葱",
								"level": 4,
								"path": "/sichuanCuisine/combo/twiceCookedPork/onion"
							}
						]
					},
					{
						"name": "宫保鸡丁",
						"level": 3,
						"path": "/sichuanCuisine/combo/kungPaoChicken"
					}
				]
			}
		]
	}
]
```

- light: 布尔值，是否开启浅色模式，默认：`false`

- iconfontClass: 字符串，菜单项 iconfont 图标的基础类名（宿主自有图标用），默认：`'iconfont'`（iconfont.cn 的通用约定，宿主沿用默认命名时无需配置）。本库字体族名为 `iconfont-r`，与宿主的 `iconfont` 不冲突；菜单项未指定 `icon` 时使用的缺省图标 `icon-r-menu-default` 始终取自本库内置字体，不受该属性影响

### 事件

- on-change 菜单显示/隐藏状态改变，返回当前显示状态（`true`为显示，`false`为隐藏）

### 方法

- showHideMenu(display?: boolean)：显示/隐藏菜单，默认切换显示状态，可传入参数指定显示状态。

### 注意

- 菜单父容器需要是弹性布局，要有高度，如果父容器高度不够，菜单将会竖向滚动。

- 菜单的激活样式需要配合vue-router的`linkActiveClass`配置实现，需将其值设置为`'active'`。

- `name`为菜单项展示的label；`level`为菜单项左侧缩进宽度，按级别递增，从1级开始；`path` 为菜单项点击后跳转的地址，为完整路径；如接口数据结构不满足前面要求，自己调整成规定格式后传入使用。

- 菜单项`icon`为iconfont图标，你可以使用任何你喜欢的iconfont图标（使用方法参考本库示例）：图标类名写进 `icon`，字体基础类名通过 `iconfontClass` 传入；不传时默认 `'iconfont'`（iconfont.cn 通用约定）。菜单项未指定 `icon` 时的缺省图标由本库内置字体 `iconfont-r` 渲染。

- **从 iconfont.cn 导出图标时不要勾选“彩色”**，请导出普通单色字体。彩色字体（`COLR`/`CPAL` 或 SVG 彩色表）的字形颜色由字体内部调色板固定，不跟随 CSS 的 `color`，菜单激活/悬浮时图标无法变成白色（深色背景上会显示为黑色或看不见），只能用 `filter` 之类的办法强制改色。本库内置字体 `iconfont-r` 即为单色字体，可作为正常效果的参考。