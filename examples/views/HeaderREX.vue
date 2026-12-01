<script lang="ts" setup>
	import ShowReadMe from '@/components/ShowReadMe.vue'
	import { useI18n } from 'vue-i18n'

	const { t } = useI18n()

	/* 用 computed 包裹，切换语言后菜单与快捷入口文案才会跟随刷新 */
	const menu = computed(() => [
		{ id: 'home', name: t('e.headerRHome'), icon: 'md-home', path: '/headerR' },
		{ id: 'order', name: t('e.headerROrder'), icon: 'md-list', path: '/btTablePage' }
	])
	const user = { name: 'Ricky', avatar: '' }
	const msgDot = ref(true)
	const quickEntries = computed(() => [
		{ title: t('e.headerRHelp'), icon: 'icon-r-css3', url: 'https://github.com/RickyHeaven/plug-r-qw-core' },
		{ title: t('e.headerRAdmin'), icon: 'icon-r-tree2', url: 'https://github.com/RickyHeaven/plug-r-qw-core' },
		{ title: t('e.headerRDoc'), icon: 'icon-r-selectScrollMore', url: 'https://github.com/RickyHeaven/plug-r-qw-core' }
	])

	function onMenuClick(item: any, index: number) {
		console.log('menu-click', item, index)
	}
	function onMsgClick() {
		console.log('msg-click')
		msgDot.value = false
	}
	function onDownloadClick() {
		console.log('download-click')
	}
	function onQuickEntryClick(entry: any, index: number) {
		console.log('quick-entry-click', entry, index)
	}
	function onLogout() {
		console.log('logout')
	}
	function onLangChange(code: string, oldCode: string) {
		console.log('lang-change', code, oldCode)
	}
</script>
<template>
	<ShowReadMe />
	<div style="height: 100%; overflow: auto">
		<HeaderR
			system-name="HeaderR Demo"
			iconfont-class="exampleIconfont"
			:menu="menu"
			:user="user"
			:show-msg="true"
			:msg-dot="msgDot"
			:show-download="true"
			:quick-entries="quickEntries"
			@menu-click="onMenuClick"
			@msg-click="onMsgClick"
			@download-click="onDownloadClick"
			@quick-entry-click="onQuickEntryClick"
			@logout="onLogout"
			@lang-change="onLangChange"
		/>
	</div>
</template>