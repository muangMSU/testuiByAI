import { defineComponent, withAsyncContext, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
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
  __name: "expiry-alerts",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { data, pending, error, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/expiry-alerts")), __temp = await __temp, __restore(), __temp);
    const items = computed(() => {
      var _a;
      return ((_a = data.value) == null ? void 0 : _a.items) || [];
    });
    const stats = computed(() => {
      var _a, _b, _c, _d;
      return {
        total: ((_a = data.value) == null ? void 0 : _a.total) || 0,
        expired: ((_b = data.value) == null ? void 0 : _b.expiredCount) || 0,
        critical: ((_c = data.value) == null ? void 0 : _c.criticalCount) || 0,
        warning: ((_d = data.value) == null ? void 0 : _d.warningCount) || 0
      };
    });
    function formatDate(isoDate) {
      const date = new Date(isoDate);
      if (Number.isNaN(date.getTime())) {
        return "-";
      }
      return date.toLocaleDateString("th-TH", { day: "2-digit", month: "short", year: "numeric" });
    }
    function statusLabel(status) {
      if (status === "expired") {
        return "\u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38\u0E41\u0E25\u0E49\u0E27";
      }
      if (status === "critical") {
        return "\u0E43\u0E01\u0E25\u0E49\u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38 (\u0E27\u0E34\u0E01\u0E24\u0E15)";
      }
      return "\u0E43\u0E01\u0E25\u0E49\u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38";
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "space-y-md" }, _attrs))}><header class="flex flex-wrap items-start justify-between gap-sm"><div><h1 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">\u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E43\u0E01\u0E25\u0E49\u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38</h1><p class="font-body-md text-body-md text-on-surface-variant mt-xs">\u0E14\u0E36\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E08\u0E32\u0E01\u0E10\u0E32\u0E19\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E41\u0E1A\u0E1A\u0E40\u0E23\u0E35\u0E22\u0E25\u0E44\u0E17\u0E21\u0E4C\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2A\u0E35\u0E48\u0E22\u0E07\u0E2A\u0E15\u0E47\u0E2D\u0E01\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32</p></div><button type="button" class="h-10 rounded-lg border border-outline px-md font-label-md text-label-md text-on-surface hover:bg-surface-container-low transition-colors"> \u0E23\u0E35\u0E40\u0E1F\u0E23\u0E0A </button></header><div class="grid grid-cols-1 md:grid-cols-4 gap-sm"><article class="rounded-xl border border-outline-variant bg-surface p-md"><p class="font-body-sm text-body-sm text-on-surface-variant">\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14</p><p class="font-headline-md text-headline-md text-primary mt-xs">${ssrInterpolate(stats.value.total)}</p></article><article class="rounded-xl border border-error/40 bg-error-container/60 p-md"><p class="font-body-sm text-body-sm text-on-surface-variant">\u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38\u0E41\u0E25\u0E49\u0E27</p><p class="font-headline-md text-headline-md text-error mt-xs">${ssrInterpolate(stats.value.expired)}</p></article><article class="rounded-xl border border-error/30 bg-error-container/40 p-md"><p class="font-body-sm text-body-sm text-on-surface-variant">\u0E27\u0E34\u0E01\u0E24\u0E15 (&lt;= 14 \u0E27\u0E31\u0E19)</p><p class="font-headline-md text-headline-md text-error mt-xs">${ssrInterpolate(stats.value.critical)}</p></article><article class="rounded-xl border border-outline-variant bg-surface p-md"><p class="font-body-sm text-body-sm text-on-surface-variant">\u0E40\u0E15\u0E37\u0E2D\u0E19 (&lt;= 90 \u0E27\u0E31\u0E19)</p><p class="font-headline-md text-headline-md text-primary mt-xs">${ssrInterpolate(stats.value.warning)}</p></article></div>`);
      if (unref(pending)) {
        _push(`<div class="rounded-xl border border-outline-variant bg-surface-container-low p-md text-on-surface-variant"> \u0E01\u0E33\u0E25\u0E31\u0E07\u0E42\u0E2B\u0E25\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E43\u0E01\u0E25\u0E49\u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38... </div>`);
      } else if (unref(error)) {
        _push(`<div class="rounded-xl border border-error bg-error-container p-md text-error"> \u0E42\u0E2B\u0E25\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08: ${ssrInterpolate(unref(error).message)}</div>`);
      } else if (!items.value.length) {
        _push(`<div class="rounded-xl border border-outline-variant bg-surface p-md text-on-surface-variant"> \u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E27\u0E31\u0E19\u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38\u0E43\u0E19\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E23\u0E30\u0E1A\u0E1A (\u0E2B\u0E23\u0E37\u0E2D\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E17\u0E35\u0E48\u0E43\u0E01\u0E25\u0E49\u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38\u0E43\u0E19\u0E0A\u0E48\u0E27\u0E07 90 \u0E27\u0E31\u0E19) </div>`);
      } else {
        _push(`<div class="space-y-sm"><!--[-->`);
        ssrRenderList(items.value, (item) => {
          _push(`<article class="${ssrRenderClass([item.status === "expired" ? "border-error bg-error-container/40" : item.status === "critical" ? "border-error/40 bg-error-container/20" : "border-outline-variant bg-surface", "rounded-xl border p-md"])}"><div class="flex flex-wrap items-start justify-between gap-sm"><div><h3 class="font-headline-md text-headline-md text-on-surface">${ssrInterpolate(item.name)}</h3><p class="font-body-sm text-body-sm text-on-surface-variant mt-xs">\u0E23\u0E2B\u0E31\u0E2A\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32: ${ssrInterpolate(item.id)} \u2022 \u0E2B\u0E21\u0E27\u0E14\u0E2B\u0E21\u0E39\u0E48: ${ssrInterpolate(item.category)}</p></div><span class="${ssrRenderClass([item.status === "expired" ? "bg-error text-on-error" : item.status === "critical" ? "bg-error-container text-error" : "bg-surface-container-high text-on-surface", "inline-flex items-center rounded-full px-sm py-xs font-label-sm text-label-sm"])}">${ssrInterpolate(statusLabel(item.status))}</span></div><div class="mt-sm grid grid-cols-1 md:grid-cols-4 gap-sm text-body-sm"><div><p class="text-on-surface-variant">\u0E27\u0E31\u0E19\u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38</p><p class="text-on-surface font-medium">${ssrInterpolate(formatDate(item.expiryDate))}</p></div><div><p class="text-on-surface-variant">\u0E04\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D</p><p class="text-on-surface font-medium">${ssrInterpolate(item.stock)}</p></div><div><p class="text-on-surface-variant">\u0E23\u0E32\u0E04\u0E32</p><p class="text-on-surface font-medium">${ssrInterpolate(item.price.toFixed(2))} \u0E1A\u0E32\u0E17</p></div><div><p class="text-on-surface-variant">\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E40\u0E27\u0E25\u0E32</p><p class="${ssrRenderClass([item.daysLeft < 0 ? "text-error" : item.daysLeft <= 14 ? "text-error" : "text-primary", "font-medium"])}">${ssrInterpolate(item.daysLeft < 0 ? `\u0E40\u0E25\u0E22\u0E21\u0E32 ${Math.abs(item.daysLeft)} \u0E27\u0E31\u0E19` : `${item.daysLeft} \u0E27\u0E31\u0E19`)}</p></div></div></article>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`</section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/expiry-alerts.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=expiry-alerts-DQhHsz2C.mjs.map
