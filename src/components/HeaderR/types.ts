export interface MenuItemR {
	id?: string | number
	name?: string
	icon?: string
	iconType?: 'view' | 'iconfont'
	path?: string
	[k: string]: any
}

export interface QuickEntryR {
	title?: string
	icon?: string
	iconType?: 'view' | 'iconfont'
	url?: string
	[k: string]: any
}

export interface UserInfoR {
	name?: string
	userName?: string
	avatar?: string
	[k: string]: any
}