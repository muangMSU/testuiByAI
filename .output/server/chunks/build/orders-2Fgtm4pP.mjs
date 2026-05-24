import { defineComponent, withAsyncContext, computed, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderStyle } from 'vue/server-renderer';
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
import '@vue/shared';
import './server.mjs';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "orders",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const defaultTrackingSteps = [
      {
        id: 1,
        title: "\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D\u0E41\u0E25\u0E49\u0E27",
        description: "\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D\u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13\u0E41\u0E25\u0E49\u0E27",
        time: "10:00 AM",
        icon: "check",
        status: "completed"
      },
      {
        id: 2,
        title: "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23",
        description: "\u0E40\u0E20\u0E2A\u0E31\u0E0A\u0E01\u0E23\u0E01\u0E33\u0E25\u0E31\u0E07\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A\u0E41\u0E25\u0E30\u0E08\u0E31\u0E14\u0E40\u0E15\u0E23\u0E35\u0E22\u0E21\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13",
        time: "10:15 AM",
        icon: "medication",
        status: "completed"
      },
      {
        id: 3,
        title: "\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07\u0E41\u0E25\u0E49\u0E27",
        description: "\u0E1E\u0E19\u0E31\u0E01\u0E07\u0E32\u0E19\u0E23\u0E31\u0E1A\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E44\u0E1B\u0E41\u0E25\u0E30\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2D\u0E22\u0E39\u0E48\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E01\u0E32\u0E23\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07",
        time: "1:30 PM",
        icon: "local_shipping",
        status: "current"
      },
      {
        id: 4,
        title: "\u0E2A\u0E48\u0E07\u0E21\u0E2D\u0E1A\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08",
        description: "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E08\u0E30\u0E21\u0E32\u0E16\u0E36\u0E07",
        icon: "home",
        status: "pending"
      }
    ];
    const defaultOrderSummary = {
      items: [
        {
          id: "1",
          name: "Cetirizine 10mg",
          description: "\u0E1A\u0E23\u0E23\u0E40\u0E17\u0E32\u0E20\u0E39\u0E21\u0E34\u0E41\u0E1E\u0E49 \u2022 30 \u0E40\u0E21\u0E47\u0E14",
          price: 12.99
        }
      ],
      subtotal: 12.99,
      shipping: 4.99,
      tax: 1.04,
      total: 19.02,
      paymentMethod: "\u0E1A\u0E31\u0E15\u0E23\u0E40\u0E04\u0E23\u0E14\u0E34\u0E15",
      paymentLast4: "4242"
    };
    const { data } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/orders")), __temp = await __temp, __restore(), __temp);
    const trackingSteps = computed(() => {
      var _a;
      return ((_a = data.value) == null ? void 0 : _a.trackingSteps) || defaultTrackingSteps;
    });
    const orderSummary = computed(() => {
      var _a;
      return ((_a = data.value) == null ? void 0 : _a.orderSummary) || defaultOrderSummary;
    });
    const etaText = computed(() => {
      var _a;
      return ((_a = data.value) == null ? void 0 : _a.etaText) || "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38";
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "grid grid-cols-1 md:grid-cols-12 gap-gutter" }, _attrs))}><div class="md:col-span-7 flex flex-col gap-md"><section class="bg-surface-container-lowest rounded-xl overflow-hidden medical-shadow border border-[#E2E8F0]"><div class="h-64 bg-surface-container relative"><img alt="Delivery Map" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoKH_Wum9GWVfGqket2aE86YNRyJtVydgcZj4LMotLdJ6k5QvZrsGBNobu6i89hnPClhJE7J7RlnryQ8kaTkd9fDpz3H-jBTs31-OC0CyM7CzDxMcXdNVA38qnE-0SCIZapbR3YIMtytijKUr_JIi-av4hCVzNZ-VMpCoWzutUFD-KzJXiysQhf4bF9-65UQYSjw0gWY_Xdl8BnbyHLkhCHrIcnPY3Bzz8HUUcfRmoKf8NTwL-F1bLlBLCVWWJdpagOIjUGt0rrmM"><div class="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 to-transparent flex items-end p-md"><div class="bg-surface-container-lowest px-md py-sm rounded-lg shadow-md border border-outline-variant flex items-center gap-sm"><div class="w-10 h-10 rounded-full bg-primary-container text-primary flex items-center justify-center"><span class="material-symbols-outlined">local_shipping</span></div><div><p class="font-label-sm text-label-sm text-on-surface-variant">\u0E04\u0E32\u0E14\u0E27\u0E48\u0E32\u0E08\u0E30\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32</p><p class="font-headline-md text-headline-md text-primary">${ssrInterpolate(etaText.value)}</p></div></div></div></div></section><section class="bg-surface-container-lowest rounded-xl p-md medical-shadow border border-[#E2E8F0]"><h2 class="font-headline-md text-headline-md text-primary mb-md">\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E01\u0E32\u0E23\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07</h2><div class="relative pl-xs"><!--[-->`);
      ssrRenderList(trackingSteps.value, (step, index) => {
        _push(`<div class="${ssrRenderClass([index !== trackingSteps.value.length - 1 ? "mb-lg" : "", "relative flex gap-md"])}">`);
        if (index !== trackingSteps.value.length - 1) {
          _push(`<div class="timeline-line"><div class="${ssrRenderClass({ "timeline-line-active": step.status === "completed" })}"></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="${ssrRenderClass([{
          "bg-primary text-on-primary": step.status === "completed",
          "bg-primary-container text-primary animate-pulse": step.status === "current",
          "bg-surface-container text-outline": step.status === "pending"
        }, "relative z-10 w-8 h-8 rounded-full flex items-center justify-center border-4 border-surface-container-lowest"])}"><span class="material-symbols-outlined text-[16px]">${ssrInterpolate(step.icon)}</span></div><div class="flex-grow pt-xs"><h3 class="${ssrRenderClass([step.status === "pending" ? "text-on-surface-variant" : step.status === "current" ? "text-primary font-bold" : "text-primary", "font-label-md text-label-md"])}">${ssrInterpolate(step.title)}</h3><p class="${ssrRenderClass([step.status === "pending" ? "text-outline" : "text-on-surface-variant", "font-body-sm text-body-sm"])}">${ssrInterpolate(step.description)}</p>`);
        if (step.time) {
          _push(`<p class="font-label-sm text-label-sm text-outline mt-xs">${ssrInterpolate(step.time)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      });
      _push(`<!--]--></div></section></div><div class="md:col-span-5 flex flex-col gap-md"><section class="bg-surface-container-lowest rounded-xl p-md medical-shadow border-t-4 border-t-primary border-l border-r border-b border-[#E2E8F0]"><h2 class="font-headline-md text-headline-md text-primary mb-md border-b border-outline-variant pb-sm">\u0E2A\u0E23\u0E38\u0E1B\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D</h2><div class="flex flex-col gap-sm mb-md"><!--[-->`);
      ssrRenderList(orderSummary.value.items, (item) => {
        _push(`<div class="flex justify-between items-start"><div class="flex gap-sm items-center"><div class="w-12 h-12 bg-surface-container-low rounded-md flex items-center justify-center text-primary"><span class="material-symbols-outlined">pill</span></div><div><p class="font-label-md text-label-md text-on-surface">${ssrInterpolate(item.name)}</p><p class="font-label-sm text-label-sm text-on-surface-variant">${ssrInterpolate(item.description)}</p></div></div><p class="font-label-md text-label-md text-on-surface">$${ssrInterpolate(item.price.toFixed(2))}</p></div>`);
      });
      _push(`<!--]--></div><div class="border-t border-outline-variant pt-md flex flex-col gap-xs"><div class="flex justify-between font-body-sm text-body-sm text-on-surface-variant"><span>\u0E22\u0E2D\u0E14\u0E23\u0E27\u0E21\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32</span><span>$${ssrInterpolate(orderSummary.value.subtotal.toFixed(2))}</span></div><div class="flex justify-between font-body-sm text-body-sm text-on-surface-variant"><span>\u0E04\u0E48\u0E32\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07</span><span>$${ssrInterpolate(orderSummary.value.shipping.toFixed(2))}</span></div><div class="flex justify-between font-body-sm text-body-sm text-on-surface-variant"><span>\u0E20\u0E32\u0E29\u0E35</span><span>$${ssrInterpolate(orderSummary.value.tax.toFixed(2))}</span></div><div class="flex justify-between font-headline-md text-headline-md text-primary mt-sm pt-sm border-t border-outline-variant"><span>\u0E22\u0E2D\u0E14\u0E23\u0E27\u0E21\u0E2A\u0E38\u0E17\u0E18\u0E34</span><span>$${ssrInterpolate(orderSummary.value.total.toFixed(2))}</span></div></div></section><section class="bg-surface-container-lowest rounded-xl p-md medical-shadow border border-[#E2E8F0]"><h2 class="font-headline-md text-headline-md text-primary mb-md border-b border-outline-variant pb-sm">\u0E27\u0E34\u0E18\u0E35\u0E01\u0E32\u0E23\u0E0A\u0E33\u0E23\u0E30\u0E40\u0E07\u0E34\u0E19</h2><div class="flex items-center gap-md p-sm border border-outline-variant rounded-lg bg-surface-container-low"><div class="w-10 h-10 bg-primary-container text-primary rounded-md flex items-center justify-center"><span class="material-symbols-outlined">credit_card</span></div><div class="flex-grow"><p class="font-label-md text-label-md text-on-surface">${ssrInterpolate(orderSummary.value.paymentMethod)}</p><p class="font-label-sm text-label-sm text-on-surface-variant">\u0E40\u0E25\u0E02\u0E17\u0E49\u0E32\u0E22 \u2022\u2022\u2022\u2022 ${ssrInterpolate(orderSummary.value.paymentLast4)}</p></div><span class="material-symbols-outlined text-secondary" style="${ssrRenderStyle({ "font-variation-settings": "'FILL' 1" })}">check_circle</span></div><button class="w-full mt-md bg-surface border border-outline-variant text-primary font-label-md text-label-md py-sm rounded-lg hover:bg-surface-container transition-colors flex items-center justify-center gap-xs"><span class="material-symbols-outlined text-[18px]">receipt_long</span> \u0E14\u0E32\u0E27\u0E19\u0E4C\u0E42\u0E2B\u0E25\u0E14\u0E43\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08 </button></section></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/orders.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=orders-2Fgtm4pP.mjs.map
