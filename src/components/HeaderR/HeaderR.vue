<!--HeaderR 通用顶部导航，logo通过插槽接入，系统名、菜单、用户信息通过属性传入，国际化、消息、快捷入口、下载可按需展示
@created 2026.11.27
@author Ricky email:zhangqingcq@foxmail.com-->

<script lang="ts" setup>
	import { Comment, Text } from 'vue'
	import t from '../../locale/i18nSFC'
	import type { MenuItemR, QuickEntryR, UserInfoR } from './types'

	const defaultAvatarR = 'https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png'
	const defaultQuickIconR = 'icon-r-caidanxuanxiang'
	const libIconfontClass = 'iconfont-r'

	const props = withDefaults(
		defineProps<{
			systemName?: string /*系统名称*/
			menu?: MenuItemR[] /*顶部菜单*/
			activeIndex?: number /*当前激活菜单索引，不传则根据路由path自动匹配*/
			user?: UserInfoR /*用户信息，取name/userName和avatar*/
			height?: number | string /*顶部高度*/
			bgColor?: string /*导航栏纯色背景，传入后不再使用默认渐变背景，仅需简单换色时使用*/
			textColor?: string /*顶栏文字与图标颜色，浅色背景下需改为深色，默认白色*/
			zIndex?: number | string /*顶栏层级，用于调整组件及其弹出面板的叠放顺序，避免被其他元素遮蔽或点击穿透*/
			showUser?: boolean /*是否展示用户信息与下拉，免登录或纯展示场景可关闭*/
			showLang?: boolean /*是否展示国际化切换，宿主可用语言少于两种时自动隐藏*/
			showMsg?: boolean /*是否展示消息入口*/
			msgDot?: boolean /*消息入口是否展示有消息的红点*/
			showDownload?: boolean /*是否展示下载入口*/
			quickEntries?: QuickEntryR[] /*系统快捷入口*/
			defaultAvatar?: string /*用户默认头像*/
			localeLabels?: Record<string, string> /*语言显示名称定制*/
			iconfontClass?: string /*iconfont 图标的基础类名，如 'iconfont'，用于菜单和快捷入口*/
			iconfontPrefix?: string /*iconfont 图标的类名前缀，用于自动识别与补全，如 'icon-'，用于菜单和快捷入口*/
		}>(),
		{
			systemName: '',
			menu: () => [],
			user: () => ({}),
			height: 64,
			bgColor: '',
			textColor: '#fff',
			zIndex: 100,
			showUser: true,
			showLang: true,
			showMsg: false,
			msgDot: false,
			showDownload: false,
			quickEntries: () => [],
			defaultAvatar: defaultAvatarR,
			localeLabels: () => ({}),
			iconfontClass: 'iconfont',
			iconfontPrefix: 'icon-'
		}
	)

	const emit = defineEmits(['menu-click', 'msg-click', 'download-click', 'quick-entry-click', 'logout', 'lang-change'])

	let route: any = null
	let router: any = null
	try {
		route = useRoute()
		router = useRouter()
	} catch (e) {
		route = null
		router = null
	}

	let i18nCtx: any = null
	try {
		i18nCtx = useI18n()
	} catch (e) {
		i18nCtx = null
	}

	const langNames: Record<string, string> = {
		zh: '中文',
		'zh-CN': '中文',
		'zh-TW': '繁體中文',
		en: 'English',
		'en-US': 'English',
		ru: 'Русский',
		'ru-RU': 'Русский',
		ja: '日本語',
		'ja-JP': '日本語',
		ko: '한국어',
		'ko-KR': '한국어'
	}

	const availableLocales = computed<string[]>(() => {
		const l = i18nCtx?.availableLocales
		return Array.isArray(l) ? l : []
	})
	const currentLocale = computed<string>(() => {
		const l = i18nCtx?.locale
		if (l && typeof l === 'object' && 'value' in l) {
			return l.value
		}
		return typeof l === 'string' ? l : ''
	})
	const showLangR = computed(() => props.showLang && availableLocales.value.length > 1)
	const heightStyle = computed(() => (typeof props.height === 'number' ? props.height + 'px' : props.height))
	/* 传入 bgColor 时用纯色覆盖默认背景，并去掉装饰性渐变图层 */
	const bgStyle = computed(() => (props.bgColor ? { backgroundColor: props.bgColor, backgroundImage: 'none' } : {}))
	const avatarSrc = computed(() => props.user?.avatar || props.defaultAvatar)
	const userName = computed(() => props.user?.name || props.user?.userName || '')
	const slots = useSlots()
	/* 用户面板插槽是否有实际内容，有内容即面板不止“退出登录”一项，交互样式切换为与国际化面板一致 */
	const hasUserMenu = computed(() => {
		const nodes = slots.userMenu?.() || []
		return nodes.some((node: any) => node.type !== Comment && node.type !== Text)
	})
	/* 按路由匹配激活菜单：根路径 '/' 仅精确匹配，其余按最长前缀匹配，避免根路径吞掉所有路由、多级路径命中错项 */
	const currentIndex = computed(() => {
		if (typeof props.activeIndex === 'number') {
			return props.activeIndex
		}
		const path = route?.path || ''
		if (!path) {
			return -1
		}
		let best = -1
		let bestLen = -1
		;(props.menu || []).forEach((item: MenuItemR, index: number) => {
			const p = item?.path
			if (!p) {
				return
			}
			const hit = p === '/' ? path === '/' : path === p || path.startsWith(p.endsWith('/') ? p : p + '/')
			if (hit && p.length > bestLen) {
				best = index
				bestLen = p.length
			}
		})
		return best
	})

	function langLabel(code: string) {
		return props.localeLabels?.[code] || langNames[code] || code
	}

	/* 判定图标是否按 iconfont class 方式渲染：优先取 iconType，未指定时按 iconfontPrefix 自动识别 */
	function isIconfontIcon(icon?: string, iconType?: 'view' | 'iconfont') {
		if (iconType === 'iconfont') {
			return true
		}
		if (iconType === 'view') {
			return false
		}
		return !!props.iconfontPrefix && !!icon && icon.startsWith(props.iconfontPrefix)
	}

	/* 按 iconfontPrefix 补全图标类名，已带前缀的原样使用 */
	function iconfontName(icon?: string) {
		const name = icon || ''
		return name.startsWith(props.iconfontPrefix) ? name : props.iconfontPrefix + name
	}

	/* 快捷入口图标的完整 class 列表，未指定图标时使用内置默认图标 */
	function quickIconClass(entry: QuickEntryR) {
		return entry?.icon ? [props.iconfontClass, iconfontName(entry.icon)] : [libIconfontClass, defaultQuickIconR]
	}

	/* 语言环境实际切换时统一抛出事件，组件下拉切换与宿主代码直接修改 locale 均会触发 */
	let lastLangCode = currentLocale.value
	function emitLangChange(code: string) {
		if (!code || code === lastLangCode) {
			return
		}
		const oldCode = lastLangCode
		lastLangCode = code
		emit('lang-change', code, oldCode)
	}

	function setLang(code: string) {
		if (!i18nCtx) {
			return
		}
		const l = i18nCtx.locale
		if (l && typeof l === 'object' && 'value' in l) {
			l.value = code
		} else {
			i18nCtx.locale = code
		}
		/* 宿主 locale 不是响应式对象时 watch 不会触发，这里按赋值结果兜底抛出事件 */
		emitLangChange(currentLocale.value || code)
	}

	watch(currentLocale, (code: string) => emitLangChange(code))

	function menuClick(item: MenuItemR, index: number) {
		emit('menu-click', item, index)
		if (item?.path && router) {
			const result = router.push(item.path)
			/* 导航守卫中断或重复导航时 push 返回的 Promise 会 reject，这里吞掉避免未捕获异常 */
			if (result && typeof result.catch === 'function') {
				result.catch(() => {})
			}
		}
	}

	function quickClick(entry: QuickEntryR, index: number) {
		emit('quick-entry-click', entry, index)
		if (entry?.url) {
			window.open(entry.url, '_blank', 'noopener,noreferrer')
		}
	}

	function logout() {
		emit('logout')
	}

	/* 悬停展开的面板在触屏上无法触发，这里补充点击切换：鼠标可悬停的环境仍由 hover 展开，触屏与键盘走点击切换 */
	const headerRoot = ref<HTMLElement | null>(null)
	const openPanel = ref<'' | 'lang' | 'user' | 'quick' | 'menu'>('')
	const hoverCapable =
		typeof window !== 'undefined' && typeof window.matchMedia === 'function'
			? window.matchMedia('(hover: hover)').matches
			: true

	/* 面板触发元素与面板本身的公共选择器，用于判断点击是否落在面板交互范围内 */
	const panelHitSelector = '.headerRPop, .headerRLangCur, .headerRUser, .headerRQuick, .headerRMenu'

	function togglePanel(name: 'lang' | 'user' | 'quick' | 'menu') {
		openPanel.value = openPanel.value === name ? '' : name
	}

	/* 鼠标可悬停时点击不改变展开状态，避免悬停已展开的面板被点击“钉住” */
	function onTriggerClick(name: 'lang' | 'user' | 'quick' | 'menu') {
		if (hoverCapable) {
			return
		}
		togglePanel(name)
	}

	function closePanel() {
		openPanel.value = ''
	}

	/* 在面板与触发元素之外按下指针时收起面板，触屏点空白处即可关闭 */
	function onDocPointerDown(e: Event) {
		if (!openPanel.value) {
			return
		}
		const el = e.target as HTMLElement | null
		const root = headerRoot.value
		const inThisHeader = !!el && !!root && root.contains(el)
		const inPanelOrTrigger = !!el && typeof el.closest === 'function' && !!el.closest(panelHitSelector)
		if (inThisHeader && inPanelOrTrigger) {
			return
		}
		closePanel()
	}

	function onDocKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && openPanel.value) {
			closePanel()
		}
	}

	/*
	 * 窄容器下菜单放不下时折叠为工具栏上的一个下拉入口：
	 * 用一份绝对定位、不可见的菜单副本测量自然宽度，与“品牌区 + 工具栏”之外的剩余空间比较决定是否折叠。
	 * 折叠后新增的触发按钮宽度会被扣除，因此展开/折叠两态的可用宽度一致，不会在临界宽度来回抖动。
	 */
	const brandRef = ref<HTMLElement | null>(null)
	const bodyRef = ref<HTMLElement | null>(null)
	const toolsRef = ref<HTMLElement | null>(null)
	const menuMeasureRef = ref<HTMLElement | null>(null)
	const menuTriggerRef = ref<HTMLElement | null>(null)
	const collapsed = ref(false)
	let resizeObserver: ResizeObserver | null = null
	let rafId = 0

	function updateCollapse() {
		if (typeof window === 'undefined') {
			return
		}
		const root = headerRoot.value
		const brand = brandRef.value
		const tools = toolsRef.value
		const measure = menuMeasureRef.value
		if (!root || !brand || !tools || !measure || !(props.menu || []).length) {
			collapsed.value = false
			return
		}
		const body = bodyRef.value
		let contentWidth = root.clientWidth
		if (body) {
			const style = window.getComputedStyle(body)
			contentWidth = body.clientWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0)
		}
		/* 折叠状态下触发按钮已计入工具栏宽度，这里扣除，保证两种状态下的可用宽度相同 */
		const triggerWidth = menuTriggerRef.value ? menuTriggerRef.value.getBoundingClientRect().width : 0
		const toolsWidth = tools.getBoundingClientRect().width - triggerWidth
		/* 16 为工具栏首个工具项的左外边距 */
		const available = contentWidth - brand.getBoundingClientRect().width - toolsWidth - 16
		const need = measure.getBoundingClientRect().width
		/* 8px 缓冲形成滞回区间，避免文字宽度微小变化时反复折叠/展开 */
		if (!collapsed.value && need + 8 > available) {
			collapsed.value = true
		} else if (collapsed.value && need < available - 8) {
			collapsed.value = false
			if (openPanel.value === 'menu') {
				openPanel.value = ''
			}
		}
	}

	function scheduleUpdateCollapse() {
		if (rafId) {
			cancelAnimationFrame(rafId)
		}
		rafId = requestAnimationFrame(() => {
			rafId = 0
			updateCollapse()
		})
	}

	function setupResizeObserver() {
		if (typeof ResizeObserver === 'undefined') {
			return
		}
		resizeObserver?.disconnect()
		resizeObserver = new ResizeObserver(scheduleUpdateCollapse)
		;[
			headerRoot.value,
			bodyRef.value,
			brandRef.value,
			toolsRef.value,
			menuMeasureRef.value,
			menuTriggerRef.value
		].forEach((el) => {
			if (el) {
				resizeObserver?.observe(el)
			}
		})
	}

	/* 菜单数据变化（含切换语言后文案变化）时重新测量 */
	watch(
		() => props.menu,
		() =>
			nextTick(() => {
				setupResizeObserver()
				updateCollapse()
			})
	)

	onMounted(() => {
		document.addEventListener('pointerdown', onDocPointerDown)
		document.addEventListener('keydown', onDocKeydown)
		nextTick(() => {
			setupResizeObserver()
			updateCollapse()
		})
	})
	onBeforeUnmount(() => {
		document.removeEventListener('pointerdown', onDocPointerDown)
		document.removeEventListener('keydown', onDocKeydown)
		resizeObserver?.disconnect()
		resizeObserver = null
		if (rafId) {
			cancelAnimationFrame(rafId)
			rafId = 0
		}
	})
</script>

<template>
	<div class="headerR" ref="headerRoot" :style="{ height: heightStyle, color: props.textColor, zIndex: props.zIndex }">
		<slot name="background">
			<div class="headerRBg" :class="{ headerRBgSolid: !!props.bgColor }" :style="bgStyle">
				<span v-if="!props.bgColor" class="headerRBgSheen"></span>
			</div>
		</slot>

		<div class="headerRBody" ref="bodyRef">
			<div class="headerRBrand" ref="brandRef">
				<slot name="logo">
					<i class="iconfont-r icon-r-letter-R headerRLogo"></i>
				</slot>
				<span class="headerRBrandTxt" v-if="props.systemName">{{ props.systemName }}</span>
			</div>

			<!-- 菜单自然宽度测量副本：绝对定位、不可见，仅用于判断是否需要折叠，不参与布局与交互 -->
			<ul
				v-if="(props.menu || []).length"
				class="headerRMenus headerRMenusMeasure"
				aria-hidden="true"
				ref="menuMeasureRef"
			>
				<li v-for="(item, index) in props.menu" :key="'measure' + index" class="headerRMenuItem">
					<i
						v-if="item?.icon && isIconfontIcon(item.icon, item.iconType)"
						:class="[props.iconfontClass, iconfontName(item.icon)]"
						class="headerRMenuIco"
					></i>
					<Icon v-else-if="item?.icon" :type="item.icon" class="headerRMenuIco" />
					<span>{{ item?.name }}</span>
				</li>
			</ul>

			<ul class="headerRMenus" v-if="!collapsed && (props.menu || []).length">
				<li
					v-for="(item, index) in props.menu"
					:key="item?.id ?? item?.path ?? index"
					class="headerRMenuItem"
					:class="{ active: index === currentIndex }"
					@click="menuClick(item, index)"
				>
					<i
						v-if="item?.icon && isIconfontIcon(item.icon, item.iconType)"
						:class="[props.iconfontClass, iconfontName(item.icon)]"
						class="headerRMenuIco"
					></i>
					<Icon v-else-if="item?.icon" :type="item.icon" class="headerRMenuIco" />
					<span>{{ item?.name }}</span>
				</li>
			</ul>

			<div class="headerRTools" ref="toolsRef">
				<div
					v-if="collapsed && (props.menu || []).length"
					class="headerRTool headerRMenu"
					:class="{ headerROpen: openPanel === 'menu' }"
					ref="menuTriggerRef"
				>
					<span
						class="headerRToolIco"
						role="button"
						tabindex="0"
						:aria-expanded="openPanel === 'menu'"
						@click.stop="onTriggerClick('menu')"
						@keydown.enter.prevent="togglePanel('menu')"
						@keydown.space.prevent="togglePanel('menu')"
					>
						<Icon type="md-menu" :size="22" />
					</span>
					<div class="headerRPop headerRMenuPop" @click.stop="closePanel">
						<!-- 滚动容器放在内层，气泡本体的 ::after 透明桥接区不能被 overflow 裁剪 -->
						<div class="headerRMenuPopList">
							<div
								v-for="(item, index) in props.menu"
								:key="item?.id ?? item?.path ?? index"
								class="headerRPopItem headerRMenuPopItem"
								:class="{ active: index === currentIndex }"
								@click="menuClick(item, index)"
							>
								<i
									v-if="item?.icon && isIconfontIcon(item.icon, item.iconType)"
									:class="[props.iconfontClass, iconfontName(item.icon)]"
									class="headerRMenuPopIco"
								></i>
								<Icon v-else-if="item?.icon" :type="item.icon" class="headerRMenuPopIco" />
								<span>{{ item?.name }}</span>
							</div>
						</div>
					</div>
				</div>

				<div v-if="showLangR" class="headerRTool headerRLang" :class="{ headerROpen: openPanel === 'lang' }">
					<div
						class="headerRLangCur"
						role="button"
						tabindex="0"
						:aria-expanded="openPanel === 'lang'"
						@click.stop="onTriggerClick('lang')"
						@keydown.enter.prevent="togglePanel('lang')"
						@keydown.space.prevent="togglePanel('lang')"
					>
						<span class="headerRLangTxt">{{ langLabel(currentLocale) }}</span>
						<Icon type="ios-arrow-down" :size="14" class="headerRLangArrow" />
					</div>
					<div class="headerRPop headerRLangPop" @click.stop="closePanel">
						<div
							v-for="lan in availableLocales"
							:key="lan"
							class="headerRPopItem"
							:class="{ active: lan === currentLocale }"
							@click="setLang(lan)"
						>
							{{ langLabel(lan) }}
						</div>
					</div>
				</div>

				<div v-if="$slots.tools" class="headerRSlot">
					<slot name="tools"></slot>
				</div>

				<div v-if="props.showMsg" class="headerRTool">
					<span class="headerRToolIco headerRMsgIco" :title="t('r.messages')" @click="emit('msg-click')">
						<!-- 红点放在图标内部，以图标自身盒子为定位参照，更换图标字体后位置仍贴合图标右上角 -->
						<i class="iconfont-r icon-r-xiaoxi">
							<span v-if="props.msgDot" class="headerRMsgDot"></span>
						</i>
					</span>
				</div>

				<div v-if="props.showDownload" class="headerRTool">
					<span class="headerRToolIco" :title="t('r.download')" @click="emit('download-click')">
						<i class="iconfont-r icon-r-xiazai"></i>
					</span>
				</div>

				<template v-if="(props.quickEntries || []).length">
					<template v-if="props.quickEntries.length <= 2">
						<div v-for="(entry, indexE) in props.quickEntries" :key="'quick' + indexE" class="headerRTool headerRQuick">
							<span class="headerRToolIco" @click="quickClick(entry, indexE)">
								<Icon v-if="entry?.icon && !isIconfontIcon(entry.icon, entry.iconType)" :type="entry.icon" />
								<i v-else :class="quickIconClass(entry)"></i>
							</span>
							<div class="headerRPop headerRQuickTip">
								<span class="headerRQuickTipTxt">{{ entry?.title }}</span>
							</div>
						</div>
					</template>
					<div v-else class="headerRTool headerRQuick" :class="{ headerROpen: openPanel === 'quick' }">
						<span
							class="headerRToolIco"
							role="button"
							tabindex="0"
							:aria-expanded="openPanel === 'quick'"
							@click.stop="onTriggerClick('quick')"
							@keydown.enter.prevent="togglePanel('quick')"
							@keydown.space.prevent="togglePanel('quick')"
						>
							<i :class="[libIconfontClass, defaultQuickIconR]"></i>
						</span>
						<div class="headerRPop headerRQuickCard" @click.stop="closePanel">
							<div
								v-for="(entry, indexE) in props.quickEntries"
								:key="'quick' + indexE"
								class="headerRQuickCardItem"
								@click="quickClick(entry, indexE)"
							>
								<span class="headerRQuickCardIco">
									<Icon v-if="entry?.icon && !isIconfontIcon(entry.icon, entry.iconType)" :type="entry.icon" />
									<i v-else :class="quickIconClass(entry)"></i>
								</span>
								<span class="headerRQuickCardTxt">{{ entry?.title }}</span>
							</div>
						</div>
					</div>
				</template>

				<div
					class="headerRUser"
					v-if="props.showUser"
					:class="{ headerROpen: openPanel === 'user' }"
					role="button"
					tabindex="0"
					:aria-expanded="openPanel === 'user'"
					@click.stop="onTriggerClick('user')"
					@keydown.enter.prevent="togglePanel('user')"
					@keydown.space.prevent="togglePanel('user')"
				>
					<img class="headerRUserAvatar" :src="avatarSrc" alt="" />
					<span class="headerRUserName" v-if="userName">{{ userName }}</span>
					<Icon type="ios-arrow-down" :size="16" class="headerRUserArrow" />
					<div class="headerRPop headerRUserPop" :class="{ headerRUserPopMulti: hasUserMenu }" @click.stop="closePanel">
						<div class="headerRPopItem headerRLogout" @click="logout">{{ t('r.logout') }}</div>
						<slot name="userMenu"></slot>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>