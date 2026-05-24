import { defineComponent, withAsyncContext, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList } from "vue/server-renderer";
import "C:/MOT4/testuiStitch/node_modules/hookable/dist/index.mjs";
import "../server.mjs";
import { u as useFetch } from "./fetch-CMswbWMu.js";
import "C:/MOT4/testuiStitch/node_modules/klona/dist/index.mjs";
import "#internal/nuxt/paths";
import "C:/MOT4/testuiStitch/node_modules/defu/dist/defu.mjs";
import "C:/MOT4/testuiStitch/node_modules/ofetch/dist/node.mjs";
import "C:/MOT4/testuiStitch/node_modules/unctx/dist/index.mjs";
import "C:/MOT4/testuiStitch/node_modules/h3/dist/index.mjs";
import "vue-router";
import "C:/MOT4/testuiStitch/node_modules/ufo/dist/index.mjs";
import "C:/MOT4/testuiStitch/node_modules/ohash/dist/index.mjs";
import "@vue/shared";
import "C:/MOT4/testuiStitch/node_modules/perfect-debounce/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "test",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { data, pending, error, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/test-products")), __temp = await __temp, __restore(), __temp);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "space-y-md" }, _attrs))}><header class="flex flex-wrap items-center justify-between gap-sm"><div><h2 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary"> ทดสอบดึงข้อมูลสินค้า </h2><p class="font-body-md text-body-md text-on-surface-variant"> แสดงข้อมูลจากตาราง <span class="font-semibold text-on-surface">${ssrInterpolate(unref(data)?.sourceTable || "product / products")}</span></p></div><button class="h-10 rounded-lg border border-outline px-md font-label-md text-label-md text-on-surface hover:bg-surface-container-low transition-colors" type="button"> รีเฟรช </button></header>`);
      if (unref(pending)) {
        _push(`<div class="rounded-xl border border-outline-variant bg-surface-container-low p-md text-on-surface-variant"> กำลังโหลดข้อมูลจากฐานข้อมูล... </div>`);
      } else if (unref(error)) {
        _push(`<div class="rounded-xl border border-error bg-error-container p-md text-error"> โหลดข้อมูลไม่สำเร็จ: ${ssrInterpolate(unref(error).message)}</div>`);
      } else {
        _push(`<div class="space-y-sm"><p class="font-label-md text-label-md text-on-surface-variant"> จำนวนรายการทั้งหมด: <span class="text-on-surface font-semibold">${ssrInterpolate(unref(data)?.count ?? 0)}</span></p>`);
        if (unref(data)?.items?.length) {
          _push(`<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-md"><!--[-->`);
          ssrRenderList(unref(data).items, (item) => {
            _push(`<article class="rounded-xl border border-outline-variant bg-surface p-md shadow-medical-soft space-y-sm"><div class="flex items-start justify-between gap-sm"><h3 class="font-headline-md text-headline-md text-on-surface leading-snug">${ssrInterpolate(item.name)}</h3><span class="rounded-full bg-surface-container-high px-sm py-1 text-label-sm text-on-surface-variant">${ssrInterpolate(item.id)}</span></div><p class="font-body-sm text-body-sm text-on-surface-variant">${ssrInterpolate(item.description || "-")}</p><div class="grid grid-cols-2 gap-y-1 gap-x-sm text-body-sm"><p class="text-on-surface-variant">แบรนด์</p><p class="text-on-surface">${ssrInterpolate(item.brand || "-")}</p><p class="text-on-surface-variant">หมวดหมู่</p><p class="text-on-surface">${ssrInterpolate(item.category || "-")}</p><p class="text-on-surface-variant">ประเภท</p><p class="text-on-surface">${ssrInterpolate(item.type || "-")}</p><p class="text-on-surface-variant">ราคา</p><p class="text-primary font-semibold">${ssrInterpolate(item.price !== null ? `${item.price} บาท` : "-")}</p><p class="text-on-surface-variant">คงเหลือ</p><p class="text-on-surface">${ssrInterpolate(item.stock !== null ? `${item.stock} ${item.unit || ""}` : "-")}</p></div>`);
            if (item.warning && item.warning !== "—") {
              _push(`<p class="rounded-lg border border-error/30 bg-error-container px-sm py-2 text-body-sm text-error"> คำเตือน: ${ssrInterpolate(item.warning)}</p>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</article>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<div class="rounded-xl border border-outline-variant bg-surface-container-low p-md text-on-surface-variant"> ไม่พบข้อมูลสินค้าในตาราง </div>`);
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
export {
  _sfc_main as default
};
//# sourceMappingURL=test-C8W-Arf_.js.map
