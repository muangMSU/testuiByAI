import { defineComponent, withAsyncContext, computed, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderClass } from "vue/server-renderer";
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
  __name: "expiry-alerts",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { data, pending, error, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/expiry-alerts")), __temp = await __temp, __restore(), __temp);
    const items = computed(() => data.value?.items || []);
    const stats = computed(() => ({
      total: data.value?.total || 0,
      expired: data.value?.expiredCount || 0,
      critical: data.value?.criticalCount || 0,
      warning: data.value?.warningCount || 0
    }));
    function formatDate(isoDate) {
      const date = new Date(isoDate);
      if (Number.isNaN(date.getTime())) {
        return "-";
      }
      return date.toLocaleDateString("th-TH", { day: "2-digit", month: "short", year: "numeric" });
    }
    function statusLabel(status) {
      if (status === "expired") {
        return "หมดอายุแล้ว";
      }
      if (status === "critical") {
        return "ใกล้หมดอายุ (วิกฤต)";
      }
      return "ใกล้หมดอายุ";
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "space-y-md" }, _attrs))}><header class="flex flex-wrap items-start justify-between gap-sm"><div><h1 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">แจ้งเตือนสินค้าใกล้หมดอายุ</h1><p class="font-body-md text-body-md text-on-surface-variant mt-xs">ดึงข้อมูลจากฐานข้อมูลแบบเรียลไทม์เพื่อติดตามความเสี่ยงสต็อกสินค้า</p></div><button type="button" class="h-10 rounded-lg border border-outline px-md font-label-md text-label-md text-on-surface hover:bg-surface-container-low transition-colors"> รีเฟรช </button></header><div class="grid grid-cols-1 md:grid-cols-4 gap-sm"><article class="rounded-xl border border-outline-variant bg-surface p-md"><p class="font-body-sm text-body-sm text-on-surface-variant">ทั้งหมด</p><p class="font-headline-md text-headline-md text-primary mt-xs">${ssrInterpolate(stats.value.total)}</p></article><article class="rounded-xl border border-error/40 bg-error-container/60 p-md"><p class="font-body-sm text-body-sm text-on-surface-variant">หมดอายุแล้ว</p><p class="font-headline-md text-headline-md text-error mt-xs">${ssrInterpolate(stats.value.expired)}</p></article><article class="rounded-xl border border-error/30 bg-error-container/40 p-md"><p class="font-body-sm text-body-sm text-on-surface-variant">วิกฤต (&lt;= 14 วัน)</p><p class="font-headline-md text-headline-md text-error mt-xs">${ssrInterpolate(stats.value.critical)}</p></article><article class="rounded-xl border border-outline-variant bg-surface p-md"><p class="font-body-sm text-body-sm text-on-surface-variant">เตือน (&lt;= 90 วัน)</p><p class="font-headline-md text-headline-md text-primary mt-xs">${ssrInterpolate(stats.value.warning)}</p></article></div>`);
      if (unref(pending)) {
        _push(`<div class="rounded-xl border border-outline-variant bg-surface-container-low p-md text-on-surface-variant"> กำลังโหลดข้อมูลสินค้าใกล้หมดอายุ... </div>`);
      } else if (unref(error)) {
        _push(`<div class="rounded-xl border border-error bg-error-container p-md text-error"> โหลดข้อมูลไม่สำเร็จ: ${ssrInterpolate(unref(error).message)}</div>`);
      } else if (!items.value.length) {
        _push(`<div class="rounded-xl border border-outline-variant bg-surface p-md text-on-surface-variant"> ไม่พบข้อมูลวันหมดอายุในสินค้าที่อยู่ในระบบ (หรือยังไม่มีรายการที่ใกล้หมดอายุในช่วง 90 วัน) </div>`);
      } else {
        _push(`<div class="space-y-sm"><!--[-->`);
        ssrRenderList(items.value, (item) => {
          _push(`<article class="${ssrRenderClass([item.status === "expired" ? "border-error bg-error-container/40" : item.status === "critical" ? "border-error/40 bg-error-container/20" : "border-outline-variant bg-surface", "rounded-xl border p-md"])}"><div class="flex flex-wrap items-start justify-between gap-sm"><div><h3 class="font-headline-md text-headline-md text-on-surface">${ssrInterpolate(item.name)}</h3><p class="font-body-sm text-body-sm text-on-surface-variant mt-xs">รหัสสินค้า: ${ssrInterpolate(item.id)} • หมวดหมู่: ${ssrInterpolate(item.category)}</p></div><span class="${ssrRenderClass([item.status === "expired" ? "bg-error text-on-error" : item.status === "critical" ? "bg-error-container text-error" : "bg-surface-container-high text-on-surface", "inline-flex items-center rounded-full px-sm py-xs font-label-sm text-label-sm"])}">${ssrInterpolate(statusLabel(item.status))}</span></div><div class="mt-sm grid grid-cols-1 md:grid-cols-4 gap-sm text-body-sm"><div><p class="text-on-surface-variant">วันหมดอายุ</p><p class="text-on-surface font-medium">${ssrInterpolate(formatDate(item.expiryDate))}</p></div><div><p class="text-on-surface-variant">คงเหลือ</p><p class="text-on-surface font-medium">${ssrInterpolate(item.stock)}</p></div><div><p class="text-on-surface-variant">ราคา</p><p class="text-on-surface font-medium">${ssrInterpolate(item.price.toFixed(2))} บาท</p></div><div><p class="text-on-surface-variant">เหลือเวลา</p><p class="${ssrRenderClass([item.daysLeft < 0 ? "text-error" : item.daysLeft <= 14 ? "text-error" : "text-primary", "font-medium"])}">${ssrInterpolate(item.daysLeft < 0 ? `เลยมา ${Math.abs(item.daysLeft)} วัน` : `${item.daysLeft} วัน`)}</p></div></div></article>`);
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
export {
  _sfc_main as default
};
//# sourceMappingURL=expiry-alerts-DQhHsz2C.js.map
