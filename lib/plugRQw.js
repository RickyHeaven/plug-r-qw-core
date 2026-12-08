var bn = Object.defineProperty;
var kn = (t, i, n) => i in t ? bn(t, i, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[i] = n;
var yt = (t, i, n) => kn(t, typeof i != "symbol" ? i + "" : i, n);
import { getCurrentInstance as Dt, defineComponent as ve, resolveComponent as re, createElementBlock as $, openBlock as w, normalizeStyle as he, normalizeClass as ye, createBlock as te, createCommentVNode as se, renderSlot as $e, ref as z, computed as W, withDirectives as be, unref as c, createElementVNode as R, createVNode as Q, toDisplayString as j, withCtx as fe, createTextVNode as Le, vShow as Ce, useSlots as wn, Comment as _n, Text as Cn, watch as Be, nextTick as Fe, onMounted as We, onBeforeUnmount as Et, Fragment as ke, renderList as _e, withKeys as at, withModifiers as Ue, resolveDirective as Ut, onUpdated as Sn, onUnmounted as ut, h as Ae, isRef as Ee, onBeforeMount as Kl, mergeModels as Vn, useModel as Tn, Teleport as Bn, mergeProps as ht, shallowRef as wt, triggerRef as Ln, createSlots as mt, toRef as xn, toValue as qt } from "vue";
import In from "deepmerge";
import { useRoute as Kt, useRouter as Vt } from "vue-router";
import { useI18n as Rn } from "vue-i18n";
import { debounce as zt, cloneDeep as we, isPlainObject as dt, isObject as On, isFunction as An, isEmpty as Ke, isNumber as It, last as Ot, isEqual as _t, isString as zl, first as Qt, find as Zt, indexOf as bl, findIndex as At, remove as Pn } from "lodash-es";
import Bt from "sweetalert";
import { Tooltip as Mn, Modal as st, Button as Xt, TableColumnConfig as $n, Radio as Fn, Input as Nn, Message as kl, Icon as Dn } from "view-ui-plus";
import En from "popper.js";
import el from "axios";
import Jt from "@amap/amap-jsapi-loader";
import Un from "ar-cascader";
import { Toolbar as Kn, Editor as zn } from "@wangeditor/editor-for-vue";
import vt from "moment";
import { Boot as Gn } from "@wangeditor/editor";
import Hn from "vue-json-viewer";
const Gl = {
  r: {
    locale: "zh-CN",
    testMsg: "测试国际化",
    confirm: "确定",
    save: "保存",
    cancel: "取消",
    clear: "清空",
    info: {
      title: "提示",
      text: "确定执行该操作？"
    },
    http: {
      403: "登录状态失效,请重新登录！",
      409: "该账号已在其他地方登录,点击确定退出。"
    },
    pSelect: "请选择",
    pInput: "请输入",
    selectDate: "选择日期",
    selectTime: "选择时间",
    search: "搜索",
    level: {
      1: "一级",
      2: "二级",
      3: "三级"
    },
    unknown: "未知",
    title: "标题",
    required: "该项为必填",
    back: "返回",
    button: "按钮",
    check: "查询",
    adSearch: "高级查询",
    all: "全选",
    tabSetting: " 列表显示设置",
    delete: "删除",
    fView: "全屏预览",
    download: "点击下载",
    file: "文件",
    selectFile: "选择文件",
    notImg: "文件不是图片，不可预览",
    wrongFileType: "文件类型不被允许",
    supportType: "支持类型：",
    none: "无",
    fileIsBig: "文件过大",
    supportSize: "支持最大：",
    uploadError: "上传出错",
    uploadFail: "上传失败",
    uploadLength: "最多可上传{0}个文件",
    closePreview: "关闭预览",
    fullImg: "该文件不支持图片形式预览",
    preview: "预览",
    searchFor: "当前搜索：",
    noMore: "没有更多数据了",
    optionLabel: "选项",
    getDataError: "拉取数据出错",
    add: "添加",
    remove: "移除",
    addAll: "全部添加",
    removeAll: "全部移除",
    added: "已添加",
    notAdded: "未添加",
    success: "成功",
    failed: "失败",
    error: "出错",
    pageNotFound: "页面没找到",
    notFoundMsg: "您访问的页面不存在，点击下面按钮返回上一个页面。",
    hideMenu: "隐藏菜单",
    showMenu: "显示菜单",
    print: "打印",
    close: "关闭",
    help: "帮助",
    language: "语言",
    messages: "消息",
    logout: "退出登录",
    printGuide: {
      1: "鼠标停留在表头列右边框，出现拖动图标，按下鼠标拖动可设置列宽。",
      2: "点击“列表显示设置”，可选择需要打印的列，选择完需点击“确定”按钮。",
      3: "页面有A4灰色参考线，将打印内容右边缘调至参考线区间，打印机默认设置时可将表格内容铺满A4纸，表格越宽字体将越小。",
      4: "将此页面地址复制到浏览器地址栏，打开的页面将不可用。",
      5: "未到此线内容将无法铺满纸张",
      6: "超过此线打印内容将不完整",
      7: "A4 纵向参考线",
      8: "A4 横向参考线",
      9: "复制的页面无法使用该打印功能。",
      10: "鼠标停留在打印内容顶部矩形条右边框，出现拖动图标，按下鼠标拖动可设置打印内容宽度。"
    },
    page: "条/页",
    total: "共",
    items: "条",
    notSave: "您未保存，是否保存？",
    last: "上一张",
    next: "下一张"
  }
}, Wn = /(%|){([0-9a-zA-Z_]+)}/g;
function jn() {
  function t(n, e) {
    return Object.prototype.hasOwnProperty.call(n, e);
  }
  function i(n, ...e) {
    let l;
    return e.length === 1 && typeof e[0] == "object" && (l = e[0]), (!l || !l.hasOwnProperty) && (l = {}), n === void 0 ? "" : n.replace(Wn, (r, o, f, u) => {
      let h;
      return n[u - 1] === "{" && n[u + r.length] === "}" ? f : (h = t(l, f) ? l[f] : null, h ?? "");
    });
  }
  return i;
}
const qn = jn();
let Pt = Gl;
const Xn = {
  zh: Gl
};
let wl, _l = {}, ze, Yt = !1, Jn = function(t, i) {
  if (typeof this == "object" && Reflect.has(this, "$t"))
    return this.$t(t, i);
  if (ze && ze.global)
    return ze.global.t(t, i);
  if (ze && ze.locale) {
    if (!_l[ze.locale] || wl != ze.locale) {
      _l[ze.locale] = !0;
      let n = ze.getLocaleMessage(ze.locale) || {}, e = In(Xn[ze.locale], n, { clone: !0 });
      Pt = e, ze.setLocaleMessage(ze.locale, e), wl = ze.locale;
    }
    return ze.hlang(t, i);
  }
};
const lt = function(t, i) {
  if (Yt)
    return "";
  let n = Jn.apply(this, [t, i]);
  if (n != null)
    return n;
  const e = t.split(".");
  let l = Pt;
  for (let r = 0, o = e.length; r < o; r++) {
    const f = e[r];
    if (n = l[f], r === o - 1) {
      Yt = !0;
      try {
        return qn(n, i);
      } finally {
        Yt = !1;
      }
    }
    if (!n)
      return "";
    l = n;
  }
  return "";
}, Yn = function(t) {
  Pt = t || Pt;
}, Qn = function(t) {
  ze = t;
}, Mt = {
  use: Yn,
  t: lt,
  i18n: Qn
};
function M(t, i) {
  var e, l, r;
  const n = (r = (l = (e = Dt()) == null ? void 0 : e.appContext) == null ? void 0 : l.config) == null ? void 0 : r.globalProperties;
  return lt.apply(n, [t, i]);
}
const Hl = /* @__PURE__ */ ve({
  __name: "HeaderBt",
  props: {
    icon: {},
    withIcon: { type: Boolean, default: !1 },
    iconSize: { default: 18 },
    color: { default: "inherit" },
    borderColor: { default: "#fff" },
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["click"],
  setup(t, { emit: i }) {
    const n = t, e = i;
    function l() {
      n.disabled || e("click");
    }
    return (r, o) => {
      const f = re("Icon");
      return w(), $("div", {
        class: ye({ headerBtCTM: !0, withIconCTM: n.icon || n.withIcon, disabled: n.disabled }),
        style: he({ color: n.color, borderLeftColor: n.borderColor }),
        onClick: l
      }, [
        n.icon ? (w(), te(f, {
          key: 0,
          size: n.iconSize,
          type: n.icon
        }, null, 8, ["size", "type"])) : se("", !0),
        $e(r.$slots, "default")
      ], 6);
    };
  }
});
function Re() {
  var n, e;
  const t = (n = Dt()) == null ? void 0 : n.appContext;
  return ((e = t == null ? void 0 : t.config) == null ? void 0 : e.globalProperties) || {};
}
const Zn = { class: "headerTxtAM" }, ea = { class: "contentAM" }, ta = /* @__PURE__ */ ve({
  __name: "FullPop",
  props: {
    title: {},
    headerColor: {},
    headerBg: {},
    headerFontSize: { default: () => {
      var t;
      return (t = Re()) == null ? void 0 : t.fontSizeBase;
    } },
    zIndex: { default: 1e3 }
  },
  emits: ["on-open", "on-close"],
  setup(t, { expose: i, emit: n }) {
    const e = t, l = n;
    let r = z(!1);
    const o = W(() => typeof e.headerFontSize == "number" ? e.headerFontSize + "px" : e.headerFontSize), f = W(() => ({ zIndex: e.zIndex }));
    function u() {
      r.value = !0, l("on-open");
    }
    function h(p) {
      r.value = !1, l("on-close", p === !0);
    }
    return i({
      open: u,
      close: h
    }), (p, m) => be((w(), $("div", {
      class: "fullScreenPopBoxAM",
      style: he(c(f))
    }, [
      R("div", {
        class: "headerAM",
        style: he({ color: e.headerColor, backgroundColor: e.headerBg, fontSize: c(o) })
      }, [
        R("span", Zn, j(p.title || c(M)("r.title")), 1),
        Q(Hl, {
          icon: "md-return-left",
          onClick: h
        }, {
          default: fe(() => [
            Le(j(c(M)("r.back")), 1)
          ]),
          _: 1
        })
      ], 4),
      R("div", ea, [
        $e(p.$slots, "default")
      ])
    ], 4)), [
      [Ce, c(r)]
    ]);
  }
}), la = {
  key: 0,
  class: "headerRBgSheen"
}, na = {
  key: 0,
  class: "headerRBrandTxt"
}, aa = {
  key: 1,
  class: "headerRMenus"
}, oa = ["onClick"], ia = ["aria-expanded"], sa = { class: "headerRMenuPopList" }, ra = ["onClick"], ua = ["aria-expanded"], da = { class: "headerRLangTxt" }, ca = ["onClick"], fa = {
  key: 2,
  class: "headerRSlot"
}, pa = {
  key: 3,
  class: "headerRTool"
}, ma = ["title"], ha = { class: "iconfont-r icon-r-xiaoxi" }, ya = {
  key: 0,
  class: "headerRMsgDot"
}, va = {
  key: 4,
  class: "headerRTool"
}, ga = ["title"], ba = ["onClick"], ka = { class: "headerRPop headerRQuickTip" }, wa = { class: "headerRQuickTipTxt" }, _a = ["aria-expanded"], Ca = ["onClick"], Sa = { class: "headerRQuickCardIco" }, Va = { class: "headerRQuickCardTxt" }, Ta = ["aria-expanded"], Ba = ["src"], La = {
  key: 0,
  class: "headerRUserName"
}, xa = "https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png", Cl = "icon-r-caidanxuanxiang", Sl = "iconfont-r", Ia = ".headerRPop, .headerRLangCur, .headerRUser, .headerRQuick, .headerRMenu", Ra = /* @__PURE__ */ ve({
  __name: "HeaderR",
  props: {
    systemName: { default: "" },
    menu: { default: () => [] },
    activeIndex: {},
    user: { default: () => ({}) },
    height: { default: 64 },
    bgColor: { default: "" },
    textColor: { default: "#fff" },
    zIndex: { default: 100 },
    showUser: { type: Boolean, default: !0 },
    showLang: { type: Boolean, default: !0 },
    showMsg: { type: Boolean, default: !1 },
    msgDot: { type: Boolean, default: !1 },
    showDownload: { type: Boolean, default: !1 },
    quickEntries: { default: () => [] },
    defaultAvatar: { default: xa },
    localeLabels: { default: () => ({}) },
    iconfontClass: { default: "iconfont" },
    iconfontPrefix: { default: "icon-" }
  },
  emits: ["menu-click", "msg-click", "download-click", "quick-entry-click", "logout", "lang-change"],
  setup(t, { emit: i }) {
    const n = t, e = i;
    let l = null, r = null;
    try {
      l = Kt(), r = Vt();
    } catch {
      l = null, r = null;
    }
    let o = null;
    try {
      o = Rn();
    } catch {
      o = null;
    }
    const f = {
      zh: "中文",
      "zh-CN": "中文",
      "zh-TW": "繁體中文",
      en: "English",
      "en-US": "English",
      ru: "Русский",
      "ru-RU": "Русский",
      ja: "日本語",
      "ja-JP": "日本語",
      ko: "한국어",
      "ko-KR": "한국어"
    }, u = W(() => {
      const S = o == null ? void 0 : o.availableLocales;
      return Array.isArray(S) ? S : [];
    }), h = W(() => {
      const S = o == null ? void 0 : o.locale;
      return S && typeof S == "object" && "value" in S ? S.value : typeof S == "string" ? S : "";
    }), p = W(() => n.showLang && u.value.length > 1), m = W(() => typeof n.height == "number" ? n.height + "px" : n.height), s = W(() => n.bgColor ? { backgroundColor: n.bgColor, backgroundImage: "none" } : {}), y = W(() => {
      var S;
      return ((S = n.user) == null ? void 0 : S.avatar) || n.defaultAvatar;
    }), g = W(() => {
      var S, T;
      return ((S = n.user) == null ? void 0 : S.name) || ((T = n.user) == null ? void 0 : T.userName) || "";
    }), _ = wn(), I = W(() => {
      var T;
      return (((T = _.userMenu) == null ? void 0 : T.call(_)) || []).some((ne) => ne.type !== _n && ne.type !== Cn);
    }), C = W(() => {
      if (typeof n.activeIndex == "number")
        return n.activeIndex;
      const S = (l == null ? void 0 : l.path) || "";
      if (!S)
        return -1;
      let T = -1, ne = -1;
      return (n.menu || []).forEach((P, ce) => {
        const ae = P == null ? void 0 : P.path;
        if (!ae)
          return;
        (ae === "/" ? S === "/" : S === ae || S.startsWith(ae.endsWith("/") ? ae : ae + "/")) && ae.length > ne && (T = ce, ne = ae.length);
      }), T;
    });
    function L(S) {
      var T;
      return ((T = n.localeLabels) == null ? void 0 : T[S]) || f[S] || S;
    }
    function K(S, T) {
      return T === "iconfont" ? !0 : T === "view" ? !1 : !!n.iconfontPrefix && !!S && S.startsWith(n.iconfontPrefix);
    }
    function B(S) {
      const T = S || "";
      return T.startsWith(n.iconfontPrefix) ? T : n.iconfontPrefix + T;
    }
    function D(S) {
      return S != null && S.icon ? [n.iconfontClass, B(S.icon)] : [Sl, Cl];
    }
    let A = h.value;
    function U(S) {
      if (!S || S === A)
        return;
      const T = A;
      A = S, e("lang-change", S, T);
    }
    function v(S) {
      if (!o)
        return;
      const T = o.locale;
      T && typeof T == "object" && "value" in T ? T.value = S : o.locale = S, U(h.value || S);
    }
    Be(h, (S) => U(S));
    function N(S, T) {
      if (e("menu-click", S, T), S != null && S.path && r) {
        const ne = r.push(S.path);
        ne && typeof ne.catch == "function" && ne.catch(() => {
        });
      }
    }
    function O(S, T) {
      e("quick-entry-click", S, T), S != null && S.url && window.open(S.url, "_blank", "noopener,noreferrer");
    }
    function ee() {
      e("logout");
    }
    const G = z(null), k = z(""), J = typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia("(hover: hover)").matches : !0;
    function E(S) {
      k.value = k.value === S ? "" : S;
    }
    function q(S) {
      J || E(S);
    }
    function b() {
      k.value = "";
    }
    function x(S) {
      if (!k.value)
        return;
      const T = S.target, ne = G.value, P = !!T && !!ne && ne.contains(T), ce = !!T && typeof T.closest == "function" && !!T.closest(Ia);
      P && ce || b();
    }
    function X(S) {
      S.key === "Escape" && k.value && b();
    }
    const H = z(null), oe = z(null), me = z(null), ge = z(null), xe = z(null), Se = z(!1);
    let Te = null, le = 0;
    function Ve() {
      if (typeof window > "u")
        return;
      const S = G.value, T = H.value, ne = me.value, P = ge.value;
      if (!S || !T || !ne || !P || !(n.menu || []).length) {
        Se.value = !1;
        return;
      }
      const ce = oe.value;
      let ae = S.clientWidth;
      if (ce) {
        const qe = window.getComputedStyle(ce);
        ae = ce.clientWidth - (parseFloat(qe.paddingLeft) || 0) - (parseFloat(qe.paddingRight) || 0);
      }
      const ue = xe.value ? xe.value.getBoundingClientRect().width : 0, Oe = ne.getBoundingClientRect().width - ue, Ye = ae - T.getBoundingClientRect().width - Oe - 16, nt = P.getBoundingClientRect().width;
      !Se.value && nt + 8 > Ye ? Se.value = !0 : Se.value && nt < Ye - 8 && (Se.value = !1, k.value === "menu" && (k.value = ""));
    }
    function Ne() {
      le && cancelAnimationFrame(le), le = requestAnimationFrame(() => {
        le = 0, Ve();
      });
    }
    function je() {
      typeof ResizeObserver > "u" || (Te == null || Te.disconnect(), Te = new ResizeObserver(Ne), [
        G.value,
        oe.value,
        H.value,
        me.value,
        ge.value,
        xe.value
      ].forEach((S) => {
        S && (Te == null || Te.observe(S));
      }));
    }
    return Be(
      () => n.menu,
      () => Fe(() => {
        je(), Ve();
      })
    ), We(() => {
      document.addEventListener("pointerdown", x), document.addEventListener("keydown", X), Fe(() => {
        je(), Ve();
      });
    }), Et(() => {
      document.removeEventListener("pointerdown", x), document.removeEventListener("keydown", X), Te == null || Te.disconnect(), Te = null, le && (cancelAnimationFrame(le), le = 0);
    }), (S, T) => {
      const ne = re("Icon");
      return w(), $("div", {
        class: "headerR",
        ref_key: "headerRoot",
        ref: G,
        style: he({ height: c(m), color: n.textColor, zIndex: n.zIndex })
      }, [
        $e(S.$slots, "background", {}, () => [
          R("div", {
            class: ye(["headerRBg", { headerRBgSolid: !!n.bgColor }]),
            style: he(c(s))
          }, [
            n.bgColor ? se("", !0) : (w(), $("span", la))
          ], 6)
        ]),
        R("div", {
          class: "headerRBody",
          ref_key: "bodyRef",
          ref: oe
        }, [
          R("div", {
            class: "headerRBrand",
            ref_key: "brandRef",
            ref: H
          }, [
            $e(S.$slots, "logo", {}, () => [
              T[14] || (T[14] = R("i", { class: "iconfont-r icon-r-letter-R headerRLogo" }, null, -1))
            ]),
            n.systemName ? (w(), $("span", na, j(n.systemName), 1)) : se("", !0)
          ], 512),
          (n.menu || []).length ? (w(), $("ul", {
            key: 0,
            class: "headerRMenus headerRMenusMeasure",
            "aria-hidden": "true",
            ref_key: "menuMeasureRef",
            ref: ge
          }, [
            (w(!0), $(ke, null, _e(n.menu, (P, ce) => (w(), $("li", {
              key: "measure" + ce,
              class: "headerRMenuItem"
            }, [
              P != null && P.icon && K(P.icon, P.iconType) ? (w(), $("i", {
                key: 0,
                class: ye([[n.iconfontClass, B(P.icon)], "headerRMenuIco"])
              }, null, 2)) : P != null && P.icon ? (w(), te(ne, {
                key: 1,
                type: P.icon,
                class: "headerRMenuIco"
              }, null, 8, ["type"])) : se("", !0),
              R("span", null, j(P == null ? void 0 : P.name), 1)
            ]))), 128))
          ], 512)) : se("", !0),
          !c(Se) && (n.menu || []).length ? (w(), $("ul", aa, [
            (w(!0), $(ke, null, _e(n.menu, (P, ce) => (w(), $("li", {
              key: (P == null ? void 0 : P.id) ?? (P == null ? void 0 : P.path) ?? ce,
              class: ye(["headerRMenuItem", { active: ce === c(C) }]),
              onClick: (ae) => N(P, ce)
            }, [
              P != null && P.icon && K(P.icon, P.iconType) ? (w(), $("i", {
                key: 0,
                class: ye([[n.iconfontClass, B(P.icon)], "headerRMenuIco"])
              }, null, 2)) : P != null && P.icon ? (w(), te(ne, {
                key: 1,
                type: P.icon,
                class: "headerRMenuIco"
              }, null, 8, ["type"])) : se("", !0),
              R("span", null, j(P == null ? void 0 : P.name), 1)
            ], 10, oa))), 128))
          ])) : se("", !0),
          R("div", {
            class: "headerRTools",
            ref_key: "toolsRef",
            ref: me
          }, [
            c(Se) && (n.menu || []).length ? (w(), $("div", {
              key: 0,
              class: ye(["headerRTool headerRMenu", { headerROpen: c(k) === "menu" }]),
              ref_key: "menuTriggerRef",
              ref: xe
            }, [
              R("span", {
                class: "headerRToolIco",
                role: "button",
                tabindex: "0",
                "aria-expanded": c(k) === "menu",
                onClick: T[0] || (T[0] = Ue((P) => q("menu"), ["stop"])),
                onKeydown: [
                  T[1] || (T[1] = at(Ue((P) => E("menu"), ["prevent"]), ["enter"])),
                  T[2] || (T[2] = at(Ue((P) => E("menu"), ["prevent"]), ["space"]))
                ]
              }, [
                Q(ne, {
                  type: "md-menu",
                  size: 22
                })
              ], 40, ia),
              R("div", {
                class: "headerRPop headerRMenuPop",
                onClick: Ue(b, ["stop"])
              }, [
                R("div", sa, [
                  (w(!0), $(ke, null, _e(n.menu, (P, ce) => (w(), $("div", {
                    key: (P == null ? void 0 : P.id) ?? (P == null ? void 0 : P.path) ?? ce,
                    class: ye(["headerRPopItem headerRMenuPopItem", { active: ce === c(C) }]),
                    onClick: (ae) => N(P, ce)
                  }, [
                    P != null && P.icon && K(P.icon, P.iconType) ? (w(), $("i", {
                      key: 0,
                      class: ye([[n.iconfontClass, B(P.icon)], "headerRMenuPopIco"])
                    }, null, 2)) : P != null && P.icon ? (w(), te(ne, {
                      key: 1,
                      type: P.icon,
                      class: "headerRMenuPopIco"
                    }, null, 8, ["type"])) : se("", !0),
                    R("span", null, j(P == null ? void 0 : P.name), 1)
                  ], 10, ra))), 128))
                ])
              ])
            ], 2)) : se("", !0),
            c(p) ? (w(), $("div", {
              key: 1,
              class: ye(["headerRTool headerRLang", { headerROpen: c(k) === "lang" }])
            }, [
              R("div", {
                class: "headerRLangCur",
                role: "button",
                tabindex: "0",
                "aria-expanded": c(k) === "lang",
                onClick: T[3] || (T[3] = Ue((P) => q("lang"), ["stop"])),
                onKeydown: [
                  T[4] || (T[4] = at(Ue((P) => E("lang"), ["prevent"]), ["enter"])),
                  T[5] || (T[5] = at(Ue((P) => E("lang"), ["prevent"]), ["space"]))
                ]
              }, [
                R("span", da, j(L(c(h))), 1),
                Q(ne, {
                  type: "ios-arrow-down",
                  size: 14,
                  class: "headerRLangArrow"
                })
              ], 40, ua),
              R("div", {
                class: "headerRPop headerRLangPop",
                onClick: Ue(b, ["stop"])
              }, [
                (w(!0), $(ke, null, _e(c(u), (P) => (w(), $("div", {
                  key: P,
                  class: ye(["headerRPopItem", { active: P === c(h) }]),
                  onClick: (ce) => v(P)
                }, j(L(P)), 11, ca))), 128))
              ])
            ], 2)) : se("", !0),
            S.$slots.tools ? (w(), $("div", fa, [
              $e(S.$slots, "tools")
            ])) : se("", !0),
            n.showMsg ? (w(), $("div", pa, [
              R("span", {
                class: "headerRToolIco headerRMsgIco",
                title: c(M)("r.messages"),
                onClick: T[6] || (T[6] = (P) => e("msg-click"))
              }, [
                R("i", ha, [
                  n.msgDot ? (w(), $("span", ya)) : se("", !0)
                ])
              ], 8, ma)
            ])) : se("", !0),
            n.showDownload ? (w(), $("div", va, [
              R("span", {
                class: "headerRToolIco",
                title: c(M)("r.download"),
                onClick: T[7] || (T[7] = (P) => e("download-click"))
              }, T[15] || (T[15] = [
                R("i", { class: "iconfont-r icon-r-xiazai" }, null, -1)
              ]), 8, ga)
            ])) : se("", !0),
            (n.quickEntries || []).length ? (w(), $(ke, { key: 5 }, [
              n.quickEntries.length <= 2 ? (w(!0), $(ke, { key: 0 }, _e(n.quickEntries, (P, ce) => (w(), $("div", {
                key: "quick" + ce,
                class: "headerRTool headerRQuick"
              }, [
                R("span", {
                  class: "headerRToolIco",
                  onClick: (ae) => O(P, ce)
                }, [
                  P != null && P.icon && !K(P.icon, P.iconType) ? (w(), te(ne, {
                    key: 0,
                    type: P.icon
                  }, null, 8, ["type"])) : (w(), $("i", {
                    key: 1,
                    class: ye(D(P))
                  }, null, 2))
                ], 8, ba),
                R("div", ka, [
                  R("span", wa, j(P == null ? void 0 : P.title), 1)
                ])
              ]))), 128)) : (w(), $("div", {
                key: 1,
                class: ye(["headerRTool headerRQuick", { headerROpen: c(k) === "quick" }])
              }, [
                R("span", {
                  class: "headerRToolIco",
                  role: "button",
                  tabindex: "0",
                  "aria-expanded": c(k) === "quick",
                  onClick: T[8] || (T[8] = Ue((P) => q("quick"), ["stop"])),
                  onKeydown: [
                    T[9] || (T[9] = at(Ue((P) => E("quick"), ["prevent"]), ["enter"])),
                    T[10] || (T[10] = at(Ue((P) => E("quick"), ["prevent"]), ["space"]))
                  ]
                }, [
                  R("i", {
                    class: ye([Sl, Cl])
                  }, null, 2)
                ], 40, _a),
                R("div", {
                  class: "headerRPop headerRQuickCard",
                  onClick: Ue(b, ["stop"])
                }, [
                  (w(!0), $(ke, null, _e(n.quickEntries, (P, ce) => (w(), $("div", {
                    key: "quick" + ce,
                    class: "headerRQuickCardItem",
                    onClick: (ae) => O(P, ce)
                  }, [
                    R("span", Sa, [
                      P != null && P.icon && !K(P.icon, P.iconType) ? (w(), te(ne, {
                        key: 0,
                        type: P.icon
                      }, null, 8, ["type"])) : (w(), $("i", {
                        key: 1,
                        class: ye(D(P))
                      }, null, 2))
                    ]),
                    R("span", Va, j(P == null ? void 0 : P.title), 1)
                  ], 8, Ca))), 128))
                ])
              ], 2))
            ], 64)) : se("", !0),
            n.showUser ? (w(), $("div", {
              key: 6,
              class: ye(["headerRUser", { headerROpen: c(k) === "user" }]),
              role: "button",
              tabindex: "0",
              "aria-expanded": c(k) === "user",
              onClick: T[11] || (T[11] = Ue((P) => q("user"), ["stop"])),
              onKeydown: [
                T[12] || (T[12] = at(Ue((P) => E("user"), ["prevent"]), ["enter"])),
                T[13] || (T[13] = at(Ue((P) => E("user"), ["prevent"]), ["space"]))
              ]
            }, [
              R("img", {
                class: "headerRUserAvatar",
                src: c(y),
                alt: ""
              }, null, 8, Ba),
              c(g) ? (w(), $("span", La, j(c(g)), 1)) : se("", !0),
              Q(ne, {
                type: "ios-arrow-down",
                size: 16,
                class: "headerRUserArrow"
              }),
              R("div", {
                class: ye(["headerRPop headerRUserPop", { headerRUserPopMulti: c(I) }]),
                onClick: Ue(b, ["stop"])
              }, [
                R("div", {
                  class: "headerRPopItem headerRLogout",
                  onClick: ee
                }, j(c(M)("r.logout")), 1),
                $e(S.$slots, "userMenu")
              ], 2)
            ], 42, Ta)) : se("", !0)
          ], 512)
        ], 512)
      ], 4);
    };
  }
}), Oa = { class: "msg" }, Aa = /* @__PURE__ */ ve({
  __name: "Hello",
  setup(t) {
    let i = z("Greetings from Ricky.");
    return (n, e) => (w(), $("span", Oa, j(c(i)), 1));
  }
}), tl = /* @__PURE__ */ ve({
  __name: "IconTxtBtn",
  props: {
    name: {},
    icon: { default: "md-download" },
    size: { default: () => Re().iconTxtBtnIconSize },
    disabled: { type: Boolean, default: !1 },
    has: { default: "" }
  },
  emits: ["click"],
  setup(t, { emit: i }) {
    const n = t, e = i, l = W(() => {
      var o;
      return Math.floor(n.size / 17 * ((o = Re()) == null ? void 0 : o.fontSizeBase)) + "px";
    });
    function r(o) {
      n.disabled || e("click", o);
    }
    return (o, f) => {
      const u = re("Icon"), h = Ut("has");
      return be((w(), $("div", {
        class: ye(["tabTopBtnsT", { disabled: n.disabled }]),
        onClick: r,
        style: he({ "font-size": c(l) })
      }, [
        Q(u, {
          type: n.icon,
          size: n.size
        }, null, 8, ["type", "size"]),
        Le(" " + j(n.name || c(M)("r.button")), 1)
      ], 6)), [
        [h, o.has]
      ]);
    };
  }
}), Pa = { class: "c404K" }, Ma = { class: "ct404" }, $a = { class: "p404" }, Fa = /* @__PURE__ */ ve({
  __name: "Page404",
  setup(t) {
    const n = Dt().appContext.config.globalProperties.$router;
    function e() {
      n.go(-1);
    }
    return (l, r) => {
      const o = re("Button");
      return w(), $("div", Pa, [
        r[0] || (r[0] = R("div", { class: "t404" }, "404", -1)),
        R("div", Ma, "UH OH! " + j(c(M)("r.pageNotFound")), 1),
        R("div", $a, j(c(M)("r.notFoundMsg")), 1),
        Q(o, {
          class: "bt404",
          onClick: e
        }, {
          default: fe(() => [
            Le(j(c(M)("r.back")), 1)
          ]),
          _: 1
        })
      ]);
    };
  }
});
function Ge(t, i, n, e = !0) {
  const l = (...r) => lt.apply(this, r);
  return new Promise((r, o) => {
    if (typeof t == "object" && !Array.isArray(t)) {
      let f = l("r.confirm"), u = l("r.cancel"), h = !1, p = "swalConfirmBt", m = "swalCancelBt";
      const s = /^HTML.*Element$/;
      t.type && (t.icon = t.type) && delete t.type, t.content && (t.text = t.content) && delete t.content, t.className = t.className || "swalBoxX";
      let y = "";
      t.text && s.test(Z(t.text)) ? y = "content" : t.text && Z(t.text) === "String" && (y = "text"), t.buttons && (typeof t.buttons == "object" && !Array.isArray(t.buttons) ? t.buttons.cancel && (t.buttons.cancel.text && (u = t.buttons.cancel.text) && (h = !0), t.buttons.cancel.className && (m = t.buttons.cancel.className), t.buttons.confirm.text && (f = t.buttons.confirm.text), t.buttons.confirm.className && (p = t.buttons.confirm.className)) : Array.isArray(t.buttons) && (t.buttons[0] && (u = t.buttons[0], h = !0), t.buttons[1] && (f = t.buttons[1]))), Bt({
        title: t.title,
        icon: t.icon,
        className: t.className,
        [y]: t.text,
        buttons: {
          confirm: {
            text: f,
            value: !0,
            visible: !0,
            className: p
          },
          cancel: {
            text: u,
            value: null,
            visible: h,
            className: m
          }
        },
        closeOnClickOutside: t.closeOnClickOutside ?? !0
      }).then((g) => {
        g && typeof t.onOk == "function" && t.onOk(), r(g);
      }).catch((g) => {
        o(g);
      });
    } else if (typeof t == "string") {
      let f = "";
      if (i)
        switch (typeof i) {
          case "string":
            f = "text";
            break;
          case "object":
            f = "content";
            break;
        }
      Bt({
        title: t,
        [f]: i || "",
        icon: n || "",
        className: "swalBoxX",
        closeOnClickOutside: e,
        buttons: {
          confirm: {
            text: l("r.confirm"),
            value: !0,
            visible: !0,
            className: "swalConfirmBt",
            closeModal: !0
          }
        }
      }).then((u) => {
        r(u);
      }).catch((u) => {
        o(u);
      });
    } else if (typeof t == "boolean")
      !t && Bt.close && Bt.close();
    else
      throw new TypeError("swal第一个参数类型有误，仅支持Object/String/false");
  });
}
const Na = { class: "tableTooltip" }, Da = /* @__PURE__ */ ve({
  __name: "TableTooltip",
  props: {
    content: { type: [String, Number, Boolean, null] }
  },
  setup(t) {
    const i = t, n = z(), e = z(), l = z(!0);
    let r = null;
    const o = z(200);
    function f() {
      const u = l.value ? n.value : e.value;
      if (!u)
        return;
      let h = document.createRange();
      h.setStart(u, 0), h.setEnd(u, u.childNodes.length);
      const p = h.getBoundingClientRect().width;
      o.value = u.offsetWidth * 2, l.value = p < u.offsetWidth, h = null;
    }
    return We(() => {
      f(), r = zt(() => {
        Fe(function() {
          f();
        });
      }, 200), window.addEventListener("resize", r);
    }), Sn(f), ut(() => {
      r == null || r.cancel(), window.removeEventListener("resize", r);
    }), (u, h) => (w(), $("div", Na, [
      c(l) ? (w(), $("span", {
        key: 0,
        ref_key: "spanRef",
        ref: n,
        class: "contentText"
      }, j(i.content), 513)) : (w(), te(c(Mn), {
        key: 1,
        content: typeof i.content == "boolean" ? String(i.content) : i.content ?? "",
        "max-width": c(o),
        transfer: ""
      }, {
        default: fe(() => [
          R("span", {
            ref_key: "contentRef",
            ref: e,
            class: "contentText"
          }, j(i.content), 513)
        ]),
        _: 1
      }, 8, ["content", "max-width"]))
    ]));
  }
});
let ft = 0, it = null;
function ll() {
  if (!it) {
    it = document.createElement("div"), it.setAttribute("class", "spinModal"), it.innerHTML = '<div class="loader"><svg class="circular" viewBox="25 25 50 50"><circle class="path" cx="50" cy="50" r="20" fill="none" stroke-width="5" stroke-miterlimit="10" /></svg></div>';
    const t = document.getElementsByTagName("body")[0];
    t ? t.append(it) : document.readyState === "loading" && document.addEventListener("DOMContentLoaded", () => {
      var i;
      (i = document.getElementsByTagName("body")[0]) == null || i.append(it);
    });
  }
  return it;
}
typeof document < "u" && (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => {
  ll();
}) : ll());
function Vl(t) {
  const i = it || ll();
  t ? i.classList.add("show") : i.classList.remove("show");
}
function $t(t) {
  let i = ft;
  t ? ft++ : ft > 0 && ft--, i !== ft && (ft === 0 ? Vl(!1) : i === 0 && Vl(!0));
}
const nl = typeof window < "u";
function et(t, i, n) {
  Ee(t[i]) ? t[i].value = n : t[i] = n;
}
function Z(t) {
  return Object.prototype.toString.call(t).replace(/\[object |]/g, "");
}
function Ea(t) {
  return { style: { display: fl(t) ? "unset" : "none" } };
}
function Wl(t) {
  return t.replace(/([A-Z])/g, "_$1").toLowerCase();
}
function jl(t) {
  const i = we(t);
  let n = Z(i);
  if (n === "Object") {
    for (let e in i)
      if (i.hasOwnProperty(e)) {
        let l = Z(i[e]);
        l === "String" ? i[e] = i[e].trim() : (l === "Object" || l === "Array") && Ft(i[e]);
      }
  } else if (n === "Array")
    for (let e = 0, l = i.length; e < l; e++) {
      let r = Z(i[e]);
      r === "String" ? i[e] = i[e].trim() : (r === "Array" || r === "Object") && Ft(i[e]);
    }
  return i;
}
function Ft(t) {
  let i = Z(t);
  if (i === "Object") {
    for (let n in t)
      if (t.hasOwnProperty(n)) {
        let e = Z(t[n]);
        e === "String" ? t[n] = t[n].trim() : (e === "Object" || e === "Array") && Ft(t[n]);
      }
  } else if (i === "Array")
    for (let n = 0, e = t.length; n < e; n++) {
      let l = Z(t[n]);
      l === "String" ? t[n] = t[n].trim() : (l === "Array" || l === "Object") && Ft(t[n]);
    }
}
function al(t, i = []) {
  if (Z(t) === "Array")
    return t.forEach((n, e) => {
      switch (Z(n)) {
        case "Array":
        case "Object":
          al(n);
          break;
        default:
          t[e] = null;
      }
    }), t;
  if (Z(t) === "Object") {
    for (let n in t)
      if (t.hasOwnProperty(n)) {
        let e = !0;
        for (let l of i)
          if (l === n) {
            e = !1;
            break;
          }
        if (e)
          switch (Z(t[n])) {
            case "Array":
            case "Object":
              al(t[n]);
              break;
            default:
              t[n] = null;
          }
      }
    return t;
  } else
    return t;
}
const Ua = {
  headers: {
    "Content-Type": "multipart/form-data"
  }
};
function Ka(t) {
  let i = new FormData();
  for (let n in t)
    t.hasOwnProperty(n) && t[n] !== null && i.append(n, t[n]);
  return i;
}
function Rt(t, i, n = !1) {
  if (!t || !i)
    return !1;
  let e, l = "notFoundC", r = function(o, f) {
    if (Array.isArray(o)) {
      if (Z(f) === "Function" && f(o))
        return l = o, [];
      for (let u of o) {
        if (l !== "notFoundC")
          break;
        if (Z(f) === "Function" && f(u) || u === f)
          return l = u, [o.indexOf(u)];
        if (Z(u) === "Array" || Z(u) === "Object") {
          let h = r(u, f);
          if (h !== void 0)
            return [o.indexOf(u), ...h];
        }
      }
    } else if (Z(o) === "Object") {
      if (Z(f) === "Function" && f(o))
        return l = o, [];
      for (let u in o) {
        if (l !== "notFoundC")
          break;
        if (o.hasOwnProperty(u)) {
          if (Z(f) === "Function" && f(u) || o[u] === f)
            return l = o[u], [u];
          if (Z(o[u]) === "Object" || Z(o[u]) === "Array") {
            let h = r(o[u], f);
            if (h !== void 0)
              return [u, ...h];
          }
        }
      }
    }
  };
  return e = r(t, i), n ? e || !1 : l === "notFoundC" ? !1 : l;
}
function za(t, i) {
  for (let n = 0, e = i.length; n < e; n++)
    if (t === i[n])
      return !0;
  return !1;
}
function Ga(t, i = 2) {
  let n = new RegExp(`(^-?\\d+\\.\\d{${i}})(\\d+$)`), e = t && String(t) || "";
  return n.test(e) ? Number(e.replace(n, "$1")) : t;
}
let Qe = null;
function ql(t, i = {}, n = "get") {
  let e = document.getElementsByTagName("body")[0];
  if (!e) {
    console.error("document.body 不存在，无法执行文件下载");
    return;
  }
  Qe || (Qe = document.createElement("form"), Qe.setAttribute("style", "display:none"), Qe.setAttribute("target", ""), e.appendChild(Qe)), Qe.innerHTML = "", Qe.setAttribute("method", n);
  let l = t;
  if (window != null && window.g) {
    let r = Object.keys(window.g).filter((o) => {
      var f;
      return ((f = o == null ? void 0 : o.indexOf) == null ? void 0 : f.call(o, "URL")) > -1;
    }).map((o) => {
      var f;
      return (f = o.replace) == null ? void 0 : f.call(o, "URL", "");
    });
    for (let o of r) {
      let f = new RegExp("^/" + o + "(?=/.*$)", "i");
      if (f.test(t) && window.g[o + "URL"]) {
        l = window.g[o + "URL"] + t.replace(f, "");
        break;
      }
    }
  }
  if (Qe.setAttribute("action", l), dt(i)) {
    for (let r in i)
      if (i.hasOwnProperty(r) && (i[r] || i[r] === 0 || i[r] === !1 || i[r] === "")) {
        let o = document.createElement("input");
        o.setAttribute("type", "hidden"), o.setAttribute("name", r), o.setAttribute("value", i[r]), Qe.appendChild(o);
      }
    Qe.submit();
  } else
    console.error("请求数据格式有误，无法下载文件");
}
async function Ha(t, i = {}, n = "get", e = !1, l) {
  if (i.hasOwnProperty("columns") && (i.columns === "" || i.columns === null || i.columns === void 0)) {
    Ge.call(this, {
      title: "需要导出的列不能为空",
      type: "warning"
    });
    return;
  }
  e ? await Xl(t, i, n, l) : ql(t, i, n);
}
async function Xl(t, i = {}, n = "get", e) {
  $t(!0);
  try {
    let l = t;
    if (window != null && window.g) {
      let m = Object.keys(window.g).filter((s) => (s == null ? void 0 : s.indexOf("URL")) > -1).map((s) => s == null ? void 0 : s.replace("URL", ""));
      for (let s of m) {
        let y = new RegExp("^/" + s + "(?=/.*$)", "i");
        if (y.test(t) && window.g[s + "URL"]) {
          l = window.g[s + "URL"] + t.replace(y, "");
          break;
        }
      }
    }
    const r = {
      method: n.toUpperCase(),
      credentials: "include"
    };
    if (n.toLowerCase() === "get" && Object.keys(i).length > 0) {
      const m = new URLSearchParams();
      for (let s in i)
        i.hasOwnProperty(s) && (i[s] || i[s] === 0 || i[s] === !1 || i[s] === "") && m.append(s, i[s]);
      l += (l.includes("?") ? "&" : "?") + m.toString();
    }
    ["post", "put"].includes(n.toLowerCase()) && (r.headers = {
      "Content-Type": "application/json"
    }, r.body = JSON.stringify(i));
    const o = await fetch(l, r);
    if (!o.ok)
      throw new Error("下载失败");
    let f = e || "download";
    if (!e) {
      let m = o.headers.get("Content-Disposition");
      if (m) {
        m = decodeURIComponent(m);
        const s = m.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
        s && s[1] && (f = s[1].replace(/['"]/g, ""));
      } else {
        const s = l.split("?")[0], y = s.substring(s.lastIndexOf("/") + 1);
        y && y.includes(".") && (f = decodeURIComponent(y));
      }
    }
    const u = await o.blob(), h = window.URL.createObjectURL(u), p = document.createElement("a");
    p.href = h, p.download = f, document.body.appendChild(p), p.click(), document.body.removeChild(p), window.URL.revokeObjectURL(h);
  } catch (l) {
    console.error("下载出错:", l);
  } finally {
    $t(!1);
  }
}
function Wa(t, i, n = !1) {
  let e;
  if (t && Z(i) === "Array") {
    let l = localStorage.getItem(t);
    if (l) {
      let r = JSON.parse(decodeURI(l));
      e = i.filter((o) => {
        var f;
        return (o == null ? void 0 : o.key) && ((f = r == null ? void 0 : r.indexOf) == null ? void 0 : f.call(r, o.title)) !== -1;
      }).map((o) => o.key);
    } else
      e = i.map((r) => r == null ? void 0 : r.key);
  } else
    e = [];
  return n || (e = String(e)), e;
}
function Me(t) {
  return t != null && t !== "";
}
function ja(t) {
  return /^-?\d+(.\d+)?$/.test(t);
}
function Jl(t, i = !1, n = "") {
  return function(e, l) {
    var o, f;
    let r;
    if (Array.isArray(t)) {
      let u = [];
      for (let h of t)
        Me((o = l.row) == null ? void 0 : o[h]) && u.push(l.row[h]);
      r = u.join(n);
    } else typeof t == "function" ? r = t(l) : r = (f = l.row) == null ? void 0 : f[t];
    return Ae(Da, { content: i ? r === "" ? "--" : r ?? "--" : r });
  };
}
function qa(t) {
  if (dt(t)) {
    for (let i in t)
      if (t.hasOwnProperty(i) && Me(t[i]))
        return !1;
    return !0;
  } else if (Array.isArray(t)) {
    for (let i of t)
      if (Me(i))
        return !1;
    return !0;
  }
  return !Me(t);
}
function Xa(t) {
  return Z(t) === "String" ? t.replace(/[^\x00-\xff]/g, "01").length : Z(t) === "Number" ? (t += "", t.replace(/[^\x00-\xff]/g, "01").length) : 0;
}
function pt({
  group: t,
  condition: i,
  key: n,
  val: e,
  childKey: l = "children"
}) {
  if (Z(t) !== "Array" || Z(i) !== "Function" || Z(n) !== "String" || Z(l) !== "String")
    return !1;
  t.forEach((r) => {
    i(r) && (Z(e) === "Function" ? r[n] = e(r[n]) : r[n] = e), Z(r[l]) === "Array" && r[l].length > 0 && pt({
      group: r[l],
      condition: i,
      key: n,
      val: e,
      childKey: l
    });
  });
}
function fl(t) {
  let i = sessionStorage.getItem("btnPermissions");
  return i && i.trim() !== "" ? i.split(",").indexOf(t) > -1 : !1;
}
function Ja(t) {
  return pl(t);
}
function pl(t) {
  return typeof t == "number" && Number.isNaN(t);
}
function Ya(t, i = !1, n = !1) {
  if (Z(t) !== "Object")
    return t;
  let e = Object.assign(t, {}), l = "";
  for (let r in e)
    if (e.hasOwnProperty(r)) {
      let o = e[r];
      o === void 0 || o === "" || Z(o) === "String" && o.trim() === "" || o === null || pl(o) ? n ? i ? l += r + "=&" : e[r] = "" : delete e[r] : i && (l += r + "=" + o + "&");
    }
  return i ? l.length > 0 ? l.substring(0, l.length - 1) : "" : e;
}
function ol(t) {
  let i = {};
  if (Array.isArray(t)) {
    i = [];
    for (let n of t)
      Array.isArray(n) || dt(n) ? i.push(ol(n)) : Me(n) && i.push(n);
  } else if (dt(t))
    for (let n in t)
      t.hasOwnProperty(n) && (Array.isArray(t[n]) || dt(t[n]) ? i[n] = ol(t[n]) : Me(t[n]) && (i[n] = t[n]));
  return i;
}
function Qa(t) {
  const i = window.open();
  if (i) {
    i.document.write(t);
    let n = setTimeout(() => {
      i.print(), window.clearTimeout(n), n = null;
    }, 10);
  }
}
function ml(t) {
  let i = [], n = t;
  for (; t.previousSibling && (t = t.previousSibling); )
    t.nodeType === 1 && i.push(t);
  for (; n.nextSibling && (n = n.nextSibling); )
    n.nodeType === 1 && i.push(n);
  return i;
}
function Za(t, i) {
  if (!t)
    return "";
  const n = [];
  if (Array.isArray(i) && typeof i[0] == "string")
    n.push(Tl(i));
  else
    for (let e of i)
      n.push(Tl(e));
  return be(t, n);
}
function Tl(t) {
  const [i, ...n] = t;
  return [Ut(i), ...n];
}
const eo = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  clearObj: al,
  dataFilterOrToUrl: Ya,
  decimalDigitsLimit: Ga,
  directivesComponent: Za,
  downloadFileByFormSubmit: ql,
  downloadFileWithSpin: Xl,
  fileExport: Ha,
  findCollection: Rt,
  formDataHeadConfig: Ua,
  getColumnsKeys: Wa,
  has: Ea,
  hasPermission: fl,
  htmlPrint: Qa,
  isClient: nl,
  isEmptyValue: qa,
  isNaN: Ja,
  isNumberNaN: pl,
  isNumberValue: ja,
  isValidValue: Me,
  myTypeof: Z,
  oneOf: za,
  removeEmptyValue: ol,
  setValByOption: pt,
  setValue: et,
  siblingElems: ml,
  stringLength: Xa,
  toFormData: Ka,
  toLine: Wl,
  tooltipManual: Jl,
  trimObj: jl
}, Symbol.toStringTag, { value: "Module" })), to = { class: "groupBoxRP" }, lo = ["onClick"], no = /* @__PURE__ */ ve({
  __name: "SideMenuGroup",
  props: {
    data: { default: () => [] },
    pathName: { default: "" },
    iconfontClass: { default: "iconfont" }
  },
  setup(t) {
    const i = Vt(), n = t;
    function e(r) {
      return (r == null ? void 0 : r.path) === n.pathName ? "active" : "";
    }
    function l(r, o) {
      var p, m, s, y, g, _, I, C;
      (p = r == null ? void 0 : r.preventDefault) == null || p.call(r);
      let f = r == null ? void 0 : r.target;
      if (o && !o.children && !f.classList.contains("active")) {
        i.push(o.path);
        return;
      }
      let u = f.parentNode, h = ml(u);
      for (let L of h) {
        (s = (m = L == null ? void 0 : L.classList) == null ? void 0 : m.remove) == null || s.call(m, "open");
        const K = (y = L == null ? void 0 : L.querySelectorAll) == null ? void 0 : y.call(L, ".open");
        if (K && Array.isArray(K))
          for (let B of K)
            (_ = (g = B == null ? void 0 : B.classList) == null ? void 0 : g.remove) == null || _.call(g, "open");
      }
      (C = (I = u == null ? void 0 : u.classList) == null ? void 0 : I.toggle) == null || C.call(I, "open");
    }
    return (r, o) => {
      const f = re("Icon"), u = re("sideMenuGroup", !0);
      return w(), $("ul", to, [
        (w(!0), $(ke, null, _e(n.data, (h, p) => (w(), $(ke, {
          key: (h == null ? void 0 : h.path) + p
        }, [
          h ? (w(), $("li", {
            key: 0,
            class: ye({ dropItemRP: h.children })
          }, [
            R("div", {
              class: ye(["menuTxtR", e(h)]),
              onClick: (m) => l(m, h),
              style: he({ paddingLeft: h.level * 20 + "px" })
            }, [
              h != null && h.icon ? (w(), te(f, {
                key: 0,
                class: "menuIcoL",
                custom: n.iconfontClass + " " + h.icon
              }, null, 8, ["custom"])) : se("", !0),
              R("span", null, j((h == null ? void 0 : h.name) || "-- no name --"), 1)
            ], 14, lo),
            h.children ? (w(), te(u, {
              key: 0,
              data: h.children,
              "path-name": n.pathName,
              iconfontClass: n.iconfontClass
            }, null, 8, ["data", "path-name", "iconfontClass"])) : se("", !0)
          ], 2)) : se("", !0)
        ], 64))), 128))
      ]);
    };
  }
});
let Ct = [], St = [], Bl = !1;
const ao = function(t) {
  if (Bl) {
    console.warn("定时器模块已经初始化过，请勿重复调用 init");
    return;
  }
  t && typeof t.beforeEach == "function" ? (t.beforeEach(() => {
    Ct.forEach((i) => {
      window.clearTimeout(i);
    }), St.forEach((i) => {
      window.clearInterval(i);
    }), Ct.length = 0, St.length = 0;
  }), Bl = !0) : console.warn(
    "安装库plug-r-qw时未传入router，调用该库的定时器方法产生的定时器将不能自动销毁，请传入router：Vue.use(plugRQw,{router,...})"
  );
}, De = function(t, i) {
  if (typeof t != "function")
    throw new TypeError("第一个参数必须是函数");
  if (typeof i != "number" || i < 0)
    throw new TypeError("第二个参数必须是非负数");
  let n = window.setTimeout(t, i);
  return Ct.push(n), n;
}, oo = function(t, i) {
  if (typeof t != "function")
    throw new TypeError("第一个参数必须是函数");
  if (typeof i != "number" || i <= 0)
    throw new TypeError("第二个参数必须是正数");
  let n = window.setInterval(t, i);
  return St.push(n), n;
}, io = function(t) {
  window.clearTimeout(t);
  const i = Ct.indexOf(t);
  i > -1 && Ct.splice(i, 1);
}, so = function(t) {
  window.clearInterval(t);
  const i = St.indexOf(t);
  i > -1 && St.splice(i, 1);
}, ro = { class: "menuListR" }, uo = /* @__PURE__ */ ve({
  __name: "SideMenu",
  props: {
    data: { default: () => [] },
    light: { type: Boolean },
    iconfontClass: { default: "iconfont" }
  },
  emits: ["on-change"],
  setup(t, { expose: i, emit: n }) {
    const e = t, l = n, r = Kt(), o = z(!0), f = z(), u = z(), h = W(() => o.value ? M("r.hideMenu") : M("r.showMenu")), p = W(() => o.value ? "ios-arrow-back" : "ios-arrow-forward");
    Kl(() => {
      let y = localStorage.getItem("menuDisplayR") || "";
      y !== "" ? o.value = JSON.parse(y) : (o.value = !0, localStorage.setItem("menuDisplayR", JSON.stringify(!0)));
    }), Be(
      () => r.path,
      (y) => {
        f.value = y, Fe(() => {
          De(s, 10);
        });
      },
      { immediate: !0 }
    );
    function m(y) {
      typeof y == "boolean" ? o.value = y : o.value = !o.value, localStorage.setItem("menuDisplayR", JSON.stringify(o.value)), l("on-change", o.value);
    }
    function s() {
      var g, _, I, C, L;
      let y = u.value.querySelectorAll(".dropItemRP");
      for (let K of y)
        (g = K == null ? void 0 : K.querySelector) != null && g.call(K, ".active") && !((I = (_ = K.classList) == null ? void 0 : _.contains) != null && I.call(_, "open")) && ((L = (C = K.classList) == null ? void 0 : C.add) == null || L.call(C, "open"));
    }
    return i({ showHideMenu: m }), (y, g) => {
      const _ = re("Icon");
      return w(), $("div", {
        ref_key: "menuRef",
        ref: u,
        class: ye(["menuBoxRP", "cannotSelect", { light: y.light }])
      }, [
        be(R("div", ro, [
          Q(no, {
            data: e.data,
            pathName: c(f),
            iconfontClass: e.iconfontClass
          }, null, 8, ["data", "pathName", "iconfontClass"])
        ], 512), [
          [Ce, c(o)]
        ]),
        Q(_, {
          type: c(p),
          size: 25,
          class: ye([{ showIco: !c(o) }, "menuShowHideIco"]),
          title: c(h),
          onClick: m,
          color: c(o) ? "#fff" : "#333"
        }, null, 8, ["type", "class", "title", "color"])
      ], 2);
    };
  }
}), co = { class: "groupBoxRX" }, fo = ["onMouseenter"], po = ["onClick"], mo = /* @__PURE__ */ ve({
  __name: "SideMenuProGroup",
  props: {
    data: { default: () => [] },
    pathName: { default: "" }
  },
  setup(t) {
    const i = Vt(), n = t, e = z("");
    function l(u) {
      let h = "menuTxtR ";
      return (u == null ? void 0 : u.path) === n.pathName && (h += "active "), h;
    }
    function r(u, h) {
      var m;
      (m = u == null ? void 0 : u.preventDefault) == null || m.call(u);
      let p = u == null ? void 0 : u.target;
      h && !h.children && !p.classList.contains("active") && i.push(h.path);
    }
    function o(u, h) {
      var p;
      (p = u == null ? void 0 : u.preventDefault) == null || p.call(u), e.value = h == null ? void 0 : h.path;
    }
    function f(u) {
      var h;
      (h = u == null ? void 0 : u.preventDefault) == null || h.call(u), e.value = "";
    }
    return (u, h) => {
      const p = re("Icon"), m = re("SideMenuProGroup", !0);
      return w(), $("ul", co, [
        (w(!0), $(ke, null, _e(n.data, (s, y) => {
          var g;
          return w(), $("li", {
            key: (s == null ? void 0 : s.path) + y,
            class: ye({ dropItemRX: s == null ? void 0 : s.children }),
            onMouseenter: (_) => o(_, s),
            onMouseleave: h[0] || (h[0] = (_) => f(_))
          }, [
            R("div", {
              class: ye(l(s)),
              onClick: (_) => r(_, s),
              style: he({ paddingLeft: s.level * 20 + "px" })
            }, [
              Le(j((s == null ? void 0 : s.name) || "-- no name --") + " ", 1),
              be(Q(p, {
                class: "dropIcoRX",
                type: "ios-arrow-forward",
                size: 16
              }, null, 512), [
                [Ce, s.children && s.children.length > 0]
              ])
            ], 14, po),
            ((g = s == null ? void 0 : s.children) == null ? void 0 : g.length) > 0 ? be((w(), te(m, {
              key: 0,
              class: "rightChildRX",
              data: s == null ? void 0 : s.children,
              "path-name": u.pathName
            }, null, 8, ["data", "path-name"])), [
              [Ce, c(e) === (s == null ? void 0 : s.path)]
            ]) : se("", !0)
          ], 42, fo);
        }), 128))
      ]);
    };
  }
}), ho = { class: "groupBoxRX" }, yo = ["onClick"], Yl = /* @__PURE__ */ ve({
  __name: "SideMenuTwoLevel",
  props: {
    data: { default: () => [] },
    pathName: { default: "" },
    fromIcoMenu: { type: Boolean },
    iconfontClass: { default: "iconfont" }
  },
  setup(t) {
    const i = Vt(), n = t;
    function e(o) {
      return o != null && o.icon ? n.iconfontClass + " " + o.icon : "iconfont-r icon-r-menu-default";
    }
    function l(o) {
      let f = "menuTxtR ";
      return (o == null ? void 0 : o.path) === n.pathName && (f += "active "), f;
    }
    function r(o, f) {
      var s, y, g, _, I, C, L, K, B, D, A, U, v, N;
      (s = o == null ? void 0 : o.preventDefault) == null || s.call(o);
      let u = o == null ? void 0 : o.target;
      if (f && !f.children && !u.classList.contains("active")) {
        i.push(f.path);
        return;
      }
      const h = (y = u == null ? void 0 : u.querySelector) == null ? void 0 : y.call(u, ".dropIcoRX"), p = u.parentNode, m = ml(p);
      for (let O of m) {
        (_ = (g = O == null ? void 0 : O.classList) == null ? void 0 : g.remove) == null || _.call(g, "open");
        const ee = (I = O == null ? void 0 : O.querySelector) == null ? void 0 : I.call(O, ".dropIcoRX");
        (L = (C = ee == null ? void 0 : ee.classList) == null ? void 0 : C.remove) == null || L.call(C, "open");
        const G = (K = O == null ? void 0 : O.querySelectorAll) == null ? void 0 : K.call(O, ".open");
        for (let k of G)
          (D = (B = k == null ? void 0 : k.classList) == null ? void 0 : B.remove) == null || D.call(B, "open");
      }
      (U = (A = p == null ? void 0 : p.classList) == null ? void 0 : A.toggle) == null || U.call(A, "open"), (N = (v = h == null ? void 0 : h.classList) == null ? void 0 : v.toggle) == null || N.call(v, "open");
    }
    return (o, f) => {
      const u = re("Icon");
      return w(), $("ul", ho, [
        (w(!0), $(ke, null, _e(n.data, (h, p) => (w(), $("li", {
          key: (h == null ? void 0 : h.path) + p,
          class: ye({ dropItemRX: h == null ? void 0 : h.children, open: n.fromIcoMenu, fromIcoMenu: n.fromIcoMenu })
        }, [
          R("div", {
            class: ye(l(h)),
            onClick: (m) => r(m, h),
            style: he({ paddingLeft: h.level * 20 + "px" })
          }, [
            Q(u, {
              class: "menuIcoL",
              custom: e(h)
            }, null, 8, ["custom"]),
            R("span", null, j((h == null ? void 0 : h.name) || "-- no name --"), 1),
            be(Q(u, {
              class: ye(["dropIcoRX", { open: n.fromIcoMenu, fromIcoMenu: n.fromIcoMenu }]),
              type: "ios-arrow-forward"
            }, null, 8, ["class"]), [
              [Ce, h.children && h.children.length > 0]
            ])
          ], 14, yo),
          h.children ? (w(), te(mo, {
            key: 0,
            data: h.children,
            "path-name": n.pathName
          }, null, 8, ["data", "path-name"])) : se("", !0)
        ], 2))), 128))
      ]);
    };
  }
}), vo = { class: "groupBoxRX" }, go = ["onMouseenter"], bo = ["onClick"], ko = /* @__PURE__ */ ve({
  __name: "SideIcoMenu",
  props: {
    data: { default: () => [] },
    pathName: { default: "" },
    iconfontClass: { default: "iconfont" }
  },
  setup(t) {
    const i = Vt(), n = t;
    function e(h) {
      return h != null && h.icon ? n.iconfontClass + " " + h.icon : "iconfont-r icon-r-menu-default";
    }
    const l = z("");
    function r(h) {
      let p = "menuTxtR ";
      return (h == null ? void 0 : h.path) === n.pathName && (p += "active "), p;
    }
    function o(h, p) {
      var s;
      (s = h == null ? void 0 : h.preventDefault) == null || s.call(h);
      let m = h == null ? void 0 : h.target;
      p && !p.children && !m.classList.contains("active") && i.push(p.path);
    }
    function f(h, p) {
      var m;
      (m = h == null ? void 0 : h.preventDefault) == null || m.call(h), l.value = p == null ? void 0 : p.path;
    }
    function u(h) {
      var p;
      (p = h == null ? void 0 : h.preventDefault) == null || p.call(h), l.value = "";
    }
    return (h, p) => {
      const m = re("Icon");
      return w(), $("ul", vo, [
        (w(!0), $(ke, null, _e(n.data, (s, y) => (w(), $("li", {
          key: (s == null ? void 0 : s.path) + y,
          class: ye({ dropItemRX: s.children }),
          onMouseenter: (g) => f(g, s),
          onMouseleave: p[0] || (p[0] = (g) => u(g))
        }, [
          R("div", {
            class: ye(r(s)),
            onClick: (g) => o(g, s)
          }, [
            Q(m, {
              class: "menuIcoM",
              custom: e(s),
              size: "20"
            }, null, 8, ["custom"])
          ], 10, bo),
          be(Q(Yl, {
            class: "rightTwoMenu",
            data: [s],
            pathName: n.pathName,
            iconfontClass: n.iconfontClass,
            fromIcoMenu: ""
          }, null, 8, ["data", "pathName", "iconfontClass"]), [
            [Ce, c(l) === (s == null ? void 0 : s.path)]
          ])
        ], 42, go))), 128))
      ]);
    };
  }
}), wo = { class: "menuListR" }, _o = /* @__PURE__ */ ve({
  __name: "SideMenuPro",
  props: {
    data: { default: () => [] },
    light: { type: Boolean },
    iconfontClass: { default: "iconfont" }
  },
  emits: ["on-change"],
  setup(t, { expose: i, emit: n }) {
    const e = t, l = n, r = Kt(), o = z(!0), f = z(), u = z(), h = W(() => o.value ? M("r.hideMenu") : M("r.showMenu")), p = W(
      () => o.value ? "iconfont-r icon-r-menu-hide" : "iconfont-r icon-r-menu-open"
    );
    Kl(() => {
      let y = localStorage.getItem("menuDisplayRPro") || "";
      y !== "" ? o.value = JSON.parse(y) : (o.value = !0, localStorage.setItem("menuDisplayRPro", JSON.stringify(!0)));
    }), Be(
      () => r.path,
      (y) => {
        f.value = y, Fe(() => {
          De(s, 10);
        });
      },
      { immediate: !0 }
    );
    function m(y) {
      typeof y == "boolean" ? o.value = y : o.value = !o.value, localStorage.setItem("menuDisplayRPro", JSON.stringify(o.value)), l("on-change", o.value);
    }
    function s() {
      var g, _, I, C, L, K, B, D, A, U, v, N, O, ee, G, k, J, E, q, b, x, X, H, oe, me, ge, xe, Se, Te, le, Ve, Ne, je, S, T, ne, P, ce, ae;
      let y = u.value.querySelectorAll(".dropItemRX");
      for (let ue of y) {
        const Oe = (_ = (g = ue == null ? void 0 : ue.childNodes[0]) == null ? void 0 : g.querySelector) == null ? void 0 : _.call(g, ".dropIcoRX");
        (I = ue == null ? void 0 : ue.querySelector) != null && I.call(ue, ".active") ? (K = (L = (C = ue == null ? void 0 : ue.childNodes[1]) == null ? void 0 : C.classList) == null ? void 0 : L.contains) != null && K.call(L, "rightChildRX") ? (A = (D = (B = ue == null ? void 0 : ue.childNodes[0]) == null ? void 0 : B.classList) == null ? void 0 : D.contains) != null && A.call(D, "activeR") || (v = ue == null ? void 0 : (U = ue.childNodes[0].classList).add) == null || v.call(U, "activeR") : ((O = (N = ue == null ? void 0 : ue.classList) == null ? void 0 : N.contains) != null && O.call(N, "open") || (G = (ee = ue.classList).add) == null || G.call(ee, "open"), Oe && !((J = (k = Oe == null ? void 0 : Oe.classList) == null ? void 0 : k.contains) != null && J.call(k, "open")) && ((q = (E = Oe.classList).add) == null || q.call(E, "open"))) : (X = (x = (b = ue == null ? void 0 : ue.childNodes[1]) == null ? void 0 : b.classList) == null ? void 0 : x.contains) != null && X.call(x, "rightChildRX") ? (me = (oe = (H = ue == null ? void 0 : ue.childNodes[0]) == null ? void 0 : H.classList) == null ? void 0 : oe.contains) != null && me.call(oe, "activeR") && ((xe = ue == null ? void 0 : (ge = ue.childNodes[0].classList).remove) == null || xe.call(ge, "activeR")) : ((Te = (Se = ue == null ? void 0 : ue.classList) == null ? void 0 : Se.contains) != null && Te.call(Se, "open") && !((Ve = (le = ue == null ? void 0 : ue.classList) == null ? void 0 : le.contains) != null && Ve.call(le, "fromIcoMenu")) && ((je = (Ne = ue.classList).remove) == null || je.call(Ne, "open")), (T = (S = Oe == null ? void 0 : Oe.classList) == null ? void 0 : S.contains) != null && T.call(S, "open") && !((P = (ne = Oe == null ? void 0 : Oe.classList) == null ? void 0 : ne.contains) != null && P.call(ne, "fromIcoMenu")) && ((ae = (ce = Oe.classList).remove) == null || ae.call(ce, "open")));
      }
    }
    return i({ showHideMenu: m }), (y, g) => {
      const _ = re("Icon");
      return w(), $("div", {
        ref_key: "menuProRef",
        ref: u,
        class: ye(["menuBoxRPro", "cannotSelect", { light: y.light }])
      }, [
        be(R("div", wo, [
          Q(Yl, {
            data: e.data,
            pathName: c(f),
            iconfontClass: e.iconfontClass
          }, null, 8, ["data", "pathName", "iconfontClass"])
        ], 512), [
          [Ce, c(o)]
        ]),
        be(Q(ko, {
          class: "icoMenuR",
          data: y.data,
          pathName: c(f),
          iconfontClass: e.iconfontClass
        }, null, 8, ["data", "pathName", "iconfontClass"]), [
          [Ce, !c(o)]
        ]),
        Q(_, {
          custom: c(p),
          size: 14,
          class: ye([{ showIco: !c(o) }, "menuShowHideIco"]),
          title: c(h),
          onClick: m
        }, null, 8, ["custom", "class", "title"])
      ], 2);
    };
  }
}), Co = ["title"], Ql = /* @__PURE__ */ ve({
  __name: "TableIconBtn",
  props: {
    icon: { default: "md-radio-button-on" },
    title: {},
    has: { default: "" },
    disabled: { type: Boolean, default: !1 },
    size: { default: 24 }
  },
  emits: ["click"],
  setup(t, { emit: i }) {
    const n = i, e = t;
    function l(r) {
      e.disabled || n("click", r);
    }
    return (r, o) => {
      const f = re("Icon"), u = Ut("has");
      return be((w(), $("div", {
        class: ye(["tableBtnsG", { disabled: e.disabled }]),
        onClick: l,
        title: e.title || c(M)("r.button")
      }, [
        Q(f, {
          type: e.icon,
          size: e.size
        }, null, 8, ["type", "size"])
      ], 10, Co)), [
        [u, e.has]
      ]);
    };
  }
}), So = { class: "contentX" }, Vo = { class: "arrowA" }, il = /* @__PURE__ */ ve({
  __name: "ShowHidePanel",
  props: /* @__PURE__ */ Vn({
    bg: {}
  }, {
    modelValue: { type: Boolean, default: !0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(t) {
    const i = Tn(t, "modelValue"), n = t, e = W(() => i ? "background:" + n.bg || "transparent" : "");
    return (l, r) => {
      const o = re("Icon");
      return w(), $("div", {
        style: he(c(e))
      }, [
        be(R("div", So, [
          $e(l.$slots, "default")
        ], 512), [
          [Ce, i.value]
        ]),
        R("div", Vo, [
          R("div", {
            class: "btA",
            onClick: r[0] || (r[0] = (f) => i.value = !i.value)
          }, [
            Q(o, {
              type: i.value ? "ios-arrow-up" : "ios-arrow-down",
              size: "20"
            }, null, 8, ["type"])
          ])
        ])
      ], 4);
    };
  }
}), To = { class: "contentZ" }, Bo = /* @__PURE__ */ ve({
  __name: "ShowHidePanelB",
  props: {
    modelValue: { type: Boolean, default: !1 },
    bg: { default: "transparent" }
  },
  emits: ["update:modelValue"],
  setup(t, { emit: i }) {
    const n = t, e = i, l = W({
      get() {
        return n.modelValue;
      },
      set(o) {
        e("update:modelValue", o);
      }
    }), r = W(() => l.value ? "background:" + n.bg : "");
    return (o, f) => (w(), $("div", {
      style: he(c(r))
    }, [
      be(R("div", To, [
        $e(o.$slots, "default")
      ], 512), [
        [Ce, c(l)]
      ])
    ], 4));
  }
});
function Gt() {
  const t = z(!1);
  function i() {
    t.value = !0;
  }
  function n() {
    t.value = !1;
  }
  function e(r) {
    t.value || r();
  }
  function l(r) {
    t.value || r();
  }
  return {
    isComposing: t,
    onCompositionStart: i,
    onCompositionEnd: n,
    handleChange: e,
    handleSearch: l
  };
}
const Lo = /* @__PURE__ */ ve({
  __name: "TableSearch",
  props: {
    modelValue: {},
    open: { type: Boolean, default: !1 },
    placeholder: {},
    showBtn: { type: Boolean, default: !0 },
    fixed: { type: Boolean, default: !1 },
    width: { default: "210px" },
    right: { default: "0" },
    top: { default: "0" },
    btnColor: { default: "inherit" }
  },
  emits: ["update:modelValue", "on-toggle", "on-search"],
  setup(t, { emit: i }) {
    const n = i, e = t;
    let l = !1;
    const { onCompositionStart: r, onCompositionEnd: o, handleSearch: f } = Gt(), u = W({
      get() {
        return e.modelValue;
      },
      set(s) {
        n("update:modelValue", s);
      }
    }), h = W({
      get() {
        return e.open;
      },
      set(s) {
        n("on-toggle", s);
      }
    }), p = W(() => h.value ? "ios-arrow-up" : "ios-arrow-down");
    function m() {
      f(() => {
        l || (l = !0, n("on-search", u.value), De(() => {
          l = !1;
        }, 2e3));
      });
    }
    return (s, y) => {
      const g = re("Input"), _ = re("icon");
      return w(), $("div", {
        class: "tableSearchV",
        style: he({ position: e.fixed ? "fixed" : "absolute", right: e.right, top: e.top })
      }, [
        $e(s.$slots, "default", {}, () => [
          Q(g, {
            modelValue: c(u),
            "onUpdate:modelValue": y[0] || (y[0] = (I) => Ee(u) ? u.value = I : null),
            style: he({ width: e.width }),
            search: "",
            onCompositionstart: c(r),
            onCompositionend: c(o),
            onOnSearch: m,
            class: "searchInputC",
            placeholder: e.placeholder || c(M)("r.pInput")
          }, null, 8, ["modelValue", "style", "onCompositionstart", "onCompositionend", "placeholder"])
        ]),
        be(R("span", {
          class: "sbt",
          onClick: y[1] || (y[1] = (I) => h.value = !c(h)),
          style: he({ color: e.btnColor })
        }, [
          Q(_, {
            type: c(p),
            color: e.btnColor
          }, null, 8, ["type", "color"]),
          Le(j(c(M)("r.adSearch")), 1)
        ], 4), [
          [Ce, e.showBtn]
        ])
      ], 4);
    };
  }
}), Zl = {
  beforeMount(t, i) {
    t.__vueClickOutsideBinding__ = i;
    function n(e) {
      var l, r;
      if (t.contains(e.target))
        return !1;
      (r = (l = t.__vueClickOutsideBinding__) == null ? void 0 : l.value) == null || r.call(l, e);
    }
    t.__vueClickOutside__ = n, nl && document.addEventListener("click", n);
  },
  updated(t, i) {
    t.__vueClickOutsideBinding__ = i;
  },
  unmounted(t) {
    nl && document.removeEventListener("click", t.__vueClickOutside__), delete t.__vueClickOutside__, delete t.__vueClickOutsideBinding__;
  }
};
function en(t, i, n, e, l = !1) {
  const r = (...o) => lt.apply(this, o);
  Ge.call(this, {
    title: t === null ? r("r.info.title") : t,
    text: i === null ? r("r.info.text") : i,
    icon: n === null ? "warning" : n,
    onOk: e,
    buttons: [r("r.cancel")],
    closeOnClickOutside: l
  });
}
const xo = { class: "tabSetF" }, Io = { class: "cannotSelect" }, Ro = { class: "topCheck" }, tn = /* @__PURE__ */ ve({
  __name: "TableSetting",
  props: {
    modelValue: { default: () => [] },
    sKey: {},
    width: { default: "240px" },
    bg: { default: () => Re().tableSettingBg },
    placement: { default: "bottom-end" },
    defaultCheck: { type: Boolean, default: !1 },
    storage: { default: "localStorage" },
    transfer: { type: Boolean, default: () => Re().tableSettingTransfer },
    eventsEnabled: { type: Boolean, default: () => Re().tableSettingEventsEnabled }
  },
  emits: ["update:modelValue"],
  setup(t, { emit: i }) {
    var v, N, O, ee, G;
    const n = i, e = t, l = z(), r = z(), o = z(!0), f = z(!1), u = z(!1), h = z([]), p = W(() => {
      var J;
      let k = M("r.unknown");
      return ((J = e.modelValue) == null ? void 0 : J.length) > h.value.length && (h.value = we(e.modelValue)), h.value.map((E) => {
        let q = { label: (E == null ? void 0 : E.title) || k };
        return E != null && E.disableShowSetting && (q.disabled = !0), q;
      });
    }), m = W(() => p.value.filter((k) => k == null ? void 0 : k.disabled)), s = W({
      get() {
        var k, J;
        return (J = (k = e.modelValue) == null ? void 0 : k.map) == null ? void 0 : J.call(k, (E) => (E == null ? void 0 : E.title) || M("r.unknown"));
      },
      set(k) {
        let J = h.value.filter((E) => {
          for (let q of k)
            if (q === (E == null ? void 0 : E.title))
              return !0;
          return !1;
        });
        n("update:modelValue", J);
      }
    }), y = (G = (ee = (O = (N = (v = Dt()) == null ? void 0 : v.appContext) == null ? void 0 : N.config) == null ? void 0 : O.globalProperties) == null ? void 0 : ee.$i18n) == null ? void 0 : G.locale;
    let g = null;
    We(() => {
      let k = M("r.unknown"), J = A();
      J ? s.value = JSON.parse(decodeURI(J)) : e.defaultCheck && (s.value = e.modelValue.filter((E) => E == null ? void 0 : E.showSettingCheck).map((E) => (E == null ? void 0 : E.title) || k)), Fe(function() {
        !l.value || !r.value || (g = new En(l.value, r.value, {
          placement: e.placement,
          eventsEnabled: e.eventsEnabled,
          modifiers: {
            computeStyle: {
              gpuAcceleration: !1
            },
            preventOverflow: {
              boundariesElement: "window"
            }
          },
          onUpdate: (E) => {
            var q;
            if (E != null && E.popper && ((q = E.instance) != null && q.popper)) {
              const b = _(E), { needChange: x } = b;
              if (x) {
                const { height: X } = b, H = E.instance.popper;
                H.style && (H.style.height = `${X}px`);
              }
            }
          }
        }));
      }), De(() => {
        var E;
        u.value = !0, (E = g == null ? void 0 : g.update) == null || E.call(g), Fe(function() {
          u.value = !1;
        });
      }, 0);
    }), Et(function() {
      var k;
      (k = g == null ? void 0 : g.destroy) == null || k.call(g);
    });
    function _(k) {
      var x, X;
      const { height: J } = k.popper, E = k.instance.popper, q = window.innerHeight;
      let b = 0;
      if ((x = E.childNodes) != null && x.length)
        for (let H = 0; H < E.childNodes.length; H++)
          b += (X = E.childNodes[H]) == null ? void 0 : X.offsetHeight;
      return q < J - 10 || J < b ? {
        needChange: !0,
        height: q - 10 < b ? q - 10 : b
      } : { needChange: !1 };
    }
    function I(k) {
      k.length === p.value.length ? (o.value = !1, f.value = !0) : k.length > m.value.length ? (o.value = !0, f.value = !1) : (o.value = !1, f.value = !1);
    }
    Be(() => s.value, I, {
      immediate: !0,
      deep: !0
    });
    function C() {
      u.value && (U() && en(M("r.notSave"), "", "warning", K), u.value = !1);
    }
    function L() {
      u.value ? C() : (u.value = !0, Fe(function() {
        var k;
        (k = g == null ? void 0 : g.update) == null || k.call(g);
      }));
    }
    function K() {
      y ? window[e.storage].setItem(e.sKey + "_" + y, encodeURI(JSON.stringify(s.value))) : window[e.storage].setItem(e.sKey, encodeURI(JSON.stringify(s.value))), C();
    }
    function B(k) {
      var J, E;
      if (u.value) {
        if (e.transfer) {
          const q = r.value;
          if (q === (k == null ? void 0 : k.target) || (J = q == null ? void 0 : q.contains) != null && J.call(q, k == null ? void 0 : k.target))
            return;
        }
        (E = k == null ? void 0 : k.preventDefault) == null || E.call(k), C();
      }
    }
    function D() {
      o.value ? f.value = !1 : f.value = !f.value, o.value = !1, f.value ? s.value = p.value.map((k) => k == null ? void 0 : k.label) : s.value = m.value.map((k) => k == null ? void 0 : k.label);
    }
    function A() {
      let k;
      return y ? k = window[e.storage].getItem(e.sKey + "_" + y) : k = window[e.storage].getItem(e.sKey), k;
    }
    function U() {
      var J;
      let k = A();
      if (k) {
        if (k = JSON.parse(decodeURI(k)), (k == null ? void 0 : k.length) !== ((J = s.value) == null ? void 0 : J.length))
          return !0;
        for (let E of k)
          if (s.value.indexOf(E) === -1)
            return !0;
      } else
        return !0;
      return !1;
    }
    return (k, J) => {
      const E = re("Icon"), q = re("Checkbox"), b = re("CheckboxGroup");
      return be((w(), $("div", xo, [
        R("div", {
          ref_key: "buttonRef",
          ref: l,
          class: "tabSetBt",
          onClick: L
        }, [
          Q(E, {
            type: "md-settings",
            size: "17"
          }),
          R("span", Io, j(c(M)("r.tabSetting")), 1)
        ], 512),
        (w(), te(Bn, {
          to: "body",
          disabled: !e.transfer
        }, [
          be(R("div", {
            ref_key: "popperRef",
            ref: r,
            class: "tabSetCard",
            style: he({ width: e.width, backgroundColor: e.bg })
          }, [
            R("div", Ro, [
              Q(q, {
                indeterminate: c(o),
                modelValue: c(f),
                "onUpdate:modelValue": J[0] || (J[0] = (x) => Ee(f) ? f.value = x : null),
                onClick: Ue(D, ["prevent"])
              }, {
                default: fe(() => [
                  Le(j(c(M)("r.all")), 1)
                ]),
                _: 1
              }, 8, ["indeterminate", "modelValue"]),
              R("div", {
                class: "btnR",
                style: { float: "right", display: "inline-block" },
                onClick: K
              }, [
                J[2] || (J[2] = R("span", { class: "iconfont-r icon-r-save" }, null, -1)),
                R("span", null, j(c(M)("r.save")), 1)
              ])
            ]),
            Q(b, {
              modelValue: c(s),
              "onUpdate:modelValue": J[1] || (J[1] = (x) => Ee(s) ? s.value = x : null)
            }, {
              default: fe(() => [
                (w(!0), $(ke, null, _e(c(p), (x, X) => (w(), te(q, {
                  class: "setItem",
                  label: x && x.label,
                  key: "tabSet_" + e.sKey + X,
                  disabled: x && x.disabled
                }, null, 8, ["label", "disabled"]))), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ], 4), [
            [Ce, c(u)]
          ])
        ], 8, ["disabled"]))
      ])), [
        [c(Zl), B]
      ]);
    };
  }
});
function Oo(t) {
  return t.replace(/_(\w)/g, function(i, n) {
    return n.toUpperCase();
  });
}
function Ws(t) {
  let i = document.createElement("div");
  return i.textContent !== void 0 ? i.textContent = t : i.innerText = t, i.innerHTML;
}
function js(t) {
  let i = document.createElement("div");
  return i.innerHTML = t, i.innerText || i.textContent;
}
function Ll(t) {
  return new Promise((i) => {
    let n = new FileReader();
    n.readAsDataURL(t), n.onloadend = () => {
      i(n.result);
    };
  });
}
function ln(t) {
  return (t == null ? void 0 : t.split(".").pop().toLocaleLowerCase()) || "";
}
function gt(t) {
  return Z(t) === "String" && t.indexOf("image") > -1;
}
function xl(t) {
  const i = ln(t);
  let n = "ios-document-outline";
  return ["gif", "jpg", "jpeg", "png", "bmp", "webp"].indexOf(i) > -1 ? n = "ios-image" : ["mp4", "m3u8", "rmvb", "avi", "swf", "3gp", "mkv", "flv"].indexOf(i) > -1 ? n = "ios-film" : ["mp3", "wav", "wma", "ogg", "aac", "flac"].indexOf(i) > -1 ? n = "ios-musical-notes" : ["doc", "txt", "docx", "pages", "epub", "pdf"].indexOf(i) > -1 ? n = "md-document" : ["numbers", "csv", "xls", "xlsx"].indexOf(i) > -1 ? n = "ios-stats" : ["keynote", "ppt", "pptx"].indexOf(i) > -1 && (n = "ios-videocam"), n;
}
function Ao(t, i) {
  let n = document.createElement("a");
  n.href = i, n.download = t, Po(n);
}
function Po(t) {
  let i = document.createEvent("MouseEvents");
  i.initMouseEvent("click", !0, !1, window, 0, 0, 0, 0, 0, !1, !1, !1, !1, 0, null), t.dispatchEvent(i);
}
function sl({
  group: t,
  condition: i,
  pathKey: n,
  childKey: e = "children",
  path: l = []
}) {
  if (t && On(t)) {
    if (An(i)) {
      if (dt(t)) {
        let r = t, o = we(l);
        if (i(r))
          return n && r[n] && o.push(r[n]), o;
        if (r[e] && !Ke(r[e])) {
          n && r[n] && o.push(r[n]);
          let f = sl({
            group: r[e],
            condition: i,
            pathKey: n,
            childKey: e,
            path: o
          });
          if (!Ke(f))
            return f;
        }
      } else if (Array.isArray(t))
        for (let r of t) {
          let o = we(l);
          if (i(r))
            return n && r[n] ? o.push(r[n]) : o.push(String(t.indexOf(r))), o;
          if (r[e] && r[e].length > 0) {
            n && r[n] ? o.push(r[n]) : o.push(String(t.indexOf(r)));
            let f = sl({
              group: r[e],
              condition: i,
              pathKey: n,
              childKey: e,
              path: o
            });
            if (!Ke(f))
              return f;
          }
        }
    } else if (Array.isArray(t))
      for (let r of t) {
        let o = we(l);
        if (r === i)
          return o.push(String(t.indexOf(r))), o;
      }
  }
  return [];
}
function Mo(t, i = 12) {
  if (Z(t) === "String" && t.length > 0) {
    let n = document.createElement("span");
    n.style.fontSize = i + "px", n.style.fontFamily = "inherit", n.innerHTML = t, n.style.opacity = "0", n.style.position = "fixed", n.style.top = "3000px", document.body.append(n);
    const e = n.clientWidth;
    return document.body.removeChild(n), e;
  }
  return 0;
}
function qs(t) {
  return t === "" ? null : t;
}
function Xs(t) {
  var i;
  t = t || window.Event, t != null && t.stopPropagation ? (i = t.stopPropagation) == null || i.call(t) : t && (t.cancelBubble = !0);
}
const Je = /* @__PURE__ */ new Map();
let $o = 0;
function rl({
  height: t,
  width: i = 416,
  title: n,
  content: e,
  onOk: l,
  onCancel: r,
  onClose: o,
  okText: f,
  cancelText: u,
  noWarnIcon: h,
  footerAlign: p,
  cancelBt: m = !0
}) {
  const s = (...L) => lt.apply(this, L);
  let g = (t && Number(t) - 90 > 100 ? Number(t) - 90 + "px" : 0) || "100px", _ = Z(e) === "String";
  const I = typeof e == "function", C = "msgbox_" + ++$o;
  Je.set(C, !1), st.warning({
    width: i,
    footerHide: !0,
    render: () => Ae(
      "div",
      {
        class: "customMessageBox",
        style: {
          height: g
        }
      },
      [
        Ae(
          "div",
          {
            class: "containerN"
          },
          [
            Ae(
              "div",
              {
                class: "titleN"
              },
              [
                Ae("span", n || s("r.info.title")),
                Ae(
                  Xt,
                  {
                    class: "fr closeN",
                    type: "text",
                    onClick() {
                      Je.get(C) || (st.remove(), Je.delete(C), o && Z(o) === "Function" && o());
                    }
                  },
                  () => Ae("i", {
                    class: "ivu-icon ivu-icon-ios-close",
                    style: {
                      fontSize: "30px"
                    }
                  })
                )
              ]
            ),
            Ae(
              "div",
              {
                class: "contentN",
                style: {
                  textAlign: _ ? "center" : "left"
                }
              },
              [
                Ae("i", {
                  class: _ && !h ? "ivu-icon ivu-icon-ios-alert-outline" : "hide",
                  style: {
                    fontSize: "60px",
                    color: "#f8bb86"
                  }
                }),
                Ae("div", { class: "msgBoxConO" }, I ? [e(Ae)] : e || s("r.info.text"))
              ]
            ),
            Ae(
              "div",
              {
                class: "footerN",
                style: {
                  textAlign: p || "center"
                }
              },
              [
                Ae(
                  Xt,
                  {
                    class: "okBtN",
                    onClick(L) {
                      var K, B, D, A, U, v, N, O, ee;
                      if (l && typeof l == "function") {
                        const G = l();
                        if (G && Z(G) === "Promise") {
                          Je.set(C, !0);
                          const k = (L == null ? void 0 : L.currentTarget) || (L == null ? void 0 : L.target);
                          if (k) {
                            (B = (K = k.classList) == null ? void 0 : K.add) == null || B.call(K, "ivu-btn-loading"), (A = (D = k.nextSibling) == null ? void 0 : D.setAttribute) == null || A.call(D, "disabled", "disabled");
                            const J = (N = (v = (U = k.parentElement) == null ? void 0 : U.parentElement) == null ? void 0 : v.querySelector) == null ? void 0 : N.call(v, ".titleN .closeN");
                            (ee = (O = J == null ? void 0 : J.classList) == null ? void 0 : O.add) == null || ee.call(O, "disabled");
                          }
                          Promise.resolve(G).then(() => {
                            Je.set(C, !1), st.remove(), Je.delete(C);
                          }).catch(() => {
                            Je.set(C, !1), st.remove(), Je.delete(C);
                          });
                        } else
                          st.remove(), Je.delete(C);
                      }
                    }
                  },
                  () => [
                    Ae("i", {
                      class: "ivu-load-loop ivu-icon ivu-icon-ios-loading"
                    }),
                    Ae("span", f || s("r.confirm"))
                  ]
                ),
                Ae(
                  Xt,
                  {
                    class: ["cancelBtN", !m && "hide"],
                    onClick() {
                      Je.get(C) || (st.remove(), Je.delete(C), Z(r) === "Function" && r && r());
                    }
                  },
                  () => u || s("r.cancel")
                )
              ]
            )
          ]
        )
      ]
    )
  });
}
const Fo = window.location.origin;
let Nt = null;
const Il = (...t) => lt.apply(Nt, t);
let Xe = el.create({
  baseURL: Fo,
  withCredentials: !0
  // 允许携带cookie
});
function No() {
  console.info(
    "store为空，请在安装插件时传入store实例，vuex：app.use(plugRQw,{store})，Pinia：app.use(plugRQw,{useStore})"
  );
}
Xe.interceptors.request.use(
  (t) => t,
  (t) => Promise.reject(t)
);
function Rl() {
  var t, i;
  if (Xe.store)
    if (typeof Xe.store == "function") {
      const n = Xe.store();
      n.logout && n.logout();
    } else
      (i = (t = Xe.store) == null ? void 0 : t.dispatch) == null || i.call(t, "logout");
  else
    No();
}
Xe.interceptors.response.use(
  (t) => {
    var i, n;
    return Nt && (((i = t == null ? void 0 : t.data) == null ? void 0 : i.code) === 403 || ((n = t == null ? void 0 : t.data) == null ? void 0 : n.code) === 409) && rl({
      content: Il("r.http." + t.data.code),
      onOk: Rl
    }), t;
  },
  (t) => {
    var i, n;
    return Nt && (((i = t == null ? void 0 : t.response) == null ? void 0 : i.status) === 403 || ((n = t == null ? void 0 : t.response) == null ? void 0 : n.status) === 409) && rl({
      content: Il("r.http." + t.response.status),
      onOk: Rl
    }), console.warn("请求出错：", t), Promise.reject(t);
  }
);
function ot(t, i, n, e) {
  if (e != null && e.spin && $t(!1), t) {
    let l = t.data;
    if (l !== void 0) {
      Array.isArray(n) || (n = []);
      for (let r of n) {
        if (typeof l != "object") {
          console.error("请求返回结果不是对象，不可获取成员变量");
          break;
        }
        if (l = l[r], l === void 0) {
          console.error("从请求返回结果获取成员出错，找不到该字段：", r);
          break;
        }
      }
      return l;
    }
    return i && console.warn(i), !1;
  }
  return i && console.warn(i), !1;
}
function Do(t, i, n, e, l, r, o) {
  return new Promise((f, u) => {
    switch (t) {
      case "get":
        Xe.get(i, { params: n }).then((p) => {
          let m = ot(p, e, l, r);
          m ? f(m) : u(p);
        }).catch((p) => {
          ot({}, e, l, r), u(p);
        });
        break;
      case "delete":
        let h = o ? "params" : "data";
        Xe.delete(i, { [h]: n }).then((p) => {
          let m = ot(p, e, l, r);
          m ? f(m) : u(p);
        }).catch((p) => {
          ot({}, e, l, r), u(p);
        });
        break;
      case "post":
        Xe.post(i, n, r).then((p) => {
          let m = ot(p, e, l, r);
          m ? f(m) : u(p);
        }).catch((p) => {
          ot({}, e, l, r), u(p);
        });
        break;
      case "put":
        Xe.put(i, n, r).then((p) => {
          let m = ot(p, e, l, r);
          m ? f(m) : u(p);
        }).catch((p) => {
          ot({}, e, l, r), u(p);
        });
        break;
    }
  });
}
function Lt(t, i, n = {}, e, l, r, o) {
  return new Promise((f, u) => {
    var h;
    if (i) {
      r && r.spin && $t(!0);
      let p = i;
      if (window != null && window.g) {
        const y = window.g;
        let g = Object.keys(y).filter((_) => {
          var I;
          return ((I = _ == null ? void 0 : _.indexOf) == null ? void 0 : I.call(_, "URL")) > -1;
        }).map((_) => {
          var I;
          return (I = _.replace) == null ? void 0 : I.call(_, "URL", "");
        });
        for (let _ of g) {
          let I = new RegExp("^/" + _ + "(?=/.*$)", "i");
          if (I.test(i) && y[_ + "URL"]) {
            p = y[_ + "URL"] + i.replace(I, "");
            break;
          }
        }
      }
      let m;
      if (((h = r == null ? void 0 : r.headers) == null ? void 0 : h["Content-Type"]) === "multipart/form-data")
        m = n;
      else if (Array.isArray(n) ? m = [] : m = {}, n && !Ke(n))
        if (Array.isArray(n)) {
          m = [];
          for (let y of n)
            (y || y === 0 || y === !1 || y === "" && r && !r.noEmptyStr || y === null && (r != null && r.keepNull)) && m.push(y);
        } else {
          m = {};
          for (let y in n)
            n.hasOwnProperty(y) && (n[y] || n[y] === 0 || n[y] === !1 || n[y] === "" && r && !r.noEmptyStr || n[y] === null && (r != null && r.keepNull)) && (m[y] = n[y]);
        }
      let s = t.toLowerCase();
      Do(s, p, m, e, l, r, o).then((y) => {
        f(y);
      }).catch((y) => {
        u(y);
      });
    } else
      console.error("没有请求地址:url"), u("没有请求地址:url");
  });
}
const Ze = {
  /**
   * @description 初始化该请求插件，单独引入的话调用一次后，方可实现spin等功能，默认在该库安装时已自动化初始化了该请求插件
   * @function
   * @param {object} store 项目中vuex的store，或pinia的useStore
   * @param app 当前vue实例
   */
  init(t, i) {
    Xe.store = t, Nt = i.config.globalProperties;
  },
  post(t, i, n, e, l) {
    return new Promise((r, o) => {
      Lt("post", t, i, n, e, l).then((f) => {
        r(f);
      }).catch((f) => {
        o(f);
      });
    });
  },
  put(t, i, n, e, l) {
    return new Promise((r, o) => {
      Lt("put", t, i, n, e, l).then((f) => {
        r(f);
      }).catch((f) => {
        o(f);
      });
    });
  },
  get(t, i, n, e, l) {
    return new Promise((r, o) => {
      Lt("get", t, i, n, e, l).then((f) => {
        r(f);
      }).catch((f) => {
        o(f);
      });
    });
  },
  delete(t, i, n, e, l, r = !0) {
    return new Promise((o, f) => {
      Lt("delete", t, i, n, e, l, r).then((u) => {
        o(u);
      }).catch((u) => {
        f(u);
      });
    });
  },
  all: el.all,
  spread: el.spread,
  config: Xe
}, Eo = {
  key: 0,
  class: "pageTotal"
}, Uo = {
  key: 1,
  class: "pageProSize"
}, nn = /* @__PURE__ */ ve({
  __name: "PagePro",
  props: {
    modelValue: { default: 1 },
    total: { default: 0 },
    pageSize: { default: 10 },
    size: { default: "default" },
    pageSizeOpts: { default: () => {
      var t;
      return ((t = Re()) == null ? void 0 : t.pageSizes) || [10, 20, 50, 100];
    } },
    showTotal: { type: Boolean, default: () => {
      var t;
      return (t = Re()) == null ? void 0 : t.pageShowTotal;
    } },
    showSizer: { type: Boolean, default: () => {
      var t;
      return (t = Re()) == null ? void 0 : t.pageShowSizer;
    } },
    transfer: { type: Boolean, default: !0 },
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "on-change", "on-page-size-change"],
  setup(t, { emit: i }) {
    var s;
    const n = i, e = z(), l = t, r = ((s = Re == null ? void 0 : Re()) == null ? void 0 : s.fontSizeBase) || 14, o = z(16), f = W({
      get() {
        return l.modelValue;
      },
      set(y) {
        n("update:modelValue", y), n("on-change", y);
      }
    }), u = W({
      get() {
        return l.pageSize;
      },
      set(y) {
        n("on-page-size-change", y), f.value !== 1 && (f.value = 1);
      }
    }), h = W(() => {
      const y = Mo(String(l.total || 0), r) + o.value + 2;
      return y < 32 ? 32 : y;
    });
    Be(
      h,
      (y) => {
        Fe(function() {
          m(y);
        });
      },
      { immediate: !0 }
    );
    function p() {
      var C, L, K;
      const y = (K = (L = (C = e.value) == null ? void 0 : C.$el) == null ? void 0 : L.querySelector) == null ? void 0 : K.call(L, "input");
      if (!y)
        return 16;
      const g = window.getComputedStyle(y), _ = g == null ? void 0 : g.paddingLeft, I = g == null ? void 0 : g.paddingRight;
      return !_ || !I ? 16 : Number(_.replace("px", "")) + Number(I.replace("px", ""));
    }
    function m(y) {
      var _, I, C;
      const g = (C = (I = (_ = e.value) == null ? void 0 : _.$el) == null ? void 0 : I.querySelector) == null ? void 0 : C.call(I, "input");
      g != null && g.style && (g.style.width = `${y}px`);
    }
    return We(() => {
      o.value = p();
    }), (y, g) => {
      const _ = re("Page"), I = re("Option"), C = re("Select");
      return w(), $("div", {
        class: ye(["pagePro", { pageProDefault: l.size === "default" }])
      }, [
        l.showTotal ? (w(), $("span", Eo, j(c(M)("r.total") + " ") + j(l.total) + j(" " + c(M)("r.items")), 1)) : se("", !0),
        Q(_, {
          ref_key: "pageRef",
          ref: e,
          modelValue: c(f),
          "onUpdate:modelValue": g[0] || (g[0] = (L) => Ee(f) ? f.value = L : null),
          "page-size": c(u),
          total: l.total,
          size: l.size,
          "page-size-opts": l.pageSizeOpts,
          disabled: l.disabled,
          simple: ""
        }, null, 8, ["modelValue", "page-size", "total", "size", "page-size-opts", "disabled"]),
        l.showSizer ? (w(), $("div", Uo, [
          Q(C, {
            modelValue: c(u),
            "onUpdate:modelValue": g[1] || (g[1] = (L) => Ee(u) ? u.value = L : null),
            size: l.size,
            transfer: l.transfer,
            disabled: l.disabled
          }, {
            default: fe(() => [
              (w(!0), $(ke, null, _e(l.pageSizeOpts, (L) => (w(), te(I, {
                value: L,
                key: L
              }, {
                default: fe(() => [
                  Le(j(L) + " " + j(c(M)("r.page")), 1)
                ]),
                _: 2
              }, 1032, ["value"]))), 128))
            ]),
            _: 1
          }, 8, ["modelValue", "size", "transfer", "disabled"])
        ])) : se("", !0)
      ], 2);
    };
  }
}), Ko = {
  class: "btTablePage fullHeight flexColumnBox",
  ref: "tableBox"
}, zo = { class: "topBtn" }, Go = { class: "tableContainer growFlexItem" }, Ho = { class: "fullHeight relativeBox" }, Wo = { class: "pageContainer" }, ul = /* @__PURE__ */ ve({
  __name: "BtTablePage",
  props: {
    url: { default: "" },
    method: { default: "get" },
    searchData: { default: () => ({}) },
    columns: { default: () => [] },
    dataHandler: {},
    selection: { type: Boolean, default: !1 },
    radio: { type: Boolean, default: !1 },
    selectionFixed: { type: [String, Boolean], default: !1 },
    rowClickSelect: { type: Boolean, default: !0 },
    data: { default: () => [] },
    sortable: { default: "" },
    initData: { type: Boolean, default: !0 },
    highlightRow: { type: Boolean, default: !1 },
    rowClickNum: { default: -1 },
    tableEmptyTdHandle: { type: Boolean, default: !1 },
    noBorderTable: { type: Boolean, default: !1 },
    orderDefault: { default: "desc" },
    orderKey: { default: "id" },
    orderKeyFormat: { default: "underline" },
    getDataLoading: { type: Boolean, default: !1 },
    showTopRow: { type: Boolean, default: !1 },
    lightHead: { type: Boolean, default: !1 },
    noPage: { type: Boolean, default: !1 },
    usePagePro: { type: Boolean, default: () => {
      var t;
      return (t = Re()) == null ? void 0 : t.btTablePageUsePagePro;
    } },
    showTotal: { type: Boolean, default: () => {
      var t;
      return (t = Re()) == null ? void 0 : t.pageShowTotal;
    } },
    showSizer: { type: Boolean, default: () => {
      var t;
      return (t = Re()) == null ? void 0 : t.pageShowSizer;
    } },
    pageSize: { default: 10 },
    pageComponentSize: { default: "default" },
    noElevator: { type: Boolean, default: !1 }
  },
  emits: ["on-selection-change", "on-data-change"],
  setup(t, { expose: i, emit: n }) {
    var je;
    const e = n;
    ({ ...$n });
    const l = t, r = ((je = Re()) == null ? void 0 : je.pageSizes) || [10, 20, 50, 100], o = z(l.data), f = z(
      localStorage.getItem("btPageSize") && Number(localStorage.getItem("btPageSize")) || l.pageSize
    ), u = z(1), h = z(0);
    let p = [], m, s, y = z(l.orderKey), g = z(l.orderDefault);
    const _ = z(300), I = W(() => {
      for (let S of l.columns)
        if (S != null && S.fixed)
          return !0;
      return !1;
    }), C = W(() => l.selectionFixed || I.value), L = W(() => {
      let S = {
        ...l.searchData,
        current: u.value,
        size: f.value
      };
      return l.sortable === "custom" && (l.orderKeyFormat === "underline" ? S[g.value] = Wl(y.value) : l.orderKeyFormat === "camelcase" && (S[g.value] = Oo(y.value))), S;
    }), K = W(() => {
      let S = l.columns.filter((T) => T && T.type !== "selection");
      if (l.selection || l.radio) {
        let T;
        l.radio ? T = {
          title: " ",
          width: 65,
          render: (ne, P) => Ae(Fn, {
            modelValue: P.row.btChecked
          })
        } : T = {
          type: "selection",
          width: 60
        }, l.selectionFixed && (T.fixed = l.selectionFixed), S.unshift(T);
      }
      return S.forEach((T) => {
        var ne;
        T && (l.sortable === "custom" ? T.key && T.sortable !== !0 && T.sortable !== !1 && (T.sortable = "custom") : T.sortable = !1, T.align || (T.align = ((ne = Re()) == null ? void 0 : ne.btTablePageAlign) || "center"));
      }), S.forEach((T) => {
        T != null && T.key && T.render === void 0 && (T.tooltip ? T.render = Jl(T.key, l.tableEmptyTdHandle) : T.render = (ne, P) => {
          let ce = "";
          return T != null && T.key && (ce = P.row[T.key]), l.tableEmptyTdHandle ? Ae("span", ce === "" ? "--" : ce ?? "--") : Ae("span", ce);
        });
      }), S;
    }), B = W({
      get() {
        return o.value.map((S, T) => Object.assign({}, S, {
          btKey: "bt-" + T,
          btChecked: !!S.btChecked
        }));
      },
      set(S) {
        o.value = S;
      }
    }), D = W(() => p.map((S) => S == null ? void 0 : S.id)), A = W(() => p.map((S) => S == null ? void 0 : S.btKey)), U = z(), v = z();
    Be(() => l.searchData, N, { deep: !0 }), Be(
      () => l.orderDefault,
      (S) => {
        g.value = S;
      }
    ), Be(
      () => l.orderKey,
      (S) => {
        y.value = S;
      }
    );
    function N() {
      u.value = 1, Se();
    }
    function O() {
      l.initData && Se();
    }
    function ee(S) {
      o.value.unshift(we(S)), De(() => {
        var T, ne;
        (ne = (T = U.value) == null ? void 0 : T.clickCurrentRow) == null || ne.call(T, 0);
      }, 100);
    }
    function G(S, T, ne) {
      let P = null;
      if (typeof T == "number" ? P = T : T && (P = s), P !== null) {
        let ce = o.value[P];
        for (let ae in S)
          S.hasOwnProperty(ae) && (ce[ae] = S[ae]);
        ne && De(() => {
          var ae, ue;
          (ue = (ae = U.value) == null ? void 0 : ae.clickCurrentRow) == null || ue.call(ae, P);
        }, 10);
      }
    }
    function k(S) {
      o.value.splice(S, 1), De(() => {
        var T, ne;
        (ne = (T = U.value) == null ? void 0 : T.clickCurrentRow) == null || ne.call(T, 0);
      }, 100);
    }
    function J(S, T) {
      var ne, P;
      S.btChecked && l.radio || (l.selection || l.radio) && l.rowClickSelect && ((P = (ne = U.value) == null ? void 0 : ne.toggleSelect) == null || P.call(ne, T));
    }
    function E(S, T) {
      m = T.btKey, s = Number(T.btKey.split("-")[1]), l.radio && (o.value[s].btChecked = !0);
    }
    function q(S) {
      if (l.radio)
        for (let T of B.value)
          T != null && T.btKey && T.btKey !== m && (o.value[Number(T.btKey.split("-")[1])].btChecked = !1);
      p = S, e("on-selection-change", S);
    }
    function b() {
      return we(p);
    }
    function x() {
      Se();
    }
    function X(S) {
      f.value = S, localStorage.setItem("btPageSize", String(S)), u.value === 1 && Se();
    }
    function H({ key: S, order: T }) {
      T === "normal" ? (y.value = l.orderKey, g.value = l.orderDefault) : (y.value = S, g.value = T), u.value = 1, xe();
    }
    function oe(S) {
      var ne, P, ce, ae, ue, Oe, Ye, nt;
      const T = S;
      if (typeof T == "number")
        me(), s = T, m = (P = (ne = B.value) == null ? void 0 : ne[T]) == null ? void 0 : P.btKey, (ae = (ce = U.value) == null ? void 0 : ce.clickCurrentRow) == null || ae.call(ce, T);
      else if (Array.isArray(T)) {
        if (l.radio || !l.selection)
          return;
        me();
        for (let qe of T)
          (Oe = (ue = U.value) == null ? void 0 : ue.clickCurrentRow) == null || Oe.call(ue, qe);
      } else if (typeof T == "function")
        for (let qe = 0; qe < B.value.length; qe++) {
          const Tt = B.value[qe];
          T(Tt) && ((nt = (Ye = U.value) == null ? void 0 : Ye.clickCurrentRow) == null || nt.call(Ye, qe));
        }
    }
    function me() {
      var S, T;
      if (l.radio) {
        if (A.value.length > 0 && B.value.length > 0) {
          let ne = A.value[0].split("-")[1];
          B.value[ne].btChecked = !1;
        }
      } else
        (T = (S = U.value) == null ? void 0 : S.selectAll) == null || T.call(S, !1);
      p.length > 0 && (p = [], e("on-selection-change", [])), m = null, s = null;
    }
    function ge() {
      o.value = [], me(), u.value = 1, h.value = 0;
    }
    function xe(S, T, ne) {
      return new Promise((P) => {
        S && (g.value = S), T && (y.value = T), l.url ? Ze[l.method](l.url, L.value, "", [], { spin: l.getDataLoading }).then((ce) => {
          var ue, Oe;
          let ae;
          ne || me(), typeof l.dataHandler == "function" ? ae = l.dataHandler(ce) : ae = ce, ae.data ? (ae.data.records || ae.data.records === null ? o.value = ae.data.records || [] : ae.data.page ? (ae.data.page.records || ae.data.page.records === null) && (o.value = ae.data.page.records || []) : ae.data.data ? (ae.data.data.records || ae.data.data.records === null) && (o.value = ae.data.data.records || []) : o.value = ae.data, h.value = ((ue = ae.data.page) == null ? void 0 : ue.total) || ((Oe = ae.data.data) == null ? void 0 : Oe.total) || ae.data.total || ae.total || 0, h.value === 0 && u.value > 1 && o.value && o.value.length === 0 ? u.value = 1 : u.value > 1 && h.value <= (u.value - 1) * f.value && (u.value--, Fe(function() {
            xe(S, T);
          })), e("on-data-change", ae), P(ae)) : (console.warn("请求返回数据有误，无法使用"), ge(), e("on-data-change", ae));
        }).catch((ce) => {
          me(), ge(), e("on-data-change", ce);
        }) : console.warn("没有有效的请求地址，无法获取表格数据");
      });
    }
    function Se(S, T, ne) {
      l.radio && (S || l.rowClickNum !== -1) ? xe(T, ne, S).then(() => {
        o.value.length > 0 && De(() => {
          var P, ce, ae, ue;
          S ? (ce = (P = U.value) == null ? void 0 : P.clickCurrentRow) == null || ce.call(P, s || 0) : (ue = (ae = U.value) == null ? void 0 : ae.clickCurrentRow) == null || ue.call(ae, l.rowClickNum);
        }, 10);
      }) : xe();
    }
    function Te() {
      _.value < 50 ? De(Te, 100) : De(le, 10);
    }
    function le() {
      var S;
      _.value = ((S = v.value) == null ? void 0 : S.clientHeight) || 0;
    }
    function Ve() {
      var S, T;
      le(), (T = (S = U.value) == null ? void 0 : S.handleResize) == null || T.call(S);
    }
    const Ne = zt(Ve, 300);
    return We(() => {
      O(), C.value && (Te(), window.addEventListener("resize", Ne));
    }), Et(() => {
      Ne.cancel(), C.value && window.removeEventListener("resize", Ne);
    }), i({
      dataS: B,
      selectedIds: D,
      addRow: ee,
      setRowData: G,
      deleteRow: k,
      getSelected: b,
      selectRow: oe,
      clearSelect: me,
      clearTableData: ge,
      getTableData: xe,
      getDataAndClickRow: Se
    }), (S, T) => {
      const ne = re("Table"), P = re("Page");
      return w(), $("div", Ko, [
        be(R("div", zo, [
          $e(S.$slots, "tableSetting"),
          $e(S.$slots, "topMsg"),
          $e(S.$slots, "topBtnGroup")
        ], 512), [
          [Ce, l.showTopRow]
        ]),
        R("div", Go, [
          R("div", Ho, [
            R("div", {
              ref_key: "tableContainerLOI",
              ref: v,
              class: "fullFlowContent"
            }, [
              Q(ne, ht({
                ref_key: "tableRef",
                ref: U
              }, S.$attrs, {
                height: c(C) && c(_) || null,
                class: { noBorderTable: l.noBorderTable, fullHeightTable: !c(C), lightHeadO: l.lightHead },
                columns: c(K),
                data: c(B),
                "highlight-row": l.radio || l.highlightRow,
                onOnSelect: E,
                onOnSelectionChange: q,
                onOnSortChange: H,
                onOnRowClick: J
              }), null, 16, ["height", "class", "columns", "data", "highlight-row"])
            ], 512)
          ])
        ]),
        be(R("div", Wo, [
          l.usePagePro ? (w(), te(nn, {
            key: 0,
            modelValue: c(u),
            "onUpdate:modelValue": T[0] || (T[0] = (ce) => Ee(u) ? u.value = ce : null),
            total: c(h),
            showTotal: l.showTotal,
            pageSize: c(f),
            showSizer: l.showSizer,
            pageSizeOpts: c(r),
            size: l.pageComponentSize,
            onOnChange: x,
            onOnPageSizeChange: X
          }, null, 8, ["modelValue", "total", "showTotal", "pageSize", "showSizer", "pageSizeOpts", "size"])) : (w(), te(P, {
            key: 1,
            modelValue: c(u),
            "onUpdate:modelValue": T[1] || (T[1] = (ce) => Ee(u) ? u.value = ce : null),
            total: c(h),
            pageSize: c(f),
            pageSizeOpts: c(r),
            showSizer: l.showSizer,
            showTotal: l.showTotal,
            size: l.pageComponentSize,
            showElevator: !l.noElevator,
            onOnChange: x,
            onOnPageSizeChange: X
          }, null, 8, ["modelValue", "total", "pageSize", "pageSizeOpts", "showSizer", "showTotal", "size", "showElevator"]))
        ], 512), [
          [Ce, !l.noPage]
        ])
      ], 512);
    };
  }
}), an = /* @__PURE__ */ ve({
  __name: "SelectInput",
  props: {
    modelValue: { default: () => ({
      key: null,
      val: null
    }) },
    labelWidth: { default: 160 },
    labelTextAlign: { default: "right" },
    itemWidth: { default: 200 },
    selectOption: { default: () => [] },
    placeholder: {},
    clearable: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "on-change"],
  setup(t, { emit: i }) {
    const n = i, e = t, { onCompositionStart: l, onCompositionEnd: r, handleChange: o } = Gt(), f = W({
      get() {
        var y;
        return (y = e.modelValue) == null ? void 0 : y.key;
      },
      set(y) {
        let g = {
          key: y,
          val: null
        };
        f.value && f.value !== y && (g.beforeKey = f.value), n("update:modelValue", g), n("on-change", g);
      }
    }), u = W({
      get() {
        return e.modelValue && e.modelValue.val || null;
      },
      set(y) {
        n("update:modelValue", {
          key: f.value,
          val: y
        });
      }
    }), h = W(() => ({
      width: e.labelWidth + "px",
      textAlign: e.labelTextAlign
    })), p = W(() => ({
      width: typeof e.itemWidth == "number" ? e.itemWidth + "px" : e.itemWidth
    }));
    function m(y) {
      o(() => {
        y != null && y.target && y.target.value !== void 0 && s({
          key: f.value,
          val: y.target.value
        });
      });
    }
    const s = zt((y) => {
      n("on-change", y);
    }, 500);
    return ut(() => {
      s.cancel();
    }), (y, g) => {
      const _ = re("Option"), I = re("Select"), C = re("Input");
      return w(), $("div", null, [
        Q(I, {
          modelValue: c(f),
          "onUpdate:modelValue": g[0] || (g[0] = (L) => Ee(f) ? f.value = L : null),
          style: he(c(h)),
          disabled: !!e.disabled,
          transfer: ""
        }, {
          default: fe(() => [
            (w(!0), $(ke, null, _e(e.selectOption, (L, K) => (w(), te(_, {
              value: L == null ? void 0 : L.val,
              label: L == null ? void 0 : L.label,
              key: "selectInputOp" + (L == null ? void 0 : L.value) + K,
              style: he({ textAlign: e.labelTextAlign })
            }, null, 8, ["value", "label", "style"]))), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "style", "disabled"]),
        Q(C, {
          modelValue: c(u),
          "onUpdate:modelValue": g[1] || (g[1] = (L) => Ee(u) ? u.value = L : null),
          placeholder: e.placeholder || c(M)("r.pInput"),
          style: he(c(p)),
          clearable: e.clearable,
          disabled: !!e.disabled,
          onCompositionstart: c(l),
          onCompositionend: c(r),
          onOnChange: m
        }, null, 8, ["modelValue", "placeholder", "style", "clearable", "disabled", "onCompositionstart", "onCompositionend"])
      ]);
    };
  }
});
let dl = { securityJsCode: "", key: "" };
function jo({ securityJsCode: t, key: i }) {
  dl.securityJsCode = t, dl.key = i;
}
function Ol(t) {
  return dl[t];
}
const qo = { class: "searchInputWrap" }, Xo = { class: "addressListWrap" }, Jo = { class: "addressList" }, Yo = ["onClick"], Qo = { class: "addressName" }, Zo = {
  key: 0,
  class: "addressDetail"
}, on = /* @__PURE__ */ ve({
  __name: "InputMap",
  props: {
    modelValue: { default: () => ({}) },
    width: { default: "100%" },
    height: {},
    placeholder: {},
    disabled: { type: Boolean, default: !1 },
    showMap: { type: Boolean, default: !0 },
    inputInMap: { type: Boolean, default: !0 }
  },
  emits: ["update:modelValue", "on-change"],
  setup(t, { emit: i }) {
    const n = i, e = t, l = z(""), r = z([]), o = W({
      get() {
        let k;
        return e.modelValue ? e.modelValue.name ? k = we(e.modelValue) : k = {
          ...e.modelValue,
          name: null
        } : k = {
          name: null
        }, k;
      },
      set(k) {
        n("update:modelValue", we(k));
      }
    }), f = W(() => It(e.width) ? e.width + "px" : e.width), u = W(() => It(e.height) ? e.height + "px" : e.height ? e.height : It(e.width) ? e.width * 0.66 + "px" : "200px"), h = W(() => ({
      width: f.value,
      position: "relative"
    })), p = W(() => e.inputInMap ? {
      width: f.value,
      height: u.value,
      marginTop: "6px",
      opacity: e.showMap ? 1 : 0,
      position: e.showMap ? "relative" : "absolute",
      top: e.showMap ? 0 : "-10000px"
    } : {
      width: f.value,
      height: u.value,
      marginTop: "6px"
    });
    Be(
      () => e.modelValue,
      (k) => {
        if (k != null && k.name && (l.value = k.name), e.showMap && k && k.lng && k.lat) {
          if (!D || !A)
            return;
          ee({
            lng: k.lng,
            lat: k.lat,
            name: k.name
          });
        }
      }
    );
    const m = "mapId" + Math.floor(Math.random() * 1e9), s = z(null), y = z(null);
    let g;
    const { onCompositionStart: _, onCompositionEnd: I, handleSearch: C } = Gt();
    function L() {
      y.value && y.value.clientHeight < 10 || !y.value ? De(L, 300) : De(v, 100);
    }
    function K() {
      var k;
      (k = e.modelValue) != null && k.name && (l.value = e.modelValue.name);
    }
    let B, D, A, U;
    function v() {
      Jt.load({
        key: Ol("key"),
        version: "2.0",
        plugins: ["AMap.AutoComplete", "AMap.Geocoder"]
      }).then((k) => {
        B = k, D = new B.Map(m).on("complete", () => {
          var J, E;
          A = new B.Geocoder(), (J = e.modelValue) != null && J.lng && ((E = e.modelValue) != null && E.lat) && ee({
            lng: e.modelValue.lng,
            lat: e.modelValue.lat,
            name: e.modelValue.name
          });
        });
      });
    }
    function N() {
      C(() => {
        if (l.value.trim()) {
          if (e.showMap && !D) {
            console.warn("地图未就绪，请稍后重试");
            return;
          }
          Jt.load({
            key: Ol("key"),
            version: "2.0",
            plugins: ["AMap.AutoComplete"]
          }).then((k) => {
            U || (U = new k.Autocomplete({
              city: "全国",
              type: ""
            })), U.search(l.value, (J, E) => {
              J === "complete" && E.info === "OK" ? r.value = E.tips.slice(0, 10).filter(
                (q) => {
                  var b, x;
                  return q.name && (q.address || ((b = q.location) == null ? void 0 : b.lng) && ((x = q.location) == null ? void 0 : x.lat));
                }
              ).map((q) => {
                var b, x;
                return {
                  name: q.name,
                  address: q.address,
                  lng: (b = q.location) == null ? void 0 : b.lng,
                  lat: (x = q.location) == null ? void 0 : x.lat
                };
              }) : (r.value = [], console.warn("地址搜索失败", E));
            });
          });
        }
      });
    }
    function O(k) {
      l.value = k.name, r.value = [], typeof k.lng == "number" && typeof k.lat == "number" ? (e.showMap && ee({
        name: k.name,
        lng: k.lng,
        lat: k.lat
      }), o.value = {
        name: k.name,
        lng: k.lng,
        lat: k.lat
      }, n("on-change", {
        name: k.name,
        lng: k.lng,
        lat: k.lat
      })) : k.name && (e.showMap ? A == null || A.getLocation(k.name, (J, E) => {
        var q;
        if (J === "complete" && E.info === "OK" && ((q = E.geocodes) == null ? void 0 : q.length) > 0) {
          const b = E.geocodes[0].location;
          ee({
            name: k.name,
            lng: b.lng,
            lat: b.lat
          }), o.value = {
            name: k.name,
            lng: b.lng,
            lat: b.lat
          }, n("on-change", {
            name: k.name,
            lng: b.lng,
            lat: b.lat
          });
        } else
          console.warn("地址地理编码失败", E);
      }) : (o.value = {
        name: k.name
      }, n("on-change", {
        name: k.name
      })));
    }
    function ee({ lng: k, lat: J, name: E }) {
      if (typeof k != "number" || typeof J != "number") {
        console.warn("无效的坐标数据:", { lng: k, lat: J });
        return;
      }
      if (!D) {
        console.warn("地图实例不存在");
        return;
      }
      D == null || D.clearMap();
      let q = new B.LngLat(k, J);
      D == null || D.setCenter(q);
      let b = new B.Marker({
        map: D,
        position: q,
        draggable: !0
      });
      G(k, J), b.on("dragend", () => {
        let x = b.getPosition();
        o.value = {
          name: E || null,
          lng: x.lng,
          lat: x.lat
        }, G(x.lng, x.lat);
      }), b.on("click", (x) => {
        var X, H;
        g && g.open(D, (H = (X = x == null ? void 0 : x.target) == null ? void 0 : X.getPosition) == null ? void 0 : H.call(X));
      }), D == null || D.setFitView();
    }
    function G(k, J) {
      const E = e.inputInMap ? "mapInfoWindowIKJ" : "mapInfoWindowMA";
      A == null || A.getAddress([k, J], (q, b) => {
        q === "complete" && b.info === "OK" && b.regeocode && b.regeocode.formattedAddress ? g = new B.InfoWindow({
          //创建信息窗体
          isCustom: !0,
          content: '<div class="' + E + '">' + b.regeocode.formattedAddress + "</div>",
          offset: new B.Pixel(16, -45),
          closeWhenClickMap: !0
        }) : (g = null, console.warn("地图获取位置信息失败", b));
      });
    }
    return We(() => {
      K(), L();
    }), ut(() => {
      var k;
      D && (D.destroy(), (k = Jt) == null || k.reset(), D = null, A = null, U = null, g = null);
    }), (k, J) => (w(), $("div", {
      style: he(c(h)),
      class: ye(e.inputInMap ? "containerIKJ" : "containerMapAddress")
    }, [
      R("div", qo, [
        Q(c(Nn), {
          ref_key: "mapInputRef",
          ref: s,
          modelValue: c(l),
          "onUpdate:modelValue": J[0] || (J[0] = (E) => Ee(l) ? l.value = E : null),
          class: ye(e.inputInMap && e.showMap ? { mapInputIKJ: !0 } : "searchInput"),
          placeholder: e.placeholder || c(M)("r.search"),
          disabled: e.disabled,
          search: "",
          "enter-button": "",
          onCompositionstart: c(_),
          onCompositionend: c(I),
          onOnEnter: N,
          onOnSearch: N
        }, null, 8, ["modelValue", "class", "placeholder", "disabled", "onCompositionstart", "onCompositionend"]),
        be(R("div", Xo, [
          R("div", Jo, [
            (w(!0), $(ke, null, _e(c(r), (E, q) => (w(), $("div", {
              key: q,
              class: "addressItem",
              onClick: (b) => O(E)
            }, [
              R("span", Qo, j(E.name), 1),
              typeof E.address == "string" ? (w(), $("span", Zo, j(E.address), 1)) : se("", !0)
            ], 8, Yo))), 128))
          ])
        ], 512), [
          [Ce, c(r).length > 0]
        ])
      ]),
      be(R("div", {
        style: he(c(p)),
        ref_key: "mapRef",
        ref: y,
        id: m
      }, null, 4), [
        [Ce, e.showMap]
      ])
    ], 6));
  }
});
var El;
const sn = /* @__PURE__ */ ve({
  __name: "AsyncCascader",
  props: {
    modelValue: {},
    url: { default: (El = window == null ? void 0 : window.g) != null && El.mgrURL ? window.g.mgrURL + "/web/v1/umc/orgs" : "" },
    optionVal: { default: "id" },
    optionLabel: { default: "name" },
    optionFilter: {},
    separator: { default: "/" },
    onlyLastVal: { type: Boolean, default: !0 },
    onlyLastLabel: { type: Boolean, default: !0 },
    filterable: { type: Boolean, default: !1 },
    placeholder: { default: "" },
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "on-label-change"],
  setup(t, { emit: i }) {
    const n = i, e = t, l = z([]), r = W({
      get() {
        let p = e.modelValue;
        return Array.isArray(p) ? we(p) : It(p) ? sl({
          group: l.value,
          condition: (m) => (m == null ? void 0 : m.value) === p,
          pathKey: "value"
        }) : zl(p) ? p.split(e.separator) : [];
      },
      set(p) {
        if (e.onlyLastVal)
          Ke(p) ? (n("update:modelValue", null), n("on-label-change", null)) : n("update:modelValue", Ot(p));
        else {
          if (_t(e.modelValue, p))
            return;
          n("update:modelValue", we(p));
        }
      }
    });
    function o() {
      if (!e.url) {
        console.error("没有用于拉取级联数据的有效接口地址");
        return;
      }
      Ze.get(e.url).then((p) => {
        var s;
        let m = null;
        (s = p == null ? void 0 : p.data) != null && s.records ? m = p.data.records : p != null && p.data ? m = p.data : p && (m = p), m ? (typeof e.optionFilter == "function" && Z(e.optionFilter) === "Function" && (m = e.optionFilter(m)), l.value = f(m)) : console.warn("级联数据错误，不能使用");
      }).catch(() => {
        console.warn("拉取级联数据出错");
      });
    }
    function f(p) {
      let m = [];
      for (let s of p) {
        let y = {
          value: s[e.optionVal],
          label: s[e.optionLabel]
        };
        s != null && s.children && !Ke(s.children) && (y.children = f(s.children)), m.push(y);
      }
      return m;
    }
    function u(p) {
      return e.onlyLastLabel ? Ot(p) : p.join(e.separator);
    }
    function h(p, m) {
      let s = "";
      Ke(m) || (s = m.map((y) => y == null ? void 0 : y.label).join(e.separator)), n("on-label-change", s);
    }
    return We(o), (p, m) => {
      const s = re("Cascader");
      return w(), te(s, {
        data: c(l),
        modelValue: c(r),
        "onUpdate:modelValue": m[0] || (m[0] = (y) => Ee(r) ? r.value = y : null),
        onOnChange: h,
        "change-on-select": "",
        transfer: "",
        disabled: e.disabled,
        "render-format": u,
        placeholder: e.placeholder || c(M)("r.pSelect"),
        filterable: e.filterable
      }, null, 8, ["data", "modelValue", "disabled", "placeholder", "filterable"]);
    };
  }
}), rn = /* @__PURE__ */ ve({
  __name: "AlCascaderMC",
  props: {
    modelValue: {},
    level: { default: 2 },
    disabled: { type: Boolean, default: !1 },
    transfer: { type: Boolean, default: !0 },
    filterable: { type: Boolean, default: !0 },
    separator: { default: "/" },
    placeholder: {}
  },
  emits: ["update:modelValue", "on-name-change"],
  setup(t, { emit: i }) {
    const n = i, e = t, l = W({
      get() {
        if (e.modelValue && (typeof e.modelValue == "string" || typeof e.modelValue == "number")) {
          let r = String(e.modelValue).trim();
          if (/^\d+$/.test(r)) {
            let f = r.substring(0, 2) + "0000000000", u = r.substring(0, 4) + "00000000";
            return [f, u, r];
          }
          return r.indexOf(e.separator) !== -1 ? r.split(e.separator) : [r];
        } else return Array.isArray(e.modelValue) ? we(e.modelValue) : [];
      },
      set(r) {
        if (Ke(r))
          n("update:modelValue", null), n("on-name-change", null);
        else {
          let o = Ot(r), f = "", u = "";
          if (o && (f = o.code), f && f.length < 12) {
            let h = [...f];
            for (; h.length < 12; )
              h.push(0);
            f = h.join("");
          }
          if (Array.isArray(r) && (u = r.map((h) => h == null ? void 0 : h.name).join(e.separator)), f) {
            if (f === e.modelValue)
              return;
            n("update:modelValue", f);
          }
          u && n("on-name-change", u);
        }
      }
    });
    return (r, o) => (w(), te(c(Un), ht(r.$attrs, {
      class: "alCascaderMC",
      modelValue: c(l),
      "onUpdate:modelValue": o[0] || (o[0] = (f) => Ee(l) ? l.value = f : null),
      level: e.level,
      disabled: e.disabled,
      placeholder: e.placeholder || c(M)("r.pSelect"),
      transfer: e.transfer,
      searchable: e.filterable
    }), null, 16, ["modelValue", "level", "disabled", "placeholder", "transfer", "searchable"]));
  }
});
let tt = 0, bt = [];
function un(t, i, n, e) {
  var l, r, o;
  e && (e.innerHTML = ((l = t[i]) == null ? void 0 : l.name) ?? "", (r = t[i]) != null && r.name ? e.classList.contains("hide") && e.classList.remove("hide") : e.classList.contains("hide") || e.classList.add("hide")), n && (n.src = ((o = t[i]) == null ? void 0 : o.src) ?? t[i], tt = i);
}
function Al(t, i, n, e) {
  if (t) {
    let l;
    tt - 1 < 0 ? l = i.length - 1 : l = tt - 1, un(i, l, n, e);
  }
}
function Pl(t, i, n, e) {
  if (t) {
    let l;
    tt + 1 > i.length - 1 ? l = 0 : l = tt + 1, un(i, l, n, e);
  }
}
function kt(t, i = 0) {
  var C, L, K, B, D, A, U;
  const n = (...v) => lt.apply(this, v), e = n("r.closePreview"), l = n("r.fullImg"), r = n("r.last"), o = n("r.next");
  let f, u, h;
  tt = i;
  const p = Array.isArray(t);
  p ? (u = ((C = t[tt]) == null ? void 0 : C.src) ?? t[tt], h = (L = t[tt]) == null ? void 0 : L.name) : u = t, p && t.length > 1 ? f = `${r} ： ←, ↑, A, W | ${o} ： →, ↓, D, S | ${e} ： Esc` : f = `${e} ： Esc`;
  let m = Qt(document.getElementsByTagName("body")), s = document.createElement("div");
  s.setAttribute("class", "fullScreenImgByDom"), s.innerHTML = `<div class='previewInner'><div class='pageFBt left${p && t.length > 1 ? "" : " hide"}'><i class='ivu-icon ivu-icon-ios-arrow-back' title='${r}' ></i></div><img alt='${l}' ><div class='pageFBt right${p && t.length > 1 ? "" : " hide"}'><i class='ivu-icon ivu-icon-ios-arrow-forward' title='${o}' ></i></div><i class='ivu-icon ivu-icon-md-close' title='${e}' ></i></div><p class='pNotice cannotSelect'>${f}</p><p class='pName ${h ? "" : "hide"}'>${h}</p>`;
  const y = s.querySelector("img");
  y && u && (y.src = u);
  function g() {
    let v = Qt(document.getElementsByTagName("body"));
    v && s.parentNode && v.removeChild(s), document.removeEventListener("keyup", I);
    const N = bt.findIndex((O) => O.child === s);
    N > -1 && bt.splice(N, 1);
  }
  (B = (K = s.querySelector(".ivu-icon-md-close")) == null ? void 0 : K.addEventListener) == null || B.call(K, "click", g);
  const _ = s.querySelector(".pName");
  (D = s.querySelector(".pageFBt.left")) == null || D.addEventListener("click", function() {
    Al(p, t, y, _);
  }), (A = s.querySelector(".pageFBt.right")) == null || A.addEventListener("click", function() {
    Pl(p, t, y, _);
  });
  function I(v) {
    const N = bt[bt.length - 1];
    (N == null ? void 0 : N.child) === s && (v.keyCode === 37 || v.keyCode === 38 || v.keyCode === 87 || v.keyCode === 65 ? Al(p, t, y, _) : v.keyCode === 39 || v.keyCode === 40 || v.keyCode === 83 || v.keyCode === 68 ? Pl(p, t, y, _) : v.keyCode === 27 && g());
  }
  bt.push({ child: s, keyupHandler: I }), document.addEventListener("keyup", I), (U = m == null ? void 0 : m.appendChild) == null || U.call(m, s), s.focus({ preventScroll: !0 });
}
const ei = {
  key: 0,
  class: "previewBoxM"
}, ti = { class: "imgLoading" }, li = ["src", "alt"], ni = { class: "deleteModal" }, ai = {
  key: 1,
  class: "previewBoxM"
}, oi = {
  key: 0,
  class: "previewImg"
}, ii = ["src", "alt"], si = { class: "deleteModal" }, ri = {
  key: 2,
  class: "customFileListM"
}, ui = {
  key: 0,
  class: "customFileListItem"
}, di = ["onClick", "title"], ci = { class: "btBoxJ" }, fi = {
  key: 3,
  class: "customFileListM"
}, pi = {
  key: 0,
  class: "customFileListItem"
}, mi = { class: "listLoading" }, hi = ["onClick", "title"], yi = { class: "btBoxJ" };
var Ul;
const dn = /* @__PURE__ */ ve({
  __name: "UploadGroup",
  props: {
    modelValue: { default: () => [] },
    url: { default: (Ul = window == null ? void 0 : window.g) != null && Ul.mgrURL ? window.g.mgrURL + "/web/v1/fsc/file" : "" },
    data: { default: () => ({
      appId: 0,
      moduleId: 0,
      typeId: 0
    }) },
    manualUpload: { type: Boolean, default: !1 },
    maxSize: { default: 0 },
    length: { default: 0 },
    showUploadList: { type: Boolean, default: !0 },
    withCredentials: { type: Boolean, default: !0 },
    multiple: { type: Boolean, default: !1 },
    format: { default: () => [] },
    showImg: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "on-change"],
  setup(t, { emit: i }) {
    const n = i, e = t, l = wt([]), r = wt([]), o = wt([]);
    let f = {};
    const u = z(0), h = z(!1), p = W(() => !e.manualUpload && e.showImg && g.value ? "img" : e.manualUpload && e.showImg && g.value ? "localImg" : e.manualUpload && e.showUploadList && (!e.showImg || !g.value) ? "localList" : !e.manualUpload && e.showUploadList && (!e.showImg || !g.value) ? "list" : ""), m = W(() => e.manualUpload ? "//jsonplaceholder.typicode.com/posts/" : e.url), s = W({
      //文件集合
      get() {
        return e.manualUpload ? y.value : y.value.map((b) => ({ id: b }));
      },
      set(b) {
        e.manualUpload ? y.value = b || [] : y.value = (b == null ? void 0 : b.map((x) => x == null ? void 0 : x.id)) || [];
      }
    }), y = W({
      //文件ID集合
      get() {
        switch (typeof e.modelValue) {
          case "number":
            return [e.modelValue];
          case "string":
            return e.modelValue.indexOf("--") !== -1 ? [] : /^\d*$/.test(e.modelValue) ? [Number(e.modelValue)] : [e.modelValue];
          case "object":
            return Array.isArray(e.modelValue) ? e.modelValue.filter((b) => b !== "--") : Z(e.modelValue) === "File" ? [e.modelValue] : [];
          default:
            return [];
        }
      },
      set(b) {
        if (e.length === 1) {
          let x = Qt(b);
          n("update:modelValue", x ?? null), n("on-change", x ?? null);
        } else
          n("update:modelValue", we(b)), n("on-change", we(b));
      }
    }), g = W(() => {
      let b;
      if (e.manualUpload ? b = s.value : b = r.value, !b)
        return !1;
      for (let x of b) {
        let X;
        if (e.manualUpload ? X = x == null ? void 0 : x.type : X = x == null ? void 0 : x.mimeType, !X || X && !(gt(X) || X === "loading"))
          return !1;
      }
      return !0;
    }), _ = W(() => r.value.filter((b) => gt(b == null ? void 0 : b.mimeType))), I = W(() => _.value.map((b) => ({
      src: e.url + "/" + (b == null ? void 0 : b.id) + "/download?preview=true",
      name: b == null ? void 0 : b.name
    }))), C = W(() => s.value.filter((b) => gt(b == null ? void 0 : b.type)));
    Be(C, async (b) => {
      o.value = await K(b);
    }), Be(
      () => s.value,
      async (b) => {
        if (!h.value && u.value !== b.length && (u.value = b.length), h.value = !1, p.value === "localImg")
          b != null && b.length ? l.value = await K(b) : l.value = [];
        else if (b != null && b.length && p.value !== "localList") {
          let x = we(b);
          const X = we(r.value);
          for (let H of x)
            if ((H == null ? void 0 : H.name) === void 0)
              if (H.id) {
                const oe = Zt(X, (me) => (me == null ? void 0 : me.id) === H.id);
                oe ? (H.name = oe.name, H.mimeType = oe.mimeType) : f.hasOwnProperty(H.id) ? (H.name = f[H.id].name, H.mimeType = f[H.id].mimeType) : (H.mimeType = "loading", Ze.get(e.url + "/" + H.id).then((me) => {
                  var ge, xe, Se, Te, le, Ve;
                  H.name = ((Se = (xe = (ge = me == null ? void 0 : me.data) == null ? void 0 : ge.returnValue) == null ? void 0 : xe[0]) == null ? void 0 : Se.name) || M("r.file") + bl(b, H), H.mimeType = ((Ve = (le = (Te = me == null ? void 0 : me.data) == null ? void 0 : Te.returnValue) == null ? void 0 : le[0]) == null ? void 0 : Ve.mimeType) || "unknown", Ln(r);
                }).catch(() => {
                  H.name = M("r.file") + bl(x, H);
                }));
              } else
                H.name = M("r.unknown");
          r.value = x;
        } else
          r.value = [];
      },
      {
        immediate: !0,
        deep: !0
      }
    );
    function L(b) {
      return (b == null ? void 0 : b.name) || (b == null ? void 0 : b.split) && Ot(b.split("/")) || b;
    }
    async function K(b) {
      let x = [];
      for (let X of b) {
        let H = await Ll(X);
        x.push(H);
      }
      return x;
    }
    function B(b) {
      if (!e.disabled) {
        let x = s.value;
        x == null || x.splice(b, 1), s.value = x;
      }
    }
    function D(b) {
      b != null && b.id && window.open(e.url + "/" + b.id + "/download");
    }
    function A(b) {
      return e.manualUpload ? (b == null ? void 0 : b.type) && gt(b.type) : (b == null ? void 0 : b.id) && b.mimeType && gt(b.mimeType);
    }
    async function U(b) {
      if (e.manualUpload) {
        let x, X;
        if (typeof b == "number" ? (x = b, X = l.value) : b && (x = At(C.value, (H) => H.size === b.size && H.lastModified === b.lastModified), X = o.value), !X)
          return;
        kt(
          X.map((H, oe) => {
            var me;
            return {
              src: H,
              name: (me = C.value[oe]) == null ? void 0 : me.name
            };
          }),
          x
        );
      } else if (b != null && b.id) {
        const x = At(_.value, (X) => X.id === b.id);
        kt(I.value, x);
      }
    }
    function v(b) {
      Z(b) === "String" && b.indexOf("http") > -1 ? window.open(b) : Z(b) === "File" && Ll(b).then((x) => {
        Ao(b.name, x);
      });
    }
    function N(b) {
      var x, X;
      if (e.length && u.value >= e.length)
        return Ge(M("r.info.title"), M("r.uploadLength", [e.length]), "warning"), !1;
      if (h.value = !0, u.value++, e.manualUpload) {
        if (b) {
          let H = ln(b.name);
          if ((x = e.format) != null && x.length && e.format.indexOf(H) < 0)
            return Ge(
              M("r.wrongFileType"),
              M("r.supportType") + (((X = e.format) == null ? void 0 : X.length) && String(e.format) || M("r.none")),
              "warning"
            ), u.value--, !1;
          if (e.maxSize && b.size > e.maxSize * 1024)
            return Ge(M("r.fileIsBig"), M("r.supportSize") + e.maxSize + "kb", "warning"), u.value--, !1;
          let oe = s.value;
          oe == null || oe.push(b), s.value = oe;
        }
        return !1;
      } else
        return !0;
    }
    function O(b) {
      u.value--, console.warn(b), Ge(M("r.uploadError"), "", "error");
    }
    function ee(b, x, X) {
      var H, oe, me, ge, xe, Se;
      if ((b == null ? void 0 : b.code) === 0) {
        h.value = !0;
        let Te = s.value;
        x.id = (oe = (H = b.data) == null ? void 0 : H[0]) == null ? void 0 : oe.id, x.name = (ge = (me = b.data) == null ? void 0 : me[0]) == null ? void 0 : ge.name, x.mimeType = (Se = (xe = b.data) == null ? void 0 : xe[0]) == null ? void 0 : Se.mimeType, f[x.id] = { name: x.name, mimeType: x.mimeType }, Te == null || Te.push(x), s.value = Te;
      } else
        u.value--, Ge(M("r.uploadFail"), (b == null ? void 0 : b.message) || "", "error");
    }
    function G() {
      u.value--, Ge(M("r.fileIsBig"), M("r.supportSize") + e.maxSize + " kb", "warning");
    }
    function k() {
      var b;
      u.value--, Ge(
        M("r.wrongFileType"),
        M("r.supportType") + (((b = e.format) == null ? void 0 : b.length) && String(e.format) || M("r.none")),
        "warning"
      );
    }
    function J(b) {
      let x = b == null ? void 0 : b.id, X = b == null ? void 0 : b.mimeType;
      x && (Z(X) === "String" && X.indexOf("image") > -1 ? kt(e.url + "/" + x + "/download?preview=true") : window.open(e.url + "/" + x + "/download?preview=true"));
    }
    function E(b) {
      var X, H, oe;
      let x = (oe = (H = (X = b == null ? void 0 : b.response) == null ? void 0 : X.data) == null ? void 0 : H[0]) == null ? void 0 : oe.id;
      q(null, x);
    }
    function q(b, x) {
      if (!(!x && x !== 0) && !e.disabled && y.value.indexOf(x) !== -1) {
        const X = we(y.value);
        let H = s.value;
        H == null || H.splice(X.indexOf(x), 1), s.value = H;
      }
    }
    return (b, x) => {
      var me, ge, xe, Se, Te;
      const X = re("Button"), H = re("Upload"), oe = re("Icon");
      return w(), $("div", null, [
        Q(H, {
          name: "files",
          action: c(m),
          "before-upload": N,
          "on-error": O,
          "on-success": ee,
          "on-exceeded-size": G,
          "on-preview": J,
          "on-remove": E,
          "on-format-error": k,
          data: e.data,
          "max-size": e.maxSize,
          "show-upload-list": !1,
          "with-credentials": e.withCredentials,
          format: e.format,
          multiple: e.multiple || !1,
          disabled: e.length > 0 && ((me = c(s)) == null ? void 0 : me.length) >= e.length || !!e.disabled
        }, {
          default: fe(() => {
            var le;
            return [
              Q(X, {
                icon: "md-cloud-upload",
                disabled: e.length > 0 && ((le = c(s)) == null ? void 0 : le.length) >= e.length || !!e.disabled
              }, {
                default: fe(() => [
                  Le(j(c(M)("r.selectFile")), 1)
                ]),
                _: 1
              }, 8, ["disabled"])
            ];
          }),
          _: 1
        }, 8, ["action", "data", "max-size", "with-credentials", "format", "multiple", "disabled"]),
        c(p) === "img" && ((ge = c(r)) == null ? void 0 : ge.length) > 0 ? (w(), $("div", ei, [
          (w(!0), $(ke, null, _e(c(r), (le, Ve) => (w(), $(ke, {
            key: le == null ? void 0 : le.id
          }, [
            !e.manualUpload && (le == null ? void 0 : le.id) !== null ? (w(), $("div", {
              key: 0,
              class: ye(["previewImg", { previewLoading: le.mimeType === "loading" }])
            }, [
              be(R("div", ti, x[0] || (x[0] = [
                R("div", {
                  "data-loader": "circle-side",
                  class: "loader-div"
                }, null, -1)
              ]), 512), [
                [Ce, le.mimeType === "loading"]
              ]),
              be(R("img", {
                src: b.url + "/" + le.id + "/download?preview=true",
                alt: le.name
              }, null, 8, li), [
                [Ce, le.mimeType !== "loading"]
              ]),
              be(R("div", ni, [
                Q(oe, {
                  type: "ios-expand",
                  size: "40",
                  class: "previewExpand",
                  title: c(M)("r.fView"),
                  onClick: (Ne) => c(kt)(c(I), Ve)
                }, null, 8, ["title", "onClick"]),
                Q(oe, {
                  type: "ios-trash-outline",
                  size: "40",
                  class: "previewDelete",
                  onClick: (Ne) => q(Ne, le.id),
                  title: c(M)("r.delete")
                }, null, 8, ["onClick", "title"])
              ], 512), [
                [Ce, le.mimeType !== "loading"]
              ])
            ], 2)) : se("", !0)
          ], 64))), 128))
        ])) : se("", !0),
        c(p) === "localImg" && ((xe = c(l)) == null ? void 0 : xe.length) > 0 ? (w(), $("div", ai, [
          (w(!0), $(ke, null, _e(c(l), (le, Ve) => (w(), $(ke, {
            key: "manualImg" + Ve
          }, [
            e.manualUpload && le !== null ? (w(), $("div", oi, [
              R("img", {
                src: le,
                alt: "manualImg" + Ve
              }, null, 8, ii),
              R("div", si, [
                Q(oe, {
                  type: "ios-expand",
                  size: "40",
                  class: "previewExpand",
                  onClick: (Ne) => U(Ve),
                  title: c(M)("r.fView")
                }, null, 8, ["onClick", "title"]),
                Q(oe, {
                  type: "ios-trash-outline",
                  size: "40",
                  class: "previewDelete",
                  onClick: (Ne) => B(Ve),
                  title: c(M)("r.delete")
                }, null, 8, ["onClick", "title"])
              ])
            ])) : se("", !0)
          ], 64))), 128))
        ])) : se("", !0),
        c(p) === "localList" && ((Se = c(s)) == null ? void 0 : Se.length) > 0 ? (w(), $("div", ri, [
          (w(!0), $(ke, null, _e(c(s), (le, Ve) => (w(), $(ke, {
            key: "manualItem" + Ve
          }, [
            e.manualUpload && le !== null ? (w(), $("p", ui, [
              le.name ? (w(), te(oe, {
                key: 0,
                class: "fileTypeIco",
                type: c(xl)(le.name),
                size: "20"
              }, null, 8, ["type"])) : se("", !0),
              R("span", {
                class: ye(["upNameT", { previewName: A(le) }]),
                onClick: (Ne) => v(le),
                title: c(M)("r.download")
              }, j(L(le)), 11, di),
              R("span", ci, [
                A(le) ? (w(), te(oe, {
                  key: 0,
                  type: "md-qr-scanner",
                  size: "22",
                  class: "listBtH",
                  onClick: (Ne) => U(le),
                  title: c(M)("r.fView")
                }, null, 8, ["onClick", "title"])) : se("", !0),
                Q(oe, {
                  type: "md-close",
                  size: "22",
                  class: "listBtH",
                  onClick: (Ne) => B(Ve),
                  title: c(M)("r.delete")
                }, null, 8, ["onClick", "title"])
              ])
            ])) : se("", !0)
          ], 64))), 128))
        ])) : se("", !0),
        c(p) === "list" && ((Te = c(r)) == null ? void 0 : Te.length) > 0 ? (w(), $("div", fi, [
          (w(!0), $(ke, null, _e(c(r), (le, Ve) => (w(), $(ke, {
            key: "defaultItem" + Ve
          }, [
            !e.manualUpload && le ? (w(), $("div", pi, [
              be(R("div", mi, x[1] || (x[1] = [
                R("div", {
                  "data-loader": "circle-side",
                  class: "loader-div"
                }, null, -1)
              ]), 512), [
                [Ce, le.mimeType === "loading"]
              ]),
              be(Q(oe, {
                type: c(xl)(le.name),
                class: "fileTypeIco",
                size: "20"
              }, null, 8, ["type"]), [
                [Ce, le.mimeType !== "loading"]
              ]),
              be(R("span", {
                class: "upNameT",
                onClick: (Ne) => D(le),
                title: c(M)("r.download")
              }, j(le.name || c(M)("r.file") + (Ve + 1)), 9, hi), [
                [Ce, le.mimeType !== "loading"]
              ]),
              be(R("span", yi, [
                A(le) ? (w(), te(oe, {
                  key: 0,
                  type: "md-qr-scanner",
                  size: "22",
                  class: "listBtH",
                  onClick: (Ne) => U(le),
                  title: c(M)("r.fView")
                }, null, 8, ["onClick", "title"])) : se("", !0),
                Q(oe, {
                  type: "md-close",
                  size: "22",
                  class: "listBtH",
                  onClick: (Ne) => B(Ve),
                  title: c(M)("r.delete")
                }, null, 8, ["onClick", "title"])
              ], 512), [
                [Ce, le.mimeType !== "loading"]
              ])
            ])) : se("", !0)
          ], 64))), 128))
        ])) : se("", !0)
      ]);
    };
  }
}), cn = /* @__PURE__ */ ve({
  __name: "MonthRange",
  props: {
    modelValue: { default: () => ["", ""] },
    placement: { default: "bottom-start" },
    placeholder: {},
    options1: {},
    options2: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "on-change"],
  setup(t, { emit: i }) {
    const n = i, e = t, l = z(!1), r = z(!1), o = z(!1), f = W({
      get() {
        return e.modelValue && e.modelValue[0] || null;
      },
      set(B) {
        n("update:modelValue", [B, u.value]), n("on-change", [B, u.value]);
      }
    }), u = W({
      get() {
        return e.modelValue && e.modelValue[1] || null;
      },
      set(B) {
        n("update:modelValue", [f.value, B]), n("on-change", [f.value, B]);
      }
    }), h = W(
      () => (f.value || "") + ((f.value || u.value) && " - " || "") + (u.value || "")
    ), p = z(), m = z(null), s = () => {
      o.value = !0;
    }, y = () => {
      o.value = !1;
    }, g = (B) => {
      var D;
      !e.disabled && (f.value || u.value) && ((D = B == null ? void 0 : B.stopPropagation) == null || D.call(B), L());
    };
    We(() => {
      m.value = p.value.querySelector(".aRoot .ivu-input-suffix"), m.value && (m.value.addEventListener("mouseover", s), m.value.addEventListener("mouseout", y), m.value.addEventListener("click", g));
    }), ut(() => {
      m.value && (m.value.removeEventListener("mouseover", s), m.value.removeEventListener("mouseout", y), m.value.removeEventListener("click", g));
    });
    function _() {
      e.disabled || (l.value = !0);
    }
    function I(B) {
      f.value = B, l.value = !1, r.value = !0;
    }
    function C(B) {
      u.value = B, r.value = !1;
    }
    function L() {
      n("update:modelValue", [null, null]), n("on-change", [null, null]);
    }
    function K() {
      l.value = !1, r.value = !1, f.value && u.value === null && (f.value = null);
    }
    return (B, D) => {
      const A = re("DatePicker"), U = re("Icon"), v = re("Input");
      return w(), $("div", {
        class: "monthRangeBoxR",
        ref_key: "mPickerRef",
        ref: p
      }, [
        Q(A, {
          open: c(r),
          modelValue: c(u),
          transfer: "",
          type: "month",
          placement: e.placement,
          options: e.options2,
          onOnChange: C,
          onOnClickoutside: K
        }, {
          default: fe(() => D[1] || (D[1] = [
            R("div", { class: "bRoot" }, null, -1)
          ])),
          _: 1,
          __: [1]
        }, 8, ["open", "modelValue", "placement", "options"]),
        Q(A, {
          open: c(l),
          modelValue: c(f),
          transfer: "",
          type: "month",
          placement: e.placement,
          options: e.options1,
          onOnChange: I,
          onOnClickoutside: K
        }, {
          default: fe(() => [
            R("div", { onClick: _ }, [
              Q(v, {
                class: "aRoot",
                modelValue: c(h),
                "onUpdate:modelValue": D[0] || (D[0] = (N) => Ee(h) ? h.value = N : null),
                readonly: "",
                placeholder: e.placeholder || c(M)("r.selectDate"),
                disabled: e.disabled
              }, {
                suffix: fe(() => [
                  Q(U, {
                    type: c(o) && (c(f) || c(u)) && !e.disabled ? "ios-close-circle" : "ios-calendar-outline"
                  }, null, 8, ["type"])
                ]),
                _: 1
              }, 8, ["modelValue", "placeholder", "disabled"])
            ])
          ]),
          _: 1
        }, 8, ["open", "modelValue", "placement", "options"])
      ], 512);
    };
  }
}), fn = /* @__PURE__ */ ve({
  __name: "Date",
  props: {
    modelValue: {},
    type: { default: "date" },
    options: { default: () => ({}) },
    placement: { default: "bottom-end" },
    placeholder: {},
    clearable: { type: Boolean, default: !0 },
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue"],
  setup(t, { emit: i }) {
    const n = i, e = t, l = z(), r = "date-c-r-" + Math.floor(Math.random() * 1e7 + 1e7), o = z({}), f = W({
      get() {
        return e.modelValue;
      },
      set(p) {
        n("update:modelValue", p);
      }
    }), u = W(() => {
      if (Z(e.options) === "Object") {
        const { disabledDate: p, ...m } = e.options;
        return m;
      }
      return {};
    });
    function h(p) {
      var s, y;
      const m = p.target;
      ((y = (s = m.classList) == null ? void 0 : s.contains) != null && y.call(s, "ivu-date-picker-cells-cell") || m.tagName === "EM") && De(() => {
        var _, I;
        const g = (I = (_ = l == null ? void 0 : l.value) == null ? void 0 : _.$refs.pickerPanel) == null ? void 0 : I.rangeState;
        if (g) {
          const C = g.from, L = g.selecting;
          o.value = {
            ...u.value,
            disabledDate: (K) => {
              var B;
              return typeof ((B = e.options) == null ? void 0 : B.disabledDate) == "function" ? e.options.disabledDate(K, C, L) : !1;
            }
          };
        }
      }, 1);
    }
    return Be(
      () => e.options,
      (p) => {
        o.value = p;
      },
      { immediate: !0 }
    ), We(() => {
      var m;
      const p = document.getElementsByClassName(r)[0];
      (m = p == null ? void 0 : p.addEventListener) == null || m.call(p, "click", h, !0);
    }), ut(() => {
      var m;
      const p = document.getElementsByClassName(r)[0];
      (m = p == null ? void 0 : p.removeEventListener) == null || m.call(p, "click", h, !0);
    }), (p, m) => {
      const s = re("DatePicker");
      return w(), te(s, {
        ref_key: "dateC",
        ref: l,
        modelValue: c(f),
        "onUpdate:modelValue": m[0] || (m[0] = (y) => Ee(f) ? f.value = y : null),
        type: p.type,
        options: c(o),
        placement: p.placement,
        placeholder: p.placeholder,
        clearable: p.clearable,
        disabled: p.disabled,
        editable: !1,
        transferClassName: r,
        transfer: ""
      }, null, 8, ["modelValue", "type", "options", "placement", "placeholder", "clearable", "disabled"]);
    };
  }
}), vi = { class: "editor-pro-root" }, pn = /* @__PURE__ */ ve({
  __name: "EditorPro",
  props: {
    modelValue: { default: "<p></p>" },
    toolbarConfig: { default: () => ({}) },
    editorConfig: { default: () => ({}) },
    mode: { default: "default" },
    height: { default: 300 },
    imgUploadUrl: {},
    videoUploadUrl: {},
    placeholder: { default: "" },
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "on-change"],
  setup(t, { emit: i }) {
    const n = i, e = t, l = wt(), r = W({
      get() {
        return e.modelValue;
      },
      set(p) {
        n("update:modelValue", p), n("on-change", p);
      }
    }), o = W(
      () => Object.assign(
        {
          placeholder: e.placeholder || M("r.pInput"),
          insertKeys: {
            index: 31,
            keys: ["previewX"]
          }
        },
        e.toolbarConfig
      )
    ), f = W(
      () => Object.assign(
        {
          readOnly: e.disabled,
          MENU_CONF: {
            uploadImage: {
              async customUpload(p, m) {
                let s = new FormData();
                s.append("files", p);
                const y = p.name, g = e.imgUploadUrl ?? "/node-serve/file";
                Ze.post(g, s, null, [], {
                  spin: !0,
                  headers: {
                    "Content-Type": "multipart/form-data"
                  }
                }).then((_) => {
                  if (_ && _.data)
                    if (Array.isArray(_.data))
                      for (let I of _.data) {
                        const C = g + "/" + (I == null ? void 0 : I.id) + "/download";
                        m(C, y, C);
                      }
                    else {
                      const I = g + "/" + _.data.id + "/download";
                      m(I, y, I);
                    }
                }).catch(() => {
                  Ge(M("r.uploadFail"), "", "error");
                });
              }
            },
            uploadVideo: {
              async customUpload(p, m) {
                let s = new FormData();
                s.append("files", p);
                const y = e.videoUploadUrl ?? "/node-serve/file";
                Ze.post(y, s, null, [], {
                  spin: !0,
                  headers: {
                    "Content-Type": "multipart/form-data"
                  }
                }).then((g) => {
                  if (g && g.data)
                    if (Array.isArray(g.data))
                      for (let _ of g.data) {
                        const I = y + "/" + (_ == null ? void 0 : _.id) + "/download";
                        m(I);
                      }
                    else {
                      const _ = y + "/" + g.data.id + "/download";
                      m(_);
                    }
                }).catch(() => {
                  Ge(M("r.uploadFail"), "", "error");
                });
              }
            }
          }
        },
        e.editorConfig
      )
    ), u = W(() => ({
      height: typeof e.height == "number" ? e.height + "px" : e.height
    }));
    function h(p) {
      l.value = p;
    }
    return Be(
      () => e.disabled,
      (p) => {
        p ? l.value.disable() : l.value.enable();
      }
    ), Et(() => {
      l.value && l.value.destroy();
    }), (p, m) => (w(), $("div", vi, [
      be(Q(c(Kn), {
        class: "editor-pro-toolbar",
        editor: c(l),
        defaultConfig: c(o),
        mode: p.mode
      }, null, 8, ["editor", "defaultConfig", "mode"]), [
        [Ce, !p.disabled]
      ]),
      Q(c(zn), {
        class: "editor-pro-editor",
        modelValue: c(r),
        "onUpdate:modelValue": m[0] || (m[0] = (s) => Ee(r) ? r.value = s : null),
        defaultConfig: c(f),
        mode: p.mode,
        onOnCreated: h,
        style: he(c(u))
      }, null, 8, ["modelValue", "defaultConfig", "mode", "style"])
    ]));
  }
}), gi = {
  key: 19,
  class: "formInfoTxtXN"
}, bi = {
  key: 20,
  class: "formTitleTxtXN"
}, ki = {
  key: 21,
  style: { display: "inline-block", width: "4px" }
}, Ml = /* @__PURE__ */ ve({
  __name: "ItemR",
  props: {
    item: {},
    itemStyle: {},
    valGroup: {},
    tempKeys: {},
    inline: { type: Boolean },
    disabled: { type: Boolean },
    labelWidth: {},
    itemWidth: {},
    mgrUrl: {},
    uploadUrl: {}
  },
  emits: [
    "item-change",
    "re-validate",
    "select-input-change",
    "al-name-change",
    "async-label-change"
  ],
  setup(t, { emit: i }) {
    const n = i, e = t, l = W(() => {
      var m;
      if (e.inline)
        return e.itemWidth;
      {
        const s = (m = e.itemStyle) == null ? void 0 : m.width;
        if (s) {
          if (s.indexOf("%") > -1) {
            const y = Number(s.replace("%", ""));
            return window.isNaN(y) ? `calc(100% - ${e.labelWidth}px)` : `calc((100% - ${e.labelWidth}px)*${y / 100})`;
          } else if (s.indexOf("px") > -1)
            return s;
          return `calc(100% - ${e.labelWidth}px)`;
        }
        return `calc(100% - ${e.labelWidth}px)`;
      }
    });
    function r(m) {
      return {
        withInfo: !!m.info,
        withTitle: !!m.title,
        inlineFormItemXN: e.inline,
        noLabel: m.type === "selectInput",
        [m.class]: m.class,
        slotInput: m.slotPosition
      };
    }
    function o(m, s) {
      n("item-change", {
        e: m,
        root: s
      });
    }
    function f(m, s) {
      n("re-validate", {
        e: m,
        root: s
      });
    }
    function u(m) {
      n("select-input-change", m);
    }
    function h(m, s) {
      n("al-name-change", {
        name: m,
        root: s
      });
    }
    function p(m, s) {
      n("async-label-change", {
        label: m,
        root: s
      });
    }
    return (m, s) => {
      const y = re("InputNumber"), g = re("Input"), _ = re("Option"), I = re("Select"), C = re("Radio"), L = re("Icon"), K = re("RadioGroup"), B = re("Checkbox"), D = re("CheckboxGroup"), A = re("TimePicker"), U = re("FormItem");
      return e.item ? (w(), te(U, {
        key: 0,
        label: e.item.type !== "radio" && e.item.type !== "checkbox" ? e.item.label : " ",
        prop: e.item.key || "",
        class: ye(["relativeBox", r(e.item)])
      }, {
        default: fe(() => [
          e.item.type === "txt" ? (w(), $("div", {
            key: 0,
            style: he([e.itemStyle, { display: "inline-block" }]),
            class: ye({ likeInputX: e.item.likeInput, disabled: !!e.item.disabled || e.disabled })
          }, j(e.item.valKey ? e.valGroup[e.item.valKey] || "无" : e.item.val), 7)) : e.item.type === "inputNumber" ? (w(), te(y, {
            key: 1,
            style: he(e.itemStyle),
            modelValue: e.tempKeys[e.item.tempKey],
            "onUpdate:modelValue": s[0] || (s[0] = (v) => e.tempKeys[e.item.tempKey] = v),
            max: e.item.max || e.item.max === 0 ? e.item.max : 1 / 0,
            min: e.item.min || e.item.min === 0 ? e.item.min : -1 / 0,
            precision: e.item.precision,
            step: e.item.step || 1,
            placeholder: e.item.placeholder || c(M)("r.pInput"),
            disabled: !!e.item.disabled || e.disabled,
            readonly: !!e.item.readonly,
            editable: e.item.editable !== !1,
            onOnBlur: s[1] || (s[1] = (v) => o(v, e.item)),
            "active-change": !!e.item.activeChange,
            clearable: e.item.clearable !== !1
          }, null, 8, ["style", "modelValue", "max", "min", "precision", "step", "placeholder", "disabled", "readonly", "editable", "active-change", "clearable"])) : e.item.type === "input" ? (w(), te(g, {
            key: 2,
            style: he(m.itemStyle),
            modelValue: e.tempKeys[e.item.tempKey],
            "onUpdate:modelValue": s[2] || (s[2] = (v) => e.tempKeys[e.item.tempKey] = v),
            type: e.item.inputType ?? (e.item.password ? "password" : "text"),
            maxlength: e.item.maxLength || null,
            password: !!e.item.password,
            icon: e.item.icon,
            prefix: e.item.prefix,
            suffix: e.item.suffix,
            placeholder: e.item.placeholder || c(M)("r.pInput"),
            disabled: !!e.item.disabled || e.disabled,
            onOnBlur: s[3] || (s[3] = (v) => o(v, e.item)),
            clearable: !e.item.password && e.item.inputType === "text" && e.item.clearable !== !1
          }, mt({ _: 2 }, [
            e.item.slotPosition && e.item.slotName ? {
              name: e.item.slotPosition,
              fn: fe(() => [
                $e(m.$slots, e.item.slotName, {
                  valGroup: e.valGroup
                })
              ]),
              key: "0"
            } : void 0,
            e.item.slotPosition !== "prepend" && e.item.prepend ? {
              name: "prepend",
              fn: fe(() => [
                R("span", null, j(e.item.prepend), 1)
              ]),
              key: "1"
            } : void 0,
            e.item.slotPosition !== "append" && e.item.append ? {
              name: "append",
              fn: fe(() => [
                R("span", null, j(e.item.append), 1)
              ]),
              key: "2"
            } : void 0
          ]), 1032, ["style", "modelValue", "type", "maxlength", "password", "icon", "prefix", "suffix", "placeholder", "disabled", "clearable"])) : e.item.type === "select" ? (w(), te(I, {
            key: 3,
            modelValue: m.tempKeys[e.item.tempKey],
            "onUpdate:modelValue": s[4] || (s[4] = (v) => m.tempKeys[e.item.tempKey] = v),
            style: he(m.itemStyle),
            filterable: e.item.filterable === !0 || e.item.filterable === !1 ? e.item.filterable : !1,
            disabled: !!e.item.disabled || e.disabled,
            multiple: !!e.item.multiple,
            placeholder: e.item.placeholder || c(M)("r.pSelect"),
            onOnChange: s[5] || (s[5] = (v) => f(v, e.item)),
            transfer: "",
            clearable: e.item.clearable !== !1
          }, {
            default: fe(() => [
              (w(!0), $(ke, null, _e(e.item.options, (v, N) => (w(), te(_, {
                value: v.val,
                label: v.label || v.val,
                key: "option-" + e.item.key + N,
                disabled: !!v.disabled
              }, null, 8, ["value", "label", "disabled"]))), 128))
            ]),
            _: 1
          }, 8, ["modelValue", "style", "filterable", "disabled", "multiple", "placeholder", "clearable"])) : e.item.type === "selectInput" ? (w(), te(an, {
            key: 4,
            modelValue: m.tempKeys[e.item.tempKey],
            "onUpdate:modelValue": s[6] || (s[6] = (v) => m.tempKeys[e.item.tempKey] = v),
            "label-width": m.labelWidth,
            "item-width": c(l),
            "select-option": e.item.options || [],
            placeholder: e.item.placeholder || c(M)("r.pInput"),
            clearable: e.item.clearable !== !1,
            disabled: !!e.item.disabled || e.disabled,
            onOnChange: u
          }, null, 8, ["modelValue", "label-width", "item-width", "select-option", "placeholder", "clearable", "disabled"])) : e.item.type === "alCascader" ? (w(), te(rn, {
            key: 5,
            style: he(m.itemStyle),
            class: "inlineBlock",
            modelValue: e.valGroup[e.item.key],
            "onUpdate:modelValue": s[7] || (s[7] = (v) => e.valGroup[e.item.key] = v),
            level: e.item.level || e.item.level === 0 ? e.item.level : 2,
            disabled: !!e.item.disabled || e.disabled,
            filterable: e.item.filterable !== !1,
            placeholder: e.item.placeholder || c(M)("r.pSelect"),
            "change-on-select": !!e.item.changeOnSelect,
            onOnNameChange: s[8] || (s[8] = (v) => h(v, e.item))
          }, null, 8, ["style", "modelValue", "level", "disabled", "filterable", "placeholder", "change-on-select"])) : e.item.type === "asyncCascader" ? (w(), te(sn, {
            key: 6,
            style: he(m.itemStyle),
            modelValue: e.valGroup[e.item.key],
            "onUpdate:modelValue": s[9] || (s[9] = (v) => e.valGroup[e.item.key] = v),
            url: e.item.url || m.mgrUrl + "/web/v1/umc/orgs",
            "option-val": e.item.optionVal || "id",
            "option-label": e.item.optionLabel || "name",
            "option-filter": e.item.optionFilter || null,
            "only-last-val": e.item.onlyLastVal !== !1,
            "only-last-label": e.item.onlyLastLabel !== !1,
            separator: e.item.separator || "/",
            placeholder: e.item.placeholder || c(M)("r.pSelect"),
            filterable: !!e.item.filterable,
            disabled: !!e.item.disabled || e.disabled,
            onOnLabelChange: s[10] || (s[10] = (v) => p(v, e.item))
          }, null, 8, ["style", "modelValue", "url", "option-val", "option-label", "option-filter", "only-last-val", "only-last-label", "separator", "placeholder", "filterable", "disabled"])) : e.item.type === "radio" ? (w(), te(C, {
            key: 7,
            modelValue: e.valGroup[e.item.key],
            "onUpdate:modelValue": s[11] || (s[11] = (v) => e.valGroup[e.item.key] = v),
            disabled: !!e.item.disabled || e.disabled,
            onOnChange: s[12] || (s[12] = (v) => o(v, e.item))
          }, {
            default: fe(() => [
              Le(j(e.item.label), 1)
            ]),
            _: 1
          }, 8, ["modelValue", "disabled"])) : e.item.type === "radioGroup" ? (w(), te(K, {
            key: 8,
            style: he(m.itemStyle),
            onOnChange: s[13] || (s[13] = (v) => f(v, e.item)),
            type: e.item.buttonType ? "button" : null,
            modelValue: m.tempKeys[e.item.tempKey],
            "onUpdate:modelValue": s[14] || (s[14] = (v) => m.tempKeys[e.item.tempKey] = v)
          }, {
            default: fe(() => [
              (w(!0), $(ke, null, _e(e.item.options, (v) => (w(), te(C, {
                key: "radioItem" + v.val,
                label: v.val,
                border: !!e.item.itemBorder,
                disabled: !!e.item.disabled || e.disabled || v.disabled
              }, {
                default: fe(() => [
                  v.icon && !e.item.buttonType ? (w(), te(L, {
                    key: 0,
                    type: v.icon
                  }, null, 8, ["type"])) : se("", !0),
                  R("span", null, j(v.label || v.val), 1)
                ]),
                _: 2
              }, 1032, ["label", "border", "disabled"]))), 128))
            ]),
            _: 1
          }, 8, ["style", "type", "modelValue"])) : e.item.type === "checkbox" ? (w(), te(B, {
            key: 9,
            modelValue: e.valGroup[e.item.key],
            "onUpdate:modelValue": s[15] || (s[15] = (v) => e.valGroup[e.item.key] = v),
            disabled: !!e.item.disabled,
            onOnChange: s[16] || (s[16] = (v) => o(v, e.item))
          }, {
            default: fe(() => [
              Le(j(e.item.label), 1)
            ]),
            _: 1
          }, 8, ["modelValue", "disabled"])) : e.item.type === "checkboxGroup" ? (w(), te(D, {
            key: 10,
            style: he(m.itemStyle),
            modelValue: m.tempKeys[e.item.tempKey],
            "onUpdate:modelValue": s[17] || (s[17] = (v) => m.tempKeys[e.item.tempKey] = v),
            onOnChange: s[18] || (s[18] = (v) => f(v, e.item))
          }, {
            default: fe(() => [
              (w(!0), $(ke, null, _e(e.item.options, (v) => (w(), te(B, {
                key: "checkItem" + v.val,
                label: v.val,
                disabled: !!e.item.disabled || e.disabled || v.disabled
              }, {
                default: fe(() => [
                  v.icon ? (w(), te(L, {
                    key: 0,
                    type: v.icon
                  }, null, 8, ["type"])) : se("", !0),
                  R("span", null, j(v.label || v.val), 1)
                ]),
                _: 2
              }, 1032, ["label", "disabled"]))), 128))
            ]),
            _: 1
          }, 8, ["style", "modelValue"])) : e.item.type === "textarea" ? (w(), te(g, {
            key: 11,
            type: "textarea",
            modelValue: m.tempKeys[e.item.tempKey],
            "onUpdate:modelValue": s[19] || (s[19] = (v) => m.tempKeys[e.item.tempKey] = v),
            autosize: e.item.autosize || { minRows: 2 },
            style: he(m.itemStyle),
            maxlength: e.item.maxLength || null,
            "show-word-limit": !!e.item.showWordLimit,
            placeholder: e.item.placeholder || c(M)("r.pInput"),
            disabled: !!e.item.disabled || e.disabled,
            onOnBlur: s[20] || (s[20] = (v) => o(v, e.item)),
            clearable: e.item.clearable !== !1
          }, null, 8, ["modelValue", "autosize", "style", "maxlength", "show-word-limit", "placeholder", "disabled", "clearable"])) : e.item.type === "upload" ? (w(), te(dn, {
            key: 12,
            style: he(m.itemStyle),
            class: "inlineBlock",
            modelValue: e.valGroup[e.item.key],
            "onUpdate:modelValue": s[21] || (s[21] = (v) => e.valGroup[e.item.key] = v),
            url: e.item.url || m.uploadUrl,
            "manual-upload": !!e.item.manualUpload,
            format: e.item.format || [],
            data: e.item.data,
            "max-size": e.item.maxSize || 0,
            "show-img": !!e.item.showImg,
            length: e.item.length || 0,
            multiple: !!e.item.multiple,
            disabled: !!e.item.disabled || e.disabled,
            "with-credentials": e.item.withCredentials !== !1,
            onOnFileIdChange: s[22] || (s[22] = (v) => f(v, e.item))
          }, null, 8, ["style", "modelValue", "url", "manual-upload", "format", "data", "max-size", "show-img", "length", "multiple", "disabled", "with-credentials"])) : e.item.type === "date" ? (w(), te(fn, {
            key: 13,
            style: he(m.itemStyle),
            modelValue: m.tempKeys[e.item.tempKey],
            "onUpdate:modelValue": s[23] || (s[23] = (v) => m.tempKeys[e.item.tempKey] = v),
            type: e.item.dateType,
            disabled: !!e.item.disabled || e.disabled,
            placeholder: e.item.placeholder || c(M)("r.selectDate"),
            options: e.item.dateOptions || {},
            "time-picker-options": m.item.timePickerOptions || {},
            clearable: e.item.clearable !== !1,
            onOnChange: s[24] || (s[24] = (v) => o(v, e.item))
          }, null, 8, ["style", "modelValue", "type", "disabled", "placeholder", "options", "time-picker-options", "clearable"])) : e.item.type === "time" ? (w(), te(A, {
            key: 14,
            style: he(m.itemStyle),
            modelValue: m.tempKeys[e.item.tempKey],
            "onUpdate:modelValue": s[25] || (s[25] = (v) => m.tempKeys[e.item.tempKey] = v),
            type: e.item.dateType,
            disabled: !!e.item.disabled || e.disabled,
            placement: "bottom-end",
            placeholder: e.item.placeholder || c(M)("r.selectTime"),
            steps: e.item.steps || [],
            clearable: e.item.clearable !== !1,
            editable: !1,
            format: e.item.format || "HH:mm:ss",
            transfer: "",
            onOnChange: s[26] || (s[26] = (v) => o(v, e.item))
          }, null, 8, ["style", "modelValue", "type", "disabled", "placeholder", "steps", "clearable", "format"])) : e.item.type === "monthRange" ? (w(), te(cn, {
            key: 15,
            style: he(m.itemStyle),
            modelValue: m.tempKeys[e.item.tempKey],
            "onUpdate:modelValue": s[27] || (s[27] = (v) => m.tempKeys[e.item.tempKey] = v),
            disabled: !!e.item.disabled || e.disabled,
            placement: "bottom-end",
            placeholder: e.item.placeholder || c(M)("r.selectDate"),
            options1: e.item.dateOptions1 || null,
            options2: e.item.dateOptions2 || null,
            onOnChange: s[28] || (s[28] = (v) => o(v, e.item))
          }, null, 8, ["style", "modelValue", "disabled", "placeholder", "options1", "options2"])) : e.item.type === "editorPro" ? (w(), te(pn, {
            key: 16,
            class: "inlineBlock",
            style: he(m.itemStyle),
            modelValue: e.valGroup[e.item.key],
            "onUpdate:modelValue": s[29] || (s[29] = (v) => e.valGroup[e.item.key] = v),
            placeholder: e.item.placeholder || c(M)("r.pInput"),
            disabled: !!e.item.disabled || e.disabled,
            "toolbar-config": e.item.toolbarConfig || {},
            "editor-config": e.item.editorConfig || {},
            mode: e.item.mode || "simple",
            height: e.item.height || 300,
            onInput: s[30] || (s[30] = (v) => o(v, e.item))
          }, null, 8, ["style", "modelValue", "placeholder", "disabled", "toolbar-config", "editor-config", "mode", "height"])) : e.item.type === "inputMap" ? (w(), te(on, {
            key: 17,
            modelValue: m.tempKeys[e.item.tempKey],
            "onUpdate:modelValue": s[31] || (s[31] = (v) => m.tempKeys[e.item.tempKey] = v),
            style: he(m.itemStyle),
            placeholder: e.item.placeholder || c(M)("r.search"),
            disabled: !!e.item.disabled || e.disabled,
            "show-map": e.item.showMap !== !1,
            height: e.item.mapHeight || "250px",
            "input-in-map": e.item.inputInMap !== !1,
            onOnChange: s[32] || (s[32] = (v) => o(v, e.item))
          }, null, 8, ["modelValue", "style", "placeholder", "disabled", "show-map", "height", "input-in-map"])) : e.item.type === "custom" ? (w(), $("div", {
            key: 18,
            class: "inlineBlock",
            style: he(m.itemStyle)
          }, [
            $e(m.$slots, e.item.slotName, {
              valGroup: e.valGroup
            })
          ], 4)) : se("", !0),
          e.item.info ? (w(), $("div", gi, j(e.item.info), 1)) : se("", !0),
          e.item.title ? (w(), $("div", bi, j(e.item.title), 1)) : se("", !0),
          e.inline ? se("", !0) : (w(), $("span", ki))
        ]),
        _: 3
      }, 8, ["label", "prop", "class"])) : se("", !0);
    };
  }
}), wi = { class: "inlineBlock" }, Ht = /* @__PURE__ */ ve({
  __name: "FormR",
  props: {
    formData: { default: () => [] },
    formRules: { default: () => ({}) },
    showMessage: { type: Boolean, default: !0 },
    labelWidth: { default: 160 },
    contentWidth: { default: "70%" },
    itemWidth: { default: 200 },
    inline: { type: Boolean, default: !1 },
    showLongOkBt: { type: Boolean, default: !1 },
    longOkBtTxt: {},
    showInlineOkBt: { type: Boolean, default: !1 },
    inlineOkBtTxt: {},
    showInlineClearBt: { type: Boolean, default: !1 },
    inlineClearBtTxt: {},
    disabled: { type: Boolean, default: !1 },
    btnLoading: { type: Boolean, default: !1 },
    trim: { type: Boolean, default: !0 },
    teamClass: { default: "formTeamBox" },
    uploadUrl: { default: "" }
  },
  emits: ["on-item-change", "on-options-request-back", "on-reset", "on-re-render", "on-submit"],
  setup(t, { expose: i, emit: n }) {
    var vl;
    const e = n, l = t, r = z(null), o = z({}), f = z([]), u = z(
      {}
    );
    let h = [];
    const p = ((vl = window == null ? void 0 : window.g) == null ? void 0 : vl.mgrURL) ?? "";
    let m = z([]), s = [];
    const y = z(!1), g = z(Math.random() * 1e8 + 1e3), _ = W(() => {
      var d;
      return l.uploadUrl || ((d = window == null ? void 0 : window.g) != null && d.mgrURL ? window.g.mgrURL + "/web/v1/fsc/file" : "/file");
    });
    let I = !1;
    const C = W(() => Array.isArray(l.formData.length ? l.formData[0] : !1)), L = W(
      () => l.inline ? {
        width: l.itemWidth + l.labelWidth + "px"
      } : {}
    ), K = W(
      () => l.inline ? {
        width: "100%"
      } : { width: l.contentWidth }
    ), B = W(() => {
      let d = we(l.formRules);
      for (let a in d)
        if (d.hasOwnProperty(a))
          if (Array.isArray(d[a]))
            for (let F of d[a])
              F && F && !(F.message || F.validator) && (F.message = M("r.required"));
          else Z(d[a]) === "Object" && (d[a].message || d[a].validator || (d[a].message = M("r.required")));
      return d;
    }), D = W(() => {
      let d = [];
      if (C.value)
        for (let a of f.value)
          v(a, d);
      else
        v(f.value, d);
      return d.concat(m.value, s);
    }), A = W(() => {
      let d = [];
      if (C.value)
        for (let a of f.value)
          N(a, d);
      else
        N(f.value, d);
      return d;
    });
    function U(d) {
      return d.filter((a) => a == null ? void 0 : a.slotName);
    }
    function v(d, a) {
      for (let F of d)
        if ((F == null ? void 0 : F.showing) === !0 && F.key && F.type !== "selectInput" && (a.push(F.key), F.key2 && a.push(F.key2), F.collectLabel)) {
          if (!Array.isArray(F.collectLabel) && F.collectLabel.key)
            a.push(F.collectLabel.key);
          else if (Array.isArray(F.collectLabel))
            for (let V of F.collectLabel)
              V.key && a.push(V.key);
        }
    }
    function N(d, a) {
      for (let F of d)
        (F == null ? void 0 : F.showing) === !0 && F.key && F.type !== "selectInput" && a.push(F.key);
    }
    function O() {
      return new Promise((d) => {
        k(), G().then(() => {
          e("on-reset"), d(!0);
        });
      });
    }
    function ee() {
      return new Promise((d) => {
        for (let a of h)
          a();
        h = [], u.value = {}, Te(), me(), G().then(() => {
          e("on-re-render"), d(!0);
        });
      });
    }
    function G() {
      return new Promise((d) => {
        g.value = Math.floor(Math.random() * 1e8 + 1e3), Fe(function() {
          d(!0);
        });
      });
    }
    function k() {
      let d = q();
      for (let a in o.value)
        if (o.value.hasOwnProperty(a))
          if (Me(d[a]))
            o.value[a] = d[a];
          else if (Array.isArray(o.value[a]))
            o.value[a] = [];
          else if (Z(o.value[a]) === "Boolean")
            o.value[a] = !1;
          else {
            const F = Rt(l.formData, (V) => (V == null ? void 0 : V.key) === a);
            F && (F.type === "editor" || F.type === "editorPro") ? o.value[a] = "" : o.value[a] = null;
          }
      J(d);
    }
    function J(d) {
      for (let a in u.value)
        u.value.hasOwnProperty(a) && (Me(d[a]) ? u.value[a] = d[a] : Array.isArray(u.value[a]) ? u.value[a] = [] : Z(u.value[a]) === "Object" && u.value[a].hasOwnProperty("key") && u.value[a].hasOwnProperty("val") ? u.value[a].val = null : u.value[a] = null);
    }
    function E(d) {
      let a = q();
      Me(a[d]) ? u.value[d] = a[d] : Array.isArray(u.value[d]) ? u.value[d] = [] : u.value[d] = null;
    }
    function q() {
      let d = {};
      if (C.value)
        for (let a of f.value)
          b(a, d);
      else
        b(f.value, d);
      return d;
    }
    function b(d, a) {
      for (let F of d)
        F.tempKey && Me(F.defaultVal) && oe(F, a), F.key && Me(F.defaultVal) && (a[F.key] = F.defaultVal), F.key2 && Me(F.defaultVal2) && (a[F.key2] = F.defaultVal2);
    }
    function x(d) {
      if (d.show) {
        if (Z(d.show) === "Object")
          return H(d, X(d.show));
        if (Array.isArray(d.show))
          if (d.showOr) {
            for (let a of d.show)
              if (X(a) === !0)
                return H(d, !0);
            return H(d, !1);
          } else {
            for (let a of d.show)
              if (X(a) === !1)
                return H(d, !1);
            return H(d, !0);
          }
        else if (typeof d.show == "function")
          return H(d, d.show(o.value));
      } else d.showing || (d.showing = !0);
      return !0;
    }
    function X(d) {
      if (d.reg && typeof d.reg.test == "function")
        return d.reg.test(o.value[d.key]);
      if (Array.isArray(d.val)) {
        for (let a of d.val) {
          if ((o.value[d.key] || o.value[d.key] === 0 || o.value[d.key] === !1) && a === ".")
            return !0;
          if (o.value[d.key] === a)
            return !0;
        }
        return !1;
      } else
        return !1;
    }
    function H(d, a) {
      return !(d != null && d.showing) && a && (d != null && d.key) ? (d.showing = a, d.defaultVal !== void 0 && (d.tempKey ? (u.value[d.tempKey] === null || u.value[d.tempKey] === void 0 || (Z(u.value[d.tempKey]) === "Object" || Array.isArray(u.value[d.tempKey])) && Ke(u.value[d.tempKey])) && oe(d, u.value) : (o.value[d.key] === null || o.value[d.key] === void 0) && (o.value[d.key] = d.defaultVal), d.key2 && d.deafultVal2 !== void 0 && (o.value[d.key2] === null || o.value[d.key2] === void 0) && d.type !== "inputMap" && (o.value[d.key2] = d.defaultVal2)), d.tempKey && Ve(u.value[d.tempKey], d)) : d.showing = a, a;
    }
    function oe(d, a) {
      if (d != null && d.type)
        switch (d.type) {
          case "selectInput":
            a[d.tempKey] = {
              key: d.key,
              val: d.defaultVal
            };
            break;
          case "inputMap":
            d.key3 ? a[d.tempKey] = {
              lng: d.defaultVal || 0,
              lat: d.defaultVal2 || 0,
              name: d.defaultVal3 || ""
            } : a[d.tempKey] = {
              lng: d.defaultVal || 0,
              lat: d.defaultVal2 || 0
            };
            break;
          case "input":
          case "inputNumber":
          case "textarea":
            a[d.tempKey] = d.defaultVal;
            break;
          case "radioGroup":
          case "select":
          case "checkboxGroup":
            d.booleanVal ? a[d.tempKey] = d.defaultVal ? 1 : 0 : a[d.tempKey] = d.defaultVal;
            break;
          case "date":
          case "time":
          case "monthRange":
            d.dateType === "date" || d.dateType === "datetime" || d.dateType === "time" || d.dateType === "year" || d.dateType === "month" ? a[d.tempKey] = d.defaultVal : (d.dateType === "daterange" || d.dateType === "datetimerange" || d.dateType === "timerange" || d.type === "monthRange") && (a[d.tempKey] = d.defaultVal && d.defaultVal2 && [d.defaultVal, d.defaultVal2] || []);
            break;
        }
    }
    function me() {
      let d = we(l.formData);
      if (C.value)
        for (let a of d)
          ge(a);
      else
        ge(d);
      f.value = d;
    }
    function ge(d) {
      for (let a of d)
        if (a != null && a.type)
          switch (a.type) {
            case "selectInput":
              const F = "selectInput" + Math.floor(Math.random() * 1e8);
              a.tempKey = F, u.value[F] = z({
                key: a.key || null,
                val: a.defaultVal || null
              }), h.push(
                Be(
                  () => u.value[F],
                  (Y) => {
                    Ve(Y, a);
                  },
                  { immediate: !0, flush: "sync" }
                )
              );
              break;
            case "inputMap":
              const V = "inputMap" + Math.floor(Math.random() * 1e8);
              a.key && (a.tempKey = V, a.key3 ? u.value[V] = a.defaultVal !== void 0 && a.defaultVal2 !== void 0 ? {
                lng: a.defaultVal,
                lat: a.defaultVal2,
                name: a.defaultVal3 || ""
              } : {
                lng: null,
                lat: null,
                name: null
              } : u.value[V] = a.defaultVal !== void 0 && a.defaultVal2 !== void 0 ? {
                lng: a.defaultVal,
                lat: a.defaultVal2
              } : {
                lng: null,
                lat: null
              }, h.push(
                Be(
                  () => u.value[V],
                  (Y) => {
                    Ve(Y, a);
                  },
                  { immediate: !0, flush: "sync" }
                )
              ));
              break;
            case "input":
            case "inputNumber":
            case "textarea":
              const pe = "inputT" + Math.floor(Math.random() * 1e8);
              a.key && (a.tempKey = pe, u.value[pe] = a.defaultVal !== void 0 ? a.defaultVal : null, h.push(
                Be(
                  () => u.value[pe],
                  (Y) => {
                    Ve(Y, a);
                  },
                  { immediate: !0, flush: "sync" }
                )
              ));
              break;
            case "select":
            case "radioGroup":
            case "checkboxGroup":
              if (a.options || (a.options = []), (a.type === "checkboxGroup" || a.type === "radioGroup") && (a.options = z(we(a.options))), a.asyncOption)
                if (a.changeOption)
                  if (Array.isArray(a.changeOption)) {
                    let Y = !0;
                    for (let ie of a.changeOption)
                      if (!ie.valKey || !ie.key) {
                        Y = !1;
                        break;
                      }
                    Y ? h.push(
                      Be(
                        () => {
                          let ie = "";
                          if (Array.isArray(a.changeOption))
                            for (let Ie of a.changeOption) {
                              let He = o.value[Ie.valKey];
                              if (He && !Array.isArray(He) || Array.isArray(He) && He.length || He === 0 || He === !1)
                                ie += "&" + Ie.key + "=" + He;
                              else if (!Ie.notRequired)
                                return !1;
                            }
                          return ie;
                        },
                        (ie) => {
                          let Ie = we(u.value[a.tempKey]);
                          if (u.value[a.tempKey] = null, ie && a.optionUrl) {
                            let He = a.optionUrl.indexOf("?") !== -1 ? a.optionUrl : a.optionUrl + "?";
                            xe((He + ie).replace(/\?&/, "?"), a, Ie);
                          } else
                            a.localOption ? et(a, "options", [...a.localOption]) : et(a, "options", []), Me(Ie) && Se(Ie, a);
                        },
                        {
                          immediate: !0
                        }
                      )
                    ) : a.localOption ? et(a, "options", [...a.localOption]) : et(a, "options", []);
                  } else typeof a.changeOption == "object" ? a.changeOption.valKey && a.changeOption.key && h.push(
                    Be(
                      () => typeof a.changeOption == "object" && !Array.isArray(a.changeOption) ? o.value[a.changeOption.valKey] : !1,
                      (Y) => {
                        let ie = we(u.value[a.tempKey]);
                        if (u.value[a.tempKey] = null, (Y && !Array.isArray(Y) || Array.isArray(Y) && Y.length || Y === 0 || Y === !1) && a.optionUrl && typeof a.changeOption == "object" && !Array.isArray(a.changeOption)) {
                          let Ie = a.optionUrl.indexOf("?") !== -1 ? a.optionUrl : a.optionUrl + "?";
                          xe((Ie + "&" + a.changeOption.key + "=" + Y).replace(/\?&/, "?"), a, ie);
                        } else
                          a.localOption ? et(a, "options", [...a.localOption]) : et(a, "options", []), Me(ie) && Se(ie, a);
                      },
                      { immediate: !0 }
                    )
                  ) : Z(a.changeOption) === "Boolean" && h.push(
                    Be(
                      () => {
                        const Y = Rt(l.formData, (ie) => (ie == null ? void 0 : ie.key) === a.key);
                        return Y.optionUrl = xn(Y.optionUrl), Y.optionUrl.value;
                      },
                      (Y) => {
                        let ie = we(u.value[a.tempKey]);
                        u.value[a.tempKey] = null, Y ? xe(Y, a, ie) : (a.localOption ? et(a, "options", [...a.localOption]) : et(a, "options", []), Me(ie) && Se(ie, a));
                      },
                      {
                        immediate: !0
                      }
                    )
                  );
                else a.optionUrl && xe(a.optionUrl, a);
              else Z(a.borrowOption) === "String" && Fe(function() {
                a.options = Rt(f.value, (Y) => (Y == null ? void 0 : Y.key) === a.borrowOption).options;
              });
              const de = "opEle" + Math.floor(Math.random() * 1e8);
              a.key && (a.tempKey = de, a.type === "select" && a.multiple || a.type === "checkboxGroup" ? u.value[de] = a.defaultVal !== void 0 ? a.defaultVal : [] : a.booleanVal ? u.value[de] = a.defaultVal !== void 0 ? a.defaultVal ? 1 : 0 : null : u.value[de] = a.defaultVal !== void 0 ? a.defaultVal : null, h.push(
                Be(
                  () => u.value[de],
                  (Y) => {
                    Ve(Y, a);
                  },
                  {
                    immediate: !0,
                    flush: "sync"
                  }
                )
              ));
              break;
            case "date":
            case "time":
            case "monthRange":
              const Pe = "date" + Math.floor(Math.random() * 1e8);
              a.tempKey = Pe, a.dateType === "date" || a.dateType === "datetime" || a.dateType === "time" || a.dateType === "year" || a.dateType === "month" ? u.value[Pe] = a.defaultVal || null : (a.dateType === "daterange" || a.dateType === "datetimerange" || a.dateType === "timerange" || a.type === "monthRange") && (u.value[Pe] = a.defaultVal && a.defaultVal2 && [a.defaultVal, a.defaultVal2] || []), h.push(
                Be(
                  () => u.value[Pe],
                  (Y) => {
                    Ve(Y, a);
                  },
                  { flush: "sync" }
                )
              );
              break;
          }
    }
    function xe(d, a, F) {
      Ze.get(d).then((V) => {
        var Pe;
        let pe;
        if (Ee(a.options) ? pe = a.options.value : pe = a.options, !pe)
          return;
        let de = ((Pe = V == null ? void 0 : V.data) == null ? void 0 : Pe.records) || (V == null ? void 0 : V.data) || V || [];
        Array.isArray(de) ? (a.optionFilter && Z(a.optionFilter) === "Function" && (de = a.optionFilter(de)), a.optionLabel && a.optionVal ? (pe.length = 0, pe.push(
          ...de.map((Y) => {
            let ie;
            if (Array.isArray(a.optionLabel)) {
              let Ie = "";
              a.optionLabel.forEach((He, gl) => {
                let jt = String(Y[He]);
                gl === 1 ? Ie += "（" + jt : gl > 1 ? Ie += "、" + jt : Ie += jt;
              }), ie = {
                label: Ie + "）",
                val: a.optionVal && Y[a.optionVal]
              };
            } else
              ie = {
                label: a.optionLabel && Y[a.optionLabel],
                val: a.optionVal && Y[a.optionVal]
              };
            if (a.collectLabel)
              if (Array.isArray(a.collectLabel))
                for (let Ie of a.collectLabel)
                  Ie.valKey && Ie.valKey !== "label" && (ie[Ie.valKey] = Y[Ie.valKey]);
              else
                a.collectLabel.valKey && a.collectLabel.valKey !== "label" && (ie[a.collectLabel.valKey] = Y[a.collectLabel.valKey]);
            if (ie.val !== null && ie.val !== void 0)
              return ie;
          })
        )) : (pe.length = 0, pe.push(...de))) : pe.length = 0, a.localOption && pe.unshift(...a.localOption), Me(F) && Se(F, a), a.disableOptionByOthers && (Z(a.disableOptionByOthers) === "String" ? h.push(
          Be(
            () => o.value[a.disableOptionByOthers],
            (Y) => {
              if (E(a.tempKey), !!pe) {
                for (let ie of pe)
                  ie.disabled && (ie.disabled = !1);
                if (Y || Y === 0 || Y === !1)
                  for (let ie of pe)
                    ie.val === Y && (ie.disabled = !0);
              }
            },
            {
              immediate: !0
            }
          )
        ) : Array.isArray(a.disableOptionByOthers) && h.push(
          Be(
            () => a.disableOptionByOthers.filter((Y) => Y).map((Y) => o.value[Y]),
            (Y) => {
              if (E(a.tempKey), !!pe) {
                for (let ie of pe)
                  ie.disabled && (ie.disabled = !1);
                if (Y) {
                  for (let ie of pe)
                    for (let Ie = 0; Ie < Y.length; Ie++)
                      if (ie.val === Y[Ie]) {
                        ie.disabled = !0, Y.splice(Ie, 1);
                        break;
                      }
                }
              }
            },
            {
              immediate: !0
            }
          )
        )), e(
          "on-options-request-back",
          JSON.parse(
            JSON.stringify({
              e: a,
              valGroup: o.value
            })
          )
        );
      }).catch(() => {
        console.warn("拉取选项出错");
      });
    }
    function Se(d, a) {
      Array.isArray(qt(a.options)) && At(qt(a.options), { val: d }) !== -1 && (u.value[a.tempKey] = d);
    }
    function Te() {
      if (o.value = {}, C.value)
        for (let d of l.formData)
          le(d);
      else
        le(l.formData);
    }
    function le(d) {
      for (let a of d)
        a != null && a.key && (a.type === "checkboxGroup" || a.type === "select" && a.multiple ? o.value[a.key] = a.defaultVal !== void 0 && a.show === void 0 ? a.defaultVal : [] : a.type === "editor" || a.type === "editorPro" ? o.value[a.key] = a.defaultVal !== void 0 && a.show === void 0 ? a.defaultVal : "" : (o.value[a.key] = a.defaultVal !== void 0 && a.show === void 0 ? a.defaultVal : null, a.key2 && (o.value[a.key2] = a.defaultVal2 !== void 0 && a.show === void 0 ? a.defaultVal2 : null)));
    }
    function Ve(d, a) {
      if (a != null && a.showing)
        switch (a.type) {
          case "selectInput":
            d && (d.beforeKey && delete o.value[d.beforeKey], o.value[d.key] = d.val);
            break;
          case "inputMap":
            if (!a.key || !a.key2)
              return;
            d ? (o.value[a.key] = d.lng, o.value[a.key2] = d.lat, a.key3 && (o.value[a.key3] = d.name)) : (o.value[a.key] = null, o.value[a.key2] = null, a.key3 && (o.value[a.key3] = null));
            break;
          case "input":
          case "inputNumber":
          case "textarea":
            if (!a.key)
              return;
            if (d || d === 0) {
              let pe = /^-?\d+(.\d+)?$/;
              a.numberVal && pe.test(d) ? o.value[a.key] = Number(d) : o.value[a.key] = d;
            } else
              o.value[a.key] = null;
            break;
          case "select":
          case "radioGroup":
          case "checkboxGroup":
            if (!a.key)
              return;
            if (a.booleanVal && !a.multiple ? o.value[a.key] = d === void 0 || d === "" || d === null ? null : !!d : a.multiple || a.type === "checkboxGroup" ? o.value[a.key] = Object.assign([], d) : o.value[a.key] = d, a.collectLabel) {
              const pe = Ne(a, d);
              if (Array.isArray(a.collectLabel)) {
                for (let de of a.collectLabel)
                  if (de != null && de.key && de.valKey) {
                    const Pe = je(de.key);
                    let Y = null;
                    if (Array.isArray(pe)) {
                      if (Y = pe.map((ie) => ie[de.valKey]), o.value[de.key] = Y, Pe)
                        for (const ie of Pe)
                          u.value[ie.tempKey] = Y;
                    } else if (pe && Me(pe[de.valKey]) && (Y = pe[de.valKey]), o.value[de.key] = Y, Pe)
                      for (const ie of Pe)
                        ie.booleanVal && typeof Y == "boolean" ? u.value[ie.tempKey] = Y ? 1 : 0 : u.value[ie.tempKey] = Y;
                  }
              } else if (dt(a.collectLabel)) {
                const de = a.collectLabel;
                if (de.key && de.valKey) {
                  const Pe = je(de.key);
                  let Y = null;
                  if (Array.isArray(pe)) {
                    if (Y = pe.map((ie) => ie[de.valKey]), o.value[de.key] = Y, Pe)
                      for (const ie of Pe)
                        u.value[ie.tempKey] = Y;
                  } else if (pe && Me(pe[de.valKey]) && (Y = pe[de.valKey]), o.value[de.key] = Y, Pe)
                    for (const ie of Pe)
                      ie.booleanVal && typeof Y == "boolean" ? u.value[ie.tempKey] = Y ? 1 : 0 : u.value[ie.tempKey] = Y;
                }
              }
            }
            break;
          case "date":
          case "time":
          case "monthRange":
            if (!a.key)
              return;
            let F = a.dateType;
            const V = {
              date: "YYYY-MM-DD",
              daterange: "YYYY-MM-DD",
              datetime: "YYYY-MM-DD HH:mm:ss",
              datetimerange: "YYYY-MM-DD HH:mm:ss",
              year: "YYYY",
              month: "YYYY-MM"
            };
            if (F === "date" || F === "datetime" || F === "time" || F === "year" || F === "month")
              d ? (F === "time" ? o.value[a.key] = d : o.value[a.key] = vt(d).format(typeof a.format == "string" ? a.format : V[F]), F === "date" && a.addTime && (o.value[a.key] += " 00:00:00")) : o.value[a.key] = null;
            else if (a.type === "monthRange" || F === "daterange" || F === "datetimerange" || F === "timerange") {
              if (!a.key2)
                return;
              d && d[0] && d[1] ? (F === "timerange" ? (o.value[a.key] = d[0], o.value[a.key2] = d[1]) : a.type === "monthRange" ? (o.value[a.key] = typeof a.format == "string" && vt(d[0]).format(a.format) || d[0], o.value[a.key2] = typeof a.format == "string" && a.format && vt(d[1]).format(a.format) || d[1]) : (o.value[a.key] = vt(d[0]).format(a.format || F && V[F]), o.value[a.key2] = vt(d[1]).format(a.format || F && V[F])), F === "daterange" && a.addTime && (o.value[a.key] += " 00:00:00", o.value[a.key2] += " 23:59:59")) : (o.value[a.key] = null, o.value[a.key2] = null);
            }
            break;
        }
    }
    function Ne(d, a) {
      const F = qt(d == null ? void 0 : d.options);
      if (F)
        if (d != null && d.multiple || (d == null ? void 0 : d.type) === "checkboxGroup") {
          if (a) {
            let V = [];
            for (let pe of F)
              a.indexOf(pe == null ? void 0 : pe.val) !== -1 && V.push(pe);
            return V;
          }
          return !1;
        } else {
          if (a || a === 0 || a === !1) {
            for (let V of F)
              if ((V == null ? void 0 : V.val) === a)
                return V;
          }
          return !1;
        }
    }
    function je(d, a = null) {
      const F = [];
      if (C.value)
        for (let V of f.value)
          for (let pe of V)
            pe.key === d && typeof pe.tempKey == "string" && F.push(pe);
      else
        for (let V of f.value)
          V.key === d && typeof V.tempKey == "string" && F.push(V);
      if (F.length === 0)
        return !1;
      if (a && typeof a == "function") {
        const V = F.filter((pe) => a(pe));
        return V.length > 0 ? V : !1;
      }
      return F;
    }
    function S(d, a) {
      let F = {};
      for (let V in o.value)
        o.value.hasOwnProperty(V) && d[V] !== void 0 && (F[V] = d[V], delete d[V]);
      P(F, a);
      for (let V in d)
        d.hasOwnProperty(V) && (s.indexOf(V) < 0 && s.push(V), o.value[V] = d[V]);
    }
    function T(d) {
      let a = we(d);
      if (C.value) {
        let F = [];
        for (let V of l.formData)
          F.push(...ne(V, a));
        return F;
      }
      return ne(l.formData, a);
    }
    function ne(d, a) {
      return d.filter((F) => {
        for (let V of Object.keys(a))
          if ((F == null ? void 0 : F.key) === V && A.value.indexOf(V) > -1 && !(a[V] === null || (Array.isArray(a[V]) || Z(a[V]) === "Object") && Ke(a[V])))
            return delete a[V], !0;
        return !1;
      }).map((F) => F == null ? void 0 : F.key);
    }
    function P(d, a = !1) {
      let F = we(d);
      ce(d, a);
      for (let V in o.value)
        if (o.value.hasOwnProperty(V) && d[V] !== void 0 && d[V] !== "--") {
          if (Array.isArray(d[V]))
            d[V] = d[V].filter((de) => de !== "--");
          else if (Z(d[V]) === "Object")
            for (let de in d[V])
              d[V].hasOwnProperty(de) && d[V][de] === "--" && (d[V][de] = null);
          je(V, (de) => !!(de.booleanVal && !de.multiple)) ? o.value[V] = !!d[V] : o.value[V] = d[V];
        } else a || (o.value[V] = Array.isArray(o.value[V]) ? [] : null);
      Fe(function() {
        vn(T(F));
      });
    }
    function ce(d, a = !1) {
      if (C.value)
        for (let F of f.value)
          ae(F, d, a);
      else
        ae(f.value, d, a);
    }
    function ae(d, a, F = !1) {
      for (let V of d)
        if (V != null && V.key && (F && (a[V.key] !== void 0 || V.key2 && a[V.key2] !== void 0) || !F) && V.tempKey)
          switch (V.type) {
            case "inputMap":
              if (!V.key2)
                continue;
              Z(a[V.key]) === "Number" && Z(a[V.key2] === "Number") ? V.key3 ? u.value[V.tempKey] = {
                lng: a[V.key],
                lat: a[V.key2],
                name: a[V.key3]
              } : u.value[V.tempKey] = {
                lng: a[V.key],
                lat: a[V.key2]
              } : V.key3 ? u.value[V.tempKey] = {
                lng: null,
                lat: null,
                name: null
              } : u.value[V.tempKey] = {
                lng: null,
                lat: null
              };
              break;
            case "input":
            case "inputNumber":
            case "textarea":
              a[V.key] && a[V.key] !== "--" || a[V.key] === 0 ? u.value[V.tempKey] = a[V.key] : u.value[V.tempKey] = null;
              break;
            case "select":
            case "radioGroup":
            case "checkboxGroup":
              a[V.key] && a[V.key] !== "--" || a[V.key] === 0 || a[V.key] === !1 ? V.multiple || V.type === "checkboxGroup" ? u.value[V.tempKey] = [...a[V.key]] : V.booleanVal ? u.value[V.tempKey] = a[V.key] ? 1 : 0 : u.value[V.tempKey] = a[V.key] : V.multiple || V.type === "checkboxGroup" ? u.value[V.tempKey] = [] : u.value[V.tempKey] = null;
              break;
            case "date":
            case "time":
              if (V.dateType === "date" || V.dateType === "datetime" || V.dateType === "year" || V.dateType === "month" || V.dateType === "time")
                u.value[V.tempKey] = a[V.key] && a[V.key] !== "--" ? a[V.key] : null;
              else if (V.dateType === "daterange" || V.dateType === "datetimerange" || V.dateType === "timerange") {
                if (!V.key2)
                  continue;
                u.value[V.tempKey] = a[V.key] && a[V.key] !== "--" && a[V.key2] && a[V.key2] !== "--" && [a[V.key], a[V.key2]] || [];
              }
              break;
          }
    }
    function ue(d) {
      if (Array.isArray(d))
        for (let a of d)
          Oe(a);
      else Z(d) === "Object" && Oe(d);
    }
    function Oe(d) {
      const { index: a, indexB: F, key: V, val: pe } = d;
      if (typeof a == "number")
        if (Array.isArray(f.value[a])) {
          if (typeof F == "number")
            if (V && d.hasOwnProperty("val"))
              f.value[a][F][V] = pe;
            else
              for (let de of Object.keys(d))
                de !== "index" && V !== "indexB" && (f.value[a][F][de] = d[de]);
        } else if (V && d.hasOwnProperty("val"))
          f.value[a][V] = pe;
        else
          for (let de of Object.keys(d))
            de !== "index" && (f.value[a][de] = d[de]);
    }
    function Ye({ label: d, root: a }) {
      a.key2 && (o.value[a.key2] = d), ct({
        e: d,
        root: a
      });
    }
    function nt(d) {
      d.beforeKey && Pn(m.value, (a) => a === d.beforeKey), d.key && (m.value.indexOf(d.key) === -1 && m.value.push(d.key), ct({
        e: null,
        root: d
      }));
    }
    function qe({ name: d, root: a }) {
      a.key2 && (o.value[a.key2] = d), ct({
        e: d,
        root: a
      });
    }
    function Tt({ e: d, root: a }) {
      ct({
        e: d,
        root: a
      }), Fe(function() {
        var F, V;
        (V = (F = r.value) == null ? void 0 : F.validateField) == null || V.call(F, a.key);
      });
    }
    function ct({ e: d, root: a }) {
      De(() => {
        var V;
        let F = {
          event: d
        };
        if (a.key && (F[a.key] = o.value[a.key]), a.key2 && (F[a.key2] = o.value[a.key2]), Array.isArray(a.collectLabel))
          for (let pe of a.collectLabel)
            F[pe.key] = o.value[pe.key];
        else (V = a.collectLabel) != null && V.key && (F[a.collectLabel.key] = o.value[a.collectLabel.key]);
        e("on-item-change", F);
      }, 300);
    }
    function yl() {
      let d = {};
      for (let a of D.value)
        d[a] = o.value[a];
      return l.trim && (d = jl(d)), d;
    }
    function hn() {
      var d, a;
      (a = (d = r.value) == null ? void 0 : d.validate) == null || a.call(d);
    }
    function yn(d) {
      De(() => {
        var a, F;
        (F = (a = r.value) == null ? void 0 : a.validateField) == null || F.call(a, d, () => {
        });
      }, 10);
    }
    function vn(d) {
      De(() => {
        var a, F;
        if (Array.isArray(d))
          for (let V of d)
            (F = (a = r.value) == null ? void 0 : a.validateField) == null || F.call(a, V, () => {
            });
      }, 10);
    }
    function gn(d) {
      d !== void 0 && (y.value = !!d);
    }
    function Wt() {
      var d, a;
      l.disabled || (a = (d = r.value) == null ? void 0 : d.validate) == null || a.call(d, (F) => {
        I || (I = !0, F && (y.value = !0, e("on-submit", yl())), De(() => {
          I = !1;
        }, 2e3));
      });
    }
    return We(() => {
      Te(), me();
    }), i({
      resetForm: O,
      refreshFormDom: G,
      reRenderForm: ee,
      setItemToValGroup: S,
      updateValGroup: P,
      updateFormDataT: ue,
      validate: hn,
      reValidate: yn,
      changeLoading: gn,
      getValGroup: yl,
      submit: Wt
    }), (d, a) => {
      const F = re("FormItem"), V = re("Button"), pe = re("Form");
      return w(), te(pe, {
        ref_key: "formGroupXRef",
        ref: r,
        model: c(o),
        rules: c(B),
        "label-width": l.labelWidth,
        inline: l.inline,
        "show-message": l.showMessage,
        class: "formXN",
        key: c(g)
      }, {
        default: fe(() => [
          Q(F, { style: { display: "none" } }, {
            default: fe(() => a[0] || (a[0] = [
              R("input", { type: "text" }, null, -1)
            ])),
            _: 1,
            __: [0]
          }),
          c(C) ? (w(!0), $(ke, { key: 0 }, _e(c(f), (de, Pe) => (w(), $("div", {
            class: ye([d.teamClass, "formTeamBox" + Pe]),
            key: "formTeamBox" + Pe
          }, [
            (w(!0), $(ke, null, _e(de, (Y, ie) => (w(), $(ke, {
              key: "formItem" + ie
            }, [
              x(Y) ? (w(), te(Ml, {
                key: 0,
                item: Y,
                style: he(c(L)),
                "item-style": c(K),
                "val-group": c(o),
                "temp-keys": c(u),
                inline: l.inline,
                disabled: l.disabled,
                "label-width": l.labelWidth,
                "item-width": l.itemWidth,
                "mgr-url": c(p),
                "upload-url": c(_),
                onItemChange: ct,
                onReValidate: Tt,
                onClearTempKeyItem: E,
                onSelectInputChange: nt,
                onAlNameChange: qe,
                onAsyncLabelChange: Ye
              }, mt({ _: 2 }, [
                _e(U(de), (Ie) => ({
                  name: Ie.slotName,
                  fn: fe((He) => [
                    $e(d.$slots, Ie.slotName, {
                      valGroup: He.valGroup
                    })
                  ])
                }))
              ]), 1032, ["item", "style", "item-style", "val-group", "temp-keys", "inline", "disabled", "label-width", "item-width", "mgr-url", "upload-url"])) : se("", !0)
            ], 64))), 128))
          ], 2))), 128)) : se("", !0),
          (w(!0), $(ke, null, _e(c(f), (de, Pe) => (w(), $(ke, {
            key: "formItem" + Pe
          }, [
            !c(C) && x(de) ? (w(), te(Ml, {
              key: 0,
              item: de,
              style: he(c(L)),
              "item-style": c(K),
              "val-group": c(o),
              "temp-keys": c(u),
              inline: l.inline,
              disabled: l.disabled,
              "label-width": l.labelWidth,
              "item-width": l.itemWidth,
              "mgr-url": c(p),
              "upload-url": c(_),
              onItemChange: ct,
              onReValidate: Tt,
              onClearTempKeyItem: E,
              onSelectInputChange: nt,
              onAlNameChange: qe,
              onAsyncLabelChange: Ye
            }, mt({ _: 2 }, [
              _e(U(d.formData), (Y) => ({
                name: Y.slotName,
                fn: fe((ie) => [
                  $e(d.$slots, Y.slotName, {
                    valGroup: ie.valGroup
                  })
                ])
              }))
            ]), 1032, ["item", "style", "item-style", "val-group", "temp-keys", "inline", "disabled", "label-width", "item-width", "mgr-url", "upload-url"])) : se("", !0)
          ], 64))), 128)),
          l.showLongOkBt ? (w(), te(F, { key: 1 }, {
            default: fe(() => [
              Q(V, {
                onClick: Wt,
                style: he(c(K)),
                type: "primary",
                loading: l.btnLoading && c(y),
                disabled: l.disabled
              }, {
                default: fe(() => [
                  Le(j(l.longOkBtTxt || c(M)("r.confirm")), 1)
                ]),
                _: 1
              }, 8, ["style", "loading", "disabled"])
            ]),
            _: 1
          })) : se("", !0),
          R("div", wi, [
            l.showInlineOkBt ? (w(), te(V, {
              key: 0,
              type: "primary",
              class: ye({ inlineFormBtXN: l.inline, okBtnXN: !0 }),
              onClick: Wt,
              loading: l.btnLoading && c(y),
              disabled: l.disabled
            }, {
              default: fe(() => [
                Le(j(l.inlineOkBtTxt || c(M)("r.confirm")), 1)
              ]),
              _: 1
            }, 8, ["class", "loading", "disabled"])) : se("", !0),
            l.showInlineClearBt ? (w(), te(V, {
              key: 1,
              onClick: O,
              class: ye({ inlineFormBtXN: l.inline }),
              type: "dashed"
            }, {
              default: fe(() => [
                Le(j(l.inlineClearBtTxt || c(M)("r.clear")), 1)
              ]),
              _: 1
            }, 8, ["class"])) : se("", !0)
          ])
        ]),
        _: 3
      }, 8, ["model", "rules", "label-width", "inline", "show-message"]);
    };
  }
}), _i = /* @__PURE__ */ ve({
  __name: "FormGroup",
  props: {
    formData: { default: () => [] },
    width: { default: () => Re().formGroupWidth },
    labelWidth: { default: () => Re().formGroupLabelWidth },
    contentWidth: { default: "70%" },
    itemWidth: { default: 200 },
    showOkBt: { type: Boolean, default: !0 },
    showCancelBt: { type: Boolean, default: !0 },
    okBtTxt: {},
    cancelBtTxt: {},
    btnLoading: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    uploadUrl: { default: "" }
  },
  emits: ["on-cancel"],
  setup(t, { expose: i, emit: n }) {
    const e = n, l = t, r = z({ width: l.width }), o = z(!1), f = z(), u = W(() => {
      var A, U;
      if (Array.isArray(l.formData))
        if (Array.isArray(l.formData[0])) {
          let v = [];
          for (let N of l.formData)
            N && (v = v.concat(
              N.filter((O) => (O == null ? void 0 : O.type) === "custom" || (O == null ? void 0 : O.type) === "input" && O.slotName && O.slotPosition)
            ));
          return v;
        } else
          return (U = (A = l.formData) == null ? void 0 : A.filter) == null ? void 0 : U.call(
            A,
            (v) => (v == null ? void 0 : v.type) === "custom" || (v == null ? void 0 : v.type) === "input" && v.slotName && v.slotPosition
          );
      return [];
    });
    function h() {
      return new Promise((A) => {
        var U, v;
        (v = (U = f.value).resetForm) == null || v.call(U).then((N) => {
          A(N);
        });
      });
    }
    function p() {
      return new Promise((A) => {
        var U, v;
        (v = (U = f.value).refreshFormDom) == null || v.call(U).then((N) => {
          A(N);
        });
      });
    }
    function m() {
      return new Promise((A) => {
        var U, v;
        (v = (U = f.value).reRenderForm) == null || v.call(U).then((N) => {
          A(N);
        });
      });
    }
    function s(A, U) {
      var v, N;
      (N = (v = f.value).setItemToValGroup) == null || N.call(v, A, U);
    }
    function y(A, U) {
      var v, N;
      (N = (v = f.value).updateValGroup) == null || N.call(v, A, U);
    }
    function g(A) {
      var U, v;
      (v = (U = f.value).updateFormDataT) == null || v.call(U, A);
    }
    function _() {
      var A, U;
      (U = (A = f.value).validate) == null || U.call(A);
    }
    function I(A) {
      var U, v;
      (v = (U = f.value).reValidate) == null || v.call(U, A);
    }
    function C(A) {
      var U, v;
      A !== void 0 && (o.value = !!A, (v = (U = f.value).changeLoading) == null || v.call(U, o.value));
    }
    function L() {
      var A, U;
      return (U = (A = f.value).getValGroup) == null ? void 0 : U.call(A);
    }
    function K() {
      o.value = !0;
    }
    function B() {
      var A, U;
      (U = (A = f.value).submit) == null || U.call(A);
    }
    function D() {
      e("on-cancel"), De(() => {
        var A, U;
        o.value = !1, (U = (A = f.value).changeLoading) == null || U.call(A, !1);
      }, 1e3);
    }
    return i({
      resetForm: h,
      refreshFormDom: p,
      reRenderForm: m,
      setItemToValGroup: s,
      updateValGroup: y,
      updateFormDataT: g,
      validate: _,
      reValidate: I,
      changeLoading: C,
      getValGroup: L,
      submit: B,
      close: D
    }), (A, U) => {
      const v = re("Button");
      return w(), $("div", {
        style: he(c(r)),
        class: "formGroupBoxVM"
      }, [
        Q(Ht, ht({
          ref_key: "formRRef",
          ref: f
        }, A.$attrs, {
          "form-data": l.formData,
          "label-width": l.labelWidth,
          "content-width": l.contentWidth,
          "item-width": l.itemWidth,
          btnLoading: l.btnLoading,
          disabled: l.disabled,
          "upload-url": l.uploadUrl,
          onOnSubmit: K
        }), mt({ _: 2 }, [
          _e(c(u), (N) => ({
            name: N.slotName,
            fn: fe(({ valGroup: O }) => [
              $e(A.$slots, N.slotName, { valGroup: O })
            ])
          }))
        ]), 1040, ["form-data", "label-width", "content-width", "item-width", "btnLoading", "disabled", "upload-url"]),
        be(R("div", {
          class: "formFooterVM",
          style: he({ marginLeft: l.labelWidth + "px" })
        }, [
          R("div", {
            style: he({ width: l.contentWidth }),
            class: "btnBoxKAL"
          }, [
            l.showOkBt ? (w(), te(v, {
              key: 0,
              onClick: B,
              class: "form-save-btn",
              loading: l.btnLoading && c(o),
              disabled: l.disabled
            }, {
              default: fe(() => [
                Le(j(l.okBtTxt || c(M)("r.confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading", "disabled"])) : se("", !0),
            l.showCancelBt ? (w(), te(v, {
              key: 1,
              onClick: D,
              class: "form-cancel-btn"
            }, {
              default: fe(() => [
                Le(j(l.cancelBtTxt || c(M)("r.cancel")), 1)
              ]),
              _: 1
            })) : se("", !0)
          ], 4)
        ], 4), [
          [Ce, l.showOkBt || l.showCancelBt]
        ])
      ], 4);
    };
  }
}), cl = /* @__PURE__ */ ve({
  __name: "SearchForm",
  props: {
    formData: { default: () => [] },
    labelWidth: { default: () => Re().searchFormLabelWidth },
    itemWidth: { default: () => Re().searchFormItemWidth },
    showInlineOkBt: { type: Boolean, default: !0 },
    showInlineClearBt: { type: Boolean, default: !0 }
  },
  emits: ["on-search"],
  setup(t, { expose: i, emit: n }) {
    const e = n, l = t, r = z(), o = (B) => {
      (B == null ? void 0 : B.keyCode) === 13 && K();
    }, f = W(() => {
      var B, D;
      if (Array.isArray(l.formData[0])) {
        let A = [];
        for (let U of l.formData)
          U && (A = A.concat(
            U.filter((v) => (v == null ? void 0 : v.type) === "custom" || (v == null ? void 0 : v.type) === "input" && v.slotName && v.slotPosition)
          ));
        return A;
      }
      return (D = (B = l.formData) == null ? void 0 : B.filter) == null ? void 0 : D.call(
        B,
        (A) => (A == null ? void 0 : A.type) === "custom" || (A == null ? void 0 : A.type) === "input" && A.slotName && A.slotPosition
      );
    });
    function u() {
      return new Promise((B) => {
        var D, A;
        (A = (D = r.value).resetForm) == null || A.call(D).then(() => {
          B();
        });
      });
    }
    function h() {
      return new Promise((B) => {
        var D, A;
        (A = (D = r.value).refreshFormDom) == null || A.call(D).then(() => {
          B();
        });
      });
    }
    function p() {
      return new Promise((B) => {
        var D, A;
        (A = (D = r.value).reRenderForm) == null || A.call(D).then(() => {
          B();
        });
      });
    }
    function m(B, D) {
      var A, U;
      (U = (A = r.value).setItemToValGroup) == null || U.call(A, B, D);
    }
    function s(B, D) {
      var A, U;
      (U = (A = r.value).updateValGroup) == null || U.call(A, B, D);
    }
    function y(B) {
      var D, A;
      (A = (D = r.value).updateFormDataT) == null || A.call(D, B);
    }
    function g() {
      var B, D;
      (D = (B = r.value).validate) == null || D.call(B);
    }
    function _(B) {
      var D, A;
      (A = (D = r.value).reValidate) == null || A.call(D, B);
    }
    function I(B) {
      var D, A;
      (A = (D = r.value).changeLoading) == null || A.call(D, B === void 0 ? !1 : B);
    }
    function C() {
      var B, D;
      return (D = (B = r.value).getValGroup) == null ? void 0 : D.call(B);
    }
    function L(B) {
      e("on-search", B);
    }
    function K() {
      var B, D;
      (D = (B = r.value).submit) == null || D.call(B);
    }
    return We(() => {
      const B = r.value.$el;
      B != null && B.parentNode && B.parentNode.addEventListener("keyup", o);
    }), ut(() => {
      var D;
      const B = (D = r.value) == null ? void 0 : D.$el;
      B != null && B.parentNode && B.parentNode.removeEventListener("keyup", o);
    }), i({
      resetForm: u,
      refreshFormDom: h,
      reRenderForm: p,
      setItemToValGroup: m,
      updateValGroup: s,
      updateFormDataT: y,
      validate: g,
      reValidate: _,
      changeLoading: I,
      getValGroup: C,
      submit: K
    }), (B, D) => (w(), te(Ht, ht({
      ref_key: "formRRef",
      ref: r
    }, B.$attrs, {
      "form-data": l.formData,
      "label-width": l.labelWidth,
      "item-width": l.itemWidth,
      inline: "",
      "show-long-ok-bt": !1,
      "show-inline-ok-bt": l.showInlineOkBt,
      "inline-ok-bt-txt": c(M)("r.check"),
      "show-inline-clear-bt": l.showInlineClearBt,
      "show-message": !1,
      onOnSubmit: L
    }), mt({ _: 2 }, [
      _e(c(f), (A) => ({
        name: A.slotName,
        fn: fe(({ valGroup: U }) => [
          $e(B.$slots, A.slotName, { valGroup: U })
        ])
      }))
    ]), 1040, ["form-data", "label-width", "item-width", "show-inline-ok-bt", "inline-ok-bt-txt", "show-inline-clear-bt"]));
  }
}), Ci = /* @__PURE__ */ ve({
  __name: "FormModal",
  props: {
    title: {},
    formData: { default: () => [] },
    width: { default: () => Re().formModalWidth },
    labelWidth: { default: () => Re().formModalLabelWidth },
    okBtTxt: {},
    cancelBtTxt: {},
    hideCancelBt: { type: Boolean, default: !1 },
    hideFooter: { type: Boolean, default: !1 },
    btnLoading: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    uploadUrl: { default: "" }
  },
  emits: ["on-close", "on-open"],
  setup(t, { expose: i, emit: n }) {
    const e = n, l = t, r = z(), o = z(!1), f = z(!1), u = W(() => {
      var v, N;
      if (Array.isArray(l.formData[0])) {
        let O = [];
        for (let ee of l.formData)
          ee && (O = O.concat(
            ee.filter((G) => (G == null ? void 0 : G.type) === "custom" || (G == null ? void 0 : G.type) === "input" && G.slotName && G.slotPosition)
          ));
        return O;
      }
      return (N = (v = l.formData) == null ? void 0 : v.filter) == null ? void 0 : N.call(
        v,
        (O) => (O == null ? void 0 : O.type) === "custom" || (O == null ? void 0 : O.type) === "input" && O.slotName && O.slotPosition
      );
    });
    function h() {
      return new Promise((v) => {
        var N, O;
        (O = (N = r.value).resetForm) == null || O.call(N).then(() => {
          v();
        });
      });
    }
    function p() {
      return new Promise((v) => {
        var N, O;
        (O = (N = r.value).refreshFormDom) == null || O.call(N).then(() => {
          v();
        });
      });
    }
    function m() {
      return new Promise((v) => {
        var N, O;
        (O = (N = r.value).reRenderForm) == null || O.call(N).then(() => {
          v();
        });
      });
    }
    function s(v, N) {
      var O, ee;
      (ee = (O = r.value).setItemToValGroup) == null || ee.call(O, v, N);
    }
    function y(v, N) {
      var O, ee;
      (ee = (O = r.value).updateValGroup) == null || ee.call(O, v, N);
    }
    function g(v) {
      var N, O;
      (O = (N = r.value).updateFormDataT) == null || O.call(N, v);
    }
    function _() {
      var v, N;
      (N = (v = r.value).validate) == null || N.call(v);
    }
    function I(v) {
      var N, O;
      (O = (N = r.value).reValidate) == null || O.call(N, v);
    }
    function C(v) {
      var N, O;
      v !== void 0 && (f.value = !!v, (O = (N = r.value).changeLoading) == null || O.call(N, f.value));
    }
    function L() {
      var v, N;
      return (N = (v = r.value).getValGroup) == null ? void 0 : N.call(v);
    }
    function K() {
      f.value = !0;
    }
    function B() {
      var v, N;
      l.hideCancelBt ? A() : (N = (v = r.value).submit) == null || N.call(v);
    }
    function D() {
      o.value = !0;
    }
    function A() {
      o.value = !1, De(() => {
        var v, N;
        f.value = !1, (N = (v = r.value).changeLoading) == null || N.call(v, !1);
      }, 1e3);
    }
    function U(v) {
      e(v ? "on-open" : "on-close");
    }
    return i({
      resetForm: h,
      refreshFormDom: p,
      reRenderForm: m,
      setItemToValGroup: s,
      updateValGroup: y,
      updateFormDataT: g,
      validate: _,
      reValidate: I,
      changeLoading: C,
      getValGroup: L,
      submit: B,
      open: D,
      close: A
    }), (v, N) => {
      const O = re("Button"), ee = re("Modal");
      return w(), te(ee, {
        class: ye(["formModal", { hideFooter: l.hideFooter }]),
        title: l.title || c(M)("r.title"),
        modelValue: c(o),
        "onUpdate:modelValue": N[0] || (N[0] = (G) => Ee(o) ? o.value = G : null),
        "mask-closable": !1,
        "footer-hide": l.hideFooter,
        width: l.width,
        onOnVisibleChange: U
      }, {
        footer: fe(() => [
          Q(O, {
            onClick: B,
            class: "modal-save-btn",
            loading: l.btnLoading && c(f),
            disabled: l.disabled
          }, {
            default: fe(() => [
              Le(j(l.okBtTxt || c(M)("r.confirm")), 1)
            ]),
            _: 1
          }, 8, ["loading", "disabled"]),
          l.hideCancelBt ? se("", !0) : (w(), te(O, {
            key: 0,
            onClick: A,
            class: "modal-cancel-btn"
          }, {
            default: fe(() => [
              Le(j(l.cancelBtTxt || c(M)("r.cancel")), 1)
            ]),
            _: 1
          }))
        ]),
        default: fe(() => [
          Q(Ht, ht({
            ref_key: "formRRef",
            ref: r
          }, v.$attrs, {
            "form-data": l.formData,
            "label-width": l.labelWidth,
            btnLoading: l.btnLoading,
            disabled: l.disabled,
            "upload-url": l.uploadUrl,
            onOnSubmit: K
          }), mt({ _: 2 }, [
            _e(c(u), (G) => ({
              name: G.slotName,
              fn: fe(({ valGroup: k }) => [
                $e(v.$slots, G.slotName, { valGroup: k })
              ])
            }))
          ]), 1040, ["form-data", "label-width", "btnLoading", "disabled", "upload-url"])
        ]),
        _: 3
      }, 8, ["title", "modelValue", "footer-hide", "class", "width"]);
    };
  }
}), Si = /* @__PURE__ */ ve({
  __name: "CheckboxTree",
  props: {
    modelValue: { default: () => [] },
    data: { default: () => [] },
    expandAll: { type: Boolean, default: !1 },
    label: { default: "name" },
    collectVal: { default: "id" },
    leaf: { type: Boolean, default: !0 },
    inlineLeaf: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "on-change"],
  setup(t, { emit: i }) {
    const n = i, e = t, l = z(!0), r = z([]), o = "CKT" + Math.floor(Math.random() * 1e7 + 1e7);
    let f = [];
    const u = W(() => Array.isArray(e.collectVal) ? e.collectVal : typeof e.collectVal == "string" ? [e.collectVal] : []), h = W(() => Array.isArray(e.modelValue) ? e.modelValue : []);
    Be(
      () => e.data,
      (_) => {
        l.value = !1;
        let I = [];
        p(_, I), r.value = I, Fe(function() {
          l.value = !0, e.inlineLeaf && Fe(y);
        });
      },
      {
        immediate: !0,
        deep: !0
      }
    ), Be(
      () => h.value,
      (_) => {
        let I, C = "s";
        if (Array.isArray(e.collectVal) ? (I = e.collectVal[0] || "", C = "a") : I = e.collectVal, !I || JSON.stringify(_) === JSON.stringify(f)) {
          f = [];
          return;
        }
        pt({
          group: r.value,
          condition: (L) => (L == null ? void 0 : L.checked) === !0,
          key: "checked",
          val: !1
        }), pt(C === "a" ? {
          group: r.value,
          condition: (L) => At(_, [I, L == null ? void 0 : L[I]]) !== -1,
          key: "checked",
          val: !0
        } : {
          group: r.value,
          condition: (L) => _.indexOf(L == null ? void 0 : L[I]) !== -1,
          key: "checked",
          val: !0
        });
      }
    ), Be(
      () => e.disabled,
      (_) => {
        pt({
          group: r.value,
          condition: (I) => I && I.disableCheckbox !== _,
          key: "disableCheckbox",
          val: _
        }), e.inlineLeaf && Fe(y);
      },
      { immediate: !0 }
    );
    function p(_, I = []) {
      for (let C of _) {
        let L = !1;
        u.value.length > 1 ? L = Zt(h.value, (B) => B[u.value[0]] === C[u.value[0]]) !== void 0 : L = u.value[0] ? h.value.indexOf(C[u.value[0]]) !== -1 : !1;
        let K = {
          name: C == null ? void 0 : C[e.label],
          expand: !!(e.expandAll || C != null && C.expand),
          checked: L,
          disableCheckbox: e.disabled
        };
        for (let B of u.value)
          K[B] = C[B];
        I.push(K), C != null && C.children && C.children.length > 0 && (K.children = [], m(C.children, K.children));
      }
    }
    function m(_, I = []) {
      for (let C of _) {
        let L = !1;
        u.value.length > 1 ? L = Zt(h.value, (B) => B[u.value[0]] === C[u.value[0]]) !== void 0 : L = u.value[0] ? h.value.indexOf(C[u.value[0]]) !== -1 : !1;
        let K = {
          name: C == null ? void 0 : C[e.label],
          expand: !!(e.expandAll || C != null && C.expand),
          checked: L,
          disableCheckbox: e.disabled
        };
        for (let B of u.value)
          K[B] = C[B];
        I.push(K), C != null && C.children && C.children.length > 0 && (K.children = [], p(C.children, K.children));
      }
    }
    function s(_, {
      data: I
    }) {
      let C = "", L = !0;
      if (I.children && I.children.length > 0) {
        for (let K of I.children)
          if (K.children !== void 0) {
            L = !1;
            break;
          }
        L && e.inlineLeaf && (C = "inlineChildXA");
      }
      return _(
        "div",
        {
          style: {
            display: "inline-block",
            width: "100%"
          },
          class: C
        },
        [
          _(
            "span",
            {
              style: {
                fontWeight: I.children ? "bold" : "normal"
              }
            },
            I.name
          )
        ]
      );
    }
    function y(_) {
      if (_) {
        _.expand && Fe(y);
        return;
      }
      let I = document.querySelectorAll("#" + o + " .inlineChildXA");
      if (I.length > 0)
        for (let C of I) {
          let L = C == null ? void 0 : C.parentElement, K = L == null ? void 0 : L.nextElementSibling;
          if (!K)
            return;
          if (K.tagName !== "BR") {
            let B = L == null ? void 0 : L.parentElement, D = document.createElement("br");
            B == null || B.insertBefore(D, K);
            const A = D.nextElementSibling;
            if (A) {
              const U = A.children;
              if (U)
                for (let v of U)
                  (v == null ? void 0 : v.className.indexOf("inlineTreeNodeF")) === -1 && v.setAttribute("class", v.className + " inlineTreeNodeF");
            }
          }
        }
    }
    function g(_) {
      let I = [];
      if (e.leaf) {
        for (let C of _)
          if (!C.children)
            if (Array.isArray(e.collectVal)) {
              let L = {};
              for (let K of e.collectVal)
                L[K] = C[K];
              I.push(L);
            } else
              I.push(C[e.collectVal]);
      } else
        for (let C of _)
          if (Array.isArray(e.collectVal)) {
            let L = {};
            for (let K of e.collectVal)
              L[K] = C[K];
            I.push(L);
          } else
            I.push(C[e.collectVal]);
      f = I, n("update:modelValue", I), n("on-change", we(I));
    }
    return (_, I) => {
      const C = re("Tree");
      return c(l) ? (w(), te(C, {
        key: 0,
        id: o,
        class: "checkboxTreeGA",
        data: c(r),
        render: s,
        onOnCheckChange: g,
        onOnToggleExpand: y,
        "show-checkbox": ""
      }, null, 8, ["data"])) : se("", !0);
    };
  }
}), Vi = { class: "transferBoxRL" }, Ti = { class: "leftBoxLLL" }, Bi = { class: "fullHeight flexColumnBox" }, Li = { class: "notGrow" }, xi = { class: "titleLLL" }, Ii = { class: "growFlexItem" }, Ri = { class: "middleBoxLLL" }, Oi = { class: "rightBoxLLL" }, Ai = { class: "fullHeight flexColumnBox" }, Pi = { class: "notGrow" }, Mi = { class: "titleLLL" }, $i = { class: "growFlexItem" }, Fi = /* @__PURE__ */ ve({
  __name: "TransferBox",
  props: {
    titleLeft: {},
    titleRight: {},
    formDataLeft: { default: () => [] },
    formDataRight: { default: () => [] },
    formRulesLeft: { default: () => ({}) },
    formRulesRight: { default: () => ({}) },
    constSearchDataLeft: { default: () => ({}) },
    constSearchDataRight: { default: () => ({}) },
    leftTableColumns: { default: () => [] },
    rightTableColumns: { default: () => [] },
    leftTableUrl: {},
    rightTableUrl: {},
    addUrl: {},
    deleteUrl: {},
    addAllUrl: {},
    deleteAllUrl: {},
    addParamsHandle: { type: Function, default: (t) => t.map((i) => i == null ? void 0 : i.id) },
    deleteParamsHandle: { type: Function, default: (t) => t.map((i) => i == null ? void 0 : i.id) },
    addAllParamsHandle: { type: Function, default: (t) => t },
    deleteAllParamsHandle: { type: Function, default: (t) => t },
    addMethod: { default: "post" },
    addAllMethod: { default: "post" },
    deleteMethod: { default: "delete" },
    deleteAllMethod: { default: "delete" },
    searchFormLabelWith: {},
    usePagePro: { type: Boolean, default: () => {
      var t;
      return (t = Re()) == null ? void 0 : t.btTablePageUsePagePro;
    } },
    showTotal: { type: Boolean, default: () => {
      var t;
      return (t = Re()) == null ? void 0 : t.pageShowTotal;
    } },
    showSizer: { type: Boolean, default: () => {
      var t;
      return (t = Re()) == null ? void 0 : t.pageShowSizer;
    } },
    leftSearchDataFilter: {},
    rightSearchDataFilter: {}
  },
  emits: ["transferred", "on-data-change-l", "on-data-change-r"],
  setup(t, { expose: i, emit: n }) {
    const e = n, l = t;
    let r = z({}), o = z({}), f = z([]), u = z([]), h = z(0), p = z(0);
    const m = W(() => ({ ...l.constSearchDataLeft, ...r.value })), s = W(() => ({ ...l.constSearchDataRight, ...o.value })), y = W(() => h.value < 1), g = W(() => f.value.length < 1), _ = W(() => u.value.length < 1), I = W(() => p.value < 1), C = z(), L = z(), K = z(), B = z();
    function D() {
      C.value.resetForm(), L.value.resetForm(), Ke(r.value) || (r.value = {}), Ke(o.value) || (o.value = {}), K.value.clearSelect(), B.value.clearSelect();
    }
    function A() {
      K.value.search(), B.value.search();
    }
    function U(x) {
      f.value = x;
    }
    function v(x) {
      u.value = x;
    }
    function N(x) {
      var X, H, oe, me, ge;
      h.value = ((H = (X = x == null ? void 0 : x.data) == null ? void 0 : X.page) == null ? void 0 : H.total) || ((me = (oe = x == null ? void 0 : x.data) == null ? void 0 : oe.data) == null ? void 0 : me.total) || ((ge = x == null ? void 0 : x.data) == null ? void 0 : ge.total) || (x == null ? void 0 : x.total) || 0, e("on-data-change-l", x);
    }
    function O(x) {
      var X, H, oe, me, ge;
      p.value = ((H = (X = x == null ? void 0 : x.data) == null ? void 0 : X.page) == null ? void 0 : H.total) || ((me = (oe = x == null ? void 0 : x.data) == null ? void 0 : oe.data) == null ? void 0 : me.total) || ((ge = x == null ? void 0 : x.data) == null ? void 0 : ge.total) || (x == null ? void 0 : x.total) || 0, e("on-data-change-r", x);
    }
    function ee(x) {
      typeof l.leftSearchDataFilter == "function" ? r.value = l.leftSearchDataFilter(x) : r.value = x;
    }
    function G(x) {
      typeof l.rightSearchDataFilter == "function" ? o.value = l.rightSearchDataFilter(x) : o.value = x;
    }
    function k() {
      l.addUrl && b("add");
    }
    function J() {
      l.deleteUrl && b("delete");
    }
    function E() {
      l.addAllUrl && l.addUrl && b("addAll");
    }
    function q() {
      l.deleteAllUrl && b("deleteAll");
    }
    function b(x) {
      let X, H, oe = {}, me = "";
      switch (x) {
        case "add":
          X = l.addMethod, H = l.addUrl, oe = l.addParamsHandle(u.value), me = M("r.add");
          break;
        case "delete":
          X = l.deleteMethod, H = l.deleteUrl, oe = l.deleteParamsHandle(f.value), me = M("r.remove");
          break;
        case "addAll":
          X = l.addAllMethod, H = l.addAllUrl, oe = l.addAllParamsHandle(s.value), me = M("r.addAll");
          break;
        case "deleteAll":
          X = l.deleteAllMethod, H = l.deleteAllUrl, oe = l.deleteAllParamsHandle(m.value), me = M("r.removeAll");
          break;
      }
      H && X && Ze[X](H, oe, null, [], { spin: !0 }, !1).then((ge) => {
        (ge == null ? void 0 : ge.code) === 0 ? (Ge(me + M("r.success"), (ge == null ? void 0 : ge.message) || "", "success"), K.value && K.value.getTableData(), B.value && B.value.getTableData(), e("transferred")) : Ge(me + M("r.failed"), (ge == null ? void 0 : ge.message) || "", "error");
      }).catch(() => {
        Ge(me + M("r.error"), "", "error");
      });
    }
    return i({
      reset: D,
      search: A
    }), (x, X) => {
      const H = re("Icon"), oe = re("Button");
      return w(), $("div", Vi, [
        R("div", Ti, [
          R("div", Bi, [
            R("div", Li, [
              R("div", xi, j(l.titleLeft || c(M)("r.added")), 1),
              Q(il, null, {
                default: fe(() => [
                  Q(cl, {
                    ref_key: "leftFormRef",
                    ref: C,
                    "form-data": l.formDataLeft,
                    "form-rules": l.formRulesLeft,
                    "label-width": l.searchFormLabelWith,
                    onOnSearch: ee
                  }, null, 8, ["form-data", "form-rules", "label-width"])
                ]),
                _: 1
              })
            ]),
            R("div", Ii, [
              Q(ul, {
                ref_key: "lTabRef",
                ref: K,
                columns: l.leftTableColumns,
                url: l.leftTableUrl,
                "search-data": c(m),
                onOnSelectionChange: U,
                onOnDataChange: N,
                "init-data": !!(c(Ke)(l.constSearchDataLeft) && l.leftTableUrl),
                "get-data-loading": "",
                selection: "",
                usePagePro: l.usePagePro,
                showTotal: l.showTotal,
                showSizer: l.showSizer
              }, null, 8, ["columns", "url", "search-data", "init-data", "usePagePro", "showTotal", "showSizer"])
            ])
          ])
        ]),
        R("div", Ri, [
          Q(oe, {
            class: "middleBtLLL",
            type: "default",
            onClick: q,
            disabled: c(y)
          }, {
            default: fe(() => [
              Le(j(c(M)("r.removeAll")) + " ", 1),
              Q(H, { type: "ios-arrow-forward" })
            ]),
            _: 1
          }, 8, ["disabled"]),
          Q(oe, {
            class: "middleBtLLL",
            type: "default",
            onClick: J,
            disabled: c(g)
          }, {
            default: fe(() => [
              Le(j(c(M)("r.remove")) + " ", 1),
              Q(H, { type: "ios-arrow-forward" })
            ]),
            _: 1
          }, 8, ["disabled"]),
          Q(oe, {
            class: "middleBtLLL",
            type: "primary",
            onClick: k,
            disabled: c(_)
          }, {
            default: fe(() => [
              Q(H, { type: "ios-arrow-back" }),
              Le(" " + j(c(M)("r.add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"]),
          Q(oe, {
            class: "middleBtLLL",
            type: "primary",
            onClick: E,
            disabled: c(I)
          }, {
            default: fe(() => [
              Q(H, { type: "ios-arrow-back" }),
              Le(" " + j(c(M)("r.addAll")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        R("div", Oi, [
          R("div", Ai, [
            R("div", Pi, [
              R("div", Mi, j(l.titleRight || c(M)("r.notAdded")), 1),
              Q(il, null, {
                default: fe(() => [
                  Q(cl, {
                    ref_key: "rightFormRef",
                    ref: L,
                    "form-data": l.formDataRight,
                    "form-rules": l.formRulesRight,
                    "label-width": l.searchFormLabelWith,
                    onOnSearch: G
                  }, null, 8, ["form-data", "form-rules", "label-width"])
                ]),
                _: 1
              })
            ]),
            R("div", $i, [
              Q(ul, {
                ref_key: "rTabRef",
                ref: B,
                columns: l.rightTableColumns,
                url: l.rightTableUrl,
                "search-data": c(s),
                onOnSelectionChange: v,
                onOnDataChange: O,
                "init-data": !!(c(Ke)(l.constSearchDataRight) && l.rightTableUrl),
                "get-data-loading": "",
                selection: "",
                usePagePro: l.usePagePro,
                showTotal: l.showTotal,
                showSizer: l.showSizer
              }, null, 8, ["columns", "url", "search-data", "init-data", "usePagePro", "showTotal", "showSizer"])
            ])
          ])
        ])
      ]);
    };
  }
}), Ni = { class: "boxLPA" }, Di = { class: "headerJ" }, Ei = { class: "firstT borderBoxAS" }, Ui = { class: "secondT borderBoxAS" }, Ki = { class: "firstCol borderBoxAS" }, zi = { class: "secondCol borderBoxAS" }, Gi = /* @__PURE__ */ ve({
  __name: "CheckboxGroupTwoClass",
  props: {
    modelValue: { default: () => [] },
    data: { default: () => [] },
    firstTitle: {},
    secondTitle: {},
    label: { default: "name" },
    collectVal: { default: "id" },
    leaf: { type: Boolean, default: !0 },
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue", "on-change"],
  setup(t, { emit: i }) {
    const n = t, e = i, l = z([]), r = W(() => {
      var m;
      let h = we(n.data), p = we(l.value);
      for (let s of h) {
        let y = 0;
        if (s != null && s.children && !Ke(s.children))
          for (let g of s.children) {
            for (let _ = 0, I = p == null ? void 0 : p.length; _ < I; _++)
              if (Array.isArray(n.collectVal)) {
                let C = !0;
                for (let L of n.collectVal)
                  if (((m = p[_]) == null ? void 0 : m[L]) !== (g == null ? void 0 : g[L])) {
                    C = !1;
                    break;
                  }
                if (C) {
                  g.checked = !0, y++, p.splice(_, 1);
                  break;
                }
              } else if (p[_] === g[n.collectVal]) {
                g.checked = !0, y++, p.splice(_, 1);
                break;
              }
            !g.checked && (g.checked = !1);
          }
        y === 0 ? (s.checked = !1, s.indeterminate = !1) : s.children && y === s.children.length ? (s.checked = !0, s.indeterminate = !1) : (s.checked = !1, s.indeterminate = !0);
      }
      return h;
    });
    Be(
      () => n.modelValue,
      (h, p) => {
        _t(l.value, h) || _t(h, p) || (l.value = h);
      },
      {
        immediate: !0,
        deep: !0
      }
    );
    function o(h, p) {
      if (h.children)
        for (let m of h.children)
          m.checked = p;
      f();
    }
    function f() {
      u(r.value, !0);
    }
    function u(h, p) {
      let m = [];
      for (let s of h) {
        if (!p && !n.leaf && s.checked && s.indeterminate === !1)
          if (Array.isArray(n.collectVal)) {
            let y = {};
            for (let g of n.collectVal)
              y[g] = s[g];
            m.push(y);
          } else Z(n.collectVal) === "String" && m.push(s[n.collectVal]);
        if (s.children) {
          for (let y of s.children)
            if (y.checked)
              if (Array.isArray(n.collectVal)) {
                let g = {};
                for (let _ of n.collectVal)
                  g[_] = y[_];
                m.push(g);
              } else Z(n.collectVal) === "String" && m.push(y[n.collectVal]);
        }
      }
      p ? (l.value = m, n.leaf ? (e("update:modelValue", m), e("on-change", we(m))) : Fe(function() {
        u(r.value);
      })) : (e("update:modelValue", m), e("on-change", we(m)));
    }
    return (h, p) => {
      const m = re("Checkbox");
      return w(), $("div", Ni, [
        R("div", Di, [
          R("div", Ei, j(h.firstTitle || c(M)("r.level.1")), 1),
          R("div", Ui, j(h.secondTitle || c(M)("r.level.2")), 1)
        ]),
        (w(!0), $(ke, null, _e(c(r), (s, y) => (w(), $("div", {
          class: "bodyJ",
          key: "checkboxJ" + y
        }, [
          R("div", Ki, [
            Q(m, {
              modelValue: s.checked,
              "onUpdate:modelValue": (g) => s.checked = g,
              indeterminate: s.indeterminate,
              onOnChange: (g) => o(s, g),
              disabled: h.disabled
            }, {
              default: fe(() => [
                Le(j(s[h.label]), 1)
              ]),
              _: 2
            }, 1032, ["modelValue", "onUpdate:modelValue", "indeterminate", "onOnChange", "disabled"])
          ]),
          R("div", zi, [
            (w(!0), $(ke, null, _e(s.children, (g, _) => (w(), $("div", {
              class: "secItem",
              key: "secItem" + _
            }, [
              Q(m, {
                modelValue: g.checked,
                "onUpdate:modelValue": (I) => g.checked = I,
                onOnChange: f,
                disabled: h.disabled
              }, {
                default: fe(() => [
                  Le(j(g[h.label]), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "onUpdate:modelValue", "disabled"])
            ]))), 128))
          ])
        ]))), 128))
      ]);
    };
  }
}), Hi = { class: "boxLPB" }, Wi = { class: "headerF" }, ji = { class: "firstT borderBoxKa" }, qi = { class: "secondT borderBoxKa" }, Xi = { class: "thirdT borderBoxKa" }, Ji = { class: "firstCol borderBoxKa" }, Yi = { class: "rightBoxAL" }, Qi = { class: "secondCol borderBoxKa" }, Zi = { class: "thirdCol borderBoxKa" }, es = /* @__PURE__ */ ve({
  __name: "CheckboxGroupThreeClass",
  props: {
    modelValue: { default: () => [] },
    data: { default: () => [] },
    firstTitle: {},
    secondTitle: {},
    thirdTitle: {},
    label: { default: "name" },
    collectVal: { default: "id" },
    leaf: { type: Boolean, default: !0 },
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "on-change"],
  setup(t, { emit: i }) {
    const n = i, e = t, l = z([]), r = W(() => {
      let p = we(e.data), m = we(l.value);
      for (let s of p) {
        let y = 0, g = 0;
        if (s != null && s.children && !Ke(s.children))
          for (let _ of s.children) {
            let I = 0;
            if (_.children && !Ke(_.children))
              for (let C of _.children) {
                for (let L = 0, K = m.length; L < K; L++)
                  if (Array.isArray(e.collectVal)) {
                    let B = !0;
                    for (let D of e.collectVal)
                      if (m[L][D] !== C[D]) {
                        B = !1;
                        break;
                      }
                    if (B) {
                      C.checked = !0, I++, m.splice(L, 1);
                      break;
                    }
                  } else if (m[L] === C[e.collectVal]) {
                    C.checked = !0, I++, m.splice(L, 1);
                    break;
                  }
                !C.checked && (C.checked = !1);
              }
            I === 0 ? (_.checked = !1, _.indeterminate = !1) : _.children && I === _.children.length ? (_.checked = !0, _.indeterminate = !1, y++) : (_.checked = !1, _.indeterminate = !0, g++);
          }
        y === 0 && g === 0 ? (s.checked = !1, s.indeterminate = !1) : s.children && y === s.children.length ? (s.checked = !0, s.indeterminate = !1) : (s.checked = !1, s.indeterminate = !0);
      }
      return p;
    });
    Be(
      () => e.modelValue,
      (p, m) => {
        _t(l.value, p) || _t(p, m) || (l.value = p);
      },
      {
        immediate: !0,
        deep: !0
      }
    );
    function o(p, m) {
      if (p.children) {
        for (let s of p.children)
          if (s.checked = m, s.children)
            for (let y of s.children)
              y.checked = m;
      }
      u();
    }
    function f(p, m) {
      if (p.children)
        for (let s of p.children)
          s.checked = m;
      u();
    }
    function u() {
      h(r.value, !0);
    }
    function h(p, m) {
      let s = [];
      for (let y of p) {
        if (!m && !e.leaf && (y != null && y.checked) && y.indeterminate === !1)
          if (Array.isArray(e.collectVal)) {
            let g = {};
            for (let _ of e.collectVal)
              g[_] = y[_];
            s.push(g);
          } else Z(e.collectVal) === "String" && s.push(y[e.collectVal]);
        if (y != null && y.children)
          for (let g of y.children) {
            if (!m && !e.leaf && g.checked && g.indeterminate === !1)
              if (Array.isArray(e.collectVal)) {
                let _ = {};
                for (let I of e.collectVal)
                  _[I] = g[I];
                s.push(_);
              } else Z(e.collectVal) === "String" && s.push(g[e.collectVal]);
            if (g.children) {
              for (let _ of g.children)
                if (_.checked)
                  if (Array.isArray(e.collectVal)) {
                    let I = {};
                    for (let C of e.collectVal)
                      I[C] = _[C];
                    s.push(I);
                  } else Z(e.collectVal) === "String" && s.push(_[e.collectVal]);
            }
          }
      }
      m ? (l.value = s, e.leaf ? (n("update:modelValue", s), n("on-change", we(s))) : Fe(function() {
        h(r.value);
      })) : (n("update:modelValue", s), n("on-change", we(s)));
    }
    return (p, m) => {
      const s = re("Checkbox");
      return w(), $("div", Hi, [
        R("div", Wi, [
          R("div", ji, j(p.firstTitle || c(M)("r.level.1")), 1),
          R("div", qi, j(p.secondTitle || c(M)("r.level.2")), 1),
          R("div", Xi, j(p.thirdTitle || c(M)("r.level.3")), 1)
        ]),
        (w(!0), $(ke, null, _e(c(r), (y, g) => (w(), $("div", {
          class: "bodyF",
          key: "checkboxJ" + g
        }, [
          R("div", Ji, [
            Q(s, {
              modelValue: y.checked,
              "onUpdate:modelValue": (_) => y.checked = _,
              indeterminate: y.indeterminate,
              onOnChange: (_) => o(y, _),
              disabled: p.disabled
            }, {
              default: fe(() => [
                Le(j(y[p.label]), 1)
              ]),
              _: 2
            }, 1032, ["modelValue", "onUpdate:modelValue", "indeterminate", "onOnChange", "disabled"])
          ]),
          R("div", Yi, [
            (w(!0), $(ke, null, _e(y.children, (_, I) => (w(), $("div", {
              class: "rightBoxInner",
              key: "secItem" + I
            }, [
              R("div", Qi, [
                Q(s, {
                  modelValue: _.checked,
                  "onUpdate:modelValue": (C) => _.checked = C,
                  indeterminate: _.indeterminate,
                  onOnChange: (C) => f(_, C),
                  disabled: p.disabled
                }, {
                  default: fe(() => [
                    Le(j(_[p.label]), 1)
                  ]),
                  _: 2
                }, 1032, ["modelValue", "onUpdate:modelValue", "indeterminate", "onOnChange", "disabled"])
              ]),
              R("div", Zi, [
                (w(!0), $(ke, null, _e(_.children, (C, L) => (w(), $("div", {
                  class: "thirdItem",
                  key: "thirdItem" + L
                }, [
                  Q(s, {
                    modelValue: C.checked,
                    "onUpdate:modelValue": (K) => C.checked = K,
                    onOnChange: u,
                    disabled: p.disabled
                  }, {
                    default: fe(() => [
                      Le(j(C[p.label]), 1)
                    ]),
                    _: 2
                  }, 1032, ["modelValue", "onUpdate:modelValue", "disabled"])
                ]))), 128))
              ])
            ]))), 128))
          ])
        ]))), 128))
      ]);
    };
  }
}), ts = {
  class: "fl",
  style: { "font-weight": "bold" }
}, ls = { class: "btsF" }, ns = { key: 0 }, as = {
  key: 1,
  class: "growFlexItem relativeBox"
}, os = { class: "fullFlowContent" }, is = /* @__PURE__ */ ve({
  __name: "WellCard",
  props: {
    title: {},
    fitToContent: { type: Boolean, default: !1 },
    width: { default: "100%" },
    height: { default: "100%" },
    inline: { type: Boolean, default: !1 }
  },
  setup(t) {
    const i = t, n = W(() => {
      let l = {
        width: i.fitToContent ? "fit-content" : e(i.width),
        height: i.fitToContent ? "fit-content" : e(i.height)
      };
      return i.inline && (l.display = "inline-block"), l;
    });
    function e(l) {
      const r = /^\d+$/;
      return typeof l == "number" || typeof l == "string" && r.test(l) ? l + "px" : l;
    }
    return (l, r) => (w(), $("div", {
      style: he(c(n))
    }, [
      R("div", {
        class: ye(["wellCardR", { flexColumnBox: !i.fitToContent }])
      }, [
        R("div", {
          class: ye(["panelHeader", { notGrow: !i.fitToContent }])
        }, [
          R("div", ts, j(i.title || c(M)("r.title")), 1),
          R("div", ls, [
            $e(l.$slots, "bts")
          ])
        ], 2),
        i.fitToContent ? (w(), $("div", ns, [
          $e(l.$slots, "default")
        ])) : (w(), $("div", as, [
          R("div", os, [
            $e(l.$slots, "default")
          ])
        ]))
      ], 2)
    ], 4));
  }
}), ss = /* @__PURE__ */ ve({
  __name: "SelectScrollMore",
  props: {
    modelValue: {},
    url: {},
    searchData: { default: () => ({ size: 10 }) },
    getOptions: { type: Boolean, default: !0 },
    optionFilter: {},
    optionsLabelKey: { default: "name" },
    optionsValKey: { default: "id" },
    searchKey: { default: "name" },
    searchWordsRequired: { type: Boolean, default: !1 },
    collectLabel: { type: Boolean, default: !1 },
    placeholder: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "on-change", "update-option-finish"],
  setup(t, { emit: i }) {
    const n = i, e = t;
    let l = z(1), r = 1;
    const o = z(""), f = wt([]);
    let u = {}, h = !0, p = !1;
    const m = "scm" + Math.random(), { onCompositionStart: s, onCompositionEnd: y, handleChange: g } = Gt(), _ = W(() => o.value ? M("r.searchFor") + o.value : e.placeholder || M("r.pInput")), I = W({
      get() {
        return e.modelValue ?? "";
      },
      set(O) {
        if (n("update:modelValue", O ?? ""), e.collectLabel && O !== void 0) {
          let ee = {};
          for (let G of f.value)
            if (G[e.optionsValKey] === O) {
              ee = JSON.parse(JSON.stringify(G));
              break;
            }
          n("on-change", ee);
        }
      }
    }), C = W(() => e.searchKey ? {
      ...e.searchData,
      current: l.value,
      [e.searchKey]: o.value
    } : {
      ...e.searchData,
      current: l.value
    });
    Be(
      () => e.getOptions,
      (O) => {
        O ? h && N() : D();
      },
      { immediate: !0 }
    ), Be(
      () => e.url,
      (O) => {
        O && (p = !0);
      }
    );
    const L = z();
    function K() {
      const O = L.value.$el.querySelector('.ivu-select-input[type="text"]');
      O.addEventListener("compositionstart", s), O.addEventListener("compositionend", y), O.addEventListener("keyup", U);
    }
    function B() {
      var ee, G;
      const O = (G = (ee = L.value) == null ? void 0 : ee.$el) == null ? void 0 : G.querySelector('.ivu-select-input[type="text"]');
      O && (O.removeEventListener("compositionstart", s), O.removeEventListener("compositionend", y), O.removeEventListener("keyup", U));
    }
    function D() {
      h || (I.value = "", h = !0, o.value = "", f.value = [], l.value = 1, r = 1, u = {}, p = !1);
    }
    function A(O) {
      for (let ee of f.value)
        if ((ee == null ? void 0 : ee.label) === O)
          return !0;
      return !1;
    }
    const U = zt(function(O) {
      g(() => {
        var G;
        const ee = (G = O == null ? void 0 : O.target) == null ? void 0 : G.value;
        A(ee) || (Me(ee) ? (p ? D() : (Ke(u) && (u.current = l.value, u.pages = r, u.options = we(f.value)), Me(I.value) && (I.value = "")), o.value = String(ee), f.value = [], l.value = 1, h = !0, N()) : p ? (D(), N()) : (I.value = "", o.value = "", u.current ? (l.value = u.current, r = u.pages, f.value = we(u.options), u = {}) : N()));
      });
    }, 600);
    ut(() => {
      U.cancel(), B();
    });
    function v() {
      p && D(), l.value < r ? (++l.value, Fe(function() {
        N();
      })) : kl.warning({
        background: !0,
        content: M("r.noMore")
      });
    }
    function N() {
      return new Promise((O, ee) => {
        if (e.getOptions) {
          if (e.searchWordsRequired && !Me(o.value)) {
            O(!1);
            return;
          }
          Ze.get(e.url, C.value).then((G) => {
            var E;
            h = !1;
            let k = [];
            (E = G == null ? void 0 : G.data) != null && E.records ? (k = G.data.records, r = G.data.pages) : G != null && G.data && Z(G.data) === "Array" ? (k = G.data, r = G.pages) : G != null && G.data && Z(G.data) === "Object" && (k = [G.data], r = 1), typeof e.optionFilter == "function" && Z(e.optionFilter) === "Function" && (k = e.optionFilter(k)), Ke(k) || (k = k.map((q, b) => {
              let x = M("r.optionLabel") + b;
              if (Array.isArray(e.optionsLabelKey)) {
                let X = [];
                for (let H = 1, oe = e.optionsLabelKey.length; H < oe; H++)
                  X.push(q[e.optionsLabelKey[H]]);
                x = `${q[e.optionsLabelKey[0]]}(${String(X)})`;
              } else zl(e.optionsLabelKey) && (x = q[e.optionsLabelKey]);
              if (e.collectLabel) {
                let X = we(q);
                return delete X.value, delete X.label, {
                  value: q[e.optionsValKey],
                  label: x,
                  ...X
                };
              }
              return {
                value: q[e.optionsValKey],
                label: x
              };
            })), f.value.push(...k);
            let J = {};
            f.value = f.value.filter((q) => J[q == null ? void 0 : q.value] ? !1 : (J[q == null ? void 0 : q.value] = !0, !0)), Fe(function() {
              n("update-option-finish");
            }), O(!0);
          }).catch(() => {
            kl.error(M("r.getDataError")), ee(M("r.getDataError"));
          });
        } else
          O(!1);
      });
    }
    return We(K), (O, ee) => {
      const G = re("Option"), k = re("Select"), J = Ut("loadmore");
      return be((w(), te(k, ht({
        modelValue: c(I),
        "onUpdate:modelValue": ee[0] || (ee[0] = (E) => Ee(I) ? I.value = E : null),
        ref_key: "selectScrollSourceRef",
        ref: L,
        "transfer-class-name": m
      }, O.$attrs, {
        transfer: "",
        filterable: "",
        placeholder: c(_),
        disabled: O.disabled
      }), {
        default: fe(() => [
          (w(!0), $(ke, null, _e(c(f), (E, q) => (w(), te(G, {
            key: "op" + q,
            value: E == null ? void 0 : E.value,
            label: E == null ? void 0 : E.label,
            disabled: E == null ? void 0 : E.disabled
          }, null, 8, ["value", "label", "disabled"]))), 128))
        ]),
        _: 1
      }, 16, ["modelValue", "placeholder", "disabled"])), [
        [J, v, m]
      ]);
    };
  }
}), $l = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  AlCascaderMC: rn,
  AsyncCascader: sn,
  BtTablePage: ul,
  CheckboxGroupThreeClass: es,
  CheckboxGroupTwoClass: Gi,
  CheckboxTree: Si,
  Date: fn,
  EditorPro: pn,
  FormGroup: _i,
  FormModal: Ci,
  FormR: Ht,
  FullPop: ta,
  HeaderBt: Hl,
  HeaderR: Ra,
  Hello: Aa,
  IconTxtBtn: tl,
  InputMap: on,
  MonthRange: cn,
  Page404: Fa,
  PagePro: nn,
  SearchForm: cl,
  SelectInput: an,
  SelectScrollMore: ss,
  ShowHidePanel: il,
  ShowHidePanelB: Bo,
  SideMenu: uo,
  SideMenuPro: _o,
  TableIconBtn: Ql,
  TableSearch: Lo,
  TableSetting: tn,
  TransferBox: Fi,
  UploadGroup: dn,
  WellCard: is
}, Symbol.toStringTag, { value: "Module" })), rs = { class: "a4Line aL notPrint" }, us = { class: "a4Line aR notPrint" }, ds = { class: "a4Line bL notPrint" }, cs = { class: "a4Line bR notPrint" }, fs = { class: "topsL notPrint" }, ps = { class: "topsLTitle" }, ms = { class: "topsLBtn" }, hs = { class: "topsLHelp" }, ys = { key: 0 }, vs = { key: 1 }, gs = { key: 2 }, bs = ["innerHTML"], ks = /* @__PURE__ */ ve({
  __name: "PrintModal",
  setup(t) {
    const i = Kt(), n = z(), e = z(!1), l = z(!1), r = z(!1), o = z(100), f = z(), u = z(715), h = z(!1), p = z(), m = "tablePrint_" + Date.now().toString(), s = z(""), y = z([]), g = z([]), _ = z(!1), I = W(() => ({
      width: u.value + "px"
    })), C = () => {
      p.value && window.sessionStorage.removeItem("print_" + p.value), window.sessionStorage.removeItem(m), window.close();
    }, L = () => {
      h.value && (h.value = !1);
    }, K = () => {
      _.value = !0;
    }, B = (N) => {
      _.value && (u.value = (N == null ? void 0 : N.layerX) - 20);
    }, D = () => {
      _.value && (_.value = !1);
    }, A = () => {
      h.value = !1;
      let N = window.setTimeout(() => {
        window.clearTimeout(N), window.print();
      }, 100);
    }, U = (N) => {
      if (typeof f.value == "function")
        return f.value(N);
    }, v = () => {
      var N, O, ee, G, k, J, E;
      if (p.value = (N = i == null ? void 0 : i.params) == null ? void 0 : N.isFrom, p.value) {
        let q = window.sessionStorage.getItem("print_" + p.value);
        if (q) {
          const b = JSON.parse(q);
          if (!b) {
            e.value = !0;
            return;
          }
          if (y.value = b.columns, g.value = b.data, n.value = b.title, s.value = ((O = b.config) == null ? void 0 : O.customClass) || "", l.value = ((ee = b.config) == null ? void 0 : ee.domPrint) || !1, r.value = ((G = b.config) == null ? void 0 : G.autoPrint) || !1, o.value = ((k = b.config) == null ? void 0 : k.autoPrintTimeout) || 100, u.value = ((J = b.config) == null ? void 0 : J.width) || 715, document.title = (n.value || M("r.print")) + "_" + (/* @__PURE__ */ new Date()).toLocaleString(), (E = b.funcArr) != null && E.length) {
            for (let x of b.funcArr)
              if (x.name === "spanMethod") {
                f.value = new Function("return " + x.func)();
                break;
              }
          }
        } else
          e.value = !0;
      }
    };
    return We(() => {
      if (r.value) {
        let N = window.setTimeout(() => {
          window.clearTimeout(N), A();
        }, o.value);
      }
      document.addEventListener("click", L), document.addEventListener("mousemove", B), document.addEventListener("mouseup", D);
    }), ut(() => {
      document.removeEventListener("click", L), document.removeEventListener("mousemove", B), document.removeEventListener("mouseup", D);
    }), v(), (N, O) => {
      const ee = re("Table");
      return w(), $("div", {
        class: ye(["tablePrintModal", [c(s)]])
      }, [
        be(R("div", { class: "msgL notPrint" }, j(c(M)("r.printGuide.9")), 513), [
          [Ce, c(e)]
        ]),
        be(R("div", rs, [
          R("p", null, j(c(M)("r.printGuide.7")), 1),
          O[2] || (O[2] = Le()),
          R("p", null, j(c(M)("r.printGuide.5")), 1)
        ], 512), [
          [Ce, !c(e)]
        ]),
        be(R("div", us, [
          R("p", null, j(c(M)("r.printGuide.7")), 1),
          O[3] || (O[3] = Le()),
          R("p", null, j(c(M)("r.printGuide.6")), 1)
        ], 512), [
          [Ce, !c(e)]
        ]),
        be(R("div", ds, [
          R("p", null, j(c(M)("r.printGuide.8")), 1),
          O[4] || (O[4] = Le()),
          R("p", null, j(c(M)("r.printGuide.5")), 1)
        ], 512), [
          [Ce, !c(e)]
        ]),
        be(R("div", cs, [
          R("p", null, j(c(M)("r.printGuide.8")), 1),
          O[5] || (O[5] = Le()),
          R("p", null, j(c(M)("r.printGuide.6")), 1)
        ], 512), [
          [Ce, !c(e)]
        ]),
        be(R("div", fs, [
          R("div", ps, j(c(n) || c(M)("r.print")), 1),
          R("div", ms, [
            Q(tl, {
              icon: "md-help-circle",
              name: c(M)("r.help"),
              onClick: O[0] || (O[0] = Ue((G) => h.value = !c(h), ["stop"]))
            }, null, 8, ["name"]),
            Q(tl, {
              icon: "md-print",
              name: c(M)("r.preview"),
              onClick: A
            }, null, 8, ["name"]),
            c(l) ? se("", !0) : (w(), te(tn, {
              key: 0,
              modelValue: c(y),
              "onUpdate:modelValue": O[1] || (O[1] = (G) => Ee(y) ? y.value = G : null),
              "s-key": m,
              storage: "sessionStorage"
            }, null, 8, ["modelValue"])),
            Q(Ql, {
              icon: "md-close",
              onClick: C,
              title: c(M)("r.close")
            }, null, 8, ["title"])
          ]),
          be(R("div", hs, [
            c(l) ? se("", !0) : (w(), $("p", ys, [
              O[6] || (O[6] = R("span", null, "1. ", -1)),
              R("span", null, j(c(M)("r.printGuide.1")), 1)
            ])),
            c(l) ? se("", !0) : (w(), $("p", vs, [
              O[7] || (O[7] = R("span", null, "2. ", -1)),
              R("span", null, j(c(M)("r.printGuide.2")), 1)
            ])),
            c(l) ? (w(), $("p", gs, [
              O[8] || (O[8] = R("span", null, "1. ", -1)),
              R("span", null, j(c(M)("r.printGuide.10")), 1)
            ])) : se("", !0),
            R("p", null, [
              R("span", null, j(c(l) ? "2. " : "3. "), 1),
              R("span", null, j(c(M)("r.printGuide.3")), 1)
            ]),
            R("p", null, [
              R("span", null, j(c(l) ? "3. " : "4. "), 1),
              R("span", null, j(c(M)("r.printGuide.4")), 1)
            ])
          ], 512), [
            [Ce, c(h)]
          ])
        ], 512), [
          [Ce, !c(e)]
        ]),
        c(l) ? (w(), $("div", {
          key: 0,
          class: "domPrintSetting notPrint",
          style: he(c(I))
        }, [
          R("div", {
            class: "settingLine",
            onMousedown: Ue(K, ["stop"])
          }, null, 32)
        ], 4)) : se("", !0),
        c(l) ? (w(), $("div", {
          key: 1,
          class: "domPrintContent",
          innerHTML: c(g),
          style: he(c(I))
        }, null, 12, bs)) : se("", !0),
        c(l) ? se("", !0) : be((w(), te(ee, {
          key: 2,
          class: "tablePW",
          columns: c(y),
          data: c(g),
          "span-method": U,
          border: ""
        }, null, 8, ["columns", "data"])), [
          [Ce, !c(e)]
        ])
      ], 2);
    };
  }
});
let rt = null, xt = null;
function Fl() {
  document.documentElement.style.setProperty("overflow", "auto"), xt || (xt = document.createElement("style"), xt.innerHTML = "body,div[data-v-app]{height:100% !important}", document.head.appendChild(xt));
}
function ws(t) {
  t != null && t.addRoute && (t.hasRoute("tablePrint") || t.addRoute({
    name: "tablePrint",
    path: "/tablePrint/:isFrom",
    component: ks
  })), rt = t, location.pathname.indexOf("tablePrint") > -1 ? (rt.push(location.pathname), Fl()) : location.hash.indexOf("tablePrint") > -1 && (rt.push(location.hash.replace(/^#/, "")), Fl());
}
function mn(t) {
  return Z(t) === "Object" && (t.hasOwnProperty("width") || (t.width = t.minWidth || 100), t.hasOwnProperty("minWidth") && delete t.minWidth, t.sortable = !1, delete t.__id, t.resizable = !0, t.children && Z(t.children) === "Array" && (t.children = t.children.map(mn))), t;
}
function _s(t, i, n, e) {
  var p, m, s;
  if (!rt)
    return;
  let l;
  if (!(e != null && e.domPrint)) {
    let y = we(
      t.filter((g) => (g == null ? void 0 : g.key) || (g == null ? void 0 : g.children))
    );
    y[0].type === "selection" && y.shift(), y.length ? l = y.map(mn) : l = [];
  }
  const r = [];
  e && Object.entries(e).forEach(([y, g]) => {
    typeof g == "function" && (r.push({
      name: y,
      func: g.toString().replaceAll(/[\r\n\t]/g, "").replaceAll(/\s{2,}/g, " ")
    }), delete e[y]);
  });
  let o = (m = (p = rt == null ? void 0 : rt.currentRoute) == null ? void 0 : p.value) == null ? void 0 : m.fullPath;
  o && (o = (s = o.replace) == null ? void 0 : s.call(o, /\//g, "_"));
  let f = {
    data: i,
    title: n,
    config: e,
    funcArr: r
  };
  e != null && e.domPrint || (f.columns = l), window.sessionStorage.setItem("print_" + o, JSON.stringify(f));
  const u = rt.resolve({
    name: "tablePrint",
    params: { isFrom: o }
  });
  window.open(u == null ? void 0 : u.href, "_blank") || console.log("请不要禁用浏览器弹出窗口，否则无法正常使用该打印功能。");
}
const hl = {
  print: _s,
  init: ws
};
function Cs(t = "", i = "", n = {}) {
  n.domPrint = !0, n.width || (n.width = 715), hl.print([], t, i, n);
}
function Ss(t) {
  var r, o;
  const i = (...f) => lt.apply(this, f), n = i("r.closePreview"), e = i("r.fullImg");
  let l = "previewImg" + Math.floor(Math.random() * 1e7);
  (o = (r = st) == null ? void 0 : r.info) == null || o.call(r, {
    closable: !1,
    "transition-names": ["linear", "fade"],
    render: (f) => Ae(
      "div",
      {
        class: "previewModal",
        id: l
      },
      [
        Ae(
          "div",
          {
            class: "previewModalInner"
          },
          [
            Ae("img", {
              src: t,
              alt: e
            }),
            Ae(Dn, {
              type: "md-close",
              title: n,
              class: "previewModalDelete",
              onClick() {
                var u, h;
                (h = (u = st) == null ? void 0 : u.remove) == null || h.call(u);
              }
            })
          ]
        )
      ]
    )
  }), De(() => {
    var s, y, g, _;
    const f = document.getElementById(l);
    if (!f) return;
    let u = f.parentElement, h = 0, p = null;
    for (; u && h < 4; ) {
      if ((y = (s = u.classList) == null ? void 0 : s.contains) != null && y.call(s, "ivu-modal-content")) {
        p = u;
        break;
      }
      u = u.parentElement, h++;
    }
    p || (p = ((g = f.closest) == null ? void 0 : g.call(f, ".ivu-modal-content")) || null);
    const m = (_ = f.parentElement) == null ? void 0 : _.nextSibling;
    p && (p.style.height = "0", p.style.padding = "0"), m && (m.style.display = "none");
  }, 10);
}
const Vs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  $fetch: Ze,
  $swal: Ge,
  $swalConfirm: en,
  clearInterval: so,
  clearTimeout: io,
  domPrint: Cs,
  fullScreenImgByDom: kt,
  fullScreenImgPreview: Ss,
  messageBox: rl,
  setInterval: oo,
  setTimeout: De,
  tablePrint: hl
}, Symbol.toStringTag, { value: "Module" }));
(() => {
  if (window.wangeditorMenuInit)
    return;
  class t {
    constructor() {
      yt(this, "title");
      yt(this, "iconSvg");
      yt(this, "tag");
      yt(this, "alwaysEnable");
      this.title = lt("r.preview"), this.iconSvg = '<svg t="1656644788547" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="12356" width="256" height="256"><path d="M512 1024H135.4C60.7 1024 0 963.3 0 888.6V135.4C0 60.7 60.7 0 135.4 0h753.2C963.3 0 1024 60.7 1024 135.4V512c0 24.9-20.1 45-45 45s-45-20.1-45-45V135.4c0-25-20.4-45.4-45.4-45.4H135.4c-25 0-45.4 20.4-45.4 45.4v753.2c0 25 20.4 45.4 45.4 45.4H512c24.9 0 45 20.1 45 45s-20.1 45-45 45z" p-id="12357"></path><path d="M512 802c-77.5 0-150.3-30.2-205.1-84.9C252.2 662.3 222 589.5 222 512s30.2-150.3 84.9-205.1S434.5 222 512 222s150.3 30.2 205.1 84.9C771.8 361.7 802 434.5 802 512s-30.2 150.3-84.9 205.1C662.3 771.8 589.5 802 512 802z m0-490c-110.3 0-200 89.7-200 200s89.7 200 200 200 200-89.7 200-200-89.7-200-200-200z" p-id="12358"></path><path d="M978.5 1023.5c-11.5 0-23-4.4-31.8-13.2L653.2 716.8c-17.6-17.6-17.6-46.1 0-63.6 17.6-17.6 46.1-17.6 63.6 0l293.5 293.5c17.6 17.6 17.6 46.1 0 63.6-8.8 8.8-20.3 13.2-31.8 13.2z" p-id="12359"></path></svg>', this.tag = "button", this.alwaysEnable = !0;
    }
    getValue() {
      return "";
    }
    isActive() {
      return !1;
    }
    isDisabled() {
      return !1;
    }
    exec(e) {
      var u, h, p, m, s, y, g, _, I;
      const l = document.getElementById("editor-preview");
      let r = localStorage.getItem("editorPreviewW") || 300, o = localStorage.getItem("editorPreviewH") || 500;
      const f = (u = e == null ? void 0 : e.getHtml) == null ? void 0 : u.call(e);
      if (l) {
        let C = (y = (s = (m = (p = (h = l.children) == null ? void 0 : h[0]) == null ? void 0 : p.children) == null ? void 0 : m[1]) == null ? void 0 : s.children) == null ? void 0 : y[0], L = (I = (_ = (g = l.children) == null ? void 0 : g[0]) == null ? void 0 : _.children) == null ? void 0 : I[1];
        C && (C.innerHTML = f, C.style.width = r + "px"), L && (L.style.height = o + "px"), l.style.display = "block";
      } else {
        const C = document.body, L = document.createElement("div");
        L.setAttribute("id", "editor-preview"), L.setAttribute("class", "editor-preview-mask"), L.innerHTML = `<div class='editor-preview-body'><div class='editor-preview-head'><div><span>宽</span><input type='number' value='${r}' min='200'><span>高</span><input type='number' value='${o}' min='300'></div><i class='ivu-icon ivu-icon-md-close'></i></div><div class='editor-preview-out-wall'><div class='editor-preview-wall r-editor-view'></div></div></div>`;
        let K = L.children[0].children[1], B = L.children[0].children[1].children[0], D = L.children[0].children[0].children[0].children[1];
        const A = 40, U = 70, v = (G) => {
          var E;
          if ((G == null ? void 0 : G.type) === "keyup") {
            let q = !1;
            if (G.key && (q = G.key !== "Enter"), q)
              return;
          }
          let k = (E = G == null ? void 0 : G.target) == null ? void 0 : E.value;
          if (k = Number(k), B.style && B.style.width === k + "px")
            return;
          const J = C.clientWidth;
          k < 250 ? (k = 250, G.target.value = 250) : k > J - A && (k = J - A, G.target.value = J - A), B.style.width = k + "px", localStorage.setItem("editorPreviewW", k);
        };
        D.addEventListener("blur", v), D.addEventListener("keyup", v);
        let N = L.children[0].children[0].children[0].children[3];
        const O = (G) => {
          var E;
          if ((G == null ? void 0 : G.type) === "keyup") {
            let q = !1;
            if (G.key && (q = G.key !== "Enter"), q)
              return;
          }
          let k = (E = G == null ? void 0 : G.target) == null ? void 0 : E.value;
          if (k = Number(k), K.style && K.style.height === k + "px")
            return;
          const J = C.clientHeight;
          k < 300 ? (k = 300, G.target.value = 300) : k > J - U && (k = J - U, G.target.value = J - U), K.style.height = k + "px", localStorage.setItem("editorPreviewH", k);
        };
        N.addEventListener("blur", O), N.addEventListener("keyup", O), L.children[0].children[0].children[1].addEventListener("click", () => {
          L.style.display = "none";
        }), B.innerHTML = f, B.style.width = r + "px", K.style.height = o + "px", C.append(L);
      }
    }
  }
  const i = {
    key: "previewX",
    factory() {
      return new t();
    }
  };
  Gn.registerMenu(i), window.wangeditorMenuInit = !0;
})();
const Ts = {
  mounted(t, i) {
    i.value && !fl(i.value) && (t.style.display = "none");
  }
}, Bs = {
  mounted(t, i) {
    var l;
    let n = null;
    if (i.arg && (n = (l = document.getElementsByClassName(i.arg)) == null ? void 0 : l[0]), !n)
      return;
    const e = function() {
      n.scrollTop > 0 && n.scrollHeight - n.scrollTop <= n.clientHeight && i.value && typeof i.value == "function" && i.value();
    };
    n.addEventListener("scroll", e), t.__loadmoreScrollHandler__ = e, t.__loadmoreSelectDom__ = n;
  },
  unmounted(t) {
    t.__loadmoreSelectDom__ && t.__loadmoreScrollHandler__ && t.__loadmoreSelectDom__.removeEventListener("scroll", t.__loadmoreScrollHandler__), delete t.__loadmoreScrollHandler__, delete t.__loadmoreSelectDom__;
  }
}, Js = Mt.use, Ys = Mt.i18n, Nl = {
  ...Vs,
  ...eo
}, Ls = {
  install(t) {
    t.component("JsonViewer", Hn);
  }
};
let Dl = !1;
const xs = function(t, i = {}) {
  if (Dl) {
    console.warn("plug-r-qw 已经安装过，请勿重复调用 install");
    return;
  }
  Dl = !0, Ze.init(i.useStore || i.store, t), Ls.install(t), i.locale && Mt.use(i.locale), i.i18n && Mt.i18n(i.i18n), i.router && (ao(i.router), hl.init(i.router)), i.amap && jo(i.amap), i.notRegistryGlobal || (Object.keys($l).forEach((n) => {
    t.component(n) || t.component(n, $l[n]);
  }), Object.keys(Nl).forEach((n) => {
    t.config.globalProperties[n] = Nl[n];
  })), t.directive("has") || t.directive("has", Ts), t.directive("loadmore") || t.directive("loadmore", Bs), t.directive("clickOutside") || t.directive("clickOutside", Zl), t.config.globalProperties.fontSizeBase = 14, t.config.globalProperties.searchFormLabelWidth = 84, t.config.globalProperties.searchFormItemWidth = 202, t.config.globalProperties.formModalLabelWidth = 140, t.config.globalProperties.formModalWidth = 520, t.config.globalProperties.formGroupLabelWidth = 160, t.config.globalProperties.formGroupWidth = "100%", t.config.globalProperties.iconTxtBtnIconSize = 17, t.config.globalProperties.pageSizes = [10, 20, 50, 100], t.config.globalProperties.btTablePageUsePagePro = !0, t.config.globalProperties.btTablePageAlign = "center", t.config.globalProperties.pageShowTotal = !0, t.config.globalProperties.pageShowSizer = !0, t.config.globalProperties.tableSettingBg = "#fff", t.config.globalProperties.tableSettingTransfer = !0, t.config.globalProperties.tableSettingEventsEnabled = !0;
}, Qs = { install: xs };
export {
  Ze as $fetch,
  Ge as $swal,
  en as $swalConfirm,
  rn as AlCascaderMC,
  sn as AsyncCascader,
  ul as BtTablePage,
  es as CheckboxGroupThreeClass,
  Gi as CheckboxGroupTwoClass,
  Si as CheckboxTree,
  fn as Date,
  pn as EditorPro,
  _i as FormGroup,
  Ci as FormModal,
  Ht as FormR,
  ta as FullPop,
  Hl as HeaderBt,
  Ra as HeaderR,
  Aa as Hello,
  tl as IconTxtBtn,
  on as InputMap,
  cn as MonthRange,
  Fa as Page404,
  nn as PagePro,
  cl as SearchForm,
  an as SelectInput,
  ss as SelectScrollMore,
  il as ShowHidePanel,
  Bo as ShowHidePanelB,
  uo as SideMenu,
  _o as SideMenuPro,
  Ql as TableIconBtn,
  Lo as TableSearch,
  tn as TableSetting,
  Fi as TransferBox,
  dn as UploadGroup,
  is as WellCard,
  so as clearInterval,
  al as clearObj,
  io as clearTimeout,
  Ya as dataFilterOrToUrl,
  Ga as decimalDigitsLimit,
  Qs as default,
  Za as directivesComponent,
  Cs as domPrint,
  ql as downloadFileByFormSubmit,
  Ao as downloadFileReaderFile,
  Xl as downloadFileWithSpin,
  qs as emptyInput,
  Po as fakeALinkClick,
  Ha as fileExport,
  Rt as findCollection,
  sl as findPath,
  Ua as formDataHeadConfig,
  kt as fullScreenImgByDom,
  Ss as fullScreenImgPreview,
  Wa as getColumnsKeys,
  Ll as getFileSrc,
  ln as getFileTypeByName,
  xl as getFileTypeIconByName,
  Mo as getStringWidth,
  Ea as has,
  fl as hasPermission,
  js as htmlDecode,
  Ws as htmlEncode,
  Qa as htmlPrint,
  Ys as i18n,
  xs as install,
  nl as isClient,
  qa as isEmptyValue,
  gt as isImgByFile,
  Ja as isNaN,
  pl as isNumberNaN,
  ja as isNumberValue,
  Me as isValidValue,
  Js as locale,
  rl as messageBox,
  Z as myTypeof,
  za as oneOf,
  ol as removeEmptyValue,
  oo as setInterval,
  De as setTimeout,
  pt as setValByOption,
  et as setValue,
  ml as siblingElems,
  Xs as stopBubbling,
  Xa as stringLength,
  hl as tablePrint,
  Ka as toFormData,
  Oo as toHump,
  Wl as toLine,
  Jl as tooltipManual,
  jl as trimObj,
  Gt as useComposition
};
//# sourceMappingURL=plugRQw.js.map
