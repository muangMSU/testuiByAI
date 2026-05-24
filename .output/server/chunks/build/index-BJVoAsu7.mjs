import { _ as __nuxt_component_0 } from './nuxt-link-B1knuO74.mjs';
import { defineComponent, withAsyncContext, computed, withCtx, createVNode, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
import { u as useFetch } from './fetch-CMswbWMu.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import './server.mjs';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';
import '@vue/shared';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const defaultProfile = {
      id: "#88492",
      name: "Eleanor R.",
      age: 68,
      gender: "\u0E2B\u0E0D\u0E34\u0E07",
      bloodType: "A+",
      conditions: ["\u0E1B\u0E27\u0E14\u0E02\u0E49\u0E2D", "\u0E01\u0E23\u0E30\u0E14\u0E39\u0E01\u0E1E\u0E23\u0E38\u0E19\u0E23\u0E30\u0E22\u0E30\u0E40\u0E23\u0E34\u0E48\u0E21\u0E15\u0E49\u0E19"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfbxvb_Ix1P9WsskEKqV3F6wITu3Gp6MIzf3Zt_amZOq-tGnX8F1rJDlUwddS7_KdzGMsD0BISnSNtMmdvnfIibGSK5U0ZgVxCkVRxzpgTP12eKcZOYkdh52jW0695-c2lQfxxd-iA4vMkyv8r6zhde3uakeXnaBboV5Cr-VucGNZ4HlgOCBOsHsgYkZTpbto8P9al7MF2yxXTiaZEzo2r2Zx0uBzjQ2zntdGgDM_Cs6sh3YQIVdif_xEWrKpRwr-yv56skTa6iGw"
    };
    const defaultDelivery = {
      orderId: "#ORD-2023-89",
      statusStr: "\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07\u0E41\u0E25\u0E49\u0E27",
      eta: "\u0E1E\u0E23\u0E38\u0E48\u0E07\u0E19\u0E35\u0E49 \u0E20\u0E32\u0E22\u0E43\u0E19 20:00 \u0E19."
    };
    const defaultOrderHistory = [
      {
        id: "1",
        title: "\u0E41\u0E04\u0E25\u0E40\u0E0B\u0E35\u0E22\u0E21\u0E41\u0E25\u0E30\u0E27\u0E34\u0E15\u0E32\u0E21\u0E34\u0E19\u0E14\u0E35\u0E40\u0E2A\u0E23\u0E34\u0E21",
        subtitle: "Oct 12, 2023 \u2022 Order #ORD-2023-89",
        date: "Oct 12, 2023",
        priceStr: "$45.00",
        statusStr: "\u0E2D\u0E22\u0E39\u0E48\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07",
        icon: "medication"
      },
      {
        id: "2",
        title: "\u0E04\u0E23\u0E35\u0E21\u0E17\u0E32\u0E1A\u0E23\u0E23\u0E40\u0E17\u0E32\u0E2D\u0E32\u0E01\u0E32\u0E23\u0E1B\u0E27\u0E14\u0E02\u0E49\u0E2D",
        subtitle: "Sep 28, 2023 \u2022 Order #ORD-2023-64",
        date: "Sep 28, 2023",
        priceStr: "$28.50",
        statusStr: "\u0E2A\u0E48\u0E07\u0E21\u0E2D\u0E1A\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08",
        icon: "healing",
        isSuccess: true
      },
      {
        id: "3",
        title: "\u0E1A\u0E23\u0E34\u0E01\u0E32\u0E23\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A\u0E42\u0E1B\u0E23\u0E44\u0E1F\u0E25\u0E4C\u0E2A\u0E38\u0E02\u0E20\u0E32\u0E1E\u0E14\u0E49\u0E27\u0E22 AI",
        subtitle: "Aug 15, 2023 \u2022 Service Fee",
        date: "Aug 15, 2023",
        priceStr: "$0.00 (\u0E04\u0E23\u0E2D\u0E1A\u0E04\u0E25\u0E38\u0E21\u0E42\u0E14\u0E22\u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E34\u0E01\u0E32\u0E23)",
        statusStr: "\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E2A\u0E21\u0E1A\u0E39\u0E23\u0E13\u0E4C",
        icon: "medical_information",
        isSuccess: true
      }
    ];
    const { data } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/home")), __temp = await __temp, __restore(), __temp);
    const profile = computed(() => {
      var _a;
      return ((_a = data.value) == null ? void 0 : _a.profile) || defaultProfile;
    });
    const delivery = computed(() => {
      var _a;
      return ((_a = data.value) == null ? void 0 : _a.delivery) || defaultDelivery;
    });
    const orderHistory = computed(() => {
      var _a;
      return ((_a = data.value) == null ? void 0 : _a.orderHistory) || defaultOrderHistory;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}><header class="mb-lg flex flex-wrap items-start justify-between gap-sm"><div><h2 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-xs">\u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E35\u0E15\u0E2D\u0E19\u0E40\u0E0A\u0E49\u0E32 \u0E04\u0E38\u0E13\u0E40\u0E2D\u0E40\u0E25\u0E19\u0E2D\u0E23\u0E4C</h2><p class="font-body-md text-body-md text-on-surface-variant">\u0E19\u0E35\u0E48\u0E04\u0E37\u0E2D\u0E20\u0E32\u0E1E\u0E23\u0E27\u0E21\u0E2A\u0E38\u0E02\u0E20\u0E32\u0E1E\u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13\u0E43\u0E19\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49</p></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/expiry-alerts",
        class: "inline-flex min-h-[44px] items-center gap-xs rounded-lg border border-error/40 bg-error-container px-md py-sm font-label-md text-label-md text-error hover:bg-error-container/80 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="material-symbols-outlined text-[18px]"${_scopeId}>warning</span> \u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E43\u0E01\u0E25\u0E49\u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38 `);
          } else {
            return [
              createVNode("span", { class: "material-symbols-outlined text-[18px]" }, "warning"),
              createTextVNode(" \u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E43\u0E01\u0E25\u0E49\u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</header><div class="grid grid-cols-1 md:grid-cols-12 gap-gutter"><section class="md:col-span-4 lg:col-span-3 flex flex-col gap-md"><div class="bg-surface rounded-xl border-t-4 border-primary border-x border-b border-x-surface-container-low border-b-surface-container-low p-md shadow-medical-soft relative"><div class="flex items-center gap-md mb-md"><img${ssrRenderAttr("alt", profile.value.name)} class="w-16 h-16 rounded-full border-2 border-surface-container-high object-cover"${ssrRenderAttr("src", profile.value.image)}><div><h3 class="font-headline-md text-headline-md text-on-surface">${ssrInterpolate(profile.value.name)}</h3><p class="font-body-sm text-body-sm text-on-surface-variant">\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E39\u0E49\u0E1B\u0E48\u0E27\u0E22: ${ssrInterpolate(profile.value.id)}</p></div></div><div class="space-y-sm mb-md border-t border-surface-container-high pt-md"><div class="flex justify-between items-center"><span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">\u0E2D\u0E32\u0E22\u0E38</span><span class="font-body-md text-body-md text-on-surface font-medium">${ssrInterpolate(profile.value.age)}</span></div><div class="flex justify-between items-center"><span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">\u0E40\u0E1E\u0E28</span><span class="font-body-md text-body-md text-on-surface font-medium">${ssrInterpolate(profile.value.gender)}</span></div><div class="flex justify-between items-center"><span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">\u0E01\u0E23\u0E38\u0E4A\u0E1B\u0E40\u0E25\u0E37\u0E2D\u0E14</span><span class="font-body-md text-body-md text-on-surface font-medium">${ssrInterpolate(profile.value.bloodType)}</span></div></div><div class="border-t border-surface-container-high pt-md"><h4 class="font-label-md text-label-md text-primary mb-sm flex items-center gap-xs"><span class="material-symbols-outlined text-[18px]">monitor_heart</span> \u0E42\u0E23\u0E04\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E15\u0E31\u0E27 </h4><div class="flex flex-wrap gap-xs"><!--[-->`);
      ssrRenderList(profile.value.conditions, (cond) => {
        _push(`<span class="px-sm py-xs bg-surface-container-low text-on-surface border border-surface-variant rounded-full font-label-sm text-label-sm">${ssrInterpolate(cond)}</span>`);
      });
      _push(`<!--]--></div></div><span class="absolute bottom-sm right-sm font-label-sm text-label-sm text-on-surface-variant">\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15: \u0E27\u0E31\u0E19\u0E19\u0E35\u0E49</span></div></section><section class="md:col-span-8 lg:col-span-9 flex flex-col gap-md"><div class="bg-surface rounded-xl border border-surface-container-high p-md shadow-medical-soft"><div class="flex justify-between items-start mb-md"><div><h3 class="font-headline-md text-headline-md text-primary flex items-center gap-sm"><span class="material-symbols-outlined">local_shipping</span> \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E17\u0E35\u0E48\u0E01\u0E33\u0E25\u0E31\u0E07\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07 </h3><p class="font-body-sm text-body-sm text-on-surface-variant mt-xs">\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D ${ssrInterpolate(delivery.value.orderId)}</p></div><span class="bg-secondary-container text-on-secondary-container px-sm py-xs rounded-full font-label-sm text-label-sm font-bold flex items-center gap-xs"><span class="material-symbols-outlined text-[14px]">check_circle</span> ${ssrInterpolate(delivery.value.statusStr)}</span></div><div class="relative pt-md pb-sm"><div class="absolute top-1/2 left-0 w-full h-[4px] bg-surface-container-high rounded-full -translate-y-1/2 z-0"></div><div class="absolute top-1/2 left-0 w-[66%] h-[4px] bg-secondary rounded-full -translate-y-1/2 z-0"></div><div class="relative z-10 flex justify-between items-center w-full px-xs"><div class="flex flex-col items-center gap-xs"><div class="w-4 h-4 rounded-full bg-secondary ring-4 ring-surface"></div><span class="font-label-sm text-label-sm text-on-surface-variant absolute -bottom-6">\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D\u0E41\u0E25\u0E49\u0E27</span></div><div class="flex flex-col items-center gap-xs"><div class="w-4 h-4 rounded-full bg-secondary ring-4 ring-surface"></div><span class="font-label-sm text-label-sm text-on-surface-variant absolute -bottom-6">\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23\u0E41\u0E25\u0E49\u0E27</span></div><div class="flex flex-col items-center gap-xs"><div class="w-5 h-5 rounded-full bg-primary ring-4 ring-primary-fixed animate-pulse"></div><span class="font-label-sm text-label-sm text-primary font-bold absolute -bottom-6 whitespace-nowrap">\u0E2D\u0E22\u0E39\u0E48\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07</span></div><div class="flex flex-col items-center gap-xs"><div class="w-4 h-4 rounded-full bg-surface-container-highest ring-4 ring-surface"></div><span class="font-label-sm text-label-sm text-on-surface-variant absolute -bottom-6">\u0E2A\u0E48\u0E07\u0E21\u0E2D\u0E1A\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08</span></div></div></div><div class="mt-xl border-t border-surface-container-high pt-sm flex justify-between items-center"><p class="font-body-sm text-body-sm text-on-surface">\u0E04\u0E32\u0E14\u0E27\u0E48\u0E32\u0E08\u0E30\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32: <strong class="text-primary">${ssrInterpolate(delivery.value.eta)}</strong></p><button class="font-label-md text-label-md text-primary hover:underline">\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21\u0E1E\u0E31\u0E2A\u0E14\u0E38</button></div></div><div class="bg-surface rounded-xl border border-surface-container-high overflow-hidden shadow-medical-soft"><div class="p-md border-b border-surface-container-high bg-surface-bright flex justify-between items-center"><h3 class="font-headline-md text-headline-md text-primary flex items-center gap-sm"><span class="material-symbols-outlined">receipt_long</span> \u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14 </h3><button class="font-label-md text-label-md text-primary hover:underline">\u0E14\u0E39\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14</button></div><div class="flex flex-col"><!--[-->`);
      ssrRenderList(orderHistory.value, (order) => {
        _push(`<div class="flex items-center justify-between p-md border-b border-surface-container-lowest hover:bg-surface-container-low transition-colors"><div class="flex items-center gap-md"><div class="w-12 h-12 bg-surface-container-highest rounded-lg flex items-center justify-center text-primary"><span class="material-symbols-outlined">${ssrInterpolate(order.icon)}</span></div><div><h4 class="font-label-md text-label-md text-on-surface">${ssrInterpolate(order.title)}</h4><p class="font-body-sm text-body-sm text-on-surface-variant">${ssrInterpolate(order.subtitle)}</p></div></div><div class="text-right"><p class="font-label-md text-label-md text-on-surface">${ssrInterpolate(order.priceStr)}</p><span class="${ssrRenderClass([order.isSuccess ? "text-on-surface-variant" : "text-secondary", "font-label-sm text-label-sm"])}">${ssrInterpolate(order.statusStr)}</span></div></div>`);
      });
      _push(`<!--]--></div></div></section></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-BJVoAsu7.mjs.map
