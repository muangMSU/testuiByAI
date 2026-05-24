import { _ as __nuxt_component_0 } from './nuxt-link-B1knuO74.mjs';
import { mergeProps, defineComponent, withCtx, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrRenderList, ssrRenderClass, ssrInterpolate } from 'vue/server-renderer';
import { _ as _export_sfc } from './server.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';

const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "AppSidebar",
  __ssrInlineRender: true,
  setup(__props) {
    const navItems = [
      { label: "\u0E41\u0E14\u0E0A\u0E1A\u0E2D\u0E23\u0E4C\u0E14", icon: "dashboard", to: "/", active: true },
      { label: "\u0E1B\u0E23\u0E36\u0E01\u0E29\u0E32 AI", icon: "smart_toy", to: "/ai-consultation", active: false },
      { label: "\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32", icon: "medication", to: "/shop", active: false },
      { label: "\u0E1B\u0E23\u0E30\u0E27\u0E31\u0E15\u0E34\u0E01\u0E32\u0E23\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D", icon: "receipt_long", to: "/orders", active: false }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<aside${ssrRenderAttrs(mergeProps({ class: "hidden lg:flex flex-col h-screen fixed left-0 top-0 w-64 bg-surface-container-lowest border-r border-outline-variant p-md gap-md z-40" }, _attrs))}><div class="flex items-center gap-sm mb-lg"><div class="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center"><span class="material-symbols-outlined text-primary font-bold">medical_services</span></div><div><h1 class="font-headline-md text-headline-md font-black text-primary">MedBot AI</h1><p class="font-label-sm text-label-sm text-on-surface-variant">Clinical Intelligence</p></div></div><nav class="flex-1 flex flex-col gap-sm"><!--[-->`);
      ssrRenderList(navItems, (item) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: item.label,
          to: item.to,
          class: [
            "flex items-center gap-sm rounded-lg px-sm py-base transition-all",
            item.active ? "bg-primary-container text-on-primary-container translate-x-1 duration-200" : "text-on-surface-variant hover:bg-surface-container-high"
          ]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span class="${ssrRenderClass(["material-symbols-outlined", { "fill-icon": item.active }])}"${_scopeId}>${ssrInterpolate(item.icon)}</span><span class="${ssrRenderClass([{ "font-bold": item.active }, "font-label-md text-label-md"])}"${_scopeId}>${ssrInterpolate(item.label)}</span>`);
            } else {
              return [
                createVNode("span", {
                  class: ["material-symbols-outlined", { "fill-icon": item.active }]
                }, toDisplayString(item.icon), 3),
                createVNode("span", {
                  class: ["font-label-md text-label-md", { "font-bold": item.active }]
                }, toDisplayString(item.label), 3)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></nav><button class="w-full bg-primary text-on-primary font-label-md text-label-md rounded-lg py-sm flex items-center justify-center gap-xs hover:bg-primary-container hover:text-on-primary-container transition-colors min-h-[48px]"><span class="material-symbols-outlined text-[20px]">add</span> \u0E1B\u0E23\u0E36\u0E01\u0E29\u0E32\u0E04\u0E23\u0E31\u0E49\u0E07\u0E43\u0E2B\u0E21\u0E48 </button></aside>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppSidebar.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "AppMobileHeader",
  __ssrInlineRender: true,
  props: {
    title: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "lg:hidden fixed top-0 w-full bg-surface border-b border-outline-variant flex justify-between items-center px-margin-mobile h-[64px] z-40" }, _attrs))}><h1 class="font-headline-md text-headline-md-mobile font-bold text-primary">${ssrInterpolate(__props.title || "MedBot AI")}</h1><div class="flex items-center gap-md"><button class="text-on-surface-variant hover:bg-surface-container-low p-xs rounded-full transition-colors"><span class="material-symbols-outlined">notifications</span></button><img alt="User profile avatar" class="w-8 h-8 rounded-full border border-outline-variant object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLnw98gdJ3vdZ737WReUWiEQ8TEdNOsXosLo-R3O635kLXz3nIqe1VSg46WQabV6Y2vv_5ZaetPUGS2-TjvsysSAGOEeMtyZyPD_wkMpgFnZaae4nuuNRT26W2jDPLypuOzZ1SciVk8Xl5gfISrETgkiF_JzGAUZgA0pZ8cPyunqBnOKHd33VdCDPGGzqaS00FykEcQ3_Q4kJzWcvMJAne_318kiADK3_8ZRQT_E2PhZk5cP-gQBsLh9YPU-cMmy132MxypN9ZLYo"></div></header>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppMobileHeader.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
  const _component_NuxtLink = __nuxt_component_0;
  _push(`<nav${ssrRenderAttrs(mergeProps({ class: "lg:hidden fixed bottom-0 left-0 w-full z-50 bg-surface shadow-lg border-t border-outline-variant flex justify-around items-center px-margin-mobile py-base pb-[env(safe-area-inset-bottom,8px)]" }, _attrs))}>`);
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/",
    class: "flex flex-col items-center justify-center text-primary font-bold active:bg-surface-container-high transition-colors scale-90 duration-100 p-sm rounded-lg"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<span class="material-symbols-outlined fill-icon"${_scopeId}>home</span><span class="font-label-sm text-label-sm mt-xs"${_scopeId}>Home</span>`);
      } else {
        return [
          createVNode("span", { class: "material-symbols-outlined fill-icon" }, "home"),
          createVNode("span", { class: "font-label-sm text-label-sm mt-xs" }, "Home")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/ai-consultation",
    class: "flex flex-col items-center justify-center text-on-surface-variant active:bg-surface-container-high transition-colors p-sm rounded-lg"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<span class="material-symbols-outlined"${_scopeId}>chat_bubble</span><span class="font-label-sm text-label-sm mt-xs"${_scopeId}>AI Chat</span>`);
      } else {
        return [
          createVNode("span", { class: "material-symbols-outlined" }, "chat_bubble"),
          createVNode("span", { class: "font-label-sm text-label-sm mt-xs" }, "AI Chat")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/shop",
    class: "flex flex-col items-center justify-center text-on-surface-variant active:bg-surface-container-high transition-colors p-sm rounded-lg"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<span class="material-symbols-outlined"${_scopeId}>shopping_cart</span><span class="font-label-sm text-label-sm mt-xs"${_scopeId}>Shop</span>`);
      } else {
        return [
          createVNode("span", { class: "material-symbols-outlined" }, "shopping_cart"),
          createVNode("span", { class: "font-label-sm text-label-sm mt-xs" }, "Shop")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/orders",
    class: "flex flex-col items-center justify-center text-on-surface-variant active:bg-surface-container-high transition-colors p-sm rounded-lg"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<span class="material-symbols-outlined"${_scopeId}>history</span><span class="font-label-sm text-label-sm mt-xs"${_scopeId}>Orders</span>`);
      } else {
        return [
          createVNode("span", { class: "material-symbols-outlined" }, "history"),
          createVNode("span", { class: "font-label-sm text-label-sm mt-xs" }, "Orders")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</nav>`);
}
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppMobileNav.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_2 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["ssrRender", _sfc_ssrRender$1]]);
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_AppSidebar = _sfc_main$3;
  const _component_AppMobileHeader = _sfc_main$2;
  const _component_AppMobileNav = __nuxt_component_2;
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "font-body-md text-on-surface antialiased bg-tertiary-fixed min-h-screen flex" }, _attrs))}>`);
  _push(ssrRenderComponent(_component_AppSidebar, null, null, _parent));
  _push(ssrRenderComponent(_component_AppMobileHeader, null, null, _parent));
  _push(`<main class="flex-1 lg:ml-64 pt-[80px] lg:pt-lg px-margin-mobile lg:px-lg pb-32 lg:pb-xl max-w-max-width mx-auto w-full">`);
  ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
  _push(`</main>`);
  _push(ssrRenderComponent(_component_AppMobileNav, null, null, _parent));
  _push(`</div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _default = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { _default as default };
//# sourceMappingURL=default-DgeoGPOY.mjs.map
