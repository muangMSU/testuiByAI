import { defineComponent, withAsyncContext, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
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
  __name: "test",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { data, pending, error, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/test-products")), __temp = await __temp, __restore(), __temp);
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "space-y-md" }, _attrs))}><header class="flex flex-wrap items-center justify-between gap-sm"><div><h2 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary"> \u0E17\u0E14\u0E2A\u0E2D\u0E1A\u0E14\u0E36\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32 </h2><p class="font-body-md text-body-md text-on-surface-variant"> \u0E41\u0E2A\u0E14\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E08\u0E32\u0E01\u0E15\u0E32\u0E23\u0E32\u0E07 <span class="font-semibold text-on-surface">${ssrInterpolate(((_a = unref(data)) == null ? void 0 : _a.sourceTable) || "product / products")}</span></p></div><button class="h-10 rounded-lg border border-outline px-md font-label-md text-label-md text-on-surface hover:bg-surface-container-low transition-colors" type="button"> \u0E23\u0E35\u0E40\u0E1F\u0E23\u0E0A </button></header>`);
      if (unref(pending)) {
        _push(`<div class="rounded-xl border border-outline-variant bg-surface-container-low p-md text-on-surface-variant"> \u0E01\u0E33\u0E25\u0E31\u0E07\u0E42\u0E2B\u0E25\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E08\u0E32\u0E01\u0E10\u0E32\u0E19\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25... </div>`);
      } else if (unref(error)) {
        _push(`<div class="rounded-xl border border-error bg-error-container p-md text-error"> \u0E42\u0E2B\u0E25\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08: ${ssrInterpolate(unref(error).message)}</div>`);
      } else {
        _push(`<div class="space-y-sm"><p class="font-label-md text-label-md text-on-surface-variant"> \u0E08\u0E33\u0E19\u0E27\u0E19\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14: <span class="text-on-surface font-semibold">${ssrInterpolate((_c = (_b = unref(data)) == null ? void 0 : _b.count) != null ? _c : 0)}</span></p>`);
        if ((_e = (_d = unref(data)) == null ? void 0 : _d.items) == null ? void 0 : _e.length) {
          _push(`<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-md"><!--[-->`);
          ssrRenderList(unref(data).items, (item) => {
            _push(`<article class="rounded-xl border border-outline-variant bg-surface p-md shadow-medical-soft space-y-sm"><div class="flex items-start justify-between gap-sm"><h3 class="font-headline-md text-headline-md text-on-surface leading-snug">${ssrInterpolate(item.name)}</h3><span class="rounded-full bg-surface-container-high px-sm py-1 text-label-sm text-on-surface-variant">${ssrInterpolate(item.id)}</span></div><p class="font-body-sm text-body-sm text-on-surface-variant">${ssrInterpolate(item.description || "-")}</p><div class="grid grid-cols-2 gap-y-1 gap-x-sm text-body-sm"><p class="text-on-surface-variant">\u0E41\u0E1A\u0E23\u0E19\u0E14\u0E4C</p><p class="text-on-surface">${ssrInterpolate(item.brand || "-")}</p><p class="text-on-surface-variant">\u0E2B\u0E21\u0E27\u0E14\u0E2B\u0E21\u0E39\u0E48</p><p class="text-on-surface">${ssrInterpolate(item.category || "-")}</p><p class="text-on-surface-variant">\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17</p><p class="text-on-surface">${ssrInterpolate(item.type || "-")}</p><p class="text-on-surface-variant">\u0E23\u0E32\u0E04\u0E32</p><p class="text-primary font-semibold">${ssrInterpolate(item.price !== null ? `${item.price} \u0E1A\u0E32\u0E17` : "-")}</p><p class="text-on-surface-variant">\u0E04\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D</p><p class="text-on-surface">${ssrInterpolate(item.stock !== null ? `${item.stock} ${item.unit || ""}` : "-")}</p></div>`);
            if (item.warning && item.warning !== "\u2014") {
              _push(`<p class="rounded-lg border border-error/30 bg-error-container px-sm py-2 text-body-sm text-error"> \u0E04\u0E33\u0E40\u0E15\u0E37\u0E2D\u0E19: ${ssrInterpolate(item.warning)}</p>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</article>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<div class="rounded-xl border border-outline-variant bg-surface-container-low p-md text-on-surface-variant"> \u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E43\u0E19\u0E15\u0E32\u0E23\u0E32\u0E07 </div>`);
        }
        _push(`</div>`);
      }
      _push(`</section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/test.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=test-C8W-Arf_.mjs.map
